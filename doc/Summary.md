# AE AI Tool — Summary Chính Thức Hệ Thống

> **Mục đích file này:** Tài liệu bàn giao chính thức giúp bất kỳ AI conversation mới nào hoặc chính user sau thời gian dài quay lại đọc vào là nắm trọn mục tiêu, dây chuyền, cấu trúc code, quy tắc vận hành và trạng thái mới nhất của dự án **AE AI Tool (SofaZone)**.
>
> - **Project path:** `c:\Users\GP\Desktop\Edit Bdat\Code_AI`
> - **Rule code bắt buộc:** [.agents/AGENTS.md](../.agents/AGENTS.md) — **Luôn đọc kỹ trước khi viết code.**
> - **Cập nhật lần cuối:** `2026-12-14`

---

## 1. Trạng thái mới nhất (2026-12-14)

- **Task mới nhất — Bổ sung khung `ITIO - Step 3 : Hạn chế trùng lặp khi tìm Source` vào 2 file Overview (`2026-12-14`):**
  - Theo yêu cầu của user và quy tắc #19, đã lưu 2 ảnh minh họa (`doc/infastrucutre/images/step3_issue.png` và `doc/infastrucutre/images/step3_target_output_doichieu.png`) và nối y chang khung `ITIO - Step 3 : Hạn chế trùng lặp khi tìm Source` (`1. ISSUE`, `2. INPUT` `2_CSV_PhanLoaiSource.csv`, `3. TARGET OUTPUT` gồm `3_YeuCauSource.csv` gom từ 468 lượt cần source / 406 Object xuống còn 58 `SR` và `3_DoiChieuDoBaoPhu.csv` / `3_DoiChieu.csv` làm input cho Step 4) vào cả [doc/infastrucutre/Overview.md](infastrucutre/Overview.md) lẫn [doc/infastrucutre/Overview_Detail.md](infastrucutre/Overview_Detail.md).
  - Không sửa code ứng dụng hay giao diện nên không cập nhật `src/workflows/*.html` / `WORKFLOW_CONTAINER_RULES` và không chạy lại bộ test JS/Python.
  - **Bước tiếp theo:** Chờ user xem lại Step 3, góp ý chỉnh sửa (nếu cần) hoặc chuyển sang Step 4.

- **Task trước đó — Tạo bản song song `Overview_Detail.md` và thêm quy tắc #19 (`2026-12-14`):**
  - Theo yêu cầu của user, đã tạo [doc/infastrucutre/Overview_Detail.md](infastrucutre/Overview_Detail.md) sao y chang [doc/infastrucutre/Overview.md](infastrucutre/Overview.md) (1 file để user tự rút gọn đọc nhanh, 1 file giữ nguyên bản đầy đủ để tra cứu chi tiết khi cần).
  - Đã thêm quy tắc **#19** vào [.agents/AGENTS.md](../.agents/AGENTS.md) (cùng cập nhật mục 2 và mục 9): mọi bổ sung mới cho Overview phải ghi y chang vào cả 2 file và tuyệt đối không ghi đè những đoạn user đã rút gọn trong `Overview.md`.
  - Không sửa code ứng dụng hay giao diện nên không cập nhật `src/workflows/*.html` / `WORKFLOW_CONTAINER_RULES` và không chạy lại bộ test JS/Python.
  - **Bước tiếp theo:** Sẵn sàng viết phần/step tiếp theo của Overview đồng thời vào cả `Overview.md` và `Overview_Detail.md`.

- **Task trước đó — Bổ sung ảnh minh họa Target Output cho `ITIO - Step 2` trong `Overview.md` (`2026-12-14`):**
  - Theo yêu cầu của user, đã lưu ảnh minh họa 1 Object trong `2_CSV_PhanLoaiSource.csv` vào `doc/infastrucutre/images/step2_target_output.jpg` và chèn vào cột `3. TARGET OUTPUT` của khung `ITIO - Step 2 : Phân loại Source` trong [doc/infastrucutre/Overview.md](infastrucutre/Overview.md).
  - Không sửa code ứng dụng hay giao diện nên không cập nhật `src/workflows/*.html` / `WORKFLOW_CONTAINER_RULES` và không chạy lại bộ test JS/Python.
  - **Bước tiếp theo:** Chờ user xem lại khung Step 2, góp ý chỉnh sửa (nếu cần) hoặc chuyển sang Step 3.

- **Task trước đó — Bổ sung khung `ITIO - Step 2 : Phân loại Source` vào `Overview.md` (`2026-12-14`):**
  - Theo yêu cầu của user, đã thêm khung `ITIO - Step 2 : Phân loại Source` vào [doc/infastrucutre/Overview.md](infastrucutre/Overview.md) theo đúng cấu trúc `1. ISSUE`, `2. INPUT` (các Object câu thoại còn trống thuộc tính + quy tắc/dữ liệu đã train) và `3. TARGET OUTPUT` (file `2_CSV_PhanLoaiSource.csv` điền đầy 7 thuộc tính).
  - Không sửa code ứng dụng hay giao diện nên không cập nhật `src/workflows/*.html` / `WORKFLOW_CONTAINER_RULES` và không chạy lại bộ test JS/Python.
  - **Bước tiếp theo:** Chờ user xem khung Step 2, bổ sung ảnh/chỉnh sửa (nếu cần) hoặc chuyển sang Step 3.

- **Task trước đó — Bổ sung khung `1. ISSUE` cho `ITIO - Step 1` trong `Overview.md` (`2026-12-14`):**
  - Theo yêu cầu của user, đã thêm khối `1. ISSUE — Vấn đề cần giải quyết` vào đầu khung `ITIO - Step 1 : Đặt Mark phân loại lời thoại` trong [doc/infastrucutre/Overview.md](infastrucutre/Overview.md) (nội dung: đánh dấu Mark cho từng đoạn hội thoại để mỗi đoạn trở thành 1 Object Clip A chứa đủ 7 thuộc tính).
  - Không sửa code ứng dụng hay giao diện nên không cập nhật `src/workflows/*.html` / `WORKFLOW_CONTAINER_RULES` và không chạy lại bộ test JS/Python.
  - **Bước tiếp theo:** Chờ user xem lại Step 1, bổ sung thêm mục tiếp theo (nếu cần) hoặc chuyển sang Step 2.

- **Task trước đó — Bổ sung khung `ITIO - Step 1 : Đặt Mark phân loại lời thoại` vào `Overview.md` (`2026-12-14`):**
  - Theo yêu cầu của user, đã lưu ảnh thành phẩm timeline Premiere Pro gắn sẵn Marker màu phân loại vào `doc/infastrucutre/images/step1_target_output.png` và thêm khung `ITIO - Step 1 : Đặt Mark phân loại lời thoại` (gồm `1. INPUT` giống khung Project và `2. TARGET OUTPUT` kèm ảnh thành phẩm) ngay bên dưới khung đầu tiên trong [doc/infastrucutre/Overview.md](infastrucutre/Overview.md).
  - Không sửa code ứng dụng hay giao diện nên không cập nhật `src/workflows/*.html` / `WORKFLOW_CONTAINER_RULES` và không chạy lại bộ test JS/Python.
  - **Bước tiếp theo:** Chờ user xem khung Step 1, góp ý chỉnh sửa (nếu cần) hoặc chuyển sang phần/step tiếp theo của `Overview.md`.

- **Task trước đó — Viết phần 1 `Overview.md`: Khung `Input — Target Output — Object` (`2026-12-14`):**
  - Theo yêu cầu của user (cùng xây dựng từng phần file `Overview.md`), đã lưu ảnh đầu vào của user vào `doc/infastrucutre/images/input_files.png` và tạo khung đầu tiên trong [doc/infastrucutre/Overview.md](infastrucutre/Overview.md) gồm 3 khối: `1. INPUT` (kịch bản `.docx`, giọng đọc `.MP3`, phụ đề `.srt` kèm ảnh minh họa), `2. TARGET OUTPUT` (file `.xml` Premiere Pro với tỷ lệ hoàn thiện ~70%–80% + Marker vàng cho phần còn lại, giảm ít nhất 50% thời gian dựng) và `3. OBJECT` (đối tượng trung tâm "1 Clip A" với 7 thuộc tính).
  - Cập nhật cây thư mục trong [.agents/AGENTS.md](../.agents/AGENTS.md) để ghi nhận `doc/infastrucutre/images/`. Không sửa code ứng dụng hay giao diện nên không cập nhật `src/workflows/*.html` / `WORKFLOW_CONTAINER_RULES` và không chạy lại bộ test JS/Python.
  - **Bước tiếp theo:** Chờ user xem khung `Input — Target Output — Object`, góp ý chỉnh sửa (nếu cần) rồi tiếp tục xây dựng phần tiếp theo của `Overview.md`.

- **Task trước đó — Đồng bộ thư mục `doc/infastrucutre/` lên GitHub (`2026-12-14`):**
  - Theo yêu cầu của user, đã đưa file `doc/infastrucutre/EditBdat_AI_Visual_Workflow.pdf` lên GitHub và commit xóa `doc/infastrucutre/Architecture_And_Pipeline.md` (do user đã xóa ở máy local), đồng thời cập nhật cây thư mục và lịch sử trong [.agents/AGENTS.md](../.agents/AGENTS.md).
  - Không sửa code ứng dụng hay giao diện nên không cập nhật `src/workflows/*.html` / `WORKFLOW_CONTAINER_RULES` và không chạy lại bộ test JS/Python.

- **Task trước đó — Xóa trắng `doc/infastrucutre/Overview.md` để viết từng phần cùng user (`2026-12-14`):**
  - Theo yêu cầu của user (muốn cùng viết và cập nhật từng phần thay vì AI tự viết sẵn toàn bộ), đã xóa trắng toàn bộ nội dung trong [doc/infastrucutre/Overview.md](infastrucutre/Overview.md) để giữ file trống sẵn sàng trong `doc/infastrucutre/`.
  - Không sửa code ứng dụng hay giao diện nên không cập nhật `src/workflows/*.html` / `WORKFLOW_CONTAINER_RULES` và không chạy lại bộ test JS/Python.
  - **Bước tiếp theo:** Chờ user chỉ định phần đầu tiên để cùng xây dựng nội dung `doc/infastrucutre/Overview.md` (có thể chèn kèm hình ảnh nếu cần).

- **Task trước đó — Tạo file `doc/infastrucutre/Overview.md` bản v1 (`2026-12-14`):**
  - User yêu cầu cùng từng bước tạo và cập nhật file `Overview` đặt trong thư mục `doc/infastrucutre/` để sau một thời gian dài quay lại, mở file này ra là hiểu nhanh Project là gì và làm như thế nào.
  - Đã tạo mới [doc/infastrucutre/Overview.md](infastrucutre/Overview.md) (bản `v1` gồm 7 phần: bức tranh 30 giây & Target, tư duy trung tâm Clip A & nguyên tắc chống bịa hình, sơ đồ + bảng quy trình 6 trạm, bản đồ 7 Tab & thư mục `D:\Edit SofaZone`, checklist Quick Start, chỉ mục tài liệu liên quan và checklist mở rộng từng bước), cập nhật mục 2 & mục 9 trong [.agents/AGENTS.md](../.agents/AGENTS.md) và cập nhật `doc/Summary.md`.
  - **Kiểm tra & Giới hạn:** Không sửa code ứng dụng hay giao diện nên không cập nhật `src/workflows/*.html` / `WORKFLOW_CONTAINER_RULES` và không chạy lại bộ test JS/Python; đã kiểm tra cú pháp Mermaid (tuân thủ quy tắc lỗi #23), kiểm tra tồn tại các file liên kết nội bộ và chạy `git diff --check`.
  - **Bước tiếp theo:** Cùng user rà soát, góp ý và tinh chỉnh từng bước nội dung `doc/infastrucutre/Overview.md` (ví dụ bổ sung vòng đời thực tế của 1 Clip A, tinh chỉnh độ chi tiết và cập nhật sau Vòng 1).

- **Task trước đó — Di chuyển `doc/workflows/` sang `src/workflows/` (`2026-12-14`):**
  - User yêu cầu di chuyển thư mục `workflows` ra khỏi `doc/` để thư mục `doc/` chỉ dùng lưu file Markdown ghi chú của user.
  - Đã di chuyển toàn bộ 8 file HTML (`overview.html` + 7 file `{tab}.html`) và `workflows.css` sang `src/workflows/`, cập nhật thẻ stylesheet trong 8 file HTML từ `../workflows.css` thành `workflows.css`, xóa thư mục `doc/workflows/`, cập nhật `main.js` (`workflowPath` + `save-workflow-document`), `src/testSilverSource.js`, `src/testWorkflowHelp.js`, `.agents/AGENTS.md` và đồng bộ đường dẫn `doc/Summary.md` (do user đã dời file Summary ra `doc/Summary.md`).
  - **Kiểm tra:** `node --check main.js`, `preload.js`, `src/workflowHelp.js`, `src/renderer.js` đều đạt; `node --test src/testWorkflowHelp.js src/testSilverSource.js src/testApiKeySettings.js src/testAssetPreviewLoading.js src/testAssetVerification.js src/testBackendStartup.js src/testSourceSuggester.js` đạt **88 test pass, 1 smoke bỏ qua, 0 lỗi**. Xác nhận `doc/` không còn `workflows/` hay `workflows.css`. Chưa mở trực tiếp cửa sổ Electron GUI thật.

- **Task trước đó — Viết lại sơ đồ quy trình vận hành Input → từng bước → Output (`2026-12-14`):**
  - Theo góp ý của user (không quan tâm giải thích code, chỉ cần nhìn rõ quy trình vận hành từng bước từ Input gì đến Output gì), đã viết lại toàn bộ [doc/infastrucutre/Architecture_And_Pipeline.md](infastrucutre/Architecture_And_Pipeline.md) thuần theo góc nhìn sử dụng thực tế: Bước 0 chuẩn bị → Sơ đồ quy trình 6 bước → Bảng chi tiết Input/Thao tác/Output từng bước → Sơ đồ các tầng Track nhận được trong Premiere Pro → Nhánh phụ After Effects (Tab Tạo mới) → Bản đồ 7 Tab.
  - Không sửa code ứng dụng hay giao diện nên không cập nhật `src/workflows/*.html` / `.agents/AGENTS.md` và không chạy lại bộ test JS/Python; đã kiểm tra cú pháp 3 khối Mermaid bằng script Python và `git diff --check`.

- **Task trước đó — Sửa lỗi render Mermaid trong sơ đồ Kiến trúc & Pipeline (`2026-12-14`):**
  - User báo sơ đồ Mermaid bị lỗi `Unable to render rich display`.
  - Đã chuẩn hóa lại toàn bộ 4 khối Mermaid trong [doc/infastrucutre/Architecture_And_Pipeline.md](../infastrucutre/Architecture_And_Pipeline.md): bỏ `<-->|"..."|`, `\`, `->`, `>=`, `;`, `&`, `@`, `*`, và dấu ngoặc/hai chấm trong tiêu đề `subgraph`; bổ sung mẹo mở nhanh khi cache trình xem bị kẹt.
  - Ghi nhận lỗi #23 vào [.agents/AGENTS.md](../../.agents/AGENTS.md). Không sửa code ứng dụng nên không đổi `doc/workflows/*.html` và không chạy lại bộ test JS/Python; đã kiểm tra cú pháp Mermaid bằng script Python và `git diff --check`.

- **Task trước đó — Sơ đồ Kiến trúc & Pipeline (`doc/infastrucutre/`):**
  - User yêu cầu vẽ 1 sơ đồ toàn bộ Kiến trúc & Pipeline hiện tại của project vào thư mục `doc/infastrucutre/`.
  - Đã tạo [doc/infastrucutre/Architecture_And_Pipeline.md](../infastrucutre/Architecture_And_Pipeline.md) gồm: bức tranh tổng quan tách 2 nhánh (Premiere 6 Trạm vs After Effects), sơ đồ Kiến trúc 4 lớp (Frontend `src/` → `preload.js`/`main.js` 42 IPC → Python Flask/Waitress 25 routes → Templates/Kho dữ liệu/Cloud AI/FFmpeg/Adobe), sơ đồ Pipeline 6 Trạm, cấu trúc Track FCP XML, sơ đồ luồng `AIProviderRouter` & phiên phân tích, và bảng tra cứu nhanh 7 Tab.
  - Không sửa code runtime hay luồng giao diện nên không cập nhật `doc/workflows/*.html` hay `WORKFLOW_CONTAINER_RULES`, và không chạy lại bộ test ứng dụng (kiểm tra bằng `git diff --check` và rà soát đối chiếu route/IPC/module thực tế trong repo).
  - Cập nhật mục 2 và mục 9 trong `.agents/AGENTS.md` để ghi nhận `doc/infastrucutre/Architecture_And_Pipeline.md`.

- **Yêu cầu / Quyết định trước đó trong ngày (2026-12-14):**
  - Quy hoạch thư mục `doc/` rõ ràng: tài liệu chính thức nằm trong `doc/official/` (`doc/official/Summary.md`), tài liệu nháp/lịch sử giữ trong `doc/draft/`, tài liệu đọc trên giao diện nằm trong `doc/workflows/`.
  - Chuẩn hóa **4 nguyên tắc bắt buộc sau mỗi task quan trọng** trong `.agents/AGENTS.md`:
    1. **Auto Commit & Push lên GitHub bằng tiếng Việt**, tuyệt đối **không thêm icon/emoji bậy bạ** vào commit message; **không tự tiện xóa comment của user** trong code (nếu buộc phải xóa vì thay đoạn code thì phải hỏi ý kiến user trước).
    2. **Tạo và luôn cập nhật file Summary** (`doc/official/Summary.md`) để conversation khác đọc vào vẫn hiểu rõ toàn hệ thống.
    3. **Tạo và luôn cập nhật Quy tắc của Tổng quan, từng Tab và từng Container** ngay trên giao diện App dưới dạng nút bấm nhỏ gọn (chỉ mở ra khi cần đọc, không chiếm không gian).
    4. **Tạo và luôn cập nhật Rule code** (`.agents/AGENTS.md`) để các task sau tuân thủ nhất quán, không làm loãng hay loạn hệ thống.
- **Kết quả thực hiện trong task này:**
  - Khôi phục `doc/workflows.css` (từng bị di chuyển sang `doc/draft/workflows.css`) để giữ đúng stylesheet cho toàn bộ tài liệu `doc/workflows/*.html`.
  - Tạo mới `doc/official/Summary.md` tổng hợp toàn bộ hệ thống hiện hành.
  - Bổ sung tài liệu tổng quan `doc/workflows/overview.html`, mở rộng `WORKFLOW_TABS` trong `main.js` thêm `'overview'`, và chuẩn hóa nội dung 7 file `doc/workflows/*.html` theo cấu trúc: *Mục đích → Đầu vào & Đầu ra → Từng bước sử dụng chính xác → Quy tắc, quy ước & Lưu ý quan trọng*.
  - Nâng cấp `src/workflowHelp.js`, `src/index.html`, `src/index.css`: thêm nút `Tổng quan` trên sidebar, nút `📖 Quy tắc Tab` trên 7 tab, và nút `?` nhỏ gọn trên toàn bộ 39 container chính (`data-rule-container="..."`) mở dialog mô tả mục đích, cách dùng từng bước và quy tắc/lưu ý, kèm nút chuyển nhanh sang quy tắc đầy đủ của Tab.
  - Chuẩn hóa `.agents/AGENTS.md` (cập nhật cây thư mục, nhấn mạnh 4 nguyên tắc bắt buộc #13, #15, #16, #17, #18 và lịch sử thay đổi Rule).
- **Kiểm tra & Giới hạn:**
  - `node --check main.js`, `preload.js`, `src/workflowHelp.js`, `src/renderer.js` đều đạt.
  - `node --test src/testWorkflowHelp.js src/testSilverSource.js src/testApiKeySettings.js src/testAssetPreviewLoading.js src/testAssetVerification.js src/testBackendStartup.js src/testSourceSuggester.js`: **88 test đạt, 1 smoke bỏ qua, 0 lỗi** (trong đó 3 test mới trong `src/testWorkflowHelp.js` kiểm tra `doc/official/Summary.md`, `doc/workflows.css`, `overview.html`, 7 file `doc/workflows/*.html`, khớp 1-1 toàn bộ 39 `data-rule-container` với `WORKFLOW_CONTAINER_RULES` và mô phỏng DOM bấm nút Tổng quan / Quy tắc Tab / `?`).
  - Không sửa backend Python nên không chạy lại bộ test Python trong task này. Chưa mở trực tiếp cửa sổ Electron GUI thật.
- **Lưu ý workspace ngoài task:** Working tree đang có sẵn chỉnh sửa chưa commit ở `python/silver_source.py`, `python/test_silver_source.py` và thao tác user tự di chuyển tài liệu cũ sang `doc/draft/` — giữ nguyên ngoài phạm vi commit task này.

---

## 2. Tổng quan Dự án & Đối tượng trung tâm "Clip A"

**AE AI Tool** là ứng dụng desktop tự động hóa quy trình hậu kỳ video cho kênh YouTube **SofaZone** (kênh phân tích bóng đá chuyên sâu mang phong cách tư liệu hoài niệm / vintage).

Toàn bộ hệ thống xoay quanh một đối tượng trung tâm gọi là **Clip A** (mỗi dòng trong `1_CSV_Timeline.csv` / bảng Gợi ý Source đại diện cho một đoạn thời gian gắn với lời thoại):

1. **Timeline (`doan`, `cau`, `y`, `start`)**: Điểm bắt đầu trên timeline dựng phim (khác với thời điểm lịch sử).
2. **Voice (`text`) — Track A1**: Lời thoại tương ứng từ file Voice chính (`MP3`/`MP4`) + phụ đề `SRT`.
3. **Source Video/Ảnh (`loai_source` chính V1 + phụ V2)**: Tư liệu hình ảnh (`rai_1_1` bàn thắng, `rai_1_2` kiến tạo, `rai_1_3` highlight chung, `rai_2` bối cảnh ngoài pha bóng, `phong_van`, `training`, `khan_dai`, `anh_thong_so`, `anh_thoi_diem`, `anh_chung_bao`, `sa_ban`...).
4. **Lớp phủ Design (`element`) — Track V3 & V4**: Overlay per-clip trên V3 (khung TV CRT, phim 8mm, scout frame, bảng số liệu...) + `si` (Subject Isolation tách người khỏi nền ảnh đặt lên `V_Subject`) + Texture/Grain phủ toàn video trên V4 (`paper_texture`...).
5. **Animation (`anim`)**: Chuyển động Ken Burns (`zoom_in`, `zoom_out`, `static`, `auto`, `flash_zoom_cut`, `typewriter_reveal`) + Transition (`Cross Dissolve`, `Dip to Black`).
6. **Sound nền (`bgm`) — Track A2**: Nhạc nền nối liền mạch các dòng liên tiếp có cùng mã `bgm` và liền frame (gain `0.15`), giữ khoảng `none`.
7. **Sound Effect (`sfx`) — Track A3**: Hiệu ứng âm thanh điểm nhấn tại đầu câu (gain `0.6`, tối đa 3 giây), có `auto_sfx_by_loai`.
8. **Ngữ cảnh lịch sử (`cau_thu`, `doi_bong`, `thoi_diem`, `su_kien`)**: Dùng để chọn Source đúng năm/đội/giải đấu, tuyệt đối không lấy clip sai thời điểm.

---

## 3. Dây chuyền sản xuất 6 Trạm & Phân cấp Source

| Trạm | Công đoạn | Ai làm | Hộp hàng đầu vào | Hộp hàng đầu ra |
|---|---|---|---|---|
| **Trạm 1** | Tạo Timeline kịch bản | Người + GPT Web + CapCut/Whisper | Kịch bản Word + Voice.mp3/mp4 | `1_CSV_Timeline.csv` (`doan,cau,y,start,text`) |
| **Trạm 2** | Phân loại Source / Design / Anim / Sound | **Tab Gợi ý Source - Animation** (AI + Người) | `1_CSV_Timeline.csv` + Quy tắc `.txt` + Kho ví dụ + 5 Bảng | `2_CSV_PhanLoaiSource.csv` (hoặc `_Nhap.csv`) |
| **Trạm 3** | Lập yêu cầu tìm Source & Đối chiếu độ bao phủ | GPT Web / quy trình ngoài + **Tab Silver Source** xem trực quan | `1_CSV_Timeline.csv` + `2_CSV_PhanLoaiSource.csv` | `3_YeuCauSource.csv` + `3_DoiChieuDoBaoPhu.csv` |
| **Trạm 4** | Tìm & tải tư liệu thô theo `SR_xxx` | Người + GPT Web | `3_YeuCauSource.csv` (mã `SR_xxx`, từ khóa, điều kiện) | Thư mục tư liệu thô + `4_BangMaSourceSilver.csv` |
| **Trạm 5** | Cắt nhỏ, đặt tên chuẩn & lập Catalog | **Tab Gold Source** (FFmpeg Scene Detect) | Video thô + thông tin cầu thủ/đội/thời điểm/loại | Các clip con `.mp4` + `catalog.csv` |
| **Trạm 6** | Ghép Timeline & xuất FCP XML cho Premiere | **Tab Gen XML** (Tool A) | `1_CSV_Timeline.csv` + `2_CSV_PhanLoaiSource.csv` + `catalog.csv` + Voice + Element + Sounds | File `.xml` (`xmeml v4`) mở thẳng trong Premiere Pro |

### Ba mức độ khó của Source:
- **Dễ:** Cảnh chung không phụ thuộc mốc thời gian cụ thể (sân bóng, khán đài, thông số chung) — AI gợi ý và matcher tự ghép nhanh.
- **Trung bình:** Phụ thuộc cầu thủ / đội bóng / thời kỳ (`Xavi Spain Euro2008`, `Iniesta Barcelona 2008-2012`) — cần đúng điều kiện lịch sử.
- **Khó:** Pha bóng cụ thể hoặc chiến thuật quá chi tiết — AI để trống (`analysis_status=manual`), tô vàng và ghi lý do; khi Gen XML tạo marker `CAN LAM THU CONG` để user xử lý tay trong Premiere.

---

## 4. Bản đồ 7 Tab trên giao diện & Thành phần chính

| Tab (`data-tab`) | Vai trò chính | File UI & Logic liên quan |
|---|---|---|
| **Tổng quan (`overview`)** | Hộp thoại giải thích toàn bộ hệ thống cho người mới / lâu ngày quay lại (nút ở cuối sidebar) | `src/workflowHelp.js`, `src/workflows/overview.html` |
| **Tạo mới (`create`)** | Nhánh tạo dự án **After Effects** (hiệu ứng motion graphics phức tạp từ danh sách media + prompt AI → sinh `.jsx` & chạy `AfterFX.exe`) | `src/index.html`, `src/renderer.js`, `python/jsx_generator.py`, `python/media_analyzer.py`, `python/timeline_validator.py` |
| **Quy tắc (`rules`)** | Trung tâm xem quy ước đặt tên clip v2, danh sách kỹ năng, cấu trúc thư mục `D:\Edit SofaZone` và xem/sửa nhanh 5 bảng phân loại (đồng bộ với tab Gợi ý Source) | `templates/classifications.json`, `src/renderer.js`, `src/workflows/rules.html` |
| **Gợi ý Source - Animation (`source-suggester`)** | Tool 1: Chỉnh 5 bảng phân loại, sửa `source_style_rules.txt`, quản lý kho ví dụ RAG (`source_examples.json`), chạy AI phân loại từng nhóm 8 dòng với Pause/Continue/Làm mới/Xuất nháp CSV/Xuất hoàn chỉnh | `python/source_suggester.py`, `python/source_metadata.py`, `src/renderer.js`, `src/workflows/source-suggester.html` |
| **Silver Source (`silver-source`)** | Đọc trực quan `3_YeuCauSource.csv` & `3_DoiChieuDoBaoPhu.csv` thay Excel (chế độ Master-Detail theo `SR_xxx`, copy chip từ khóa, đánh dấu đã tìm xong vào `localStorage`, liên kết chéo `SR_xxx`; chỉ đọc, không ghi đè CSV gốc) | `python/silver_source.py`, `src/renderer.js`, `src/workflows/silver-source.html` |
| **Gold Source (`clip-splitter`)** | Tool B (trước đây tên *Cắt Clip*): đọc metadata từ tên file video gốc, phát hiện chuyển cảnh bằng FFmpeg, cắt thành clip nhỏ đặt tên chuẩn và ghi `catalog.csv` | `python/clip_splitter.py`, `python/source_metadata.py`, `src/renderer.js`, `src/workflows/clip-splitter.html` |
| **Gen XML (`premiere-gen`)** | Tool A: kiểm tra đầu vào & xác minh tài nguyên trước khi xuất (`/api/verify-assets`), tách nền ảnh SI (`subject_isolator.py`), sinh FCP XML (`V1-V4`, `V_Subject`, `A1-A3`, Transitions, Markers) | `python/premiere_xml_generator.py`, `python/asset_service.py`, `python/subject_isolator.py`, `src/workflows/premiere-gen.html` |
| **Cài đặt (`settings`)** | Quản lý Gemini Key 1, Key 2, OpenAI Key 3 (Lưu/Chỉnh sửa/Sử dụng riêng), danh sách tối đa 8 model Gemini, model OpenAI (`gpt-6.1-sol`), thống kê Token theo từng key, đường dẫn AE/Output/Comp | `main.js`, `python/ai_provider_router.py`, `python/gemini_key_pool.py`, `python/token_tracker.py`, `src/workflows/settings.html` |

---

## 5. Quy chuẩn Source v2 (`schema_version=2`) & 5 Bảng Phân loại

- **5 bảng phân loại (`templates/classifications.json`):**
  1. `source_types` (Track V1/V2): dùng `rai_1_1` (Bàn thắng), `rai_1_2` (Kiến tạo), `rai_1_3` (Highlight chung), `rai_2` (Bối cảnh ngoài pha bóng) cùng các loại chuyên biệt (`phong_van`, `training`, `binh_luan_chay`, `khan_dai`, `anh_thong_so`, `anh_thoi_diem`, `anh_chung_bao`, `sa_ban`). `rai_1` chỉ là tên nhóm, không chọn trực tiếp cho một ý.
  2. `element_types` (Track V3/V4): ánh xạ qua `templates/element_map.json`; hỗ trợ ghép nhiều mã bằng `+` và cờ `subject_isolation`.
  3. `animation_types`: `auto`, `zoom_in`, `zoom_out`, `static`, `flash_zoom_cut`, `typewriter_reveal`.
  4. `bgm_types` (Track A2): ánh xạ qua `templates/sound_map.json` (`Background/<code>.mp3`).
  5. `sfx_types` (Track A3): ánh xạ qua `templates/sound_map.json` (`SFX/<code>.*`) + `auto_sfx_by_loai`.
- **Quy ước đặt tên file kho Gold Source (`python/source_metadata.py`):**
  `{loai}_{cau_thu}_{doi_bong}_{thoi_diem}_[ky_nang]_[STT].mp4`
  - Ví dụ: `rai_1_1_Xavi_Spain_Euro2008_001.mp4`, `rai_1_3_Iniesta_Barcelona_2008-2012_Skill_001.mp4`.
  - Cầu thủ/đội viết liền không dấu, không chứa `_`; chưa rõ thời điểm dùng `Unknown` (không tự chọn cho câu cần mốc cụ thể).
- **Nguyên tắc matcher khi Gen XML:**
  - Bắt buộc khớp loại + cầu thủ + đội + thời điểm + giải đấu; **tuyệt đối không fallback** sang clip sai năm/cầu thủ/giải đấu.
  - Thiếu clip hợp lệ → chừa khoảng trống và cắm marker `THIEU SOURCE DUNG THOI DIEM`; ý làm tay (Source trống) → cắm marker `CAN LAM THU CONG`.
  - Dữ liệu v1 cũ được chuyển tương thích khi đọc và tạo bản `.v1.bak` một lần khi ghi đè.

---

## 6. Cơ chế AI Provider Router, Phiên Phân tích & Xuất CSV

- **Thứ tự dự phòng (`python/ai_provider_router.py`, `python/gemini_key_pool.py`):**
  - Thử **hết danh sách model Gemini Key 1 → hết model Gemini Key 2 → OpenAI Key 3** (`gpt-6.1-sol`, Responses API qua `httpx`).
  - Mỗi key có nút **Lưu / Chỉnh sửa** riêng và ô **Sử dụng** riêng (hỗ trợ mọi tổ hợp 1, 2 hoặc 3 key). Bản nhập chưa bấm **Lưu** không được gọi API.
  - Lỗi quota 429 cooldown theo cặp `(key, model)` tối thiểu 60s (hoặc theo `RetryInfo`/`Retry-After`); lỗi mạng/timeout/server Gemini thử lại **1 lần** rồi chuyển key kế; OpenAI thành công thì giữ OpenAI cho hết lượt chạy (kể cả Continue/khôi phục snapshot).
  - Nếu mọi key đang bật đều lỗi → trả `all_providers_failed`, **tạm dừng phiên (`paused`)**, giữ toàn bộ kết quả đã xong và chờ user sửa Cài đặt rồi bấm **Continue**.
- **Phiên phân tích & Xuất CSV (`src/renderer.js`, `python/source_suggester.py`):**
  - Chọn `1_CSV_Timeline.csv` chỉ nạp đường dẫn; bấm **Phân tích** mới gọi AI theo từng nhóm tối đa **8 dòng** (kèm `context_rows` toàn bài và `previous_rows`).
  - Snapshot lưu tự động vào `localStorage.sg_analysis`; mở lại app khôi phục ở trạng thái tạm dừng, không tự gọi AI.
  - **Pause / Continue / Làm mới** (có xác nhận, tăng `generation` để hủy kết quả cũ đến muộn).
  - **Nút Xuất thông minh:** khi chưa xong mọi dòng hoặc đang dừng/chạy sẽ xuất **Bản nháp CSV** (`2_CSV_PhanLoaiSource_Nhap.csv`, giữ đủ tất cả dòng, dòng chưa xong để trống 5 lựa chọn/SI/confidence, không tự gắn sang Gen XML); khi hoàn tất mới xuất **CSV hoàn chỉnh** (`2_CSV_PhanLoaiSource.csv`) và tự gắn vào Gen XML.

---

## 7. Kiến trúc kỹ thuật, Cách chạy & Kiểm thử

- **Tech Stack cố định:**
  - **Frontend:** Electron 28.x (frameless) + HTML + Vanilla CSS + Vanilla JS (`src/index.html`, `src/index.css`, `src/renderer.js`, `src/workflowHelp.js`). Không dùng React/Vue.
  - **IPC Bridge:** `preload.js` (`contextBridge`) ↔ `main.js` (`ipcMain.handle`). Renderer không bao giờ gọi trực tiếp Python hay After Effects.
  - **Backend:** Python 3.13 + Flask 3.1 + waitress 3.0 (`python/main.py` tại `127.0.0.1:5599`), FFprobe/FFmpeg 8.x, `google-genai`, `httpx`, `rembg` + `Pillow` (tùy chọn cho Subject Isolation).
- **Khởi động ứng dụng (user tự chạy trên terminal Windows, không chạy từ terminal agent):**
  ```powershell
  cd "c:\Users\GP\Desktop\Edit Bdat\Code_AI"; npm start
  ```
  - Lệnh `npm start` / `npm run dev` đã tự đặt `chcp 65001` và Python chạy với `PYTHONUTF8=1` / `PYTHONIOENCODING=utf-8` để hiển thị log tiếng Việt chuẩn dấu.
  - Khi sửa `main.js`, `preload.js` hoặc `python/*.py`, cần **đóng hẳn và mở lại app** (`Ctrl+R` chỉ nạp lại giao diện renderer).
- **Đường dẫn dữ liệu chuẩn trên máy user (`D:\Edit SofaZone`):**
  - `01_Tai_Nguyen_Co_Dinh\Elements\` · `Sounds\` (`Background/`, `SFX/`) · `Quy_Tac_AI_Prompt\`
  - `02_Kho_Source\01_Video_Goc_Chua_Cat\` · `02_Clip_Da_Cat\catalog.csv`
  - `03_Projects\_00_PROJECT_MAU_COPY_RA\`
- **Kiểm thử chuẩn:**
  - JS syntax: `node --check main.js; node --check preload.js; node --check src/workflowHelp.js; node --check src/renderer.js`
  - JS unit tests: `node --test src/testWorkflowHelp.js src/testSilverSource.js src/testApiKeySettings.js src/testAssetPreviewLoading.js src/testAssetVerification.js src/testBackendStartup.js src/testSourceSuggester.js`
  - Python syntax & unit tests (từ `python/`): `..\.venv\Scripts\python.exe -m unittest discover -s . -p "test_*.py"`

---

## 8. Target & Bước tiếp theo

- **Target thành công (Done):** Tạo được file XML mở trong Premiere với ~70–80% cảnh đã gắn đúng Source, Design, Animation, BGM, SFX; ~20–30% cảnh khó có marker rõ ràng; tổng thời gian làm 1 video giảm ít nhất **50%** so với làm hoàn toàn bằng tay.
- **Target thất bại (Dead):** Sau 3 video thử nghiệm có tối ưu prompt mà thời gian không giảm ít nhất 30%, hoặc phải sửa >50% clip trong Premiere, hoặc chi phí API vượt \$5–10/video mà chất lượng vẫn kém.
- **Bước tiếp theo ưu tiên:** Chạy end-to-end **Vòng 1 (10 Clip A)** qua đủ 6 trạm để xem kết quả thực tế trong Premiere trước khi chạy lô 50 hay full 400 dòng.

---

## 9. Chỉ mục tài liệu tham khảo lịch sử (`doc/draft/`)

| File | Nội dung chính |
|---|---|
| `doc/draft/Session_Summary_20261109.md` | Nhật ký lịch sử chi tiết các phiên phát triển đến ngày 13/11/2026 |
| `doc/draft/Target_Map.md` | Bản đồ Target, sơ đồ 6 trạm, định nghĩa Done/Dead và kế hoạch chạy Vòng 1 (10 Clip A) |
| `doc/draft/7_Nguyen_Tac_Project.md` | 7 nguyên tắc xây dựng project rút ra từ thực tế dự án SofaZone |
| `doc/draft/Source_ThoiDiem_v2.md` | Đặc tả chi tiết Source v2, đặt tên file, bảng phân tích, Pause/Continue và xuất nháp CSV |
| `doc/draft/Gemini_API_Keys.md` | Quy tắc lưu/chọn key Gemini Key 1/2 + OpenAI Key 3, bảng tổ hợp và cơ chế retry/cooldown |
| `doc/draft/Plan_3_Implementation.md` | Chi tiết chuẩn hóa tên file Element/BGM/SFX, API preview thumbnail và modal xác minh tài nguyên |
| `doc/draft/Huong_Dan_Run_Project.md` | Lệnh PowerShell chạy `npm start` nhanh |
