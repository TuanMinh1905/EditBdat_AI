# AE AI Tool (SofaZone) — Tổng Quan Dự Án

> **Mục đích file này:** Đọc trong 3 phút để nhớ lại **Project này là gì**, **tư duy cốt lõi** và **cách vận hành tổng thể** sau một thời gian dài quay lại (không đi sâu vào chi tiết code).
>
> - **Dự án:** AE AI Tool — SofaZone (`c:\Users\GP\Desktop\Edit Bdat\Code_AI`)
> - **Phiên bản tài liệu:** `v1` — Khung khởi tạo, đang cập nhật từng bước cùng user
> - **Cập nhật lần cuối:** `2026-12-14`
> - **Tài liệu chi tiết:** [Architecture_And_Pipeline.md](Architecture_And_Pipeline.md) · [Summary.md](../Summary.md)

---

## 1. Project này là gì? (Hiểu trong 30 giây)

- **Bài toán (Nỗi đau):** Dựng thủ công một video phân tích bóng đá dài khoảng 300–400 câu thoại theo phong cách tư liệu vintage của kênh YouTube **SofaZone** tốn rất nhiều công: tìm đúng ảnh/clip cầu thủ theo đúng năm và giải đấu, đặt khung TV hay bảng số liệu, thêm chuyển động Zoom, nối nhạc nền và gắn từng hiệu ứng âm thanh.
- **Giải pháp:** Ứng dụng Desktop Windows (Electron + Python chạy local) kết hợp AI, FFmpeg và FCP XML giúp đi thẳng từ **Kịch bản + Giọng đọc** ra **file `.xml` mở trực tiếp trong Adobe Premiere Pro**. Phần mềm dựng sẵn khoảng 70%–80% timeline; những đoạn khó hoặc chưa có tư liệu đúng thời điểm được cắm Marker vàng để bạn tự xử lý nhanh. Ngoài ra có nhánh phụ **Tab Tạo mới** để AI sinh script `.jsx` dựng cảnh motion graphics lẻ trong **Adobe After Effects**.
- **Mục tiêu thành công (Target):**
  - **Đạt (Done):** Giảm ít nhất **50%** thời gian làm 1 video so với làm tay; khoảng 70%–80% cảnh trong XML gắn đúng Source, Design, Animation, BGM và SFX; 20%–30% cảnh khó có Marker rõ ràng.
  - **Cảnh báo thất bại (Dead):** Nếu sau 3 video thử nghiệm đã tối ưu prompt mà thời gian không giảm tối thiểu 30%, hoặc phải sửa lại hơn 50% clip trong Premiere, hoặc chi phí API vượt \$5–\$10 mỗi video mà chất lượng vẫn kém.

---

## 2. Tư duy cốt lõi của hệ thống

### Đơn vị trung tâm: mỗi dòng thoại là 1 "Clip A"

Mỗi dòng trong file kịch bản `1_CSV_Timeline.csv` đại diện cho một đoạn thời gian ngắn trên timeline dựng phim, xoay quanh 7 lớp thông tin:

| Thành phần | Track trong Premiere | Ý nghĩa thực tế |
|---|---|---|
| **1. Timeline & Voice** | `A1` | Mốc giờ bắt đầu trên timeline dựng phim + lời thoại từ file Voice gốc |
| **2. Source chính / phụ** | `V1` / `V2` | Loại tư liệu hình ảnh (`rai_1_1` bàn thắng, `rai_1_2` kiến tạo, `rai_1_3` highlight chung, `rai_2` bối cảnh, `phong_van`, `training`, `khan_dai`, `anh_thong_so`, `anh_thoi_diem`, `anh_chung_bao`, `sa_ban`...) |
| **3. Lớp phủ Design** | `V3` / `V4` / `V_Subject` | Khung TV CRT, phim 8mm, scout frame, bảng số liệu trên `V3`; tách người khỏi nền ảnh (`si`) lên `V_Subject`; lớp texture/giấy cũ phủ suốt bài trên `V4` |
| **4. Animation** | `V1` / `V2` / `V3` | Chuyển động Ken Burns (`zoom_in`, `zoom_out`, `static`, `auto`, `flash_zoom_cut`, `typewriter_reveal`) + chuyển cảnh (`Cross Dissolve`, `Dip to Black`) |
| **5. Nhạc nền (BGM)** | `A2` | Tự động nối liền mạch các dòng liên tiếp có cùng mã `bgm` và liền frame |
| **6. Sound Effect (SFX)** | `A3` | Hiệu ứng âm thanh điểm nhấn đặt ngay đầu câu (tối đa 3 giây) |
| **7. Ngữ cảnh lịch sử** | Cột dữ liệu đối chiếu | Cầu thủ, đội bóng, thời điểm và giải đấu của câu thoại (khác hoàn toàn với timecode dựng phim) để tìm và ghép đúng tư liệu lịch sử |

### Ba cấp độ Source

- **Dễ:** Cảnh chung không phụ thuộc mốc thời gian cụ thể (sân bóng, khán đài, thông số chung) — AI phân loại và máy tự ghép nhanh.
- **Trung bình:** Phụ thuộc cầu thủ, đội bóng hoặc thời kỳ lịch sử (ví dụ `Xavi Spain Euro2008`, `Iniesta Barcelona 2008-2012`) — bắt buộc đúng ngữ cảnh.
- **Khó:** Pha bóng cụ thể hoặc chiến thuật quá chi tiết — AI để trống (`manual`), tô vàng để bạn tự làm tay.

### Nguyên tắc vàng: Tuyệt đối chống bịa hình

- Khi kho `catalog.csv` thiếu clip đúng **cầu thủ + đội bóng + thời điểm + giải đấu**, App **không lấy bừa clip khác năm hoặc khác cầu thủ** để lấp vào.
- Thay vào đó, timeline chừa khoảng trống và cắm Marker vàng:
  - `THIEU SOURCE DUNG THOI DIEM`: Kho chưa có clip khớp đúng mốc lịch sử yêu cầu.
  - `CAN LAM THU CONG`: Câu khó hoặc để trống Source để bạn tự dựng tay trong Premiere.

---

## 3. Làm như thế nào? (Bức tranh tổng thể 6 Trạm)

Toàn bộ dây chuyền sản xuất một video Premiere Pro đi qua **6 Trạm** nối tiếp nhau:

```mermaid
flowchart TD
    IN["Input gốc: Kịch bản Word và File Voice mp3/mp4 và Phụ đề SRT"]
    T1["Trạm 1 - Ngoài App: CapCut, Whisper, GPT Web tạo 1_CSV_Timeline.csv"]
    T2["Trạm 2 - Tab Gợi ý Source - Animation: AI phân loại 7 thông số ra 2_CSV_PhanLoaiSource.csv"]
    T3["Trạm 3 và 4 - GPT Web và Tab Silver Source: Xem yêu cầu SR_xxx để tìm tải tư liệu thô"]
    T5["Trạm 5 - Tab Gold Source: Cắt video thô thành clip chuẩn tên và ghi catalog.csv"]
    T6["Trạm 6 - Tab Gen XML: Ghép toàn bộ CSV, Voice, Source, Element, Sounds thành file .xml"]
    OUT["Mở Adobe Premiere Pro: Import file .xml, sửa nốt các Marker vàng và Xuất video"]

    IN --> T1 --> T2 --> T3 --> T5 --> T6 --> OUT
```

### Tóm tắt 6 Trạm & Nhánh phụ After Effects

| Trạm | Làm ở đâu | Việc chính | Kết quả đầu ra |
|---|---|---|---|
| **Trạm 1** | Ngoài App (CapCut / Whisper / GPT Web) | Tách phụ đề/timecode và chia kịch bản thành từng đoạn, từng câu, từng ý | `1_CSV_Timeline.csv` |
| **Trạm 2** | Tab **Gợi ý Source - Animation** | AI gợi ý 7 thông số theo nhóm 8 dòng (hỗ trợ Pause/Continue, Xuất nháp CSV) và chỉnh tay dòng tô vàng | `2_CSV_PhanLoaiSource.csv` |
| **Trạm 3** | GPT Web + Tab **Silver Source** | Lập danh sách yêu cầu tìm tư liệu và mở trên App để đọc trực quan theo từng mã `SR_xxx` | `3_YeuCauSource.csv` + `3_DoiChieuDoBaoPhu.csv` |
| **Trạm 4** | Trình duyệt / GPT Web + Tab **Silver Source** | Copy nhanh từ khóa từ App, tải ảnh/video thô đúng điều kiện lịch sử và tích **Đã tìm xong** | Thư mục tư liệu thô theo mã `SR_xxx` |
| **Trạm 5** | Tab **Gold Source** | Phát hiện chuyển cảnh bằng FFmpeg, cắt video dài thành clip nhỏ đặt tên chuẩn và lập sổ cái | Các clip `.mp4` trong `02_Clip_Da_Cat\` + `catalog.csv` |
| **Trạm 6** | Tab **Gen XML** | Xác minh tài nguyên, tách nền ảnh `si` nếu có, ghép Timeline nhiều tầng và xuất FCP XML | File `.xml` mở thẳng trong Premiere Pro |

- **Nhánh phụ After Effects (Tab Tạo mới):** Khi chỉ muốn dựng một cảnh motion graphics riêng lẻ trong After Effects thay vì cả video Premiere, đưa ảnh/video/audio lẻ + mô tả hiệu ứng vào Tab **Tạo mới** để sinh kịch bản `.jsx` và mở file `.aep`.
- **Xem hướng dẫn thao tác từng nút bấm và sơ đồ các tầng Track V1–V4 / A1–A3:** đọc tại [Architecture_And_Pipeline.md](Architecture_And_Pipeline.md).

---

## 4. Bản đồ nhanh: Mọi thứ nằm ở đâu?

### Giao diện 7 Tab trên App

| Tab trên thanh bên trái | Dùng khi nào | Vai trò ngắn gọn |
|---|---|---|
| **Tổng quan** (nút cuối thanh bên) | Bất cứ lúc nào | Mở hộp thoại nhắc nhanh mục đích và thứ tự dùng cả phần mềm |
| **Tạo mới** | Nhánh riêng After Effects | Nạp media lẻ + mô tả hiệu ứng để xuất `.jsx` / `.aep` |
| **Quy tắc** | Trước khi cắt hoặc phân loại | Tra quy ước đặt tên clip chuẩn, thêm Kỹ năng, xem 5 bảng phân loại và sơ đồ thư mục |
| **Gợi ý Source - Animation** | **Trạm 2** | Nạp `1_CSV_Timeline.csv`, chạy AI phân loại, sửa tay và xuất `2_CSV_PhanLoaiSource.csv` |
| **Silver Source** | **Trạm 3 & 4** | Xem trực quan `3_YeuCauSource.csv` và `3_DoiChieuDoBaoPhu.csv`, copy từ khóa và đánh dấu tiến độ |
| **Gold Source** | **Trạm 5** | Cắt video thô thành clip ngắn chuẩn tên v2 và cập nhật `catalog.csv` |
| **Gen XML** | **Trạm 6 (cuối cùng)** | Gom CSV + Voice + Source + Elements + Sounds để xuất `.xml` cho Premiere Pro |
| **Cài đặt** | **Chuẩn bị (Bước 0)** | Lưu và bật/tắt Gemini Key 1, Key 2, OpenAI Key 3, chỉnh model AI, đường dẫn AE và xem Token |

> **Mẹo tra cứu ngay trên App:** Mỗi Tab đều có nút **Quy tắc Tab** ở góc dưới bên phải, và từng khung chức năng đều có nút **?** nhỏ ở góc trên để đọc ngay đầu vào, đầu ra và lưu ý của đúng khung đó.

### Hai thư mục gốc trên máy

- **Thư mục code & chạy phần mềm:** `c:\Users\GP\Desktop\Edit Bdat\Code_AI`
- **Thư mục kho sản xuất video (`D:\Edit SofaZone\`):**
  - `01_Tai_Nguyen_Co_Dinh\`: `Elements\` (khung TV, bảng số liệu, texture), `Sounds\` (`Background\` + `SFX\`), `Quy_Tac_AI_Prompt\` (bản sao quy tắc và ví dụ).
  - `02_Kho_Source\`: `01_Video_Goc_Chua_Cat\` (video dài tải về) và `02_Clip_Da_Cat\` (clip nhỏ đã cắt + file sổ cái `catalog.csv`).
  - `03_Projects\`: Nơi chứa từng dự án video, copy ra từ thư mục mẫu `_00_PROJECT_MAU_COPY_RA` (gồm sẵn `1_KichBan_Voice`, `2_CSV_PhanTich`, `3_XML_Tu_Tool`, `4_Premiere_AE`, `5_Video_ThanhPham`).

---

## 5. Checklist quay lại làm việc sau thời gian dài (Quick Start)

1. **Mở App trên PowerShell Windows:**
   `cd "c:\Users\GP\Desktop\Edit Bdat\Code_AI"; npm start`
2. **Kiểm tra Tab Cài đặt:** Đảm bảo ít nhất 1 API Key (Gemini Key 1, Key 2 hoặc OpenAI Key 3) đã bấm **Lưu** và tích ô **Sử dụng**.
3. **Tạo thư mục bài mới:** Vào `D:\Edit SofaZone\03_Projects\`, copy `_00_PROJECT_MAU_COPY_RA` và đặt tên theo chủ đề video mới.
4. **Chạy thử vòng nhỏ trước khi chạy toàn bài:** Nếu vừa quay lại sau thời gian dài hoặc mới chỉnh quy tắc, hãy chạy thử **Vòng 1 (10 dòng đầu)** đi trọn 6 Trạm để kiểm tra XML trong Premiere Pro trước khi chạy cả kịch bản 300–400 dòng.

---

## 6. Hệ thống tài liệu liên quan (Đọc tiếp ở đâu?)

| Tài liệu | Vai trò | Khi nào nên mở |
|---|---|---|
| **Overview.md** (file này) | Bức tranh tổng quan nhất: Project là gì, tư duy cốt lõi, 6 trạm và bản đồ nhanh | Khi lâu ngày quay lại muốn nhớ toàn bộ dự án trong vài phút |
| [Architecture_And_Pipeline.md](Architecture_And_Pipeline.md) | Chi tiết Input → Thao tác → Output từng bước và sơ đồ các tầng Track trong Premiere | Khi bắt tay vào làm video và cần tra đúng từng bước bấm trên App |
| [EditBdat_AI_Visual_Workflow.pdf](EditBdat_AI_Visual_Workflow.pdf) | Bản trình bày trực quan quy trình dạng PDF | Khi muốn xem nhanh sơ đồ luồng dưới dạng tài liệu trực quan |
| [Summary.md](../Summary.md) | Trạng thái cập nhật mới nhất, quy chuẩn kỹ thuật, cơ chế AI Router và bàn giao | Khi cần xem thay đổi gần nhất hoặc giao việc cho một AI conversation mới |

---

## 7. Các mục dự kiến cùng tinh chỉnh ở bước tiếp theo

- [ ] Rà soát độ ngắn/dài từng phần của file `Overview.md` cho đúng gu đọc nhanh của user.
- [ ] Bổ sung **1 ví dụ thực tế trọn vòng đời của 1 Clip A** (từ 1 câu thoại trong `1_CSV_Timeline.csv` → mã phân loại → tên file ở Gold Source → vị trí trên Timeline Premiere).
- [ ] Cập nhật số liệu thực tế và kinh nghiệm rút ra sau khi chạy xong **Vòng 1 (10 Clip A)**.
