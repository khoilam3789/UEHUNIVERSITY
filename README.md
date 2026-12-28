# Cổng thông tin Đào tạo

Đây là bản demo chạy trong trình duyệt. Chỉ dùng tài khoản mẫu, không nhập mật khẩu thật. Điểm do người dùng tự nhập.

## Cách sử dụng

Mở [login.html](login.html) để đăng nhập bản demo hoặc chọn **Tiếp tục với tư cách khách**. Có thể mở thẳng [index.html](index.html) để xem thông báo. Không cần cài đặt thư viện hay chạy máy chủ.

- Chọn **Trang cá nhân → Thông tin cá nhân** để xem [hồ sơ mẫu](index.html#thong-tin-ca-nhan). Nút **Cập nhật thông tin cá nhân** cho phép sửa thông tin liên lạc đến khi tải lại trang.
- Menu **Tra cứu thông tin → Kết quả học tập** có hai chế độ xem, bộ lọc năm học, học kỳ và hệ điểm.
- Nút **Chi tiết** mở điểm thành phần của từng học phần.
- Có thể in hoặc tải tệp Excel ngay trong trình duyệt.
- Thông báo sử dụng tiêu đề và ngày từ bản lưu. Tên người gửi đã được ẩn.

## Dữ liệu và tài nguyên

Hồ sơ dùng [assets/student-data.js](assets/student-data.js) và [ảnh thẻ](assets/student-portrait.png) đi kèm. Khi đưa web lên mạng, mọi người truy cập đều có thể xem toàn bộ hồ sơ, kể cả khách. Hãy kiểm tra dữ liệu trước khi chia sẻ.

Trình duyệt đối chiếu tài khoản và mật khẩu mẫu với giá trị băm trong [assets/mock-data.js](assets/mock-data.js) bằng Web Crypto. Trang không gửi thông tin đăng nhập qua mạng. Khi đăng nhập thành công, trang chỉ lưu bốn số cuối của tài khoản trong `sessionStorage` để hiển thị trong menu. Chọn **Thoát** để xóa trạng thái này. Cả hai chế độ đều xem được cùng dữ liệu công khai. Đăng nhập demo không bảo vệ quyền truy cập.

[Bảng điểm](index.html#ket-qua-hoc-tap) gồm 38 dòng trong bốn học kỳ, độc lập với hồ sơ sinh viên. Chọn **Chi tiết** để xem điểm thành phần và trọng số đã có. Các ô chưa có dữ liệu được để trống. Ở bốn môn có điểm tự nhập trong HKC 2026, mở **Đối chiếu điểm** bên dưới bảng thành phần để so sánh điểm ban đầu với điểm đang hiển thị.

Điểm trung bình tính theo số tín chỉ của các môn đã có điểm, trừ môn điều kiện có dấu `*`. Khi lọc học kỳ, điểm tích lũy vẫn tính cả các kỳ trước. Các dịch vụ cần kết nối với trường chỉ có tên trong menu.

Bố cục, logo, hình ảnh, phông biểu tượng và CSS dựa trên tài nguyên của cổng đào tạo UEH. Bootstrap 3.3.5 và các tài nguyên bên thứ ba giữ quyền tác giả của chủ sở hữu tương ứng.

## Triển khai

Các tệp tĩnh nằm ở thư mục gốc. Trên Vercel, dùng cấu hình Other, không cần lệnh build. Xem thêm [hướng dẫn sử dụng](HUONG-DAN.txt).
