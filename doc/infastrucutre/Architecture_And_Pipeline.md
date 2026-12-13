# Quy Trình Vận Hành Tool — Từ Input Đến Output (SofaZone)

> Tài liệu này chỉ nói về **cách bạn sử dụng Tool từng bước** để làm ra một video: đầu vào cần chuẩn bị gì, mỗi bước bấm ở đâu, và đầu ra nhận được file gì. Không nói về code.
>
> - **Cập nhật:** `2026-12-14`
> - **Tóm tắt hệ thống:** [doc/official/Summary.md](../official/Summary.md)

---

## 0. Chuẩn bị 1 lần trước khi bắt đầu dự án mới

1. **Mở phần mềm** bằng lệnh quen thuộc trên PowerShell:
   `cd "c:\Users\GP\Desktop\Edit Bdat\Code_AI"; npm start`
2. **Kiểm tra Tab Cài đặt:**
   - Nhập và bấm **Lưu** cạnh từng ô API Key muốn dùng (Gemini Key 1, Gemini Key 2, OpenAI Key 3), rồi tích ô **Sử dụng**.
   - Nếu chạy nhánh After Effects ở Tab **Tạo mới**, kiểm tra đúng đường dẫn `AfterFX.exe` và thư mục Output.
3. **Kiểm tra kho dùng chung (`D:\Edit SofaZone\`):**
   - `01_Tai_Nguyen_Co_Dinh\Elements\` (các khung TV, bảng số liệu, texture phủ màn hình).
   - `01_Tai_Nguyen_Co_Dinh\Sounds\` gồm thư mục con `Background\` (nhạc nền) và `SFX\` (tiếng hiệu ứng).
   - `02_Kho_Source\02_Clip_Da_Cat\` (kho clip đã cắt tích lũy qua nhiều bài + file `catalog.csv`).
4. **Tạo thư mục cho bài video mới:**
   - Vào `D:\Edit SofaZone\03_Projects\`, copy thư mục mẫu `_00_PROJECT_MAU_COPY_RA` ra và đặt tên theo bài mới (gồm sẵn các thư mục con `1_KichBan_Voice`, `2_CSV_PhanTich`, `3_XML_Tu_Tool`, `4_Premiere_AE`, `5_Video_ThanhPham`).

---

## 1. Sơ đồ Quy trình Toàn bộ 6 Bước (Làm Video Premiere Pro)

Toàn bộ dây chuyền đi từ **Kịch bản + Giọng đọc** ở trên cùng, chạy qua 6 bước để ra **1 file XML mở thẳng trong Adobe Premiere Pro**:

```mermaid
flowchart TD
    IN0["INPUT GỐC - Bạn chuẩn bị trong 1_KichBan_Voice: Kịch bản Word và File Voice mp3/mp4 và File phụ đề SRT"]

    B1["BƯỚC 1 - Ngoài App: CapCut, Whisper và GPT Web"]
    OUT1["Output Bước 1: File 1_CSV_Timeline.csv chứa mốc giờ và lời thoại từng ý"]

    B2["BƯỚC 2 - Trong App Tab Gợi ý Source - Animation"]
    OUT2["Output Bước 2: File 2_CSV_PhanLoaiSource.csv chứa đủ 7 thông số cho từng dòng"]

    B3["BƯỚC 3 - GPT Web lập danh sách tìm và Tab Silver Source để xem"]
    OUT3["Output Bước 3: File 3_YeuCauSource.csv và 3_DoiChieuDoBaoPhu.csv"]

    B4["BƯỚC 4 - Ngoài App: Bạn và GPT Web tìm tải ảnh/video thô"]
    OUT4["Output Bước 4: Thư mục tư liệu thô đặt tên theo mã SR_001_01, SR_001_02..."]

    B5["BƯỚC 5 - Trong App Tab Gold Source"]
    OUT5["Output Bước 5: Kho clip con chuẩn tên trong 02_Clip_Da_Cat và file catalog.csv"]

    B6["BƯỚC 6 - Trong App Tab Gen XML"]
    OUT6["OUTPUT CUỐI CÙNG: File .xml trong 3_XML_Tu_Tool"]

    FINAL["Mở Adobe Premiere Pro, Import file .xml rồi chỉnh nốt các đoạn có Marker vàng và Xuất video"]

    IN0 --> B1 --> OUT1 --> B2 --> OUT2 --> B3 --> OUT3 --> B4 --> OUT4 --> B5 --> OUT5 --> B6 --> OUT6 --> FINAL
    OUT1 -->|Khớp thời gian từng câu| B6
    OUT2 -->|Gắn loại Source, Lớp phủ, Zoom, Nhạc| B6
    IN0 -->|Lấy File Voice và SRT| B6
```

---

## 2. Chi tiết Input → Thao tác → Output từng bước

| Bước | Làm ở đâu | Input (Bạn đưa vào gì) | Thao tác bạn thực hiện | Output (Nhận ra gì) |
|---|---|---|---|---|
| **Bước 1** | Ngoài App (CapCut / Whisper / GPT Web) | File **Kịch bản Word** + **File Voice (.mp3/.mp4)** | Tách phụ đề/timecode và chia kịch bản thành từng đoạn, từng câu, từng ý kèm mốc thời gian bắt đầu | File **`1_CSV_Timeline.csv`** lưu vào `2_CSV_PhanTich\` |
| **Bước 2** | Trong App: Tab **Gợi ý Source - Animation** | `1_CSV_Timeline.csv` + Quy tắc phong cách (`.txt`) + Kho ví dụ đã dạy AI + 5 bảng phân loại | 1. Bấm **Chọn CSV** trỏ tới `1_CSV_Timeline.csv`<br>2. Nhập gợi ý bối cảnh chung nếu cần<br>3. Bấm **Phân tích** (có thể **Pause** / **Continue**; nếu chưa xong hết vẫn bấm **Xuất** được bản nháp `_Nhap.csv`)<br>4. Kiểm tra các dòng tô vàng, sửa tay bối cảnh/mã phân loại, sau đó bấm **Xuất** (và bấm **Lưu vào Kho ví dụ** nếu muốn dạy AI) | File **`2_CSV_PhanLoaiSource.csv`** hoàn chỉnh (tự động điền sẵn sang Tab **Gen XML**) |
| **Bước 3** | Ngoài App (GPT Web) + Trong App: Tab **Silver Source** | `1_CSV_Timeline.csv` + `2_CSV_PhanLoaiSource.csv` + Danh sách kho đã có | Dùng GPT Web lập yêu cầu cần tìm; sau đó mở Tab **Silver Source**, bấm **Chọn thư mục CSV** trỏ tới `2_CSV_PhanTich\` để xem trực quan (tab này chỉ đọc, không sửa file gốc) | Bộ hồ sơ **`3_YeuCauSource.csv`** và **`3_DoiChieuDoBaoPhu.csv`** dễ đọc theo từng mã `SR_xxx` |
| **Bước 4** | Ngoài App (Trình duyệt / GPT Web + Tab **Silver Source**) | Hồ sơ từng mã `SR_xxx` hiển thị trên Tab **Silver Source** | 1. Đọc điều kiện bắt buộc / điều cần tránh ở khung chi tiết<br>2. Bấm vào chip từ khóa để copy nhanh đi tìm video/ảnh trên YouTube, Google<br>3. Tải về và đặt tên theo mã nguồn như `SR_001_01.jpg`, `SR_002_01.mp4`<br>4. Tích ô **Đã tìm xong** trên App để khỏi sót | Thư mục **ảnh và video thô** đã tải đúng yêu cầu từng mã `SR_xxx` |
| **Bước 5** | Trong App: Tab **Gold Source** | Video/tư liệu thô từ Bước 4 + Thông tin loại, cầu thủ, đội bóng, thời điểm, kỹ năng | 1. Chọn video nguồn<br>2. Kiểm tra/điền đúng **Loại**, **Cầu thủ**, **Đội bóng**, **Thời điểm** (vd: `Euro2008`, `2010`, `2008-2012`; chưa rõ để `Unknown`)<br>3. Chọn thư mục xuất `02_Clip_Da_Cat\` và ngưỡng cắt (mặc định `0.10`)<br>4. Bấm **Phân tích trước** rồi bấm **Cắt Clip** | Các clip nhỏ chuẩn tên trong `02_Clip_Da_Cat\` + file sổ cái **`catalog.csv`** được cập nhật |
| **Bước 6** | Trong App: Tab **Gen XML** | `1_CSV_Timeline.csv` + `2_CSV_PhanLoaiSource.csv` + `catalog.csv` + File **Voice** + Thư mục **Source**, **Elements**, **Sounds** (+ SRT, Texture V4 tùy chọn) | 1. Kiểm tra đủ các ô xanh ở **Trạng thái input**<br>2. Đặt tên file XML và chọn thư mục lưu `3_XML_Tu_Tool\`<br>3. Bấm **Gen XML cho Premiere**<br>4. Đọc bảng **Xác minh tài nguyên** (nếu báo thiếu file Element/SFX có thể chọn quay lại bổ sung hoặc **Vẫn tiếp tục Gen XML**) | **1 file `.xml`** nằm trong `3_XML_Tu_Tool\` kèm danh sách các cảnh thiếu Source (nếu có) |

---

## 3. Output cuối cùng mở trong Premiere Pro trông như thế nào?

Khi import file `.xml` vào Premiere Pro, timeline được xếp sẵn thành các tầng hình và tiếng như sau:

```mermaid
flowchart TD
    subgraph TIMELINE ["Timeline nhận được trong Adobe Premiere Pro"]
        V4["Tầng V4 - Texture giấy cũ hoặc Film Grain phủ suốt video"]
        VSUB["Tầng V_Subject - Người đã tách nền đè lên trên khung nếu câu đó bật Tách nền"]
        V3["Tầng V3 - Lớp phủ Design như Khung TV, Bảng số liệu, Phim 8mm theo từng câu"]
        V2["Tầng V2 - Hình hoặc Clip Source phụ nếu câu có chọn Source phụ"]
        V1["Tầng V1 - Video hoặc Ảnh Source chính kèm Zoom In/Out và chuyển cảnh"]
        A1["Tầng A1 - File Voice chính của cả bài"]
        A2["Tầng A2 - Nhạc nền BGM tự động nối liền mạch các câu cùng loại nhạc"]
        A3["Tầng A3 - Tiếng hiệu ứng SFX đặt ngay đầu câu nhấn"]
        MK["Marker màu vàng trên đầu Timeline - Báo đoạn mới và chỗ cần bạn xử lý tay"]
    end
```

### Trong Premiere Pro, phần nào đã xong và phần nào bạn làm nốt?
- **Phần Tool đã dựng sẵn (~70%–80%):** Toàn bộ Voice, nhạc nền BGM, hiệu ứng SFX, lớp phủ khung TV/bảng số liệu, chuyển động Zoom và toàn bộ các đoạn có clip khớp trong `catalog.csv`.
- **Phần bạn xử lý tay (~20%–30% còn lại):** Tool tuyệt đối **không tự lấy bừa clip khác năm hoặc khác cầu thủ** để lấp vào chỗ thiếu. Thay vào đó, timeline sẽ chừa khoảng trống và cắm **Marker vàng** để bạn nhảy thẳng tới sửa:
  - `THIEU SOURCE DUNG THOI DIEM`: Kho `catalog.csv` chưa có clip đúng cầu thủ / đội / năm / giải đấu mà câu thoại yêu cầu.
  - `CAN LAM THU CONG`: Câu đó ở Bước 2 được đánh dấu là cảnh khó hoặc chưa rõ bối cảnh nên cần bạn tự chèn hình/hiệu ứng riêng.

---

## 4. Nhánh phụ: Tạo cảnh hiệu ứng lẻ trong After Effects (Tab Tạo mới)

Nếu bạn không dựng cả video 30 phút bằng Premiere mà chỉ muốn làm **một cảnh motion graphics riêng lẻ trong After Effects**, dùng riêng Tab **Tạo mới**:

```mermaid
flowchart LR
    IN_AE["INPUT: Kéo thả Video, Ảnh, Audio lẻ vào cột trái + Gõ mô tả hiệu ứng và đặt tên Output ở cột phải"]
    ACT_AE["Bấm Tạo Project .aep hoặc Preview JSON"]
    OUT_AE["OUTPUT: File kịch bản .jsx và File dự án .aep mở sẵn trong After Effects"]

    IN_AE --> ACT_AE --> OUT_AE
```

---

## 5. Bản đồ 7 Tab trên App (Quên tab nào nhìn vào đây)

| Tab trên thanh bên trái | Dùng ở bước nào | Làm việc gì chính |
|---|---|---|
| **🧭 Tổng quan** (nút ở cuối thanh bên) | Bất cứ lúc nào | Mở bảng giải thích nhanh toàn phần mềm dùng để làm gì |
| **Tạo mới** | Nhánh riêng After Effects | Nạp media lẻ + nhập mô tả hiệu ứng → xuất `.jsx` / `.aep` |
| **Quy tắc** | Trước khi cắt hoặc phân loại | Tra cứu cách đặt tên clip chuẩn, thêm Kỹ năng, xem 5 bảng phân loại và sơ đồ thư mục |
| **Gợi ý Source - Animation** | **Bước 2** | Đưa `1_CSV_Timeline.csv` vào cho AI gợi ý 7 thông số, chỉnh tay và xuất `2_CSV_PhanLoaiSource.csv` |
| **Silver Source** | **Bước 3 & 4** | Xem đẹp `3_YeuCauSource.csv` và `3_DoiChieuDoBaoPhu.csv`, copy từ khóa đi tải nguồn thô, đánh dấu Đã tìm xong |
| **Gold Source** | **Bước 5** | Đưa video dài đã tải vào để cắt thành các clip ngắn chuẩn tên và ghi vào `catalog.csv` |
| **Gen XML** | **Bước 6 (cuối cùng)** | Gom mọi file CSV + Voice + Source + Elements + Sounds → xuất `.xml` mở trong Premiere Pro |
| **Cài đặt** | **Bước 0** | Nhập/Lưu 3 API Key, chọn thứ tự model AI, cài đường dẫn After Effects và xem lượng Token đã dùng |

---

## 6. Mẹo nhỏ khi mở sơ đồ bị lỗi hiển thị

- Nếu trên IDE hoặc GitHub hiện thông báo `Unable to render rich display`, bạn đóng tab xem trước và mở lại (`Ctrl+Shift+V`) hoặc tải lại trang web.
- Nếu muốn phóng to toàn màn hình các sơ đồ trên, copy đoạn code trong khung `mermaid` dán vào [mermaid.live](https://mermaid.live/).
