// Local rich-text documents; only supported text and formatting reach the DOM/disk.
const WORKFLOW_FORMAT_TAGS = new Set(['h1', 'h2', 'h3', 'p', 'div', 'span', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'u', 's', 'blockquote', 'pre', 'code', 'br', 'hr']);
const WORKFLOW_FONTS = ['system-ui', 'Arial', 'Calibri', 'Georgia', 'Times New Roman', 'Verdana', 'Courier New'];

// Static rules & usage guides for each UI container (opened via compact "?" button).
const WORKFLOW_CONTAINER_RULES = {
  'create-media': {
    tab: 'create',
    title: 'Media Files (Tạo mới AE)',
    purpose: 'Nơi nạp và kiểm tra danh sách video/ảnh/âm thanh gốc trước khi gửi AI lập timeline dựng hiệu ứng After Effects.',
    steps: [
      'Kéo thả file vào vùng Drop Zone hoặc bấm nút + để chọn video, ảnh, nhạc nền.',
      'Kiểm tra độ phân giải, thời lượng và FPS do FFprobe phân tích cho từng file.',
      'Xóa bớt file thừa nếu không dùng trong comp AE sắp tạo.'
    ],
    rules: [
      'Giữ nguyên đường dẫn file trên ổ đĩa; nếu dời hoặc đổi tên file gốc trước khi chạy script .jsx thì AE sẽ báo thiếu footage.',
      'Tab Tạo mới phục vụ dựng hiệu ứng After Effects (.aep), tách biệt với quy trình Gen XML cho Premiere.'
    ]
  },
  'create-prompt': {
    tab: 'create',
    title: 'Mô tả hiệu ứng & Tạo Project .aep',
    purpose: 'Viết yêu cầu dựng cảnh AE, chọn preset nhanh, xem trước Timeline JSON hoặc sinh script .jsx và mở trực tiếp After Effects.',
    steps: [
      'Nhập mô tả chi tiết hiệu ứng mong muốn (hoặc bấm các thẻ Preset nhanh để điền mẫu).',
      'Đặt tên thư mục output rồi bấm "Tạo Project .aep" (hoặc "Xuất JSX" / "Preview JSON").',
      'Theo dõi tiến trình 5 bước và mở file .aep hoặc thư mục kết quả khi hoàn tất.'
    ],
    rules: [
      'AI chạy theo thứ tự dự phòng Gemini Key 1 -> Key 2 -> OpenAI Key 3; nếu mọi key bật đều lỗi thì giữ nguyên đầu vào để sửa Cài đặt và thử lại.',
      'Cần cấu hình đúng đường dẫn AfterFX.exe và Output trong tab Cài đặt trước khi bấm Tạo Project.'
    ]
  },
  'rules-naming': {
    tab: 'rules',
    title: 'Quy tắc đặt tên Clip chuẩn v2 (Tool B -> catalog.csv)',
    purpose: 'Quy định cấu trúc tên file duy nhất giúp Gold Source cắt clip và Gen XML nhận diện chính xác loại, cầu thủ, đội bóng và thời điểm lịch sử.',
    steps: [
      'Đặt tên video theo chuẩn: {loai}_{cau_thu}_{doi_bong}_{thoi_diem}_[ky_nang]_[STT].mp4.',
      'Viết liền không dấu, không chứa dấu gạch dưới "_" bên trong tên cầu thủ hoặc tên đội.',
      'Khi chưa rõ mốc lịch sử thì ghi Unknown; khi rõ thì ghi năm (2010), khoảng năm (2008-2012) hoặc giải đấu (Euro2008).'
    ],
    rules: [
      'Source v2 lấy metadata trực tiếp từ tên file và ô nhập của Tool B, không có bước AI xem video kiểm chứng.',
      'Thời điểm lịch sử hoàn toàn khác timecode cắt clip; clip con cắt ra luôn kế thừa thời điểm từ video nguồn.'
    ]
  },
  'rules-cls-source': {
    tab: 'rules',
    title: 'Bảng 1: Phân loại Source (Track V1/V2)',
    purpose: 'Danh mục các mã loại hình ảnh/video gốc được dùng làm Source chính (V1) và Source phụ (V2).',
    steps: [
      'Tra cứu mã phù hợp cho từng kiểu cảnh: highlight bàn thắng (rai_1_1), kiến tạo (rai_1_2), highlight chung (rai_1_3), bối cảnh (rai_2), phỏng vấn, khán đài, số liệu...',
      'Chỉnh sửa danh sách này ở tab Gợi ý Source - Animation (bên này tự đồng bộ theo).'
    ],
    rules: [
      'rai_1 chỉ là tên nhóm Highlight, không dùng trực tiếp cho một ý; phải chọn rai_1_1, rai_1_2 hoặc rai_1_3.',
      'Đổi tên hiển thị là an toàn, nhưng đổi mã code sẽ làm catalog.csv và CSV cũ không tự khớp được.'
    ]
  },
  'rules-cls-element': {
    tab: 'rules',
    title: 'Bảng 2: Lớp phủ Design (element — Track V3/V4)',
    purpose: 'Danh sách các mã overlay/khung TV/phim 8mm/bảng thông số đặt đè lên Source ở V3 hoặc phủ toàn video ở V4.',
    steps: [
      'Xem mã element và mô tả khi nào dùng cho từng loại lời thoại.',
      'Khi cần vừa khung vừa texture có thể ghép nhiều mã bằng dấu "+" (ví dụ: tv_retro + paper_texture).'
    ],
    rules: [
      'Mỗi mã element ánh xạ tới file thực tế qua templates/element_map.json và thư mục Elements.',
      'Các element có cờ subject_isolation hỗ trợ tách người khỏi nền (SI) đặt vào track V_Subject.'
    ]
  },
  'rules-cls-anim': {
    tab: 'rules',
    title: 'Bảng 3: Danh sách Animation (Chuyển động Keyframe)',
    purpose: 'Quy định các kiểu chuyển động Ken Burns và hiệu ứng xuất hiện gắn cho từng clip khi xuất XML.',
    steps: [
      'Dùng zoom_in, zoom_out, static, auto hoặc các preset bổ sung như flash_zoom_cut, typewriter_reveal.',
      'Đối chiếu mô tả để dạy AI chọn nhịp chuyển động phù hợp với tốc độ lời thoại.'
    ],
    rules: [
      'Chỉ bật hoặc tắt toàn bộ Animation trên XML ở bước Gen XML (mục 10).',
      'Không tự ý xóa các mã đang dùng trong CSV phân loại hoặc file ví dụ.'
    ]
  },
  'rules-cls-bgm': {
    tab: 'rules',
    title: 'Bảng 4: Danh sách Sound nền (bgm — Track A2)',
    purpose: 'Danh sách mã nhạc nền theo cảm xúc đoạn thoại để chạy xuyên suốt trên track A2.',
    steps: [
      'Xem mô tả sắc thái của từng mã bgm (mặc định, dồn dập, trầm, hào hùng, kể chuyện...).',
      'Khi không muốn phát nhạc ở đoạn nào thì chọn mã none.'
    ],
    rules: [
      'File âm thanh ánh xạ trong templates/sound_map.json dưới thư mục Sounds/Background/.',
      'Gen XML chỉ nối liền các dòng cùng mã bgm khi frame nối tiếp khớp nhau và giữ nguyên khoảng none.'
    ]
  },
  'rules-cls-sfx': {
    tab: 'rules',
    title: 'Bảng 5: Danh sách Sound Effect (sfx — Track A3)',
    purpose: 'Danh sách các hiệu ứng âm thanh điểm nhấn gắn tại frame mở đầu của từng câu trên track A3.',
    steps: [
      'Xem mã sfx phù hợp cho chuyển cảnh, số liệu, chụp ảnh báo chí, tiếng còi, cổ động viên...',
      'Để none nếu câu đó không cần tiếng động nhấn.'
    ],
    rules: [
      'File hiệu ứng nằm trong Sounds/SFX/ theo templates/sound_map.json; file thiếu sẽ được báo ở modal xác minh trước Gen XML.',
      'Độ dài mỗi SFX trên timeline được giới hạn tối đa 3 giây với gain 0.6.'
    ]
  },
  'rules-skills': {
    tab: 'rules',
    title: 'Danh sách Kỹ năng (ky_nang)',
    purpose: 'Quản lý danh sách nhãn kỹ năng/hành động dùng trong dropdown của Tool B (Gold Source).',
    steps: [
      'Xem các nhãn mặc định (Mixed, Skill, Bàn thắng, Kiến tạo, Đá Phạt, Đá Pen).',
      'Nhập tên nhãn mới và bấm "+ Thêm" để đồng bộ ngay sang tab Gold Source.'
    ],
    rules: [
      'Danh sách kỹ năng tùy chỉnh được lưu trong localStorage trên máy.',
      'Tên kỹ năng trong tên file thực tế nên ngắn gọn, tránh ký tự đặc biệt hoặc dấu gạch dưới.'
    ]
  },
  'rules-folders': {
    tab: 'rules',
    title: 'Cấu trúc thư mục chuẩn (D:\\Edit SofaZone)',
    purpose: 'Chuẩn hóa vị trí lưu tài nguyên cố định, kho clip đã cắt và thư mục từng dự án để tránh gãy link khi dựng phim.',
    steps: [
      '01_Tai_Nguyen_Co_Dinh chứa Elements, Sounds, Fonts và bản sao quy tắc AI.',
      '02_Kho_Source chứa Video gốc chưa cắt và 02_Clip_Da_Cat cùng sổ cái catalog.csv.',
      'Khi làm video mới, nhân bản _00_PROJECT_MAU_COPY_RA trong 03_Projects.'
    ],
    rules: [
      'Không đổi tên hoặc di chuyển thư mục clip sau khi đã ghi vào catalog.csv hoặc đã xuất XML.',
      'Khi chuyển sang máy tính khác, cần cập nhật lại đường dẫn ở tab Gold Source và Gen XML.'
    ]
  },
  'rules-workflow': {
    tab: 'rules',
    title: 'Quy trình làm việc chuẩn (4 bước tóm tắt)',
    purpose: 'Tóm tắt lộ trình đi từ video nguồn và kịch bản CSV tới timeline hoàn chỉnh trong Premiere Pro.',
    steps: [
      'Bước 1: Dùng Gợi ý Source - Animation phân tích 1_CSV_Timeline.csv ra 2_CSV_PhanLoaiSource.csv.',
      'Bước 2: Dùng Silver Source đối chiếu yêu cầu SR_xxx và thu thập tư liệu thô.',
      'Bước 3: Dùng Gold Source cắt clip và lập catalog.csv chuẩn v2.',
      'Bước 4: Dùng Gen XML ghép tất cả đầu vào và import XML vào Premiere.'
    ],
    rules: [
      'Nếu quay lại sau thời gian dài, nên chạy thử 10 dòng đầu từ đầu đến cuối để kiểm tra đường dẫn và chất lượng XML.',
      'Luôn giữ 1_CSV_Timeline.csv và 2_CSV_PhanLoaiSource.csv khớp số đoạn/câu/ý.'
    ]
  },
  'sg-classifications': {
    tab: 'source-suggester',
    title: '5 Bảng Phân loại động (Source · Lớp phủ · Animation · BGM · SFX)',
    purpose: 'Quản lý trực tiếp từ điển 5 bảng phân loại mà AI dùng để chọn kết quả, đồng bộ sang Tab Quy tắc và Dropdown của bảng Timeline.',
    steps: [
      'Dùng thanh Filter Pills để lọc xem cả 5 bảng hoặc từng bảng riêng lẻ; bấm "Đổi bố cục" để xếp dọc hoặc xếp ngang.',
      'Bấm "Chỉnh sửa" trên từng bảng để sửa tên, mô tả, thêm/xóa dòng hoặc tải ảnh/video/âm thanh minh họa, sau đó bấm "Lưu".',
      'Bấm vào ô Mã (code) bất kỳ khi đang khóa để copy hoặc chèn nhanh xuống ô Quy tắc chọn Phân loại (.txt).'
    ],
    rules: [
      'Các bảng mặc định ở trạng thái khóa an toàn để tránh sửa nhầm.',
      'Đổi mã code đang dùng có thể làm lệch mapping trong element_map.json, sound_map.json hoặc catalog.csv.'
    ]
  },
  'sg-style-rules': {
    tab: 'source-suggester',
    title: 'File Quy tắc chọn Phân loại (.txt)',
    purpose: 'Ghi các nguyên tắc phong cách dựng phim bất di bất dịch để AI luôn tuân thủ khi phân tích từng đoạn lời thoại.',
    steps: [
      'Mở khóa bằng nút "Chỉnh sửa", viết quy tắc rõ ràng theo ngữ cảnh và mã trong 5 bảng.',
      'Bấm "Lưu & Khóa lại" để ghi xuống templates/source_style_rules.txt và đồng bộ bản sao.',
      'Dùng "Đọc lại" nếu bạn vừa chỉnh file .txt bằng trình soạn thảo bên ngoài.'
    ],
    rules: [
      'Mặc định luôn khóa an toàn; quy tắc trong ô được gửi kèm mỗi lượt chạy AI.',
      'Không viết các mã ngoài 5 bảng phân loại để tránh AI trả về mã không hợp lệ.'
    ]
  },
  'sg-examples': {
    tab: 'source-suggester',
    title: 'Kho bài mẫu phân loại đã dạy AI (.json)',
    purpose: 'Lưu các câu mẫu chuẩn đã được bạn rà soát để AI tìm câu tương tự (Gemini Embedding hoặc đối chiếu từ khóa) và bắt chước tư duy chọn Source.',
    steps: [
      'Sau khi chạy AI và sửa tay xong các dòng đạt chuẩn trên bảng bên phải, bấm "Lưu vào Kho ví dụ (Dạy AI)".',
      'Kiểm tra danh sách mẫu đã lưu tại khung này; có thể xóa từng mẫu sai hoặc xóa hết khi đổi phong cách hoàn toàn.'
    ],
    rules: [
      'Hệ thống tự loại trừ dòng đang chờ, dòng lỗi và dòng làm thủ công (manual) khi lưu vào kho.',
      'Không bấm Lưu kho khi bảng chưa rà soát xong kẻo dạy AI theo kết quả chưa chuẩn.'
    ]
  },
  'sg-ai-run': {
    tab: 'source-suggester',
    title: 'Khu vực 2: Nạp CSV Timeline & Điều khiển phiên phân tích AI',
    purpose: 'Chọn file 1_CSV_Timeline.csv, nhập bối cảnh gợi ý và điều khiển tiến trình phân tích AI (Phân tích / Pause / Continue / Làm mới).',
    steps: [
      'Bấm "Chọn CSV" để nạp 1_CSV_Timeline.csv (chỉ hiển thị tên file, chưa gọi AI).',
      'Nhập gợi ý bối cảnh chung nếu đoạn mở đầu chưa nêu rõ năm/cầu thủ/đội.',
      'Bấm "Phân tích" để chạy theo từng nhóm tối đa 8 dòng; dùng "Pause" để tạm dừng an toàn sau nhóm hiện tại, "Continue" để chạy tiếp, hoặc "Làm mới" để hủy phiên và chọn bài khác.'
    ],
    rules: [
      'Phiên phân tích tự lưu vào localStorage.sg_analysis; mở lại app sẽ khôi phục ở trạng thái tạm dừng và không tự gọi API.',
      'Nếu tất cả key bật đều lỗi, phiên tự tạm dừng và giữ nguyên các dòng đã xong; sửa Cài đặt rồi bấm Continue.'
    ]
  },
  'sg-result-table': {
    tab: 'source-suggester',
    title: 'Bảng kết quả phân tích 12 cột & Xuất CSV',
    purpose: 'Hiển thị chi tiết kết quả AI cho từng dòng lời thoại, cho phép sửa tay bối cảnh/mã phân loại, nạp CSV cũ, dạy AI và xuất bản nháp hoặc bản hoàn chỉnh.',
    steps: [
      'Sửa trực tiếp Source chính/phụ, Lớp phủ, Tách nền SI, Animation, BGM, SFX hoặc Ghi chú ngay trên từng dòng.',
      'Bấm vào ô "Thời điểm · Cầu thủ · Đội" để sửa bối cảnh; có thể áp dụng cho cả câu/đoạn hoặc bật "Giữ khi chạy AI".',
      'Dùng nút "Nạp 2_CSV_PhanLoaiSource" để mở file phân loại hoặc bản nháp cũ chỉnh tiếp (không tự gọi AI).',
      'Bấm "Xuất" để lưu: nếu chưa xong hết sẽ tự xuất bản nháp (_Nhap.csv), khi xong toàn bộ mới xuất bản hoàn chỉnh và tự gắn vào Gen XML.'
    ],
    rules: [
      'Dòng tô vàng là dòng cần làm thủ công (manual), bị lỗi hoặc có độ tin cậy dưới 70% — cần kiểm tra kỹ lý do.',
      'Tắt cờ "Xen rai_2 trong đoạn" ở đầu đoạn sẽ gỡ rai_2 khỏi đoạn đó; bản nháp CSV giữ đủ dòng nhưng không tự gắn sang Gen XML.'
    ]
  },
  'sg-log': {
    tab: 'source-suggester',
    title: 'Nhật ký Gợi ý Source',
    purpose: 'Ghi lại diễn biến gọi AI theo từng nhóm, thông báo chuyển key/model (Gemini Key 1 -> Key 2 -> OpenAI Key 3) và lý do lỗi nếu bị tạm dừng.',
    steps: [
      'Theo dõi dòng mới nhất khi AI đang chạy hoặc ngay sau khi chuyển sang Đã tạm dừng.',
      'Kéo thanh ngang ở mép dưới để tăng hoặc giảm chiều cao khung Nhật ký.'
    ],
    rules: [
      'Thông báo ghi rõ đang dùng key/model nào và lý do bỏ qua key (chưa bật Sử dụng hoặc chưa bấm Lưu key).',
      'Nhật ký không hiển thị giá trị API key thật.'
    ]
  },
  'sv-topbar': {
    tab: 'silver-source',
    title: 'Thanh chọn CSV & Chế độ xem Silver Source',
    purpose: 'Nạp đồng thời 3_YeuCauSource.csv và 3_DoiChieuDoBaoPhu.csv từ thư mục dự án và chuyển đổi giữa hai chế độ xem.',
    steps: [
      'Bấm "Chọn thư mục CSV" trỏ tới 2_CSV_PhanTich để tự nhận cả 2 file (hoặc chọn lẻ từng ô bên dưới).',
      'Bấm "Tải lại" bất cứ khi nào bạn cập nhật 2 file CSV ở bên ngoài.',
      'Chuyển qua lại giữa tab "Yêu cầu Source" và "Đối chiếu độ bao phủ" để tra cứu.'
    ],
    rules: [
      'Tab Silver Source chỉ đọc để trình bày trực quan, tuyệt đối không sửa hoặc ghi đè 2 file CSV gốc.',
      'Đường dẫn đã chọn được nhớ tự động trong localStorage cho lần mở app kế tiếp.'
    ]
  },
  'sv-req-list': {
    tab: 'silver-source',
    title: 'Danh sách Yêu cầu Source (SR_xxx)',
    purpose: 'Lọc và duyệt nhanh toàn bộ mã yêu cầu tìm tư liệu gốc SR_xxx theo mức ưu tiên, loại Source hoặc trạng thái tìm.',
    steps: [
      'Gõ từ khóa hoặc chọn bộ lọc Ưu tiên / Loại / Tiến độ ở thanh trên cùng.',
      'Bấm vào một dòng SR_xxx để mở hồ sơ chi tiết ở khung bên phải.',
      'Tích vào ô "Xong" khi bạn đã tải đủ tư liệu gốc cho mã SR đó.'
    ],
    rules: [
      'Trạng thái đánh dấu đã tìm xong được lưu riêng theo từng đường dẫn file trong localStorage.',
      'Có thể kéo thanh chia dọc ở giữa để nới rộng bảng danh sách hoặc khung chi tiết.'
    ]
  },
  'sv-req-detail': {
    tab: 'silver-source',
    title: 'Hồ sơ chi tiết Yêu cầu Source',
    purpose: 'Hiển thị đầy đủ nhân vật, đội bóng, thời điểm, trận đấu, điều kiện bắt buộc/thay thế/tránh, chip từ khóa copy 1 click và các mốc lời thoại của SR đang chọn.',
    steps: [
      'Đọc kỹ 3 khối Điều kiện bắt buộc, Phương án thay thế và Điều không chấp nhận trước khi tìm video.',
      'Bấm vào từng chip từ khóa để copy nhanh sang YouTube/Google tìm tư liệu.',
      'Đối chiếu các mốc thời gian và lời thoại liên quan ở phần cuối hồ sơ.'
    ],
    rules: [
      'Chú ý mục Thông tin cần làm rõ (nếu có) để tránh tải nhầm trận hoặc nhầm giai đoạn lịch sử.',
      'Bấm nút "Đã tìm xong" ở đầu hồ sơ cũng đồng bộ trực tiếp với bảng danh sách bên trái.'
    ]
  },
  'sv-cov-panel': {
    tab: 'silver-source',
    title: 'Bảng Đối chiếu độ bao phủ (3_DoiChieuDoBaoPhu)',
    purpose: 'Kiểm tra từng câu thoại trong kịch bản đã được phủ bởi mã SR_xxx nào hay còn bỏ trống/cần làm thủ công.',
    steps: [
      'Lọc theo Trạng thái Bước 3, Bước 2, Loại Source, Đoạn hoặc tìm theo lời thoại.',
      'Bấm vào chip SR_xxx trên dòng để nhảy ngay sang hồ sơ yêu cầu tương ứng ở chế độ Yêu cầu Source.',
      'Bấm vào bất kỳ dòng nào để đọc đầy đủ lời thoại, ghi chú và lý do bước 2 ở khung phía dưới.'
    ],
    rules: [
      'Chip lọc theo SR xuất hiện ở thanh bộ lọc giúp xem nhanh toàn bộ các câu dùng chung một yêu cầu SR_xxx.',
      'Kéo thanh ngang dưới bảng để điều chỉnh chiều cao bảng đối chiếu và khung đọc chi tiết.'
    ]
  },
  'sp-video-input': {
    tab: 'clip-splitter',
    title: 'Video nguồn (Gold Source — Tool B)',
    purpose: 'Chọn video dài đầu vào để phần mềm đọc tự động metadata từ tên file và phân tích thông số bằng FFprobe.',
    steps: [
      'Bấm biểu tượng thư mục để chọn file video nguồn.',
      'Kiểm tra thông số thời lượng, độ phân giải và FPS hiện ra ngay bên dưới.'
    ],
    rules: [
      'Đặt tên video nguồn theo chuẩn v2 giúp tự điền chính xác loại, cầu thủ, đội, thời điểm và kỹ năng.',
      'Không xóa hoặc di chuyển video gốc trước khi cắt xong và kiểm tra clip con.'
    ]
  },
  'sp-classify': {
    tab: 'clip-splitter',
    title: 'Thông tin Phân loại clip',
    purpose: 'Xác nhận hoặc bổ sung nhãn phân loại (loai, cầu thủ, đội bóng, thời điểm lịch sử, kỹ năng) cho toàn bộ clip con sắp cắt.',
    steps: [
      'Kiểm tra các trường đã tự điền từ tên file và chỉnh lại nếu bị thiếu.',
      'Chọn đúng mã loại (rai_1_1, rai_1_2, rai_1_3, rai_2...), nhập cầu thủ và đội bóng viết liền không dấu, không gạch dưới.',
      'Nhập chính xác thời điểm lịch sử (vd: Euro2008, 2010, 2008-2012) hoặc chọn kỹ năng từ dropdown.'
    ],
    rules: [
      'Không dùng dấu "_" trong tên cầu thủ hoặc đội bóng để tránh phá vỡ cấu trúc tên file catalog.',
      'Chưa rõ thời điểm thì để Unknown hoặc bỏ trống; Gen XML sẽ không ghép clip Unknown vào câu cần mốc năm cụ thể.'
    ]
  },
  'sp-output-dir': {
    tab: 'clip-splitter',
    title: 'Thư mục lưu clip (Source Root)',
    purpose: 'Chọn thư mục kho clip đã cắt (thường là 02_Clip_Da_Cat) nơi lưu các clip con và file sổ cái catalog.csv.',
    steps: [
      'Kiểm tra đường dẫn thư mục đích trước khi cắt.',
      'Giữ thống nhất thư mục này với ô "Thư mục Source Element" bên tab Gen XML.'
    ],
    rules: [
      'Clip con được xếp vào thư mục con theo mã loại và tự cộng dồn vào catalog.csv trong thư mục lưu.',
      'Không đổi tên hoặc di chuyển thủ công file clip sau khi đã ghi vào catalog.csv.'
    ]
  },
  'sp-threshold': {
    tab: 'clip-splitter',
    title: 'Ngưỡng Scene Detect & Thực thi cắt',
    purpose: 'Điều chỉnh độ nhạy phát hiện chuyển cảnh của FFmpeg trước khi phân tích thử hoặc cắt thật.',
    steps: [
      'Kéo thanh trượt: giá trị nhỏ (0.05-0.10) nhạy hơn và cắt ra nhiều clip nhỏ; giá trị lớn hơn sẽ gộp dài hơn.',
      'Nên bấm "Phân tích trước" để xem số cảnh ước tính trước khi bấm "Cắt Clip".'
    ],
    rules: [
      'Mặc định 0.10 phù hợp với đa số video highlight bóng đá.',
      'Luôn thử trên một video ngắn trước khi áp dụng cùng ngưỡng cho hàng loạt video dài.'
    ]
  },
  'sp-catalog': {
    tab: 'clip-splitter',
    title: 'Catalog clips (Sổ cái kho Source)',
    purpose: 'Xem và tìm kiếm danh sách clip đã cắt ghi trong catalog.csv ngay trên giao diện sau khi cắt xong.',
    steps: [
      'Gõ tên file, loại, cầu thủ hoặc thời điểm vào ô tìm kiếm để lọc nhanh.',
      'Kiểm tra cột Thời điểm và Thời lượng để chắc chắn clip kế thừa đúng metadata.'
    ],
    rules: [
      'Catalog mới tuân thủ schema_version=2 (14+ cột); catalog v1 cũ khi ghi mới sẽ tự sao lưu một lần sang .v1.bak.',
      'Dùng chính file catalog.csv này làm đầu vào số 3 ở tab Gen XML.'
    ]
  },
  'sp-log': {
    tab: 'clip-splitter',
    title: 'Log cắt clip (Tool B)',
    purpose: 'Hiển thị tiến trình FFmpeg scene detect, số đoạn cắt được và thông báo lỗi nếu video đầu vào gặp sự cố.',
    steps: [
      'Bấm vào thanh tiêu đề để mở rộng hoặc thu gọn khung Log.',
      'Kéo thanh ngang bên dưới để chỉnh chiều cao khung Log khi cần đọc chi tiết.'
    ],
    rules: [
      'Nếu quá trình cắt báo lỗi đường dẫn hoặc FFmpeg, kiểm tra lại dấu tiếng Việt và quyền ghi ở thư mục lưu clip.'
    ]
  },
  'pg-inputs-csv': {
    tab: 'premiere-gen',
    title: 'Nhóm CSV đầu vào (1_CSV_Timeline, 2_CSV_PhanLoaiSource, Catalog)',
    purpose: 'Nạp bộ ba file CSV cốt lõi kết nối kịch bản, phân loại AI và kho clip thực tế cho quá trình tạo XML.',
    steps: [
      'Kiểm tra ô 1 (1_CSV_Timeline.csv) và ô 2 (2_CSV_PhanLoaiSource.csv hoàn chỉnh).',
      'Kiểm tra ô 3 trỏ đúng tới catalog.csv vừa tạo từ tab Gold Source.',
      'Hoàn thiện thêm ô 4 (File Voice), ô 5 (SRT tùy chọn) và ô 7 (Thư mục lưu XML).'
    ],
    rules: [
      'Hai file CSV Timeline và Phân loại phải khớp đoạn/câu/ý với nhau.',
      'Bản nháp 2_CSV_PhanLoaiSource_Nhap.csv không tự gắn vào ô 2; cần hoàn tất phân tích hoặc xuất bản hoàn chỉnh trước khi Gen XML.'
    ]
  },
  'pg-inputs-media': {
    tab: 'premiere-gen',
    title: 'Thư mục Source Element & Thư mục lưu XML',
    purpose: 'Chỉ định thư mục gốc chứa kho clip đã cắt (Source Root) và nơi xuất file FCP XML thành phẩm.',
    steps: [
      'Đảm bảo ô 6 trỏ đúng thư mục gốc khớp với đường dẫn trong catalog.csv (vd: 02_Clip_Da_Cat).',
      'Chọn thư mục 3_XML_Tu_Tool của project hiện tại ở ô 7 và đặt tên file XML ngắn gọn không dấu.'
    ],
    rules: [
      'File XML dùng đường dẫn URL-encoded trỏ tới file gốc (không đóng gói kèm media); giữ nguyên vị trí thư mục sau khi xuất.',
      'Sequence sinh ra mặc định chạy ở 30 FPS, độ phân giải 1920x1080.'
    ]
  },
  'pg-inputs-design': {
    tab: 'premiere-gen',
    title: 'Lớp phủ Element (V3) & Texture toàn video (V4)',
    purpose: 'Cấu hình thư mục chứa file overlay Element và tùy chọn lớp texture/grain phủ xuyên suốt toàn bộ video.',
    steps: [
      'Chọn thư mục Elements cố định ở ô 8 (dùng chung để xác minh tài nguyên trước khi xuất).',
      'Chọn Texture V4 ở ô 9 nếu muốn phủ giấy cũ / film grain trên toàn timeline (hoặc để trống).'
    ],
    rules: [
      'Nếu file Element thiếu trên ổ đĩa, modal xác minh trước Gen XML sẽ cảnh báo nhưng vẫn cho phép tiếp tục bằng cách bỏ qua file thiếu.',
      'Các câu có cột si=yes và element hỗ trợ sẽ tự tách nền ảnh tạo track V_Subject nằm giữa V1 và V3.'
    ]
  },
  'pg-inputs-anim': {
    tab: 'premiere-gen',
    title: 'Cấu hình Animation trên Timeline XML',
    purpose: 'Bật hoặc tắt tự động gắn keyframe Ken Burns (V1/V2), Opacity fade (V3) và Transition giữa các clip.',
    steps: [
      'Giữ tích "Bật Animation" để tự động tạo zoom 100%<->108%, fade in/out 10 frames và Cross Dissolve / Dip to Black.',
      'Bỏ tích nếu bạn muốn xuất timeline thô không có keyframe chuyển động.'
    ],
    rules: [
      'Kiểu chuyển động từng câu tuân theo cột anim trong 2_CSV_PhanLoaiSource.csv.',
      'Nếu đặt anim=static cho câu nào thì câu đó đứng yên kể cả khi đang bật Animation.'
    ]
  },
  'pg-inputs-sound': {
    tab: 'premiere-gen',
    title: 'Thư mục Sounds (Track A2 BGM & Track A3 SFX)',
    purpose: 'Chỉ định thư mục gốc chứa thư mục con Background/ và SFX/ dùng chung cho nghe thử, xác minh và xuất âm thanh XML.',
    steps: [
      'Chọn thư mục Sounds (cha của Background/ và SFX/) ở ô 11.',
      'Bấm "Gen XML cho Premiere" và kiểm tra danh sách tài nguyên ở modal xác minh trước khi ghi file.'
    ],
    rules: [
      'BGM trên A2 tự động nối liền các câu liên tiếp cùng mã và liền frame, giữ nguyên khoảng none.',
      'Nếu thiếu file âm thanh hoặc SFX, hệ thống cảnh báo ở modal xác minh nhưng không tự sinh file giả.'
    ]
  },
  'pg-status': {
    tab: 'premiere-gen',
    title: 'Trạng thái Input & Kết quả Xuất XML',
    purpose: 'Kiểm tra nhanh điều kiện đủ của từng tệp/thư mục đầu vào trước khi bấm nút Gen XML.',
    steps: [
      'Đảm bảo các mục bắt buộc (Timeline, Phân loại, Catalog, Voice, Source Root, Output) đều đã có dấu tích xanh.',
      'Sau khi xuất thành công, dùng nút Mở file XML hoặc Mở thư mục để import vào Premiere Pro.'
    ],
    rules: [
      'Các mục ghi "(tùy chọn)" như SRT, Element Dir, Texture có thể bỏ trống mà vẫn xuất XML bình thường.',
      'Đọc kỹ số lượng clip, element, BGM/SFX và danh sách missing trả về ngay sau khi xuất.'
    ]
  },
  'pg-missing': {
    tab: 'premiere-gen',
    title: 'Danh sách cảnh Thiếu Source',
    purpose: 'Liệt kê mọi dòng không tìm được clip thỏa mãn điều kiện lịch sử hoặc được đánh dấu làm thủ công.',
    steps: [
      'Xem lý do thiếu (thiếu năm/cầu thủ/giải đấu hay cần làm thủ công) trên từng mục.',
      'Bổ sung clip tương ứng vào Gold Source rồi gen lại XML, hoặc mở Premiere Pro xử lý theo marker vàng.'
    ],
    rules: [
      'Matcher tuyệt đối không lấy clip sai năm/cầu thủ để lấp chỗ trống.',
      'Trên Premiere, đoạn thiếu clip có marker THIEU SOURCE DUNG THOI DIEM và đoạn để trống Source có marker CAN LAM THU CONG.'
    ]
  },
  'pg-log': {
    tab: 'premiere-gen',
    title: 'Log Gen XML (Tool A)',
    purpose: 'Ghi nhận chi tiết quá trình đọc CSV, xác minh tài nguyên, tách nền Subject Isolation và sinh file FCP XML.',
    steps: [
      'Bấm tiêu đề để mở rộng khung Log khi cần kiểm tra cảnh báo skipped_assets hoặc lỗi đọc file.',
      'Kéo thanh ngang phía dưới để thay đổi chiều cao khung Log.'
    ],
    rules: [
      'Các tài nguyên bị bỏ qua do thiếu file trên ổ đĩa sẽ được liệt kê rõ trong log sau khi xác nhận tiếp tục Gen XML.'
    ]
  },
  'settings-api': {
    tab: 'settings',
    title: 'API AI — Gemini Key 1/2, OpenAI Key 3 & Thống kê Token',
    purpose: 'Thiết lập các API key, lựa chọn bật/tắt Sử dụng, thứ tự model và theo dõi lượng token đã dùng trong app.',
    steps: [
      'Nhập từng API key rồi bấm nút "Lưu" ngay cạnh ô đó (chờ hiện Đã lưu); bấm "Chỉnh sửa" nếu muốn thay.',
      'Tích ô "Sử dụng" cho các key muốn kích hoạt (lưu ngay, áp dụng từ lượt gọi kế tiếp).',
      'Chỉnh tối đa 8 model Gemini hoặc model OpenAI (mặc định gpt-6.1-sol) rồi bấm "Lưu cài đặt" ở cuối trang.',
      'Chọn Key 1 / Key 2 / OpenAI Key 3 ở bảng Thống kê Token để xem usage riêng của từng key.'
    ],
    rules: [
      'Thứ tự dự phòng: hết model Gemini Key 1 -> hết model Key 2 -> OpenAI Key 3; bỏ qua key tắt, trống hoặc chưa bấm Lưu.',
      'Ô Sử dụng bật mà chưa lưu key sẽ hiện cảnh báo màu vàng; bộ đếm token chỉ ghi nhận phản hồi trong app, không phải quota còn lại.'
    ]
  },
  'settings-ae': {
    tab: 'settings',
    title: 'Cấu hình đường dẫn After Effects',
    purpose: 'Khai báo vị trí file thực thi AfterFX.exe để tab Tạo mới có thể tự mở script .jsx tạo file .aep.',
    steps: [
      'Bấm biểu tượng thư mục để trỏ tới file AfterFX.exe trên máy (mặc định Adobe After Effects 2021).',
      'Bấm "Lưu cài đặt" ở cuối trang để ghi nhận thay đổi.'
    ],
    rules: [
      'Chỉ cần thiết cho luồng Tạo mới (.aep); không ảnh hưởng tới luồng Gen XML cho Premiere.'
    ]
  },
  'settings-output': {
    tab: 'settings',
    title: 'Thư mục Output mặc định (After Effects)',
    purpose: 'Chọn thư mục gốc mặc định nơi lưu các script .jsx và file dự án .aep xuất từ tab Tạo mới.',
    steps: [
      'Chọn thư mục xuất file mong muốn bằng nút duyệt thư mục.',
      'Bấm "Lưu cài đặt" ở cuối trang để áp dụng.'
    ],
    rules: [
      'Đảm bảo ổ đĩa có đủ quyền ghi và không chứa ký tự lạ gây lỗi ExtendScript.'
    ]
  },
  'settings-comp': {
    tab: 'settings',
    title: 'Thông số Composition mặc định (After Effects)',
    purpose: 'Đặt kích thước khung hình (Width, Height) và tốc độ khung hình (FPS) mặc định cho comp AE mới.',
    steps: [
      'Điều chỉnh Width, Height và FPS (chuẩn kênh hiện tại: 1920 x 1080, 30 FPS).',
      'Bấm "Lưu cài đặt" ở cuối trang để lưu cấu hình.'
    ],
    rules: [
      'Nên giữ đồng bộ 1920x1080 và 30 FPS với cấu hình sequence bên Gen XML để khớp tài nguyên dùng chung.'
    ]
  }
};

function workflowReadNodes(parent) {
  return Array.from(parent.childNodes).flatMap(node => {
    if (node.nodeType === 3) return [node.textContent];
    if (node.nodeType !== 1) return [];
    const tag = node.tagName.toLowerCase();
    if (['script', 'style', 'iframe', 'object', 'embed', 'svg', 'math', 'input', 'button', 'select', 'textarea'].includes(tag)) return [];
    const children = workflowReadNodes(node);
    if (!WORKFLOW_FORMAT_TAGS.has(tag) && tag !== 'font') return children;
    const style = {};
    const color = node.style.color || (tag === 'font' ? node.getAttribute('color') : '');
    if (/^(#[a-f\d]{3,8}|rgb\(\d{1,3}, ?\d{1,3}, ?\d{1,3}\))$/i.test(color || '')) style.color = color;
    const font = (node.style.fontFamily || (tag === 'font' ? node.getAttribute('face') : '') || '').replace(/["']/g, '');
    if (WORKFLOW_FONTS.includes(font)) style.fontFamily = font;
    if (/^(1[0-9]|[2-6][0-9]|7[0-2])px$/.test(node.style.fontSize)) style.fontSize = node.style.fontSize;
    if (['left', 'center', 'right', 'justify'].includes(node.style.textAlign)) style.textAlign = node.style.textAlign;
    return [{ tag: tag === 'font' ? 'span' : tag, style, children }];
  });
}

function workflowMountNodes(parent, nodes) {
  parent.replaceChildren();
  function append(target, items) {
    for (const node of items) {
      if (typeof node === 'string') { target.append(document.createTextNode(node)); continue; }
      const element = document.createElement(node.tag);
      Object.assign(element.style, node.style);
      append(element, node.children); target.append(element);
    }
  }
  append(parent, nodes);
}

class WorkflowHistory {
  constructor() { this.entries = []; this.index = -1; }
  push(html) {
    if (this.entries[this.index] === html) return;
    this.entries.splice(this.index + 1); this.entries.push(html);
    if (this.entries.length > 150) this.entries.shift();
    this.index = this.entries.length - 1;
  }
  move(delta) {
    const next = this.index + delta;
    if (next < 0 || next >= this.entries.length) return null;
    this.index = next; return this.entries[next];
  }
}

function initWorkflowHelp() {
  const tabs = { create: 'Tạo mới', rules: 'Quy tắc', 'source-suggester': 'Gợi ý Source - Animation', 'silver-source': 'Silver Source', 'clip-splitter': 'Gold Source', 'premiere-gen': 'Gen XML', settings: 'Cài đặt' };
  const docLabels = { overview: 'Tổng quan hệ thống', ...tabs };

  const dialog = document.createElement('dialog');
  dialog.className = 'workflow-dialog'; dialog.setAttribute('aria-labelledby', 'workflow-title');
  dialog.innerHTML = `
    <div class="workflow-header"><h2 id="workflow-title"></h2><button class="btn-secondary" data-action="close">Đóng (Esc)</button></div>
    <div class="workflow-actions" aria-label="Thao tác tài liệu">
      <button class="btn-secondary" data-action="edit" title="Ctrl+E">Chỉnh sửa</button>
      <button class="btn-secondary" data-action="save" title="Ctrl+S / Ctrl+Enter">Lưu</button>
      <button class="btn-secondary" data-action="cancel">Hủy chỉnh sửa</button>
      <button class="btn-secondary" data-action="delete">Xóa nội dung</button>
      <button class="btn-secondary" data-action="previous">Khôi phục bản trước</button>
      <button class="btn-secondary" data-action="shortcuts" aria-expanded="false">Phím tắt</button>
    </div>
    <div class="workflow-format" role="toolbar" aria-label="Định dạng văn bản" hidden>
      <button class="btn-secondary" data-action="undo" title="Ctrl+Z">↶ Hoàn tác</button><button class="btn-secondary" data-action="redo" title="Ctrl+Y / Ctrl+Shift+Z">↷ Làm lại</button>
      <button class="btn-secondary" data-command="bold" title="Đậm (Ctrl+B)"><b>B</b></button><button class="btn-secondary" data-command="italic" title="Nghiêng (Ctrl+I)"><i>I</i></button><button class="btn-secondary" data-command="underline" title="Gạch chân (Ctrl+U)"><u>U</u></button>
      <label>Font <select aria-label="Font chữ" data-format="font">${WORKFLOW_FONTS.map(font => `<option>${font}</option>`).join('')}</select></label>
      <label>Cỡ <select aria-label="Cỡ chữ" data-format="size">${[12, 14, 16, 18, 20, 24, 28, 32, 40, 48].map(size => `<option ${size === 16 ? 'selected' : ''}>${size}</option>`).join('')}</select></label>
      <label>Màu <input type="color" value="#e4e4ef" aria-label="Màu chữ" data-format="color"></label>
      <select aria-label="Kiểu đoạn văn" data-format="block"><option value="p">Đoạn văn</option><option value="h1">Tiêu đề 1</option><option value="h2">Tiêu đề 2</option><option value="h3">Tiêu đề 3</option></select>
      <button class="btn-secondary" data-command="insertUnorderedList">• Danh sách</button><button class="btn-secondary" data-command="insertOrderedList">1. Danh sách</button>
      <button class="btn-secondary" data-command="justifyLeft">Căn trái</button><button class="btn-secondary" data-command="justifyCenter">Căn giữa</button><button class="btn-secondary" data-command="justifyRight">Căn phải</button><button class="btn-secondary" data-command="removeFormat">Bỏ định dạng</button>
    </div>
    <div class="workflow-shortcuts" hidden><strong>Phím tắt trong tài liệu</strong>
      <p>Ctrl+E: chỉnh sửa · Ctrl+S / Ctrl+Enter: lưu · Ctrl+Z: hoàn tác · Ctrl+Y / Ctrl+Shift+Z: làm lại · Ctrl+B/I/U: đậm/nghiêng/gạch chân.</p>
      <p>Ctrl+A: chọn tất cả trong vùng nhập · Ctrl+C/X/V: sao chép/cắt/dán văn bản · Ctrl+←/→: di chuyển theo từ · Ctrl+Home/End: đầu/cuối · Shift + phím di chuyển: chọn chữ · Tab/Shift+Tab: chuyển nút.</p>
      <p>Enter: xuống đoạn; Shift+Enter: xuống dòng. Khi nút Lưu có tiêu điểm, Enter hoặc Space sẽ lưu. Esc: đóng và hỏi nếu có thay đổi chưa lưu.</p>
      <p>Xóa nội dung chỉ xóa bản đang sửa, có thể Ctrl+Z; bấm Lưu để ghi xuống file. Khôi phục bản trước nạp bản trước lần lưu gần nhất và cần bấm Lưu để áp dụng.</p>
    </div>
    <div class="workflow-confirm" role="alertdialog" aria-modal="true" aria-labelledby="workflow-confirm-message" hidden><p id="workflow-confirm-message"></p><button class="btn-primary" data-confirm="yes">Đồng ý</button> <button class="btn-secondary" data-confirm="no">Hủy</button></div>
    <p class="workflow-status" role="status" aria-live="polite"></p>
    <article class="workflow-document" tabindex="0" aria-label="Nội dung quy tắc và luồng hoạt động" spellcheck="false"></article>`;
  document.body.append(dialog);

  const find = selector => dialog.querySelector(selector);
  const editor = find('.workflow-document'), toolbar = find('.workflow-format'), status = find('.workflow-status');
  const actions = Object.fromEntries(Array.from(dialog.querySelectorAll('[data-action]'), button => [button.dataset.action, button]));
  let tabId, revision, savedNodes = [], trigger, editing = false, busy = false, loaded = false;
  let history = new WorkflowHistory(), selectionRange = null, pendingConfirm = null;
  const nodes = () => workflowReadNodes(editor);
  const dirty = () => JSON.stringify(nodes()) !== JSON.stringify(savedNodes);
  function update(message) {
    if (message) status.textContent = message;
    actions.edit.hidden = editing;
    for (const name of ['cancel', 'delete', 'save']) actions[name].hidden = !editing;
    toolbar.hidden = !editing; editor.contentEditable = editing && !busy && !pendingConfirm ? 'true' : 'false';
    for (const control of dialog.querySelectorAll('.workflow-actions button, .workflow-format button, .workflow-format select, .workflow-format input')) control.disabled = busy || !loaded;
    actions.undo.disabled = busy || history.index <= 0; actions.redo.disabled = busy || history.index >= history.entries.length - 1;
    for (const control of dialog.querySelectorAll('.workflow-actions, .workflow-format, .workflow-document, .workflow-shortcuts')) control.inert = !!pendingConfirm;
  }
  function rememberSelection() {
    const selection = window.getSelection();
    if (selection.rangeCount && editor.contains(selection.anchorNode) && editor.contains(selection.focusNode)) selectionRange = selection.getRangeAt(0).cloneRange();
  }
  function restoreSelection() {
    editor.focus(); const selection = window.getSelection(); selection.removeAllRanges();
    if (selectionRange && editor.contains(selectionRange.commonAncestorContainer)) selection.addRange(selectionRange);
    else { const range = document.createRange(); range.selectNodeContents(editor); range.collapse(false); selection.addRange(range); }
  }
  function snapshot() { history.push(editor.innerHTML); update(); }
  function moveHistory(delta) {
    if (!editing || busy || pendingConfirm) return;
    const html = history.move(delta); if (html === null) return;
    editor.innerHTML = html; selectionRange = null; restoreSelection(); update(dirty() ? 'Có thay đổi chưa lưu.' : 'Đã trở về nội dung đã lưu.');
  }
  function confirmAction(message) {
    if (pendingConfirm) return Promise.resolve(false);
    const panel = find('.workflow-confirm'), oldFocus = document.activeElement;
    panel.querySelector('p').textContent = message; panel.hidden = false;
    return new Promise(resolve => {
      pendingConfirm = result => { pendingConfirm = null; panel.hidden = true; update(); oldFocus?.focus(); resolve(result); };
      update(); panel.querySelector('[data-confirm="no"]').focus();
    });
  }
  for (const button of dialog.querySelectorAll('[data-confirm]')) button.addEventListener('click', () => pendingConfirm?.(button.dataset.confirm === 'yes'));
  async function requestClose() {
    if (busy || pendingConfirm) return;
    if (dirty() && !await confirmAction('Đóng và bỏ các thay đổi chưa lưu?')) return;
    dialog.close();
  }
  function startEditing() { if (busy || !loaded) return; editing = true; update('Đang chỉnh sửa · Ctrl+S hoặc Ctrl+Enter để lưu.'); editor.focus(); }
  async function save() {
    if (!editing || busy || !loaded || pendingConfirm) return;
    const next = nodes(); busy = true; update('Đang lưu tài liệu…');
    try {
      const result = await window.api.saveWorkflowDocument({ tab: tabId, revision, nodes: next });
      if (result.error) throw new Error(result.error);
      revision = result.revision; savedNodes = next; update('Đã lưu vào file tài liệu. Có thể tiếp tục sửa hoặc đóng.');
    } catch (err) { update(err.message); }
    finally { busy = false; update(); }
  }
  actions.edit.addEventListener('click', startEditing); actions.save.addEventListener('click', save); actions.close.addEventListener('click', requestClose);
  actions.undo.addEventListener('click', () => moveHistory(-1)); actions.redo.addEventListener('click', () => moveHistory(1));
  actions.cancel.addEventListener('click', async () => {
    if (dirty() && !await confirmAction('Bỏ thay đổi và trở về bản đã lưu?')) return;
    workflowMountNodes(editor, savedNodes); selectionRange = null; history = new WorkflowHistory(); snapshot(); editing = false; update('Đã trở về chế độ đọc.');
  });
  actions.delete.addEventListener('click', async () => {
    if (!await confirmAction('Xóa toàn bộ nội dung bản đang sửa? Có thể Ctrl+Z. Chỉ ghi xuống file khi bấm Lưu.')) return;
    editor.replaceChildren(); selectionRange = null; editor.focus(); snapshot(); update('Đã xóa bản đang sửa · Ctrl+Z để hoàn tác, Lưu để áp dụng.');
  });
  actions.previous.addEventListener('click', async () => {
    if (!await confirmAction('Nạp bản trước lần lưu gần nhất để chỉnh sửa? Thao tác thay nội dung đang xem; cần Lưu để áp dụng.')) return;
    busy = true; update('Đang đọc bản trước…');
    try {
      const result = await window.api.getWorkflowDocument({ tab: tabId, previous: true });
      if (result.error) throw new Error(result.error);
      const parsed = new DOMParser().parseFromString(result.html, 'text/html');
      workflowMountNodes(editor, workflowReadNodes(parsed.body)); selectionRange = null;
      // Retain the opening revision so an outside update cannot be silently overwritten.
      editing = true; snapshot(); update('Đã nạp bản trước vào vùng sửa. Kiểm tra rồi bấm Lưu.');
    } catch (err) { update(err.message); }
    finally { busy = false; update(); }
  });
  actions.shortcuts.addEventListener('click', () => { const help = find('.workflow-shortcuts'); help.hidden = !help.hidden; actions.shortcuts.setAttribute('aria-expanded', String(!help.hidden)); });
  function command(name, value = null) {
    if (!editing || busy || pendingConfirm) return;
    restoreSelection(); document.execCommand(name, false, value); rememberSelection(); snapshot(); update('Có thay đổi chưa lưu.');
  }
  for (const button of toolbar.querySelectorAll('button')) button.addEventListener('mousedown', event => { event.preventDefault(); rememberSelection(); });
  for (const button of toolbar.querySelectorAll('[data-command]')) button.addEventListener('click', () => command(button.dataset.command));
  find('[data-format="font"]').addEventListener('change', event => command('fontName', event.target.value));
  find('[data-format="color"]').addEventListener('change', event => command('foreColor', event.target.value));
  find('[data-format="block"]').addEventListener('change', event => command('formatBlock', event.target.value));
  find('[data-format="size"]').addEventListener('change', event => {
    if (!editing || busy || pendingConfirm) return;
    restoreSelection(); document.execCommand('fontSize', false, '7');
    for (const font of editor.querySelectorAll('font[size="7"]')) { font.removeAttribute('size'); font.style.fontSize = `${event.target.value}px`; }
    rememberSelection(); snapshot(); update('Có thay đổi chưa lưu.');
  });
  editor.addEventListener('input', event => { if (!event.isComposing) { snapshot(); update('Có thay đổi chưa lưu.'); } });
  editor.addEventListener('compositionend', () => { snapshot(); update('Có thay đổi chưa lưu.'); });
  editor.addEventListener('mouseup', rememberSelection); editor.addEventListener('keyup', rememberSelection);
  editor.addEventListener('beforeinput', event => {
    if (event.inputType === 'historyUndo' || event.inputType === 'historyRedo') { event.preventDefault(); moveHistory(event.inputType === 'historyUndo' ? -1 : 1); }
  });
  editor.addEventListener('paste', event => { event.preventDefault(); if (editing && !busy) command('insertText', event.clipboardData.getData('text/plain')); });
  editor.addEventListener('drop', event => event.preventDefault());
  dialog.addEventListener('keydown', event => {
    if (pendingConfirm) { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); pendingConfirm(false); } return; }
    if (event.isComposing || !(event.ctrlKey || event.metaKey) || event.altKey) return;
    const key = event.key.toLowerCase();
    if (key === 's' || key === 'enter') { event.preventDefault(); save(); }
    else if (key === 'e') { event.preventDefault(); startEditing(); }
    else if (editing && (key === 'z' || key === 'y') && !['INPUT', 'SELECT'].includes(event.target.tagName)) { event.preventDefault(); moveHistory(key === 'y' || event.shiftKey ? 1 : -1); }
    else if (editing && editor.contains(event.target) && ['b', 'i', 'u'].includes(key)) { event.preventDefault(); command({ b: 'bold', i: 'italic', u: 'underline' }[key]); }
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); if (pendingConfirm) pendingConfirm(false); else requestClose(); });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) requestClose();
  });
  dialog.addEventListener('close', () => { editor.replaceChildren(); selectionRange = null; trigger?.focus(); });

  async function openWorkflowDoc(id, label, triggerBtn) {
    if (dialog.open) return;
    trigger = triggerBtn; tabId = id; revision = null; loaded = false; editing = false; busy = true;
    savedNodes = []; editor.replaceChildren(); history = new WorkflowHistory(); selectionRange = null;
    find('#workflow-title').textContent = id === 'overview' ? label : `Quy tắc & Luồng hoạt động · ${label}`;
    dialog.showModal(); update('Đang đọc tài liệu…'); actions.close.focus();
    try {
      const result = await window.api.getWorkflowDocument({ tab: id }); if (result.error) throw new Error(result.error);
      const parsed = new DOMParser().parseFromString(result.html, 'text/html');
      workflowMountNodes(editor, workflowReadNodes(parsed.body)); savedNodes = nodes(); revision = result.revision; loaded = true; snapshot();
      update('Chế độ đọc · Chọn Chỉnh sửa để thay đổi tài liệu.');
    } catch (err) { update(err.message); }
    finally { busy = false; update(); }
  }

  // Compact "Tổng quan" button on sidebar (before backend-status indicator).
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    const overviewBtn = document.createElement('button');
    overviewBtn.type = 'button';
    overviewBtn.className = 'nav-btn sidebar-overview-btn';
    overviewBtn.setAttribute('data-workflow-doc', 'overview');
    overviewBtn.setAttribute('title', 'Tổng quan hệ thống — Mục đích & thứ tự sử dụng 7 Tab');
    overviewBtn.setAttribute('aria-label', 'Đọc Tổng quan hệ thống');
    const iconSpan = document.createElement('span');
    iconSpan.className = 'sidebar-overview-icon';
    iconSpan.textContent = '🧭';
    const textSpan = document.createElement('span');
    textSpan.textContent = 'Tổng quan';
    overviewBtn.append(iconSpan, textSpan);
    overviewBtn.addEventListener('click', () => openWorkflowDoc('overview', 'Tổng quan hệ thống', overviewBtn));
    const statusEl = sidebar.querySelector('#backend-status');
    if (statusEl) sidebar.insertBefore(overviewBtn, statusEl);
    else sidebar.append(overviewBtn);
  }

  // Per-tab rule button (floating compact button at bottom-right of each tab).
  for (const [id, label] of Object.entries(tabs)) {
    const tab = document.getElementById(`tab-${id}`); if (!tab) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn-secondary workflow-help-button';
    button.textContent = '📖 Quy tắc Tab';
    button.setAttribute('aria-label', `Đọc quy tắc tab: ${label}`);
    button.addEventListener('click', () => openWorkflowDoc(id, label, button));
    tab.append(button);
  }

  // Shared dialog for per-container rules ("?" button).
  const containerDialog = document.createElement('dialog');
  containerDialog.className = 'container-rule-dialog';
  containerDialog.setAttribute('aria-labelledby', 'container-rule-title');

  const crHeader = document.createElement('div');
  crHeader.className = 'container-rule-header';
  const crTitleWrap = document.createElement('div');
  crTitleWrap.className = 'container-rule-title-wrap';
  const crTabBadge = document.createElement('span');
  crTabBadge.className = 'container-rule-tab-badge';
  const crTitle = document.createElement('h2');
  crTitle.id = 'container-rule-title';
  crTitleWrap.append(crTabBadge, crTitle);
  const crCloseBtn = document.createElement('button');
  crCloseBtn.type = 'button';
  crCloseBtn.className = 'btn-secondary';
  crCloseBtn.textContent = 'Đóng (Esc)';
  crHeader.append(crTitleWrap, crCloseBtn);

  const crBody = document.createElement('div');
  crBody.className = 'container-rule-body';

  const crFooter = document.createElement('div');
  crFooter.className = 'container-rule-footer';
  const crOpenTabBtn = document.createElement('button');
  crOpenTabBtn.type = 'button';
  crOpenTabBtn.className = 'btn-primary';
  crOpenTabBtn.textContent = '📖 Xem quy tắc đầy đủ của Tab này';
  crFooter.append(crOpenTabBtn);

  containerDialog.append(crHeader, crBody, crFooter);
  document.body.append(containerDialog);

  let currentContainerRule = null;
  let currentContainerTrigger = null;

  function renderRuleSection(headingText, items, ordered) {
    const sec = document.createElement('section');
    sec.className = 'container-rule-section';
    const h3 = document.createElement('h3');
    h3.textContent = headingText;
    sec.append(h3);
    if (Array.isArray(items)) {
      const list = document.createElement(ordered ? 'ol' : 'ul');
      for (const item of items) {
        const li = document.createElement('li');
        li.textContent = item;
        list.append(li);
      }
      sec.append(list);
    } else {
      const p = document.createElement('p');
      p.textContent = items;
      sec.append(p);
    }
    return sec;
  }

  function openContainerRule(ruleKey, btn) {
    const rule = WORKFLOW_CONTAINER_RULES[ruleKey];
    if (!rule) return;
    currentContainerRule = rule;
    currentContainerTrigger = btn;
    crTabBadge.textContent = docLabels[rule.tab] || rule.tab;
    crTitle.textContent = rule.title;
    crBody.replaceChildren(
      renderRuleSection('Mục đích', rule.purpose, false),
      renderRuleSection('Cách dùng từng bước', rule.steps || [], true),
      renderRuleSection('Quy tắc & Lưu ý', rule.rules || [], false)
    );
    if (!containerDialog.open) containerDialog.showModal();
    crCloseBtn.focus();
  }

  crCloseBtn.addEventListener('click', () => containerDialog.close());
  crOpenTabBtn.addEventListener('click', () => {
    const rule = currentContainerRule;
    const prevTrigger = currentContainerTrigger;
    containerDialog.close();
    if (rule && rule.tab) openWorkflowDoc(rule.tab, docLabels[rule.tab] || rule.tab, prevTrigger);
  });
  containerDialog.addEventListener('click', event => {
    if (event.target !== containerDialog) return;
    const rect = containerDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) containerDialog.close();
  });
  containerDialog.addEventListener('close', () => { currentContainerTrigger?.focus(); });

  function attachContainerRuleButton(containerEl, ruleKey) {
    const rule = WORKFLOW_CONTAINER_RULES[ruleKey];
    if (!rule) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'container-rule-btn';
    btn.textContent = '?';
    btn.setAttribute('data-rule-key', ruleKey);
    btn.setAttribute('title', `Quy tắc: ${rule.title}`);
    btn.setAttribute('aria-label', `Xem quy tắc ${rule.title}`);
    btn.addEventListener('click', event => {
      event.stopPropagation();
      openContainerRule(ruleKey, btn);
    });

    // Prefer dedicated action groups when available.
    const actionGroup = containerEl.querySelector(':scope > .sg-cls-header > .sg-cls-actions, :scope > .sv-header-row > .sv-header-actions, :scope > .sg-toolbar > .sg-toolbar-actions');
    if (actionGroup) {
      actionGroup.append(btn);
      return;
    }

    // Otherwise attach inside card/panel/settings header without touching dynamic meta counters.
    const header = containerEl.querySelector(':scope > .panel-header, :scope > .sp-card-header, :scope > .rules-card-header, :scope > h3');
    if (header) {
      const chevron = header.querySelector('.log-chevron');
      if (chevron) {
        let rightGroup = header.querySelector('.container-rule-header-right');
        if (!rightGroup) {
          rightGroup = document.createElement('span');
          rightGroup.className = 'container-rule-header-right';
          header.insertBefore(rightGroup, chevron);
          rightGroup.append(btn, chevron);
        } else {
          rightGroup.insertBefore(btn, chevron);
        }
      } else {
        header.append(btn);
      }
      return;
    }

    // Fallback for banner/split panes without a standard header element.
    containerEl.classList.add('has-corner-rule-btn');
    btn.classList.add('container-rule-btn-corner');
    containerEl.append(btn);
  }

  for (const containerEl of document.querySelectorAll('[data-rule-container]')) {
    attachContainerRuleButton(containerEl, containerEl.getAttribute('data-rule-container'));
  }
}
