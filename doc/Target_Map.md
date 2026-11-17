# 🗺️ Bản Đồ Target — AE AI Tool (SofaZone)

## 1. Đối tượng trung tâm: "Clip A"

Toàn bộ hệ thống xoay quanh **một đối tượng duy nhất** — gọi là **Clip A**.

Mỗi video SofaZone là một chuỗi các Clip A nối lại. Mỗi Clip A có **7 thuộc tính**:

```
┌─────────────────────────────────────────────────┐
│                   CLIP A                        │
│                                                 │
│  1. Timeline     ← Từ giây nào → giây nào       │
│  2. Voice        ← Lời thoại đọc trong đoạn đó  │
│  3. Source       ← Hình ảnh / Video hiển thị     │
│  4. Design       ← Lớp phủ (khung TV, film...)   │
│  5. Animation    ← Zoom in / Zoom out / Static   │
│  6. BGM          ← Nhạc nền xuyên suốt           │
│  7. SFX          ← Tiếng hiệu ứng điểm nhấn     │
│                                                 │
│  + Ngữ cảnh lịch sử (cầu thủ, đội, thời điểm)  │
└─────────────────────────────────────────────────┘
```

> [!IMPORTANT]
> **Quy tắc vàng:** Mọi bước trong quy trình đều nhằm mục đích **điền đầy đủ 7 thuộc tính** cho từng Clip A. Bước nào không phục vụ mục tiêu này → không cần làm.

---

## 2. Dây chuyền nhà máy — 6 trạm

Hình dung cả hệ thống như một **nhà máy sản xuất video**. Nguyên liệu thô (kịch bản + giọng đọc) đi qua 6 trạm, mỗi trạm chỉ làm **một việc**, và tạo ra **một hộp hàng** (file) chuyền cho trạm sau.

```
 Nguyên liệu thô                                               Sản phẩm
 ┌──────────┐                                                  ┌────────┐
 │ Kịch bản │                                                  │  File  │
 │ + Voice  │                                                  │  XML   │
 └────┬─────┘                                                  │Premiere│
      │                                                        └────────┘
      ▼                                                             ▲
 ╔═════════╗   ╔═════════╗   ╔═════════╗   ╔═════════╗   ╔═════════╗   ╔═════════╗
 ║ Trạm 1  ║──▶║ Trạm 2  ║──▶║ Trạm 3  ║──▶║ Trạm 4  ║──▶║ Trạm 5  ║──▶║ Trạm 6  ║
 ║ CSV      ║   ║ Phân    ║   ║ Yêu cầu ║   ║ Tìm &   ║   ║ Cắt &   ║   ║ Gen     ║
 ║ Timeline ║   ║ Loại    ║   ║ Source   ║   ║ Tải     ║   ║ Ghép    ║   ║ XML     ║
 ╚═════════╝   ╚═════════╝   ╚═════════╝   ╚═════════╝   ╚═════════╝   ╚═════════╝
   GPT Web      Tool AI       Tool AI       GPT Web       Tool AI       Tool AI
                                            + Bạn tải
```

### Hộp hàng giữa các trạm:

| Trạm → Trạm | Hộp hàng (file chuyền giao) | Nội dung |
|---|---|---|
| Thô → 1 | Kịch bản Word + Voice.mp4 | Nguyên liệu, bạn chuẩn bị |
| 1 → 2 | `1_CSV_Timeline.csv` | Mỗi dòng = 1 Clip A, có: đoạn, câu, ý, thời gian bắt đầu, lời thoại |
| 2 → 3 | `2_CSV_PhanLoaiSource.csv` | Mỗi Clip A được AI điền: loại Source, Element, Animation, BGM, SFX, bối cảnh lịch sử |
| 3 → 4 | `3_YeuCauSource.csv` + Prompt cho GPT | Danh sách chi tiết: "Cần tìm ảnh/video gì, cầu thủ nào, đội nào, thời điểm nào" |
| 4 → 5 | `4_BangMaSourceSilver.csv` + Thư mục ảnh/video đã tải | Các file ảnh/video thô đặt tên theo mã (SR_001_01.jpg...) |
| 5 → 6 | Thư mục Gold Source + catalog.csv | File đã đổi tên chuẩn, cắt nhỏ, phân loại xong |
| 6 → Xong | File `.xml` import Premiere | Video gần hoàn chỉnh, có marker ở đoạn cần làm tay |

> [!TIP]
> **Nguyên tắc "Hộp hàng":** Nếu bạn có thể lấy hộp hàng của bất kỳ trạm nào và đưa cho người khác (hoặc AI khác) mà họ hiểu ngay được — thì hệ thống đang đúng. Nếu họ phải hỏi lại "cái này nghĩa là gì?" — thì hộp hàng chưa đủ rõ ràng.

---

## 3. Ba mức độ khó của Source — Yếu tố quyết định: "Thời điểm"

```
 ┌─────────────────────────────────────────────────────────────────────┐
 │                     3 MỨC ĐỘ KHÓ CỦA SOURCE                      │
 │                                                                     │
 │  🟢 DỄ — Chung chung, không quan trọng thời điểm                   │
 │     "Cảnh sân bóng", "Khán đài reo hò", "Bảng thông số chung"     │
 │     → AI tự tìm, tự gán. Bạn không cần review.                    │
 │                                                                     │
 │  🟡 TRUNG BÌNH — Đúng ngữ cảnh, quan trọng thời điểm              │
 │     "Kevin trong áo Man City" ≠ "Kevin trong áo Gent"              │
 │     "Messi Barca 2018" ≠ "Messi Barca 2008"                       │
 │     → AI tìm được, nhưng có thể sai thời điểm.                    │
 │     → Bạn review nhanh danh sách, chấp nhận hoặc swap.             │
 │                                                                     │
 │  🔴 KHÓ — Đúng pha cụ thể, khoảnh khắc cụ thể                     │
 │     "Xavi kiến tạo cho Torres ở Euro 2008 phút 73"                │
 │     → AI KHÔNG THỂ tìm chính xác.                                  │
 │     → AI đánh dấu "CẦN LÀM TAY" + mô tả chi tiết cần gì.        │
 │     → Bạn tự tìm và chèn vào.                                      │
 └─────────────────────────────────────────────────────────────────────┘
```

---

## 4. 🎯 TARGET THÀNH CÔNG — "Done" trông như thế nào?

### Kết quả cuối cùng khi hệ thống hoạt động tốt:

Bạn nhận được **1 file XML** import vào Premiere Pro. Khi mở ra:

```
 Timeline Premiere:
 ┌──────────────────────────────────────────────────────────────┐
 │ V4  │████████████████████████████████████████│ Texture giấy  │
 │ V3  │██ TV ██│█ Film █│██ TV ██│        │██ Stats█│ Element  │
 │ V2  │        │       │        │  ảnh   │         │ Source phụ│
 │ V1  │ clip1  │ clip2 │ clip3  │ Xavi   │ clip5   │ Source    │
 │ A1  │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│ Voice     │
 │ A2  │♪ bgm_default ♪♪♪♪♪│♪ bgm_momentum ♪♪♪♪♪♪♪│ BGM       │
 │ A3  │    🔊  │       │  🔊   │        │   🔊   │ SFX       │
 │     ├────────┼───────┼───────┼────────┼────────┤            │
 │     │ 0:00   │ 0:15  │ 0:32  │ 0:45   │ 1:02   │            │
 │     │        │       │       │        │        │            │
 │     │        │       │  ⚠️   │        │        │            │
 │     │        │       │MARKER │        │        │            │
 │     │        │       │"Cần   │        │        │            │
 │     │        │       │ tay"  │        │        │            │
 └──────────────────────────────────────────────────────────────┘
```

### Cụ thể "Done" là:

| Tiêu chí | Mô tả |
|---|---|
| **Đoạn 🟢 Dễ** | Source được gán tự động, đúng loại, không cần bạn đụng tay |
| **Đoạn 🟡 Trung bình** | Source được gán, đúng cầu thủ + đội + thời kỳ. Có thể không phải pha đẹp nhất nhưng **chấp nhận được** |
| **Đoạn 🔴 Khó** | Trên timeline Premiere có **Marker** ghi rõ: "Cần Source thủ công: Xavi kiến tạo Euro 2008". Source để trống hoặc có placeholder |
| **Danh sách việc tay** | Có 1 bảng tổng hợp riêng: "10 đoạn cần làm tay" kèm mô tả chi tiết, để bạn xử lý trước hoặc sau khi import XML |
| **Design + Sound + Animation** | Đã được gán đầy đủ, bạn chỉ cần nghe/xem và fine-tune nếu cần |
| **Thời gian bạn bỏ ra** | Giảm **ít nhất 50%** so với làm hoàn toàn bằng tay |

### Nói cách khác — Target thành công:

> **Bạn viết kịch bản + thu voice → chạy Tool qua 6 trạm → nhận XML → import Premiere → 70-80% video đã đúng → bạn chỉ cần bổ sung 20-30% đoạn khó + fine-tune.**

---

## 5. 🚫 TARGET THẤT BẠI — Khi nào nên dừng?

Bạn đã nêu đúng: **chi phí Token vs chất lượng**. Cụ thể hóa:

| Dấu hiệu thất bại | Mô tả | Ngưỡng |
|---|---|---|
| **Token quá tốn** | Mỗi video 30 phút tiêu tốn hơn \$5-10 tiền API mà kết quả vẫn tệ | Sau 3 video thử nghiệm |
| **AI phân loại sai quá nhiều** | Bước 2 (phân loại Source) sai > 40% số dòng, bạn phải sửa tay gần hết | Sau khi đã tối ưu prompt 3 lần |
| **Source tìm được không dùng được** | GPT Web tìm Source nhưng > 60% không phù hợp, bạn phải tìm lại bằng tay | Sau 2 project thử nghiệm |
| **Tổng thời gian không giảm** | Dùng Tool mất **nhiều hơn hoặc bằng** thời gian làm tay hoàn toàn | Sau 2 project thử nghiệm |
| **Chất lượng XML không chấp nhận** | Import XML vào Premiere, phải sửa > 50% clip thì không khác gì làm lại từ đầu | Sau 2 project thử nghiệm |

> [!WARNING]
> **Ngưỡng dừng:** Nếu sau **3 video thử nghiệm** (có tối ưu giữa các lần), tổng thời gian bạn bỏ ra (gồm cả setup + review + sửa tay) vẫn **không giảm ít nhất 30%** so với làm hoàn toàn bằng tay → project này không đáng tiếp tục ở mức độ tự động hóa hiện tại.

---

## 6. Lời khuyên: Cách tiếp cận "Chạy 1 lèo"

Bạn muốn chạy từ đầu đến cuối rồi truy ngược — đây là cách đúng. Nhưng cần làm theo thứ tự sau:

### Vòng 1 — "Chạy nháp 10 Clip A"

Không chạy cả 400 câu. Chọn **1 đoạn ngắn (~10 Clip A)** mà bạn biết rõ nội dung, có cả 3 mức độ khó (Dễ + Trung bình + Khó):

```
 Bước 1: Lấy 10 dòng từ CSV Timeline          ← 2 phút
 Bước 2: Cho AI phân loại (đã có Tool)         ← 5 phút
 Bước 3: Xem yêu cầu Source sinh ra            ← Đọc review 10 phút
 Bước 4: Tự tìm + tải Source cho 10 đoạn       ← 30-60 phút (làm tay)
 Bước 5: Cho Tool cắt/đổi tên                  ← 5 phút
 Bước 6: Gen XML                               ← 2 phút
         ─────────────────────────────
         Import Premiere → XEM KẾT QUẢ
```

### Mục tiêu Vòng 1:

- **Không phải** ra video đẹp
- **Mà là** trả lời được: *"Mỗi hộp hàng có đủ thông tin cho trạm sau không?"*
- Nếu hộp nào thiếu → biết ngay cần bổ sung gì
- Nếu trạm nào AI làm sai → biết ngay cần sửa prompt/logic gì

### Vòng 2 — "Chạy 50 Clip A" với cải tiến từ Vòng 1

### Vòng 3 — "Chạy full 400 Clip A" — Đây mới là lúc đánh giá Target thành công/thất bại

---

## 7. Chẩn đoán: Vấn đề thực sự là gì?

```
 ✅ Trạm 1 (CSV Timeline)      — ĐÃ CÓ, hoạt động tốt
 ✅ Trạm 2 (Phân loại AI)      — ĐÃ CÓ, cần test chất lượng thực tế
 ✅ Trạm 3 (Yêu cầu Source)   — ĐÃ CÓ CSV yêu cầu, GPT Web làm tốt
 🔴 Trạm 4 (Tìm + Tải)        — NÚT THẮT — Không phải AI kém, mà THAO TÁC TAY quá mệt
 ✅ Trạm 5 (Gold Source)        — ĐÃ CÓ Tool cắt clip
 ✅ Trạm 6 (Gen XML)            — ĐÃ CÓ, hoạt động tốt
```

### Chẩn đoán nút thắt Trạm 4:

```
 Điều hoạt động tốt:                  Điều gây mệt mỏi:
 ┌──────────────────────┐              ┌──────────────────────────────┐
 │ ✅ GPT Web tìm link   │              │ 😩 Tải từng file một          │
 │    chuẩn, không bịa   │              │ 😩 Phải đặt tên chính xác     │
 │ ✅ AI phân loại đúng   │              │    SR_001_01.jpg, SR_001_02... │
 │ ✅ CSV yêu cầu rõ ràng │              │ 😩 Phải mở check từng file     │
 └──────────────────────┘              │ 😩 Lặp đi lặp lại 58 lần      │
                                       │ → MẤT ĐÀ → CẢM THẤY RỐI      │
                                       └──────────────────────────────┘
```

> [!IMPORTANT]
> **Phát hiện quan trọng:** Target của bạn **không hề mơ hồ**. Bạn đã biết rõ mình muốn gì (file XML 70-80% hoàn chỉnh). Cái bạn gặp không phải "rối về mục tiêu" — mà là **ma sát quy trình** khiến bạn mất đà đến mức tưởng mình đang rối.
>
> Hình dung: bạn đang chạy marathon, biết rõ đích đến, nhưng chạy qua bãi cát (Trạm 4) quá lâu đến mức mệt và bắt đầu tự hỏi "mình có chạy đúng đường không?"
>
> **Bạn đang chạy đúng đường.** Chỉ cần giảm ma sát ở bãi cát.

---

## 8. Kế hoạch hành động: Vượt qua bãi cát

### Nguyên tắc: "Cứ đi rồi quay lại sửa"

Bạn đã nói đúng: *"Cứ làm rồi nếu kết quả có vấn đề thì nhìn lại."* Áp dụng nguyên tắc này vào từng trạm:

### Bước ngay bây giờ — Chạy Vòng 1 (10 Clip A)

```
 ┌─────────────────────────────────────────────────────────────────┐
 │                     VÒNG 1: 10 CLIP A                          │
 │                                                                 │
 │  Mục tiêu DUY NHẤT: Nhìn thấy XML trong Premiere MỘT LẦN      │
 │  Không cần hoàn hảo. Không cần đúng 100%. Chỉ cần CHẠY ĐƯỢC.  │
 └─────────────────────────────────────────────────────────────────┘
```

| Bước | Bạn làm gì | Thời gian | Ghi chú |
|---|---|---|---|
| **1. Chọn 10 dòng** | Lấy 10 dòng liên tiếp từ CSV Timeline (1 đoạn, nên có cả 🟢🟡🔴) | 5 phút | Chọn đoạn bạn thuộc nội dung |
| **2. Phân loại** | Chạy Tool AI trên 10 dòng đó | 5 phút | Đã có Tool |
| **3. Yêu cầu Source** | Xem 3_YeuCauSource cho 10 dòng | 5 phút | Đã có CSV |
| **4. Tìm + Tải** | GPT Web tìm link → **Tải tay NHANH NHẤT CÓ THỂ** | 30 phút | ⬇️ Xem cách giảm ma sát bên dưới |
| **5. Gold Source** | Chạy Tool cắt/đổi tên | 5 phút | Đã có Tool |
| **6. Gen XML** | Chạy Tool xuất XML | 2 phút | Đã có Tool |
| **7. Import Premiere** | Mở Premiere, import XML, **XEM** | 10 phút | **Đây là khoảnh khắc quan trọng nhất** |

**Tổng: ~1 tiếng** cho lần chạy đầu tiên.

### Cách giảm ma sát ở Bước 4 (Vòng 1):

> **Quy tắc cho Vòng 1: KHÔNG CẦN CHÍNH XÁC. Chỉ cần có file.**

1. **Đặt tên đơn giản nhất có thể:**
   - Không cần `SR_001_01.jpg` → chỉ cần `01.jpg`, `02.jpg`, `03.mp4`...
   - Hoặc tải về giữ nguyên tên gốc từ web
   - Gom vào 1 thư mục

2. **Không check kỹ từng file:**
   - Tải xong → bỏ vào thư mục → đi tiếp
   - Sai thì sai, Vòng 1 là để xem dây chuyền chạy được không

3. **Tool AI sẽ hỗ trợ phần đặt tên:**
   - Bạn gửi thư mục + CSV cho Tool
   - Tool sẽ đối chiếu và đổi tên hàng loạt
   - File nào Tool không chắc → đánh dấu để bạn confirm

### Sau Vòng 1 — Bạn sẽ biết ngay:

| Câu hỏi | Trả lời bằng cách | Kết quả |
|---|---|---|
| Dây chuyền chạy được không? | Import XML → Premiere mở ra sao? | Có / Không (nếu không → sửa trước khi chạy 400 dòng) |
| AI phân loại có ổn không? | Xem 10 clip trong Premiere có đúng loại Source không? | Nếu sai > 5/10 → cần tối ưu prompt |
| Source GPT tìm có dùng được không? | Xem ảnh/video hiển thị có hợp nội dung không? | Nếu hầu hết ổn → tự tin chạy lô lớn hơn |
| Quy trình đặt tên có cần cải thiện? | Bạn có bực mình ở bước nào không? | Nếu có → đó là chỗ cần tự động hóa thêm |

---

## 9. Tóm tắt Target cuối cùng

```
 ┌─────────────────────────────────────────────────────────────────┐
 │                                                                 │
 │  🎯 TARGET THÀNH CÔNG                                           │
 │                                                                 │
 │  Bạn viết kịch bản + thu voice                                 │
 │       ↓                                                         │
 │  Chạy Tool + GPT Web qua 6 trạm (~vài tiếng thay vì vài ngày) │
 │       ↓                                                         │
 │  Nhận XML import Premiere                                       │
 │       ↓                                                         │
 │  70-80% đoạn clip ĐÃ CÓ Source + Design + Sound + Animation    │
 │  20-30% đoạn clip được ĐÁNH DẤU "cần làm tay" kèm mô tả       │
 │       ↓                                                         │
 │  Bạn bổ sung 20-30% đoạn khó + fine-tune trong Premiere        │
 │       ↓                                                         │
 │  VIDEO HOÀN CHỈNH                                               │
 │                                                                 │
 │  Tiết kiệm ít nhất 50% thời gian so với làm hoàn toàn bằng tay│
 │                                                                 │
 ├─────────────────────────────────────────────────────────────────┤
 │                                                                 │
 │  🚫 TARGET THẤT BẠI                                              │
 │                                                                 │
 │  Sau 3 video thử nghiệm (có cải tiến giữa các lần):            │
 │  • Token API > $5-10/video MÀ chất lượng không cải thiện        │
 │  • Tổng thời gian không giảm ít nhất 30% so với làm tay         │
 │  • Phải sửa > 50% clip trong Premiere → không khác làm lại      │
 │                                                                 │
 │  → DỪNG. Giữ lại phần Tool đã có (Gen XML, Cắt clip) làm       │
 │    công cụ hỗ trợ, không đầu tư thêm vào tự động hóa Source.   │
 │                                                                 │
 ├─────────────────────────────────────────────────────────────────┤
 │                                                                 │
 │  📌 BƯỚC TIẾP THEO: CHẠY VÒNG 1 (10 Clip A)                    │
 │                                                                 │
 │  Chọn 1 đoạn 10 dòng → Chạy 6 trạm → Import Premiere → XEM    │
 │  Mục tiêu: nhìn thấy kết quả, KHÔNG CẦN hoàn hảo              │
 │                                                                 │
 └─────────────────────────────────────────────────────────────────┘
```
