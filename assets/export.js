"use strict";

// Tạo tệp Excel ngay trong trình duyệt. Chuỗi luôn là văn bản, kể cả khi bắt đầu bằng "=".
function downloadWorkbook(rows, english) {
  const title = english ? "SIMULATION – SAMPLE DATA" : "BẢN MÔ PHỎNG – DỮ LIỆU MẪU";
  const name = english ? "Sample results" : "Kết quả mẫu";
  const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const ns = "http://schemas.openxmlformats.org/";
  const rel = ns + "officeDocument/2006/relationships";
  const sheetNS = ns + "spreadsheetml/2006/main";
  const mime = "application/vnd.openxmlformats-officedocument.spreadsheetml";

  function column(n) {
    return n ? column(Math.floor((n - 1) / 26)) + String.fromCharCode(65 + (n - 1) % 26) : "";
  }

  function cell(value, i, j) {
    const pos = 'r="' + column(j + 1) + i + '" s="' + (i < 3 ? i : 0) + '"';
    if (Number.isFinite(value)) return '<c ' + pos + '><v>' + value + '</v></c>';
    const text = String(value ?? "").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return '<c ' + pos + ' t="inlineStr"><is><t xml:space="preserve">' + text + '</t></is></c>';
  }

  const widths = [];
  for (const row of rows) {
    row.forEach((value, i) => {
      const length = String(value ?? "").length;
      widths[i] = Math.max(widths[i] || 10, Math.min(55, Math.ceil(length * 1.15) + 3));
    });
  }
  const count = widths.length || 1;
  widths[0] = Math.max(widths[0] || 0, 42 - widths.slice(1).reduce((a, b) => a + b, 0));
  const cols = widths.map((w, i) =>
    '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join("");
  const data = [[title], ...rows].map((row, i) =>
    '<row r="' + (i + 1) + '"' + (i < 2 ? ' ht="25" customHeight="1"' : "") + '>' +
    row.map((v, j) => cell(v, i + 1, j)).join("") + '</row>').join("");
  const merge = count > 1 ?
    '<mergeCells count="1"><mergeCell ref="A1:' + column(count) + '1"/></mergeCells>' : "";
  const relationships = entries => xml + '<Relationships xmlns="' + ns + 'package/2006/relationships">' +
    entries.map(([type, target], i) => '<Relationship Id="rId' + (i + 1) + '" Type="' +
      rel + '/' + type + '" Target="' + target + '"/>').join("") + '</Relationships>';

  const files = {
    "[Content_Types].xml": xml + '<Types xmlns="' + ns + 'package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="' + mime + '.sheet.main+xml"/>' +
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="' + mime + '.worksheet+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="' + mime + '.styles+xml"/></Types>',
    "_rels/.rels": relationships([["officeDocument", "xl/workbook.xml"]]),
    "xl/workbook.xml": xml + '<workbook xmlns="' + sheetNS + '" xmlns:r="' + rel + '">' +
      '<sheets><sheet name="' + name + '" sheetId="1" r:id="rId1"/></sheets></workbook>',
    "xl/_rels/workbook.xml.rels": relationships([["worksheet", "worksheets/sheet1.xml"], ["styles", "styles.xml"]]),
    "xl/worksheets/sheet1.xml": xml + '<worksheet xmlns="' + sheetNS + '">' +
      '<sheetViews><sheetView workbookViewId="0"><pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
      '<cols>' + cols + '</cols><sheetData>' + data + '</sheetData>' + merge + '</worksheet>',
    "xl/styles.xml": xml + '<styleSheet xmlns="' + sheetNS + '">' +
      '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font>' +
      '<font><b/><sz val="12"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts>' +
      '<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FFAB400B"/></patternFill></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FF005F69"/></patternFill></fill></fills>' +
      '<borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1"/></xf>' +
      [2, 3].map(id => '<xf numFmtId="0" fontId="1" fillId="' + id + '" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1">' +
        '<alignment horizontal="center" vertical="center"/></xf>').join("") +
      '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'
  };

  // XLSX là một gói ZIP. Lưu các XML nhỏ ở dạng không nén để chạy cả khi mở file://.
  function zip(entries) {
    const encoder = new TextEncoder();
    const parts = [], directory = [];
    const u16 = n => Uint8Array.of(n, n >>> 8);
    const u32 = n => Uint8Array.of(n, n >>> 8, n >>> 16, n >>> 24);
    let offset = 0, size = 0;
    for (const [filename, content] of entries) {
      const path = encoder.encode(filename), bytes = encoder.encode(content);
      let crc = -1;
      for (const byte of bytes) {
        crc ^= byte;
        for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
      }
      const info = [u16(20), u16(0), u16(0), u16(0), u16(33), u32(~crc),
        u32(bytes.length), u32(bytes.length), u16(path.length), u16(0)];
      parts.push(u32(0x04034b50), ...info, path, bytes);
      directory.push(u32(0x02014b50), u16(20), ...info, u16(0), u16(0), u16(0), u32(0), u32(offset), path);
      offset += 30 + path.length + bytes.length;
      size += 46 + path.length;
    }
    return new Blob([...parts, ...directory, u32(0x06054b50), u32(0), u16(entries.length),
      u16(entries.length), u32(size), u32(offset), u16(0)], { type: mime + ".sheet" });
  }

  const link = document.createElement("a");
  link.href = URL.createObjectURL(zip(Object.entries(files)));
  link.download = english ? "sample-results.xlsx" : "ket-qua-mau.xlsx";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
