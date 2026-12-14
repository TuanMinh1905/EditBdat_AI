# AE AI Tool — Project Rules

> File này là **luật chơi bắt buộc** cho toàn bộ project. Mọi tính năng mới, mọi sửa đổi code đều phải tuân theo các quy tắc dưới đây. Nếu cần thay đổi Rule, phải ghi lại lý do trong mục "Lịch sử thay đổi Rule" ở cuối file.
>
> **AI: Luôn đọc file này trước khi viết code. Sau khi hoàn thành chức năng mới, tự động update file này.**

---

## 1. Tech Stack & Phiên bản

| Thành phần | Công nghệ | Phiên bản | Ghi chú |
|---|---|---|---|
| Desktop UI | Electron | 28.x | Frameless window, custom titlebar |
| Frontend | HTML + Vanilla CSS + Vanilla JS | — | KHÔNG dùng framework (React, Vue...) |
| Backend | Python | 3.13 | Chạy như child process của Electron |
| Web server | Flask + waitress | Flask 3.1, waitress 3.0 | Chạy local tại `127.0.0.1:5599` |
| AI API | Google Gemini + OpenAI Responses | Model chỉnh trong Cài đặt | `google-genai` + `httpx` sẵn có; hết model Key 1 → hết model Key 2 → OpenAI Key 3 (`gpt-6.1-sol`) |
| Media analysis | FFprobe | 8.x | Đã cài sẵn trên máy |
| After Effects | ExtendScript (.jsx) | AE 2021 | Path: `C:\Program Files\Adobe\Adobe After Effects 2021\Support Files\AfterFX.exe` |
| OS | Windows | 10/11 | Encoding mặc định là `cp1252`, cần xử lý UTF-8 |

**Quy tắc:** Không thay đổi tech stack khi chưa có lý do rõ ràng và ghi lại.

---

## 2. Cấu trúc thư mục

```
Code_AI/
├── .agents/
│   └── AGENTS.md                    ← FILE NÀY — Rule chính
├── package.json                     # Electron config
├── main.js                          # Electron main process
├── preload.js                       # IPC bridge (contextBridge)
├── src/                             # ── FRONTEND ──
│   ├── index.html                   # UI chính (7 tab: Tạo mới, Quy tắc, Gợi ý Source - Animation, Silver Source, Gold Source, Gen XML, Cài đặt)
│   ├── index.css                    # CSS duy nhất (design system)
│   ├── renderer.js                  # UI logic chính
│   ├── workflowHelp.js              # Nút & hộp thoại Quy tắc Tổng quan, từng Tab và từng Container
│   ├── workflows/                   # Tài liệu quy tắc hiển thị trên App (workflows.css + overview.html + 7 file {tab}.html)
│   ├── testWorkflowHelp.js          # Kiểm thử tài liệu quy tắc Tổng quan, Tab & Container
│   └── testSilverSource.js          # Kiểm thử tab Silver Source & đổi tên Gold Source (không mở Electron)
├── python/                          # ── BACKEND ──
│   ├── requirements.txt             # Python dependencies
│   ├── main.py                      # Flask API server (entry point, port 5599)
│   ├── media_analyzer.py            # Phân tích media bằng FFprobe
│   ├── gemini_client.py             # Gọi Gemini API
│   ├── gemini_key_pool.py           # Thử hết model Key 1 rồi Key 2, quota/cooldown và retry mạng
│   ├── ai_provider_router.py        # Dự phòng Gemini → OpenAI, giữ OpenAI trong lượt, lỗi hết lựa chọn có thể Continue
│   ├── test_ai_provider_router.py   # Adapter Responses, thứ tự key/model và tích hợp API, không gọi thật
│   ├── test_gemini_key_pool.py      # Kiểm thử quota/key dự phòng, không gọi API thật
│   ├── timeline_validator.py        # Validate timeline JSON
│   ├── jsx_generator.py             # Sinh script .jsx cho After Effects
│   ├── clip_splitter.py             # Tool B: cắt highlight → clip nhỏ + catalog.csv
│   ├── source_suggester.py          # Tool 1: AI gợi ý phân loại 5 bảng (Source/Element/Anim/BGM/SFX) theo phong cách (RAG Embedding + Rules)
│   ├── silver_source.py             # Đọc & tổng hợp CSV Silver Source (3_YeuCauSource & 3_DoiChieuDoBaoPhu)
│   ├── test_silver_source.py        # Kiểm thử đọc CSV Silver Source & endpoint /api/silver-source/load
│   ├── token_tracker.py             # Đếm & lưu số lượng Token Gemini API đã sử dụng theo từng API Key
│   ├── subject_isolator.py          # Subject Isolation: tách người khỏi nền ảnh bằng rembg (U2-Net) → PNG trong suốt
│   └── premiere_xml_generator.py    # Tool A: sinh FCP XML (xmeml v4) cho Premiere Pro — V1/V2 Source, V3 Element, V_Subject (SI), V4 Texture, A1 Voice, A2 BGM, A3 SFX
├── schemas/
│   └── timeline.schema.json         # JSON Schema cho timeline
├── templates/                       # Template JSX, preset effects, element map, sound map
│   ├── classifications.json         # Bảng Phân loại 5 bảng: Source, Element, Animation, BGM, SFX (cập nhật trực tiếp từ UI)
│   ├── element_map.json             # Mapping element_id → file overlay/texture
│   ├── sound_map.json               # Mapping bgm/sfx code → file âm thanh (Background/ + SFX/)
│   ├── source_style_rules.txt       # Quy tắc phong cách chọn Source của user
│   └── source_examples.json         # Kho ví dụ câu thoại → loai_source (kèm vector embedding)
├── output/                          # Thư mục chứa .jsx và .aep output
└── doc/                             # Tài liệu, ghi chú Markdown của user
    ├── Summary.md                   # Summary chính thức hệ thống (bắt buộc cập nhật sau mỗi task)
    ├── infastrucutre/
    │   ├── Overview.md                       # Tổng quan Project (bản user tự rút gọn để đọc nhanh)
    │   ├── Overview_Detail.md                # Tổng quan Project (bản chi tiết đầy đủ song song với Overview.md)
    │   ├── EditBdat_AI_Visual_Workflow.pdf   # Sơ đồ trực quan quy trình làm việc của user
    │   └── images/                           # Ảnh minh họa nhúng trong Overview.md và Overview_Detail.md
    └── issue_target/                # Tài liệu nháp, log lịch sử và ghi chú vấn đề cũ
```

### Quy tắc thư mục:
- **Frontend** (HTML/CSS/JS) chỉ nằm trong `src/`
- **Backend** (Python) chỉ nằm trong `python/`
- **Schema** nằm trong `schemas/`
- **Template/Preset** nằm trong `templates/`
- **Tài liệu** nằm trong `doc/`
- **KHÔNG** tạo file code trực tiếp ở thư mục gốc (trừ `main.js`, `preload.js`, `package.json`)

---

## 3. Kiến trúc hệ thống

```
┌──────────────────────────────────────────────┐
│              Electron (main.js)               │
│  ┌──────────┐          ┌──────────────────┐  │
│  │ Renderer │◄──IPC──►│ Main Process      │  │
│  │ (UI)     │          │ (spawn Python,    │  │
│  │          │          │  HTTP calls)      │  │
│  └──────────┘          └────────┬─────────┘  │
│                                 │ HTTP        │
│                        ┌────────▼─────────┐  │
│                        │ Python Flask API  │  │
│                        │ (port 5599)       │  │
│                        └────────┬─────────┘  │
│                                 │ subprocess  │
│                        ┌────────▼─────────┐  │
│                        │ After Effects     │  │
│                        │ (AfterFX.exe -r)  │  │
│                        └──────────────────┘  │
└──────────────────────────────────────────────┘
```

### Luồng giao tiếp:
1. **Renderer ↔ Main Process:** qua `ipcMain.handle()` + `ipcRenderer.invoke()` (contextBridge)
2. **Main Process → Python:** qua HTTP POST đến `127.0.0.1:5599`
3. **Python → After Effects:** qua `subprocess.run(['AfterFX.exe', '-r', 'script.jsx'])`

### Quy tắc:
- Renderer **KHÔNG BAO GIỜ** gọi trực tiếp Python hay After Effects
- Mọi giao tiếp phải đi qua **preload.js** (contextBridge) → **main.js** (IPC handler) → **Python** (HTTP)
- Python backend chạy ở `127.0.0.1:5599`, không expose ra ngoài

---

## 4. Quy tắc đặt tên

### Files:
- Python: `snake_case.py` (ví dụ: `media_analyzer.py`)
- JavaScript: `camelCase.js` (ví dụ: `renderer.js`)
- CSS: `kebab-case.css` hoặc tên tương ứng HTML
- JSX templates: `snake_case.jsx`
- Schemas: `snake_case.schema.json`

### Biến & hàm:
- **Python:** `snake_case` cho hàm và biến, `PascalCase` cho class
- **JavaScript:** `camelCase` cho hàm và biến, `PascalCase` cho class
- **CSS:** `kebab-case` cho class, dùng CSS Variables (`--tên-biến`)
- **IPC channels:** `kebab-case` (ví dụ: `'select-files'`, `'generate-project'`)
- **API endpoints:** `/api/kebab-case` (ví dụ: `/api/analyze`, `/api/generate`)

### HTML IDs:
- `kebab-case`, mô tả rõ ràng (ví dụ: `btn-generate`, `media-list`, `setting-api-key`)

---

## 5. Quy trình thêm tính năng mới

### Checklist bắt buộc:
1. ☐ Xác định tính năng thuộc phần nào: **Frontend** (src/) hay **Backend** (python/) hay **cả hai**
2. ☐ Nếu cần API endpoint mới → thêm trong `python/main.py`
3. ☐ Nếu cần IPC channel mới → thêm trong `main.js` (handler) + `preload.js` (expose) + `renderer.js` (gọi)
4. ☐ Nếu thay đổi timeline JSON → cập nhật `schemas/timeline.schema.json`
5. ☐ Nếu thêm effect/transition mới → cập nhật `jsx_generator.py` + schema
6. ☐ Error handling: mọi API call phải có try/catch
7. ☐ Log: dùng hàm `log()` trong Python, `addLog()` trong JS
8. ☐ **Update file AGENTS.md này** nếu có thay đổi cấu trúc hoặc quy tắc mới

### Thứ tự thực hiện:
1. **Schema first** — Nếu ảnh hưởng data flow, sửa schema trước
2. **Backend** — Viết Python logic/API endpoint
3. **IPC bridge** — Thêm handler trong main.js + preload.js
4. **Frontend** — Thêm UI + gọi API
5. **Test** — Chạy app kiểm tra
6. **Update Rule** — Ghi lại thay đổi

---

## 6. Coding Style

### Python:
```python
# Mọi hàm public phải có docstring
def analyze(self, filepath):
    """Phân tích một media file, trả về metadata dict."""
    ...


# Error handling bắt buộc
try:
    result = do_something()
except Exception as e:
    log(f"Lỗi: {str(e)}")
    return {"error": str(e)}

# Import thứ tự: stdlib → third-party → local
import os
import json
from flask import Flask
from media_analyzer import MediaAnalyzer
```

### JavaScript:
```javascript
// DOM elements gom vào object `dom`
const dom = {
  btnGenerate: $('#btn-generate'),
  mediaList: $('#media-list')
};

// State gom vào object `state`
const state = {
  mediaFiles: [],
  isGenerating: false
};

// Error handling bắt buộc cho mọi async call
try {
  const result = await window.api.someCall();
  if (result.error) throw new Error(result.error);
} catch (err) {
  addLog(`Lỗi: ${err.message}`, 'error');
}
```

### CSS:
```css
/* Dùng CSS Variables (design tokens) trong :root */
:root {
  --bg-primary: #07070d;
  --accent-primary: #8B5CF6;
  --transition-base: 250ms cubic-bezier(0.4, 0, 0.2, 1);
}

/* Class names mô tả rõ ràng */
.media-item { }
.btn-generate { }
.progress-fill { }
```

### ExtendScript (.jsx):
```javascript
// Luôn bọc trong IIFE và suppress dialogs
(function() {
    app.beginSuppressDialogs();
    try {
        // ... code ...
    } catch (err) {
        alert("AE AI Tool Error: " + err.toString());
    } finally {
        app.endSuppressDialogs(false);
    }
})();

// Mọi thao tác effect/property phải try/catch riêng
try {
    var effect = layer.property("Effects").addProperty("ADBE Gaussian Blur 2");
} catch(e) { /* Effect không khả dụng */ }
```

---

## 7. Lỗi đã gặp & Cách phòng tránh

| # | Lỗi | Nguyên nhân | Cách phòng |
|---|---|---|---|
| 1 | `UnicodeEncodeError: 'charmap' codec can't encode` | Windows console dùng `cp1252`, không hỗ trợ tiếng Việt | **Bắt buộc** thêm code fix encoding ở đầu `main.py`: `sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')` |
| 2 | `500 Internal Server Error` trả về HTML thay vì JSON | Flask exception không được catch | `callPython()` trong `main.js` phải xử lý cả response HTML (status >= 500) |
| 3 | `cache_util_win.cc: Unable to move cache` | Electron GPU cache conflict trên Windows | Thêm `app.commandLine.appendSwitch('disable-gpu-shader-disk-cache')` trong `main.js` |
| 4 | Python process thoát nhưng port vẫn bị chiếm | Process cũ chưa release port | Cần kill process trên port 5599 trước khi start lại |
| 5 | `gemini-3.8-flash` trả `text=None`, `finish_reason=MAX_TOKENS` | Thinking model dùng hết output tokens cho thinking, không còn cho response | Dùng `types.GenerateContentConfig` với `ThinkingConfig(thinking_budget=4096)` và tăng `max_output_tokens` lên 16384+ |
| 6 | AE: `Unable to call "setValueAtTime" - Value is not an array` | `jsx_generator.py` không phân biệt kiểu giá trị (array vs số) cho từng property | Thêm `_format_keyframe_value()` — position/scale cần array, opacity/rotation cần số đơn |
| 7 | `404 NOT_FOUND: model models/gemini-2.x-flash is no longer available` | Google thường xuyên deprecate model cũ | Luôn dùng tên model mới nhất trong `gemini_client.py`. Hiện tại: `gemini-3.8-flash`. Kiểm tra AGENTS.md mục Tech Stack trước khi đổi |
| 8 | Premiere "File Import Failure" khi import XML | `pathurl` trong XML chứa khoảng trắng chưa encode | Dùng `urllib.parse.quote()` với `safe='/:.-_'` để URL-encode path → `D:/Edit%20SofaZone/...` |
| 9 | Premiere import XML thành công nhưng không thấy sequence trong timeline | `<sequence>` element thiếu `id` attribute | Bắt buộc thêm `id="sequence-1"` vào thẻ `<sequence>` trong FCP XML |
| 10 | `pick_clips()` trả về 0 clips dù catalog có dữ liệu | Key lookup dùng `'mixed'` không khớp với giá trị thực trong catalog | Dùng `norm()` cho cả key lẫn lookup; index theo `(norm(loai), norm(cau_thu))` |
| 11 | `app.commandLine` TypeError khi khởi động Electron | `app.commandLine.appendSwitch()` gọi trực tiếp có thể fail nếu electron context chưa sẵn | Bọc bằng guard: `if (app && app.commandLine) { app.commandLine.appendSwitch(...) }` |
| 12 | `npm start` chạy từ terminal agent bị lỗi / không hiện UI | Electron cần môi trường GUI Windows thật, không chạy được headless | Luôn yêu cầu user tự chạy `npm start` trên terminal máy, không dùng agent terminal |
| 13 | PowerShell không nhận `&&` để nối lệnh | PowerShell dùng `;` thay vì `&&` như bash | Dùng `cd "path"; npm start` thay vì `cd "path" && npm start` |
| 14 | `edit_file` báo "target not found" dù nhìn có vẻ đúng | Whitespace hoặc escape character không khớp chính xác byte-by-byte | Dùng Python script đọc file → thay thế theo line number → ghi lại. Tránh dùng `edit_file` cho JS/regex phức tạp |
| 15 | Tab HTML mới thêm vào bị đen/không hiện nội dung | `<main>` tab bị đặt ngoài `.app-container` → không có CSS sizing | Mọi tab mới phải nằm bên trong `<div class="app-container">`, trước `</div>` đóng container đó |
| 16 | Tab mới thiếu CSS `display: flex; flex-direction: column` | CSS class tab-content mặc định của app dùng flex layout | Mỗi tab content class PHẢI có: `display: flex; flex-direction: column; overflow: hidden;` và inner container có `flex: 1; overflow-y: auto;` |
| 17 | Các card trong tab bị ép bẹp (cắt mất nội dung bên trong) và không cuộn được | Flex item có `overflow: hidden` nằm trong flex column (`display: flex; flex-direction: column`) bị `flex-shrink: 1` mặc định ép nhỏ lại vừa chiều cao màn hình | Mọi card (`.rules-card`, `.sp-card`) nằm trong flex column container BẮT BUỘC phải có `flex-shrink: 0;` |
| 18 | Mọi nút bấm ở các tab sau không hoạt động, trạng thái kẹt ở "Đang kết nối..." | Thẻ `<script src="renderer.js"></script>` đặt TRƯỚC phần tử HTML `#modal-timeline` ở cuối `body`, làm `dom.modalTimelineClose` bị `null` → crash `initEvents()` trước khi chạy `initClipSplitter()` | `<script src="renderer.js"></script>` BẮT BUỘC phải nằm ở dòng cuối cùng trước `</body>`, sau tất cả HTML elements và modals |
| 19 | `NameError: name 'log' is not defined` khi khởi động `python/main.py` | Khởi tạo global instance `ClipSplitter(log=log)` ở dòng 47 TRƯỚC khi định nghĩa hàm `def log(message):` ở dòng 50 | Trong Python, hàm helper (`def log()`) BẮT BUỘC phải được định nghĩa trước mọi lệnh khởi tạo global instance truyền hàm đó làm tham số |
| 20 | Premiere "File Import Failure" cho XML có ảnh PNG (stillframe) | PNG `<file>` elements có `<audio>` nhưng KHÔNG có `<video>` trong `<media>` block | Trong `_make_clip_item()`: ALL files phải có `<video>` với `<samplecharacteristics>` (width/height). Chỉ non-image files mới có `<audio>` |
| 21 | Voice file (.mp4) trên audio track thiếu `<video>` trong media block | Voice `.mp4` chỉ có `<audio>` trong `<media>`, thiếu `<video>` → Premiere có thể báo lỗi | Thêm `<video><samplecharacteristics>` với width/height vào voice file `<media>` block |
| 22 | Bảng Phân loại rỗng và các nút trong tab mới không phản hồi (`ReferenceError: Cannot access 'DEFAULT_SOURCE_TYPES' before initialization`) | Lệnh gọi `init();` đặt ở giữa file `src/renderer.js` (dòng 1002), trong khi các hằng số `const DEFAULT_SOURCE_TYPES`, `const DEFAULT_ANIMATION_TYPES` khai báo ở dưới (dòng 1797+). Hàm `function initSourceSuggester()` được hoist nhưng `const` nằm trong Temporal Dead Zone (TDZ) gây crash hàm khởi tạo | Lệnh gọi `init();` trong `src/renderer.js` **BẮT BUỘC** phải đặt ở dòng cuối cùng của file (sau tất cả khai báo `const`/`let`/`function`), và từng hàm `init*()` bên trong `init()` phải được bọc `try/catch` độc lập |
| 23 | Mermaid báo `"Unable to render rich display"` trên GitHub / Markdown Preview | Dùng mũi tên hai chiều kèm nhãn `<-->|"..."|`, ký tự đặc biệt (`\`, `->`, `>=`, `;`, `&`, `@`, `*`) hoặc dấu `(`/`)`/`:` trong tiêu đề `subgraph` và nhãn cạnh | Chỉ dùng `-->|Nhãn ngắn|` hoặc `<-->` không nhãn; tránh `\`, `;`, `->`, `>=`, `&`, `@`, `*` và thẻ HTML trong Mermaid; viết tiêu đề subgraph dạng `subgraph ID ["Tiêu đề"]` |

**Quy tắc:** Khi gặp lỗi mới và đã fix → thêm vào bảng trên.

---

## 8. Quy tắc đặc biệt cho AI (khi code với Gemini/AI assistant)

> **Tóm tắt 4 nguyên tắc BẮT BUỘC sau mỗi task quan trọng:**
> 1. **Auto Push lên GitHub bằng tiếng Việt (KHÔNG thêm icon/emoji bậy bạ)** và **KHÔNG tự tiện xóa comment của user** (nếu buộc phải xóa vì thay đoạn code thì phải hỏi ý kiến user trước) — xem mục **#13** & **#17**.
> 2. **Tạo và luôn cập nhật file Summary (`doc/Summary.md`)** để conversation khác đọc vào vẫn hiểu rõ toàn hệ thống — xem mục **#15**.
> 3. **Tạo và luôn cập nhật Quy tắc của Tổng quan, từng Tab và từng Container** ngay trên giao diện App dưới dạng nút bấm nhỏ gọn không chiếm không gian — xem mục **#16**.
> 4. **Tạo và luôn cập nhật Rule code (`.agents/AGENTS.md`)** để các task sau tuân thủ nhất quán, không làm loãng/loạn hệ thống — xem mục **#18**.

1. **Luôn đọc file AGENTS.md này trước khi bắt đầu code**
2. **Không tự ý thay đổi tech stack** (ví dụ: đổi từ Flask sang FastAPI, đổi từ Vanilla JS sang React)
3. **Không tạo file mới ngoài cấu trúc thư mục đã định** mà không ghi lại
4. **Mọi print/log tiếng Việt phải an toàn encoding** (dùng hàm `log()` đã có, không `print()` trực tiếp)
5. **Sau khi hoàn thành tính năng mới → tự động update file này:**
   - Thêm file mới vào mục "Cấu trúc thư mục" (nếu có)
   - Thêm lỗi mới vào mục "Lỗi đã gặp" (nếu có)
   - Thêm quy tắc mới nếu phát hiện pattern quan trọng
6. **Nếu cần thay đổi Rule → ghi lại trong "Lịch sử thay đổi Rule"** kèm lý do
7. **Khi thêm tab mới hoặc card mới vào UI:**
   - HTML của tab phải nằm trong `<div class="app-container">` (trước `</div>` đóng container)
   - CSS tab-content class phải có: `flex: 1; min-height: 0; display: flex; flex-direction: column; overflow: hidden;`
   - Container cuộn bên trong phải có: `flex: 1; min-height: 0; overflow-y: auto;`
   - **BẮT BUỘC:** Mọi thẻ card con (`.rules-card`, `.sp-card`, v.v.) nằm trong flex column (`flex-direction: column`) phải có `flex-shrink: 0;` (đặc biệt khi card có `overflow: hidden`), nếu không Flexbox sẽ ép dẹt card thay vì cho phép cuộn!
   - Phải thêm case vào hàm `switchTab()` trong `renderer.js`
8. **Khi thêm API endpoint Flask mới:**
   - Thêm endpoint trong `python/main.py`
   - Thêm IPC handler trong `main.js`
   - Expose trong `preload.js` (contextBridge)
   - Gọi từ `renderer.js` với `window.api.tênHàm()`
   - Đảm bảo params gửi lên khớp CHÍNH XÁC với tên field Flask endpoint expect
9. **Khi patch file JS/HTML phức tạp:** Dùng Python script thay vì `edit_file` nếu có escape characters hoặc regex patterns để tránh lỗi "target not found"
10. **Shared state giữa các UI components:** Dùng `localStorage` để lưu, hàm getter/setter riêng. Ví dụ: `loadKyNangList()` / `saveKyNangList()` / `syncKyNangDropdown()`
11. **Vị trí `<script>`, vị trí `init()` và Null-Safe DOM Events:**
    - Trong `src/index.html`, thẻ `<script src="renderer.js"></script>` **BẮT BUỘC** phải đặt ở dòng cuối cùng ngay trước `</body>` (sau tất cả các tab và modal). Không bao giờ chèn HTML mới xuống sau thẻ `<script>`.
    - Trong `src/renderer.js`, lệnh gọi `init();` **BẮT BUỘC** phải đặt ở dòng cuối cùng của file (sau mọi khai báo `const`, `let`, `function`) để không dính lỗi Temporal Dead Zone (`ReferenceError: Cannot access '...' before initialization`). Bên trong `init()`, mỗi lệnh gọi `init*()` phải bọc trong `try/catch` riêng.
    - Khi gán `.addEventListener()`, luôn kiểm tra phần tử tồn tại (`if (el) el.addEventListener(...)`) để tránh một phần tử `null` làm crash hàm khởi tạo.
12. **Thứ tự khởi tạo trong Python (`main.py`):**
    - Hàm `def log(message):` phải được định nghĩa ngay sau `app = Flask(__name__)`, **trước** bất kỳ dòng khởi tạo global instance nào (`MediaAnalyzer`, `ClipSplitter(log=log)`, v.v.).
    - Sau khi sửa `python/main.py`, luôn chạy `python -c "import ast; ast.parse(open('python/main.py', encoding='utf-8').read())"` để kiểm tra cú pháp.
13. **Tự động Commit & Push lên Git bằng tiếng Việt (KHÔNG thêm icon bậy bạ):**
    - Sau mỗi lần hoàn thành task quan trọng hoặc chỉnh sửa/viết code mới (sau khi đã kiểm tra cú pháp / test xong), **BẮT BUỘC** tự động thực hiện `git add`, `git commit`, và `git push` lên remote repo.
    - **Nội dung commit message BẮT BUỘC viết bằng tiếng Việt**, mô tả rõ ràng các thay đổi vừa thực hiện, **tuyệt đối KHÔNG thêm icon/emoji bậy bạ** vào commit message.
    - Chỉ stage các thay đổi thuộc task hiện tại; giữ nguyên thay đổi có sẵn của user hoặc task khác. Nếu commit/push thất bại, ghi nguyên nhân và bước còn thiếu vào `doc/Summary.md` và phản hồi cuối.
14. **Khả năng kéo giãn (Resizable) & Responsive cho mọi Container lớn và nhỏ trên toàn Project:**
    - **Kéo rộng ngang (`.split-resizer` & `.inner-split-resizer`)**: Mọi bố cục 2 cột lớn (trái/phải của các tab) VÀ các cặp container con nằm cạnh nhau (ví dụ: Bảng 1 Source ↔ Bảng 2 Animation trong `#sg-cls-grid`, 2 khung Phân loại trong `#tab-rules`) đều phải đặt trong Flex row và có `.split-resizer` (hoặc `.split-resizer.inner-split-resizer`) ở giữa để kéo qua lại, lưu `localStorage`, nhấp đúp để reset.
    - **Kéo dài dọc (`.v-split-resizer`)**: Mọi khung danh sách, bảng, ô nhập quy tắc/prompt, log console bên trong các tab phải có thanh kéo dọc `.v-split-resizer` (`data-vkey`, `data-target`, `data-min-h`, `data-max-h`) ngay bên dưới để người dùng kéo cao/thấp tùy ý, lưu `localStorage`, nhấp đúp để reset.
    - **Kéo rộng từng cột bảng (`.th-col-resizer`)**: Mọi bảng dữ liệu (`.sg-cls-table`, `.sg-table`, `.sp-catalog-table`, `.rules-table`) đều tự động gắn `.th-col-resizer` trên `thead th` để kéo rộng/hẹp từng cột.
    - **Responsive theo kích thước Container (`@container` & `@media`)**: Các cột lớn (`.sg-right`, `.sg-left`, `.splitter-left`, `.splitter-right`, `.pgen-left`, `.pgen-right`, `.rules-container`) phải bật `container-type: inline-size` để khi người dùng kéo hẹp một cột, các container nhỏ bên trong tự động chuyển sang xếp chồng dọc (`flex-direction: column`), không bao giờ làm khuất hay cắt mất nội dung.
15. **Tạo và luôn cập nhật file Summary (`doc/Summary.md`) sau mỗi task:**
    - Đầu mỗi conversation, **BẮT BUỘC** đọc `.agents/AGENTS.md` và `doc/Summary.md` trước khi thực hiện task. Giữ đường dẫn và tên file Summary cố định (`doc/Summary.md`) dù ngày cập nhật thay đổi.
    - Sau mỗi task, **BẮT BUỘC** cập nhật `doc/Summary.md` trước khi trả lời kết thúc, kể cả task chỉ kiểm tra hoặc sửa tài liệu. Task chưa xong phải ghi rõ tiến độ và nguyên nhân.
    - Nội dung gồm: ngày cập nhật, yêu cầu/quyết định của user, kết quả, file đã sửa, kiểm tra đã chạy và kết quả, giới hạn chưa kiểm chứng, việc còn tồn và bước tiếp theo. Nếu không sửa code hoặc không chạy test thì ghi rõ; không ghi kết quả chưa thực hiện.
    - Đặt trạng thái mới nhất ở đầu Summary; cập nhật thông tin hiện hành, giữ lịch sử có nhãn để tránh dùng nhầm quyết định cũ. Không ghi API key, token hoặc bí mật.
    - Với task có code, cập nhật Summary trước khi commit và đưa vào cùng commit theo quy tắc #13. Task chỉ sửa quy tắc/tài liệu cũng phải commit và push thay đổi thuộc task, dùng commit message tiếng Việt không icon.
16. **Tạo và luôn cập nhật Quy tắc của Tổng quan, từng Tab và từng Container trên giao diện:**
    - Quy tắc hiển thị ngay trên giao diện App qua các nút nhỏ gọn để không chiếm không gian: nút `Tổng quan` trên sidebar (`src/workflows/overview.html`), nút `📖 Quy tắc Tab` ở từng tab (`src/workflows/{tab}.html`), và nút `?` trên từng container (`WORKFLOW_CONTAINER_RULES` trong `src/workflowHelp.js` gắn qua `data-rule-container="..."`).
    - Sau mỗi task, kiểm tra `src/workflows/*.html` và `WORKFLOW_CONTAINER_RULES` cho mọi phần bị ảnh hưởng; cập nhật ngay nếu thay đổi thao tác, đầu vào/đầu ra, lưu/khôi phục, API/model/key, retry hoặc xử lý lỗi. Nếu không ảnh hưởng luồng giao diện thì ghi rõ trong Summary.
    - Viết mục đích, từng bước sử dụng chính xác và quy tắc/lưu ý theo đúng code hiện hành (dễ hiểu cho người mới hoặc người lâu ngày quay lại đọc), không viết nhật ký task hay coi tính năng chưa có là đã hoạt động. Phân biệt quota 429, MAX_TOKENS và lỗi mạng; không ghi bí mật.
    - Tab mới hoặc container chức năng mới bắt buộc phải có tài liệu, `data-rule-container` và nút đọc; nội dung chỉ hiện khi người dùng bấm mở.
17. **Bảo vệ comment của user trong code:**
    - Khi làm task mới, **KHÔNG được tự tiện xóa bất kỳ comment nào của user** trong mã nguồn.
    - Nếu comment đó nằm trong file hoặc đoạn code **buộc phải xóa để thay bằng code mới**, AI **PHẢI dừng lại hỏi ý kiến user trước** khi xóa hoặc di dời comment đó.
18. **Tạo và luôn cập nhật Rule code (`.agents/AGENTS.md`):**
    - Sau mỗi task quan trọng có thay đổi cấu trúc thư mục, pattern kỹ thuật, lỗi mới gặp hoặc quy ước vận hành, **BẮT BUỘC** cập nhật `.agents/AGENTS.md` (mục 2, 7, 8, 9) để các task sau luôn tuân thủ đúng chuẩn chung, không làm loãng hay loạn hệ thống.
19. **Luôn duy trì và ghi song song 2 file Overview (`Overview.md` & `Overview_Detail.md`) trong `doc/infastrucutre/`:**
    - `doc/infastrucutre/Overview.md`: bản để user tự rút ngắn/chỉnh sửa theo ý hiểu để đọc nhanh.
    - `doc/infastrucutre/Overview_Detail.md`: bản đầy đủ giữ nguyên chi tiết để phòng khi cần đọc kỹ lại các đoạn đã rút ngắn ở `Overview.md`.
    - Mỗi khi bổ sung phần mới cho Overview, **BẮT BUỘC ghi y chang nội dung mới vào cả 2 file**.
    - **KHÔNG tự ý ghi đè hoặc khôi phục lại** những đoạn cũ mà user đã rút gọn trong `Overview.md` — chỉ nối thêm hoặc sửa đúng phần đang làm.

---

## 9. Lịch sử thay đổi Rule

Ngày 14/12/2026 (quy tắc #19 — song song 2 file Overview): tạo `doc/infastrucutre/Overview_Detail.md` làm bản sao đầy đủ song song với `doc/infastrucutre/Overview.md`, và bổ sung quy tắc #19 bắt buộc mọi phần mới của Overview phải được ghi y chang vào cả 2 file mà không ghi đè các đoạn user đã rút gọn trong `Overview.md`.

Ngày 14/12/2026 (đồng bộ `doc/infastrucutre/`): theo yêu cầu của user, đưa `EditBdat_AI_Visual_Workflow.pdf` vào kho và xác nhận xóa `Architecture_And_Pipeline.md`; cập nhật cây thư mục ở mục 2 của `.agents/AGENTS.md`.

Ngày 14/12/2026 (bổ sung Overview): tạo tài liệu [Overview.md](../doc/infastrucutre/Overview.md) (bản v1) trong `doc/infastrucutre/` theo yêu cầu user để đọc nhanh sau thời gian dài hiểu ngay Project là gì và vận hành thế nào; cập nhật mục 2 và mục 9 trong `.agents/AGENTS.md`.

Ngày 14/12/2026 (di chuyển workflows): theo yêu cầu của user giữ thư mục `doc/` chỉ chứa ghi chú Markdown, đã di chuyển toàn bộ `doc/workflows/` và `doc/workflows.css` sang `src/workflows/` (cập nhật đường dẫn trong `main.js`, `src/workflows/*.html`, `src/testSilverSource.js`, `src/testWorkflowHelp.js`) và đồng bộ đường dẫn `doc/Summary.md`.

Ngày 14/12/2026 (sửa lỗi #23): chuẩn hóa cú pháp Mermaid trong `doc/infastrucutre/Architecture_And_Pipeline.md` để sửa lỗi `"Unable to render rich display"` và ghi nhận quy tắc viết Mermaid sạch vào bảng lỗi #23.

Ngày 14/12/2026 (bổ sung): tạo thư mục `doc/infastrucutre/` và tài liệu [Architecture_And_Pipeline.md](../doc/infastrucutre/Architecture_And_Pipeline.md) vẽ sơ đồ toàn bộ kiến trúc 4 lớp, pipeline 6 trạm (Premiere + nhánh After Effects), track XML và luồng AI Provider Router để tra cứu nhanh.

Ngày 14/12/2026: chuẩn hóa 4 nguyên tắc bắt buộc sau mỗi task quan trọng theo yêu cầu của user: (1) Auto commit & push tiếng Việt không icon/emoji bậy bạ + cấm tự tiện xóa comment của user (buộc xóa phải hỏi trước), (2) Chuyển Summary chính thức sang `doc/official/Summary.md` (giữ `doc/draft/` cho tài liệu cũ/nháp) và khôi phục `doc/workflows.css`, (3) Bổ sung nút Quy tắc gọn nhẹ trên giao diện cho Tổng quan (`overview.html`), từng Tab (`📖 Quy tắc Tab`) và 39 Container (`?` -> `WORKFLOW_CONTAINER_RULES` trong `src/workflowHelp.js`), (4) Chuẩn hóa và cập nhật `.agents/AGENTS.md` (mục #13–#18).

Ngày 13/11/2026: user yêu cầu thêm tab **Silver Source** nằm giữa `Gợi ý Source - Animation` và `Cắt Clip`, đồng thời đổi tên tab `Cắt Clip` thành **Gold Source** để xem và đối chiếu `3_YeuCauSource.csv` + `3_DoiChieuDoBaoPhu.csv` trực quan thay vì mở Excel. Bổ sung `python/silver_source.py` + endpoint `/api/silver-source/load` + IPC `silver-source-load`, giao diện Master-Detail + bảng Đối chiếu có liên kết chéo `SR_xxx`, bộ lọc và đánh dấu tiến độ lưu ở `localStorage`; cập nhật `doc/workflows/silver-source.html` và tài liệu các tab liên quan.

Ngày 13/11/2026: user báo cả ba nút Nạp/Lưu kho/Xuất không phản hồi ở paused 296/406. Tách phiên còn sống khỏi request đang chạy; chỉ cho Nạp/Lưu kho khi phase paused thật, cập nhật đủ toolbar khi đổi phase. Gộp nút Xuất tự chọn nháp khi chưa xong, hoàn chỉnh khi xong; thay nút nháp riêng. Nạp thay phiên phải xác nhận, tăng generation và giải phóng waiter cũ để không ghi nhầm file mới.

Ngày 13/11/2026: user chọn xuất bản nháp đủ mọi dòng tại tiến độ bất kỳ (ví dụ 296/406), giữ kết quả đã xử lý và để trống phần chưa xong. Thêm ngoại lệ draft cho CSV, giữ chặn CSV hoàn chỉnh; bản nháp không tự gắn vào Gen XML. Lý do đổi rule: user cần lưu và nạp lại tiến độ dở dang ra file riêng.

Ngày 13/11/2026: user báo log tiếng Việt lỗi ở Terminal VS Code và không biết vì sao chưa chuyển OpenAI. Thêm khởi động terminal/stream UTF-8, ghép trọn dòng log, phân biệt Key3 chưa lưu với đang tắt và giữ thông báo cuối khi Source paused; lý do là lỗi bảng mã và thiếu thông tin trạng thái thực tế.

Ngày 12/11/2026: user yêu cầu ưu tiên model trước key, tự chuyển A/Key 1 → A/Key 2 → B/Key 1 → B/Key 2. Thay giới hạn model cố định bằng danh sách Cài đặt, thêm chờ quota tự tiếp tục và thông báo theo lượt chạy. Giữ nguyên tech stack Gemini/Electron/Flask.

Ngày 13/11/2026: user đổi yêu cầu sang thử hết model Key 1 → hết model Key 2 → OpenAI Key 3, bật/tắt riêng từng key, lưu/chỉnh sửa tại mỗi ô. Cho phép thêm OpenAI Responses qua httpx sẵn có để dự phòng mọi tác vụ sinh/phân tích AI. OpenAI thành công thì dùng hết lượt; mọi key lỗi thì tạm dừng và thông báo, thay tự chờ quota. Lỗi server/mạng Gemini thử lại một lần rồi chuyển key. Quyết định này thay chính sách ngày 12/11 bên trên.

| Ngày | Thay đổi | Lý do |
|---|---|---|
| 2026-11-12 | Thêm quy tắc #15: đọc Rules + Summary đầu conversation, cập nhật Summary sau mỗi task và commit/push tài liệu bàn giao | Theo yêu cầu user để conversation sau tiếp tục đúng bối cảnh |
| 2026-10-20 | Tạo file Rule ban đầu | Khởi tạo project, định nghĩa cấu trúc và quy tắc |
| 2026-11-09 | Thêm `clip_splitter.py` (Công cụ B). Tên clip: `{loai}_{CauThu}_{ThoiKy}_{STT}.mp4`, loại mặc định `chua_phan_loai`, ghi `catalog.csv` (UTF-8 BOM) | Chuẩn bị Source cho Công cụ A sinh file Premiere. Scene detect dùng FFmpeg (ngưỡng mặc định 0.1), không thêm dependency |
| 2026-10-21 | Thêm session persistence (`session.json`), fix model name `gemini-2.5-flash` → `gemini-3.8-flash`, thêm lỗi #7 | Lưu data input giữa các lần restart app, Google deprecate model cũ |
| 2026-11-09 | Thêm `premiere_xml_generator.py` (Tool A — Gen Premiere XML). Thêm 5 API endpoints mới. Tích hợp UI đầy đủ cho Tool B + Tool A. Thêm tab "Quy tắc". Thêm Kỹ năng dropdown với custom option. Thêm lỗi #8–#16. Mở rộng mục 8 (Quy tắc AI) thêm rules 7–10 | Hoàn thiện pipeline: Tool B cắt clip → catalog.csv → Tool A gen XML → import Premiere. Fix nhiều bug Premiere XML, Electron khởi động, CSS tab layout, và patch file JS |
| 2026-11-09 | Thêm lỗi #17, #18, #19 vào bảng Lỗi đã gặp. Mở rộng mục 8 (Quy tắc AI) thêm quy tắc `flex-shrink: 0` cho card trong flex column, quy tắc #11 (vị trí `<script>` & null-safe DOM), và quy tắc #12 (thứ tự định nghĩa `log()` trong `main.py`) | Phòng tránh triệt để lỗi card bị ép dẹt không cuộn được, lỗi `<script>` đặt trước modal làm chết toàn bộ event listeners, và lỗi `NameError: log is not defined` |
| 2026-11-09 | Thêm tính năng Element/Overlay Auto-placement. Tạo `templates/element_map.json` (20 elements). Sửa `premiere_xml_generator.py`: thêm tracks V3 (per-clip elements), V4 (full-video texture), `_load_element_map()`, `_resolve_element()`, opacity filter. Sửa `main.py`: thêm `element_dir`, `texture_id` params. Sửa UI: thêm 2 fields (Element Dir + Texture dropdown) vào tab Gen XML. | Tự động đặt overlay/texture lên timeline — auto-map theo loại source (`anh_thong_so→stats_table`, `anh_thoi_diem→scout_frame`, `phong_van→tv_retro`) + CSV override via cột `element` |
| 2026-11-10 | Thêm Animation System (Ken Burns zoom, Opacity fade, Transitions). Thêm lỗi #20 (image media block), #21 (voice media block). Thêm fallback level 4 trong `pick_clips()`. Thêm checkbox "Bật Animation" vào UI tab Gen XML (card #10). | Animation verified working in Premiere Pro. Fix import failures cho XML có ảnh stillframe. |
| 2026-11-10 | Thêm Tool 1 — Source Suggester (`python/source_suggester.py`, `templates/source_style_rules.txt`, `templates/source_examples.json`) + 7 API endpoints trong `main.py` + tab UI "Gợi ý Source" (`#tab-source-suggester`). Hỗ trợ viết quy tắc phong cách riêng, Gemini Embedding (`text-embedding-004`) RAG few-shot, chỉnh sửa inline trên bảng (giới hạn chặt trong `VALID_LOAI`, `VALID_ELEMENTS`, `VALID_ANIMS`), lưu combo (`loai_source` + `element` + `anim`) vào kho ví dụ và xuất `2_CSV_PhanLoaiSource.csv` (7 cột: `doan,cau,y,loai_source,thoi_ky,element,anim`). Đồng bộ `premiere_xml_generator.py` đọc cột `element` và `anim` (`zoom_in`, `zoom_out`, `static`, `auto`). | Giải quyết vấn đề GPT web gán Source/Animation quá màu mè; dạy AI học đồng thời cả tư duy chọn Source lẫn Lớp phủ (Element V3) và Chuyển động (Zoom) của user qua từng video. |
| 2026-11-10 | Thêm quy tắc #13: Sau mỗi lần chỉnh sửa hoặc viết code mới, tự động commit và push lên Git với commit message bằng tiếng Việt. | Theo yêu cầu của user để luôn đồng bộ code mới nhất lên Git và dễ theo dõi lịch sử thay đổi bằng tiếng Việt. |
| 2026-11-10 | Sắp xếp lại 6 tab sidebar (`Tạo mới`, `Quy tắc`, `Gợi ý Source - Animation`, `Cắt Clip`, `Gen XML`, `Cài đặt`). Thêm `python/token_tracker.py` + 2 API `/api/token-usage/get`, `/api/token-usage/reset` + IPC (`get-token-usage`, `reset-token-usage`, `open-external`) + UI thống kê Token theo từng API Key trong tab Cài đặt. | Giúp user theo dõi trực tiếp lượng Token Gemini API đã tiêu thụ trong App ngay tại màn hình Cài đặt. |
| 2026-11-10 | Quy hoạch lại cấu trúc thư mục sản xuất `D:\Edit SofaZone` thành 3 phân khu chuẩn (`01_Tai_Nguyen_Co_Dinh`, `02_Kho_Source`, `03_Projects`). Tự động đồng bộ bản sao `source_style_rules.txt` và `source_examples.json` sang `01_Tai_Nguyen_Co_Dinh\Quy_Tac_AI_Prompt`. Điền sẵn các đường dẫn cố định (`02_Clip_Da_Cat`, `catalog.csv`, `Elements`) trong `renderer.js`. | Giúp user quản lý file khoa học, không bị rối khi tạo Project video mới và tiết kiệm thao tác chọn lại các đường dẫn cố định. |
| 2026-11-10 | Thêm 2 bảng **Phân loại Source** và **Phân loại Animation & Lớp phủ** hiển thị trực tiếp trên tab `💡 Gợi ý Source - Animation` (và đồng bộ sang tab `📋 Quy tắc`). Tạo `templates/classifications.json`, thêm API `/api/source-suggester/save-classifications` + IPC `suggester-save-classifications`. Đồng bộ động dữ liệu 2 bảng này sang AI Prompt (`source_suggester.py`), Dropdown Timeline, Tool B (`clip_splitter.py`) và Tool A (`premiere_xml_generator.py` + `element_map.json`). | Cho phép user xem, thêm, sửa, xóa và mô tả các loại Source & Animation ngay trên giao diện, sau đó toàn bộ App tự động lấy danh sách mới nhất ra sử dụng. |
| 2026-11-10 | Nâng cấp hệ thống Resizer & Responsive cho toàn bộ các Container lớn và nhỏ trên khắp Project (`.split-resizer`, `.inner-split-resizer`, `.v-split-resizer`, `.th-col-resizer` + CSS `@container` queries). Thêm lỗi #22 và quy tắc #14 vào `AGENTS.md`. | Cho phép user kéo rộng ngang giữa Bảng 1 ↔ Bảng 2, kéo dài dọc mọi khung bảng/textarea/log trên tất cả các tab, kéo rộng từng cột bảng và tự động co giãn responsive khi thu hẹp khung. |
| 2026-11-11 | Tái cấu trúc hệ thống Phân loại thành **3 bảng độc lập** (`Bảng 1: Phân loại Source`, `Bảng 2: Lớp phủ Design`, `Bảng 3: Phân loại Animation`) thay vì gộp chung Lớp phủ & Animation. Cập nhật `templates/classifications.json` lưu 3 mảng (`source_types`, `element_types`, `animation_types`), đồng bộ toàn bộ 21 file trong `D:\Edit SofaZone\01_Tai_Nguyen_Co_Dinh\Elements` vào `element_map.json` và Bảng 2. Mỗi bảng có nút `🔒 Đang khóa` / `✏️ Chỉnh sửa` / `＋ Thêm` / `✖ Hủy` / `💾 Lưu` riêng ở góc phải, cột `Ảnh / Video` (hỗ trợ cả ảnh và video 5–10s kèm Lightbox & hover-play), nút `📐 Đổi bố cục` (xếp dọc 3 bảng hoặc xếp ngang 3 cột), và đồng bộ sang `#tab-rules` + `#sg-table`. | Phản ánh đúng tư duy dựng video của user: mỗi đoạn Voice gồm 3 thành phần tách biệt: **Source** (Clip/Ảnh trên V1/V2) + **Lớp phủ Design** (Khung TV, giấy cũ, bảng số liệu trên V3/V4) + **Animation** (Chuyển động Zoom In/Out/Static trong đoạn đó). |
| 2026-11-11 | Thêm **Bảng 4: Sound nền (BGM — Track A2)** và **Bảng 5: Sound Effect (SFX — Track A3)** vào toàn bộ hệ thống. Tạo `templates/sound_map.json` (10 BGM + 8 SFX). Cập nhật `source_suggester.py` (5 bảng, AI gợi ý BGM/SFX), `premiere_xml_generator.py` (Track A2 BGM merge liền mạch + Track A3 SFX, `_load_sound_map()`, `_make_audio_clip_item()`), `main.py` (truyền `sound_root`/`sound_map_path`). UI: filter pills 5 bảng, inline `▶ Nghe thử` audio preview, 2 cột `🎵 Sound nền` và `🔊 Sound Effect` dropdown trong bảng Timeline. Cập nhật `classifications.json` lưu 5 mảng. | Mô hình đối tượng **Time** đầy đủ 6 thuộc tính: Voice + Source + Lớp phủ + Animation + Sound nền + Sound Effect. BGM tự động merge các dòng liên tiếp cùng mã thành 1 clip liền mạch trên A2 (gain 0.15). SFX đặt tại điểm bắt đầu mỗi row trên A3 (gain 0.6, tối đa 3s). |

---

## 10. Quy tắc Tool B — Clip Splitter

### Format tên clip:
```
{loai}_{cau_thu}_{doi_bong}_{ky_nang}_{STT:03d}.mp4
```
Ví dụ: `rai_1_Xavi_Spain_Skill_001.mp4`

### VALID_LOAI (14 loại):
`rai_1`, `rai_2_1`, `rai_2_2`, `rai_3`, `rai_4`, `phong_van`, `training`, `binh_luan_chay`, `khan_dai`, `anh_thong_so`, `anh_thoi_diem`, `anh_chung_bao`, `sa_ban`, `chua_phan_loai`

### Danh sách Kỹ năng mặc định:
`Mixed`, `Skill`, `Bàn thắng`, `Kiến tạo`, `Đá Phạt`, `Đá Pen`
(User có thể thêm custom → lưu vào `localStorage`, đồng bộ với dropdown Tool B và tab Quy tắc)

### Catalog schema (14 cột):
`ten_file, loai, cau_thu, doi_bong, ky_nang, stt, video_nguon, start_s, end_s, duration_s, start_tc, end_tc, fps, ghi_chu`

### Đường dẫn thực tế chuẩn hóa (máy user):
- Tài nguyên cố định (Elements): `D:\Edit SofaZone\01_Tai_Nguyen_Co_Dinh\Elements\`
- Bản sao quy tắc AI (`.txt`, `.json`, `.docx`): `D:\Edit SofaZone\01_Tai_Nguyen_Co_Dinh\Quy_Tac_AI_Prompt\`
- Video highlight gốc chưa cắt: `D:\Edit SofaZone\02_Kho_Source\01_Video_Goc_Chua_Cat\`
- Kho clip đã cắt (Source Root): `D:\Edit SofaZone\02_Kho_Source\02_Clip_Da_Cat\`
- Catalog tổng hợp: `D:\Edit SofaZone\02_Kho_Source\02_Clip_Da_Cat\catalog.csv`
- Thư mục mẫu tạo Project mới: `D:\Edit SofaZone\03_Projects\_00_PROJECT_MAU_COPY_RA\`
- Project #1 (`01_Busi_Ini_Xavi`): `D:\Edit SofaZone\03_Projects\01_Busi_Ini_Xavi\` (`1_KichBan_Voice`, `2_CSV_PhanTich`, `3_XML_Tu_Tool`, `4_Premiere_AE`, `5_Video_ThanhPham`)

---

## 11. Quy tắc Tool A — Premiere XML Generator

### Inputs:
| Field | Mô tả |
|---|---|
| `timeline_csv` | `1_CSV_Timeline.csv` — cột: `doan, cau, y, start, text` |
| `source_plan_csv` | `2_CSV_PhanLoaiSource.csv` — cột: `doan, cau, y, loai_source, thoi_ky` + cột `element` (tùy chọn) |
| `catalog_csv` | Sinh từ Tool B |
| `voice_path` | File MP4/MP3 voice chính (track A1) |
| `srt_path` | File SRT phụ đề (tùy chọn) |
| `source_root` | Thư mục gốc chứa catalog + clip folders |
| `output_dir` | Thư mục lưu file XML |
| `project_name` | Tên file XML (không có extension) |
| `element_dir` | Thư mục chứa Element/Overlay files (tùy chọn, vd: `D:\Edit SofaZone\Test\Element`) |
| `texture_id` | ID texture cho full-video overlay trên V4 (tùy chọn, vd: `paper_texture`) |

### Output: FCP XML (xmeml v4)
- Voice trên track A1
- Clips video trên V1/V2
- Element overlays trên V3 (per-clip: TV frame, stats table, scout frame...)
- Texture/grain trên V4 (full-video: paper texture, film grain...)
- Markers đánh dấu từng đoạn/câu và cảnh thiếu source
- `pathurl` phải URL-encode: `D:/Edit%20SofaZone/Source/...`
- `<sequence id="sequence-1">` bắt buộc có `id` attribute
- FPS = 30, resolution 1920×1080

### Element Auto-map (khi CSV không có cột `element`):
| `loai_source` | Element ID | File |
|---|---|---|
| `phong_van` | `tv_retro` | `tv FRAME2.png` |
| `anh_thong_so` | `stats_table` | `Comparison Table List Infographic Graph.png` |
| `anh_thoi_diem` | `scout_frame` | `scout frame.png` |
| `training` | `tv_sony` | `large-vecteezy_...mp4` |

### Element Override (CSV cột `element`):
- Ghi `element_id` (vd: `tv_retro`, `stats_table_2`) → dùng element cụ thể
- Ghi `none` → không đặt element cho câu đó
- Bỏ trống → auto-map theo `loai_source`
- Dùng `+` để kết hợp: `tv_retro + paper_texture`

### Pick clips — Source v2, điều kiện lịch sử bắt buộc (12/11/2026):
- Dùng `python/source_metadata.py` chung cho tên file, catalog, CSV phân loại và matcher.
- `rai_1` chỉ là nhóm; các lựa chọn highlight là `rai_1_1` bàn thắng, `rai_1_2` kiến tạo, `rai_1_3` chung. `rai_2` mới là bối cảnh ngoài pha bóng.
- Bắt buộc đúng loại + các điều kiện cầu thủ/đội/thời điểm/giải đấu đã khai báo. Thiếu mốc lịch sử hoặc Source phù hợp: khoảng trống + marker, tuyệt đối không fallback sang cầu thủ/năm/clip bất kỳ.
- Kho đọc metadata từ tên file, không thêm khâu AI kiểm chứng video. Clip con kế thừa thời điểm video gốc.
- Phiên bản CSV/catalog là `schema_version=2`; không diễn giải `rai_2` v1 theo nghĩa v2. Catalog cũ giữ đường dẫn qua `source_relpath`, ghi lần đầu lưu `.v1.bak`.
- `context_locked=yes` giữ bối cảnh sửa tay qua lượt AI. `context_scope=row/cau/doan` bảo vệ override khi áp dụng bối cảnh. `allow_rai_2=no` cấm rải bối cảnh trong đoạn.
- Cảnh quá chi tiết/chưa rõ thời điểm để trống, trạng thái manual. Không đưa vào kho ví dụ.
- Chi tiết tên file, cột CSV và cách dùng: `doc/Source_ThoiDiem_v2.md`.
- Kiểm thử Python bổ sung: `test_source_metadata`; giữ `test_source_suggester`, `test_assets` và các test JS hiện có.

### norm() function:
`slugify_loose()` → bỏ dấu, bỏ ký tự đặc biệt, lowercase. Dùng cho cả index và lookup để khớp nhất quán.

### API endpoint:
`POST /api/premiere/generate-xml`
```json
{
  "timeline_csv": "...",
  "source_plan_csv": "...",
  "catalog_csv": "...",
  "voice_path": "...",
  "source_root": "...",
  "output_dir": "...",
  "project_name": "...",
  "srt_path": "...",
  "element_dir": "...",
  "texture_id": "paper_texture",
  "enable_animations": true,
  "sound_root": "D:\\Edit SofaZone\\01_Tai_Nguyen_Co_Dinh\\Sounds",
  "sound_map_path": null
}
```
Response: `{ "output_path": "...", "total_clips": N, "total_elements": N, "total_transitions": N, "total_bgm_clips": N, "total_sfx_clips": N, "animations_enabled": true, "missing": [...] }`

### Audio Tracks:
- **A1:** Voice chính (full-length clipitem)
- **A2:** BGM (nhạc nền) — merge consecutive rows có cùng `bgm` code thành 1 audio clip liền mạch, audio gain 0.15
- **A3:** SFX (hiệu ứng âm thanh) — đặt tại `f_in` mỗi row, tối đa 3s, audio gain 0.6
- **sound_map.json:** Mapping `bgm_code` / `sfx_code` → file path (Background/ + SFX/)
- **auto_sfx_by_loai:** SFX tự động theo loại source (vd: `anh_chung_bao` → `camera_shutter`)

### Animation (enable_animations=True, mặc định):
- **Ken Burns zoom:** Scale keyframes 100%↔108% xen kẽ trên V1/V2 clips (effectid: `basic`)
- **Opacity fade:** Fade in 10 frames + fade out 10 frames trên V3 elements (effectid: `opacity`)
- **Transitions:** Cross Dissolve giữa clips cùng đoạn, Dip to Black ở ranh giới đoạn + đầu/cuối video
- **CLI flag:** `--no-animations` để tắt
- **API param:** `enable_animations` (boolean, default true)
- **UI:** Checkbox "Bật Animation" trong tab Gen XML (card #10)

### Subject Isolation (SI):
- **Mục đích:** Tách người (subject) khỏi nền ảnh, chèn overlay GIỮA nền và người tạo hiệu ứng 3D.
- **Thư viện:** `rembg` (U2-Net AI model, ~170MB tải lần đầu), `Pillow`
- **File:** `python/subject_isolator.py` — wrapper quanh rembg, có cache (kiểm tra `_subject.png` tồn tại)
- **Cách dùng:** Trong CSV `2_CSV_PhanLoaiSource.csv`, thêm cột `si` với giá trị `yes` cho các dòng muốn bật SI. Chỉ áp dụng cho source là **ảnh** (.jpg/.png/.bmp) + có element overlay.
- **Track Premiere:** V1 (nền gốc) → V3 (overlay) → V_Subject (người đã tách) → V4 (texture)
- **element_map.json:** Các element hỗ trợ SI có `"subject_isolation": true` (tv_retro, tv_green_frame, tv_crt_gemini, scout_frame)
- **Output:** File `{tên_gốc}_subject.png` cùng thư mục với ảnh gốc


## 12. Plan 3 — Xác minh và chuẩn hóa tài nguyên (2026-11-11)

### File bổ sung
- `python/asset_service.py`: kiểm tra tài nguyên theo mapping, tổng hợp mã dùng trong CSV.
- `python/rename_assets.py`: dry-run mặc định, `--apply` đổi tên + đồng bộ JSON/JS, backup/rollback; không ghi đè file đích.
- `python/test_assets.py`, `src/testAssetVerification.js`: kiểm thử backend và luồng UI.
- `doc/Plan_3_Implementation.md`: hướng dẫn sử dụng, tình trạng thư viện và backup.

### Quy tắc tích hợp
- `POST /api/verify-assets` và `POST /api/asset-thumbnail` đi qua `preload.js` → IPC `verify-assets`/`asset-previews` → Flask.
- URL GET preview chỉ stream tài nguyên đã đăng ký từ mapping, hỗ trợ HTTP Range; không expose endpoint đọc đường dẫn tùy ý.
- Preview, verifier và Gen XML dùng chung `element_dir`/`sound_root`. Resolver `auto`/`none` và kiểm tra đường dẫn dùng chung với generator.
- Theo yêu cầu user ngày 2026-11-11, file Element/BGM/SFX thiếu không chặn xuất XML. Modal cho phép hủy hoặc tiếp tục; khi tiếp tục generator bỏ qua file thiếu và trả `skipped_assets`. Không sinh file âm thanh giả để lấp chỗ trống.
- Mapping thực tế sau migration: `tv_retro.png`, `stats_table.png`, `scout_frame.png`, `tv_sony.mp4`, các Element khác có tên theo mã; BGM là `Background/<code>.mp3`.
- 21 Element + 10 BGM có file; 8 SFX chưa có file tại thời điểm triển khai.
- Các mô tả tên file Element cũ trong mục 11 là lịch sử trước migration; nguồn hiện tại là `templates/element_map.json`.
- BGM chỉ merge cùng mã khi frame cuối đoạn trước bằng frame đầu đoạn sau, giữ khoảng `none`.
- Cần khởi động lại app sau thay đổi main/preload/backend; `Ctrl+R` chỉ tải lại UI.

### Lịch sử cập nhật
| Ngày | Thay đổi | Lý do |
|---|---|---|
| 2026-11-11 | Hoàn tất Plan 3: đổi tên 30 file, đồng bộ mapping, preview qua API, modal xác minh trước Gen XML, thêm Sounds picker, bỏ qua file tài nguyên thiếu và kiểm thử hồi quy | Mã phân loại trỏ đúng file; vẫn dựng thử được khi chưa đủ tài nguyên |
| 2026-11-11 | Thêm Subject Isolation: `subject_isolator.py` (rembg), cột `si` trong CSV, Track V_Subject giữa V3 và V4, flag `subject_isolation` trong element_map.json + classifications.json, thêm 2 animation preset (flash_zoom_cut, typewriter_reveal) | Tạo hiệu ứng 3D parallax cho ảnh có overlay — tách người ra khỏi nền |


## 13. Backend readiness và lỗi preview lúc khởi động (2026-11-11)

- Lỗi mới: `ECONNREFUSED 127.0.0.1:5599` khi preview chạy trước backend. Dòng stdout `Server ready` trong Python xuất hiện trước bind cổng nên không được coi là bằng chứng HTTP đã sẵn sàng.
- `startPython()` ưu tiên `.venv` của project (nếu tồn tại), kiểm tra `/api/health` sau tín hiệu stdout rồi mới phát `backend-ready`. Preview phải đợi readiness này.
- Luôn xử lý sự kiện `error` của child process, lưu đoạn stderr cuối để báo lỗi import và cập nhật trạng thái nếu backend thoát sau khi khởi động.
- File test bổ sung: `src/testBackendStartup.js`; chạy mô phỏng bằng `node --test src/testBackendStartup.js`, chạy Python thật trên cổng riêng bằng `node src/testBackendStartup.js --smoke`. Không khởi chạy Electron từ terminal agent.
- Thay đổi main/preload/backend yêu cầu khởi động lại toàn bộ app, không chỉ reload renderer.
- Cập nhật 13/11/2026: npm start/dev trên Windows đặt `chcp 65001` trước Electron; backend có `PYTHONUTF8=1`/`PYTHONIOENCODING=utf-8` ngay khi spawn. Stdout/stderr phải dùng decoder UTF-8 của stream và ghép đủ dòng trước log/IPC, flush dòng cuối khi child đóng; không decode từng Buffer độc lập vì có thể cắt giữa chữ tiếng Việt hoặc tag run_id. HTTP response JSON cũng setEncoding utf8. Test bằng PassThrough chia từng byte và terminal thật, không mở Electron.


## 14. Preview media và mức log Waitress (2026-11-11)

- `waitress.queue:Task queue depth` là WARNING khi worker đang bận; không gắn mọi stderr thành Error. Main phân tách từng dòng và chuyển WARNING qua IPC `python-warning`/`onPythonWarning`; giữ ERROR/traceback riêng.
- Video thumbnail chỉ gán src khi hover; `preload=none`. Khi không còn xem phải pause, bỏ src và gọi load để hủy download. Ảnh dùng lazy loading.
- Không render lại toàn bộ bảng chỉ để đổi trạng thái nút audio. Gộp render khi khóa 5 bảng.
- API media có URL phiên bản mtime/size và cache private; file đổi phải có URL mới. Giữ Range, ETag và 304. Waitress hiện dùng 8 worker cho API/media, không tắt cảnh báo queue.
- Thêm `src/testAssetPreviewLoading.js`; kiểm thử song song file thật bằng `node src/testBackendStartup.js --smoke --library-smoke` trên cổng riêng, không chạy Electron từ terminal agent.


## 15. Phan loai Timeline bang AI (2026-11-11)

- Hiện hành 13/11/2026: `AIProviderRouter` dùng hết model Gemini Key 1 → hết model Key 2 → OpenAI Key 3; chỉ key đã lưu và bật Sử dụng. OpenAI mặc định `gpt-6.1-sol`, chỉnh riêng trong Cài đặt; mọi tác vụ sinh/phân tích nội dung (Source/tạo/preview/sửa timeline) dùng cùng router. Đổi provider không đổi bộ kiểm tra mã/JSON hay tự điền kết quả. Không trộn OpenAI embedding vào kho Gemini; thiếu embedding dùng ví dụ theo từ khóa.
- Mọi key được bật đều lỗi: HTTP/IPC phải giữ `all_providers_failed`, trạng thái paused và kết quả hợp lệ. Source tạm dừng, báo trên tiến độ/log, chờ Continue hoặc Làm mới; không tự thử lại. Các tác vụ timeline dừng/báo lỗi, giữ đầu vào. Continue đọc lại key/lựa chọn đã lưu; bản nhập chưa lưu không được dùng. Backend nhận cấu hình mới nhất từ main process trên từng request. Gemini cũ bật Key 1/2 mặc định, Key 3 mặc định tắt.
- Giữ `openai_enabled` trong cấu hình router để phân biệt Key3 đang tắt với đã bật nhưng chưa lưu key; `key_status.openai_state` là disabled/missing_key/ready, không chứa credential. Nếu bỏ qua OpenAI phải có lý do rõ trong thông báo hết lựa chọn; đã bật mà thiếu key cảnh báo ngay khi khởi tạo nhóm và tại ô Cài đặt. Khi Source đã paused, bỏ live routing log đến muộn để không ghi đè thông báo cuối; nút phân tích phải hiện Đã tạm dừng thay chữ Đang phân tích cũ.
- Lưu riêng key/ô Sử dụng qua IPC `save-api-key`, không gọi provider: merge đúng trường, ghi file tạm rồi rename và đọc kiểm tra. Chỉ báo Đã lưu sau thành công; giữ bản nhập khi lỗi. Ô Sử dụng lưu ngay; tác dụng từ request kế tiếp, không hủy request đã gửi. Key không nằm trong CSV/snapshot/log/tài liệu; `src/testApiKeySettings.js` dùng file tạm/credential giả.
- OpenAI thành công phải giữ cho phần còn lại của lượt, cả Pause/Continue và khôi phục snapshot. Nếu tắt Key 3 hoặc Key 3 lỗi thì thử các Gemini còn bật. Thông báo `[Gemini]`/`[OpenAI]`/`[AI]` giữ tag `[GeminiRun:<run_id>]` và lọc đúng lượt để bỏ thông báo sau Làm mới. Usage ghi đúng key/model thực tế; reasoning OpenAI không cộng hai lần.
- Quota theo cặp key/model, tôn trọng RetryInfo/Retry-After; model không khả dụng thử model kế trong cùng key. Gateway thử lỗi mạng/timeout/408/500/502/503/504 đúng một lần rồi chuyển key, không lặp toàn bộ model trên server lỗi. Gemini response timeout 60s, connect tối đa 20s; OpenAI response timeout 120s. Gemini embedding tùy chọn timeout 10s, không làm cooldown dịch vụ sinh nội dung. IPC tác vụ AI 900000ms để chứa bước dự phòng/bổ sung.
- Lịch sử 12/11: từng ưu tiên model trước key và Source tự đếm ngược quota. Nhánh `quota_wait` còn tương thích phản hồi cũ; gateway hiện hành dùng tạm dừng khi hết mọi provider. Chi tiết `doc/Gemini_API_Keys.md`.

- Client trực tiếp cũ (ngoài gateway): HTTP 503 chờ 10s, TLS thử tối đa 3 lần với nghỉ 2s/4s. Gateway hiện hành tự xử lý retry một lần/key, không cộng retry trực tiếp này.

- Các hành vi retry không đổi key do lỗi mạng trước ngày 13/11 là lịch sử, đã được thay bằng chính sách gateway bên trên. Kiểm thử AI dùng mock, không coi là xác nhận kết nối/quota/chất lượng thật.

- Cập nhật 2026-11-12: chọn Timeline chỉ lưu tên file; bấm Phân tích mới nạp bảng và chạy AI. Thay thế yêu cầu tự chạy trước đây. Dòng chưa phân tích để trống, không gán rai_1/auto hoặc confidence mặc định.
- Pause giữ nhóm đang chạy rồi dừng, Continue tiếp tục. Làm mới phải xác nhận và tăng generation để bỏ qua phản hồi cũ kể cả đọc CSV; không xóa file vật lý/cấu hình/kho ví dụ.
- `isSuggesting` vẫn true trong khi giữ waiter ở paused, không dùng riêng cờ này để khóa toolbar. Nạp phân loại/Lưu kho ví dụ mở khi phase paused (không mở khi pausing còn request). Nạp file sau xác nhận phải tăng generation, kết thúc/wake run cũ rồi mới tải, hủy chọn giữ nguyên phiên. Lưu kho dùng snapshot các dòng complete/edited không needs_review, không học pending/error/manual; khóa thao tác xung đột khi đang chờ. Nút Xuất luôn dùng được khi có bảng và không bận I/O, tự gọi draft=true nếu còn phiên AI hoặc dòng chưa xong, đổi nhãn kèm xong/tổng. Nút bị khóa phải có màu mờ và tooltip lý do. `updateStats` cập nhật toolbar ngay khi đổi paused/running để không sót trạng thái nút.
- `sg_analysis` lưu cả file chọn chưa phân tích, bảng/chỉnh sửa/bối cảnh và phase. Khôi phục snapshot trực tiếp; phiên chạy dở chuyển paused, không tự gọi AI; nhóm chưa trả kết quả chuyển pending. Nạp phân loại dùng dữ liệu file, không lấy cache đè lên.
- Mỗi request tối đa 8 dòng (giảm từ 32 sau lỗi timeout ngày 2026-11-12), kèm context_rows toàn bài và previous_rows để giữ ngữ cảnh đoạn/câu/ý và BGM. rules là snapshot cho request, không tự ghi đè file.
- Khi request lỗi chỉ nhóm đang analyzing chuyển error; nhóm chưa gửi giữ pending. Với hết provider, nhóm chưa xong chuyển pending và phiên paused. Lượt bổ sung lỗi phải giữ các dòng hợp lệ từ lượt đầu. Log phân biệt lỗi provider với timeout backend; timeout hiện hành nêu ở gateway bên trên.
- AI chon ma cu the tu 5 bang; element ho tro nhieu ma ghep bang +. needs_review=true danh dau dong lam thu cong: de trong cac lua chon va to vang.
- Kiem tra tung row_index, trung/thiếu dong, ma phan loai, confidence va reason; yeu cau bo sung mot lan. Loi con lai giu trong, analysis_status=error; khong gia lap ket qua AI.
- UI lưu kết quả theo nội dung CSV, giữ nhóm đã xong khi request sau lỗi. Chạy tiếp chỉ gửi dòng chưa xong. CSV hoàn chỉnh vẫn chặn pending/analyzing/error; ngoại lệ user chốt 13/11 là nút Xuất bản nháp CSV (draft=true) dùng cả lúc chạy/paused, giữ đủ dòng và để trống 5 lựa chọn/si/confidence chưa xong, chuyển analyzing thành pending. Snapshot lấy trước hộp thoại, không đổi phiên/AI đang chạy; hủy hoặc đổi generation bỏ xuất cũ. Bản nháp mặc định 2_CSV_PhanLoaiSource_Nhap.csv, không tự gắn Tool A; ghi tạm/replace để tránh mất file cũ khi lỗi. Nạp lại giữ trạng thái/bối cảnh/note/confidence, Continue chỉ chạy phần chưa xong. Không học dòng manual/error.
- Source trong o CSV phai giu trong khi xuat XML, them marker CAN LAM THU CONG; khong goi fallback pick_clips cho dong nay.
- Tests: python/test_source_suggester.py, src/testSourceSuggester.js; test_assets.py bao gom truong hop source trong. Test Gemini bang mock; test API that can quyen su dung khoa va gui noi dung ra dich vu.
- API key da luu nam o state.settings.geminiApiKey (khong phai apiKey); ca phan tich va luu vi du phai dung dung ten truong nay. Test fallback khi o nhap key trong nam trong src/testSourceSuggester.js.


### Cập nhật 2026-11-12 — Source và Thời điểm v2
- Thêm `python/source_metadata.py`, `python/test_source_metadata.py`, `doc/Source_ThoiDiem_v2.md` và bản lưu quy tắc trong `templates/backups/source_v1_before_20261112/`.
- API `/api/clip-splitter/parse-filename` qua `clip-splitter-parse-filename` IPC; không parse metadata riêng ở renderer.
- Tên file mới: `{loai}_{cau_thu}_{doi_bong}_{thoi_diem}_[ky_nang]_[STT].mp4` (nhãn hành động/STT đầu vào tùy chọn).
- CSV phân loại giữ các cột cũ, bổ sung bối cảnh riêng, khóa/phạm vi bối cảnh, cờ rai_2, phiên bản, trạng thái/lý do và lời thoại/timecode để nạp lại.
- Lý do đổi rule fallback: yêu cầu của user không ghép Xavi 2008 bằng Source 2018; cảnh không xử lý được phải bỏ trống. Phần lịch sử bên trên mô tả thiết kế cũ, không áp dụng cho v2.
