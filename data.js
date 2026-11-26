window.APP_DATA = {
  roles: {
    customer: {
      key: 'customer',
      label: 'Khách hàng',
      name: 'Nguyễn Minh Khôi',
      initials: 'NK',
      username: 'nguyenminhkhoi',
      phone: '0903 456 789',
      email: 'khoi.nm@example.com',
      address: 'TP.HCM',
      joined: '05/01/2026',
      bellCount: 2,
      defaultScreen: 'MH-02a',
      menus: [
        { id: 'home', label: 'Trang chủ', screen: 'MH-02a' },
        {
          id: 'quote',
          label: 'Dịch vụ và báo giá',
          items: [
            { label: 'Xem báo giá dịch vụ', screen: 'MH-04a' },
            { label: 'Tra cứu bảng giá', screen: 'MH-04b' },
            { label: 'Tính chi phí dự kiến', screen: 'MH-04c' }
          ]
        },
        {
          id: 'my-requests',
          label: 'Yêu cầu cứu hộ của tôi',
          items: [
            { label: 'Gửi yêu cầu cứu hộ', screen: 'MH-03a' },
            { label: 'Theo dõi tiến trình cứu hộ', screen: 'MH-05a' },
            { label: 'Hủy yêu cầu cứu hộ', screen: 'MH-05c' },
            { label: 'Thanh toán dịch vụ', screen: 'MH-06a' }
          ]
        }
      ]
    },
    coordinator: {
      key: 'coordinator',
      label: 'Điều phối viên',
      name: 'Phạm Thu Hà',
      initials: 'PH',
      username: 'phamthuha',
      phone: '0908 135 790',
      email: 'ha.pt@cuuholuudong.vn',
      address: 'TP.HCM',
      joined: '10/12/2025',
      bellCount: 5,
      defaultScreen: 'MH-02b',
      menus: [
        { id: 'home', label: 'Trang chủ', screen: 'MH-02b' },
        {
          id: 'dispatch',
          label: 'Tiếp nhận và điều phối',
          items: [
            { label: 'Tiếp nhận yêu cầu cứu hộ', screen: 'MH-07a' },
            { label: 'Điều phối nhân viên cứu hộ', screen: 'MH-08a' },
            { label: 'Theo dõi tiến trình cứu hộ', screen: 'MH-05a' }
          ]
        }
      ]
    },
    partner: {
      key: 'partner',
      label: 'Đối tác cứu hộ',
      name: 'Cứu hộ An Phát',
      initials: 'AP',
      username: 'cuuhoanphat',
      phone: '028 3456 7890',
      email: 'anphat@cuuholuudong.vn',
      address: 'TP.HCM',
      joined: '20/12/2025',
      bellCount: 2,
      defaultScreen: 'MH-09a',
      menus: [
        { id: 'home', label: 'Trang chủ', screen: 'MH-09a' },
        {
          id: 'tasks',
          label: 'Nhiệm vụ được giao',
          items: [
            { label: 'Phản hồi nhiệm vụ được giao', screen: 'MH-09a' },
            { label: 'Cập nhật trạng thái nhiệm vụ', screen: 'MH-10a' }
          ]
        }
      ]
    },
    staff: {
      key: 'staff',
      label: 'Nhân viên cứu hộ',
      name: 'Trần Văn Hùng',
      initials: 'TH',
      username: 'tranvanhung',
      phone: '0912 345 678',
      email: 'hung.tv@cuuholuudong.vn',
      address: 'TP.HCM',
      joined: '22/12/2025',
      bellCount: 1,
      defaultScreen: 'MH-10a',
      menus: [
        { id: 'home', label: 'Trang chủ', screen: 'MH-10a' },
        {
          id: 'tasks',
          label: 'Nhiệm vụ được giao',
          items: [
            { label: 'Phản hồi nhiệm vụ được giao', screen: 'MH-09a' },
            { label: 'Cập nhật trạng thái nhiệm vụ', screen: 'MH-10a' }
          ]
        }
      ]
    },
    admin: {
      key: 'admin',
      label: 'Quản trị viên',
      name: 'Võ Thanh Tùng',
      initials: 'VT',
      username: 'vothanhtung',
      phone: '0909 000 111',
      email: 'tung.vt@cuuholuudong.vn',
      address: 'TP.HCM',
      joined: '01/12/2025',
      bellCount: 3,
      defaultScreen: 'MH-11a',
      menus: [
        { id: 'home', label: 'Trang chủ', screen: 'MH-02b' },
        {
          id: 'dispatch',
          label: 'Tiếp nhận và điều phối',
          items: [
            { label: 'Tiếp nhận yêu cầu cứu hộ', screen: 'MH-07a' },
            { label: 'Điều phối nhân viên cứu hộ', screen: 'MH-08a' },
            { label: 'Theo dõi tiến trình cứu hộ', screen: 'MH-05a' }
          ]
        },
        {
          id: 'admin',
          label: 'Quản trị',
          items: [
            { label: 'Quản lý tài khoản người dùng', screen: 'MH-11a' },
            { label: 'Quản lý dịch vụ và bảng giá', screen: 'MH-12a' }
          ]
        }
      ]
    }
  },

  badgeClass: {
    'Chờ tiếp nhận': 'badge-cho-tiep-nhan',
    'Đã tiếp nhận': 'badge-da-tiep-nhan',
    'Chờ phản hồi': 'badge-cho-phan-hoi',
    'Đã chấp nhận': 'badge-da-chap-nhan',
    'Đã hoàn thành': 'badge-da-hoan-thanh',
    'Đã từ chối': 'badge-da-tu-choi',
    'Đã hủy': 'badge-da-huy',
    'Chưa thanh toán': 'badge-chua-thanh-toan',
    'Đã thanh toán': 'badge-da-thanh-toan',
    'Giao dịch thất bại': 'badge-giao-dich-that-bai',
    'Sẵn sàng': 'badge-san-sang',
    'Bận': 'badge-ban',
    'Hoạt động': 'badge-hoat-dong',
    'Đã khóa': 'badge-da-khoa',
    'Đang cung cấp': 'badge-dang-cung-cap',
    'Ngừng cung cấp': 'badge-ngung-cung-cap'
  },

  services: [
    {
      code: 'DV01',
      name: 'Kéo xe máy',
      vehicleType: 'Xe máy',
      vehicle: 'Xe kéo xe máy',
      basePrice: 150000,
      baseKm: 5,
      perKm: 10000,
      baseLabel: '150.000 đ',
      perKmLabel: '10.000 đ/km',
      note: 'Đã gồm 5 km đầu',
      updatedAt: '01/11/2026',
      status: 'Đang cung cấp',
      desc: 'Kéo xe máy bị hỏng, chết máy hoặc gặp sự cố trên đường về cửa hàng sửa chữa hoặc địa điểm khách hàng yêu cầu.'
    },
    {
      code: 'DV02',
      name: 'Kéo ô tô dưới 7 chỗ',
      vehicleType: 'Ô tô dưới 7 chỗ',
      vehicle: 'Xe kéo ô tô',
      basePrice: 800000,
      baseKm: 10,
      perKm: 25000,
      baseLabel: '800.000 đ',
      perKmLabel: '25.000 đ/km',
      note: 'Đã gồm 10 km đầu',
      updatedAt: '01/11/2026',
      status: 'Đang cung cấp',
      desc: 'Kéo ô tô dưới 7 chỗ bị hỏng hoặc gặp tai nạn về gara gần nhất hoặc địa điểm khách hàng chọn.'
    },
    {
      code: 'DV03',
      name: 'Kéo ô tô 7 chỗ trở lên',
      vehicleType: 'Ô tô 7 chỗ trở lên',
      vehicle: 'Xe kéo ô tô',
      basePrice: 1200000,
      baseKm: 10,
      perKm: 35000,
      baseLabel: '1.200.000 đ',
      perKmLabel: '35.000 đ/km',
      note: 'Đã gồm 10 km đầu',
      updatedAt: '01/11/2026',
      status: 'Đang cung cấp',
      desc: 'Kéo ô tô 7 chỗ trở lên, SUV cỡ lớn hoặc xe bán tải bằng xe cứu hộ chuyên dụng.'
    },
    {
      code: 'DV04',
      name: 'Sửa chữa tại chỗ',
      vehicleType: 'Ô tô dưới 7 chỗ',
      vehicle: 'Xe sửa chữa lưu động',
      basePrice: 200000,
      baseKm: 0,
      perKm: 0,
      baseLabel: '200.000 đ',
      perKmLabel: '–',
      note: 'Chưa gồm phụ tùng',
      updatedAt: '01/11/2026',
      status: 'Đang cung cấp',
      desc: 'Kiểm tra và khắc phục các sự cố kỹ thuật cơ bản ngay tại hiện trường để phương tiện có thể tiếp tục di chuyển.'
    },
    {
      code: 'DV05',
      name: 'Thay lốp, vá lốp',
      vehicleType: 'Xe máy',
      vehicle: 'Xe sửa chữa lưu động',
      basePrice: 100000,
      baseKm: 0,
      perKm: 0,
      baseLabel: '100.000 đ',
      perKmLabel: '–',
      note: '–',
      updatedAt: '01/11/2026',
      status: 'Đang cung cấp',
      desc: 'Vá lốp lưu động hoặc hỗ trợ thay lốp dự phòng nhanh chóng tại vị trí xe gặp sự cố.'
    },
    {
      code: 'DV06',
      name: 'Kích bình ắc quy',
      vehicleType: 'Ô tô dưới 7 chỗ',
      vehicle: 'Xe sửa chữa lưu động',
      basePrice: 150000,
      baseKm: 0,
      perKm: 0,
      baseLabel: '150.000 đ',
      perKmLabel: '–',
      note: '–',
      updatedAt: '01/11/2026',
      status: 'Đang cung cấp',
      desc: 'Kích bình ắc quy 12V/24V cho xe không khởi động được do yếu bình hoặc hết điện.'
    },
    {
      code: 'DV07',
      name: 'Tiếp nhiên liệu khẩn cấp',
      vehicleType: 'Ô tô dưới 7 chỗ',
      vehicle: 'Xe sửa chữa lưu động',
      basePrice: 120000,
      baseKm: 0,
      perKm: 0,
      baseLabel: '120.000 đ',
      perKmLabel: '–',
      note: 'Chưa gồm nhiên liệu',
      updatedAt: '15/09/2026',
      status: 'Ngừng cung cấp',
      desc: 'Cung cấp nhiên liệu khẩn cấp giúp phương tiện di chuyển tới trạm xăng gần nhất.'
    }
  ],

  myRequests: [
    {
      id: 'YC-0125',
      service: 'Kéo ô tô dưới 7 chỗ',
      incident: 'Xe chết máy, không khởi động được',
      sentAt: '25/11/2026 08:15',
      location: 'Xa lộ Hà Nội, gần cầu Rạch Chiếc, TP.HCM',
      status: 'Đã chấp nhận',
      payStatus: null,
      partner: 'Cứu hộ An Phát',
      staff: 'Trần Văn Hùng · 0912 345 678',
      vehicle: 'Xe kéo ô tô 51D-678.90',
      eta: '08:55',
      timeline: [
        { time: '08:15', title: 'Gửi yêu cầu cứu hộ', desc: 'Khách hàng gửi yêu cầu, chờ tiếp nhận.', state: 'done' },
        { time: '08:18', title: 'Điều phối viên tiếp nhận yêu cầu', desc: 'Phạm Thu Hà đã xác thực và tiếp nhận.', state: 'done' },
        { time: '08:22', title: 'Gửi lệnh điều phối', desc: 'Đã gửi đến đơn vị Cứu hộ An Phát.', state: 'done' },
        { time: '08:25', title: 'Đối tác chấp nhận nhiệm vụ', desc: 'Phân công Trần Văn Hùng, xe kéo 51D-678.90.', state: 'done' },
        { time: '08:40', title: 'Cập nhật lộ trình', desc: 'Nhân viên đang di chuyển, còn cách khoảng 3,2 km.', state: 'current' },
        { time: '–', title: 'Hoàn thành nhiệm vụ', desc: '', state: 'pending' }
      ]
    },
    {
      id: 'YC-0118',
      service: 'Kéo ô tô dưới 7 chỗ',
      incident: 'Xe chết máy trên Quốc lộ 13',
      sentAt: '20/11/2026 22:30',
      location: 'Quốc lộ 13, TP.HCM',
      status: 'Đã hoàn thành',
      payStatus: 'Chưa thanh toán',
      partner: 'Cứu hộ Minh Tâm',
      staff: 'Nguyễn Hoàng Long · 0905 112 334',
      vehicle: 'Xe kéo ô tô 51D-334.55',
      eta: '23:35',
      timeline: [
        { time: '22:30', title: 'Gửi yêu cầu cứu hộ', desc: 'Khách hàng gửi yêu cầu, chờ tiếp nhận.', state: 'done' },
        { time: '22:34', title: 'Điều phối viên tiếp nhận yêu cầu', desc: 'Phạm Thu Hà đã xác thực và tiếp nhận.', state: 'done' },
        { time: '22:38', title: 'Đối tác chấp nhận nhiệm vụ', desc: 'Cứu hộ Minh Tâm phân công xe kéo 51D-334.55.', state: 'done' },
        { time: '23:35', title: 'Hoàn thành nhiệm vụ', desc: 'Đã kéo xe về gara an toàn (quãng đường 16 km).', state: 'done' }
      ]
    },
    {
      id: 'YC-0071',
      service: 'Thay lốp, vá lốp',
      incident: 'Thủng lốp sau',
      sentAt: '15/10/2026 07:05',
      location: 'Đường Phạm Văn Đồng, TP.HCM',
      status: 'Đã hủy',
      payStatus: null,
      partner: '–',
      staff: '–',
      vehicle: '–',
      eta: '–',
      timeline: [
        { time: '07:05', title: 'Gửi yêu cầu cứu hộ', desc: 'Khách hàng gửi yêu cầu, chờ tiếp nhận.', state: 'done' },
        { time: '07:09', title: 'Hủy yêu cầu cứu hộ', desc: 'Khách hàng chủ động hủy yêu cầu.', state: 'done' }
      ]
    }
  ],

  incomingRequests: [
    { id: 'YC-0130', customer: 'Lê Thị Mai', phone: '0938 112 233', username: 'lethimai', created: '18/05/2026', incident: 'Xe máy thủng lốp', vehicleType: 'Xe máy', location: 'Đường Nguyễn Văn Linh, TP.HCM', time: '09:02', fullTime: '25/11/2026 09:02', status: 'Chờ tiếp nhận', desc: 'Xe máy bị cán đinh ở lốp sau, không thể dắt đi xa.', quote: 'Thay lốp, vá lốp – 100.000 đ' },
    { id: 'YC-0129', customer: 'Hoàng Đức Anh', phone: '0977 654 321', username: 'hoangducanh', created: '12/03/2026', incident: 'Ô tô hết ắc quy', vehicleType: 'Ô tô dưới 7 chỗ', location: 'Số 2 Võ Oanh, TP.HCM', time: '08:57', fullTime: '25/11/2026 08:57', status: 'Chờ tiếp nhận', desc: 'Xe để qua đêm, sáng đề không nổ, đèn trên bảng đồng hồ rất mờ.', quote: 'Kích bình ắc quy – 150.000 đ' },
    { id: 'YC-0128', customer: 'Đặng Ngọc Trâm', phone: '0901 222 444', username: 'dangngoctram', created: '04/02/2026', incident: 'Ô tô thủng lốp', vehicleType: 'Ô tô dưới 7 chỗ', location: 'Đường Cộng Hòa, TP.HCM', time: '08:51', fullTime: '25/11/2026 08:51', status: 'Chờ tiếp nhận', desc: 'Lốp trước bên phải bị xẹp hoàn toàn khi đang di chuyển.', quote: 'Thay lốp, vá lốp – 100.000 đ' },
    { id: 'YC-0127', customer: 'Bùi Quang Huy', phone: '0868 777 999', username: 'buiquanghuy', created: '19/01/2026', incident: 'Xe máy chết máy', vehicleType: 'Xe máy', location: 'Đường Điện Biên Phủ, TP.HCM', time: '08:44', fullTime: '25/11/2026 08:44', status: 'Chờ tiếp nhận', desc: 'Xe tắt máy đột ngột giữa đường, đề không lên.', quote: 'Kéo xe máy – 150.000 đ' },
    { id: 'YC-0126', customer: 'Ngô Thanh Vy', phone: '0939 888 111', username: 'ngothanhvy', created: '11/04/2026', incident: 'Ô tô hết nhiên liệu', vehicleType: 'Ô tô dưới 7 chỗ', location: 'Đại lộ Võ Văn Kiệt, TP.HCM', time: '08:40', fullTime: '25/11/2026 08:40', status: 'Chờ tiếp nhận', desc: 'Xe báo hết xăng giữa đại lộ, cách trạm xăng gần nhất khoảng 3 km.', quote: 'Sửa chữa tại chỗ – 200.000 đ' },
    { id: 'YC-0124', customer: 'Phan Mỹ Linh', phone: '0907 333 555', username: 'phanmylinh', created: '08/01/2026', incident: 'Ô tô va chạm nhẹ', vehicleType: 'Ô tô dưới 7 chỗ', location: 'Quốc lộ 1A, Bình Chánh, TP.HCM', time: '08:28', fullTime: '25/11/2026 08:28', status: 'Đã tiếp nhận', desc: 'Xe bị va chạm phần đầu, không di chuyển được cần xe kéo.', quote: 'Kéo ô tô dưới 7 chỗ – 800.000 đ' },
    { id: 'YC-0123', customer: 'Trịnh Gia Bảo', phone: '0918 444 666', username: 'trinhgiabao', created: '25/02/2026', incident: 'Xe máy chết máy', vehicleType: 'Xe máy', location: 'Cầu Sài Gòn, TP.HCM', time: '08:20', fullTime: '25/11/2026 08:20', status: 'Đã tiếp nhận', desc: 'Xe máy chết máy trên cầu Sài Gòn.', quote: 'Kéo xe máy – 150.000 đ' },
    { id: 'YC-0121', customer: 'Nguyễn Văn Sơn', phone: '0904 999 222', username: 'nguyenvanson', created: '15/06/2026', incident: 'Ô tô hết ắc quy', vehicleType: 'Ô tô dưới 7 chỗ', location: 'Đường Nguyễn Thị Minh Khai, TP.HCM', time: '07:50', fullTime: '25/11/2026 07:50', status: 'Đã từ chối', desc: 'Không liên hệ được khách hàng qua số điện thoại đăng ký.', quote: 'Kích bình ắc quy – 150.000 đ' }
  ],

  dispatchQueue: [
    { id: 'YC-0129', incident: 'Ô tô hết ắc quy', location: 'Số 2 Võ Oanh, TP.HCM', status: 'Đã tiếp nhận', radius: '10 km', vehicle: 'Xe sửa chữa lưu động', hasUnits: true },
    { id: 'YC-0124', incident: 'Ô tô va chạm nhẹ', location: 'Quốc lộ 1A, Bình Chánh, TP.HCM', status: 'Đã tiếp nhận', radius: '5 km', vehicle: 'Xe kéo ô tô', hasUnits: false },
    { id: 'YC-0123', incident: 'Xe máy chết máy', location: 'Cầu Sài Gòn, TP.HCM', status: 'Đã tiếp nhận', radius: '10 km', vehicle: 'Xe kéo xe máy', hasUnits: true }
  ],

  partnerTasksPending: [
    {
      id: 'NV-0412',
      reqId: 'YC-0129',
      service: 'Kích bình ắc quy',
      distance: '2,1 km',
      assignedAt: '09:10',
      fullAssignedAt: '25/11/2026 09:10',
      assignedBy: 'Phạm Thu Hà',
      customer: 'Hoàng Đức Anh · 0977 654 321',
      location: 'Số 2 Võ Oanh, TP.HCM (cách 2,1 km)',
      desc: 'Xe để qua đêm, sáng đề không nổ, đèn trên bảng đồng hồ rất mờ.',
      note: 'Xe đỗ ở tầng hầm B1, lối vào từ cổng phụ.',
      status: 'Chờ phản hồi'
    },
    {
      id: 'NV-0413',
      reqId: 'YC-0123',
      service: 'Kéo xe máy',
      distance: '4,6 km',
      assignedAt: '09:14',
      fullAssignedAt: '25/11/2026 09:14',
      assignedBy: 'Phạm Thu Hà',
      customer: 'Trịnh Gia Bảo · 0918 444 666',
      location: 'Cầu Sài Gòn, TP.HCM (cách 4,6 km)',
      desc: 'Xe máy chết máy giữa cầu Sài Gòn, cần kéo về tiệm sửa xe gần nhất.',
      note: 'Chú ý làn xe máy hướng về Thủ Đức.',
      status: 'Chờ phản hồi'
    }
  ],

  activeTasks: [
    {
      id: 'NV-0405',
      reqId: 'YC-0125',
      service: 'Kéo ô tô dưới 7 chỗ',
      staff: 'Trần Văn Hùng',
      vehicle: 'Xe kéo ô tô 51D-678.90',
      customer: 'Nguyễn Minh Khôi · 0903 456 789',
      location: 'Xa lộ Hà Nội, gần cầu Rạch Chiếc, TP.HCM',
      status: 'Đã chấp nhận',
      chip: 'Còn 3,2 km · dự kiến đến 08:55',
      updates: [
        '08:25 – Nhận nhiệm vụ',
        '08:40 – Cập nhật lộ trình: còn 3,2 km'
      ]
    },
    {
      id: 'NV-0412',
      reqId: 'YC-0129',
      service: 'Kích bình ắc quy',
      staff: 'Lê Quốc Bảo',
      vehicle: 'Xe sửa chữa lưu động 51C-246.80',
      customer: 'Hoàng Đức Anh · 0977 654 321',
      location: 'Số 2 Võ Oanh, TP.HCM',
      status: 'Đã chấp nhận',
      chip: 'Còn 1,8 km · dự kiến đến 09:22',
      updates: [
        '09:12 – Nhận nhiệm vụ',
        '09:15 – Đang di chuyển đến vị trí khách hàng'
      ]
    }
  ],

  accounts: [
    { username: 'nguyenminhkhoi', name: 'Nguyễn Minh Khôi', role: 'Khách hàng', phone: '0903 456 789', created: '05/01/2026', status: 'Hoạt động' },
    { username: 'hoangducanh', name: 'Hoàng Đức Anh', role: 'Khách hàng', phone: '0977 654 321', created: '12/03/2026', status: 'Hoạt động' },
    { username: 'phamthuha', name: 'Phạm Thu Hà', role: 'Điều phối viên', phone: '0908 135 790', created: '10/12/2025', status: 'Hoạt động' },
    { username: 'cuuhoanphat', name: 'Cứu hộ An Phát', role: 'Đối tác cứu hộ', phone: '028 3456 7890', created: '20/12/2025', status: 'Hoạt động' },
    { username: 'tranvanhung', name: 'Trần Văn Hùng', role: 'Nhân viên cứu hộ', phone: '0912 345 678', created: '22/12/2025', status: 'Hoạt động' },
    { username: 'lequocbao', name: 'Lê Quốc Bảo', role: 'Nhân viên cứu hộ', phone: '0915 246 802', created: '22/12/2025', status: 'Hoạt động' },
    { username: 'cuuhophucloc', name: 'Cứu hộ Phúc Lộc', role: 'Đối tác cứu hộ', phone: '028 3987 6543', created: '02/02/2026', status: 'Đã khóa' },
    { username: 'vothanhtung', name: 'Võ Thanh Tùng', role: 'Quản trị viên', phone: '0909 000 111', created: '01/12/2025', status: 'Hoạt động' }
  ],

  screensList: [
    { id: 'MH-01a', label: 'MH-01a · Đăng nhập (Hình 3.2)', role: 'customer' },
    { id: 'MH-01b', label: 'MH-01b · Quên mật khẩu (Hình 3.3)', role: 'customer' },
    { id: 'MH-02a', label: 'MH-02a · Trang chủ khách hàng (Hình 3.4)', role: 'customer' },
    { id: 'MH-02b', label: 'MH-02b · Trang chủ điều phối viên (Hình 3.5)', role: 'coordinator' },
    { id: 'MH-03a', label: 'MH-03a · Nhập yêu cầu cứu hộ (Hình 3.6)', role: 'customer' },
    { id: 'MH-03b', label: 'MH-03b · Gửi yêu cầu thành công (Hình 3.7)', role: 'customer' },
    { id: 'MH-04a', label: 'MH-04a · Xem báo giá dịch vụ (Hình 3.8)', role: 'customer' },
    { id: 'MH-04b', label: 'MH-04b · Tra cứu bảng giá (Hình 3.9)', role: 'customer' },
    { id: 'MH-04c', label: 'MH-04c · Tính chi phí dự kiến (Hình 3.10)', role: 'customer' },
    { id: 'MH-05a', label: 'MH-05a · Theo dõi tiến trình cứu hộ (Hình 3.11)', role: 'customer' },
    { id: 'MH-05b', label: 'MH-05b · Vị trí nhân viên cứu hộ (Hình 3.12)', role: 'customer' },
    { id: 'MH-05c', label: 'MH-05c · Xác nhận hủy yêu cầu (Hình 3.13)', role: 'customer' },
    { id: 'MH-06a', label: 'MH-06a · Xác nhận thanh toán (Hình 3.14)', role: 'customer' },
    { id: 'MH-06b', label: 'MH-06b · Thanh toán thành công (Hình 3.15)', role: 'customer' },
    { id: 'MH-06c', label: 'MH-06c · Thanh toán thất bại (Hình 3.16)', role: 'customer' },
    { id: 'MH-07a', label: 'MH-07a · Danh sách yêu cầu chờ tiếp nhận (Hình 3.17)', role: 'coordinator' },
    { id: 'MH-07b', label: 'MH-07b · Chi tiết & tiếp nhận yêu cầu (Hình 3.18)', role: 'coordinator' },
    { id: 'MH-07c', label: 'MH-07c · Từ chối yêu cầu (Hình 3.19)', role: 'coordinator' },
    { id: 'MH-08a', label: 'MH-08a · Điều phối nhân viên cứu hộ (Hình 3.20)', role: 'coordinator' },
    { id: 'MH-08b', label: 'MH-08b · Không tìm thấy đơn vị phù hợp (Hình 3.21)', role: 'coordinator' },
    { id: 'MH-09a', label: 'MH-09a · Phản hồi nhiệm vụ được giao (Hình 3.22)', role: 'partner' },
    { id: 'MH-09b', label: 'MH-09b · Phân công nhân viên & phương tiện (Hình 3.23)', role: 'partner' },
    { id: 'MH-10a', label: 'MH-10a · Cập nhật trạng thái nhiệm vụ (Hình 3.24)', role: 'partner' },
    { id: 'MH-10b', label: 'MH-10b · Thông báo sự cố (Hình 3.25)', role: 'partner' },
    { id: 'MH-10c', label: 'MH-10c · Xác nhận hoàn thành nhiệm vụ (Hình 3.26)', role: 'partner' },
    { id: 'MH-11a', label: 'MH-11a · Danh sách tài khoản người dùng (Hình 3.27)', role: 'admin' },
    { id: 'MH-11b', label: 'MH-11b · Tạo tài khoản người dùng (Hình 3.28)', role: 'admin' },
    { id: 'MH-11c', label: 'MH-11c · Tài khoản của tôi (Hình 3.29)', role: 'customer' },
    { id: 'MH-12a', label: 'MH-12a · Quản lý dịch vụ cứu hộ (Hình 3.30)', role: 'admin' },
    { id: 'MH-12b', label: 'MH-12b · Thiết lập giá dịch vụ (Hình 3.31)', role: 'admin' },
    { id: 'MH-12c', label: 'MH-12c · Lịch sử thay đổi giá (Hình 3.32)', role: 'admin' }
  ]
};
