# Cố vấn mua nhà

App ghi chi tiêu và giữ kỷ luật tiết kiệm để mua nhà. Là PWA: cài lên iPhone có icon, mở toàn màn hình, chạy khi mất mạng.

## Cài lên iPhone

1. Mở trang app bằng Safari.
2. Bấm Chia sẻ, chọn **Thêm vào MH chính**.
3. Mở app **từ icon**, rồi mới nạp hoặc nhập số liệu ở mục **Mục tiêu**. Dữ liệu trong Safari và trong app từ icon là hai nơi khác nhau.

## Chức năng

- **Hôm nay:** ghi khoản chi, xem còn được chi bao nhiêu trong trần ngày.
- **Mua gì?:** nhập món và giá, app trả lời MUA, CHỜ hoặc KHÔNG.
- **Tháng:** chốt tiền để dành, tính số phải bù khi hụt.
- **Mục tiêu:** tính tháng đủ tiền mua nhà, sao lưu và nạp lại dữ liệu.

## Dữ liệu

Dữ liệu chỉ nằm trên máy đang dùng, không gửi đi đâu. Xóa app là mất dữ liệu, nên sao lưu mỗi tháng.
Kho mã này không chứa số liệu tài chính. Không đưa bản sao lưu lên đây.

## File

- `index.html`: toàn bộ app
- `manifest.json`, `icon-*.png`, `apple-touch-icon.png`: tên và icon khi cài
- `sw.js`: chạy khi mất mạng. Khi đổi icon, tăng số ở `CACHE`
