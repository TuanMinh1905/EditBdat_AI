# Hướng Dẫn Chạy Project (AE AI Tool)

## 1. Yêu cầu môi trường
- **Hệ điều hành:** Windows 10/11
- **Node.js & npm:** để chạy Electron (v28.x)
- **Python 3.13:** ưu tiên dùng môi trường ảo `.venv` tại thư mục gốc `Code_AI\.venv` (app tự động nhận `.venv\Scripts\python.exe`)
- **FFmpeg / FFprobe:** đã cài sẵn và nằm trong `PATH` để phân tích media và cắt clip
- *(Tuỳ chọn)* **Adobe After Effects 2021:** chỉ cần khi xuất/mở file `.aep` (chỉnh đường dẫn trong tab **Cài đặt**)

## 2. Cài đặt lần đầu
Mở PowerShell tại thư mục `c:\Users\GP\Desktop\Edit Bdat\Code_AI`:

1. Cài thư viện Node/Electron:
   ```powershell
   npm install
   ```
2. Tạo và cài thư viện Python vào `.venv` (nếu chưa có `.venv`):
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\pip install -r python\requirements.txt
   ```

## 3. Chạy Project
Mở terminal (PowerShell) và chạy:

```powershell
cd "c:\Users\GP\Desktop\Edit Bdat\Code_AI"; npm start
```

- Chế độ dev (mở kèm DevTools):
  ```powershell
  npm run dev
  ```
- Electron sẽ **tự động khởi chạy backend Python** tại `http://127.0.0.1:5599` (không cần mở terminal chạy Python riêng).

## 4. Cấu hình lần đầu trong App
Vào tab **Cài đặt** → nhập **Gemini API Key** (và key dự phòng / OpenAI Key nếu có), kiểm tra đường dẫn After Effects & thư mục Output → lưu lại.

## 5. Xử lý lỗi nhanh
- **Port `5599` bị chiếm / kẹt kết nối:** đóng tiến trình đang giữ port rồi chạy lại `npm start`:
  ```powershell
  Get-NetTCPConnection -LocalPort 5599 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }
  ```
- **Lỗi nối lệnh trong PowerShell:** dùng `;` thay vì `&&` (ví dụ: `cd "c:\Users\GP\Desktop\Edit Bdat\Code_AI"; npm start`).
