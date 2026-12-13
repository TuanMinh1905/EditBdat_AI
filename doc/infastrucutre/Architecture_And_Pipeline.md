# Kiến Trúc & Pipeline Toàn Hệ Thống — AE AI Tool (SofaZone)

> Tài liệu này vẽ lại toàn bộ bức tranh kỹ thuật và luồng sản xuất thực tế của dự án **AE AI Tool** để nhìn một lần là hiểu ngay phần mềm đang chạy theo những lớp nào, tab nào nối với tab nào, và dữ liệu đi từ kịch bản thô đến file Premiere/After Effects ra sao.
>
> - **Cập nhật:** `2026-12-14`
> - **Tóm tắt chính thức:** [doc/official/Summary.md](../official/Summary.md)
> - **Rule code bắt buộc:** [.agents/AGENTS.md](../../.agents/AGENTS.md)

---

## 1. Bức tranh 30 giây (Gỡ rối nhanh)

Trong cùng một ứng dụng **AE AI Tool**, hệ thống phục vụ **2 nhánh làm việc độc lập** nhưng dùng chung cấu hình **Cài đặt** (API Keys, Model, Đường dẫn):

1. **Nhánh chính — Dây chuyền Premiere Pro (SofaZone 6 Trạm):**
   - Dùng cho video phân tích bóng đá dài (30 phút, 300–400 dòng lời thoại).
   - Đi qua các tab theo thứ tự: **`Quy tắc`** → **`Gợi ý Source - Animation`** (Tool 1) → **`Silver Source`** → **`Gold Source`** (Tool B) → **`Gen XML`** (Tool A) → **Premiere Pro**.
2. **Nhánh phụ — After Effects (Motion Graphics lẻ):**
   - Dùng cho từng cảnh hiệu ứng nâng cao riêng biệt trong After Effects.
   - Chạy độc lập trong tab **`Tạo mới`**: chọn Media + nhập Prompt → AI sinh Timeline JSON → sinh script `.jsx` → mở `AfterFX.exe` tạo `.aep`.

---

## 2. Sơ đồ Kiến trúc Hệ thống 4 Lớp

Ứng dụng tuân theo mô hình **Renderer không bao giờ gọi trực tiếp Python hay After Effects**. Mọi luồng đi bắt buộc: `Renderer (src/)` ↔ `Preload (contextBridge)` ↔ `Main Process (main.js)` → `HTTP 127.0.0.1:5599 (python/main.py)` → `File System / FFmpeg / AI APIs / AE`.

```mermaid
flowchart TD
    subgraph L1 ["Lớp 1 - Frontend Renderer"]
        UI_HTML["src/index.html - 7 Tab chính và Modals"]
        UI_JS["src/renderer.js - State, Resizers, Bảng 5 phân loại"]
        UI_HELP["src/workflowHelp.js - Quy tắc Tổng quan, Tab, 39 Container"]
        UI_CSS["src/index.css - Dark theme và CSS container responsive"]
        LOCAL["localStorage - sg_analysis, tiến độ Silver, kỹ năng, kích thước UI"]
        UI_HTML --> UI_JS
        UI_HTML --> UI_HELP
        UI_CSS --> UI_HTML
        UI_JS <--> LOCAL
    end

    subgraph L2 ["Lớp 2 - Electron Bridge và Main Process"]
        PRELOAD["preload.js - contextBridge window.api"]
        MAIN["main.js - 42 IPC Handlers và quản lý child Python UTF-8"]
        USERDATA["Electron userData - settings.json, session.json, workflow-backups"]
        WFDOC["doc/workflows/tab.html - Tài liệu quy tắc theo tab"]
        PRELOAD <--> MAIN
        MAIN <--> USERDATA
        MAIN <--> WFDOC
    end

    subgraph L3 ["Lớp 3 - Python Backend Flask và Waitress cổng 5599"]
        API_HUB["python/main.py - 25 Flask routes và 8 Waitress workers"]
        ROUTER["Cụm AI và Routing - ai_provider_router.py, gemini_key_pool.py, gemini_client.py, token_tracker.py"]
        TOOL1["Cụm Tool 1 - source_suggester.py, source_metadata.py"]
        SILVER["Cụm Silver Source - silver_source.py"]
        TOOLB["Cụm Tool B Gold Source - clip_splitter.py, source_metadata.py"]
        TOOLA["Cụm Tool A Gen XML - premiere_xml_generator.py, asset_service.py, subject_isolator.py"]
        AE_MOD["Cụm Nhánh AE - media_analyzer.py, timeline_validator.py, jsx_generator.py, preset_catalog.py"]
        API_HUB --> TOOL1
        API_HUB --> SILVER
        API_HUB --> TOOLB
        API_HUB --> TOOLA
        API_HUB --> AE_MOD
        TOOL1 --> ROUTER
        AE_MOD --> ROUTER
    end

    subgraph L4 ["Lớp 4 - Kho Dữ Liệu, Templates và Công Cụ Ngoài"]
        TPL["templates và schemas - classifications.json, element_map.json, sound_map.json, timeline.schema.json"]
        DISK["Kho D:/Edit SofaZone - Elements, Sounds, 02_Clip_Da_Cat, 03_Projects"]
        AI_EXT["Cloud AI - Google Gemini API và OpenAI Responses gpt-6.1-sol"]
        MEDIA_BIN["Media Tools - FFmpeg, FFprobe 8.x và rembg U2-Net"]
        ADOBE["Adobe Apps - Premiere Pro FCP XML và AfterFX.exe"]
    end

    UI_JS -->|IPC invoke| PRELOAD
    UI_HELP -->|IPC doc| PRELOAD
    MAIN -->|HTTP 127.0.0.1| API_HUB

    TOOL1 --> TPL
    TOOLA --> TPL
    AE_MOD --> TPL
    ROUTER -->|HTTPS JSON| AI_EXT
    TOOLB --> MEDIA_BIN
    TOOLA --> MEDIA_BIN
    AE_MOD --> MEDIA_BIN
    SILVER -->|Chỉ đọc CSV| DISK
    TOOL1 --> DISK
    TOOLB --> DISK
    TOOLA --> DISK
    TOOLA -->|Xuất file xml| ADOBE
    AE_MOD -->|Xuất jsx và chạy -r| ADOBE
```

---

## 3. Sơ đồ Pipeline Sản xuất End-to-End

### A. Nhánh chính: Dây chuyền 6 Trạm (Kịch bản + Voice → File FCP XML Premiere)

Mỗi dòng trong `1_CSV_Timeline.csv` đại diện cho một **Clip A** gồm 7 thuộc tính: Timeline + Voice (`A1`), Source (`V1`/`V2`), Lớp phủ Design (`V3`/`V4` + `V_Subject`), Animation, BGM (`A2`), SFX (`A3`) và Ngữ cảnh lịch sử (`cau_thu`, `doi_bong`, `thoi_diem`, `su_kien`).

```mermaid
flowchart LR
    RAW["Nguyên liệu thô: Kịch bản Word và Voice mp3/mp4 và SRT"]
    T1["Trạm 1 ngoài App: CapCut, Whisper, GPT Web"]
    BOX1["Hộp 1: 1_CSV_Timeline.csv - doan, cau, y, start, text"]
    T2["Trạm 2 Tab Gợi ý Source - Tool 1 AI và Người rà soát"]
    BOX2["Hộp 2: 2_CSV_PhanLoaiSource.csv hoặc _Nhap.csv"]
    T3["Trạm 3 ngoài App và Tab Silver Source chỉ đọc"]
    BOX3["Hộp 3: 3_YeuCauSource.csv và 3_DoiChieuDoBaoPhu.csv"]
    T4["Trạm 4 Người và GPT Web: Tìm tải tư liệu theo SR_xxx"]
    BOX4["Hộp 4: Video và Ảnh thô đặt theo SR_xxx"]
    T5["Trạm 5 Tab Gold Source - Tool B FFmpeg Scene Detect"]
    BOX5["Hộp 5: Clip con chuẩn tên v2 và catalog.csv schema v2"]
    T6["Trạm 6 Tab Gen XML - Tool A Verify Assets và SI và XML"]
    OUT["Sản phẩm: File FCP XML xmeml v4 mở trong Premiere Pro"]

    RAW --> T1 --> BOX1 --> T2 --> BOX2 --> T3 --> BOX3 --> T4 --> BOX4 --> T5 --> BOX5 --> T6 --> OUT
    BOX1 -->|Khớp thời lượng từng ý| T6
    BOX2 -->|Gắn mã Source, Element, Anim, BGM, SFX, SI| T6
```

### B. Cấu trúc các Track trong file FCP XML đầu ra (Gen XML)

```mermaid
flowchart TD
    subgraph XML ["Sequence Premiere Pro - 1920x1080, 30 FPS, id sequence-1"]
        V4["Track V4: Texture và Film Grain phủ toàn video - opacity 15%"]
        VSUB["Track V_Subject: Người tách nền rembg PNG khi si là yes"]
        V3["Track V3: Lớp phủ Design Element theo clip và Fade 10 frames"]
        V2["Track V2: Source phụ nếu có"]
        V1["Track V1: Source chính từ catalog.csv và Ken Burns Zoom và Transitions"]
        A1["Track A1: Voice chính MP3 hoặc MP4 toàn bài"]
        A2["Track A2: Nhạc nền BGM - nối liền cùng mã và liền frame, gain 0.15"]
        A3["Track A3: Hiệu ứng SFX - đầu câu, tối đa 3s, gain 0.6"]
        MK["Sequence Markers: DOAN X, THIEU SOURCE DUNG THOI DIEM, CAN LAM THU CONG"]
    end
```

> **Quy tắc vàng của Matcher (Tool A):** Tuyệt đối không lấy clip sai cầu thủ, sai đội bóng hoặc sai thời điểm lịch sử để lấp chỗ trống. Câu thiếu clip đúng điều kiện → chừa khoảng trống và gắn marker `THIEU SOURCE DUNG THOI DIEM`. Câu đánh dấu làm tay → giữ trống Source và gắn marker `CAN LAM THU CONG`.

### C. Nhánh phụ: Tạo Project After Effects (Tab Tạo mới)

```mermaid
flowchart LR
    M["Media Files - Video, Ảnh, Audio"] -->|FFprobe| MA["media_analyzer.py - Đọc độ phân giải, thời lượng, fps"]
    P["Prompt và Preset nhanh"] --> AI["AIProviderRouter - Gemini Key 1 hoặc Key 2 hoặc OpenAI Key 3"]
    MA --> AI
    AI -->|JSON| VAL["timeline_validator.py kiểm tra theo timeline.schema.json"]
    VAL --> JSX["jsx_generator.py và templates/ae_runtime.jsx"]
    JSX --> OUTJSX["File .jsx"]
    OUTJSX -->|AfterFX.exe -r| AEP["File Project .aep"]
```

---

## 4. Sơ đồ Luồng AI Provider Router & Phiên Phân tích (Tab Gợi ý Source)

Mọi tác vụ sinh/phân tích nội dung AI trong app đều đi qua **`AIProviderRouter`** (`python/ai_provider_router.py`). Riêng Tab **Gợi ý Source - Animation** chia bài thành từng nhóm tối đa **8 dòng** kèm ngữ cảnh toàn bài (`context_rows`) và nhóm liền trước (`previous_rows`).

```mermaid
flowchart TD
    START["Chọn 1_CSV_Timeline.csv rồi bấm Phân tích hoặc Continue"]
    BATCH["Lấy nhóm tối đa 8 dòng chưa xong kèm context_rows và previous_rows"]
    CHECK_PREF{"Lượt này đã khóa dùng OpenAI Key 3?"}
    K1{"Key 1 bật Sử dụng và đã Lưu?"}
    G1["Thử lần lượt tối đa 8 model Gemini Key 1"]
    K2{"Key 2 bật Sử dụng và đã Lưu?"}
    G2["Thử lần lượt tối đa 8 model Gemini Key 2"]
    K3{"OpenAI Key 3 bật Sử dụng và đã Lưu?"}
    OAI_CALL["Gọi OpenAI Responses API model gpt-6.1-sol với JSON Schema"]
    PAUSE["Trả all_providers_failed - Phiên chuyển PAUSED và giữ kết quả đã xong"]
    VALIDATE["Kiểm tra row_index, mã 5 bảng, lý do - sai thì bổ sung 1 lần"]
    SAVE_SNAP["Cập nhật bảng và Lưu snapshot localStorage.sg_analysis"]
    MORE{"Còn dòng pending hay User bấm Pause?"}
    PAUSED_USER["Đã tạm dừng - dùng được Nạp CSV, Lưu kho ví dụ, Xuất nháp _Nhap.csv"]
    DONE["Hoàn tất - Xuất 2_CSV_PhanLoaiSource.csv và tự gắn sang Gen XML"]

    START --> BATCH
    BATCH --> CHECK_PREF
    CHECK_PREF -->|Có| OAI_CALL
    CHECK_PREF -->|Không| K1
    K1 -->|Có| G1
    K1 -->|Không| K2
    G1 -->|Thành công| VALIDATE
    G1 -->|Quota 429 hoặc Mạng 503 sau retry 1 lần| K2
    K2 -->|Có| G2
    K2 -->|Không| K3
    G2 -->|Thành công| VALIDATE
    G2 -->|Hết model hoặc lỗi mạng sau retry 1 lần| K3
    K3 -->|Có| OAI_CALL
    K3 -->|Không| PAUSE
    OAI_CALL -->|Thành công và giữ OpenAI hết lượt| VALIDATE
    OAI_CALL -->|Lỗi| PAUSE
    VALIDATE --> SAVE_SNAP
    SAVE_SNAP --> MORE
    MORE -->|Còn dòng và không Pause| BATCH
    MORE -->|Bấm Pause giữa chừng| PAUSED_USER
    MORE -->|Đã xong 100 phần trăm| DONE
```

---

## 5. Bảng Tra cứu Nhanh: Tab ↔ IPC ↔ API Backend ↔ Dữ liệu

| Tab giao diện | Nhóm IPC chính (`main.js` / `preload.js`) | Flask Endpoints (`python/main.py`) | Module Backend (`python/`) | Dữ liệu / Config liên quan |
|---|---|---|---|---|
| **Tổng quan** | `get-workflow-document`, `save-workflow-document` | — | — | `doc/workflows/overview.html` |
| **Tạo mới (AE)** | `select-files`, `analyze-media`, `get-timeline-preview`, `export-jsx-only`, `generate-project`, `open-file`, `open-output-folder` | `/api/analyze`, `/api/preview-timeline`, `/api/export-jsx`, `/api/generate` | `media_analyzer.py`, `timeline_validator.py`, `jsx_generator.py`, `preset_catalog.py`, `ai_provider_router.py` | `schemas/timeline.schema.json`, `templates/ae_runtime.jsx`, `templates/brand_kit.json`, `output/` |
| **Quy tắc** | Chia sẻ lưu bảng phân loại qua `suggester-save-classifications` | `/api/source-suggester/save-classifications` | `source_suggester.py`, `source_metadata.py` | `templates/classifications.json`, `localStorage` kỹ năng |
| **Gợi ý Source - Animation** | `suggester-get-state`, `suggester-save-classifications`, `suggester-save-rules`, `suggester-load-csv`, `suggester-suggest`, `suggester-save-examples`, `suggester-delete-example`, `suggester-export-csv` | `/api/source-suggester/get-state`, `/save-classifications`, `/save-rules`, `/load-csv`, `/suggest`, `/save-examples`, `/delete-example`, `/export-csv` | `source_suggester.py`, `source_metadata.py`, `ai_provider_router.py`, `gemini_key_pool.py` | `templates/classifications.json`, `source_style_rules.txt`, `source_examples.json`, `localStorage.sg_analysis` |
| **Silver Source** | `silver-source-load`, `select-directory`, `select-csv-file`, `open-file` | `/api/silver-source/load` | `silver_source.py` | `3_YeuCauSource.csv`, `3_DoiChieuDoBaoPhu.csv`, `localStorage` tiến độ |
| **Gold Source** | `select-video-file`, `clip-splitter-parse-filename`, `clip-splitter-analyze`, `clip-splitter-split`, `clip-splitter-catalog` | `/api/clip-splitter/parse-filename`, `/analyze`, `/split`, `/reclassify`, `/catalog` | `clip_splitter.py`, `source_metadata.py` | `catalog.csv` (`schema_version=2`), thư mục `02_Clip_Da_Cat` |
| **Gen XML** | `verify-assets`, `asset-previews`, `premiere-generate-xml`, `select-csv-file`, `select-voice-file`, `select-srt-file`, `select-directory` | `/api/verify-assets`, `/api/asset-thumbnail`, `/api/asset-thumbnail/<token>/<filename>`, `/api/premiere/generate-xml` | `premiere_xml_generator.py`, `asset_service.py`, `subject_isolator.py`, `source_metadata.py` | `templates/element_map.json`, `templates/sound_map.json`, `1_CSV_Timeline.csv`, `2_CSV_PhanLoaiSource.csv`, `catalog.csv` |
| **Cài đặt** | `get-settings`, `save-settings`, `save-api-key`, `get-token-usage`, `reset-token-usage`, `browse-ae-exe`, `open-external` | `/api/health`, `/api/token-usage/get`, `/api/token-usage/reset` | `token_tracker.py`, `ai_provider_router.py`, `gemini_key_pool.py` | `userData/settings.json`, `userData/session.json` |

---

## 6. Mẹo khi trình xem Markdown không render được biểu đồ

- Nếu một tab Preview trên IDE hoặc GitHub báo `Unable to render rich display` do cache cũ hoặc nghẽn render tạm thời: đóng và mở lại Markdown Preview (hoặc bấm `Ctrl+Shift+V` trong VS Code / tải lại trang trên GitHub).
- Nếu cần xem toàn màn hình, zoom lớn để đọc chi tiết: copy phần code bên trong khối ```` ```mermaid ```` dán trực tiếp vào [mermaid.live](https://mermaid.live/).
