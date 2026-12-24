# Cố vấn mua nhà

App web ghi chi tiêu và giữ kỷ luật tiết kiệm để mua nhà, thiết kế cho điện thoại.

## Chức năng

- **Hôm nay:** ghi khoản chi, xem còn được chi bao nhiêu trong trần ngày.
- **Mua gì?:** nhập món và giá, app trả lời MUA, CHỜ hoặc KHÔNG.
- **Tháng:** chốt tiền để dành, tính số phải bù khi hụt.
- **Mục tiêu:** tính tháng đủ tiền mua nhà, thử giá nhà và giá vàng tăng giảm.

## Cấu trúc

Toàn bộ app nằm trong `index.html`, không cần cài đặt hay build.

## Lưu dữ liệu

- Chạy dưới dạng artifact trên claude.ai: dữ liệu lưu trong kho riêng của tài khoản (`db`, `user`), có bản tạm trên máy khi mất mạng.
- Mở file ở nơi khác: không có kho này, dữ liệu chỉ nằm trong trình duyệt của máy đang dùng.

Kho mã này không chứa số liệu tài chính. Không đưa bản "Sao chép dữ liệu" của app lên đây.
