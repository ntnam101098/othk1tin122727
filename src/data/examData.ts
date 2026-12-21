import {
  MCQQuestion,
  PracticalQuestion,
  SyllabusRow,
  TrueFalseQuestion,
} from '../types/exam';

export const SYLLABUS_ROWS: SyllabusRow[] = [
  {
    topic: 'Ôn tập kiến thức cũ (Tuần 1 – Tuần 8: Bài 1 đến Bài 7)',
    remember: [
      'Nêu được khái niệm sơ lược, đặc trưng cơ bản và phân loại AI (Bài 1, 2).',
      'Nêu được chức năng chính của thiết bị mạng (Hub, Switch, WAP, Router, Modem) và giao thức TCP/IP (Bài 3, 4).',
      'Nêu được chức năng chia sẻ tài nguyên mạng (tệp, máy in) (Bài 5).',
      'Nhận biết các khía cạnh ứng xử nhân văn trong không gian mạng (Bài 6).',
      'Nhận biết cấu trúc cơ bản trang HTML và các thẻ <h1>–<h6>, <p>, <br>, <hr> (Bài 7).',
    ],
    understand: [
      'Phân biệt chức năng của Router và Switch trong mạng LAN/Internet.',
      'Hiểu được ý nghĩa phân quyền chia sẻ Read so với Read/Write trên Windows.',
      'Phân biệt được ưu điểm và nhược điểm của giao tiếp trên không gian mạng.',
    ],
    apply: [
      'Vận dụng các chuẩn mực đạo đức và văn hóa số để xử lý các tình huống giao tiếp, phản hồi thông tin trên mạng xã hội.',
    ],
  },
  {
    topic: 'Bài 8. Định dạng văn bản (Chủ đề 4)',
    remember: [
      'Nêu được cú pháp thuộc tính thẻ HTML và thuộc tính style.',
      'Nhận biết chức năng các thẻ tiêu đề (<h1>–<h6>), đoạn văn (<p>), khối nội dung (<div>, <span>).',
      'Nhận biết các thẻ kiểu chữ: <strong>, <b>, <em>, <i>, <u>, <mark>, <small>, <sup>, <sub>, <del>.',
    ],
    understand: [
      'Phân biệt sự khác nhau giữa khối <div> (dòng mới) và <span> (trên cùng dòng).',
      'Phân biệt ý nghĩa ngữ nghĩa của <strong>, <em> so với <b>, <i>.',
      'Giải thích cách kết hợp nhiều thuộc tính trong style ngăn cách bởi dấu chấm phẩy (;).',
    ],
    apply: [
      'Vận dụng phối hợp các thẻ tiêu đề, đoạn văn, thẻ chỉ số <sub>, <sup> và thuộc tính style để trình bày văn bản khoa học, công thức hoặc thông báo thực tế.',
    ],
  },
  {
    topic: 'Bài 9. Tạo danh sách, bảng (Chủ đề 4)',
    remember: [
      'Nhận biết các thẻ tạo danh sách có thứ tự (<ol>), không thứ tự (<ul>), mục (<li>) và danh sách mô tả (<dl>, <dt>, <dd>).',
      'Nhận biết cấu trúc bảng và các thẻ: <table>, <caption>, <tr>, <th>, <td>.',
    ],
    understand: [
      'Hiểu và phân biệt tác dụng thuộc tính type, start trong <ol>; list-style-type trong <ul>.',
      'Giải thích cơ chế gộp ô theo hàng (rowspan) và gộp ô theo cột (colspan), xác định số ô cần bỏ qua.',
    ],
    apply: [
      'Viết được mã HTML tạo danh sách lồng nhau và bảng dữ liệu (lịch trực, bảng điểm, thời khóa biểu) có tiêu đề <caption> và gộp hàng/cột chính xác.',
    ],
  },
  {
    topic: 'Bài 10. Tạo liên kết (Chủ đề 4)',
    remember: [
      'Nêu được khái niệm siêu văn bản, siêu liên kết và cú pháp thẻ <a href="URL">...</a>.',
      'Phân biệt đường dẫn tuyệt đối (có http://, https://) và đường dẫn tương đối.',
    ],
    understand: [
      'Xác định đúng đường dẫn tương đối tới tệp cùng thư mục, thư mục con (/), thư mục cha (../).',
      'Giải thích quy trình tạo liên kết nội bộ trong trang qua thuộc tính id và href="#id".',
    ],
    apply: [
      'Thiết kế hệ thống siêu liên kết điều hướng website, liên kết trang ngoài và tạo liên kết từ hình ảnh (<a href="..."><img src="..."></a>).',
    ],
  },
  {
    topic: 'Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến (Chủ đề 4)',
    remember: [
      'Nhận biết các định dạng ảnh web (PNG, JPEG, GIF, WebP) và thẻ <img> cùng thuộc tính src, alt, width, height.',
      'Nhận biết cú pháp thẻ <video>, <audio>, <source> và <iframe>.',
    ],
    understand: [
      'Giải thích vai trò của thuộc tính alt khi ảnh lỗi và tỉ lệ co giãn ảnh.',
      'Phân biệt các thuộc tính boolean (controls, autoplay, muted) và poster (video).',
      'Hiểu cơ chế nhúng trang web bằng <iframe> và liên kết target.',
    ],
    apply: [
      'Chèn và điều chỉnh kích thước tệp ảnh, audio, video hợp lý trên trang web.',
      'Kết hợp thẻ <iframe> với target của thẻ <a> để mở nội dung trong khung nhìn.',
    ],
  },
  {
    topic: 'Bài 12. Tạo biểu mẫu (Chủ đề 4)',
    remember: [
      'Nêu khái niệm biểu mẫu, cấu trúc thẻ <form> và chức năng <label for="...">.',
      'Nhận biết các kiểu nhập liệu của <input> (text, password, radio, checkbox, submit...), <select>, <textarea>, <fieldset>, <legend>.',
    ],
    understand: [
      'Phân biệt nút radio (chọn duy nhất 1 giá trị trong nhóm cùng name) với checkbox (chọn nhiều giá trị) và danh sách <select>.',
      'Giải thích vai trò của thuộc tính id, name, value trong xử lý dữ liệu biểu mẫu.',
    ],
    apply: [
      'Viết được mã nguồn HTML tạo biểu mẫu thu thập dữ liệu hoàn chỉnh (đăng nhập, đăng ký thi, phiếu khảo sát ý kiến) đúng cấu trúc và ngữ nghĩa.',
    ],
  },
  {
    topic: 'Bài 13 & 14. Khái niệm, vai trò của CSS và Định dạng văn bản bằng CSS (Chủ đề 4)',
    remember: [
      'Nêu vai trò của CSS trong việc tách biệt nội dung và giao diện.',
      'Nhận biết cấu trúc mẫu CSS (selector và declaration block) và 3 cách thiết lập (trong, ngoài, nội tuyến).',
      'Nhận biết các thuộc tính phông chữ (font-family, font-size, font-style, font-weight), màu chữ (color) và dòng (text-align, text-decoration, text-indent, line-height).',
    ],
    understand: [
      'Giải thích tính kế thừa (inheritance) của CSS và lưu ý text-decoration không có tính kế thừa.',
      'Xác định kết quả hiển thị theo quy tắc thứ tự xuất hiện sau cùng (cascading).',
      'Hiểu cách gom nhóm bộ chọn bằng dấu phẩy (,).',
    ],
    apply: [
      'Vận dụng bộ chọn toàn cục * (ưu tiên thấp nhất) và từ khóa !important (ưu tiên cao nhất) để giải quyết xung đột CSS.',
      'Viết mã HTML kết hợp CSS hoàn chỉnh để định dạng giao diện văn bản, bảng biểu đạt yêu cầu thẩm mỹ.',
    ],
  },
];

export const PART1_QUESTIONS: MCQQuestion[] = [
  {
    id: 'p1-q1',
    originalNumber: 1,
    topic: 'Bài 1 & 2: Trí tuệ nhân tạo (AI)',
    prompt:
      'Khả năng nào sau đây của Trí tuệ nhân tạo (AI) thể hiện việc máy tính có thể tự nắm bắt thông tin từ dữ liệu đầu vào và tự động điều chỉnh hành vi của hệ thống?',
    options: [
      { id: 'A', text: 'Khả năng nhận thức thông qua cảm biến.' },
      { id: 'B', text: 'Khả năng học (Machine Learning).' },
      { id: 'C', text: 'Khả năng hiểu ngôn ngữ tự nhiên.' },
      { id: 'D', text: 'Khả năng giải quyết vấn đề toán học.' },
    ],
    correctOptionId: 'B',
    explanation:
      'Khả năng học (Machine Learning) là đặc trưng cơ bản của AI giúp máy tính rút ra quy luật, tri thức từ dữ liệu đầu vào và tự cải thiện, điều chỉnh hành vi của hệ thống theo thời gian mà không cần lập trình cứng từng quy tắc.',
  },
  {
    id: 'p1-q2',
    originalNumber: 2,
    topic: 'Bài 3: Thiết bị mạng',
    prompt:
      'Trong cấu trúc liên mạng, thiết bị mạng nào có chức năng chính là tìm đường (routing) và chuyển tiếp các gói dữ liệu giữa các mạng LAN khác nhau hoặc dẫn đường kết nối mạng cục bộ LAN ra ngoài Internet?',
    options: [
      { id: 'A', text: 'Bộ tập trung (Hub).' },
      { id: 'B', text: 'Bộ chuyển mạch (Switch).' },
      { id: 'C', text: 'Bộ định tuyến (Router).' },
      { id: 'D', text: 'Bộ thu phát không dây (WAP).' },
    ],
    correctOptionId: 'C',
    explanation:
      'Router (Bộ định tuyến) hoạt động ở tầng mạng, có chức năng tìm đường đi tối ưu (routing) và chuyển tiếp gói dữ liệu giữa các mạng LAN khác nhau hoặc kết nối mạng LAN ra Internet. Switch và Hub chỉ kết nối các thiết bị trong cùng một mạng LAN, còn WAP dùng để mở rộng kết nối Wi-Fi.',
  },
  {
    id: 'p1-q3',
    originalNumber: 3,
    topic: 'Bài 4: Giao thức mạng TCP/IP',
    prompt:
      'Phát biểu nào sau đây giải thích chính xác nhất về vai trò của giao thức TCP trong bộ giao thức liên mạng TCP/IP?',
    options: [
      {
        id: 'A',
        text: 'Giao thức TCP tìm đường đi ngắn nhất cho từng gói tin độc lập trên mạng.',
      },
      {
        id: 'B',
        text: 'Giao thức TCP đảm bảo truyền dữ liệu tin cậy, chia nhỏ dữ liệu thành các gói tin có số thứ tự và kiểm tra xác nhận gửi lại nếu thất lạc.',
      },
      {
        id: 'C',
        text: 'Giao thức TCP gán địa chỉ logic 32-bit cho mọi thiết bị mạng kết nối Internet.',
      },
      {
        id: 'D',
        text: 'Giao thức TCP chuyển đổi tín hiệu tương tự sang tín hiệu số và ngược lại.',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'Trong bộ TCP/IP, giao thức TCP (Transmission Control Protocol) đảm nhiệm việc chia dữ liệu thành các gói tin đánh số thứ tự, truyền tin cậy, kiểm tra lỗi và yêu cầu gửi lại nếu gói tin bị thất lạc. Các chức năng định địa chỉ và tìm đường thuộc về giao thức IP, còn chuyển đổi tín hiệu là nhiệm vụ của Modem.',
  },
  {
    id: 'p1-q4',
    originalNumber: 4,
    topic: 'Bài 5: Chia sẻ tài nguyên mạng',
    prompt:
      "Trong hệ điều hành Windows, khi chia sẻ một thư mục cho người dùng trong mạng LAN, quyền truy cập 'Read' cho phép người nhận thực hiện các thao tác nào?",
    options: [
      {
        id: 'A',
        text: 'Chỉ được xem và sao chép dữ liệu, không được chỉnh sửa hay xóa tệp tin.',
      },
      {
        id: 'B',
        text: 'Được toàn quyền chỉnh sửa nội dung và xóa thư mục.',
      },
      {
        id: 'C',
        text: 'Được thay đổi phân quyền cho các tài khoản khác trên mạng.',
      },
      {
        id: 'D',
        text: 'Được đổi tên thư mục gốc trên máy chủ.',
      },
    ],
    correctOptionId: 'A',
    explanation:
      'Quyền Read (Chỉ đọc) trên Windows chỉ cho phép người dùng mạng mở xem và sao chép tệp tin trong thư mục được chia sẻ, không được phép sửa đổi, tạo mới hay xóa tệp. Để chỉnh sửa/xóa, cần cấp quyền Read/Write (Đọc/Ghi).',
  },
  {
    id: 'p1-q5',
    originalNumber: 5,
    topic: 'Bài 6: Giao tiếp và ứng xử trong không gian mạng',
    prompt:
      'Hành vi nào sau đây thể hiện tính nhân văn và đúng chuẩn mực văn hóa ứng xử khi giao tiếp trong không gian mạng?',
    options: [
      {
        id: 'A',
        text: 'Chia sẻ công khai số điện thoại, địa chỉ nhà của bạn cùng lớp khi chưa có sự đồng ý của họ.',
      },
      {
        id: 'B',
        text: 'Dùng từ ngữ thấu hiểu, lịch sự, tôn trọng quan điểm cá nhân và sẵn sàng hỗ trợ người khác khi họ gặp khó khăn.',
      },
      {
        id: 'C',
        text: 'Tự do sử dụng tiếng lóng, từ ngữ khiêu khích để tranh luận trên các diễn đàn mạng mở.',
      },
      {
        id: 'D',
        text: 'Đăng tải lại các thông tin tiêu cực, chưa được kiểm chứng nhằm thu hút sự tương tác của bạn bè.',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'Ứng xử nhân văn trên không gian mạng đòi hỏi tôn trọng quyền riêng tư, giao tiếp lịch sự, thấu hiểu, tôn trọng sự khác biệt và không phát tán thông tin sai lệch hoặc gây tổn thương cho người khác.',
  },
  {
    id: 'p1-q6',
    originalNumber: 6,
    topic: 'Bài 7: Cấu trúc cơ bản trang HTML',
    prompt:
      'Trong một tệp văn bản mã nguồn HTML tiêu chuẩn, phần tử nào được coi là phần tử gốc (root) bao bọc toàn bộ nội dung của trang web (trừ dòng khai báo kiểu tài liệu <!DOCTYPE html>)?',
    options: [
      { id: 'A', text: 'Phần tử <head>.' },
      { id: 'B', text: 'Phần tử <body>.' },
      { id: 'C', text: 'Phần tử <html>.' },
      { id: 'D', text: 'Phần tử <title>.' },
    ],
    correctOptionId: 'C',
    explanation:
      'Phần tử <html> là phần tử gốc (root element) của tài liệu HTML, bao bọc cả hai phần tử con chính là <head> (thông tin đầu trang) và <body> (nội dung hiển thị của trang web).',
  },
  {
    id: 'p1-q7',
    originalNumber: 7,
    topic: 'Bài 7: Cấu trúc cơ bản trang HTML',
    prompt:
      'Thẻ nào sau đây trong HTML thuộc nhóm thẻ đơn (không có thẻ đóng tương ứng)?',
    options: [
      { id: 'A', text: 'Thẻ <p>.' },
      { id: 'B', text: 'Thẻ <hr>.' },
      { id: 'C', text: 'Thẻ <div>.' },
      { id: 'D', text: 'Thẻ <li>.' },
    ],
    correctOptionId: 'B',
    explanation:
      'Thẻ <hr> (tạo đường kẻ ngang phân cách) là thẻ đơn (void element), tương tự <br>, <img>, <input>, <meta>. Các thẻ <p>, <div>, <li> đều là thẻ đôi có thẻ đóng tương ứng.',
  },
  {
    id: 'p1-q8',
    originalNumber: 8,
    topic: 'Bài 8: Định dạng văn bản HTML',
    prompt:
      'Trong HTML, để định dạng một cụm ký tự hiển thị ở dạng chỉ số trên (ví dụ: số 2 trong biểu thức diện tích mét vuông m² hoặc lũy thừa x²), ta sử dụng cặp thẻ nào sau đây?',
    options: [
      { id: 'A', text: 'Cặp thẻ <sub>...</sub>.' },
      { id: 'B', text: 'Cặp thẻ <sup>...</sup>.' },
      { id: 'C', text: 'Cặp thẻ <small>...</small>.' },
      { id: 'D', text: 'Cặp thẻ <mark>...</mark>.' },
    ],
    correctOptionId: 'B',
    explanation:
      'Thẻ <sup> (superscript) hiển thị ký tự dạng chỉ số trên (ví dụ x²). Ngược lại, <sub> (subscript) dùng cho chỉ số dưới (ví dụ H₂O), <small> làm nhỏ cỡ chữ, còn <mark> tô sáng văn bản.',
  },
  {
    id: 'p1-q9',
    originalNumber: 9,
    topic: 'Bài 8: Định dạng văn bản HTML',
    prompt:
      'Điểm khác nhau cơ bản giữa cặp thẻ <div>...</div> và <span>...</span> khi nhóm các phần tử HTML là gì?',
    options: [
      {
        id: 'A',
        text: '<div> là phần tử khối luôn bắt đầu trên một dòng mới; <span> là phần tử nội tuyến hiển thị trên cùng dòng với văn bản.',
      },
      {
        id: 'B',
        text: '<div> chỉ chứa được hình ảnh; <span> chỉ chứa được chữ.',
      },
      {
        id: 'C',
        text: '<div> chỉ áp dụng được với CSS ngoài; <span> chỉ áp dụng được với CSS nội tuyến.',
      },
      {
        id: 'D',
        text: '<span> tạo ra khoảng trống dòng trước và sau; <div> thì không.',
      },
    ],
    correctOptionId: 'A',
    explanation:
      '<div> là thẻ khối (block-level) luôn chiếm toàn bộ chiều ngang và bắt đầu trên một dòng mới, dùng để gom nhóm một khu vực nội dung lớn. <span> là thẻ nội tuyến (inline), chỉ bao quanh một đoạn nhỏ ngay trên cùng dòng văn bản.',
  },
  {
    id: 'p1-q10',
    originalNumber: 10,
    topic: 'Bài 9: Tạo danh sách, bảng',
    prompt:
      'Để tạo một danh sách có thứ tự (các mục con được tự động đánh số thứ tự như 1, 2, 3... hoặc chữ cái) trong trang web HTML, ta sử dụng thẻ mở đầu nào sau đây?',
    options: [
      { id: 'A', text: 'Thẻ <ul>.' },
      { id: 'B', text: 'Thẻ <ol>.' },
      { id: 'C', text: 'Thẻ <dl>.' },
      { id: 'D', text: 'Thẻ <li>.' },
    ],
    correctOptionId: 'B',
    explanation:
      '<ol> (Ordered List) dùng để tạo danh sách có thứ tự. Trong khi đó <ul> (Unordered List) tạo danh sách không thứ tự, <dl> tạo danh sách mô tả, và <li> định nghĩa từng mục bên trong danh sách.',
  },
  {
    id: 'p1-q11',
    originalNumber: 11,
    topic: 'Bài 9: Tạo danh sách, bảng',
    prompt:
      'Để tạo một bảng dữ liệu trong HTML gồm các hàng và các ô chứa nội dung tương ứng, ta sử dụng bộ ba thẻ nào sau đây?',
    options: [
      { id: 'A', text: '<ol>, <ul>, <li>.' },
      { id: 'B', text: '<dl>, <dt>, <dd>.' },
      { id: 'C', text: '<table>, <tr>, <td>.' },
      { id: 'D', text: '<form>, <input>, <label>.' },
    ],
    correctOptionId: 'C',
    explanation:
      'Cấu trúc bảng cơ bản trong HTML gồm thẻ <table> (khung bảng), thẻ <tr> (table row – tạo hàng) và thẻ <td> (table data – tạo ô dữ liệu; ô tiêu đề dùng <th>).',
  },
  {
    id: 'p1-q12',
    originalNumber: 12,
    topic: 'Bài 9: Tạo danh sách, bảng',
    prompt:
      'Khi thiết lập bảng biểu dữ liệu trong HTML, nếu muốn gộp 3 ô liên tiếp theo chiều ngang (trên cùng một hàng) lại thành một ô duy nhất, ta sử dụng thuộc tính nào sau đây trong thẻ <th> hoặc <td>?',
    options: [
      { id: 'A', text: 'Thuộc tính rowspan="3".' },
      { id: 'B', text: 'Thuộc tính colspan="3".' },
      { id: 'C', text: 'Thuộc tính span="3".' },
      { id: 'D', text: 'Thuộc tính merge="3".' },
    ],
    correctOptionId: 'B',
    explanation:
      'colspan (column span) dùng để gộp các ô theo chiều ngang (nhiều cột trên cùng một hàng). Muốn gộp theo chiều dọc (nhiều hàng trên cùng một cột) ta dùng rowspan.',
  },
  {
    id: 'p1-q13',
    originalNumber: 13,
    topic: 'Bài 9: Tạo danh sách, bảng',
    prompt: 'Quan sát đoạn mã HTML tạo danh sách sau:',
    codeSnippet: `<ol type="I" start="4">
  <li>Chương 4</li>
  <li>Chương 5</li>
</ol>`,
    promptAfterCode:
      'Kết quả hiển thị ký hiệu đầu dòng của hai mục danh sách này trên trình duyệt sẽ là:',
    options: [
      { id: 'A', text: '4. Chương 4 và 5. Chương 5' },
      { id: 'B', text: 'd. Chương 4 và e. Chương 5' },
      { id: 'C', text: 'IV. Chương 4 và V. Chương 5' },
      { id: 'D', text: 'iv. Chương 4 và v. Chương 5' },
    ],
    correctOptionId: 'C',
    explanation:
      'Thuộc tính type="I" quy định đánh số thứ tự bằng chữ số La Mã viết hoa (I, II, III, IV, V...) và start="4" quy định bắt đầu từ vị trí thứ 4. Do đó hai mục sẽ hiển thị là IV. Chương 4 và V. Chương 5.',
  },
  {
    id: 'p1-q14',
    originalNumber: 14,
    topic: 'Bài 9: Tạo danh sách, bảng',
    prompt:
      'Giả sử ta có bảng dữ liệu HTML gồm 3 cột. Ở hàng thứ 2, ô đầu tiên có thuộc tính colspan="2". Để hàng thứ 2 không bị thừa hoặc vỡ layout so với các hàng khác, hàng thứ 2 cần có thêm bao nhiêu ô <td> nữa?',
    options: [
      { id: 'A', text: 'Thêm 1 ô <td>.' },
      { id: 'B', text: 'Thêm 2 ô <td>.' },
      { id: 'C', text: 'Thêm 3 ô <td>.' },
      { id: 'D', text: 'Không cần thêm ô nào.' },
    ],
    correctOptionId: 'A',
    explanation:
      'Bảng có tổng cộng 3 cột. Ô đầu tiên của hàng thứ 2 mang thuộc tính colspan="2" nên đã chiếm 2 cột, vì vậy chỉ cần thêm 3 - 2 = 1 ô <td> nữa để đủ 3 cột.',
  },
  {
    id: 'p1-q15',
    originalNumber: 15,
    topic: 'Bài 10: Tạo liên kết',
    prompt:
      'Trong HTML, muốn tạo một siêu liên kết đến trang web https://www.google.com, đoạn mã nào sau đây là đúng?',
    options: [
      { id: 'A', text: '<link href="https://www.google.com">Google</link>' },
      { id: 'B', text: '<a href="https://www.google.com">Google</a>' },
      { id: 'C', text: '<href="https://www.google.com">Google</href>' },
      { id: 'D', text: '<a src="https://www.google.com">Google</a>' },
    ],
    correctOptionId: 'B',
    explanation:
      'Cú pháp chuẩn của siêu liên kết trong HTML là cặp thẻ <a>...</a> kết hợp với thuộc tính href chỉ định địa chỉ URL đích: <a href="https://www.google.com">Google</a>.',
  },
  {
    id: 'p1-q16',
    originalNumber: 16,
    topic: 'Bài 10: Tạo liên kết',
    prompt:
      "Một website có cấu trúc thư mục gồm thư mục cha tên là 'website', bên trong chứa tệp 'index.html' và thư mục con 'tailieu'. Trong thư mục 'tailieu' có tệp 'baihoc.html'. Để tạo siêu liên kết từ trang 'baihoc.html' quay trở về trang chủ 'index.html', thuộc tính href của thẻ <a> cần khai báo đường dẫn tương đối nào dưới đây?",
    options: [
      { id: 'A', text: 'href="baihoc.html"' },
      { id: 'B', text: 'href="tailieu/index.html"' },
      { id: 'C', text: 'href="../index.html"' },
      { id: 'D', text: 'href="/website/index.html"' },
    ],
    correctOptionId: 'C',
    explanation:
      "Tệp 'baihoc.html' nằm trong thư mục con 'tailieu', còn 'index.html' nằm ở thư mục cha 'website'. Ký hiệu '../' dùng để đi ngược lên một cấp thư mục cha, nên đường dẫn tương đối đúng là '../index.html'.",
  },
  {
    id: 'p1-q17',
    originalNumber: 17,
    topic: 'Bài 10: Tạo liên kết',
    prompt:
      "Để tạo một siêu liên kết từ hình ảnh logo có tên 'logo.png' (nằm trong thư mục con 'images') trỏ đến địa chỉ trang web 'https://moet.gov.vn', cú pháp HTML viết đúng là:",
    options: [
      {
        id: 'A',
        text: '<a href="images/logo.png"><img src="https://moet.gov.vn" alt="Bộ GD&ĐT"></a>',
      },
      {
        id: 'B',
        text: '<a href="https://moet.gov.vn"><img src="images/logo.png" alt="Logo"></a>',
      },
      {
        id: 'C',
        text: '<img src="images/logo.png" href="https://moet.gov.vn">',
      },
      {
        id: 'D',
        text: '<a target="images/logo.png" src="https://moet.gov.vn">Logo</a>',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'Để dùng hình ảnh làm liên kết, ta đặt thẻ <img> (với src trỏ đến tệp ảnh images/logo.png) lồng bên trong cặp thẻ <a>...</a> (với href trỏ đến địa chỉ trang đích https://moet.gov.vn).',
  },
  {
    id: 'p1-q18',
    originalNumber: 18,
    topic: 'Bài 11: Chèn tệp tin đa phương tiện',
    prompt:
      'Để chèn một hình ảnh minh họa vào trang web, HTML sử dụng thẻ cùng với thuộc tính bắt buộc nào dưới đây để chỉ định vị trí tệp ảnh?',
    options: [
      { id: 'A', text: 'Thẻ <img> với thuộc tính bắt buộc href.' },
      { id: 'B', text: 'Thẻ <image> với thuộc tính bắt buộc link.' },
      { id: 'C', text: 'Thẻ <img> với thuộc tính bắt buộc src.' },
      { id: 'D', text: 'Thẻ <picture> với thuộc tính bắt buộc target.' },
    ],
    correctOptionId: 'C',
    explanation:
      'HTML sử dụng thẻ đơn <img> kết hợp thuộc tính bắt buộc src (source) để chỉ ra đường dẫn tới tệp hình ảnh cần hiển thị.',
  },
  {
    id: 'p1-q19',
    originalNumber: 19,
    topic: 'Bài 11: Chèn tệp tin đa phương tiện',
    prompt:
      'Khi chèn hình ảnh bằng thẻ <img src="logo.png" alt="Logo trường" width="200">, tại sao lập trình viên thường chỉ thiết lập một thuộc tính width mà không đồng thời đặt giá trị cố định cho height?',
    options: [
      {
        id: 'A',
        text: 'Vì đặt cả hai thuộc tính sẽ gây lỗi không hiển thị ảnh trên trình duyệt.',
      },
      {
        id: 'B',
        text: 'Để trình duyệt tự động tính toán chiều cao height theo đúng tỉ lệ kích thước gốc, tránh làm méo ảnh.',
      },
      {
        id: 'C',
        text: 'Vì HTML5 không còn hỗ trợ thuộc tính height cho thẻ <img>.',
      },
      {
        id: 'D',
        text: 'Để giảm dung lượng tải của tệp ảnh trên máy chủ.',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'Khi chỉ khai báo width (hoặc chỉ height), trình duyệt tự động tính toán chiều còn lại theo đúng tỷ lệ khung hình gốc (aspect ratio) của bức ảnh, giúp ảnh không bị kéo dãn hay bóp méo.',
  },
  {
    id: 'p1-q20',
    originalNumber: 20,
    topic: 'Bài 12: Tạo biểu mẫu',
    prompt:
      'Khi thiết kế biểu mẫu (form) thu thập thông tin người dùng, trường hợp nào sau đây bắt buộc lập trình viên phải sử dụng phần tử <input type="radio"> thay vì <input type="checkbox">?',
    options: [
      {
        id: 'A',
        text: 'Cho phép người dùng chọn nhiều môn thể thao yêu thích cùng lúc.',
      },
      {
        id: 'B',
        text: 'Cho phép người dùng lựa chọn một và chỉ một giới tính duy nhất (Nam hoặc Nữ).',
      },
      {
        id: 'C',
        text: 'Nhập họ tên và địa chỉ email cá nhân.',
      },
      {
        id: 'D',
        text: 'Xác nhận đồng ý với các điều khoản bảo mật của hệ thống.',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'Nút radio (<input type="radio">) được thiết kế cho tình huống loại trừ nhau: chỉ được chọn duy nhất 1 phương án trong nhóm cùng thuộc tính name (ví dụ Giới tính: Nam hoặc Nữ). Checkbox dùng khi cho phép chọn nhiều mục hoặc xác nhận một điều khoản.',
  },
  {
    id: 'p1-q21',
    originalNumber: 21,
    topic: 'Bài 12: Tạo biểu mẫu',
    prompt:
      'Để liên kết một nhãn văn bản <label> với ô nhập liệu tương ứng trên biểu mẫu giúp khi người dùng nháy vào nhãn thì ô nhập liệu được kích hoạt, ta phải liên kết thông qua cặp thuộc tính nào?',
    options: [
      {
        id: 'A',
        text: 'Thuộc tính name của <label> trùng với thuộc tính name của <input>.',
      },
      {
        id: 'B',
        text: 'Thuộc tính for của <label> trùng với thuộc tính id của <input>.',
      },
      {
        id: 'C',
        text: 'Thuộc tính id của <label> trùng với thuộc tính for của <input>.',
      },
      {
        id: 'D',
        text: 'Thuộc tính class của <label> trùng với thuộc tính type của <input>.',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'Thuộc tính for của thẻ <label> phải có giá trị trùng khớp với thuộc tính id của thẻ <input> tương ứng (ví dụ <label for="email"> và <input id="email">).',
  },
  {
    id: 'p1-q22',
    originalNumber: 22,
    topic: 'Bài 12: Tạo biểu mẫu',
    prompt:
      'Một biểu mẫu khảo sát trực tuyến yêu cầu người tham gia chọn duy nhất 1 trong 3 mức đánh giá chất lượng: Tốt, Khá, Trung bình. Lập trình viên viết đoạn mã nào sau đây là chính xác nhất?',
    options: [
      {
        id: 'A',
        text: '<input type="radio" name="danhgia" value="tot"> Tốt <input type="radio" name="danhgia" value="kha"> Khá <input type="radio" name="danhgia" value="tb"> Trung bình',
      },
      {
        id: 'B',
        text: '<input type="radio" name="dg1" value="tot"> Tốt <input type="radio" name="dg2" value="kha"> Khá <input type="radio" name="dg3" value="tb"> Trung bình',
      },
      {
        id: 'C',
        text: '<input type="checkbox" name="danhgia" value="tot"> Tốt <input type="checkbox" name="danhgia" value="kha"> Khá <input type="checkbox" name="danhgia" value="tb"> Trung bình',
      },
      {
        id: 'D',
        text: '<input type="button" name="danhgia" value="tot"> Tốt <input type="button" name="danhgia" value="kha"> Khá',
      },
    ],
    correctOptionId: 'A',
    explanation:
      'Để các nút radio tạo thành một nhóm chỉ cho phép chọn duy nhất 1 phương án, tất cả các thẻ <input type="radio"> trong nhóm bắt buộc phải có chung thuộc tính name (ở đây là name="danhgia") và khác nhau ở giá trị value.',
  },
  {
    id: 'p1-q23',
    originalNumber: 23,
    topic: 'Bài 13 & 14: CSS cơ bản',
    prompt:
      'Cấu trúc tổng quát của một mẫu định dạng CSS cơ bản bao gồm hai thành phần chính nào?',
    options: [
      { id: 'A', text: 'Bộ chọn (selector) và vùng mô tả (declaration block).' },
      { id: 'B', text: 'Tên thẻ HTML và thuộc tính liên kết href.' },
      { id: 'C', text: 'Mã màu hex và thuộc tính phông chữ font-family.' },
      { id: 'D', text: 'Khối tiêu đề và khối nội dung trang.' },
    ],
    correctOptionId: 'A',
    explanation:
      'Một mẫu định dạng CSS (CSS rule) gồm 2 phần chính: Bộ chọn (selector – xác định phần tử HTML được áp dụng) và Vùng mô tả (declaration block – đặt trong cặp dấu { }, chứa các cặp thuộc tính: giá trị).',
  },
  {
    id: 'p1-q24',
    originalNumber: 24,
    topic: 'Bài 13 & 14: CSS cơ bản',
    prompt:
      'Trong CSS, thuộc tính nào sau đây được dùng để thiết lập phông chữ cho văn bản?',
    options: [
      { id: 'A', text: 'font-style.' },
      { id: 'B', text: 'font-weight.' },
      { id: 'C', text: 'font-family.' },
      { id: 'D', text: 'font-size.' },
    ],
    correctOptionId: 'C',
    explanation:
      'Thuộc tính font-family chọn phông chữ (ví dụ Arial, Times New Roman). Trong khi đó font-style chỉnh kiểu nghiêng, font-weight chỉnh độ đậm và font-size chỉnh cỡ chữ.',
  },
  {
    id: 'p1-q25',
    originalNumber: 25,
    topic: 'Bài 13 & 14: CSS cơ bản',
    prompt:
      "Trong một tệp CSS, một phần tử văn bản <p> vừa nhận quy tắc định dạng 'color: blue;' vừa nhận quy tắc 'color: red;' ở dòng lệnh tiếp theo (cùng áp dụng cho bộ chọn p). Theo nguyên tắc xếp tầng (Cascading) và thứ tự ưu tiên của CSS, phát biểu nào sau đây là đúng về màu sắc văn bản sẽ hiển thị?",
    options: [
      {
        id: 'A',
        text: 'Màu xanh dương (blue) vì quy tắc viết trước luôn có tính quyết định đầu tiên.',
      },
      {
        id: 'B',
        text: 'Màu đỏ (red) vì theo nguyên tắc xếp tầng, quy tắc xuất hiện sau cùng sẽ ghi đè quy tắc trước đó.',
      },
      {
        id: 'C',
        text: 'Màu đen mặc định vì trình duyệt xảy ra xung đột mã và tự động hủy bỏ cả hai định dạng.',
      },
      {
        id: 'D',
        text: 'Màu tím vì trình duyệt sẽ tự động pha trộn hai màu sắc với nhau.',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'Khi hai quy tắc có cùng độ ưu tiên (cùng bộ chọn p), theo nguyên tắc xếp tầng (Cascading), quy tắc khai báo sau cùng sẽ được áp dụng và ghi đè quy tắc khai báo trước đó, nên chữ hiển thị màu đỏ (red).',
  },
  {
    id: 'p1-q26',
    originalNumber: 26,
    topic: 'Bài 13 & 14: CSS cơ bản',
    prompt:
      'Phương thức thiết lập CSS nào dưới đây được đánh giá là tối ưu nhất khi thiết kế một website chuyên nghiệp gồm nhiều trang web liên kết với nhau?',
    options: [
      {
        id: 'A',
        text: 'CSS nội tuyến vì định dạng hiển thị ngay lập tức không cần tải tệp phụ.',
      },
      {
        id: 'B',
        text: 'CSS ngoài vì lưu thành tệp .css riêng biệt, giúp áp dụng đồng bộ mẫu cho toàn bộ các trang và dễ bảo trì.',
      },
      {
        id: 'C',
        text: 'CSS trong vì mã định dạng được đặt gọn gàng trong phần <head> của từng tệp.',
      },
      {
        id: 'D',
        text: 'Cả 3 phương thức có vai trò và hiệu năng giống hệt nhau.',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'CSS ngoài (External CSS) tách hoàn toàn mã định dạng sang tệp .css riêng và liên kết bằng thẻ <link>. Khi cần thay đổi giao diện cho hàng chục trang web, ta chỉ cần sửa tại một tệp .css duy nhất, đảm bảo tính đồng bộ và dễ bảo trì.',
  },
  {
    id: 'p1-q27',
    originalNumber: 27,
    topic: 'Bài 13 & 14: CSS cơ bản',
    prompt:
      "Cho cấu trúc thư mục website gồm: thư mục gốc 'mysite' chứa 'index.html', thư mục con 'styles' chứa 'main.css' và thư mục con 'pages' chứa 'about.html'. Để liên kết tệp định dạng 'main.css' vào trang 'about.html', câu lệnh đặt trong phần <head> của 'about.html' là:",
    options: [
      { id: 'A', text: '<link rel="stylesheet" href="styles/main.css">' },
      { id: 'B', text: '<link rel="stylesheet" href="../styles/main.css">' },
      { id: 'C', text: '<link rel="stylesheet" href="../../styles/main.css">' },
      { id: 'D', text: '<link rel="stylesheet" href="/main.css">' },
    ],
    correctOptionId: 'B',
    explanation:
      "Từ 'pages/about.html', ta cần đi lên 1 cấp về thư mục gốc 'mysite' bằng '../', sau đó đi vào thư mục 'styles' để trỏ tới 'main.css'. Do đó đường dẫn đúng là href=\"../styles/main.css\".",
  },
  {
    id: 'p1-q28',
    originalNumber: 28,
    topic: 'Bài 13 & 14: CSS cơ bản',
    prompt: 'Cho đoạn mã định dạng CSS sau:',
    codeSnippet: 'h1, h2, h3 { color: red; }',
    promptAfterCode: 'Đoạn mã trên thực hiện chức năng nào sau đây?',
    options: [
      {
        id: 'A',
        text: 'Báo lỗi cú pháp vì bộ chọn trong CSS chỉ được phép chứa duy nhất một thẻ HTML.',
      },
      {
        id: 'B',
        text: 'Thiết lập chữ màu đỏ cho tất cả các phần tử có thẻ h1, h2 và h3 trong trang web.',
      },
      {
        id: 'C',
        text: 'Thiết lập chữ màu đỏ cho phần tử h3 khi phần tử này nằm lồng bên trong phần tử h1 và h2.',
      },
      {
        id: 'D',
        text: 'Chỉ thiết lập chữ màu đỏ cho phần tử h1, các thẻ h2 và h3 vẫn hiển thị màu mặc định.',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'Dấu phẩy (,) trong bộ chọn CSS dùng để gom nhóm (grouping selectors), áp dụng chung một khối quy tắc định dạng cho tất cả các phần tử được liệt kê (h1, h2 và h3).',
  },
  {
    id: 'p1-q29',
    originalNumber: 29,
    topic: 'Bài 13 & 14: CSS cơ bản',
    prompt:
      'Để thiết lập kiểu chữ nghiêng cho văn bản, thuộc tính font-style nhận giá trị nào sau đây?',
    options: [
      { id: 'A', text: 'bold' },
      { id: 'B', text: 'italics' },
      { id: 'C', text: 'underline' },
      { id: 'D', text: 'justify' },
    ],
    correctOptionId: 'B',
    explanation:
      'Thuộc tính font-style dùng để đặt kiểu chữ nghiêng (lưu ý: trong cú pháp chuẩn CSS giá trị viết chính xác là "italic"; trong đề cương ôn tập phương án B ghi "italics" là đáp án đúng). Các giá trị còn lại thuộc về font-weight (bold), text-decoration (underline) và text-align (justify).',
  },
  {
    id: 'p1-q30',
    originalNumber: 30,
    topic: 'Bài 13 & 14: CSS cơ bản',
    prompt: 'Cho đoạn mã CSS sau:',
    codeSnippet: `body { color: black; font-family: sans-serif; }
h1 { color: blue; }
.tieude { color: red !important; }
#main-title { color: green; }`,
    promptAfterCode:
      "Áp dụng cho thẻ HTML: <h1 id=\"main-title\" class=\"tieude\">Chào mừng</h1>. Văn bản 'Chào mừng' sẽ hiển thị với màu sắc gì?",
    options: [
      { id: 'A', text: 'Màu đen (black).' },
      { id: 'B', text: 'Màu xanh lam (blue).' },
      { id: 'C', text: 'Màu xanh lá cây (green).' },
      { id: 'D', text: 'Màu đỏ (red).' },
    ],
    correctOptionId: 'D',
    explanation:
      'Bình thường bộ chọn id (#main-title) ưu tiên cao hơn class (.tieude) và thẻ (h1). Tuy nhiên, quy tắc .tieude { color: red !important; } có chứa từ khóa !important – từ khóa có mức độ ưu tiên cao nhất trong CSS, nên văn bản hiển thị màu đỏ (red).',
  },
];

export const PART2_QUESTIONS: TrueFalseQuestion[] = [
  {
    id: 'p2-q1',
    originalNumber: 1,
    topic: 'Bài 8 & 9: Văn bản, danh sách và bảng HTML',
    context:
      'Khi tìm hiểu về các thẻ định dạng văn bản, danh sách và bảng biểu dữ liệu để xây dựng nội dung trang web bằng ngôn ngữ HTML, một nhóm học sinh đưa ra một số nhận định như sau:',
    statements: [
      {
        key: 'a',
        level: 'Nhận biết',
        text: 'Thẻ <p> được dùng để định dạng một đoạn văn bản trong HTML; trình duyệt web sẽ tự động bổ sung một khoảng trống nhỏ ở trước và sau mỗi phần tử đoạn văn.',
        isTrue: true,
        explanation:
          'ĐÚNG. Thẻ <p> (paragraph) định nghĩa đoạn văn bản và trình duyệt mặc định thêm lề (margin) phía trên và phía dưới đoạn văn để tách biệt rõ ràng.',
      },
      {
        key: 'b',
        level: 'Nhận biết',
        text: 'Thẻ <ul> được dùng để thiết lập danh sách có thứ tự được tự động đánh số từ 1 trở đi, còn thẻ <ol> được dùng để tạo danh sách không có thứ tự với các ký hiệu dấu đầu dòng.',
        isTrue: false,
        explanation:
          'SAI. Nhận định này bị đảo ngược: <ol> (Ordered List) mới là danh sách có thứ tự đánh số, còn <ul> (Unordered List) là danh sách không có thứ tự dùng ký hiệu dấu đầu dòng.',
      },
      {
        key: 'c',
        level: 'Thông hiểu',
        text: 'Để tạo một danh sách có thứ tự gồm các mục con được đánh số La Mã in thường và bắt đầu đánh số từ giá trị 3 (hiển thị là iii, iv, v...), lập trình viên có thể khai báo cú pháp thẻ là <ol type="i" start="3">.',
        isTrue: true,
        explanation:
          'ĐÚNG. Thuộc tính type="i" chọn chữ số La Mã viết thường (i, ii, iii, iv...) và thuộc tính start luôn nhận số nguyên dương (start="3" tương ứng bắt đầu từ iii).',
      },
      {
        key: 'd',
        level: 'Vận dụng',
        text: 'Trong cấu trúc bảng dữ liệu HTML, để tạo một ô tiêu đề có kích thước chiếm diện tích của 2 hàng và 3 cột kề nhau, ta chỉ cần khai báo một ô duy nhất là <th rowspan="2" colspan="3">Nội dung</th> và đồng thời phải bỏ bớt các ô <th> hoặc <td> tương ứng bị chiếm chỗ ở hàng hiện tại và hàng kế tiếp.',
        isTrue: true,
        explanation:
          'ĐÚNG. Có thể kết hợp đồng thời rowspan="2" và colspan="3" trên cùng một ô <th>, đồng thời phải lược bỏ các ô bị gộp ở hàng hiện tại và hàng kế tiếp để bảng không bị lệch cột.',
      },
    ],
  },
  {
    id: 'p2-q2',
    originalNumber: 2,
    topic: 'Bài 10 & 11: Siêu liên kết và đa phương tiện',
    context:
      'Khi thực hành thiết lập siêu liên kết điều hướng và tích hợp các tệp đa phương tiện, khung nội tuyến vào trang web cá nhân, một số ý kiến được trao đổi như sau:',
    statements: [
      {
        key: 'a',
        level: 'Nhận biết',
        text: 'Thẻ <a> sử dụng thuộc tính bắt buộc href để xác định địa chỉ đích (URL hoặc đường dẫn tương đối) của tài liệu mà liên kết sẽ trỏ tới khi người dùng nhấp chọn.',
        isTrue: true,
        explanation:
          'ĐÚNG. Thuộc tính href (Hypertext Reference) xác định đường dẫn đích của siêu liên kết trong thẻ <a>.',
      },
      {
        key: 'b',
        level: 'Nhận biết',
        text: 'Thẻ <img> là thẻ đôi có thẻ đóng </img> đi kèm, trong đó thuộc tính alt có chức năng bắt buộc quy định chú thích hiển thị ở chân ảnh.',
        isTrue: false,
        explanation:
          'SAI. Thẻ <img> là thẻ đơn (không có thẻ đóng </img>), và thuộc tính alt dùng để hiển thị văn bản thay thế khi ảnh bị lỗi không tải được (hoặc hỗ trợ trình đọc màn hình), không phải chú thích hiển thị ở chân ảnh.',
      },
      {
        key: 'c',
        level: 'Thông hiểu',
        text: 'Để tạo một siêu liên kết giúp người dùng di chuyển nhanh tới một vị trí xác định ngay trong cùng một trang web, ta gán thuộc tính id cho phần tử đích (ví dụ id="lienhe") và viết đường dẫn nguồn là <a href="#lienhe">Liên hệ</a>.',
        isTrue: true,
        explanation:
          'ĐÚNG. Liên kết nội bộ trong cùng trang web (anchor link) sử dụng thuộc tính id cho phần tử đích và ký hiệu # theo sau bởi giá trị id trong href.',
      },
      {
        key: 'd',
        level: 'Vận dụng',
        text: 'Trong HTML5, khi sử dụng thẻ <video src="clip.mp4" width="400" controls autoplay></video>, nếu không bổ sung thêm thuộc tính muted thì trên hầu hết các trình duyệt hiện đại, tính năng tự động phát video có tiếng (autoplay) sẽ bị chặn lại nhằm bảo vệ trải nghiệm người dùng.',
        isTrue: true,
        explanation:
          'ĐÚNG. Các trình duyệt hiện đại (Chrome, Edge, Safari, Firefox) mặc định chặn tự động phát video có âm thanh để tránh gây phiền nhiễu; muốn autoplay hoạt động ổn định cần bổ sung thuộc tính muted.',
      },
    ],
  },
  {
    id: 'p2-q3',
    originalNumber: 3,
    topic: 'Bài 12: Tạo biểu mẫu (Form)',
    context:
      'Trong quá trình xây dựng một biểu mẫu (form) trên website của trường để học sinh đăng ký tham gia các câu lạc bộ ngoại khóa, các bạn học sinh đã đưa ra các phát biểu sau:',
    statements: [
      {
        key: 'a',
        level: 'Nhận biết',
        text: 'Phần tử <form> đóng vai trò là một thùng chứa (container) bao bọc toàn bộ các phần tử nhập dữ liệu, nhãn và nút điều khiển của biểu mẫu trên trang web.',
        isTrue: true,
        explanation:
          'ĐÚNG. Cặp thẻ <form>...</form> đóng vai trò khung chứa tất cả các thành phần nhập liệu (<input>, <textarea>, <select>, <label>, <button>...) của biểu mẫu.',
      },
      {
        key: 'b',
        level: 'Nhận biết',
        text: 'Phần tử <input type="password"> có tính năng tự động mã hóa dữ liệu thành các thuật toán mật mã cấp cao trước khi truyền qua mạng nhằm ngăn chặn hoàn toàn việc dữ liệu bị đánh cắp.',
        isTrue: false,
        explanation:
          'SAI. Thẻ <input type="password"> chỉ che giấu các ký tự hiển thị trên màn hình bằng dấu chấm tròn hoặc dấu sao (*) để tránh người đứng cạnh nhìn thấy; việc mã hóa dữ liệu truyền trên mạng do giao thức HTTPS/TLS đảm nhiệm.',
      },
      {
        key: 'c',
        level: 'Thông hiểu',
        text: "Khi sử dụng thẻ <label for=\"hoten\">Họ và tên:</label> kết hợp với ô nhập liệu <input id=\"hoten\" type=\"text\">, nếu người dùng nhấp chuột vào dòng chữ nhãn 'Họ và tên:' thì con trỏ soạn thảo sẽ tự động kích hoạt vào trong ô nhập liệu tương ứng.",
        isTrue: true,
        explanation:
          'ĐÚNG. Nhờ thuộc tính for="hoten" khớp với id="hoten", người dùng nhấp vào nhãn văn bản sẽ tự động đưa con trỏ (focus) vào ô nhập liệu tương ứng.',
      },
      {
        key: 'd',
        level: 'Vận dụng',
        text: 'Để thu thập thông tin về sở thích của học sinh (cho phép mỗi học sinh được tích chọn cùng lúc nhiều môn như Bóng đá, Bóng chuyền, Bơi lội), ta cần sử dụng các phần tử <input type="checkbox"> có cùng thuộc tính name nhưng khác nhau ở thuộc tính value.',
        isTrue: true,
        explanation:
          'ĐÚNG. Checkbox cho phép chọn nhiều giá trị cùng lúc; các ô cùng nhóm sở thích chia sẻ chung thuộc tính name và phân biệt nhau bởi thuộc tính value.',
      },
    ],
  },
  {
    id: 'p2-q4',
    originalNumber: 4,
    topic: 'Bài 13 & 14: Vai trò và quy tắc ưu tiên CSS',
    context:
      'Khi tìm hiểu về vai trò của CSS trong việc định dạng giao diện trang web và cách thức áp dụng các mẫu định dạng, một số nhận định được ghi nhận như sau:',
    statements: [
      {
        key: 'a',
        level: 'Nhận biết',
        text: 'CSS là viết tắt của Cascading Style Sheets, có vai trò hỗ trợ tách biệt nội dung trang web (được viết bằng HTML) khỏi cách thức trình bày giao diện (màu sắc, phông chữ, bố cục).',
        isTrue: true,
        explanation:
          'ĐÚNG. Vai trò cốt lõi của CSS (Cascading Style Sheets) là tách biệt phần nội dung cấu trúc (HTML) với phần định dạng trình bày giao diện.',
      },
      {
        key: 'b',
        level: 'Nhận biết',
        text: 'Có 3 cách thiết lập định dạng CSS gồm: CSS trong (Internal CSS), CSS ngoài (External CSS) và CSS nội tuyến (Inline CSS).',
        isTrue: true,
        explanation:
          'ĐÚNG. Ba phương thức thiết lập CSS phổ biến gồm CSS ngoài (tệp .css dùng <link>), CSS trong (thẻ <style> trong <head>) và CSS nội tuyến (thuộc tính style trên thẻ HTML).',
      },
      {
        key: 'c',
        level: 'Thông hiểu',
        text: 'Trong CSS, thuộc tính text-align: justify; có tác dụng căn đều các dòng văn bản về cả hai lề trái và phải của khối chứa.',
        isTrue: true,
        explanation:
          'ĐÚNG. Giá trị justify của thuộc tính text-align giãn khoảng trắng giữa các từ để căn thẳng cả hai lề trái và phải của đoạn văn bản.',
      },
      {
        key: 'd',
        level: 'Vận dụng',
        text: "Cho đoạn mã CSS: 'p { color: blue; } p { color: red !important; } #intro { color: green; }'. Khi áp dụng cho thẻ '<p id=\"intro\">Tin học 12</p>', đoạn văn này sẽ có chữ màu xanh lá cây (green) vì bộ chọn định danh #intro luôn có độ ưu tiên cao hơn bộ chọn phần tử p.",
        isTrue: false,
        explanation:
          'SAI. Mặc dù bộ chọn #intro có độ ưu tiên cao hơn bộ chọn p thông thường, nhưng quy tắc p { color: red !important; } chứa từ khóa !important nên luôn giành quyền ưu tiên cao nhất. Kết quả đoạn văn có màu đỏ (red), không phải xanh lá cây.',
      },
    ],
  },
  {
    id: 'p2-q5',
    originalNumber: 5,
    topic: 'Bài 9: Phân tích mã danh sách & bảng HTML',
    context:
      'Trong giờ thực hành Tin học, học sinh An viết đoạn mã HTML để trình bày danh sách các nhóm dự án và bảng lịch báo cáo tiến độ như sau:',
    codeSnippet: `<ol type="A" start="2">
  <li>Nhóm Truyền thông</li>
  <li>Nhóm Kĩ thuật</li>
</ol>
<table border="1">
  <caption>Lịch báo cáo dự án</caption>
  <tr><th rowspan="2">Buổi</th><th colspan="2">Nội dung</th></tr>
  <tr><td>Thuyết trình</td><td>Demo sản phẩm</td></tr>
  <tr><td>Thứ Tư</td><td>Nhóm B</td><td>Nhóm C</td></tr>
</table>`,
    statements: [
      {
        key: 'a',
        level: 'Nhận biết',
        text: 'Cặp thẻ <caption>Lịch báo cáo dự án</caption> dùng để tạo tiêu đề cho bảng và được đặt ngay sau thẻ mở <table>.',
        isTrue: true,
        explanation:
          'ĐÚNG. Thẻ <caption> định nghĩa tiêu đề của bảng và theo chuẩn HTML phải đặt ngay bên trong sau thẻ mở <table>.',
      },
      {
        key: 'b',
        level: 'Nhận biết',
        text: 'Bảng trên được cấu tạo từ 3 hàng (<tr>) và khi hiển thị trên trình duyệt sẽ có 3 cột dữ liệu.',
        isTrue: true,
        explanation:
          'ĐÚNG. Bảng có 3 cặp thẻ <tr> tương ứng 3 hàng; ở hàng 1 ô "Buổi" chiếm 1 cột và ô "Nội dung" có colspan="2" chiếm 2 cột (tổng 3 cột), khớp với 3 ô <td> ở hàng cuối cùng.',
      },
      {
        key: 'c',
        level: 'Thông hiểu',
        text: "Danh sách <ol> trong đoạn mã trên sẽ hiển thị hai mục được đánh thứ tự lần lượt là: 'B. Nhóm Truyền thông' và 'C. Nhóm Kĩ thuật'.",
        isTrue: true,
        explanation:
          'ĐÚNG. type="A" đánh chữ cái in hoa (A, B, C...) và start="2" bắt đầu từ chữ cái thứ 2 là B, tiếp theo là C.',
      },
      {
        key: 'd',
        level: 'Vận dụng',
        text: "Nếu muốn bổ sung thêm một hàng dữ liệu cho Thứ Năm mà ô 'Thứ Năm' gộp chung cả hai cột nội dung (Thuyết trình và Demo) cho Nhóm D, ta viết: <tr><td>Thứ Năm</td><td rowspan=\"2\">Nhóm D</td></tr>.",
        isTrue: false,
        explanation:
          'SAI. Để gộp chung 2 cột theo chiều ngang trên cùng một hàng phải dùng thuộc tính colspan="2" (không phải rowspan="2" vốn dùng để gộp theo chiều dọc). Mã đúng phải là <tr><td>Thứ Năm</td><td colspan="2">Nhóm D</td></tr>.',
      },
    ],
  },
  {
    id: 'p2-q6',
    originalNumber: 6,
    topic: 'Bài 10 & 11: Đường dẫn tương đối và liên kết ảnh',
    context:
      "Một nhóm học sinh thiết kế website trường học với cấu trúc: thư mục gốc 'website' chứa 'index.html', 'gioithieu.html', thư mục con 'images' chứa 'logo.png' và thư mục con 'tintuc' chứa 'hoatdong.html'. Các bạn đưa ra các nhận định sau:",
    statements: [
      {
        key: 'a',
        level: 'Nhận biết',
        text: 'Thẻ <a> trong HTML được sử dụng để tạo siêu liên kết, trong đó thuộc tính href xác định địa chỉ tài nguyên đích.',
        isTrue: true,
        explanation:
          'ĐÚNG. Thẻ <a> kết hợp thuộc tính href dùng để khai báo siêu liên kết trỏ tới địa chỉ tài nguyên đích.',
      },
      {
        key: 'b',
        level: 'Nhận biết',
        text: 'Liên kết từ trang index.html tới trang gioithieu.html ở cùng thư mục được viết là <a href="gioithieu.html">Giới thiệu</a> và đây là ví dụ về đường dẫn tuyệt đối.',
        isTrue: false,
        explanation:
          'SAI. Địa chỉ "gioithieu.html" không chứa giao thức (http://, https://) và tên miền nên đây là đường dẫn tương đối, không phải đường dẫn tuyệt đối.',
      },
      {
        key: 'c',
        level: 'Thông hiểu',
        text: 'Để tạo liên kết từ trang hoatdong.html (nằm trong thư mục con tintuc) quay trở về trang chủ index.html ở thư mục gốc, ta sử dụng đường dẫn tương đối href="../index.html".',
        isTrue: true,
        explanation:
          'ĐÚNG. Ký hiệu "../" đi ngược từ thư mục con tintuc lên thư mục cha website rồi trỏ vào tệp index.html.',
      },
      {
        key: 'd',
        level: 'Vận dụng',
        text: 'Để chèn ảnh logo.png vào trang hoatdong.html sao cho khi nháy chuột vào ảnh đó sẽ mở trang chủ index.html, ta viết: <a href="../index.html"><img src="../images/logo.png" alt="Logo trường"></a>.',
        isTrue: true,
        explanation:
          'ĐÚNG. Từ tintuc/hoatdong.html, đi lên thư mục gốc website rồi trỏ tới index.html (../index.html) và vào thư mục images lấy logo.png (../images/logo.png), đồng thời bọc thẻ <img> bên trong thẻ <a>.',
      },
    ],
  },
];

const normalizeSpace = (s: string) => s.replace(/\s+/g, ' ').trim();

export const PART3_QUESTIONS: PracticalQuestion[] = [
  {
    id: 'p3-q1',
    originalNumber: 1,
    topic: 'Bài 9: Tạo bảng dữ liệu HTML',
    title: 'Tạo bảng dữ liệu 2 hàng × 2 cột',
    prompt:
      'Trong phần <body> của tệp baikthk1_ten_lop.html, em hãy viết đoạn mã HTML để tạo một bảng dữ liệu đơn giản gồm 2 hàng và 2 cột (chỉ sử dụng thẻ <table>, không cần khai báo thuộc tính đường viền border) như sau:',
    requirements: [
      'Hàng 1 (hàng tiêu đề): Gồm 2 ô "Tên hàng" và "Số lượng".',
      'Hàng 2 (hàng dữ liệu): Gồm 2 ô "Bút bi" và "15".',
    ],
    codeType: 'html',
    placeholder: `<table>\n  <tr>\n    <th>...</th>\n  </tr>\n</table>`,
    quickSnippets: ['<table>', '</table>', '<tr>', '</tr>', '<th></th>', '<td></td>'],
    modelSolution: `<table>
  <tr>
    <th>Tên hàng</th>
    <th>Số lượng</th>
  </tr>
  <tr>
    <td>Bút bi</td>
    <td>15</td>
  </tr>
</table>`,
    explanation:
      'Sử dụng cặp thẻ <table>...</table> để tạo khung bảng. Hàng 1 là hàng tiêu đề nên dùng <tr> chứa 2 ô tiêu đề <th>Tên hàng</th> và <th>Số lượng</th>. Hàng 2 là hàng dữ liệu dùng <tr> chứa 2 ô dữ liệu <td>Bút bi</td> và <td>15</td>.',
    checks: [
      {
        id: 'c1-table',
        label: 'Có cặp thẻ mở và đóng <table>...</table>',
        test: (code) => /<table\b[^>]*>[\s\S]*<\/table>/i.test(code),
      },
      {
        id: 'c1-rows',
        label: 'Có đủ 2 hàng <tr>...</tr>',
        test: (code) => (code.match(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi) || []).length >= 2,
      },
      {
        id: 'c1-headers',
        label: 'Hàng tiêu đề có 2 ô <th> chứa "Tên hàng" và "Số lượng"',
        test: (code) => {
          const clean = normalizeSpace(code);
          return (
            /<th\b[^>]*>\s*Tên hàng\s*<\/th>/i.test(clean) &&
            /<th\b[^>]*>\s*Số lượng\s*<\/th>/i.test(clean)
          );
        },
      },
      {
        id: 'c1-data',
        label: 'Hàng dữ liệu có 2 ô <td> chứa "Bút bi" và "15"',
        test: (code) => {
          const clean = normalizeSpace(code);
          return (
            /<td\b[^>]*>\s*Bút bi\s*<\/td>/i.test(clean) &&
            /<td\b[^>]*>\s*15\s*<\/td>/i.test(clean)
          );
        },
      },
    ],
  },
  {
    id: 'p3-q2',
    originalNumber: 2,
    topic: 'Bài 12: Tạo biểu mẫu HTML',
    title: 'Tạo biểu mẫu (Form) đăng ký đơn giản',
    prompt:
      'Tiếp tục trong phần <body> (ngay phía dưới bảng ở Câu 1), em hãy viết đoạn mã HTML để tạo một biểu mẫu (Form) đăng nhập/đăng ký đơn giản gồm các thành phần sau:',
    requirements: [
      'Cặp thẻ mở và thẻ đóng của biểu mẫu.',
      'Một ô nhập Họ và tên.',
      'Một ô nhập Email.',
      'Một nút bấm gửi dữ liệu Đăng ký.',
    ],
    codeType: 'html',
    placeholder: `<form>\n  <p>Họ tên: <input type="text" name="hoten"></p>\n  ...\n</form>`,
    quickSnippets: [
      '<form>',
      '</form>',
      '<input type="text" name="hoten">',
      '<input type="email" name="email">',
      '<input type="submit" value="Đăng ký">',
    ],
    modelSolution: `<form>
  <p>Họ tên: <input type="text" name="hoten"></p>
  <p>Email: <input type="email" name="email"></p>
  <p><input type="submit" value="Đăng ký"></p>
</form>`,
    explanation:
      'Biểu mẫu được bao bởi cặp thẻ <form>...</form>. Ô nhập Họ tên sử dụng <input type="text">, ô nhập Email dùng <input type="email"> (để trình duyệt kiểm tra định dạng email) và nút gửi dữ liệu dùng <input type="submit" value="Đăng ký"> (hoặc <button type="submit">Đăng ký</button>).',
    checks: [
      {
        id: 'c2-form',
        label: 'Có cặp thẻ mở và đóng biểu mẫu <form>...</form>',
        test: (code) => /<form\b[^>]*>[\s\S]*<\/form>/i.test(code),
      },
      {
        id: 'c2-text',
        label: 'Có ô nhập Họ tên (<input type="text"...>)',
        test: (code) =>
          /<input\b[^>]*type\s*=\s*["']text["'][^>]*>/i.test(code),
      },
      {
        id: 'c2-email',
        label: 'Có ô nhập Email (<input type="email"...>)',
        test: (code) =>
          /<input\b[^>]*type\s*=\s*["']email["'][^>]*>/i.test(code),
      },
      {
        id: 'c2-submit',
        label: 'Có nút gửi dữ liệu "Đăng ký" (type="submit")',
        test: (code) =>
          (/<input\b[^>]*type\s*=\s*["']submit["'][^>]*>/i.test(code) ||
            /<button\b[^>]*type\s*=\s*["']submit["'][^>]*>[\s\S]*?<\/button>/i.test(code) ||
            /<button\b[^>]*>[\s\S]*?Đăng ký[\s\S]*?<\/button>/i.test(code)) &&
          /Đăng ký/i.test(code),
      },
    ],
  },
  {
    id: 'p3-q3',
    originalNumber: 3,
    topic: 'Bài 13 & 14: Định dạng bảng bằng CSS',
    title: 'Viết CSS định dạng đường viền và căn lề bảng (1,0 điểm)',
    prompt:
      'Trong phần <head> của tệp baikthk1_ten_lop.html, em hãy sử dụng cặp thẻ <style>...</style> để viết các quy tắc định dạng CSS cho bảng dữ liệu đã tạo ở Câu 1 theo các yêu cầu sau:',
    requirements: [
      'Thiết lập đường viền nét liền 1px màu đen cho bảng và tất cả các ô trong bảng.',
      'Gộp các đường viền liền kề của bảng thành đường viền đơn.',
      'Căn phải văn bản cho các ô dữ liệu.',
    ],
    codeType: 'css',
    placeholder: `<style>\n  table, th, td {\n    ...\n  }\n</style>`,
    quickSnippets: [
      '<style>',
      '</style>',
      'border: 1px solid black;',
      'border-collapse: collapse;',
      'text-align: right;',
    ],
    previewBaseHtml: `<table>
  <tr>
    <th>Tên hàng</th>
    <th>Số lượng</th>
  </tr>
  <tr>
    <td>Bút bi</td>
    <td>15</td>
  </tr>
</table>`,
    modelSolution: `<style>
  table, th, td {
    border: 1px solid black;
  }
  table {
    border-collapse: collapse;
  }
  td {
    text-align: right;
  }
</style>`,
    explanation:
      'Dùng bộ chọn nhóm table, th, td với border: 1px solid black; để tạo viền đen nét liền 1px cho bảng và mọi ô. Thuộc tính border-collapse: collapse; trên table giúp gộp viền đôi thành đường viền đơn gọn gàng. Cuối cùng, bộ chọn td với text-align: right; căn phải nội dung các ô dữ liệu.',
    checks: [
      {
        id: 'c3-style',
        label: 'Đặt mã CSS trong cặp thẻ <style>...</style>',
        test: (code) => /<style\b[^>]*>[\s\S]*<\/style>/i.test(code),
      },
      {
        id: 'c3-border',
        label: 'Thiết lập border: 1px solid black cho table, th, td',
        test: (code) =>
          /table/i.test(code) &&
          /\bth\b/i.test(code) &&
          /\btd\b/i.test(code) &&
          /border\s*:\s*1px\s+solid\s+(black|#000|#000000)/i.test(code),
      },
      {
        id: 'c3-collapse',
        label: 'Gộp viền đơn với border-collapse: collapse;',
        test: (code) => /border-collapse\s*:\s*collapse/i.test(code),
      },
      {
        id: 'c3-align',
        label: 'Căn phải các ô dữ liệu (td { text-align: right; })',
        test: (code) => /td\b[^{]*\{[^}]*text-align\s*:\s*right/i.test(code),
      },
    ],
  },
  {
    id: 'p3-q4',
    originalNumber: 4,
    topic: 'Bài 9: Tạo danh sách HTML',
    title: 'Tạo danh sách không có thứ tự gồm 3 món yêu thích',
    prompt:
      'Trong phần <body> của tệp baikthk1_ten_lop.html, em hãy viết đoạn mã HTML để tạo một danh sách không có thứ tự liệt kê 3 món yêu thích gồm:',
    requirements: [
      'Mục 1: "Trái cây"',
      'Mục 2: "Sinh tố"',
      'Mục 3: "Trà sữa"',
    ],
    codeType: 'html',
    placeholder: `<ul>\n  <li>...</li>\n</ul>`,
    quickSnippets: ['<ul>', '</ul>', '<li></li>'],
    modelSolution: `<ul>
  <li>Trái cây</li>
  <li>Sinh tố</li>
  <li>Trà sữa</li>
</ul>`,
    explanation:
      'Danh sách không có thứ tự được khai báo bằng cặp thẻ <ul>...</ul> (Unordered List). Mỗi mục bên trong danh sách đặt trong một cặp thẻ <li>...</li> tương ứng với 3 món đã cho.',
    checks: [
      {
        id: 'c4-ul',
        label: 'Sử dụng cặp thẻ <ul>...</ul> cho danh sách không thứ tự',
        test: (code) => /<ul\b[^>]*>[\s\S]*<\/ul>/i.test(code),
      },
      {
        id: 'c4-item1',
        label: 'Có mục <li>Trái cây</li>',
        test: (code) => /<li\b[^>]*>\s*Trái cây\s*<\/li>/i.test(normalizeSpace(code)),
      },
      {
        id: 'c4-item2',
        label: 'Có mục <li>Sinh tố</li>',
        test: (code) => /<li\b[^>]*>\s*Sinh tố\s*<\/li>/i.test(normalizeSpace(code)),
      },
      {
        id: 'c4-item3',
        label: 'Có mục <li>Trà sữa</li>',
        test: (code) => /<li\b[^>]*>\s*Trà sữa\s*<\/li>/i.test(normalizeSpace(code)),
      },
    ],
  },
  {
    id: 'p3-q5',
    originalNumber: 5,
    topic: 'Bài 10 & 11: Chèn ảnh, liên kết và âm thanh',
    title: 'Chèn hình ảnh, siêu liên kết ngoài và âm thanh MP3',
    prompt:
      'Tiếp tục trong phần <body> (ngay phía dưới danh sách ở Câu 4), em hãy viết đoạn mã HTML theo các yêu cầu sau:',
    requirements: [
      'Chèn hình ảnh logo có tên “logo.png”, nằm trong thư mục chứa trang web hiện tại, có văn bản thay thế là “Logo Trường THPT X” và độ rộng là 300px.',
      'Tạo một liên kết ngoài dẫn đến trang “https://hcmue.edu.vn” với nội dung hiển thị là “Trang thông tin Trường ĐHSP TP.HCM”.',
      'Chèn một tệp bài hát (dạng mp3) có tên “BaiHocDauTien.mp3”, nằm trong thư mục chứa trang web hiện tại, hiển thị bảng điều khiển phát nhạc.',
    ],
    codeType: 'html',
    placeholder: `<img src="logo.png" alt="..." width="300">\n<p><a href="...">...</a></p>\n<audio src="..." controls></audio>`,
    quickSnippets: [
      '<img src="logo.png" alt="Logo Trường THPT X" width="300">',
      '<a href="https://hcmue.edu.vn">Trang thông tin Trường ĐHSP TP.HCM</a>',
      '<audio src="BaiHocDauTien.mp3" controls></audio>',
    ],
    modelSolution: `<img src="logo.png" alt="Logo Trường THPT X" width="300">
<p><a href="https://hcmue.edu.vn">Trang thông tin Trường ĐHSP TP.HCM</a></p>
<audio src="BaiHocDauTien.mp3" controls></audio>`,
    explanation:
      'Thẻ đơn <img> dùng src="logo.png" (cùng thư mục), alt="Logo Trường THPT X" và width="300". Liên kết ngoài dùng thẻ <a> với href="https://hcmue.edu.vn". Tệp âm thanh dùng thẻ <audio> có src="BaiHocDauTien.mp3" (hoặc thẻ <source> bên trong) và bắt buộc có thuộc tính controls để hiện thanh điều khiển phát nhạc.',
    checks: [
      {
        id: 'c5-img',
        label: 'Chèn <img src="logo.png" alt="Logo Trường THPT X" width="300">',
        test: (code) =>
          /<img\b[^>]*src\s*=\s*["']logo\.png["'][^>]*>/i.test(code) &&
          /alt\s*=\s*["']Logo Trường THPT X["']/i.test(code) &&
          /width\s*=\s*["']300(px)?["']/i.test(code),
      },
      {
        id: 'c5-link',
        label: 'Tạo liên kết <a> tới https://hcmue.edu.vn với nhãn đúng yêu cầu',
        test: (code) =>
          /<a\b[^>]*href\s*=\s*["']https:\/\/hcmue\.edu\.vn\/?["'][^>]*>[\s\S]*?Trang thông tin Trường ĐHSP TP\.HCM[\s\S]*?<\/a>/i.test(
            normalizeSpace(code)
          ),
      },
      {
        id: 'c5-audio',
        label: 'Chèn <audio> cho tệp BaiHocDauTien.mp3 có thuộc tính controls',
        test: (code) =>
          /<audio\b[^>]*controls[^>]*>[\s\S]*?<\/audio>/i.test(code) &&
          /BaiHocDauTien\.mp3/i.test(code),
      },
    ],
  },
  {
    id: 'p3-q6',
    originalNumber: 6,
    topic: 'Bài 13 & 14: Định dạng danh sách bằng CSS',
    title: 'Viết CSS định dạng ký hiệu đầu dòng, màu sắc và kiểu chữ danh sách',
    prompt:
      'Trong phần <head> của tệp baikthk1_ten_lop.html, em hãy sử dụng cặp thẻ <style>...</style> để viết các quy tắc định dạng CSS cho danh sách đã tạo ở Câu 4 theo các yêu cầu sau:',
    requirements: [
      'Đổi ký hiệu dấu đầu dòng của danh sách từ dạng hình tròn mặc định sang dạng hình vuông.',
      'Thiết lập màu chữ cho các mục trong danh sách là màu đỏ.',
      'Thiết lập cỡ chữ cho các mục trong danh sách là 20px.',
      'Thiết lập kiểu chữ in nghiêng cho các mục trong danh sách.',
    ],
    codeType: 'css',
    placeholder: `<style>\n  ul {\n    ...\n  }\n  li {\n    ...\n  }\n</style>`,
    quickSnippets: [
      '<style>',
      '</style>',
      'list-style-type: square;',
      'color: red;',
      'font-size: 20px;',
      'font-style: italic;',
    ],
    previewBaseHtml: `<ul>
  <li>Trái cây</li>
  <li>Sinh tố</li>
  <li>Trà sữa</li>
</ul>`,
    modelSolution: `<style>
  ul {
    list-style-type: square;
  }
  li {
    color: red;
    font-size: 20px;
    font-style: italic;
  }
</style>`,
    explanation:
      'Sử dụng thuộc tính list-style-type: square; cho bộ chọn ul (hoặc li) để đổi dấu đầu dòng sang hình vuông. Với các mục trong danh sách (li), áp dụng color: red; (màu chữ đỏ), font-size: 20px; (cỡ chữ 20px) và font-style: italic; (chữ in nghiêng).',
    checks: [
      {
        id: 'c6-style',
        label: 'Đặt mã CSS trong cặp thẻ <style>...</style>',
        test: (code) => /<style\b[^>]*>[\s\S]*<\/style>/i.test(code),
      },
      {
        id: 'c6-square',
        label: 'Đổi ký hiệu đầu dòng sang hình vuông (list-style-type: square;)',
        test: (code) => /list-style(-type)?\s*:\s*square/i.test(code),
      },
      {
        id: 'c6-color',
        label: 'Màu chữ mục danh sách là màu đỏ (color: red;)',
        test: (code) => /color\s*:\s*(red|#f00|#ff0000)/i.test(code),
      },
      {
        id: 'c6-size-italic',
        label: 'Cỡ chữ 20px (font-size: 20px;) và in nghiêng (font-style: italic;)',
        test: (code) =>
          /font-size\s*:\s*20px/i.test(code) &&
          /font-style\s*:\s*italic/i.test(code),
      },
    ],
  },
];
