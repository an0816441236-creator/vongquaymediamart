# Vòng quay MediaMart

## Ba đường dẫn

| URL khi chạy web | Tệp mở trực tiếp | Giải cố định |
| --- | --- | --- |
| /vong-quay-68MiAr1 | vong-quay-68MiAr1.html | Voucher 2.000.000 ₫ |
| /vong-quay-68MiAr2 | vong-quay-68MiAr2.html | Voucher 3.000.000 ₫ |
| /vong-quay-68MiAr3 | vong-quay-68MiAr3.html | 1 chỉ vàng |

Trang gốc mở giải đầu tiên. Mỗi đường dẫn cho phép quay một lần trên cùng hồ sơ trình duyệt. Lượt và mã được ghi vào localStorage ngay khi bắt đầu quay. Đĩa quay đủ sáu vòng theo chiều kim đồng hồ rồi đi tiếp đến tâm ô được chỉ định. Đèn chạy theo viền trong khi quay. Đĩa quay trong 5,4 giây, dừng ở giải trong 0,6 giây trước khi mở thiệp chúc mừng. Thời gian ở tab ẩn được tạm dừng.

Nút **Nhận thưởng** hiện mã gồm 11 chữ in hoa và chữ số, dạng `XXX-XXXXXXXX`. Sau khi đóng, chọn **Xem lại kết quả** rồi **Nhận thưởng** để xem hoặc sao chép đúng mã cũ. Mỗi đường dẫn dùng một khóa riêng. Mở lại trang, kể cả khi tải lại giữa lúc quay, sẽ hiển thị **Hết lượt quay** và khôi phục đúng ô trúng.

Kết quả gắn với đường dẫn. Dữ liệu chỉ lưu trên trình duyệt hiện tại, theo từng nguồn trang web. Xóa dữ liệu, dùng phiên riêng tư mới, thiết bị hoặc trình duyệt khác có thể tạo lượt mới. Với file HTML cục bộ, cách chia sẻ bộ nhớ giữa các tệp tùy thuộc trình duyệt. Bản này không có cơ sở dữ liệu nhận thưởng. Muốn khóa lượt trên mọi thiết bị và xác minh mã thực tế, cần quản lý quyền tham gia, mã và trạng thái đổi thưởng ở máy chủ.

## Chạy trên máy

Có thể mở từng tệp HTML riêng mà không cần kết nối mạng. Với tệp MediaMart.html, có thể thêm #/vong-quay-68MiAr2 hoặc #/vong-quay-68MiAr3 vào cuối địa chỉ. Không cần dấu # trên trang web chạy bằng Vite.

## Chỉnh sửa và dựng web

Dùng Node.js từ 22.12 trở lên. Chạy trong thư mục có package.json.

```sh
npm ci
npm run dev
```

Danh sách quà và ánh xạ đường dẫn nằm trong src/campaign.js. Vue Router được cấu hình tại src/main.js. Bố cục vòng quay và hiệu ứng đèn nằm trong src/WheelGlobe.vue. Phần chuyển động ở src/wheel-motion.js. Hai hình minh họa invitation.webp và jewellery.webp do ImageGen tạo, dùng trong src/RewardDialog.vue. Giá trị giải do ứng dụng điền vào thiệp.

```sh
node test.mjs
node --test spins.test.mjs
npm run build
node standalone.js
npm run preview
```

Lệnh build xuất trang web trong dist. Đưa nội dung bên trong dist lên thư mục gốc của tên miền. Dùng quy tắc trả về /index.html với HTTP 200 cho các URL ứng dụng khi không có tệp tĩnh tương ứng. Đã kèm _redirects cho hosting hỗ trợ quy tắc này. Với Nginx dùng cấu hình sau.

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

Lệnh node standalone.js đóng gói lại bốn tệp HTML ngoại tuyến từ dist.
## Cloudflare Workers

Chọn nhánh main và thư mục gốc của kho. Dùng npm run build để dựng trang và npx wrangler deploy để triển khai. Cấu hình wrangler.jsonc phục vụ thư mục dist.

Sau khi build, có thể chạy node test-web.mjs để kiểm tra cả ba đường dẫn. Bài kiểm tra này cần Python, Playwright và Chromium.

