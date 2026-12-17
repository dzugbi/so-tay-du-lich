// Du lieu mau cua chuyen di. File nay CONG KHAI khi dua len mang:
// KHONG ghi so ho chieu, ma dat cho, so the, so dien thoai rieng vao day.
const SEED = {
  version: 5,
  trip: { name: 'Thượng Hải, Hàng Châu', start: '2027-02-16', end: '2027-02-21' },
  rate: 3791, // Vietcombank ban ra 11/12/2026: 3.791,30 d (bai DNSE). Tu sua trong app.
  rateNote: 'Vietcombank bán ra ngày 11/12/2026, theo DNSE',

  names: { '2027-02-16': 'Đến Thượng Hải', '2027-02-17': 'Dự Viên, đèn lồng', '2027-02-18': 'Khu Phố Đông', '2027-02-19': 'Sang Hàng Châu', '2027-02-20': 'Chùa Linh Ẩn, Rằm', '2027-02-21': 'Chơi nốt rồi bay về' },

  // type: di chuyen | choi | an | nghi. walk: 1 it, 2 vua, 3 nhieu (uoc luong)
  plan: [
    { id: 'p1', date: '2027-02-16', time: '12:25', type: 'di', title: 'Bay Hà Nội đến Thượng Hải, Air China CA704', note: 'Bay 12:25 từ Nội Bài, nhà ga T2. Đến Phố Đông, nhà ga T2 lúc 16:30 giờ Trung Quốc. Nên có mặt ở Nội Bài trước 9:30.', placeId: '', walk: 1, rest: true },
    { id: 'p2', date: '2027-02-16', time: '18:30', type: 'nghi', title: 'Nhận phòng khách sạn', note: 'Tên khách sạn: [cần bổ sung]. Có rồi thì điền vào nút Về khách sạn ở trang Hôm nay.', placeId: '', walk: 1, rest: true },
    { id: 'p3', date: '2027-02-16', time: '20:00', type: 'choi', title: 'Dạo Bến Thượng Hải buổi tối', note: 'Mở cả ngày, không mất vé. Đến muộn thì dời sang hôm sau.', placeId: 'bund', walk: 2, rest: false },

    { id: 'p4', date: '2027-02-17', time: '09:00', type: 'choi', title: 'Dự Viên', note: 'Mang hộ chiếu khi mua vé.', placeId: 'yuyuan', walk: 2, rest: true },
    { id: 'p5', date: '2027-02-17', time: '11:30', type: 'an', title: 'Ăn trưa bánh bao Nam Tường', note: 'Đoàn 10 người nên đến sớm.', placeId: 'nanxiang', walk: 1, rest: true },
    { id: 'p6', date: '2027-02-17', time: '13:30', type: 'nghi', title: 'Về khách sạn nghỉ trưa', note: 'Cho ông bà và các bé nghỉ.', placeId: '', walk: 1, rest: true },
    { id: 'p7', date: '2027-02-17', time: '18:00', type: 'choi', title: 'Xem đèn lồng quanh Dự Viên', note: 'Lịch hội đèn 2027 chưa công bố, cần kiểm tra lại.', placeId: 'yuyuan', walk: 3, rest: false },

    { id: 'p8', date: '2027-02-18', time: '09:30', type: 'choi', title: 'Tháp Minh Châu Phương Đông', note: '', placeId: 'pearl', walk: 2, rest: true },
    { id: 'p9', date: '2027-02-18', time: '14:00', type: 'choi', title: 'Bảo tàng Thượng Hải, nhà phía Đông', note: 'Trong nhà, hợp ngày mưa lạnh. Mang hộ chiếu.', placeId: 'museum', walk: 2, rest: true },

    { id: 'p10', date: '2027-02-19', time: '09:00', type: 'di', title: 'Đi tàu sang Hàng Châu', note: 'Giờ tàu, tên ga: [cần bổ sung]. Mang hộ chiếu.', placeId: '', walk: 2, rest: true },
    { id: 'p11', date: '2027-02-19', time: '15:00', type: 'choi', title: 'Dạo Tây Hồ', note: 'Đi một đoạn ngắn, mỏi thì ngồi nghỉ.', placeId: 'westlake', walk: 3, rest: true },
    { id: 'p12', date: '2027-02-19', time: '18:00', type: 'an', title: 'Ăn tối Lâu Ngoại Lâu', note: 'Đoàn 10 người nên đặt bàn trước.', placeId: 'louwailou', walk: 1, rest: true },

    { id: 'p13', date: '2027-02-20', time: '08:00', type: 'choi', title: 'Chùa Linh Ẩn, Phi Lai Phong', note: 'Phải đặt chỗ trước ít nhất 1 ngày. Đi buổi sáng.', placeId: 'lingyin', walk: 3, rest: true },
    { id: 'p17', date: '2027-02-20', time: '13:30', type: 'nghi', title: 'Về khách sạn nghỉ trưa', note: 'Buổi sáng đi bộ nhiều, tối lại đông người.', placeId: '', walk: 1, rest: true },
    { id: 'p14', date: '2027-02-21', time: '10:00', type: 'choi', title: 'Tháp Lôi Phong', note: '', placeId: 'leifeng', walk: 2, rest: true },
    { id: 'p15', date: '2027-02-20', time: '18:30', type: 'an', title: 'Ăn tối Tri Vị Quán', note: 'Hôm nay là Rằm tháng Giêng, phố có thể rất đông. Nắm tay các bé.', placeId: 'zhiweiguan', walk: 2, rest: true },

    { id: 'p18', date: '2027-02-21', time: '08:30', type: 'nghi', title: 'Trả phòng, gửi hành lý', note: 'Chuyến bay đêm nên hỏi trước khách sạn: gửi hành lý, hoặc giữ một phòng cho ông bà và các bé nghỉ chiều.', placeId: '', walk: 1, rest: true },
    { id: 'p19', date: '2027-02-21', time: '13:30', type: 'nghi', title: 'Nghỉ ngơi, mua quà', note: '', placeId: '', walk: 1, rest: true },
    { id: 'p20', date: '2027-02-21', time: '18:30', type: 'di', title: 'Ra sân bay Tiêu Sơn, Hàng Châu', note: 'Đến nhà ga T4 trước 20:00. Mang hộ chiếu.', placeId: '', walk: 1, rest: true },
    { id: 'p16', date: '2027-02-21', time: '23:05', type: 'di', title: 'Bay Hàng Châu về Hà Nội, Air China CA707', note: 'Bay 23:05 từ nhà ga T4. Đến Nội Bài, nhà ga T2 lúc 01:30 sáng 22/02 giờ Việt Nam.', placeId: '', walk: 1, rest: true }
  ],

  // src: nguon da tra ngay 17/12/2026
  places: [
    { id: 'bund', kind: 'choi', city: 'Thượng Hải', name: 'Bến Thượng Hải', zh: '外滩', addr: '上海市黄浦区中山东一路', hours: 'Mở cả ngày, miễn phí', note: '', walk: 2, rest: false, src: 'english.shanghai.gov.cn' },
    { id: 'yuyuan', kind: 'choi', city: 'Thượng Hải', name: 'Dự Viên', zh: '豫园', addr: '上海市黄浦区福佑路168号', hours: '9:00 đến 16:30, vào trước 16:00. Nghỉ thứ Hai.', note: 'Vé mùa thấp điểm 30 tệ. Dịp Tết có thể đổi giờ theo thông báo.', walk: 2, rest: true, src: 'english.shanghai.gov.cn' },
    { id: 'pearl', kind: 'choi', city: 'Thượng Hải', name: 'Tháp Minh Châu Phương Đông', zh: '东方明珠塔', addr: '上海市浦东新区世纪大道1号', hours: '9:00 đến 21:00, vào trước 20:30', note: 'Vé từ 199 tệ, tuỳ gói.', walk: 2, rest: true, src: 'english.shanghai.gov.cn' },
    { id: 'museum', kind: 'choi', city: 'Thượng Hải', name: 'Bảo tàng Thượng Hải, nhà phía Đông', zh: '上海博物馆东馆', addr: '上海市浦东新区世纪大道1952号', hours: '10:00 đến 18:00, vào trước 17:00', note: 'Ngày nghỉ trong tuần: [cần bổ sung]', walk: 2, rest: true, src: 'thepaper.cn, shobserver.cn (thông báo năm 2026)' },
    { id: 'wukang', kind: 'choi', city: 'Thượng Hải', name: 'Đường Vũ Khang', zh: '武康路', addr: '上海市徐汇区武康路', hours: 'Đường phố, đi lúc nào cũng được', note: 'Tàu điện tuyến 10 hoặc 11, ga 交通大学, cửa số 7.', walk: 3, rest: true, src: 'english.shanghai.gov.cn' },
    { id: 'disney', kind: 'choi', city: 'Thượng Hải', name: 'Disneyland Thượng Hải', zh: '上海迪士尼乐园', addr: '上海市浦东新区川沙新镇黄赵路310号', hours: 'Giờ mở cửa đổi theo ngày, xem app Disney', note: 'Vé một ngày từ 475 tệ. Các bé thích, nhưng đi bộ rất nhiều.', walk: 3, rest: true, src: 'english.shanghai.gov.cn' },
    { id: 'westlake', kind: 'choi', city: 'Hàng Châu', name: 'Tây Hồ, cầu Đoạn Kiều', zh: '西湖断桥', addr: '杭州市西湖区西湖断桥残雪', hours: '[cần bổ sung]', note: '', walk: 3, rest: true, src: '' },
    { id: 'lingyin', kind: 'choi', city: 'Hàng Châu', name: 'Chùa Linh Ẩn, Phi Lai Phong', zh: '灵隐寺', addr: '杭州市西湖区灵隐寺', hours: '7:30 đến 17:30, vào trước 17:00', note: 'Miễn vé. Đặt chỗ bằng hộ chiếu trên Alipay hoặc WeChat, tìm 杭州灵隐飞来峰. Đặt trước 1 đến 7 ngày, không nhận trong ngày.', walk: 3, rest: true, src: 'hznews.hangzhou.com.cn (11/2025, 01/2026)' },
    { id: 'leifeng', kind: 'choi', city: 'Hàng Châu', name: 'Tháp Lôi Phong', zh: '雷峰塔', addr: '杭州市西湖区南山路15号', hours: 'Các nguồn ghi khác nhau, nên đến trước 17:00', note: '', walk: 2, rest: true, src: 'ctrip.com' },
    { id: 'nanxiang', kind: 'an', city: 'Thượng Hải', name: 'Bánh bao Nam Tường', zh: '南翔馒头店', addr: '上海市黄浦区豫园路85号', hours: '[cần bổ sung]', note: 'Bánh bao nhỏ có nước, coi chừng nóng với các bé.', walk: 1, rest: true, src: 'guide.michelin.com' },
    { id: 'louwailou', kind: 'an', city: 'Hàng Châu', name: 'Lâu Ngoại Lâu', zh: '楼外楼', addr: '杭州市西湖区孤山路30号', hours: '[cần bổ sung]', note: 'Quán lâu đời bên Tây Hồ, mở từ năm 1848. Điện thoại 0571-87969023.', walk: 1, rest: true, src: 'ehangzhou.gov.cn, guide.michelin.com' },
    { id: 'zhiweiguan', kind: 'an', city: 'Hàng Châu', name: 'Tri Vị Quán', zh: '知味观', addr: '杭州市上城区仁和路83号', hours: '7:00 đến 21:00 (khách kể lại, chưa xác nhận)', note: 'Nhiều món nhỏ, dễ chọn cho trẻ em.', walk: 1, rest: true, src: 'qunar.com (bài của khách)' }
  ],

  packing: [
    ['Cả nhà', ['Hộ chiếu của cả 10 người', 'Bản sao hộ chiếu, để riêng một túi', 'Tiền mặt nhân dân tệ', 'Sạc dự phòng (mang theo người, không ký gửi)', 'Ổ cắm chuyển đổi', 'Ô gấp', 'Khăn giấy, khăn ướt', 'Túi thuốc chung: hạ sốt, đau bụng, dị ứng, băng cá nhân']],
    ['Trẻ em', ['Áo khoác dày, mũ, găng tay', 'Giày đi bộ êm, đã đi quen', 'Quần áo dự phòng', 'Thuốc quen dùng của bé', 'Đồ ăn vặt, bình nước', 'Thẻ đeo ghi số điện thoại người lớn', 'Đồ chơi nhỏ khi ngồi máy bay']],
    ['Thanh niên', ['Áo khoác ấm', 'Giày đi bộ', 'Sạc điện thoại', 'Đồ vệ sinh cá nhân', 'Máy ảnh, gậy chụp ảnh']],
    ['Người lớn tuổi', ['Thuốc uống hằng ngày, đủ cho cả chuyến và dư vài ngày', 'Đơn thuốc hoặc ảnh chụp đơn thuốc', 'Áo giữ nhiệt, khăn quàng', 'Giày đế mềm, chống trượt', 'Kính đọc chữ', 'Miếng dán giữ nhiệt', 'Gậy hoặc ghế gấp nhẹ, nếu cần']]
  ].flatMap(([group, items], g) => items.map((text, i) => ({ id: 'k' + g + '_' + i, group, text, done: false }))),

  todo: [
    ['Kiểm tra hạn hộ chiếu của cả 10 người', 'Còn hạn bao lâu thì đủ: hỏi nơi làm visa.'],
    ['Xin visa Trung Quốc cho cả nhà', 'Đi Trung Quốc rồi quay về Việt Nam thì không thuộc diện miễn visa quá cảnh 240 giờ, vì diện đó cần vé đi tiếp sang nước thứ ba. Hỏi lại Đại sứ quán Trung Quốc.'],
    ['Đặt vé máy bay', ''],
    ['Đặt khách sạn ở Thượng Hải và Hàng Châu', 'Hỏi có thang máy, phòng gần nhau.'],
    ['Đặt vé tàu Thượng Hải, Hàng Châu', ''],
    ['Mua eSIM chuyển vùng, hỏi rõ có vào được Google, Zalo, Facebook không', ''],
    ['Cài Alipay và WeChat, liên kết thẻ, thử trước ở nhà', ''],
    ['Mua bảo hiểm du lịch cho 10 người', ''],
    ['Điền thẻ đi lạc trên điện thoại từng người', ''],
    ['Đặt chỗ chùa Linh Ẩn, từ ngày 13/02/2027', 'Đặt trước 1 đến 7 ngày, cần hộ chiếu.'],
    ['Kiểm tra lịch hội đèn Dự Viên 2027', 'Ngày 17/12/2026 chưa thấy công bố.'],
    ['Kiểm tra hai mã đặt chỗ đã đủ tên cả 10 người', 'Tên trên vé phải khớp hộ chiếu. Mã đặt chỗ giữ riêng, không gửi công khai.'],
    ['Đặt xe đón ở Nội Bài lúc 01:30 sáng 22/02', '']
  ].map(([text, note], i) => ({ id: 't' + i, text, note, done: text === 'Đặt vé máy bay' })),

  poses: [],
  expenses: [],
  lost: { hotelZh: '', addrZh: '', hotelPhone: '', leaderPhone: '' },
  // Khach san: nguoi dung tu dien trong app (tab Hom nay, nut Ve khach san)
  hotels: [
    { id: 'h1', city: 'Thượng Hải', name: '', zh: '', addrZh: '', phone: '', note: '' },
    { id: 'h2', city: 'Hàng Châu', name: '', zh: '', addrZh: '', phone: '', note: '' }
  ],
  diet: [] // cac dong da chon trong The an uong
};

// [tieng Viet, chu Trung, phien am]
const PHRASES = {
  'Đi lạc, cần giúp': [
    ['Tôi bị lạc, xin giúp tôi', '我迷路了，请帮帮我', 'Wǒ mílù le, qǐng bāngbang wǒ'],
    ['Xin gọi giúp số này', '请帮我打这个电话', 'Qǐng bāng wǒ dǎ zhège diànhuà'],
    ['Con tôi bị lạc', '我的孩子走丢了', 'Wǒ de háizi zǒudiū le'],
    ['Xin gọi công an giúp tôi', '请帮我报警', 'Qǐng bāng wǒ bàojǐng'],
    ['Tôi là người Việt Nam, không biết tiếng Trung', '我是越南人，不会说中文', 'Wǒ shì Yuènán rén, bú huì shuō Zhōngwén'],
    ['Tôi bị mất hộ chiếu', '我的护照丢了', 'Wǒ de hùzhào diū le']
  ],
  'Sức khoẻ': [
    ['Xin gọi xe cấp cứu', '请叫救护车', 'Qǐng jiào jiùhùchē'],
    ['Bệnh viện gần nhất ở đâu?', '最近的医院在哪里？', 'Zuìjìn de yīyuàn zài nǎlǐ?'],
    ['Hiệu thuốc ở đâu?', '药店在哪里？', 'Yàodiàn zài nǎlǐ?'],
    ['Bé bị sốt', '孩子发烧了', 'Háizi fāshāo le'],
    ['Tôi bị đau bụng', '我肚子疼', 'Wǒ dùzi téng'],
    ['Tôi bị chóng mặt', '我头晕', 'Wǒ tóuyūn'],
    ['Tôi bị đau ngực', '我胸口疼', 'Wǒ xiōngkǒu téng']
  ],
  'Đi lại': [
    ['Cho tôi đến địa chỉ này', '请带我去这个地址', 'Qǐng dài wǒ qù zhège dìzhǐ'],
    ['Nhà vệ sinh ở đâu?', '洗手间在哪里？', 'Xǐshǒujiān zài nǎlǐ?'],
    ['Thang máy ở đâu?', '电梯在哪里？', 'Diàntī zài nǎlǐ?'],
    ['Ga tàu điện ngầm ở đâu?', '地铁站在哪里？', 'Dìtiězhàn zài nǎlǐ?'],
    ['Có chỗ nào ngồi nghỉ không?', '有地方可以坐下休息吗？', 'Yǒu dìfang kěyǐ zuòxià xiūxi ma?'],
    ['Chúng tôi có 10 người, cần xe to', '我们有十个人，需要大一点的车', 'Wǒmen yǒu shí gè rén, xūyào dà yìdiǎn de chē'],
    ['Có cho mượn xe lăn không?', '可以借轮椅吗？', 'Kěyǐ jiè lúnyǐ ma?']
  ],
  'Ăn uống': [
    ['Có bàn cho 10 người không?', '有十个人的桌子吗？', 'Yǒu shí gè rén de zhuōzi ma?'],
    ['Không cho cay', '不要辣', 'Bú yào là'],
    ['Món nào hợp với trẻ em?', '哪些菜适合孩子吃？', 'Nǎxiē cài shìhé háizi chī?'],
    ['Cho xin nước nóng', '请给我热水', 'Qǐng gěi wǒ rèshuǐ'],
    ['Cho xin ghế trẻ em', '请给我一把儿童椅', 'Qǐng gěi wǒ yì bǎ értóng yǐ'],
    ['Ít muối, ít dầu', '少盐，少油', 'Shǎo yán, shǎo yóu'],
    ['Tính tiền', '买单', 'Mǎidān']
  ],
  'Mua sắm': [
    ['Cái này bao nhiêu tiền?', '这个多少钱？', 'Zhège duōshao qián?'],
    ['Bớt một chút được không?', '可以便宜一点吗？', 'Kěyǐ piányi yìdiǎn ma?'],
    ['Có cỡ to hơn không?', '有大一号的吗？', 'Yǒu dà yí hào de ma?'],
    ['Có cỡ nhỏ hơn không?', '有小一号的吗？', 'Yǒu xiǎo yí hào de ma?'],
    ['Tôi chỉ xem thôi, cảm ơn', '我只是看看，谢谢', 'Wǒ zhǐshì kànkan, xièxie'],
    ['Tôi lấy cái này', '我要这个', 'Wǒ yào zhège']
  ],
  'Thanh toán': [
    ['Trả tiền mặt được không?', '可以付现金吗？', 'Kěyǐ fù xiànjīn ma?'],
    ['Dùng Alipay được không?', '可以用支付宝吗？', 'Kěyǐ yòng Zhīfùbǎo ma?'],
    ['Dùng WeChat được không?', '可以用微信支付吗？', 'Kěyǐ yòng Wēixìn zhīfù ma?'],
    ['Có nhận thẻ nước ngoài không?', '可以刷外国银行卡吗？', 'Kěyǐ shuā wàiguó yínháng kǎ ma?'],
    ['Cho xin hoá đơn', '请给我发票', 'Qǐng gěi wǒ fāpiào']
  ],
  'Chào hỏi, chụp ảnh': [
    ['Xin chào', '你好', 'Nǐ hǎo'],
    ['Cảm ơn', '谢谢', 'Xièxie'],
    ['Xin lỗi', '对不起', 'Duìbuqǐ'],
    ['Chụp giúp chúng tôi một tấm được không?', '可以帮我们拍张照吗？', 'Kěyǐ bāng wǒmen pāi zhāng zhào ma?'],
    ['Ở đây chụp ảnh được không?', '这里可以拍照吗？', 'Zhèlǐ kěyǐ pāizhào ma?']
  ]
};

const EMERGENCY = [
  { name: 'Công an', num: '110', tel: '110', note: 'Ở Thượng Hải có tiếng Anh' },
  { name: 'Cấp cứu', num: '120', tel: '120', note: 'Ở Thượng Hải có tiếng Anh. Sau 20 phút xe chưa đến thì gọi lại.' },
  { name: 'Cứu hoả', num: '119', tel: '119', note: 'Ở Thượng Hải có tiếng Anh' },
  { name: 'Tổng Lãnh sự quán Việt Nam tại Thượng Hải', num: '+86 21 6855 5872', tel: '+862168555872', note: 'Phụ trách cả Chiết Giang (Hàng Châu). Phòng 304, Huachen Financial Mansion, 900 Pudong Avenue. Giờ làm việc: [cần bổ sung]' },
  { name: 'Tổng đài bảo hộ công dân Việt Nam', num: '+84 981 84 84 84', tel: '+84981848484', note: 'Số lấy từ báo, chưa đối chiếu được trên trang Bộ Ngoại giao. Gọi thử trước khi đi.' }
];
const EMERGENCY_SRC = 'Nguồn: english.shanghai.gov.cn (số 110, 119, 120 và danh sách lãnh sự cập nhật 23/06/2026), tra ngày 17/12/2026.';

// Bua an bo sung (ban 4). Quan chua chon thi ghi [can bo sung]
const MEALS = [
  {"id":"m0","date":"2027-02-16","time":"19:00","type":"an","title":"Ăn tối gần khách sạn","note":"Ăn nhẹ, gần chỗ ở cho đỡ mệt.","placeId":"","walk":1,"rest":true},
  {"id":"m1","date":"2027-02-17","time":"17:00","type":"an","title":"Ăn tối sớm trước khi xem đèn","note":"Ăn trước 18:00 cho đỡ đông.","placeId":"","walk":1,"rest":true},
  {"id":"m2","date":"2027-02-18","time":"12:00","type":"an","title":"Ăn trưa khu Lục Gia Chủy","note":"Quán: [cần bổ sung]","placeId":"","walk":1,"rest":true},
  {"id":"m3","date":"2027-02-18","time":"18:00","type":"an","title":"Ăn tối, về nghỉ sớm","note":"Soạn đồ để sáng mai đi tàu.","placeId":"","walk":1,"rest":true},
  {"id":"m4","date":"2027-02-19","time":"12:00","type":"an","title":"Ăn trưa, gửi đồ ở khách sạn","note":"Khách sạn Hàng Châu: [cần bổ sung]","placeId":"","walk":1,"rest":true},
  {"id":"m5","date":"2027-02-20","time":"12:00","type":"an","title":"Ăn trưa gần chùa Linh Ẩn","note":"Quán: [cần bổ sung]","placeId":"","walk":1,"rest":true},
  {"id":"m6","date":"2027-02-21","time":"12:00","type":"an","title":"Ăn trưa","note":"Quán: [cần bổ sung]","placeId":"","walk":1,"rest":true},
  {"id":"m7","date":"2027-02-21","time":"17:30","type":"an","title":"Ăn tối trước khi ra sân bay","note":"Ăn no vì máy bay cất cánh 23:05.","placeId":"","walk":1,"rest":true}
];
SEED.plan.push(...MEALS);

// The an uong: [ma, tieng Viet, chu Trung, phien am]. Cau thong dung, nen nho nguoi biet tieng Trung xem lai truoc chuyen di
const DIET = [
  ['cay', 'Tôi không ăn cay', '我不吃辣', 'Wǒ bù chī là'],
  ['itcay', 'Chỉ cay một chút thôi', '少放一点辣', 'Shǎo fàng yìdiǎn là'],
  ['tre', 'Có trẻ nhỏ, xin đừng cho ớt', '有小孩，请不要放辣椒', 'Yǒu xiǎohái, qǐng bú yào fàng làjiāo'],
  ['mem', 'Có người già, xin nấu mềm một chút', '有老人，请做得软一点', 'Yǒu lǎorén, qǐng zuò de ruǎn yìdiǎn'],
  ['dau', 'Ít dầu, ít muối', '少油少盐', 'Shǎo yóu shǎo yán'],
  ['mi', 'Xin đừng cho bột ngọt', '请不要放味精', 'Qǐng bú yào fàng wèijīng'],
  ['mui', 'Xin đừng cho rau mùi', '不要放香菜', 'Bú yào fàng xiāngcài'],
  ['chay', 'Tôi ăn chay, không ăn thịt cá', '我吃素，不吃肉和鱼', 'Wǒ chī sù, bù chī ròu hé yú'],
  ['heo', 'Tôi không ăn thịt lợn', '我不吃猪肉', 'Wǒ bù chī zhūròu'],
  ['bo', 'Tôi không ăn thịt bò', '我不吃牛肉', 'Wǒ bù chī niúròu'],
  ['haisan', 'Tôi dị ứng hải sản', '我对海鲜过敏', 'Wǒ duì hǎixiān guòmǐn'],
  ['lac', 'Tôi dị ứng đậu phộng', '我对花生过敏', 'Wǒ duì huāshēng guòmǐn'],
  ['da', 'Xin đừng cho đá', '不要加冰', 'Bú yào jiā bīng'],
  ['nong', 'Cho tôi xin nước nóng', '请给我热水', 'Qǐng gěi wǒ rèshuǐ']
];
