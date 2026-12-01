// =========================================================================
// CẤU HÌNH TRANG TIỆM PHIM GỐC CÂY — BẠN CHỈ CẦN SỬA FILE NÀY LÀ XONG!
// =========================================================================

window.SITE_CONFIG = {
  brandName: "Tiệm Phim Gốc Cây",
  handle: "@tiemphimgoccay55",
  tagline: "Ghé gốc cây cày hoạt hình ngắn vietsub & lồng tiếng cực cuốn mỗi ngày",
  facebookUrl: "https://www.facebook.com/tiemphimgoccay55/",

  // 1. THÔNG TIN DONATE (Điền mã ngân hàng chuẩn VietQR: MB, VCB, TCB, ACB, TPB, BIDV, VPB, MOMO...)
  donate: {
    bankCode: "TIMO",               // Timo by BVBank (BIN 963388)
    bankName: "Timo (BVBank)",
    accountNumber: "9021367811087",
    accountName: "NGUYEN NGOC NAM",
    defaultNote: "Moi Goc Cay ly tra da",
    momoPhone: "",
  },

  // 2. GIỎ HÀNG SHOPEE AFFILIATE (Thay link s.shopee.vn/... và ảnh sản phẩm của bạn)
  shopeeItems: [
    {
      title: "Combo Bỏng Ngô Bơ Caramel Cày Phim Đêm (Hũ lớn)",
      price: "49.000đ",
      tag: "Best Seller",
      img: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=500&q=80",
      url: "https://shopee.vn/", // <-- Dán link Aff s.shopee.vn/... vào đây
    },
    {
      title: "Giá Đỡ Điện Thoại Kẹp Đầu Giường Xoay 360°",
      price: "65.000đ",
      tag: "Cày Phim Đã",
      img: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=500&q=80",
      url: "https://shopee.vn/", // <-- Dán link Aff s.shopee.vn/... vào đây
    },
    {
      title: "Tai Nghe Bluetooth Chống Ồn Đeo Nằm Không Đau Tai",
      price: "149.000đ",
      tag: "Deal Xtra",
      img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80",
      url: "https://shopee.vn/", // <-- Dán link Aff s.shopee.vn/... vào đây
    },
    {
      title: "Khô Gà Lá Chanh Siêu Giòn 500g Ăn Vặt Xả Stress",
      price: "79.000đ",
      tag: "Hot",
      img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=500&q=80",
      url: "https://shopee.vn/", // <-- Dán link Aff s.shopee.vn/... vào đây
    },
  ],

  // 3. DANH MỤC PHIM ĐÃ ĐĂNG (Mỗi khi đăng xong 1 tập trên FB, dán link bài viết vào trường fbUrl)
  categories: ["Tất cả", "Siêu Năng Lực", "Phó Bản Người Giả", "Học Đường Hài"],
  episodes: [
    {
      ep: "Tập 01",
      title: "Chạm gì biến nấy! Mèo máy truy sát & cú lật kèo hành tây - bỏng ngô",
      category: "Siêu Năng Lực",
      duration: "02:02",
      fbUrl: "https://www.facebook.com/tiemphimgoccay55/", // <-- Dán link video FB sau khi đăng
    },
    {
      ep: "Tập 02",
      title: "Đếm ngược bị mèo điên truy sát! Sinh tồn bằng siêu năng lực Ghép-3",
      category: "Siêu Năng Lực",
      duration: "01:32",
      fbUrl: "https://www.facebook.com/tiemphimgoccay55/",
    },
    {
      ep: "Tập 03",
      title: "Đại chiến bảo tàng! Mèo điên chặn hết đường lui",
      category: "Siêu Năng Lực",
      duration: "01:24",
      fbUrl: "https://www.facebook.com/tiemphimgoccay55/",
    },
    {
      ep: "Tập 04",
      title: "Bài test Người Giả! Không biết mấy câu này là bay màu ngay",
      category: "Phó Bản Người Giả",
      duration: "01:08",
      fbUrl: "https://www.facebook.com/tiemphimgoccay55/",
    },
    {
      ep: "Tập 05",
      title: "Kỳ thi sinh tử liên hoàn! Bạn trụ được tới ải thứ mấy?",
      category: "Học Đường Hài",
      duration: "01:07",
      fbUrl: "https://www.facebook.com/tiemphimgoccay55/",
    },
    {
      ep: "Tập 06",
      title: "Chạy ngay! Trường học bất ngờ biến thành mật thất thử thách",
      category: "Học Đường Hài",
      duration: "01:05",
      fbUrl: "https://www.facebook.com/tiemphimgoccay55/",
    },
    {
      ep: "Tập 07",
      title: "Lọt vào phó bản lớp học Người Giả, trả lời sai 1 câu là biến mất",
      category: "Phó Bản Người Giả",
      duration: "00:53",
      fbUrl: "https://www.facebook.com/tiemphimgoccay55/",
    },
    {
      ep: "Tập 08",
      title: "Căng tin trường học hóa phó bản Người Giả cực căng",
      category: "Phó Bản Người Giả",
      duration: "00:52",
      fbUrl: "https://www.facebook.com/tiemphimgoccay55/",
    },
    {
      ep: "Tập 09",
      title: "Khi bạn phải chạy trốn sinh tử cùng hội lớp phó các môn học",
      category: "Học Đường Hài",
      duration: "00:55",
      fbUrl: "https://www.facebook.com/tiemphimgoccay55/",
    },
    {
      ep: "Tập 10",
      title: "Người Giả đột nhập lớp học! Chiêu nhận diện bạn học giả cực tỉnh",
      category: "Phó Bản Người Giả",
      duration: "00:40",
      fbUrl: "https://www.facebook.com/tiemphimgoccay55/",
    },
  ],
};
