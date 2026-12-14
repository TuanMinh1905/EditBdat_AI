# AE AI Tool (SofaZone) — Tổng Quan Dự Án

## ITIO (Issue -> Target Output -> Input -> Object ) - Project 

<table width="100%">
  <thead>
    <tr>
      <th width="44%" align="left">1. INPUT — Đầu vào của 1 Video</th>
      <th width="56%" align="left">2. TARGET OUTPUT — Đầu ra mục tiêu</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td valign="top">
        <p><img src="images/input_files.png" alt="3 file dau vao: Kich ban Word, Voice MP3, Phu de SRT" width="260" /></p>
        <ul>
          <li><code>.docx</code> — <strong>Kịch bản phân tích</strong> (ví dụ: <code>BUSQUETS – XAVI – INIESTA.docx</code>).</li>
          <li><code>.MP3</code> — <strong>File giọng đọc chính</strong> (ví dụ: <code>Voice_Capcut.MP3</code>).</li>
          <li><code>.srt</code> — <strong>File phụ đề có timecode</strong> khớp với giọng đọc (ví dụ: <code>Voice_Capcut.srt</code>).</li>
        </ul>
      </td>
      <td valign="top">
        <p><strong>Sản phẩm trực tiếp:</strong> 1 file <strong><code>.xml</code> (FCP XML)</strong> mở thẳng vào <strong>Adobe Premiere Pro</strong>, dựng sẵn các tầng hình &amp; tiếng:</p>
        <ul>
          <li><code>V1 / V2</code>: Clip &amp; ảnh Source chính / phụ (kèm Zoom &amp; Transition).</li>
          <li><code>V3 / V_Subject / V4</code>: Lớp phủ Design, tách người khỏi nền (<code>si</code>) và Texture toàn video.</li>
          <li><code>A1 / A2 / A3</code>: Giọng đọc gốc, nhạc nền BGM nối liền mạch và SFX đầu câu.</li>
        </ul>
        <p><strong>Tỷ lệ hoàn thiện mục tiêu:</strong></p>
        <ul>
          <li><strong>~70%–80% timeline</strong> ghép sẵn đúng tư liệu, lớp phủ, chuyển động, nhạc và hiệu ứng.</li>
          <li><strong>~20%–30% cảnh khó / thiếu tư liệu đúng năm</strong> được chừa trống và <strong>cắm Marker vàng</strong> (<code>THIEU SOURCE DUNG THOI DIEM</code> / <code>CAN LAM THU CONG</code>) để nhảy tới sửa tay — tuyệt đối không lấy bừa clip sai thời kỳ.</li>
        </ul>
        <p><strong>Thước đo thành công:</strong> Giảm ít nhất <strong>50% thời gian dựng</strong> một video so với làm hoàn toàn bằng tay.</p>
      </td>
    </tr>
    <tr>
      <td colspan="2" valign="top">
        <p><strong>3. OBJECT — Đối tượng trung tâm: "1 Clip A"</strong></p>
        <p>Toàn bộ video dài 300–400 câu được chia nhỏ thành từng đơn vị chuẩn giống nhau gọi là <strong>Clip A</strong> (tương ứng 1 dòng ý thoại trong kịch bản). Tự động hóa được 1 Clip A là tự động hóa được cả video. Mỗi Clip A mang đủ 7 lớp thông tin:</p>
        <table width="100%">
          <thead>
            <tr>
              <th width="22%" align="left">Thuộc tính</th>
              <th width="16%" align="left">Track / Cột</th>
              <th width="62%" align="left">Vai trò trong 1 Clip A</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Timeline</strong></td>
              <td><code>doan, cau, y, start</code></td>
              <td>Mốc thời gian bắt đầu của câu trên timeline dựng phim.</td>
            </tr>
            <tr>
              <td><strong>2. Voice</strong></td>
              <td><code>text</code> · Track <code>A1</code></td>
              <td>Lời thoại tương ứng của câu từ giọng đọc chính.</td>
            </tr>
            <tr>
              <td><strong>3. Source hình</strong></td>
              <td><code>loai_source</code> · Track <code>V1 / V2</code></td>
              <td>Video hoặc ảnh tư liệu chính/phụ (bàn thắng, kiến tạo, highlight, bối cảnh, phỏng vấn, báo chí, thông số, sa bàn...).</td>
            </tr>
            <tr>
              <td><strong>4. Lớp phủ Design</strong></td>
              <td><code>element, si</code> · Track <code>V3 / V_Subject / V4</code></td>
              <td>Khung TV, bảng số liệu, phim 8mm trên <code>V3</code>; tách người khỏi nền (<code>si</code>) lên <code>V_Subject</code>; lớp texture/grain phủ suốt bài trên <code>V4</code>.</td>
            </tr>
            <tr>
              <td><strong>5. Animation</strong></td>
              <td><code>anim</code> · Track <code>V1–V3</code></td>
              <td>Chuyển động Ken Burns (<code>zoom_in</code>, <code>zoom_out</code>, <code>static</code>, <code>auto</code>...) và hiệu ứng chuyển cảnh.</td>
            </tr>
            <tr>
              <td><strong>6. Âm thanh phụ</strong></td>
              <td><code>bgm, sfx</code> · Track <code>A2 / A3</code></td>
              <td>Nhạc nền nối liền mạch các câu cùng mã (<code>A2</code>) và tiếng hiệu ứng điểm nhấn đầu câu (<code>A3</code>).</td>
            </tr>
            <tr>
              <td><strong>7. Ngữ cảnh lịch sử</strong></td>
              <td><code>cau_thu, doi_bong, thoi_diem, su_kien</code></td>
              <td>Điều kiện bắt buộc để chọn đúng tư liệu theo năm/đội bóng/giải đấu — tách biệt hoàn toàn với timecode dựng phim.</td>
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
  </tbody>
</table>


---

## ITIO - Step 1 : Đặt Mark phân loại lời thoại

<table width="100%">
  <thead>
    <tr>
      <th colspan="2" align="left">1. ISSUE — Vấn đề cần giải quyết</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td colspan="2" valign="top">
        <ul>
          <li><strong>Đánh dấu Mark cho từng đoạn hội thoại</strong> trên timeline giọng đọc.</li>
          <li><strong>Để mỗi đoạn hội thoại trở thành 1 Object (Clip A)</strong> chứa đủ 7 thuộc tính ở khung Project phía trên — làm đơn vị chuẩn cho các bước phân loại và dựng tự động tiếp theo.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <th width="44%" align="left">2. INPUT</th>
      <th width="56%" align="left">3. TARGET OUTPUT</th>
    </tr>
    <tr>
      <td valign="top">
        <p><img src="images/input_files.png" alt="3 file dau vao: Kich ban Word, Voice MP3, Phu de SRT" width="260" /></p>
        <ul>
          <li><code>.docx</code> — <strong>Kịch bản phân tích</strong> (<code>BUSQUETS – XAVI – INIESTA.docx</code>).</li>
          <li><code>.MP3</code> — <strong>File giọng đọc chính</strong> (<code>Voice_Capcut.MP3</code>).</li>
          <li><code>.srt</code> — <strong>File phụ đề có timecode</strong> (<code>Voice_Capcut.srt</code>).</li>
        </ul>
      </td>
      <td valign="top">
        <ul>
          <li><strong>1 file đã thực hiện chia sẵn timeline</strong> theo từng đoạn, câu, ý kèm mốc thời gian (<code>1_CSV_Timeline.csv</code> gồm <code>doan, cau, y, start, text</code> — làm dữ liệu chuẩn để phân loại và gắn mốc lên timeline).</li>
          <li><strong>Add file vào Premiere Pro ra thành phẩm như ảnh:</strong> toàn bộ file giọng đọc được cắm sẵn các <strong>Marker màu phân loại</strong> dọc thước thời gian (tách rõ ranh giới từng đoạn/câu/ý) mà không phải tự nghe và đặt tay từng mốc.</li>
        </ul>
        <p><img src="images/step1_target_output.png" alt="Thanh pham Timeline Premiere Pro da cam san Marker mau phan loai loi thoai" width="440" /></p>
      </td>
    </tr>
  </tbody>
</table>

---

## ITIO - Step 2 : Phân loại Source

<table width="100%">
  <thead>
    <tr>
      <th colspan="2" align="left">1. ISSUE — Vấn đề cần giải quyết</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td colspan="2" valign="top">
        <ul>
          <li><strong>Object là từng đoạn/câu thoại</strong> đã được phân tách sẵn ở Step 1.</li>
          <li><strong>Dựa vào các quy luật, quy tắc và kho ví dụ đã train</strong> (<code>source_style_rules.txt</code>, kho ví dụ và 5 bảng phân loại) để tránh AI đưa ra kết quả quá màu mè hoặc quá tệ — bám sát gu dựng mong muốn nhất có thể.</li>
          <li><strong>Điền đầy đủ 7 thuộc tính vào từng Object</strong> rồi xuất ra file <code>2_CSV_PhanLoaiSource.csv</code>.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <th width="44%" align="left">2. INPUT</th>
      <th width="56%" align="left">3. TARGET OUTPUT</th>
    </tr>
    <tr>
      <td valign="top">
        <ul>
          <li><strong>Các Object câu thoại đang bị bỏ trống thuộc tính</strong> từ file <code>1_CSV_Timeline.csv</code> của Step 1 (mới chỉ có mốc thời gian và lời thoại).</li>
          <li><strong>Bộ quy tắc &amp; dữ liệu đã train:</strong> quy tắc phong cách (<code>source_style_rules.txt</code>), kho ví dụ đã dạy AI và 5 bảng phân loại (Source, Element, Animation, BGM, SFX).</li>
        </ul>
      </td>
      <td valign="top">
        <ul>
          <li><strong>1 file CSV đã điền đầy đủ các thuộc tính cho từng Object:</strong> <code>2_CSV_PhanLoaiSource.csv</code> (hỗ trợ xuất nháp <code>_Nhap.csv</code> nếu tạm dừng giữa chừng).</li>
          <li>Mỗi Object câu thoại đã có đủ: <strong>Source hình</strong>, <strong>Lớp phủ Design &amp; Tách nền (<code>si</code>)</strong>, <strong>Animation</strong>, <strong>Nhạc nền (BGM)</strong>, <strong>SFX</strong> và <strong>Ngữ cảnh lịch sử</strong> (cầu thủ, đội bóng, thời điểm, sự kiện); cảnh quá khó được đánh dấu để làm tay.</li>
        </ul>
        <p><img src="images/step2_target_output.jpg" alt="Bieu dien 1 Object trong file 2_CSV_PhanLoaiSource.csv gom thong tin goc va 7 thuoc tinh" width="320" /></p>
      </td>
    </tr>
  </tbody>
</table>
