export type Language = "en" | "lo" | "th" | "vi" | "zh" | "my";

export interface TranslationSet {
  // Navigation
  nav: {
    home: string;
    about: string;
    skills: string;
    education: string;
    experience: string;
    portfolio: string;
    contact: string;
  };
  // Section headings
  sections: {
    about: string;
    skills: string;
    education: string;
    experience: string;
    portfolio: string;
    videoAudio: string;
    bannerAd: string;
    contact: string;
  };
  // Personal info labels
  info: {
    name: string;
    dob: string;
    pob: string;
    tel: string;
    email: string;
    address: string;
  };
  // Buttons
  buttons: {
    send: string;
    subscribe: string;
    close: string;
    viewWork: string;
    getInTouch: string;
    learnMore: string;
    downloadCV: string;
    backToTop: string;
  };
  // Form labels & placeholders
  form: {
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sending: string;
    sent: string;
  };
  // Newsletter
  newsletter: {
    title: string;
    description: string;
    emailPlaceholder: string;
    privacyNote: string;
  };
  // Footer
  footer: {
    copyright: string;
    privacyPolicy: string;
    terms: string;
    contact: string;
    builtWith: string;
  };
  // Hero
  hero: {
    greeting: string;
    tagline: string;
    subtitle: string;
    aboutBody: string;
  };
  // Media
  media: {
    videoTitle: string;
    videoDesc: string;
    videoDuration: string;
    videoOverview: string;
    videoSubtitle: string;
    podcastTitle: string;
    podcastEpisode: string;
    podcastTimeStart: string;
    podcastTimeEnd: string;
    podcastPlay: string;
  };
  // Newsletter success
  newsletterSuccess: {
    heading: string;
    body: string;
  };
  // Skills
  skills: {
    proficient: string;
    intermediate: string;
    advanced: string;
  };
  // Experience
  experience: {
    present: string;
    freelancer: string;
  };
}

export const translations: Record<Language, TranslationSet> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      education: "Education",
      experience: "Experience",
      portfolio: "Portfolio",
      contact: "Contact",
    },
    sections: {
      about: "About Me",
      skills: "My Skills",
      education: "Education",
      experience: "Work Experience",
      portfolio: "Portfolio",
      videoAudio: "Video & Audio",
      bannerAd: "Featured Partners",
      contact: "Get In Touch",
    },
    info: {
      name: "Name",
      dob: "Date of Birth",
      pob: "Place of Birth",
      tel: "Telephone",
      email: "Email",
      address: "Address",
    },
    buttons: {
      send: "Send Message",
      subscribe: "Subscribe Now",
      close: "Close",
      viewWork: "View My Work",
      getInTouch: "Get In Touch",
      learnMore: "Learn More",
      downloadCV: "Download CV",
      backToTop: "Back to Top",
    },
    form: {
      namePlaceholder: "Your full name",
      emailPlaceholder: "your@email.com",
      phonePlaceholder: "+1 234 567 890",
      subjectPlaceholder: "What is this about?",
      messagePlaceholder: "Write your message here...",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      phoneLabel: "Phone Number",
      subjectLabel: "Subject",
      messageLabel: "Message",
      sending: "Sending...",
      sent: "Message Sent!",
    },
    newsletter: {
      title: "Stay Updated!",
      description:
        "Subscribe to receive the latest digital marketing insights, tips, and exclusive updates.",
      emailPlaceholder: "Enter your email address",
      privacyNote: "No spam. Unsubscribe anytime.",
    },
    footer: {
      copyright: "Copyright 2570, By: B&T",
      privacyPolicy: "Privacy Policy",
      terms: "Terms of Use",
      contact: "Contact",
      builtWith: "Built with passion",
    },
    hero: {
      greeting: "Hello, I am",
      tagline: "Digital Marketing Specialist",
      subtitle:
        "Crafting digital experiences that captivate, convert, and create lasting impact for brands across Southeast Asia.",
      aboutBody:
        "With over 20 years of hands-on digital marketing expertise across Southeast Asia, I help businesses build powerful online presence, drive measurable ROI, and grow sustainably in the digital age.",
    },
    media: {
      videoTitle: "Digital Marketing Showreel",
      videoDuration: "3:42 min · HD",
      videoOverview: "B&T Digital Marketing Overview",
      videoSubtitle: "20+ years of proven results across SEA markets",
      videoDesc: "Watch the showreel",
      podcastTitle: "Marketing Strategy Podcast",
      podcastEpisode: "Episode 1: Digital Growth in SEA",
      podcastTimeStart: "0:00",
      podcastTimeEnd: "28:45",
      podcastPlay: "Play podcast",
    },
    newsletterSuccess: {
      heading: "Thank you!",
      body: "You're now subscribed.",
    },
    skills: {
      proficient: "Proficient",
      intermediate: "Intermediate",
      advanced: "Advanced",
    },
    experience: {
      present: "Present",
      freelancer: "Freelance Consultant",
    },
  },

  lo: {
    nav: {
      home: "ໜ້າຫຼັກ",
      about: "ກ່ຽວກັບ",
      skills: "ທັກສະ",
      education: "ການສຶກສາ",
      experience: "ປະສົບການ",
      portfolio: "ຜົນງານ",
      contact: "ຕິດຕໍ່",
    },
    sections: {
      about: "ກ່ຽວກັບຂ້ອຍ",
      skills: "ທັກສະຂອງຂ້ອຍ",
      education: "ການສຶກສາ",
      experience: "ປະສົບການການເຮັດວຽກ",
      portfolio: "ຜົນງານ",
      videoAudio: "ວິດີໂອ ແລະ ສຽງ",
      bannerAd: "ຄູ່ຮ່ວມງານ",
      contact: "ຕິດຕໍ່ຫາຂ້ອຍ",
    },
    info: {
      name: "ຊື່",
      dob: "ວັນເດືອນປີເກີດ",
      pob: "ສະຖານທີ່ເກີດ",
      tel: "ໂທລະສັບ",
      email: "ອີເມວ",
      address: "ທີ່ຢູ່",
    },
    buttons: {
      send: "ສົ່ງຂໍ້ຄວາມ",
      subscribe: "ສະໝັກຮັບຂ່າວ",
      close: "ປິດ",
      viewWork: "ເບິ່ງຜົນງານ",
      getInTouch: "ຕິດຕໍ່",
      learnMore: "ຮຽນຮູ້ເພີ່ມ",
      downloadCV: "ດາວໂຫລດ CV",
      backToTop: "ກັບຄືນ",
    },
    form: {
      namePlaceholder: "ຊື່ ແລະ ນາມສະກຸນ",
      emailPlaceholder: "your@email.com",
      phonePlaceholder: "+856 20 xxxx xxxx",
      subjectPlaceholder: "ຫົວຂໍ້ຂອງທ່ານ",
      messagePlaceholder: "ຂຽນຂໍ້ຄວາມຂອງທ່ານທີ່ນີ...",
      nameLabel: "ຊື່ເຕັມ",
      emailLabel: "ທີ່ຢູ່ອີເມວ",
      phoneLabel: "ເບີໂທລະສັບ",
      subjectLabel: "ຫົວຂໍ້",
      messageLabel: "ຂໍ້ຄວາມ",
      sending: "ກຳລັງສົ່ງ...",
      sent: "ສົ່ງສຳເລັດ!",
    },
    newsletter: {
      title: "ຮັບຂ່າວໃໝ່!",
      description: "ສະໝັກຮັບຂ່າວການຕະຫຼາດດິຈິຕອນ, ຄຳແນະນຳ, ແລະ ຂໍ້ມູນຫຼ້າສຸດ.",
      emailPlaceholder: "ປ້ອນທີ່ຢູ່ອີເມວຂອງທ່ານ",
      privacyNote: "ບໍ່ມີສະແປມ. ຍົກເລີກໄດ້ທຸກເວລາ.",
    },
    footer: {
      copyright: "ລິຂະສິດ 2570, ໂດຍ: B&T",
      privacyPolicy: "ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ",
      terms: "ເງື່ອນໄຂການໃຊ້",
      contact: "ຕິດຕໍ່",
      builtWith: "ສ້າງດ້ວຍຄວາມມຸ່ງໝັ້ນ",
    },
    hero: {
      greeting: "ສະບາຍດີ, ຂ້ອຍຊື່",
      tagline: "ຜູ້ຊ່ຽວຊານການຕະຫຼາດດິຈິຕອນ",
      subtitle: "ສ້າງປະສົບການດິຈິຕອນທີ່ດຶງດູດ, ປ່ຽນໃຈ ແລະ ສ້າງຜົນກະທົບຍາວນານ.",
      aboutBody:
        "ດ້ວຍປະສົບການດ້ານການຕະຫຼາດດິຈິຕອນກວ່າ 20 ປີໃນອາຊີຕາເວັນອອກສ່ຽງໃຕ້, ຂ້ອຍຊ່ວຍທຸລະກິດສ້າງການປາກົດຕົວທາງໄລ, ສ້າງ ROI ທີ່ສາມາດວັດໄດ້.",
    },
    media: {
      videoTitle: "ວິດີໂອສະແດງຜົນງານດ້ານການຕະຫຼາດ",
      videoDuration: "3:42 ນາທີ · HD",
      videoOverview: "ພາບລວມການຕະຫຼາດດິຈິຕອນ B&T",
      videoSubtitle: "ຜົນໄດ້ຮັບທີ່ພິສູດແລ້ວກວ່າ 20 ປີໃນຕະຫຼາດ SEA",
      videoDesc: "ເບິ່ງວິດີໂອ",
      podcastTitle: "ພັອດແຄສກົນລະຍຸດການຕະຫຼາດ",
      podcastEpisode: "ຕອນ 1: ການເຕີບໂຕດິຈິຕອນໃນ SEA",
      podcastTimeStart: "0:00",
      podcastTimeEnd: "28:45",
      podcastPlay: "ຫຼີ້ນພັອດແຄສ",
    },
    newsletterSuccess: {
      heading: "ຂອບໃຈ!",
      body: "ທ່ານໄດ້ສະໝັກຮັບຂ່າວສຳເລັດແລ້ວ.",
    },
    skills: {
      proficient: "ຊ່ຽວຊານ",
      intermediate: "ລະດັບກາງ",
      advanced: "ລະດັບສູງ",
    },
    experience: {
      present: "ປັດຈຸບັນ",
      freelancer: "ທີ່ປຶກສາອິດສະລະ",
    },
  },

  th: {
    nav: {
      home: "หน้าหลัก",
      about: "เกี่ยวกับ",
      skills: "ทักษะ",
      education: "การศึกษา",
      experience: "ประสบการณ์",
      portfolio: "ผลงาน",
      contact: "ติดต่อ",
    },
    sections: {
      about: "เกี่ยวกับฉัน",
      skills: "ทักษะของฉัน",
      education: "การศึกษา",
      experience: "ประสบการณ์การทำงาน",
      portfolio: "ผลงาน",
      videoAudio: "วิดีโอและเสียง",
      bannerAd: "พันธมิตรที่แนะนำ",
      contact: "ติดต่อฉัน",
    },
    info: {
      name: "ชื่อ",
      dob: "วันเกิด",
      pob: "สถานที่เกิด",
      tel: "โทรศัพท์",
      email: "อีเมล",
      address: "ที่อยู่",
    },
    buttons: {
      send: "ส่งข้อความ",
      subscribe: "สมัครรับข่าว",
      close: "ปิด",
      viewWork: "ดูผลงาน",
      getInTouch: "ติดต่อ",
      learnMore: "เรียนรู้เพิ่มเติม",
      downloadCV: "ดาวน์โหลด CV",
      backToTop: "กลับด้านบน",
    },
    form: {
      namePlaceholder: "ชื่อ-นามสกุล",
      emailPlaceholder: "your@email.com",
      phonePlaceholder: "+66 xx xxx xxxx",
      subjectPlaceholder: "หัวเรื่องของคุณ",
      messagePlaceholder: "เขียนข้อความของคุณที่นี่...",
      nameLabel: "ชื่อเต็ม",
      emailLabel: "อีเมล",
      phoneLabel: "เบอร์โทรศัพท์",
      subjectLabel: "หัวเรื่อง",
      messageLabel: "ข้อความ",
      sending: "กำลังส่ง...",
      sent: "ส่งสำเร็จ!",
    },
    newsletter: {
      title: "รับข่าวสารใหม่!",
      description: "สมัครรับข้อมูลการตลาดดิจิทัล เคล็ดลับ และอัปเดตพิเศษล่าสุด",
      emailPlaceholder: "กรอกที่อยู่อีเมลของคุณ",
      privacyNote: "ไม่มีสแปม ยกเลิกได้ทุกเมื่อ",
    },
    footer: {
      copyright: "ลิขสิทธิ์ 2570, โดย: B&T",
      privacyPolicy: "นโยบายความเป็นส่วนตัว",
      terms: "เงื่อนไขการใช้งาน",
      contact: "ติดต่อ",
      builtWith: "สร้างด้วยความมุ่งมั่น",
    },
    hero: {
      greeting: "สวัสดี ฉันคือ",
      tagline: "ผู้เชี่ยวชาญการตลาดดิจิทัล",
      subtitle: "สร้างประสบการณ์ดิจิทัลที่ดึงดูด แปลงใจ และสร้างผลกระทบที่ยั่งยืน",
      aboutBody:
        "ด้วยประสบการณ์การตลาดดิจิทัลมากกว่า 20 ปีในเอเชียตะวันออกเฉียงใต้ ฉันช่วยธุรกิจสร้างการปรากฏตัวออนไลน์ที่แข็งแกร่ง",
    },
    media: {
      videoTitle: "โชว์รีลการตลาดดิจิทัล",
      videoDuration: "3:42 นาที · HD",
      videoOverview: "ภาพรวมการตลาดดิจิทัล B&T",
      videoSubtitle: "ผลลัพธ์ที่พิสูจน์แล้วกว่า 20 ปีในตลาด SEA",
      videoDesc: "ดูโชว์รีล",
      podcastTitle: "พอดแคสต์กลยุทธ์การตลาด",
      podcastEpisode: "ตอนที่ 1: การเติบโตดิจิทัลใน SEA",
      podcastTimeStart: "0:00",
      podcastTimeEnd: "28:45",
      podcastPlay: "เล่นพอดแคสต์",
    },
    newsletterSuccess: {
      heading: "ขอบคุณ!",
      body: "คุณสมัครสมาชิกเรียบร้อยแล้ว",
    },
    skills: {
      proficient: "เชี่ยวชาญ",
      intermediate: "ระดับกลาง",
      advanced: "ระดับสูง",
    },
    experience: {
      present: "ปัจจุบัน",
      freelancer: "ที่ปรึกษาอิสระ",
    },
  },

  vi: {
    nav: {
      home: "Trang chủ",
      about: "Về tôi",
      skills: "Kỹ năng",
      education: "Học vấn",
      experience: "Kinh nghiệm",
      portfolio: "Dự án",
      contact: "Liên hệ",
    },
    sections: {
      about: "Về bản thân",
      skills: "Kỹ năng của tôi",
      education: "Học vấn",
      experience: "Kinh nghiệm làm việc",
      portfolio: "Danh mục dự án",
      videoAudio: "Video & Âm thanh",
      bannerAd: "Đối tác nổi bật",
      contact: "Liên hệ với tôi",
    },
    info: {
      name: "Tên",
      dob: "Ngày sinh",
      pob: "Nơi sinh",
      tel: "Điện thoại",
      email: "Email",
      address: "Địa chỉ",
    },
    buttons: {
      send: "Gửi tin nhắn",
      subscribe: "Đăng ký ngay",
      close: "Đóng",
      viewWork: "Xem công việc",
      getInTouch: "Liên hệ",
      learnMore: "Tìm hiểu thêm",
      downloadCV: "Tải CV",
      backToTop: "Về đầu trang",
    },
    form: {
      namePlaceholder: "Họ và tên",
      emailPlaceholder: "your@email.com",
      phonePlaceholder: "+84 xx xxxx xxxx",
      subjectPlaceholder: "Chủ đề của bạn",
      messagePlaceholder: "Viết tin nhắn của bạn ở đây...",
      nameLabel: "Họ tên đầy đủ",
      emailLabel: "Địa chỉ email",
      phoneLabel: "Số điện thoại",
      subjectLabel: "Chủ đề",
      messageLabel: "Tin nhắn",
      sending: "Đang gửi...",
      sent: "Đã gửi thành công!",
    },
    newsletter: {
      title: "Cập nhật mới nhất!",
      description:
        "Đăng ký để nhận thông tin marketing kỹ thuật số, mẹo hay và cập nhật độc quyền.",
      emailPlaceholder: "Nhập địa chỉ email của bạn",
      privacyNote: "Không spam. Hủy đăng ký bất cứ lúc nào.",
    },
    footer: {
      copyright: "Bản quyền 2570, Bởi: B&T",
      privacyPolicy: "Chính sách bảo mật",
      terms: "Điều khoản sử dụng",
      contact: "Liên hệ",
      builtWith: "Được tạo ra với đam mê",
    },
    hero: {
      greeting: "Xin chào, tôi là",
      tagline: "Chuyên gia Marketing kỹ thuật số",
      subtitle:
        "Tạo ra những trải nghiệm kỹ thuật số thu hút, chuyển đổi và tạo tác động lâu dài.",
      aboutBody:
        "Với hơn 20 năm kinh nghiệm marketing kỹ thuật số tại Đông Nam Á, tôi giúp các doanh nghiệp xây dựng sự hiện diện trực tuyến mạnh mẽ và tăng trưởng bền vững.",
    },
    media: {
      videoTitle: "Showreel Marketing Kỹ Thuật Số",
      videoDuration: "3:42 phút · HD",
      videoOverview: "Tổng quan Marketing Kỹ Thuật Số B&T",
      videoSubtitle: "Hơn 20 năm kết quả đã được chứng minh tại thị trường SEA",
      videoDesc: "Xem showreel",
      podcastTitle: "Podcast Chiến Lược Marketing",
      podcastEpisode: "Tập 1: Tăng trưởng kỹ thuật số tại SEA",
      podcastTimeStart: "0:00",
      podcastTimeEnd: "28:45",
      podcastPlay: "Phát podcast",
    },
    newsletterSuccess: {
      heading: "Cảm ơn bạn!",
      body: "Bạn đã đăng ký thành công.",
    },
    skills: {
      proficient: "Thành thạo",
      intermediate: "Trung cấp",
      advanced: "Nâng cao",
    },
    experience: {
      present: "Hiện tại",
      freelancer: "Tư vấn tự do",
    },
  },

  zh: {
    nav: {
      home: "首页",
      about: "关于",
      skills: "技能",
      education: "教育",
      experience: "经验",
      portfolio: "作品集",
      contact: "联系",
    },
    sections: {
      about: "关于我",
      skills: "我的技能",
      education: "教育背景",
      experience: "工作经验",
      portfolio: "作品集",
      videoAudio: "视频与音频",
      bannerAd: "合作伙伴",
      contact: "联系我",
    },
    info: {
      name: "姓名",
      dob: "出生日期",
      pob: "出生地",
      tel: "电话",
      email: "邮箱",
      address: "地址",
    },
    buttons: {
      send: "发送消息",
      subscribe: "立即订阅",
      close: "关闭",
      viewWork: "查看作品",
      getInTouch: "联系我",
      learnMore: "了解更多",
      downloadCV: "下载简历",
      backToTop: "返回顶部",
    },
    form: {
      namePlaceholder: "您的姓名",
      emailPlaceholder: "your@email.com",
      phonePlaceholder: "+86 xxx xxxx xxxx",
      subjectPlaceholder: "主题",
      messagePlaceholder: "在此输入您的消息...",
      nameLabel: "全名",
      emailLabel: "电子邮箱",
      phoneLabel: "电话号码",
      subjectLabel: "主题",
      messageLabel: "消息",
      sending: "发送中...",
      sent: "发送成功！",
    },
    newsletter: {
      title: "获取最新资讯！",
      description: "订阅以获取最新的数字营销洞察、技巧和独家更新。",
      emailPlaceholder: "输入您的电子邮箱",
      privacyNote: "无垃圾邮件，随时可取消订阅。",
    },
    footer: {
      copyright: "版权所有 2570，作者：B&T",
      privacyPolicy: "隐私政策",
      terms: "使用条款",
      contact: "联系",
      builtWith: "用热情打造",
    },
    hero: {
      greeting: "您好，我是",
      tagline: "数字营销专家",
      subtitle: "打造引人入胜的数字体验，转化客户并为品牌创造持久影响力。",
      aboutBody:
        "凭借20多年在东南亚的数字营销实战经验，我帮助企业建立强大的在线存在感，实现可衡量的投资回报，实现可持续增长。",
    },
    media: {
      videoTitle: "数字营销精彩集锦",
      videoDuration: "3:42 分钟 · 高清",
      videoOverview: "B&T 数字营销概览",
      videoSubtitle: "在东南亚市场20多年的成功实绩",
      videoDesc: "观看集锦",
      podcastTitle: "营销策略播客",
      podcastEpisode: "第1集：东南亚数字化增长",
      podcastTimeStart: "0:00",
      podcastTimeEnd: "28:45",
      podcastPlay: "播放播客",
    },
    newsletterSuccess: {
      heading: "谢谢！",
      body: "您已成功订阅。",
    },
    skills: {
      proficient: "精通",
      intermediate: "中级",
      advanced: "高级",
    },
    experience: {
      present: "至今",
      freelancer: "自由顾问",
    },
  },

  my: {
    nav: {
      home: "ပင်မစာမျက်နှာ",
      about: "အကြောင်း",
      skills: "ကျွမ်းကျင်မှု",
      education: "ပညာရေး",
      experience: "အတွေ့အကြုံ",
      portfolio: "လုပ်ဆောင်ချက်",
      contact: "ဆက်သွယ်ရန်",
    },
    sections: {
      about: "ကျွန်ုပ်အကြောင်း",
      skills: "ကျွန်ုပ်၏ကျွမ်းကျင်မှု",
      education: "ပညာရေး",
      experience: "အလုပ်အတွေ့အကြုံ",
      portfolio: "လုပ်ဆောင်ချက်များ",
      videoAudio: "ဗီဒီယိုနှင့်အသံ",
      bannerAd: "မိတ်ဖက်များ",
      contact: "ဆက်သွယ်ပါ",
    },
    info: {
      name: "နာမည်",
      dob: "မွေးနေ့",
      pob: "မွေးရပ်",
      tel: "ဖုန်း",
      email: "အီးမေးလ်",
      address: "လိပ်စာ",
    },
    buttons: {
      send: "မက်ဆေ့ပို့ပါ",
      subscribe: "စာရင်းသွင်းပါ",
      close: "ပိတ်ပါ",
      viewWork: "လုပ်ဆောင်ချက်ကြည့်ပါ",
      getInTouch: "ဆက်သွယ်ပါ",
      learnMore: "ပိုမိုလေ့လာပါ",
      downloadCV: "CV ဒေါင်းလုပ်",
      backToTop: "အပေါ်သို့",
    },
    form: {
      namePlaceholder: "သင့်နာမည်အပြည့်",
      emailPlaceholder: "your@email.com",
      phonePlaceholder: "+95 xx xxxx xxxx",
      subjectPlaceholder: "ခေါင်းစဉ်",
      messagePlaceholder: "သင့်မက်ဆေ့ကိုဤနေရာတွင်ရေးပါ...",
      nameLabel: "နာမည်အပြည့်",
      emailLabel: "အီးမေးလ်လိပ်စာ",
      phoneLabel: "ဖုန်းနံပါတ်",
      subjectLabel: "ခေါင်းစဉ်",
      messageLabel: "မက်ဆေ့",
      sending: "ပို့နေသည်...",
      sent: "ပို့ပြီးပါပြီ!",
    },
    newsletter: {
      title: "နောက်ဆုံးသတင်းများရယူပါ!",
      description:
        "ဒစ်ဂျစ်တယ်မားကတ်တင်သတင်းများ၊ အကြံဉာဏ်များနှင့် သတင်းများရရှိရန် စာရင်းသွင်းပါ။",
      emailPlaceholder: "သင့်အီးမေးလ်လိပ်စာထည့်ပါ",
      privacyNote: "စပမ်မဲ့ ။ မည်သည့်အချိန်မဆို ဖျက်နိုင်သည်။",
    },
    footer: {
      copyright: "မူပိုင်ခွင့် 2570၊ By: B&T",
      privacyPolicy: "ကိုယ်ရေးလုံခြုံမှုမူဝါဒ",
      terms: "အသုံးပြုမှုသတ်မှတ်ချက်",
      contact: "ဆက်သွယ်ရန်",
      builtWith: "ဝါသနာဖြင့်တည်ဆောက်",
    },
    hero: {
      greeting: "မင်္ဂလာပါ၊ ကျွန်ုပ်သည်",
      tagline: "ဒစ်ဂျစ်တယ်မားကတ်တင်ကျွမ်းကျင်သူ",
      subtitle: "ဆွဲဆောင်မှုရှိပြီး အကျိုးသက်ရောက်မှုရှည်ကြာသောဒစ်ဂျစ်တယ်အတွေ့အကြုံများဖန်တီးပါ။",
      aboutBody:
        "အရှေ့တောင်အာရှတွင် နှစ် ၂၀ ကျော် ဒစ်ဂျစ်တယ်မားကတ်တင်အတွေ့အကြုံဖြင့် စီးပွားရေးလုပ်ငန်းများ ဒစ်ဂျစ်တယ်ထုတ်ဖော်မှုတည်ဆောက်ရာတွင် ကူညီပါသည်။",
    },
    media: {
      videoTitle: "ဒစ်ဂျစ်တယ်မားကတ်တင် Showreel",
      videoDuration: "3:42 မိနစ် · HD",
      videoOverview: "B&T ဒစ်ဂျစ်တယ်မားကတ်တင်ခြုံငုံသုံးသပ်ချက်",
      videoSubtitle: "SEA ဈေးကွက်တွင် နှစ် ၂၀ ကျော် သက်သေပြထားသောရလဒ်",
      videoDesc: "Showreel ကြည့်ပါ",
      podcastTitle: "မားကတ်တင်မဟာဗျူဟာ Podcast",
      podcastEpisode: "အပိုင်း ၁: SEA တွင် ဒစ်ဂျစ်တယ်ကြီးထွားမှု",
      podcastTimeStart: "0:00",
      podcastTimeEnd: "28:45",
      podcastPlay: "Podcast ဖွင့်ပါ",
    },
    newsletterSuccess: {
      heading: "ကျေးဇူးတင်ပါသည်!",
      body: "သင်စာရင်းသွင်းပြီးပါပြီ။",
    },
    skills: {
      proficient: "ကျွမ်းကျင်",
      intermediate: "အလယ်အလတ်",
      advanced: "အဆင့်မြင့်",
    },
    experience: {
      present: "ယခုအချိန်",
      freelancer: "လွတ်လပ်သောအကြံပေး",
    },
  },
};

export const languageNames: Record<Language, string> = {
  en: "English",
  lo: "ລາວ",
  th: "ไทย",
  vi: "Tiếng Việt",
  zh: "中文",
  my: "မြန်မာ",
};

export const languageFlags: Record<Language, string> = {
  en: "🇬🇧",
  lo: "🇱🇦",
  th: "🇹🇭",
  vi: "🇻🇳",
  zh: "🇨🇳",
  my: "🇲🇲",
};
