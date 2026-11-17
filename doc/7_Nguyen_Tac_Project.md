# 📐 7 Nguyên tắc Xây dựng Project

> Rút ra từ kinh nghiệm thực tế của dự án AE AI Tool (SofaZone).
> Áp dụng cho bất kỳ project nào — không riêng gì phần mềm.

---

## Nguyên tắc 1: Xác định "Viên gạch" trước khi xây nhà

> *Mọi hệ thống đều xoay quanh MỘT đối tượng trung tâm. Tìm ra nó trước khi làm bất kỳ điều gì.*

Trong project SofaZone, viên gạch là **Clip A** — một đoạn thời gian trong video có 7 thuộc tính. Ghép nhiều viên gạch lại = video hoàn chỉnh.

Bạn đã có trực giác này từ đầu, nhưng không formalize nó sớm. Hệ quả: khi code phức tạp dần, bạn quên mất rằng mọi thứ đều phải phục vụ việc **"điền đầy đủ thuộc tính cho từng viên gạch"**.

**Khi bắt đầu project mới, hãy tự hỏi:**

```
 ┌───────────────────────────────────────────────────────────┐
 │                                                           │
 │  "Sản phẩm cuối cùng được ghép từ những viên gạch gì?"  │
 │  "Mỗi viên gạch có những thuộc tính nào?"                │
 │  "Khi tất cả thuộc tính được điền → viên gạch hoàn chỉnh │
 │   → ghép lại → sản phẩm hoàn chỉnh?"                     │
 │                                                           │
 └───────────────────────────────────────────────────────────┘
```

**Ví dụ ngoài SofaZone:**
- Làm website bán hàng → viên gạch = **Đơn hàng** (sản phẩm, số lượng, giá, khách, trạng thái)
- Viết sách → viên gạch = **Chương** (tiêu đề, nội dung, hình minh họa, vị trí)
- Tổ chức sự kiện → viên gạch = **Hạng mục** (tên, ngân sách, người phụ trách, deadline, trạng thái)

Viết viên gạch ra giấy, dán lên tường. Mọi quyết định sau đó đều phải trả lời được: *"Điều này giúp điền thuộc tính nào của viên gạch?"*

---

## Nguyên tắc 2: Vẽ Dây chuyền trước khi xây Trạm

> *Đừng bắt đầu code Trạm 2 khi chưa biết Trạm 2 cần nhận vào gì và giao ra gì.*

Lỗi phổ biến nhất (và bạn đã mắc): xây từng trạm rất tốt, nhưng khi nối lại thì **hộp hàng giữa các trạm không khớp**. Trạm 2 xuất CSV 10 cột, nhưng Trạm 5 cần 14 cột → phải refactor.

**Trước khi code bất kỳ trạm nào, hãy vẽ sơ đồ:**

```
 Nguyên liệu → [Trạm 1] → Hộp A → [Trạm 2] → Hộp B → ... → Sản phẩm
```

Và định nghĩa **từng hộp hàng:**
- Hộp A chứa gì? (file gì, bao nhiêu cột, format nào)
- Ai đọc được Hộp A? (nếu đưa cho người lạ, họ có hiểu không?)
- Hộp A có thừa/thiếu gì so với nhu cầu của Trạm 2?

**Quy tắc kiểm tra:**
> Nếu bạn có thể lấy **bất kỳ hộp hàng nào** giữa hai trạm, đưa cho một người chưa biết gì về hệ thống, và họ đọc hiểu được nội dung → hệ thống đang đúng.

---

## Nguyên tắc 3: Xác định "Ai làm" trước khi "Làm thế nào"

> *Mỗi trạm trong dây chuyền, hãy ghi rõ: Máy tự làm? Người làm tay? AI hỗ trợ? Hay kết hợp?*

Trong project SofaZone, **Trạm 4** (tìm + tải Source) phụ thuộc vào người + GPT Web bên ngoài. Nhưng bạn không nhận ra sớm rằng đây là trạm khác biệt về bản chất so với các trạm khác (toàn bộ trong Tool). Khi đến bước này, bạn bị kẹt vì kỳ vọng nó chạy trơn tru như các trạm tự động.

**Khi vẽ dây chuyền, đánh dấu từng trạm:**

```
 🤖 = Máy tự làm hoàn toàn (Tool/Script)
 🧑 = Người làm tay hoàn toàn
 🤝 = Người + Máy phối hợp (AI gợi ý, người quyết định)
```

**Lợi ích:**
- Biết trước trạm nào cần viết code, trạm nào cần viết hướng dẫn cho người
- Biết trước trạm nào sẽ chậm (thường là 🧑 và 🤝)
- Không bất ngờ khi đến trạm đó mà mọi thứ không "auto"

**Quy tắc:**
> Trạm 🧑 (người làm tay) không phải thất bại của hệ thống. Nó là **thiết kế có chủ đích**. Thất bại là khi bạn cứ cố biến trạm 🧑 thành 🤖 mà không được, rồi mất đà.

---

## Nguyên tắc 4: Chạy xấu từ đầu đến cuối, trước khi làm đẹp bất kỳ bước nào

> *Bản nháp xấu chạy được 6 trạm có giá trị hơn 1 trạm hoàn hảo nhưng 5 trạm chưa test.*

Đây là sai lầm lớn nhất trong project SofaZone: bạn dành rất nhiều thời gian hoàn thiện từng trạm (prompt AI, UI kéo giãn, responsive, resizer, 102 test...) nhưng **chưa bao giờ chạy từ đầu đến cuối một lần**. Khi đến Trạm 4, bạn không biết liệu đầu ra của nó có phù hợp với Trạm 5 hay không — vì chưa thử bao giờ.

**Quy tắc "Bản nháp xấu":**

```
 Tuần 1:  Chạy 6 trạm với 10 viên gạch → kết quả XẤU nhưng CÓ
           → Biết ngay: chỗ nào hỏng, chỗ nào ổn
 
 Tuần 2:  Sửa chỗ hỏng nhất → chạy lại 10 viên gạch
           → Kết quả TỐT HƠN

 Tuần 3:  Chạy 50 viên gạch → tìm vấn đề mới ở quy mô lớn hơn

 Tuần 4:  Chạy full → đánh giá thành công/thất bại
```

**So sánh với cách bạn đã làm:**

```
 ❌ Cách cũ:
 Tháng 1: Hoàn thiện Trạm 2 (phân loại AI) — 102 test, 3 API key dự phòng
 Tháng 2: Hoàn thiện UI — responsive, resizer, 5 bảng phân loại
 Tháng 3: Đến Trạm 4 — kẹt — không biết toàn bộ hệ thống chạy được không
 → Cảm giác: "Mọi thứ rối quá"

 ✅ Cách nên làm:
 Tuần 1: Chạy 10 clip xuyên suốt 6 trạm — kết quả xấu nhưng THẤY ĐƯỢC
 Tuần 2: Biết Trạm 4 là nút thắt → tập trung giải quyết
 Tuần 3-4: Cải thiện từng trạm dựa trên kết quả thực tế
 → Cảm giác: "Biết rõ đang ở đâu, cần làm gì"
```

---

## Nguyên tắc 5: Viết "Done" và "Dead" trước khi bắt đầu

> *Nếu bạn không biết trước khi nào project thành công và khi nào nên dừng, bạn sẽ chạy mãi không dừng.*

Bạn đã thừa nhận: "Ngay cả Target khi thất bại tôi cũng không rõ." Điều này rất phổ biến — hầu hết mọi người chỉ nghĩ về thành công, không nghĩ về thất bại.

**Trước khi bắt đầu, viết 2 câu:**

```
 ┌─────────────────────────────────────────────────────────────┐
 │                                                             │
 │  ✅ DONE: "Project thành công khi ____________,             │
 │           đo bằng ____________,                             │
 │           trong vòng ____________."                         │
 │                                                             │
 │  ❌ DEAD: "Tôi dừng project khi ____________,               │
 │           sau khi đã thử ____________,                      │
 │           vì ____________."                                 │
 │                                                             │
 └─────────────────────────────────────────────────────────────┘
```

**Ví dụ cho SofaZone:**
- ✅ DONE: *"Thành công khi tổng thời gian sản xuất 1 video giảm ít nhất 50%, đo bằng so sánh 3 video dùng Tool vs 1 video làm tay, trong vòng 2 tháng."*
- ❌ DEAD: *"Dừng khi sau 3 video thử nghiệm, thời gian không giảm 30%, chi phí API > $10/video, sau khi đã tối ưu prompt 3 lần."*

**Quy tắc:**
- DONE phải đo được bằng **con số** (%, thời gian, tiền)
- DEAD phải có **ngưỡng cụ thể** và **số lần thử**
- Viết ra giấy/file **TRƯỚC** khi code dòng đầu tiên
- Không sửa DONE/DEAD giữa chừng (trừ khi có lý do mới thực sự mạnh)

---

## Nguyên tắc 6: Phân biệt "Mệt vì ma sát" và "Sai vì hướng"

> *Khi bạn cảm thấy rối, dừng lại 5 phút và tự hỏi: "Mình đang mệt hay mình đang sai?"*

Đây là bài học lớn nhất từ project này. Bạn đến gặp tôi nói "Tôi rối quá, không rõ Target." Nhưng sau khi hỏi kỹ, hóa ra:
- Target bạn **rõ** từ đầu
- Hệ thống bạn thiết kế **đúng**
- Bạn chỉ **mệt** vì thao tác tay lặp lại ở Trạm 4

**Hai loại "rối" hoàn toàn khác nhau:**

```
 "Mệt vì ma sát" (Friction)          "Sai vì hướng" (Direction)
 ─────────────────────────            ─────────────────────────
 Biết phải đi đâu                    Không biết đi đâu
 Nhưng đường đi quá khó chịu         Đi mãi mà không đến
 
 Dấu hiệu:                           Dấu hiệu:
 • Bạn giải thích hệ thống rõ ràng   • Bạn không giải thích nổi
   cho người khác                       sản phẩm cuối là gì
 • Bạn biết bước tiếp theo            • Bạn không biết bước tiếp
   nhưng ngại làm                       theo nên là gì
 • Bạn thấy ngán, không phải          • Bạn thấy hoang mang,
   hoang mang                           không chỉ ngán
 
 Giải pháp:                           Giải pháp:
 → Giảm ma sát (tự động hóa,         → Dừng lại, quay về
   đơn giản hóa thao tác,              Nguyên tắc 1-2-3,
   bỏ bớt yêu cầu chính xác)           xác định lại viên gạch
                                        và dây chuyền
```

**Mẹo nhanh:** Nếu bạn có thể vẽ dây chuyền của hệ thống ra giấy trong 2 phút → bạn đang **mệt vì ma sát**, không phải sai hướng. Hãy tìm chỗ giảm ma sát thay vì thiết kế lại.

---

## Nguyên tắc 7: Mỗi lần sửa chỉ sửa MỘT điểm

> *Không bao giờ refactor toàn bộ hệ thống khi chưa chạy được nó một lần.*

Nhìn lại Session Summary, bạn đã refactor nhiều lần: đổi schema v1 → v2, thêm 3 API key dự phòng, thêm tab Silver Source, sửa UI responsive... Mỗi lần refactor đều có lý do tốt, nhưng **chồng lên nhau** khiến bạn mất cảm giác kiểm soát.

**Quy tắc:**

```
 Chạy end-to-end → Thấy 3 vấn đề → Chọn 1 vấn đề ĐAU NHẤT → Sửa → Chạy lại
                                      ↑
                                      Chỉ sửa 1 cái
                                      Không sửa 3 cái cùng lúc
```

**Lý do:**
- Sửa 1 → biết rõ nó có giúp không
- Sửa 3 cùng lúc → không biết cái nào giúp, cái nào gây thêm bug
- Mỗi lần chạy end-to-end thành công → **tăng niềm tin** → có đà tiếp tục

---

## Checklist khi bắt đầu Project mới

Trước khi viết dòng code đầu tiên, trả lời 7 câu hỏi. Viết ra giấy hoặc file:

```
 ☐ 1. Viên gạch là gì? Có những thuộc tính nào?
 ☐ 2. Dây chuyền có bao nhiêu trạm? Hộp hàng giữa các trạm là gì?
 ☐ 3. Mỗi trạm: 🤖 Máy / 🧑 Người / 🤝 Phối hợp?
 ☐ 4. Có thể chạy bản nháp xấu end-to-end trong tuần đầu không?
 ☐ 5. DONE trông như thế nào? (con số cụ thể)
 ☐ 6. DEAD trông như thế nào? (ngưỡng và số lần thử)
 ☐ 7. Trạm nào có nguy cơ gây ma sát cao nhất?
```

> [!TIP]
> Nếu bạn không trả lời được câu 1 và 5 trong 10 phút → project chưa sẵn sàng để bắt đầu. Hãy dành thêm thời gian suy nghĩ trước khi code.
