// =========================================================================
// VŨ TRỤ PHIM TÀU — TỰ ĐỘNG ĐỒNG BỘ TỪ 5 PAGE FACEBOOK (sync_universe_lp.py)
// Updated: 08/12/2026 22:59 GMT+7
// =========================================================================

window.SITE_CONFIG = {
  "brandName": "Vũ Trụ Phim Tàu",
  "tagline": "Kho hoạt hình Trung Quốc lồng tiếng & vietsub tuyển chọn — Cập nhật tập mới mỗi ngày!",
  "lpUrl": "https://tiemphimgoccay.vercel.app",
  "updatedAt": "08/12/2026 22:59 GMT+7",
  "series": [
    {
      "id": "manhba",
      "name": "Mạnh Bà Thức Tỉnh",
      "shortName": "Mạnh Bà",
      "genre": "Cổ Trang 3D",
      "desc": "Mạnh Bà thức tỉnh ký ức 300 năm, bắt tay Thanh Hư Chân Quân lật án Địa Phủ!",
      "poster": "./assets/poster_manhba.jpg",
      "channel": "xechill",
      "channelName": "Góc Cổ Trang 3D",
      "schedule": "13:30 • 19:30 • 22:30",
      "fbUrl": "https://www.facebook.com/1528202947041414"
    },
    {
      "id": "cauca",
      "name": "Cẩu Ca Jack Su",
      "shortName": "Cẩu Ca",
      "genre": "Drama 9:16",
      "desc": "Tổng tài Cẩu Ca vả mặt trà xanh & loạt pha sủng ái Hỏa Hỏa cực ngọt!",
      "poster": "./assets/poster_cauca.jpg",
      "channel": "nhu",
      "channelName": "Góc Nhà của Như",
      "schedule": "12:00 • 18:00 • 21:00",
      "fbUrl": "https://www.facebook.com/683605718170621"
    },
    {
      "id": "traanhitrung",
      "name": "Trà A Nhị Trung 3D",
      "shortName": "Trà A Nhị Trung",
      "genre": "Hài 3D",
      "desc": "Hội học sinh bất ổn & những pha đối phó thầy cô cười bể bụng!",
      "poster": "./assets/poster_traanhitrung.jpg",
      "channel": "goctro",
      "channelName": "Lớp Học Bất Ổn 3D",
      "schedule": "12:30 • 18:30 • 21:30",
      "fbUrl": "https://www.facebook.com/1496557503546625"
    },
    {
      "id": "batbachngat",
      "name": "Ngài Bất Bạch Ngật",
      "shortName": "Bất Bạch Ngật",
      "genre": "Ẩm Thực",
      "desc": "Giải mã bí mật ẩm thực & kiến thức ăn uống cực mặn mỗi ngày!",
      "poster": "./assets/poster_batbachngat.jpg",
      "channel": "boss",
      "channelName": "Thánh Ăn Hoạt Hình",
      "schedule": "13:00 • 19:00 • 22:00",
      "fbUrl": "https://www.facebook.com/1521645491023003"
    },
    {
      "id": "chomsao",
      "name": "Liên Minh Chòm Sao",
      "shortName": "Chòm Sao",
      "genre": "Siêu Năng Lực",
      "desc": "Hạ Tiểu Lãng & lớp Cún Chòm Sao đại náo trường học bằng loạt siêu năng lực bá đạo!",
      "poster": "./assets/poster_chomsao.jpg",
      "channel": "goccay",
      "channelName": "Tiệm Phim Góc Cây",
      "schedule": "11:30 • 17:30 • 20:30",
      "fbUrl": "https://www.facebook.com/tiemphimgoccay55/"
    },
    {
      "id": "giacat",
      "name": "Trường Học Thần Tiên",
      "shortName": "Thần Tiên",
      "genre": "Huyền Huyễn",
      "desc": "Gia Cát Cửu Cửu & lớp Thần Tiên vượt phó bản Người Giả đầy kịch tính!",
      "poster": "./assets/poster_giacat.jpg",
      "channel": "goccay",
      "channelName": "Tiệm Phim Góc Cây",
      "schedule": "11:30 • 17:30 • 20:30",
      "fbUrl": "https://www.facebook.com/tiemphimgoccay55/"
    },
    {
      "id": "asi",
      "name": "A Sĩ & Tiểu Linh Đang",
      "shortName": "A Sĩ Chibi",
      "genre": "Cổ Trang Hài",
      "desc": "Tuyển tập đặc biệt hoạt hình cổ trang chibi vui nhộn.",
      "poster": "./assets/poster_asi.jpg",
      "channel": "xechill",
      "channelName": "Góc Cổ Trang 3D",
      "schedule": "Tập đặc biệt",
      "fbUrl": "https://www.facebook.com/1528202947041414"
    }
  ],
  "channelDefaultSeries": {
    "xechill": "manhba",
    "nhu": "cauca",
    "goctro": "traanhitrung",
    "boss": "batbachngat",
    "goccay": "giacat"
  },
  "channels": [
    {
      "id": "goccay",
      "name": "Tiệm Phim Gốc Cây",
      "shortName": "Gốc Cây",
      "series": "Gia Cát Cửu Cửu • Liên Minh Chòm Sao (9:16)",
      "genre": "Huyền Huyễn",
      "schedule": "11:30 • 17:30 • 20:30",
      "avatar": "./assets/ch_goccay.jpg",
      "fbUrl": "https://www.facebook.com/tiemphimgoccay55/"
    },
    {
      "id": "nhu",
      "name": "Trạm Drama Hoạt Hình",
      "shortName": "Trạm Drama",
      "series": "Cẩu Ca Jack Su (Full Dọc 9:16)",
      "genre": "Drama 9:16",
      "schedule": "12:00 • 18:00 • 21:00",
      "avatar": "./assets/ch_nhu.jpg",
      "fbUrl": "https://www.facebook.com/683605718170621"
    },
    {
      "id": "goctro",
      "name": "Lớp Học Bất Ổn 3D",
      "shortName": "Lớp Học 3D",
      "series": "Trà A Nhị Trung 3D",
      "genre": "Hài 3D",
      "schedule": "12:30 • 18:30 • 21:30",
      "avatar": "./assets/ch_goctro.jpg",
      "fbUrl": "https://www.facebook.com/1496557503546625"
    },
    {
      "id": "boss",
      "name": "Thánh Ăn Hoạt Hình",
      "shortName": "Thánh Ăn",
      "series": "Ngài Bất Bạch Ngật",
      "genre": "Ẩm Thực",
      "schedule": "13:00 • 19:00 • 22:00",
      "avatar": "./assets/ch_boss.jpg",
      "fbUrl": "https://www.facebook.com/1521645491023003"
    },
    {
      "id": "xechill",
      "name": "Góc Cổ Trang 3D",
      "shortName": "Cổ Trang",
      "series": "Mạnh Bà Thức Tỉnh (Full Dọc 9:16 3D)",
      "genre": "Cổ Trang 3D",
      "schedule": "13:30 • 19:30 • 22:30",
      "avatar": "./assets/ch_xechill.jpg",
      "fbUrl": "https://www.facebook.com/1528202947041414"
    }
  ],
  "shopeeItems": [
    {
      "title": "Bỏng Ngô Mỹ Vị Caramel Túi To 500g - Bắp Rạp Phim",
      "price": "20.494đ",
      "tag": "Deal Xtra",
      "img": "./assets/shop_1.webp",
      "url": "https://s.shopee.vn/7fbyYL35Uq"
    },
    {
      "title": "Khô Gà Lá Chanh Bơ Tỏi Cô Diệp Food Hũ 500g - 1kg",
      "price": "86.400đ",
      "tag": "Deal Xtra",
      "img": "./assets/shop_2.webp",
      "url": "https://s.shopee.vn/8AYF9J5CI8"
    },
    {
      "title": "Giá Đỡ Điện Thoại Kẹp Đầu Giường HSON Xoay 360°",
      "price": "36.000đ",
      "tag": "Bán chạy",
      "img": "./assets/shop_3.webp",
      "url": "https://s.shopee.vn/1BOUoUquJ7"
    },
    {
      "title": "Tai Nghe Ngủ Vô Hình B13 Bluetooth 5.3 Nằm Không Đau",
      "price": "36.260đ",
      "tag": "Hot",
      "img": "./assets/shop_4.webp",
      "url": "https://s.shopee.vn/7pvOkmlY9N"
    },
    {
      "title": "Combo Bánh Tráng Phơi Sương Muối Sặc Sốt Tắc Ăn Vặt",
      "price": "19.750đ",
      "tag": "Deal Xtra",
      "img": "./assets/shop_5.webp",
      "url": "https://s.shopee.vn/5AudZvctJ9"
    },
    {
      "title": "Ly Giữ Nhiệt Coffee 530ml Inox 316 Phủ Sứ TUHUHOUSE",
      "price": "160.000đ",
      "tag": "Bán chạy",
      "img": "./assets/shop_6.webp",
      "url": "https://s.shopee.vn/5qAKNC5NHA"
    }
  ],
  "episodes": [
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 9,
      "ep": "Tập 09",
      "title": "Giai thoại món Vịt Xào Tiết trứ danh: Từ pha lỡ tay run cầm cập tới đặc sản tiến vua!",
      "duration": "01:14",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/2662908050801503/"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 9,
      "ep": "Tập 09",
      "title": "Hỏa Hỏa đi ăn khuya bị gã say xỉn quấy rối và pha giải cứu mãn nhãn của Cẩu Ca!",
      "duration": "01:12",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/2032783920733749/"
    },
    {
      "series": "manhba",
      "channel": "xechill",
      "epNum": 4,
      "ep": "Tập 04",
      "title": "Mạnh Bà Thức Tỉnh: Cú lật kèo chấn động bên Tam Sinh Thạch — Bức thư tuyệt tình là GIẢ MẠO!",
      "duration": "01:46",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1146806458262575/"
    },
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 8,
      "ep": "Tập 08",
      "title": "Đuôi cá sấu hầm ăn có vị gì? Sự thật bất ngờ khiến dân sành ăn Quảng Đông mê mẩn!",
      "duration": "01:05",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/2726670831119956/"
    },
    {
      "series": "traanhitrung",
      "channel": "goctro",
      "epNum": 8,
      "ep": "Tập 08",
      "title": "Đang thả thính lãng mạn dưới trăng thì bị hội bạn thân nhảy vào phá đám cực gắt!",
      "duration": "00:39",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1788617475559779/"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 8,
      "ep": "Tập 08",
      "title": "Hỏa Hỏa tưởng Cẩu Ca yêu lâu hết quan tâm, ai ngờ anh âm thầm mua luôn công ty và chuyên cơ riêng!",
      "duration": "00:58",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/2073972233316007/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 4,
      "ep": "Tập 04",
      "title": "Bài test Người Giả trong lớp học! Trả lời sai 1 trend là lộ nguyên hình ngay",
      "duration": "01:04",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1582545716929100/"
    },
    {
      "series": "manhba",
      "channel": "xechill",
      "epNum": 3,
      "ep": "Tập 03",
      "title": "Mạnh Bà Thức Tỉnh: Giao kèo 7 ngày trước điện Diêm Vương & bí mật sau Tam Sinh Thạch!",
      "duration": "02:20",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1477070314637979/"
    },
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 7,
      "ep": "Tập 07",
      "title": "Sự thật khoa học gây sốc: Tại sao ăn ngập thịt thỏ mỗi ngày vẫn bị suy kiệt vì thiếu chất?",
      "duration": "01:16",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/2453029268837792/"
    },
    {
      "series": "traanhitrung",
      "channel": "goctro",
      "epNum": 7,
      "ep": "Tập 07",
      "title": "100% ai cũng từng gặp: Hí hửng khoe clip cười bể bụng mà mặt đứa bạn lạnh tanh!",
      "duration": "00:31",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/2681714868931203/"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 7,
      "ep": "Tập 07",
      "title": "Đàn ông chê phụ nữ hám tiền? Nghe Cẩu Ca phản pháo 60 giây khiến cả mạng vỗ tay rần rần!",
      "duration": "01:24",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1160711966362696/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 17,
      "ep": "Tập 17",
      "title": "Thèm trà sữa mà cả lớp Thần Tiên ép Bò Thần vắt sữa tươi phục vụ tận nơi!",
      "duration": "00:53",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1491567326273333/"
    },
    {
      "series": "manhba",
      "channel": "xechill",
      "epNum": 2,
      "ep": "Tập 02",
      "title": "Mạnh Bà Thức Tỉnh: Bí mật bức thư tuyệt tình 300 năm & màn đối chất trước điện Diêm Vương!",
      "duration": "01:41",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1674755894021157/"
    },
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 6,
      "ep": "Tập 06",
      "title": "Đậu cô ve, đậu que hay đậu bốn mùa? Sự thật hài hước vì sao nó bị gọi là \"đậu non\"!",
      "duration": "01:10",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1842122743687323/"
    },
    {
      "series": "traanhitrung",
      "channel": "goctro",
      "epNum": 6,
      "ep": "Tập 06",
      "title": "Khoảnh khắc tình anh em chấm hết: Thầy gọi xung phong lên bảng và bàn tay phản bội!",
      "duration": "00:25",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1807687940526386/"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 6,
      "ep": "Tập 06",
      "title": "Đưa bạn trai tổng tài về quê ăn Tết, bà nội tưởng thợ sửa nhà kính bắt thay đồ lao động!",
      "duration": "01:15",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1557148059794034/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 16,
      "ep": "Tập 16",
      "title": "Phó bản Người Giả: Bắt bài 3 kẻ giả mạo nhờ quy tắc ngầm của dân chơi xếp hạt!",
      "duration": "00:47",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/2240388636515429/"
    },
    {
      "series": "manhba",
      "channel": "xechill",
      "epNum": 1,
      "ep": "Tập 01",
      "title": "Mạnh Bà Thức Tỉnh: Chờ 300 năm bên cầu Nại Hà, cuối cùng cũng gặp lại kẻ phụ tình!",
      "duration": "02:28",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1854222489048016/"
    },
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 5,
      "ep": "Tập 05",
      "title": "Sự thật gây sốc: Cây chuối cao 4-5 mét thực chất là thực vật thân thảo (cỏ) khổng lồ!",
      "duration": "01:21",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/2156841595000964/"
    },
    {
      "series": "traanhitrung",
      "channel": "goctro",
      "epNum": 5,
      "ep": "Tập 05",
      "title": "Một đứa dám giảng, một đứa dám nghe — và câu phán chí mạng của học bá lớp trưởng!",
      "duration": "00:38",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/4443007652619218/"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 5,
      "ep": "Tập 05",
      "title": "Cô em họ giả vờ tăng ca, giả vờ trẹo chân đòi anh họ đưa về và chiêu phản đòn khét lẹt của Hỏa Hỏa!",
      "duration": "01:14",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/3345894785799759/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 15,
      "ep": "Tập 15",
      "title": "Học sinh mới giả vờ trà xanh vu oan Tiểu Đậu giữa lớp và màn bảo kê cực gắt của dàn Thần Tiên!",
      "duration": "01:08",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1478674974412973/"
    },
    {
      "series": "asi",
      "channel": "xechill",
      "epNum": 4,
      "ep": "Tập 04",
      "title": "Ác mộng về quê gặp họ hàng vai vế cao: Ông cụ râu bạc 90 tuổi hóa ra là... cháu ngoại?!",
      "duration": "00:46",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/30585854957681042/"
    },
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 4,
      "ep": "Tập 04",
      "title": "Mua tôm nõn cá basa đông lạnh về rã đông teo tóp còn một nhúm? Xem ngay sự thật phía sau!",
      "duration": "01:11",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/2057335121623258/"
    },
    {
      "series": "traanhitrung",
      "channel": "goctro",
      "epNum": 4,
      "ep": "Tập 04",
      "title": "Cậu bạn sụt sùi kể chuyện chia tay \"người ấy\" gắn bó 3 năm và cú lật kèo kinh hoàng!",
      "duration": "01:07",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1701588301592623/"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 4,
      "ep": "Tập 04",
      "title": "Gã đồng nghiệp định học mót chiêu mua cà phê lấy lòng chủ tịch, nhận cái kết đi Châu Phi!",
      "duration": "01:18",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1108445842171297/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 14,
      "ep": "Tập 14",
      "title": "Lộ diện phần thưởng cuối kỳ trường Thần Tiên: Hạng 1 đỉnh hơn cả Kim Đan 500 năm?!",
      "duration": "00:52",
      "status": "published",
      "isNew": true,
      "fbUrl": "https://www.facebook.com/reel/1141338678735468/"
    },
    {
      "series": "asi",
      "channel": "xechill",
      "epNum": 3,
      "ep": "Tập 03",
      "title": "Đi đo thân nhiệt mà diễn sâu như sắp hy sinh vì nhau, và pha chốt hạ không ai ngờ tới!",
      "duration": "01:21",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1837588734055058/"
    },
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 3,
      "ep": "Tập 03",
      "title": "\"Bào ngư bản bình dân\": Sinh vật hóa thạch sống 400 triệu năm nhất quyết không chịu tiến hóa!",
      "duration": "01:06",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1604522665032153/"
    },
    {
      "series": "traanhitrung",
      "channel": "goctro",
      "epNum": 3,
      "ep": "Tập 03",
      "title": "Khoảnh khắc ê chề nhất đời học sinh: Đi nhà tắm hơi công cộng gặp ngay thầy chủ nhiệm!",
      "duration": "00:42",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/41850056677926320/"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 3,
      "ep": "Tập 03",
      "title": "Đi du lịch gặp ngay cậu bạn thân khác giới thích ra vẻ, xem Cẩu Ca xử lý ngọt xớt!",
      "duration": "01:00",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1537797454837716/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 13,
      "ep": "Tập 13",
      "title": "Bị mách mang cả kho đồ ăn vặt vào lớp, lên phòng Hiệu Trưởng và cú quay xe cực khét!",
      "duration": "00:50",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1470251954529977/"
    },
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 2,
      "ep": "Tập 02",
      "title": "Bạn có biết tại sao Alibaba lại đọc \"Vừng ơi mở ra\" mà không phải hạt đậu hay hạt ngô?",
      "duration": "00:54",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/2377621186368251/"
    },
    {
      "series": "traanhitrung",
      "channel": "goctro",
      "epNum": 2,
      "ep": "Tập 02",
      "title": "Cả hội con trai thi nhau ra chiêu dỗ bạn nữ khóc và cái kết cười ra nước mắt!",
      "duration": "01:02",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/2039417800109452/"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 2,
      "ep": "Tập 02",
      "title": "Nhân viên bán hàng mỉa mai khách là hạ đẳng, ai ngờ đó chính là Chủ tịch tập đoàn!",
      "duration": "01:09",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1193380230029843/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 12,
      "ep": "Tập 12",
      "title": "Trải nghiệm làm shipper order hộ ở lớp Thần Tiên: Được tặng hẳn bảo bối Long Cung!",
      "duration": "00:40",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/2031340574208959/"
    },
    {
      "series": "asi",
      "channel": "xechill",
      "epNum": 1,
      "ep": "Tập 01",
      "title": "Chị em học ngay tuyệt chiêu trị mấy ông hay chê bai con gái của Tiểu Linh Đang!",
      "duration": "00:50",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/2410167859721102/"
    },
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 1,
      "ep": "Tập 01",
      "title": "Kiến thức mong bạn không bao giờ phải dùng: Xử lý thế nào khi ăn bị nghẹn hóc dị vật?",
      "duration": "00:53",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1180673908151231/"
    },
    {
      "series": "traanhitrung",
      "channel": "goctro",
      "epNum": 1,
      "ep": "Tập 01",
      "title": "Khi thầy gọi lên giảng bài mà diễn y chang streamer livestream chốt đơn: 3-2-1 lên link!",
      "duration": "01:14",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/2390358434834280/"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 1,
      "ep": "Tập 01",
      "title": "Mẹ chồng dắt thanh mai trúc mã trà xanh về nhà và pha vả mặt đỉnh cao của Cẩu Ca!",
      "duration": "01:05",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/2104142356935983/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 11,
      "ep": "Tập 11",
      "title": "Khổ hình loài người khiến thần tiên cấp max cũng phải quỳ gối xin tha!",
      "duration": "00:29",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1627995591860498/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 10,
      "ep": "Tập 10",
      "title": "Người Giả đột nhập lớp học! Chiêu nhận diện anh em thật cực tỉnh",
      "duration": "00:45",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1156552730497681/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 9,
      "ep": "Tập 09",
      "title": "Khi bạn phải chạy trốn sinh tử cùng hội lớp phó Sử - Văn - Lý",
      "duration": "00:58",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1166277295883585/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 8,
      "ep": "Tập 08",
      "title": "Căng tin trường học hóa phó bản Người Giả cực căng",
      "duration": "00:55",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/997567806310611/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 7,
      "ep": "Tập 07",
      "title": "Lọt vào phó bản lớp học Người Giả, trả lời sai 1 câu là biến mất",
      "duration": "00:57",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1145112911735474/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 6,
      "ep": "Tập 06",
      "title": "Chạy ngay! Trường học bất ngờ biến thành mật thất thử thách",
      "duration": "01:08",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/2358225798275265/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 5,
      "ep": "Tập 05",
      "title": "Kỳ thi sinh tử liên hoàn! Bạn trụ được tới ải thứ mấy?",
      "duration": "01:11",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1509362451007335/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 3,
      "ep": "Tập 03",
      "title": "Đại chiến bảo tàng hóa thạch! Mèo điên chặn hết đường lui",
      "duration": "01:27",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/2266635047226579/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 2,
      "ep": "Tập 02",
      "title": "Đếm ngược bị mèo điên truy sát! Sinh tồn bằng siêu năng lực Ghép-3",
      "duration": "01:36",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/2053595991969212/"
    },
    {
      "series": "giacat",
      "channel": "goccay",
      "epNum": 1,
      "ep": "Tập 01",
      "title": "Chạm gì biến nấy! Mèo máy truy sát & cú lật kèo hành tây - bỏng ngô",
      "duration": "02:02",
      "status": "published",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/reel/1421232163133137/"
    },
    {
      "series": "manhba",
      "channel": "xechill",
      "epNum": 5,
      "ep": "Tập 05",
      "title": "Mạnh Bà Thức Tỉnh: Lộ thân phận chấn động của nam tử tóc trắng — từng là Thanh Hư Chân Quân giám sát Tam Giới!",
      "duration": "01:14",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/1528202947041414"
    },
    {
      "series": "manhba",
      "channel": "xechill",
      "epNum": 6,
      "ep": "Tập 06",
      "title": "Mạnh Bà Thức Tỉnh: Dạ thám Vô Gian Quỷ Thị — truy tìm bí phương Thất Khổ Thang & lời cảnh báo lạnh gáy!",
      "duration": "01:33",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/1528202947041414"
    },
    {
      "series": "manhba",
      "channel": "xechill",
      "epNum": 7,
      "ep": "Tập 07",
      "title": "Mạnh Bà Thức Tỉnh: Cổ quyển tiết lộ nguyên liệu rợn người của Thất Khổ Thang & lời tuyên chiến Địa Phủ!",
      "duration": "01:33",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/1528202947041414"
    },
    {
      "series": "traanhitrung",
      "channel": "goctro",
      "epNum": 9,
      "ep": "Tập 09",
      "title": "Mua cái thìa nhận về miếng sắt phẳng lì, gọi tổng đài CSKH còn bị mắng ngược muốn tăng xông!",
      "duration": "00:51",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/1496557503546625"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 10,
      "ep": "Tập 10",
      "title": "Cố gồng làm tiểu thư thục nữ vì sợ bị đá, ai ngờ pha vác bình nước lại khiến tổng tài vả mặt trà xanh cực gắt!",
      "duration": "01:17",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/683605718170621"
    },
    {
      "series": "traanhitrung",
      "channel": "goctro",
      "epNum": 10,
      "ep": "Tập 10",
      "title": "1 ngày đi học của Vương Cường: Cúi đầu né gọi bài, rủ nhau đi vệ sinh & cái kết đứng phạt cùng đồng đội báo hại!",
      "duration": "00:38",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/1496557503546625"
    },
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 10,
      "ep": "Tập 10",
      "title": "Cảnh báo loài 'Cá Dầu' giả mạo Cá Tuyết: Ăn xong mất kiểm soát vì 90% thịt là chất béo sáp!",
      "duration": "00:38",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/1521645491023003"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 11,
      "ep": "Tập 11",
      "title": "Giữa trời đông cãi nhau với tổng tài, nam phụ vừa xúi chia tay liền bị Cẩu Ca vả mặt bằng một hành động cực ngọt!",
      "duration": "00:58",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/683605718170621"
    },
    {
      "series": "traanhitrung",
      "channel": "goctro",
      "epNum": 11,
      "ep": "Tập 11",
      "title": "Một tiết Tiếng Anh dùng cạn sạch vốn từ cả đời học sinh & pha chào thầy ra hành lang cười muốn xỉu!",
      "duration": "00:33",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/1496557503546625"
    },
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 11,
      "ep": "Tập 11",
      "title": "Sự thật khoa học: Cứ ăn đồ cay là đau bụng không phải do quán pha hóa chất, mà vì lý do đau lòng này!",
      "duration": "01:05",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/1521645491023003"
    },
    {
      "series": "cauca",
      "channel": "nhu",
      "epNum": 12,
      "ep": "Tập 12",
      "title": "Quá khứ tổng tài học tán gái siêu vụng về: Trùm áo che mặt crush & plot twist xúc động từ chàng trai tương lai!",
      "duration": "00:57",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/683605718170621"
    },
    {
      "series": "batbachngat",
      "channel": "boss",
      "epNum": 12,
      "ep": "Tập 12",
      "title": "Nhìn thì ghê nhưng đắt như vàng: Sự thật về Sá Sùng biển — 'Đông trùng hạ thảo' khiến giới sành ăn phát cuồng!",
      "duration": "00:58",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/1521645491023003"
    },
    {
      "series": "chomsao",
      "channel": "goccay",
      "epNum": 18,
      "ep": "Tập 18",
      "title": "Chủ quầy ném vòng chơi bẩn gặp ngay 3 cao thủ phá sản sạch sạp!",
      "duration": "00:57",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/tiemphimgoccay55/"
    },
    {
      "series": "chomsao",
      "channel": "goccay",
      "epNum": 19,
      "ep": "Tập 19",
      "title": "Thẻ Sao Chép Siêu Năng Lực đại náo lớp học & pha trốn cô giáo đi vào lòng đất!",
      "duration": "01:28",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/tiemphimgoccay55/"
    },
    {
      "series": "chomsao",
      "channel": "goccay",
      "epNum": 20,
      "ep": "Tập 20",
      "title": "Người ngoài hành tinh đem 3 vũ khí bí mật xuống chơi khăm lớp Chòm Sao & cái kết bay màu!",
      "duration": "01:09",
      "status": "scheduled",
      "isNew": false,
      "fbUrl": "https://www.facebook.com/tiemphimgoccay55/"
    }
  ]
};
