import { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  LayoutGrid,
  FileText,
  Printer,
  Play,
  Pause,
  RotateCcw,
  Clock,
  Home,
  X,
  Film,
  RefreshCw,
  Activity,
  Database,
  Cpu,
  Zap,
  Check,
  AlertTriangle,
  Sparkles,
  Scale,
  Target,
  Building2,
  Compass
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip as RechartsTooltip,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from 'recharts';

// ============================================================================
// 1. KHO DỮ LIỆU THUYẾT TRÌNH TÁCH BIỆT (slidesData)
// [Số liệu tham khảo - có thể cập nhật trực tiếp tại đây]
// ============================================================================
const slidesData = {
  meta: {
    badge: 'CHUYÊN ĐỀ QUẢN TRỊ RỦI RO NGÂN HÀNG • 2026',
    title: 'GIẢI PHÁP HẠN CHẾ RỦI RO TÍN DỤNG',
    subBrand: 'Ngân hàng TMCP Quốc Tế Việt Nam — VIB',
    tagline:
      'Kiến tạo tăng trưởng bán lẻ bền vững bằng kỷ luật thẩm định chuẩn Basel II/III và hệ thống cảnh báo sớm AI.',
    presenter: 'Nhóm Nghiên cứu Tài chính – Ngân hàng',
    date: 'Tháng 12, 2026'
  },

  // 12 ảnh nền kiến trúc / tài chính / skyline / công nghệ độ phân giải cao
  photos: {
    1: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
    2: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=85',
    3: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1600&q=85',
    4: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=85',
    5: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1600&q=85',
    6: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=85',
    7: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
    8: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=85',
    9: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=85',
    10: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    11: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=85',
    12: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1600&q=85'
  },

  // Cấu hình Morph liên tục cho 12 trang (không unmount vòng kính)
  morphPresets: {
    1: {
      name: 'Wide Concentric Lens',
      x: 0,
      y: 0,
      scale: 1.18,
      rotate: 0,
      portalOpacity: 1,
      portalInnerDarkness: 0.28,
      crosshairOpacity: 0,
      spotlight: { x: 0, y: 0, width: 520, height: 520, opacity: 0.22, borderRadius: 9999 },
      tint: 'radial-gradient(circle at 50% 50%, rgba(0,61,130,0.42) 0%, rgba(5,12,26,0.84) 80%)',
      accentGlow: 'rgba(245, 158, 11, 0.22)'
    },
    2: {
      name: 'Center Spotlight Disc',
      x: 0,
      y: 0,
      scale: 0.96,
      rotate: 35,
      portalOpacity: 0.65,
      portalInnerDarkness: 0.72,
      crosshairOpacity: 0,
      spotlight: { x: 0, y: 0, width: 820, height: 820, opacity: 0.92, borderRadius: 9999 },
      tint: 'radial-gradient(circle at 50% 50%, rgba(6,16,34,0.52) 0%, rgba(4,10,22,0.88) 85%)',
      accentGlow: 'rgba(0, 102, 204, 0.28)'
    },
    3: {
      name: 'Right Rotating Portal',
      x: 370,
      y: 0,
      scale: 0.88,
      rotate: 75,
      portalOpacity: 1,
      portalInnerDarkness: 0.14,
      crosshairOpacity: 0,
      spotlight: { x: -340, y: 0, width: 420, height: 420, opacity: 0, borderRadius: 9999 },
      tint: 'linear-gradient(95deg, rgba(5,13,28,0.94) 0%, rgba(5,13,28,0.84) 56%, rgba(0,61,130,0.34) 100%)',
      accentGlow: 'rgba(245, 158, 11, 0.24)'
    },
    4: {
      name: 'Live Donut Lens',
      x: 320,
      y: 0,
      scale: 0.96,
      rotate: 145,
      portalOpacity: 1,
      portalInnerDarkness: 0.86,
      crosshairOpacity: 0,
      spotlight: { x: 320, y: 0, width: 480, height: 480, opacity: 0.45, borderRadius: 9999 },
      tint: 'linear-gradient(95deg, rgba(5,13,28,0.95) 0%, rgba(7,20,44,0.88) 54%, rgba(0,48,104,0.62) 100%)',
      accentGlow: 'rgba(2, 132, 199, 0.30)'
    },
    5: {
      name: 'Panoramic Expanded Lens',
      x: 0,
      y: 0,
      scale: 1.32,
      rotate: 180,
      portalOpacity: 0.35,
      portalInnerDarkness: 0.78,
      crosshairOpacity: 0,
      spotlight: { x: 0, y: 12, width: 1180, height: 590, opacity: 0.88, borderRadius: 28 },
      tint: 'radial-gradient(circle at 50% 45%, rgba(6,16,34,0.72) 0%, rgba(4,10,22,0.92) 90%)',
      accentGlow: 'rgba(239, 68, 68, 0.18)'
    },
    6: {
      name: '4-Quadrant Crosshair ⊕',
      x: 0,
      y: 12,
      scale: 0.62,
      rotate: 225,
      portalOpacity: 1,
      portalInnerDarkness: 0.12,
      crosshairOpacity: 1,
      spotlight: { x: 0, y: 12, width: 320, height: 320, opacity: 0, borderRadius: 9999 },
      tint: 'radial-gradient(circle at 50% 52%, rgba(0,55,120,0.36) 0%, rgba(5,12,26,0.94) 68%)',
      accentGlow: 'rgba(245, 158, 11, 0.26)'
    },
    7: {
      name: 'Concentric Ring Lock',
      x: -250,
      y: 15,
      scale: 0.78,
      rotate: 270,
      portalOpacity: 0.9,
      portalInnerDarkness: 0.84,
      crosshairOpacity: 0,
      spotlight: { x: -250, y: 15, width: 460, height: 460, opacity: 0.55, borderRadius: 9999 },
      tint: 'linear-gradient(270deg, rgba(5,13,28,0.95) 0%, rgba(7,20,44,0.88) 54%, rgba(0,52,115,0.58) 100%)',
      accentGlow: 'rgba(16, 185, 129, 0.25)'
    },
    8: {
      name: 'Right Appraisal Portal',
      x: 375,
      y: 0,
      scale: 0.90,
      rotate: 320,
      portalOpacity: 1,
      portalInnerDarkness: 0.14,
      crosshairOpacity: 0,
      spotlight: { x: -340, y: 0, width: 400, height: 400, opacity: 0, borderRadius: 9999 },
      tint: 'linear-gradient(95deg, rgba(5,13,28,0.95) 0%, rgba(6,18,38,0.86) 58%, rgba(0,61,130,0.32) 100%)',
      accentGlow: 'rgba(0, 102, 204, 0.30)'
    },
    9: {
      name: 'Live AI Gauge Lens',
      x: 325,
      y: 0,
      scale: 0.95,
      rotate: 395,
      portalOpacity: 1,
      portalInnerDarkness: 0.88,
      crosshairOpacity: 0,
      spotlight: { x: 325, y: 0, width: 485, height: 485, opacity: 0.65, borderRadius: 9999 },
      tint: 'linear-gradient(95deg, rgba(4,11,24,0.96) 0%, rgba(7,18,40,0.90) 56%, rgba(4,24,48,0.68) 100%)',
      accentGlow: 'rgba(16, 185, 129, 0.28)'
    },
    10: {
      name: 'Dark-Glass Stage 960',
      x: 0,
      y: 10,
      scale: 1.05,
      rotate: 450,
      portalOpacity: 0.55,
      portalInnerDarkness: 0.72,
      crosshairOpacity: 0,
      spotlight: { x: 0, y: 10, width: 960, height: 960, opacity: 0.90, borderRadius: 9999 },
      tint: 'radial-gradient(circle at 50% 50%, rgba(6,16,34,0.50) 0%, rgba(4,10,22,0.88) 88%)',
      accentGlow: 'rgba(245, 158, 11, 0.22)'
    },
    11: {
      name: 'Orbital Horizon Arc',
      x: 410,
      y: 210,
      scale: 1.15,
      rotate: 510,
      portalOpacity: 0.9,
      portalInnerDarkness: 0.42,
      crosshairOpacity: 0,
      spotlight: { x: 410, y: 210, width: 520, height: 520, opacity: 0.2, borderRadius: 9999 },
      tint: 'linear-gradient(120deg, rgba(5,13,28,0.96) 0%, rgba(7,22,48,0.88) 58%, rgba(0,61,130,0.44) 100%)',
      accentGlow: 'rgba(16, 185, 129, 0.26)'
    },
    12: {
      name: 'Grand Finale Bloom',
      x: 0,
      y: 0,
      scale: 0.92,
      rotate: 540,
      portalOpacity: 1,
      portalInnerDarkness: 0.44,
      crosshairOpacity: 0,
      spotlight: { x: 0, y: 0, width: 640, height: 640, opacity: 0.48, borderRadius: 9999 },
      tint: 'radial-gradient(circle at 50% 50%, rgba(146,64,14,0.34) 0%, rgba(5,12,26,0.88) 78%)',
      accentGlow: 'rgba(245, 158, 11, 0.36)'
    }
  },

  slides: [
    {
      id: 1,
      shortTitle: 'Trang bìa Lens',
      section: 'Mở đầu',
      speakerNotes:
        'Chào mừng Quý Hội đồng đến với chuyên đề "Giải pháp hạn chế rủi ro tín dụng tại Ngân hàng TMCP Quốc Tế Việt Nam (VIB)". Hệ thống ống kính đồng tâm mở rộng tạo điểm nhìn tập trung cho toàn bộ hành trình trình bày. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    },
    {
      id: 2,
      shortTitle: 'Mục lục Spotlight',
      section: 'Cấu trúc',
      speakerNotes:
        '4 chương cốt lõi của bài báo cáo nằm gọn trong đĩa kính Spotlight: (01) Tổng quan & Thực trạng tín dụng VIB, (02) Phân tích 4 nhóm nguyên nhân, (03) Khung Basel & 3 trụ cột giải pháp, (04) Lộ trình 2026–2028. Nhấn trực tiếp vào từng mốc để morph nhanh tới chương tương ứng. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    },
    {
      id: 3,
      shortTitle: 'Vị thế bán lẻ VIB',
      section: '01. Tổng quan',
      speakerNotes:
        'VIB dẫn đầu nhóm ngân hàng bán lẻ tại Việt Nam với tỷ trọng bán lẻ >85%, quy mô tài sản ~430+ nghìn tỷ VND, hệ sinh thái MyVIB 2.0 hơn 5.2 triệu khách hàng và xếp hạng tín nhiệm Moody’s Ba3 triển vọng Ổn định. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    },
    {
      id: 4,
      shortTitle: 'Cơ cấu dư nợ Donut',
      section: '01. Thực trạng',
      speakerNotes:
        'Ống kính bên phải chuyển mượt thành biểu đồ Donut cơ cấu dư nợ: Cho vay mua nhà (46%), SME & Kinh doanh (24%), Cho vay ô tô (16%) và Thẻ tín dụng (14%). Nhấp vào 3 insight bên trái để làm nổi bật từng phân khúc rủi ro. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    },
    {
      id: 5,
      shortTitle: 'Biến động NPL & LLR',
      section: '01. Thực trạng',
      speakerNotes:
        'Giai đoạn 2021–2025E phản ánh áp lực nợ xấu nhóm 3–5 theo chu kỳ lãi suất và thanh khoản BĐS, cùng nỗ lực đưa NPL hạ nhiệt và củng cố bộ đệm bao phủ dự phòng LLR. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    },
    {
      id: 6,
      shortTitle: '4 Nguyên nhân ⊕',
      section: '02. Nguyên nhân',
      speakerNotes:
        'Khung ống kính hội tụ về chính giữa tạo thành bánh xe 4 góc phần tư ⊕ phân tách 2 nhóm nguyên nhân Khách quan (bên trái) và 2 nhóm nguyên nhân Chủ quan (bên phải). Nhấp vào từng nguyên nhân để xoay tâm ngắm về đúng góc phần tư tương ứng. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    },
    {
      id: 7,
      shortTitle: 'Basel & 3 Tuyến',
      section: '03. Quản trị',
      speakerNotes:
        'Vòng kính đồng tâm khóa chặt vào mô hình 3 Tuyến phòng thủ chuẩn Basel II/III: Tuyến 1 (Kinh doanh), Tuyến 2 (QTRR & Tuân thủ độc lập) và Tuyến 3 (Kiểm toán nội bộ). Nhấn từng tuyến để xoay vòng khóa và xem trách nhiệm kiểm soát. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    },
    {
      id: 8,
      shortTitle: 'GP1: Thẩm định 4 bước',
      section: '03. Giải pháp',
      speakerNotes:
        'Giải pháp 1 siết chặt chất lượng đầu vào qua 4 lớp chốt chặn liên hoàn: Chuẩn hóa hồ sơ -> Chấm điểm đa chiều -> Stress Test dòng tiền -> Phê duyệt tập trung độc lập. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    },
    {
      id: 9,
      shortTitle: 'GP2: AI & Trạm EWS',
      section: '03. Giải pháp',
      speakerNotes:
        'Giải pháp 2 biến ống kính bên phải thành đồng hồ đo điểm rủi ro AI EWS trực tiếp. Nhấp chuyển qua 3 kịch bản An toàn / Cần theo dõi / Cảnh báo đỏ để trình diễn tốc độ phát hiện và kịch bản hành động tự động trước hội đồng. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    },
    {
      id: 10,
      shortTitle: 'GP3: TSBĐ & Nợ xấu',
      section: '03. Giải pháp',
      speakerNotes:
        'Giải pháp 3 mở rộng đĩa kính tối trung tâm trình bày 3 trụ cột xử lý bền vững: Định giá độc lập & Cập nhật LTV, Đa dạng hóa danh mục, và Cơ cấu nợ chủ động – xử lý TSBĐ minh bạch. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    },
    {
      id: 11,
      shortTitle: 'Lộ trình 2026–2028',
      section: '04. Lộ trình',
      speakerNotes:
        'Lộ trình 3 năm 2026–2028 đi từ Chuẩn hóa & Kiểm soát -> Tự động hóa EWS & AI -> Hoàn thiện Basel III, hướng tới 3 chỉ tiêu đầu ra: NPL < 2.0%, LLR > 85% và giảm 60% thời gian cảnh báo sớm. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    },
    {
      id: 12,
      shortTitle: 'Kết luận & Q&A',
      section: 'Kết thúc',
      speakerNotes:
        'Kết màn bằng 3 thông điệp cốt lõi và tuyên ngôn chiến lược "Tăng trưởng tín dụng bền vững bắt đầu từ quản trị rủi ro chủ động". Trân trọng cảm ơn Quý Hội đồng và mời đặt câu hỏi. [Số liệu tham khảo - có thể cập nhật trong slidesData]'
    }
  ],

  agenda: [
    {
      num: '01',
      title: 'Tổng quan & Thực trạng',
      subtitle: 'Vị thế bán lẻ VIB, cơ cấu dư nợ & diễn biến NPL',
      range: 'Slide 03 – 05',
      target: 3
    },
    {
      num: '02',
      title: 'Phân tích Nguyên nhân',
      subtitle: 'Đối chiếu 4 nhóm yếu tố khách quan & chủ quan',
      range: 'Slide 06',
      target: 6
    },
    {
      num: '03',
      title: 'Khung Quản trị & Giải pháp',
      subtitle: 'Basel II/III, Thẩm định 4 lớp, AI EWS & TSBĐ',
      range: 'Slide 07 – 10',
      target: 7
    },
    {
      num: '04',
      title: 'Lộ trình & Kỳ vọng',
      subtitle: 'Kế hoạch 2026–2028 & bộ chỉ tiêu KPI mục tiêu',
      range: 'Slide 11 – 12',
      target: 11
    }
  ],

  vibOverviewKpis: [
    {
      label: 'TỔNG TÀI SẢN',
      numeric: 430,
      decimals: 0,
      prefix: '~',
      suffix: '+ nghìn tỷ',
      sub: 'Quy mô nhóm NHTM tư nhân dẫn đầu'
    },
    {
      label: 'TỶ TRỌNG BÁN LẺ',
      numeric: 85,
      decimals: 0,
      prefix: '>',
      suffix: '%',
      sub: 'Top đầu hệ thống ngân hàng Việt Nam'
    },
    {
      label: 'HỆ SINH THÁI MYVIB',
      numeric: 5.2,
      decimals: 1,
      prefix: '',
      suffix: 'M+ KH',
      sub: '94% giao dịch thực hiện trên kênh số'
    },
    {
      label: 'XẾP HẠNG TÍN NHIỆM',
      staticValue: 'Ba3',
      sub: "Moody's • Triển vọng Ổn định"
    }
  ],

  loanStructure: [
    { id: 'mortgage', name: 'Cho vay mua nhà', short: 'Mua nhà', value: 46, amount: '~131k tỷ', color: '#0066CC' },
    { id: 'sme', name: 'SME & Kinh doanh', short: 'SME & KD', value: 24, amount: '~68k tỷ', color: '#38BDF8' },
    { id: 'auto', name: 'Cho vay ô tô', short: 'Ô tô', value: 16, amount: '~45k tỷ', color: '#10B981' },
    { id: 'cards', name: 'Thẻ tín dụng', short: 'Thẻ TD', value: 14, amount: '~40k tỷ', color: '#F59E0B' }
  ],

  loanInsights: [
    {
      id: 'mortgage',
      sliceIndex: 0,
      title: 'Cho vay mua nhà ở thực giữ vai trò trụ cột',
      pct: 46,
      color: '#0066CC',
      note: 'Tỷ lệ bảo đảm bằng BĐS cao giúp giảm tổn thất khi vỡ nợ (LGD), nhưng chịu độ nhạy từ chu kỳ lãi suất thả nổi.'
    },
    {
      id: 'sme',
      sliceIndex: 1,
      title: 'SME & Cho vay ô tô gắn sát nhịp cầu tiêu dùng',
      pct: 40,
      color: '#38BDF8',
      note: 'Tổng 40% dư nợ (24% SME + 16% Ô tô) phụ thuộc dòng tiền kinh doanh hộ cá thể và tốc độ khấu hao tài sản.'
    },
    {
      id: 'cards',
      sliceIndex: 3,
      title: 'Thẻ tín dụng tăng trưởng nhanh, cần giám sát AI',
      pct: 14,
      color: '#F59E0B',
      note: 'Danh mục tín chấp mang lại biên NIM cao nhưng xác suất quá hạn (PD) nhạy cảm, đòi hỏi cảnh báo hành vi sớm.'
    }
  ],

  nplHistory: [
    { year: '2021', badDebt: 4.4, npl: 1.72, llr: 62 },
    { year: '2022', badDebt: 5.8, npl: 1.98, llr: 58 },
    { year: '2023', badDebt: 8.4, npl: 2.86, llr: 52 },
    { year: '2024', badDebt: 8.8, npl: 2.91, llr: 57 },
    { year: '2025E', badDebt: 7.2, npl: 2.25, llr: 71 }
  ],

  nplAlerts: [
    {
      badge: 'NỢ NHÓM 2',
      metric: '3.5%',
      color: '#F59E0B',
      text: 'Áp lực dịch chuyển nợ cần chú ý sau kỳ hết ưu đãi lãi suất cần được can thiệp cơ cấu sớm.'
    },
    {
      badge: 'THANH KHOẢN BĐS',
      metric: '46%',
      color: '#EF4444',
      text: 'Tỷ trọng vay nhà ở cao khiến tốc độ xử lý TSBĐ nhạy cảm với chu kỳ phân hóa thị trường.'
    },
    {
      badge: 'ÁP LỰC TRÍCH LẬP',
      metric: '71% LLR',
      color: '#38BDF8',
      text: 'Bộ đệm dự phòng đang hồi phục nhưng cần nâng vượt 85% để chủ động hấp thụ rủi ro.'
    }
  ],

  causesQuadrants: [
    {
      id: 'obj1',
      side: 'left',
      group: 'KHÁCH QUAN • 01',
      title: 'Biến động vĩ mô & Lãi suất',
      rotateOffset: -45,
      color: '#38BDF8',
      desc: 'Mặt bằng lãi suất thả nổi điều chỉnh tăng đẩy tỷ lệ nợ trên thu nhập (DTI) vượt ngưỡng an toàn sau thời gian ưu đãi.'
    },
    {
      id: 'obj2',
      side: 'left',
      group: 'KHÁCH QUAN • 02',
      title: 'Thanh khoản BĐS & Thu nhập suy giảm',
      rotateOffset: -135,
      color: '#0284C7',
      desc: 'Thị trường bất động sản trầm lắng kéo dài thời gian xử lý TSBĐ, trong khi thu nhập hộ gia đình phục hồi chậm.'
    },
    {
      id: 'subj1',
      side: 'right',
      group: 'CHỦ QUAN • 01',
      title: 'Thẩm định dòng tiền & Định giá TSBĐ',
      rotateOffset: 45,
      color: '#F59E0B',
      desc: 'Nguồn thu không chính thức khó xác minh tuyệt đối và độ trễ tái định giá khiến LTV thực tế có lúc vượt ngưỡng kiểm soát.'
    },
    {
      id: 'subj2',
      side: 'right',
      group: 'CHỦ QUAN • 02',
      title: 'Giám sát sau vay & Áp lực tăng trưởng',
      rotateOffset: 135,
      color: '#FB923C',
      desc: 'Cảnh báo biến động dòng tiền chưa tức thời kết hợp áp lực mở rộng thị phần nhanh tạo thách thức kỷ luật phê duyệt.'
    }
  ],

  threeLines: [
    {
      id: 'line1',
      num: '01',
      short: 'Tuyến 1',
      title: 'Đơn vị Kinh doanh & Khởi tạo',
      owner: 'Khối Bán lẻ • SME • Mạng lưới Chi nhánh',
      color: '#38BDF8',
      rotateOffset: 0,
      basel: 'Basel II Trụ cột 1 • Kiểm soát điểm chạm đầu tiên',
      summary:
        'Nhận diện rủi ro sơ bộ ngay tại khâu tiếp nhận khách hàng, chịu trách nhiệm tính trung thực của hồ sơ và tuân thủ khẩu vị rủi ro.',
      bullets: [
        'Xác thực định danh eKYC/VNeID và kiểm chứng nguồn thu nhập thực tế tại nguồn.',
        'Tuân thủ nghiêm ngưỡng trần LTV, DTI và chính sách sản phẩm ban hành.',
        'Theo sát biến động dòng tiền trả nợ của khách hàng sau khi giải ngân.'
      ]
    },
    {
      id: 'line2',
      num: '02',
      short: 'Tuyến 2',
      title: 'Quản trị Rủi ro & Tuân thủ Độc lập',
      owner: 'Khối QTRR (CRO) • Trung tâm Phê duyệt Tập trung',
      color: '#F59E0B',
      rotateOffset: 42,
      basel: 'Basel II/III Trụ cột 2 • Khung RAF, ICAAP & EWS',
      summary:
        'Hoàn toàn độc lập với chỉ tiêu doanh số: xây dựng mô hình chấm điểm nội bộ, thực thi phê duyệt tập trung và vận hành hệ thống cảnh báo sớm.',
      bullets: [
        'Phê duyệt tín dụng tập trung theo nguyên tắc 4 mắt tách biệt tuyến kinh doanh.',
        'Thực hiện kiểm tra sức chịu đựng (Stress Test) định kỳ theo kịch bản lãi suất & BĐS.',
        'Giám sát tuân thủ hạn mức tập trung ngành và kích hoạt cảnh báo sớm EWS.'
      ]
    },
    {
      id: 'line3',
      num: '03',
      short: 'Tuyến 3',
      title: 'Kiểm toán Nội bộ Độc lập',
      owner: 'Ban Kiểm toán Nội bộ • Trực thuộc HĐQT',
      color: '#10B981',
      rotateOffset: 84,
      basel: 'Basel III Trụ cột 3 • Đảm bảo khách quan & Minh bạch',
      summary:
        'Tuyến đảm bảo tối cao báo cáo trực tiếp Hội đồng Quản trị: đánh giá độc lập hiệu lực của Tuyến 1 & Tuyến 2 và kiểm định mô hình rủi ro.',
      bullets: [
        'Kiểm toán định kỳ và đột xuất chất lượng hồ sơ tín dụng, quy trình định giá TSBĐ.',
        'Kiểm định độc lập (Model Validation) các mô hình PD, LGD, EAD và AI Scoring.',
        'Giám sát khắc phục triệt để các phát hiện trọng yếu nhằm củng cố kỷ luật thị trường.'
      ]
    }
  ],

  appraisalSteps: [
    {
      num: '01',
      short: 'Chuẩn hóa đầu vào',
      title: 'Chuẩn hóa hồ sơ & Xác thực đa nguồn',
      kpi: '99.5% Xác thực API',
      summary: 'Loại bỏ sai lệch thông tin thu nhập và rủi ro giả mạo chứng từ ngay từ bước khởi tạo.',
      bullets: [
        'Kết nối tự động dữ liệu định danh VNeID, bảo hiểm xã hội, thuế và sao kê ngân hàng.',
        'Chuẩn hóa bộ danh mục hồ sơ số hóa, bắt buộc kiểm tra thực địa GPS cho khoản vay lớn.'
      ]
    },
    {
      num: '02',
      short: 'Chấm điểm đa chiều',
      title: 'Xếp hạng tín dụng nội bộ (Credit Scoring)',
      kpi: '+18% Độ chính xác Gini',
      summary: 'Kết hợp dữ liệu lịch sử CIC với hành vi dòng tiền thực trên hệ sinh thái MyVIB.',
      bullets: [
        'Phân tầng khách hàng theo 10 bậc rủi ro IRB làm cơ sở định giá lãi suất theo rủi ro.',
        'Cập nhật thẻ điểm hành vi động (Behavioral Scorecard) hàng tháng cho danh mục bán lẻ.'
      ]
    },
    {
      num: '03',
      short: 'Stress Test dòng tiền',
      title: 'Kiểm định sức chịu đựng trả nợ (Stress Test)',
      kpi: '+300 bps Sốc lãi suất',
      summary: 'Đảm bảo khách hàng vẫn đủ năng lực trả nợ khi hết thời gian ưu đãi lãi suất ban đầu.',
      bullets: [
        'Giả lập đồng thời kịch bản lãi suất thả nổi tăng +3%/năm và thu nhập suy giảm 15%.',
        'Áp dụng ngưỡng trần DTI ≤ 60% dưới kịch bản bất lợi đối với toàn bộ khoản vay dài hạn.'
      ]
    },
    {
      num: '04',
      short: 'Phê duyệt độc lập',
      title: 'Phê duyệt tín dụng tập trung độc lập',
      kpi: '100% Tách biệt Sales',
      summary: 'Tách bạch tuyệt đối chỉ tiêu doanh số tại chi nhánh khỏi quyền quyết định cấp tín dụng.',
      bullets: [
        'Tập trung hóa thẩm quyền phê duyệt theo nguyên tắc 4 mắt và chuyên môn hóa theo phân khúc.',
        'Lưu vết kiểm toán điện tử toàn trình kèm cam kết thời gian xử lý (SLA) minh bạch.'
      ]
    }
  ],

  ewsPipeline: [
    { step: '01', label: 'Data Sources', sub: 'CIC Real-time, MyVIB, Thẻ TD, Giá BĐS', icon: Database },
    { step: '02', label: 'AI Risk Engine', sub: 'Machine Learning chấm điểm hành vi động', icon: Cpu },
    { step: '03', label: 'EWS Alerts', sub: 'Phân loại đèn tín hiệu Xanh / Vàng / Đỏ', icon: Activity },
    { step: '04', label: 'Hành động kịp thời', sub: 'Cơ cấu sớm hoặc khóa hạn mức trong 24h', icon: Zap }
  ],

  ewsStates: {
    safe: {
      id: 'safe',
      label: 'An toàn',
      tag: 'GREEN • AN TOÀN',
      score: 790,
      pd: '0.48%',
      color: '#10B981',
      glow: 'rgba(16, 185, 129, 0.38)',
      rotateOffset: -18,
      profile: 'KH #VIB-8421 • Vay mua nhà ở thực 3.1 tỷ',
      signals: [
        'Lương chuyển khoản đều qua MyVIB 24 tháng (DTI 35%)',
        'Tỷ lệ dùng hạn mức thẻ ổn định 22%, CIC sạch tuyệt đối'
      ],
      action: 'Duy trì giám sát tự động định kỳ • Đủ điều kiện ưu đãi bán chéo.'
    },
    watch: {
      id: 'watch',
      label: 'Cần theo dõi',
      tag: 'AMBER • THEO DÕI',
      score: 610,
      pd: '3.85%',
      color: '#F59E0B',
      glow: 'rgba(245, 158, 11, 0.40)',
      rotateOffset: 12,
      profile: 'KH #VIB-4092 • Vay hộ kinh doanh 2.4 tỷ',
      signals: [
        'Doanh thu qua tài khoản giảm 28% hai tháng liên tiếp',
        'Tỷ lệ rút hạn mức thẻ tăng lên 82%, chậm lãi 05 ngày'
      ],
      action: 'Cảnh báo RM trong 24h • Chủ động liên hệ tư vấn cơ cấu lịch trả nợ.'
    },
    danger: {
      id: 'danger',
      label: 'Cảnh báo đỏ',
      tag: 'RED • KHẨN CẤP',
      score: 405,
      pd: '16.8%',
      color: '#EF4444',
      glow: 'rgba(239, 68, 68, 0.44)',
      rotateOffset: 48,
      profile: 'KH #VIB-9104 • Vay BĐS đầu tư 6.5 tỷ',
      signals: [
        'CIC phát sinh nợ nhóm 2 tại tổ chức tín dụng khác',
        'Dòng tiền giảm >60%, tái định giá AVM đẩy LTV lên 84%'
      ],
      action: 'Khóa ngay hạn mức chưa giải ngân • Kích hoạt tổ xử lý nợ & bổ sung TSBĐ.'
    }
  },

  solution3Panels: [
    {
      num: '01',
      title: 'Định giá độc lập & Cập nhật LTV định kỳ',
      metric: 'LTV ≤ 65%',
      color: '#38BDF8',
      icon: Building2,
      bullets: [
        'Tách biệt hoàn toàn bộ phận định giá TSBĐ khỏi đơn vị kinh doanh tuyến đầu.',
        'Ứng dụng định giá tự động (AVM) rà soát giá trị BĐS theo chu kỳ 6–12 tháng.',
        'Kích hoạt yêu cầu bổ sung tài sản khi tỷ lệ LTV vượt ngưỡng cảnh báo >75%.'
      ]
    },
    {
      num: '02',
      title: 'Đa dạng hóa danh mục, giảm tập trung ngành',
      metric: 'Trần phân khúc',
      color: '#F59E0B',
      icon: Compass,
      bullets: [
        'Thiết lập hạn mức trần rõ ràng theo phân khúc BĐS, khu vực địa lý và ngành nghề.',
        'Ưu tiên phân bổ vốn vào vay mua nhà ở thực, khách hàng trả lương và SME dòng tiền tốt.',
        'Kiểm soát chặt giải ngân mới vào nhóm tài sản đầu cơ hoặc pháp lý chưa hoàn thiện.'
      ]
    },
    {
      num: '03',
      title: 'Cơ cấu chủ động, trích lập & Xử lý minh bạch',
      metric: 'LLR > 85%',
      color: '#10B981',
      icon: Scale,
      bullets: [
        'Cơ cấu lại kỳ hạn trả nợ sớm cho khách hàng khó khăn tạm thời nhưng còn thiện chí.',
        'Trích lập dự phòng linh hoạt ngược chu kỳ nhằm củng cố vững chắc bộ đệm LLR.',
        'Số hóa sàn thanh lý tài sản bảo đảm minh bạch nhằm rút ngắn vòng đời thu hồi nợ.'
      ]
    }
  ],

  roadmapPhases: [
    {
      id: 'p1',
      year: '2026',
      term: 'NGẮN HẠN',
      title: 'Chuẩn hóa & Kiểm soát Đầu vào',
      color: '#38BDF8',
      rotateOffset: 0,
      summary:
        'Khóa chặt kỷ luật thẩm định ngay từ khâu khởi tạo, xử lý triệt để nợ nhóm 2 và rà soát toàn bộ TSBĐ nhạy cảm.',
      deliverables: [
        'Áp dụng bắt buộc Stress Test +300 bps cho 100% hồ sơ vay trung – dài hạn.',
        'Hoàn thiện trung tâm phê duyệt tập trung và đối chiếu dữ liệu eKYC/API.'
      ]
    },
    {
      id: 'p2',
      year: '2027',
      term: 'TRUNG HẠN',
      title: 'Tự động hóa EWS & AI Scoring',
      color: '#F59E0B',
      rotateOffset: 28,
      summary:
        'Vận hành toàn diện hệ thống cảnh báo sớm EWS trên dữ liệu lớn MyVIB, chuyển hẳn sang quản trị rủi ro dự báo.',
      deliverables: [
        'Triển khai mô hình chấm điểm hành vi động cảnh báo rủi ro trước 60–90 ngày.',
        'Số hóa định giá tự động AVM và kích hoạt kịch bản chăm sóc/thu hồi đa kênh.'
      ]
    },
    {
      id: 'p3',
      year: '2028',
      term: 'DÀI HẠN',
      title: 'Hoàn thiện Basel III & Tăng trưởng Bền vững',
      color: '#10B981',
      rotateOffset: 56,
      summary:
        'Vận hành chuẩn mực quản trị vốn và rủi ro Basel III toàn diện, tối ưu hóa lợi nhuận điều chỉnh theo rủi ro (RAROC).',
      deliverables: [
        'Áp dụng chuẩn đo lường rủi ro nâng cao (IRB) và bộ đệm vốn ngược chu kỳ.',
        'Duy trì tăng trưởng tín dụng bán lẻ chất lượng cao, bền vững qua các chu kỳ kinh tế.'
      ]
    }
  ],

  targetKpis: [
    { prefix: '< ', value: 2.0, decimals: 1, suffix: '%', label: 'Tỷ lệ nợ xấu (NPL)', color: '#38BDF8' },
    { prefix: '> ', value: 85, decimals: 0, suffix: '%', label: 'Bao phủ dự phòng (LLR)', color: '#10B981' },
    { prefix: '-', value: 60, decimals: 0, suffix: '%', label: 'Thời gian cảnh báo EWS', color: '#F59E0B' }
  ],

  closingTakeaways: [
    'Thẩm định kỷ luật & Stress Test đầu vào chuẩn Basel II/III',
    'AI & Hệ thống cảnh báo sớm EWS giám sát hành vi thời gian thực',
    'Quản trị TSBĐ minh bạch & Củng cố bộ đệm dự phòng LLR > 85%'
  ]
};

// ============================================================================
// 2. SHARED MOTION CURVES & UTILITY COMPONENTS
// ============================================================================
const MORPH_TRANSITION = { duration: 1.05, ease: [0.65, 0, 0.35, 1] };
const CONTENT_EASE = [0.22, 1, 0.36, 1];

function AnimatedNumber({ value, decimals = 0, prefix = '', suffix = '', duration = 1100 }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = null;
    let rafId = null;

    const tick = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setDisplay(eased * value);
      if (p < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, duration]);

  return (
    <span className="font-mono-num">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function SlidePill({ children, accent = 'gold' }) {
  const styles =
    accent === 'blue'
      ? 'bg-[#0052A5]/80 border-[#38BDF8]/40 text-sky-100'
      : 'bg-[#F59E0B]/20 border-[#F59E0B]/50 text-amber-300';
  return (
    <span
      className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-bold tracking-[0.16em] uppercase backdrop-blur-md ${styles}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          accent === 'blue' ? 'bg-sky-300' : 'bg-[#F59E0B]'
        }`}
      />
      {children}
    </span>
  );
}

function DonutTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-[#061022]/95 border border-white/20 px-3.5 py-2 rounded-xl shadow-2xl text-white backdrop-blur-md">
      <div className="flex items-center gap-2 text-xs font-bold">
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
        {d.name}
      </div>
      <div className="font-mono-num text-[11px] text-slate-300 mt-0.5">
        {d.value}% • {d.amount}
      </div>
    </div>
  );
}

function NplTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-[#061022]/95 border border-white/20 px-4 py-3 rounded-xl shadow-2xl text-white min-w-[210px] backdrop-blur-md">
      <div className="font-mono-num text-[11px] tracking-[0.16em] text-[#F59E0B] uppercase border-b border-white/10 pb-1.5 mb-2">
        NĂM {label}
      </div>
      <div className="space-y-1.5">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 text-xs">
            <span className="flex items-center gap-2 text-slate-300">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              {entry.name}
            </span>
            <span className="font-mono-num font-bold text-white">
              {entry.value}
              {entry.dataKey === 'badDebt' ? 'k tỷ' : '%'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 3. PERSISTENT, ALWAYS-MOUNTED MORPH CAMERA-LENS STAGE
// (Không bao giờ unmount vòng kính, cổng ảnh tròn, crosshair ⊕ hay đĩa spotlight!)
// ============================================================================
function PersistentMorphStage({
  currentSlide,
  morph,
  interactiveRotate,
  dynamicGlow,
  replayPulse
}) {
  const photoUrl = slidesData.photos[currentSlide];
  const totalRotate = morph.rotate + interactiveRotate + (replayPulse ? 28 : 0);
  const effectiveScale = replayPulse ? morph.scale * 0.91 : morph.scale;
  const glowColor = dynamicGlow || morph.accentGlow;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none bg-gradient-to-br from-[#040B1A] via-[#071A38] to-[#0B162C]">
      {/* LAYER 1: Persistent Crossfading High-Res Background Photography */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`bg-${currentSlide}`}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <motion.img
            src={photoUrl}
            alt={`VIB Backdrop ${currentSlide}`}
            animate={{ scale: [1.0, 1.05, 1.01], x: [0, -12, 4] }}
            transition={{ duration: 22, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Dynamic Ambient Overlay Tint per Slide */}
      <motion.div
        animate={{ background: morph.tint }}
        transition={MORPH_TRANSITION}
        className="absolute inset-0"
      />

      {/* Luminous VIB Blue & Gold Ambient Glow following the Lens Rig */}
      <motion.div
        animate={{
          x: morph.x,
          y: morph.y,
          scale: effectiveScale,
          backgroundColor: glowColor
        }}
        transition={MORPH_TRANSITION}
        style={{ left: 640 - 340, top: 360 - 340, width: 680, height: 680 }}
        className="absolute rounded-full blur-[120px]"
      />

      {/* LAYER 2: PERSISTENT CONCENTRIC STEPPED GLASS RINGS & IMAGE PORTAL (ALWAYS MOUNTED) */}
      <motion.div
        animate={{
          x: morph.x,
          y: morph.y,
          scale: effectiveScale
        }}
        transition={MORPH_TRANSITION}
        style={{ left: 640, top: 360, width: 0, height: 0 }}
        className="absolute"
      >
        {/* RING 1 (OUTER): 1120px Stepped Glass Ring with Deep 3D Shadow & Notches */}
        <motion.div
          animate={{ rotate: totalRotate * 0.65 }}
          transition={MORPH_TRANSITION}
          style={{
            width: 1120,
            height: 1120,
            marginLeft: -560,
            marginTop: -560,
            boxShadow:
              '0 25px 80px rgba(0,0,0,0.48), inset 0 0 0 1px rgba(255,255,255,0.18), inset 0 0 60px rgba(0,82,165,0.16)'
          }}
          className="absolute rounded-full backdrop-blur-[2px] bg-white/[0.025]"
        >
          {/* Curved Luminous Blue & Gold Bezel Arcs */}
          <svg viewBox="0 0 1120 1120" className="w-full h-full">
            <circle
              cx="560"
              cy="560"
              r="556"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
              strokeDasharray="160 40 24 20 260 60"
            />
            <circle
              cx="560"
              cy="560"
              r="548"
              fill="none"
              stroke="#0066CC"
              strokeOpacity="0.55"
              strokeWidth="3"
              strokeDasharray="180 900"
            />
            <circle
              cx="560"
              cy="560"
              r="548"
              fill="none"
              stroke="#F59E0B"
              strokeOpacity="0.65"
              strokeWidth="2.5"
              strokeDasharray="95 980"
              strokeDashoffset="-420"
            />
          </svg>
        </motion.div>

        {/* RING 2 (MID): 860px Stepped Glass Ring */}
        <motion.div
          animate={{ rotate: totalRotate }}
          transition={MORPH_TRANSITION}
          style={{
            width: 860,
            height: 860,
            marginLeft: -430,
            marginTop: -430,
            boxShadow:
              '0 28px 85px rgba(0,0,0,0.52), inset 0 0 0 1px rgba(255,255,255,0.22), inset 0 0 45px rgba(255,255,255,0.04)'
          }}
          className="absolute rounded-full backdrop-blur-[4px] bg-slate-950/[0.16]"
        >
          <svg viewBox="0 0 860 860" className="w-full h-full">
            <circle
              cx="430"
              cy="430"
              r="424"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.5"
              strokeDasharray="120 35 12 18 190 45"
            />
            <circle
              cx="430"
              cy="430"
              r="414"
              fill="none"
              stroke="#F59E0B"
              strokeOpacity="0.72"
              strokeWidth="3"
              strokeDasharray="110 720"
              strokeDashoffset="-90"
            />
            <circle
              cx="430"
              cy="430"
              r="414"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.6"
              strokeWidth="2.5"
              strokeDasharray="140 720"
              strokeDashoffset="-460"
            />
          </svg>
        </motion.div>

        {/* RING 3 (INNER): 620px Mechanical Camera Bezel Ring */}
        <motion.div
          animate={{ rotate: -totalRotate * 0.55 }}
          transition={MORPH_TRANSITION}
          style={{
            width: 620,
            height: 620,
            marginLeft: -310,
            marginTop: -310,
            boxShadow:
              '0 30px 90px rgba(0,0,0,0.6), inset 0 0 0 1.5px rgba(255,255,255,0.28)'
          }}
          className="absolute rounded-full backdrop-blur-[6px] bg-slate-900/[0.22]"
        >
          {/* Mechanical Bezel Notches */}
          <svg viewBox="0 0 620 620" className="w-full h-full">
            <circle
              cx="310"
              cy="310"
              r="302"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
              strokeDasharray="4 14"
            />
            <circle
              cx="310"
              cy="310"
              r="292"
              fill="none"
              stroke="#F59E0B"
              strokeOpacity="0.85"
              strokeWidth="3.5"
              strokeDasharray="76 850"
            />
            <circle
              cx="310"
              cy="310"
              r="292"
              fill="none"
              stroke="#0066CC"
              strokeOpacity="0.85"
              strokeWidth="3.5"
              strokeDasharray="120 850"
              strokeDashoffset="-430"
            />
          </svg>
        </motion.div>

        {/* PERSISTENT CIRCULAR IMAGE LENS PORTAL (Sharp Full-Bright Photo Window) */}
        <motion.div
          animate={{ opacity: morph.portalOpacity }}
          transition={MORPH_TRANSITION}
          style={{
            width: 548,
            height: 548,
            marginLeft: -274,
            marginTop: -274,
            boxShadow:
              '0 25px 80px rgba(0,0,0,0.65), inset 0 0 0 2px rgba(255,255,255,0.34)'
          }}
          className="absolute rounded-full overflow-hidden bg-[#061022]"
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={`portal-${currentSlide}`}
              src={photoUrl}
              alt={`VIB Lens Portal ${currentSlide}`}
              initial={{ opacity: 0, scale: 1.14 }}
              animate={{ opacity: 1, scale: 1.03 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              className="absolute inset-0 w-full h-full object-cover brightness-110 contrast-105"
            />
          </AnimatePresence>

          {/* Subtle Specular Glass Rim Reflection */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0) 38%, rgba(0,40,95,0.22) 100%)'
            }}
          />

          {/* Smooth Inner Darkening Hub (Darkens cleanly for Slide 4 Donut & Slide 9 AI Gauge) */}
          <motion.div
            animate={{ opacity: morph.portalInnerDarkness }}
            transition={MORPH_TRANSITION}
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,16,34,0.96)_0%,rgba(5,13,28,0.92)_72%,rgba(0,61,130,0.82)_100%)]"
          />
        </motion.div>

        {/* PERSISTENT 4-QUADRANT CROSSHAIR APERTURE OVERLAY (⊕ — Blooms on Slide 6) */}
        <motion.div
          animate={{
            opacity: morph.crosshairOpacity,
            scale: morph.crosshairOpacity > 0.5 ? 1 : 0.72,
            rotate: interactiveRotate
          }}
          transition={MORPH_TRANSITION}
          style={{
            width: 556,
            height: 556,
            marginLeft: -278,
            marginTop: -278
          }}
          className="absolute rounded-full flex items-center justify-center"
        >
          {/* Four Crisp Bevelled Radial Spokes */}
          <div className="absolute left-0 right-0 h-[16px] bg-gradient-to-b from-[#061022] via-[#102446] to-[#061022] border-y border-white/25 shadow-[0_0_24px_rgba(0,0,0,0.85)]" />
          <div className="absolute top-0 bottom-0 w-[16px] bg-gradient-to-r from-[#061022] via-[#102446] to-[#061022] border-x border-white/25 shadow-[0_0_24px_rgba(0,0,0,0.85)]" />

          {/* Glowing Directional Indicator Notch on Outer Bezel */}
          <div className="absolute top-1.5 w-3 h-3 rounded-full bg-[#F59E0B] shadow-[0_0_16px_4px_rgba(245,158,11,0.9)]" />

          {/* Outer Bevel Ring */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              boxShadow:
                'inset 0 0 0 10px rgba(6,16,34,0.88), inset 0 0 0 11.5px rgba(255,255,255,0.28)'
            }}
          />

          {/* Sleek Dark Center Hub Disc displaying "NGUYÊN NHÂN" (counter-rotated upright) */}
          <motion.div
            animate={{ rotate: -interactiveRotate }}
            transition={MORPH_TRANSITION}
            style={{
              boxShadow:
                '0 14px 45px rgba(0,0,0,0.85), inset 0 0 0 1.5px rgba(245,158,11,0.65)'
            }}
            className="relative z-10 w-[196px] h-[196px] rounded-full bg-[#061022]/96 backdrop-blur-xl flex flex-col items-center justify-center text-center px-4"
          >
            <span className="font-mono-num text-[11px] font-bold tracking-[0.26em] text-[#F59E0B] uppercase">
              4 TRỤC
            </span>
            <span className="font-heading text-[22px] font-extrabold text-white tracking-wide mt-0.5 leading-tight">
              NGUYÊN
              <br />
              NHÂN
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* LAYER 3: PERSISTENT DARK-GLASS CENTER SPOTLIGHT DISC (Slides 2, 5, 10) */}
      <motion.div
        animate={{
          x: morph.spotlight.x,
          y: morph.spotlight.y,
          width: morph.spotlight.width,
          height: morph.spotlight.height,
          opacity: morph.spotlight.opacity,
          borderRadius: morph.spotlight.borderRadius
        }}
        transition={MORPH_TRANSITION}
        style={{
          left: 640,
          top: 360,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow:
            '0 30px 100px rgba(0,0,0,0.65), inset 0 0 0 1px rgba(255,255,255,0.18), inset 0 1px 0 rgba(255,255,255,0.25)'
        }}
        className="absolute bg-[#061022]/82 backdrop-blur-xl"
      />
    </div>
  );
}

// ============================================================================
// 4. 12 SLIDE OVERLAY VIEWS (SINCED PIXEL-PERFECT WITH THE MORPH STAGE)
// ============================================================================

// --- SLIDE 01: TRANG BÌA (WIDE OPEN CONCENTRIC LENS) ---
function Slide01({ onNext }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between py-12 px-16 text-center text-white relative">
      {/* Top Executive Pill Badge */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: CONTENT_EASE }}
      >
        <SlidePill accent="gold">{slidesData.meta.badge}</SlidePill>
      </motion.div>

      {/* Center Dramatic Executive Typography inside the Open Concentric Lens */}
      <div className="max-w-3xl mx-auto my-auto">
        <motion.h1
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: CONTENT_EASE }}
          className="font-heading text-[54px] leading-[1.1] font-extrabold tracking-[-0.025em] text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-sky-200 drop-shadow-[0_10px_35px_rgba(0,0,0,0.65)]"
        >
          {slidesData.meta.title}
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.42, ease: CONTENT_EASE }}
          className="w-36 h-[2px] mx-auto my-5 bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.48, ease: CONTENT_EASE }}
          className="font-editorial italic text-[32px] leading-snug text-amber-200/95 drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]"
        >
          {slidesData.meta.subBrand}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.6, ease: CONTENT_EASE }}
          className="text-sm text-slate-200/90 max-w-xl mx-auto mt-4 leading-relaxed"
        >
          {slidesData.meta.tagline}
        </motion.p>
      </div>

      {/* Bottom Presenter Line & Subtle Animated Pulse Start Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7, ease: CONTENT_EASE }}
        className="flex flex-col items-center gap-3.5"
      >
        <div className="flex items-center gap-3 text-xs text-slate-200/90 font-medium tracking-wide">
          <span>{slidesData.meta.presenter}</span>
          <span className="w-1 h-1 rounded-full bg-[#F59E0B]" />
          <span className="font-mono-num text-amber-300">{slidesData.meta.date}</span>
        </div>

        <button
          onClick={onNext}
          className="group inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-white/10 hover:bg-[#0052A5] border border-white/25 hover:border-[#38BDF8] text-xs font-bold tracking-[0.16em] uppercase text-white backdrop-blur-md transition-all cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]" />
          </span>
          <span>Bắt đầu hành trình</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B] group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </div>
  );
}

// --- SLIDE 02: BỐI CẢNH & MỤC LỤC (INTERACTIVE CENTER SPOTLIGHT LENS) ---
function Slide02({ onJump }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-24 text-white relative">
      {/* Centered inside the 820px Dark-Glass Spotlight Disc */}
      <div className="w-[740px] flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <SlidePill accent="blue">MỤC LỤC TƯƠNG TÁC • 02 / 12</SlidePill>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: CONTENT_EASE }}
          className="font-heading text-[38px] font-extrabold tracking-tight mt-4 mb-1.5"
        >
          Bối cảnh &amp; Cấu trúc <span className="font-editorial italic font-normal text-amber-300">Chuyên đề</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.34 }}
          className="text-xs text-slate-300 mb-9 max-w-md"
        >
          Nhấp trực tiếp vào từng cột mốc để kích hoạt ống kính Morph chuyển mượt tới chương tương ứng.
        </motion.p>

        {/* Clean Horizontal 4-Milestone Interactive Agenda */}
        <div className="relative w-full grid grid-cols-4 gap-4">
          {/* Connecting Luminous Horizon Rail */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.38, ease: CONTENT_EASE }}
            className="absolute top-[22px] left-12 right-12 h-[1px] bg-gradient-to-r from-[#0066CC] via-[#F59E0B] to-[#10B981] opacity-60 origin-left"
          />

          {slidesData.agenda.map((item, idx) => (
            <motion.button
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 + idx * 0.09, ease: CONTENT_EASE }}
              whileHover={{ y: -6 }}
              onClick={() => onJump(item.target)}
              className="group relative flex flex-col items-center text-center px-3 py-2 rounded-2xl hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full bg-[#061022] border border-white/25 group-hover:border-[#F59E0B] group-hover:shadow-[0_0_24px_rgba(245,158,11,0.5)] flex items-center justify-center font-mono-num text-sm font-extrabold text-amber-300 mb-4 relative z-10 transition-all">
                {item.num}
              </div>

              <div className="font-heading text-[15px] font-bold text-white leading-snug group-hover:text-amber-200 transition-colors">
                {item.title}
              </div>
              <p className="text-[11.5px] text-slate-300/85 mt-1.5 leading-relaxed">
                {item.subtitle}
              </p>

              <div className="mt-3 inline-flex items-center gap-1 font-mono-num text-[10px] font-bold tracking-[0.14em] uppercase text-sky-300 group-hover:text-[#F59E0B]">
                {item.range}
                <ArrowUpRight className="w-3 h-3" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- SLIDE 03: TỔNG QUAN VIB & VỊ THẾ BÁN LẺ (GLIDE TO RIGHT ROTATING PORTAL) ---
function Slide03() {
  return (
    <div className="w-full h-full relative flex items-center px-16 text-white">
      {/* Huge Subtle Background Watermark */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.0, ease: CONTENT_EASE }}
        className="pointer-events-none select-none absolute left-10 top-10 font-heading text-[138px] font-black tracking-tight text-white/[0.045] leading-none"
      >
        OVERVIEW
      </motion.div>

      {/* Left 56%: Executive Overview + 4 Hairline Animated KPIs */}
      <div className="w-[56%] relative z-10 flex flex-col justify-between h-[590px] py-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            <SlidePill accent="gold">01 • TỔNG QUAN VIB</SlidePill>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.26, ease: CONTENT_EASE }}
            className="font-heading text-[40px] leading-[1.12] font-extrabold tracking-tight mt-4"
          >
            Vị thế dẫn đầu <span className="text-amber-400">Ngân hàng Bán lẻ số</span> tại Việt Nam
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="text-sm text-slate-300 mt-3 leading-relaxed max-w-xl"
          >
            Ngân hàng TMCP Quốc Tế Việt Nam (VIB) định vị chiến lược tập trung sâu vào phân khúc bán lẻ và tiên phong chuyển đổi số, tạo nền tảng tăng trưởng cao đi đôi với yêu cầu quản trị rủi ro chuẩn quốc tế.
          </motion.p>
        </div>

        {/* 4 Sleek Borderless / Hairline Animated Number Counters */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-6 my-auto">
          {slidesData.vibOverviewKpis.map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4 + idx * 0.09, ease: CONTENT_EASE }}
              className="border-t border-white/20 pt-3.5"
            >
              <div className="font-mono-num text-[10.5px] font-bold tracking-[0.2em] text-sky-300 uppercase">
                {kpi.label}
              </div>
              <div className="font-heading text-[36px] leading-tight font-extrabold text-white mt-1">
                {kpi.staticValue ? (
                  <span className="text-amber-400">{kpi.staticValue}</span>
                ) : (
                  <AnimatedNumber
                    value={kpi.numeric}
                    decimals={kpi.decimals}
                    prefix={kpi.prefix}
                    suffix={kpi.suffix}
                  />
                )}
              </div>
              <div className="text-xs text-slate-300/85 mt-0.5">{kpi.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Strategic Positioning Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.72 }}
          className="border-l-[3px] border-[#F59E0B] pl-4 py-1 bg-white/[0.04] backdrop-blur-sm pr-4"
        >
          <p className="font-editorial italic text-lg text-amber-100 leading-snug">
            “Trở thành ngân hàng sáng tạo và hướng tới khách hàng nhất tại Việt Nam, lấy quản trị rủi ro Basel II/III làm trục trụ cột.”
          </p>
        </motion.div>
      </div>

      {/* Subtle Floating Caption below Right Circular Portal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        style={{ left: 1010, bottom: 44, transform: 'translateX(-50%)' }}
        className="absolute text-center"
      >
        <div className="font-mono-num text-[10px] tracking-[0.22em] text-amber-300 uppercase">
          RETAIL DIGITAL BANKING
        </div>
        <div className="text-[11px] text-slate-300/80 mt-0.5">Số liệu tham khảo minh họa</div>
      </motion.div>
    </div>
  );
}

// --- SLIDE 04: CƠ CẤU DƯ NỢ (VERTICAL REEL LEFT + LIVE DONUT NESTED INSIDE RIGHT LENS) ---
function Slide04({ direction }) {
  const [selectedId, setSelectedId] = useState('mortgage');
  const [hoveredSlice, setHoveredSlice] = useState(null);

  const selectedInsight =
    slidesData.loanInsights.find((i) => i.id === selectedId) || slidesData.loanInsights[0];
  const activeSliceIdx = hoveredSlice !== null ? hoveredSlice : selectedInsight.sliceIndex;
  const activeSegment = slidesData.loanStructure[activeSliceIdx] || slidesData.loanStructure[0];

  const handleSliceClick = (idx) => {
    if (idx === 0) setSelectedId('mortgage');
    else if (idx === 1 || idx === 2) setSelectedId('sme');
    else setSelectedId('cards');
  };

  return (
    <div className="w-full h-full relative text-white">
      {/* Left 48%: Silky Vertical Reel Text Transition + 3 Clickable Insights */}
      <motion.div
        initial={{ opacity: 0, y: direction >= 0 ? 58 : -58 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: CONTENT_EASE }}
        className="w-[48%] h-full flex flex-col justify-between py-12 pl-16 pr-6 relative z-10"
      >
        <div>
          <SlidePill accent="blue">01 • THỰC TRẠNG TÍN DỤNG</SlidePill>
          <h2 className="font-heading text-[38px] leading-[1.12] font-extrabold tracking-tight mt-4">
            Thực trạng &amp; <span className="text-sky-300">Cơ cấu dư nợ</span> tín dụng
          </h2>
          <p className="text-xs text-slate-300 mt-2">
            Nhấp vào từng insight bên dưới hoặc lát cắt biểu đồ bên phải để đối chiếu trọng số rủi ro.
          </p>
        </div>

        {/* 3 Clickable Loan-Structure Insights with Animated Percentage Bars */}
        <div className="space-y-4 my-auto">
          {slidesData.loanInsights.map((ins, idx) => {
            const isSel = ins.id === selectedId;
            return (
              <motion.button
                key={ins.id}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.25 + idx * 0.1 }}
                onClick={() => setSelectedId(ins.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer backdrop-blur-md ${
                  isSel
                    ? 'bg-white/[0.11] border-white/35 shadow-[0_12px_30px_rgba(0,0,0,0.35)]'
                    : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.07]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-heading text-sm font-bold text-white">{ins.title}</span>
                  <span
                    className="font-mono-num text-base font-extrabold shrink-0"
                    style={{ color: ins.color }}
                  >
                    {ins.pct}%
                  </span>
                </div>

                {/* Animated Horizontal Percentage Bar */}
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden my-2.5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${ins.pct}%` }}
                    transition={{ duration: 0.95, delay: 0.35 + idx * 0.1, ease: CONTENT_EASE }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: ins.color }}
                  />
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{ins.note}</p>
              </motion.button>
            );
          })}
        </div>

        {/* Compact 4-Segment Legend */}
        <div className="grid grid-cols-4 gap-2 pt-3 border-t border-white/15">
          {slidesData.loanStructure.map((seg, idx) => (
            <button
              key={seg.id}
              onClick={() => handleSliceClick(idx)}
              onMouseEnter={() => setHoveredSlice(idx)}
              onMouseLeave={() => setHoveredSlice(null)}
              className={`text-left transition-opacity cursor-pointer ${
                activeSliceIdx === idx ? 'opacity-100' : 'opacity-50 hover:opacity-85'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
                <span className="text-[11px] font-semibold text-white truncate">{seg.short}</span>
              </div>
              <div className="font-mono-num text-[11px] font-bold text-slate-300 pl-3.5">
                {seg.value}%
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* RIGHT: Interactive Recharts Donut Chart NESTED PIXEL-PERFECT inside the Right Circular Lens (x=640+320=960, y=360) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.22, ease: CONTENT_EASE }}
        style={{
          left: 960,
          top: 360,
          width: 460,
          height: 460,
          transform: 'translate(-50%, -50%)'
        }}
        className="absolute z-20 flex items-center justify-center"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={slidesData.loanStructure}
              cx="50%"
              cy="50%"
              innerRadius={118}
              outerRadius={178}
              paddingAngle={4}
              dataKey="value"
              animationDuration={950}
              onMouseEnter={(_, idx) => setHoveredSlice(idx)}
              onMouseLeave={() => setHoveredSlice(null)}
              onClick={(_, idx) => handleSliceClick(idx)}
            >
              {slidesData.loanStructure.map((entry, idx) => {
                const isHi = activeSliceIdx === idx;
                return (
                  <Cell
                    key={entry.id}
                    fill={entry.color}
                    stroke={isHi ? '#FFFFFF' : 'rgba(6,16,34,0.6)'}
                    strokeWidth={isHi ? 3 : 1}
                    opacity={isHi ? 1 : 0.45}
                    style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
                  />
                );
              })}
            </Pie>
            <RechartsTooltip content={<DonutTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Donut Readout inside the Lens Core */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSegment.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
            >
              <div className="font-mono-num text-[10.5px] font-bold tracking-[0.2em] uppercase text-slate-300">
                {activeSegment.short}
              </div>
              <div
                className="font-heading text-[56px] leading-none font-extrabold my-1"
                style={{ color: activeSegment.color }}
              >
                {activeSegment.value}%
              </div>
              <div className="font-mono-num text-xs font-semibold text-slate-200">
                {activeSegment.amount}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

// --- SLIDE 05: BIẾN ĐỘNG NỢ XẤU NPL & LLR (PANORAMIC EXPANDED LENS STAGE) ---
function Slide05() {
  return (
    <div className="w-full h-full flex flex-col justify-between px-[82px] py-[82px] text-white relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.15 }}
        className="flex items-end justify-between gap-4"
      >
        <div>
          <SlidePill accent="gold">01 • RỦI RO TÍN DỤNG &amp; NỢ XẤU</SlidePill>
          <h2 className="font-heading text-[31px] font-extrabold tracking-tight mt-2.5">
            Biến động Dư nợ xấu (Nhóm 3–5), Tỷ lệ NPL &amp; Bao phủ LLR (2021–2025E)
          </h2>
        </div>
        <span className="font-mono-num text-[10.5px] tracking-[0.16em] text-slate-300 uppercase shrink-0">
          NGHÌN TỶ VND • % (THAM KHẢO)
        </span>
      </motion.div>

      {/* Center Interactive Recharts ComposedChart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.26 }}
        className="h-[295px] w-full my-2"
      >
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={slidesData.nplHistory}
            margin={{ top: 14, right: 16, left: -12, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 4" stroke="rgba(255,255,255,0.10)" vertical={false} />
            <XAxis
              dataKey="year"
              tick={{ fill: '#E2E8F0', fontSize: 12, fontWeight: 700 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
              tickLine={false}
            />
            <YAxis
              yAxisId="left"
              tick={{ fill: '#94A3B8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              unit="k"
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: '#94A3B8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              unit="%"
            />
            <RechartsTooltip content={<NplTooltip />} />
            <Legend wrapperStyle={{ fontSize: '12px', color: '#E2E8F0', paddingTop: '6px' }} />
            <Bar
              yAxisId="left"
              dataKey="badDebt"
              name="Dư nợ xấu nhóm 3–5 (nghìn tỷ)"
              fill="#0066CC"
              radius={[6, 6, 0, 0]}
              barSize={46}
              animationDuration={1000}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="llr"
              name="Tỷ lệ bao phủ nợ xấu LLR (%)"
              stroke="#10B981"
              strokeWidth={3}
              dot={{ r: 5, fill: '#10B981', strokeWidth: 2, stroke: '#061022' }}
              animationDuration={1150}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="npl"
              name="Tỷ lệ nợ xấu NPL (%)"
              stroke="#EF4444"
              strokeWidth={3}
              dot={{ r: 5, fill: '#EF4444', strokeWidth: 2, stroke: '#061022' }}
              animationDuration={1150}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Bottom 3 Concise Semantic Risk Alert Strips */}
      <div className="grid grid-cols-3 gap-5 pt-3 border-t border-white/15">
        {slidesData.nplAlerts.map((alert, idx) => (
          <motion.div
            key={alert.badge}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
            className="flex flex-col justify-between pl-4 border-l-2"
            style={{ borderColor: alert.color }}
          >
            <div className="flex items-baseline justify-between gap-2 mb-1">
              <span
                className="font-mono-num text-[10.5px] font-bold tracking-[0.16em] uppercase flex items-center gap-1.5"
                style={{ color: alert.color }}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                {alert.badge}
              </span>
              <span className="font-heading text-2xl font-extrabold text-white">{alert.metric}</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{alert.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// --- SLIDE 06: PHÂN TÍCH NGUYÊN NHÂN (CENTER 4-QUADRANT CROSSHAIR APERTURE WHEEL ⊕) ---
function Slide06({ onInteractiveRotate }) {
  const [activeId, setActiveId] = useState('obj1');

  const handleSelect = (item) => {
    setActiveId(item.id);
    onInteractiveRotate(item.rotateOffset);
  };

  useEffect(() => {
    onInteractiveRotate(-45);
    return () => onInteractiveRotate(0);
  }, [onInteractiveRotate]);

  const leftItems = slidesData.causesQuadrants.filter((c) => c.side === 'left');
  const rightItems = slidesData.causesQuadrants.filter((c) => c.side === 'right');

  return (
    <div className="w-full h-full relative text-white px-14 py-9 flex flex-col justify-between">
      {/* Giant Subtle Background Watermark */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-5 text-center font-heading text-[134px] font-black tracking-[0.12em] text-white/[0.045] leading-none">
        CAUSES
      </div>

      {/* Top Centered Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.16 }}
        className="text-center relative z-10"
      >
        <SlidePill accent="gold">02 • PHÂN TÍCH NGUYÊN NHÂN</SlidePill>
        <h2 className="font-heading text-[34px] font-extrabold tracking-tight mt-2">
          Bốn trục nguyên nhân <span className="font-editorial italic font-normal text-amber-300">Khách quan &amp; Chủ quan</span>
        </h2>
      </motion.div>

      {/* Two Symmetric Columns Flanking the Persistent Center 4-Quadrant Crosshair Wheel (⊕) */}
      <div className="flex-1 flex items-center justify-between relative z-10 my-2">
        {/* LEFT COLUMN: 2 Nguyên nhân Khách quan */}
        <div className="w-[365px] space-y-6">
          {leftItems.map((item, idx) => {
            const isSel = activeId === item.id;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.28 + idx * 0.12 }}
                onClick={() => handleSelect(item)}
                className={`w-full text-right p-5 rounded-2xl border transition-all cursor-pointer backdrop-blur-md ${
                  isSel
                    ? 'bg-white/[0.12] border-sky-400/70 shadow-[0_12px_35px_rgba(2,132,199,0.28)] -translate-x-1'
                    : 'bg-white/[0.03] border-white/12 hover:bg-white/[0.07]'
                }`}
              >
                <div className="flex items-center justify-end gap-2 font-mono-num text-[10.5px] font-bold tracking-[0.18em] text-sky-300 uppercase">
                  <span>{item.group}</span>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                </div>
                <h3 className="font-heading text-lg font-extrabold text-white mt-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{item.desc}</p>
              </motion.button>
            );
          })}
        </div>

        {/* CENTER GAP: Occupied cleanly by the Persistent ⊕ Crosshair Aperture Lens at (640, 372) */}
        <div className="w-[380px] shrink-0" />

        {/* RIGHT COLUMN: 2 Nguyên nhân Chủ quan */}
        <div className="w-[365px] space-y-6">
          {rightItems.map((item, idx) => {
            const isSel = activeId === item.id;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.28 + idx * 0.12 }}
                onClick={() => handleSelect(item)}
                className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer backdrop-blur-md ${
                  isSel
                    ? 'bg-white/[0.12] border-amber-400/70 shadow-[0_12px_35px_rgba(245,158,11,0.25)] translate-x-1'
                    : 'bg-white/[0.03] border-white/12 hover:bg-white/[0.07]'
                }`}
              >
                <div className="flex items-center gap-2 font-mono-num text-[10.5px] font-bold tracking-[0.18em] text-amber-300 uppercase">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.group}</span>
                </div>
                <h3 className="font-heading text-lg font-extrabold text-white mt-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{item.desc}</p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Subtle Bottom Interactive Hint */}
      <div className="text-center font-mono-num text-[10.5px] tracking-[0.2em] text-slate-400 uppercase relative z-10">
        NHẤP VÀO TỪNG NGUYÊN NHÂN ĐỂ XOAY TÂM ỐNG KÍNH ⊕ KHÓA MỤC TIÊU
      </div>
    </div>
  );
}

// --- SLIDE 07: BASEL II/III & 3 TUYẾN PHÒNG THỦ (LEFT-CENTER CONCENTRIC RING LOCK) ---
function Slide07({ onInteractiveRotate }) {
  const [selectedId, setSelectedId] = useState('line1');
  const active =
    slidesData.threeLines.find((l) => l.id === selectedId) || slidesData.threeLines[0];

  const handleSelect = (line) => {
    setSelectedId(line.id);
    onInteractiveRotate(line.rotateOffset);
  };

  useEffect(() => {
    onInteractiveRotate(0);
    return () => onInteractiveRotate(0);
  }, [onInteractiveRotate]);

  const svgRings = [
    { id: 'line1', r: 196, color: '#38BDF8', label: 'TUYẾN 1 • KINH DOANH', y: 66 },
    { id: 'line2', r: 136, color: '#F59E0B', label: 'TUYẾN 2 • QTRR ĐỘC LẬP', y: 126 },
    { id: 'line3', r: 76, color: '#10B981', label: 'TUYẾN 3', y: 228 }
  ];

  return (
    <div className="w-full h-full relative text-white">
      {/* LEFT-CENTER: Interactive 3-Ring SVG aligned pixel-perfect with Morph Rig at (640-250=390, 360+15=375) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          left: 390,
          top: 375,
          width: 460,
          height: 460,
          transform: 'translate(-50%, -50%)'
        }}
        className="absolute z-20 flex items-center justify-center"
      >
        <svg viewBox="0 0 460 460" className="w-full h-full overflow-visible">
          {svgRings.map((ring) => {
            const isSel = selectedId === ring.id;
            const lineObj = slidesData.threeLines.find((l) => l.id === ring.id);
            return (
              <g
                key={ring.id}
                onClick={() => handleSelect(lineObj)}
                className="cursor-pointer"
              >
                <motion.circle
                  cx="230"
                  cy="230"
                  r={ring.r}
                  animate={{
                    fill: isSel ? `${ring.color}28` : 'rgba(6,16,34,0.45)',
                    stroke: isSel ? ring.color : 'rgba(255,255,255,0.22)',
                    strokeWidth: isSel ? 3.5 : 1.2
                  }}
                  transition={{ duration: 0.4 }}
                />
                {isSel && (
                  <motion.circle
                    cx="230"
                    cy="230"
                    r={ring.r + 8}
                    fill="none"
                    stroke={ring.color}
                    strokeWidth="1.2"
                    strokeDasharray="6 8"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                    style={{ originX: '230px', originY: '230px' }}
                  />
                )}
                <text
                  x="230"
                  y={ring.y}
                  textAnchor="middle"
                  fill={isSel ? ring.color : '#CBD5E1'}
                  fontSize="11"
                  fontWeight="800"
                  letterSpacing="1.8"
                  className="font-mono-num pointer-events-none select-none"
                >
                  {ring.label}
                </text>
                {ring.id === 'line3' && (
                  <text
                    x="230"
                    y="246"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    className="pointer-events-none select-none"
                  >
                    KIỂM TOÁN
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </motion.div>

      {/* RIGHT 50%: Basel Header + layoutId Selector Tabs + Animated Detail Panel */}
      <div className="ml-[50%] w-[50%] h-full flex flex-col justify-between py-12 pr-14 pl-8 relative z-20">
        <div>
          <SlidePill accent="blue">03 • CHUẨN MỰC BASEL II/III</SlidePill>
          <h2 className="font-heading text-[34px] leading-[1.15] font-extrabold tracking-tight mt-3.5">
            Mô hình <span className="text-emerald-400">3 Tuyến phòng thủ</span>
          </h2>

          {/* Interactive Tabs with layoutId Pill */}
          <div className="flex items-center gap-2 mt-5 p-1 rounded-full bg-white/[0.06] border border-white/15 w-fit">
            {slidesData.threeLines.map((line) => {
              const isSel = selectedId === line.id;
              return (
                <button
                  key={line.id}
                  onClick={() => handleSelect(line)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    isSel ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isSel && (
                    <motion.div
                      layoutId="threeLinesTabPill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full border"
                      style={{ backgroundColor: `${line.color}38`, borderColor: line.color }}
                    />
                  )}
                  <span className="relative z-10">{line.short}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: CONTENT_EASE }}
            className="my-auto"
          >
            <div className="flex items-baseline justify-between mb-1.5">
              <span
                className="font-mono-num text-xs font-extrabold tracking-[0.18em] uppercase"
                style={{ color: active.color }}
              >
                {active.basel}
              </span>
              <span className="font-mono-num text-3xl font-black text-white/20">{active.num}</span>
            </div>

            <h3 className="font-heading text-[26px] font-extrabold text-white leading-tight">
              {active.title}
            </h3>
            <div className="text-xs font-semibold text-slate-300 mt-1 mb-3">{active.owner}</div>
            <p className="text-sm text-slate-200/90 leading-relaxed mb-5">{active.summary}</p>

            <div className="space-y-3 border-t border-white/15 pt-4">
              {active.bullets.map((b, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-mono-num font-bold text-[#061022]"
                    style={{ backgroundColor: active.color }}
                  >
                    {i + 1}
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed">{b}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="font-mono-num text-[10px] tracking-[0.18em] text-slate-400 uppercase">
          NHẤP TỪNG VÒNG TRÒN ĐỂ KHÓA VÒNG QUẢN TRỊ RỦI RO
        </div>
      </div>
    </div>
  );
}

// --- SLIDE 08: GIẢI PHÁP 1 — THẨM ĐỊNH 4 BƯỚC (RIGHT ROTATING LENS PORTAL) ---
function Slide08({ onInteractiveRotate }) {
  const [stepIdx, setStepIdx] = useState(0);
  const current = slidesData.appraisalSteps[stepIdx];

  const handleStepClick = (idx) => {
    setStepIdx(idx);
    onInteractiveRotate(idx * 24);
  };

  useEffect(() => {
    onInteractiveRotate(0);
    return () => onInteractiveRotate(0);
  }, [onInteractiveRotate]);

  return (
    <div className="w-full h-full relative flex items-center px-16 text-white">
      {/* Left 58%: Solution 01 + 4-Step Connected Stepper */}
      <div className="w-[58%] h-[600px] flex flex-col justify-between relative z-10">
        <div>
          <SlidePill accent="gold">GIẢI PHÁP 01 • THẨM ĐỊNH &amp; XẾP HẠNG</SlidePill>
          <h2 className="font-heading text-[36px] leading-[1.14] font-extrabold tracking-tight mt-3.5">
            Siết chặt <span className="text-amber-400">Thẩm định 4 lớp</span> &amp; Xếp hạng nội bộ
          </h2>
        </div>

        {/* Interactive 4-Step Horizontal Connected Stepper */}
        <div className="relative my-2">
          <div className="absolute top-[18px] left-6 right-6 h-[2px] bg-white/15" />
          <motion.div
            animate={{ width: `${(stepIdx / 3) * 100}%` }}
            transition={{ type: 'spring', stiffness: 240, damping: 28 }}
            className="absolute top-[18px] left-6 h-[2px] bg-gradient-to-r from-[#0066CC] to-[#F59E0B] max-w-[calc(100%-48px)]"
          />

          <div className="grid grid-cols-4 gap-2 relative z-10">
            {slidesData.appraisalSteps.map((s, idx) => {
              const active = idx === stepIdx;
              const done = idx < stepIdx;
              return (
                <button
                  key={s.num}
                  onClick={() => handleStepClick(idx)}
                  className="flex flex-col items-start text-left group cursor-pointer"
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-mono-num text-xs font-extrabold border-2 transition-all ${
                      active
                        ? 'bg-[#F59E0B] border-[#F59E0B] text-[#061022] scale-110 shadow-[0_0_20px_rgba(245,158,11,0.6)]'
                        : done
                        ? 'bg-[#0066CC] border-[#38BDF8] text-white'
                        : 'bg-[#061022] border-white/25 text-slate-300 group-hover:border-white/60'
                    }`}
                  >
                    {done ? <Check className="w-4 h-4" /> : s.num}
                  </div>
                  <div
                    className={`text-xs font-bold mt-2 leading-tight transition-colors ${
                      active ? 'text-amber-300' : 'text-slate-400 group-hover:text-white'
                    }`}
                  >
                    {s.short}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detail Glass Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.num}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: CONTENT_EASE }}
            className="p-6 rounded-2xl bg-white/[0.06] border border-white/15 backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="font-mono-num text-xs font-bold tracking-[0.18em] text-sky-300 uppercase">
                BƯỚC {current.num} / 04
              </span>
              <span className="font-mono-num text-xs font-extrabold px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40">
                {current.kpi}
              </span>
            </div>

            <h3 className="font-heading text-2xl font-extrabold text-white">{current.title}</h3>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{current.summary}</p>

            <div className="mt-4 pt-4 border-t border-white/12 space-y-2.5">
              {current.bullets.map((b, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-slate-100 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-1.5 shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Step Control */}
        <div className="flex items-center justify-between">
          <span className="font-mono-num text-[10.5px] tracking-[0.18em] text-slate-400 uppercase">
            CHỐT CHẶN CHẤT LƯỢNG TÍN DỤNG ĐẦU VÀO
          </span>
          <button
            onClick={() => handleStepClick((stepIdx + 1) % 4)}
            className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 hover:text-white transition-colors cursor-pointer"
          >
            Bước tiếp theo
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// --- SLIDE 09: GIẢI PHÁP 2 — AI, BIG DATA & LIVE EWS GAUGE LENS (VERTICAL REEL LEFT + GAUGE IN RIGHT LENS) ---
function Slide09({ direction, onInteractiveRotate, onDynamicGlow }) {
  const [riskState, setRiskState] = useState('safe');
  const active = slidesData.ewsStates[riskState];

  // Physics-driven spring needle angle (-115deg to +115deg for 0..1000)
  const rawAngle = useMotionValue(-115 + (active.score / 1000) * 230);
  const springAngle = useSpring(rawAngle, { stiffness: 120, damping: 16, mass: 0.9 });

  useEffect(() => {
    rawAngle.set(-115 + (active.score / 1000) * 230);
    onInteractiveRotate(active.rotateOffset);
    onDynamicGlow(active.glow);
  }, [active, rawAngle, onInteractiveRotate, onDynamicGlow]);

  useEffect(() => {
    return () => {
      onInteractiveRotate(0);
      onDynamicGlow(null);
    };
  }, [onInteractiveRotate, onDynamicGlow]);

  const gaugeRadius = 114;
  const gaugeCirc = 2 * Math.PI * gaugeRadius;
  const arcFraction = 230 / 360;
  const maxArcLen = gaugeCirc * arcFraction;
  const filledArcLen = maxArcLen * (active.score / 1000);

  return (
    <div className="w-full h-full relative text-white">
      {/* LEFT 50%: Silky Vertical Reel Pipeline + 3-State Risk Simulator Buttons */}
      <motion.div
        initial={{ opacity: 0, y: direction >= 0 ? 58 : -58 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: CONTENT_EASE }}
        className="w-[50%] h-full flex flex-col justify-between py-10 pl-16 pr-6 relative z-10"
      >
        <div>
          <SlidePill accent="blue">GIẢI PHÁP 02 • AI &amp; CẢNH BÁO SỚM EWS</SlidePill>
          <h2 className="font-heading text-[34px] leading-[1.14] font-extrabold tracking-tight mt-3">
            AI, Big Data &amp; <span className="text-emerald-400">Hệ thống EWS</span> thời gian thực
          </h2>
        </div>

        {/* Sleek 4-Node Connected AI Data Pipeline */}
        <div className="grid grid-cols-2 gap-3 my-2">
          {slidesData.ewsPipeline.map((node, idx) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 + idx * 0.08 }}
                className="p-3.5 rounded-xl bg-white/[0.05] border border-white/12 backdrop-blur-md"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono-num text-[10px] font-bold text-amber-300">
                    NODE {node.step}
                  </span>
                  <Icon className="w-4 h-4 text-sky-300" />
                </div>
                <div className="font-heading text-sm font-bold text-white">{node.label}</div>
                <div className="text-[11px] text-slate-300/85 mt-0.5 leading-snug">{node.sub}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive 3-State Risk Simulator Controls */}
        <div className="p-4 rounded-2xl bg-[#061022]/85 border border-white/18 backdrop-blur-md space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono-num text-[10.5px] font-bold tracking-[0.18em] text-slate-300 uppercase">
              MÔ PHỎNG ĐIỂM RỦI RO KHÁCH HÀNG
            </span>
            <span className="font-mono-num text-[10px] text-amber-300 uppercase">LIVE DEMO</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {Object.values(slidesData.ewsStates).map((st) => {
              const isSel = st.id === riskState;
              return (
                <button
                  key={st.id}
                  onClick={() => setRiskState(st.id)}
                  className={`relative py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    isSel
                      ? 'text-white shadow-lg scale-[1.02]'
                      : 'bg-white/[0.03] border-white/12 text-slate-300 hover:bg-white/[0.08]'
                  }`}
                  style={
                    isSel
                      ? { backgroundColor: `${st.color}30`, borderColor: st.color }
                      : undefined
                  }
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: st.color }} />
                    {st.label}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="pt-2 border-t border-white/10 space-y-1.5"
            >
              <div className="font-mono-num text-[11px] font-bold text-white">{active.profile}</div>
              {active.signals.map((s, i) => (
                <div key={i} className="text-[11.5px] text-slate-300 flex items-start gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: active.color }}
                  />
                  <span>{s}</span>
                </div>
              ))}
              <div
                className="mt-2 px-3 py-2 rounded-lg text-[11.5px] font-semibold text-white border-l-2 bg-white/[0.05]"
                style={{ borderColor: active.color }}
              >
                {active.action}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* RIGHT: Live AI Risk Telemetry Gauge NESTED PIXEL-PERFECT inside the Right Lens (x=640+325=965, y=360) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.84 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.22, ease: CONTENT_EASE }}
        style={{
          left: 965,
          top: 360,
          width: 450,
          height: 450,
          transform: 'translate(-50%, -50%)'
        }}
        className="absolute z-20 flex flex-col items-center justify-center text-center"
      >
        <svg viewBox="0 0 300 300" className="w-[340px] h-[340px] overflow-visible">
          {/* Background Track Arc (230 deg sweep centered at bottom gap) */}
          <circle
            cx="150"
            cy="150"
            r={gaugeRadius}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${maxArcLen} ${gaugeCirc}`}
            transform="rotate(155 150 150)"
          />
          {/* Luminous Active Arc */}
          <motion.circle
            cx="150"
            cy="150"
            r={gaugeRadius}
            fill="none"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${maxArcLen} ${gaugeCirc}`}
            animate={{
              strokeDashoffset: maxArcLen - filledArcLen,
              stroke: active.color
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            transform="rotate(155 150 150)"
            style={{ filter: `drop-shadow(0 0 12px ${active.color})` }}
          />
          {/* Physics Spring Needle rotating around (150, 150) */}
          <g transform="translate(150, 150)">
            <motion.g style={{ rotate: springAngle }}>
              <line x1="0" y1="16" x2="0" y2="-92" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <circle cx="0" cy="-92" r="4" fill={active.color} />
            </motion.g>
            <circle cx="0" cy="0" r="8" fill={active.color} stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
        </svg>

        {/* Live Telemetry Readout Overlay inside Gauge Center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pt-16">
          <span
            className="font-mono-num text-[10px] font-extrabold tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full border"
            style={{
              color: active.color,
              borderColor: `${active.color}66`,
              backgroundColor: `${active.color}18`
            }}
          >
            {active.tag}
          </span>
          <motion.div
            key={active.score}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-[52px] leading-none font-extrabold text-white mt-2"
          >
            {active.score}
          </motion.div>
          <div className="font-mono-num text-[11px] text-slate-300 mt-1">
            CREDIT SCORE / 1000 • PD: <span style={{ color: active.color }} className="font-bold">{active.pd}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// --- SLIDE 10: GIẢI PHÁP 3 — TSBĐ, TRÍCH LẬP & XỬ LÝ NỢ XẤU (CENTER DARK-GLASS CIRCULAR STAGE 960px) ---
function Slide10() {
  return (
    <div className="w-full h-full relative flex flex-col items-center justify-between py-12 px-24 text-white">
      {/* Giant Background Watermark */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-6 text-center font-heading text-[130px] font-black tracking-[0.14em] text-white/[0.045] leading-none">
        SOLUTIONS
      </div>

      {/* Top Centered Title */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.16 }}
        className="text-center relative z-10"
      >
        <SlidePill accent="gold">GIẢI PHÁP 03 • TÀI SẢN BẢO ĐẢM &amp; XỬ LÝ NỢ</SlidePill>
        <h2 className="font-heading text-[34px] font-extrabold tracking-tight mt-2.5">
          Quản trị TSBĐ, Trích lập &amp; <span className="font-editorial italic font-normal text-amber-300">Xử lý nợ xấu bền vững</span>
        </h2>
      </motion.div>

      {/* 3 Ultra-Clean Thin-Bordered Translucent Vertical Panels inside the 960px Dark-Glass Disc */}
      <div className="w-[820px] grid grid-cols-3 gap-5 relative z-10 my-auto">
        {slidesData.solution3Panels.map((panel, idx) => {
          const Icon = panel.icon;
          return (
            <motion.div
              key={panel.num}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 + idx * 0.11, ease: CONTENT_EASE }}
              whileHover={{ y: -8 }}
              style={{ border: '1px solid rgba(255,255,255,0.22)' }}
              className="rounded-2xl bg-white/[0.045] hover:bg-white/[0.09] backdrop-blur-md p-6 flex flex-col justify-between h-[405px] transition-colors shadow-[0_18px_45px_rgba(0,0,0,0.35)]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center border"
                    style={{
                      borderColor: `${panel.color}66`,
                      backgroundColor: `${panel.color}1F`,
                      color: panel.color
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono-num text-2xl font-black text-white/25">
                    {panel.num}
                  </span>
                </div>

                <h3 className="font-heading text-[18px] font-extrabold text-white leading-snug mb-3">
                  {panel.title}
                </h3>

                <div className="space-y-2.5 pt-3 border-t border-white/15">
                  {panel.bullets.map((b, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-200/90 leading-relaxed">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                        style={{ backgroundColor: panel.color }}
                      />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/12 flex items-center justify-between">
                <span className="font-mono-num text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                  CHỈ TIÊU
                </span>
                <span
                  className="font-mono-num text-sm font-extrabold"
                  style={{ color: panel.color }}
                >
                  {panel.metric}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="font-mono-num text-[10.5px] tracking-[0.2em] text-slate-300/80 uppercase relative z-10">
        BA TRỤ CỘT CỦNG CỐ CHẤT LƯỢNG TÀI SẢN &amp; HIỆU SUẤT THU HỒI
      </div>
    </div>
  );
}

// --- SLIDE 11: LỘ TRÌNH TRIỂN KHAI 2026–2028 (ORBITAL RIGHT-ARC MORPH) ---
function Slide11({ onInteractiveRotate }) {
  const [phaseId, setPhaseId] = useState('p1');
  const active =
    slidesData.roadmapPhases.find((p) => p.id === phaseId) || slidesData.roadmapPhases[0];

  const handleSelect = (p) => {
    setPhaseId(p.id);
    onInteractiveRotate(p.rotateOffset);
  };

  useEffect(() => {
    onInteractiveRotate(0);
    return () => onInteractiveRotate(0);
  }, [onInteractiveRotate]);

  return (
    <div className="w-full h-full relative flex flex-col justify-between px-16 py-11 text-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.14 }}
      >
        <SlidePill accent="blue">04 • LỘ TRÌNH &amp; MỤC TIÊU 2026 – 2028</SlidePill>
        <h2 className="font-heading text-[38px] leading-[1.12] font-extrabold tracking-tight mt-3">
          Lộ trình triển khai &amp; <span className="text-emerald-400">Kỳ vọng đầu ra</span>
        </h2>
      </motion.div>

      {/* Interactive 3-Phase Horizontal Timeline */}
      <div className="max-w-[780px] relative z-10 my-auto">
        {/* Phase Selector Tabs with layoutId */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {slidesData.roadmapPhases.map((p) => {
            const isSel = p.id === phaseId;
            return (
              <button
                key={p.id}
                onClick={() => handleSelect(p)}
                className={`relative text-left p-4 rounded-xl border transition-all cursor-pointer backdrop-blur-md ${
                  isSel
                    ? 'bg-white/[0.12] border-white/40'
                    : 'bg-white/[0.04] border-white/12 hover:bg-white/[0.08]'
                }`}
              >
                {isSel && (
                  <motion.div
                    layoutId="roadmapActiveTopBar"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute top-0 left-3 right-3 h-[3px] rounded-full"
                    style={{ backgroundColor: p.color }}
                  />
                )}
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono-num text-xl font-extrabold"
                    style={{ color: p.color }}
                  >
                    {p.year}
                  </span>
                  <span className="font-mono-num text-[10px] tracking-[0.14em] text-slate-300 uppercase">
                    {p.term}
                  </span>
                </div>
                <div className="font-heading text-sm font-bold text-white mt-1.5 leading-snug">
                  {p.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Narrative Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: CONTENT_EASE }}
            className="p-5 rounded-2xl bg-[#061022]/80 border border-white/18 backdrop-blur-md"
          >
            <div className="flex items-center gap-2 font-mono-num text-[11px] font-bold tracking-[0.18em] uppercase mb-1.5" style={{ color: active.color }}>
              <Target className="w-3.5 h-3.5" />
              <span>TRỌNG TÂM NĂM {active.year}</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed mb-3.5">{active.summary}</p>
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/12">
              {active.deliverables.map((d, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: active.color }}
                  />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom 3 Large Animated KPI Target Counters */}
      <div className="max-w-[780px] grid grid-cols-3 gap-6 pt-5 border-t border-white/18 relative z-10">
        {slidesData.targetKpis.map((kpi, idx) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 + idx * 0.1 }}
          >
            <div
              className="font-heading text-[44px] leading-none font-extrabold tracking-tight"
              style={{ color: kpi.color }}
            >
              <AnimatedNumber
                value={kpi.value}
                decimals={kpi.decimals}
                prefix={kpi.prefix}
                suffix={kpi.suffix}
              />
            </div>
            <div className="font-mono-num text-[11px] font-bold tracking-[0.14em] text-slate-300 uppercase mt-1.5">
              {kpi.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// --- SLIDE 12: KẾT LUẬN & HỎI ĐÁP (GRAND FINALE CONCENTRIC LENS BLOOM) ---
function Slide12({ onRestart }) {
  return (
    <div className="w-full h-full relative flex flex-col items-center justify-between py-12 px-16 text-center text-white">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.16 }}
      >
        <SlidePill accent="gold">KẾT LUẬN &amp; HỎI ĐÁP • 12 / 12</SlidePill>
      </motion.div>

      {/* Center Grand Closing Manifesto & 3 Frosted Pill Key Takeaways */}
      <div className="max-w-4xl mx-auto my-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.24, ease: CONTENT_EASE }}
          className="inline-flex items-center gap-2 font-mono-num text-[11px] tracking-[0.26em] text-amber-300 uppercase mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>THÔNG ĐIỆP CỐT LÕI</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.3, ease: CONTENT_EASE }}
          className="font-heading text-[44px] leading-[1.18] font-extrabold tracking-tight text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.75)] max-w-3xl"
        >
          “Tăng trưởng tín dụng bền vững bắt đầu từ{' '}
          <span className="font-editorial italic font-normal text-amber-300">
            quản trị rủi ro chủ động
          </span>
          ”
        </motion.h2>

        {/* 3 Elegant Frosted Pill Key Takeaways */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-8 max-w-4xl">
          {slidesData.closingTakeaways.map((text, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 + idx * 0.1 }}
              className="px-4 py-2.5 rounded-full bg-[#061022]/75 border border-white/22 backdrop-blur-md flex items-center gap-2.5 text-xs font-medium text-slate-100 shadow-lg"
            >
              <span className="w-5 h-5 rounded-full bg-[#F59E0B]/25 border border-[#F59E0B]/60 text-amber-300 font-mono-num text-[10px] font-bold flex items-center justify-center">
                0{idx + 1}
              </span>
              <span>{text}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Q&A Prompt & Morph-Back-to-Slide-1 Button */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.72 }}
        className="flex flex-col items-center gap-3"
      >
        <div className="text-sm font-semibold text-slate-200">
          Trân trọng cảm ơn Quý Hội đồng đã lắng nghe — Kính mời đặt câu hỏi (Q&amp;A)
        </div>

        <button
          onClick={onRestart}
          className="group inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-white/10 hover:bg-[#F59E0B] border border-white/30 hover:border-[#F59E0B] text-white hover:text-[#061022] text-xs font-bold tracking-[0.16em] uppercase backdrop-blur-md transition-all cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Quay lại Slide 1</span>
        </button>
      </motion.div>
    </div>
  );
}

// ============================================================================
// 5. MAIN APP — 16:9 SCALED MORPH STAGE, PRO PRESENTER DOCK & PRINT SUPPORT
// ============================================================================
export default function App() {
  const [[currentSlide, direction], setSlideState] = useState([1, 1]);
  const [replayCount, setReplayCount] = useState(0);
  const [replayPulse, setReplayPulse] = useState(false);

  const [interactiveRotate, setInteractiveRotate] = useState(0);
  const [dynamicGlow, setDynamicGlow] = useState(null);

  const [cinemaMode, setCinemaMode] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dockVisible, setDockVisible] = useState(true);

  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [scale, setScale] = useState(1);

  const viewportRef = useRef(null);
  const wheelLockRef = useRef(false);
  const idleTimerRef = useRef(null);

  const totalSlides = slidesData.slides.length;
  const activeMorph = slidesData.morphPresets[currentSlide] || slidesData.morphPresets[1];
  const activeMeta = slidesData.slides[currentSlide - 1];

  const goToSlide = useCallback(
    (target) => {
      const clamped = Math.max(1, Math.min(totalSlides, target));
      setSlideState(([prev]) => {
        if (clamped === prev) return [prev, 0];
        return [clamped, clamped > prev ? 1 : -1];
      });
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => goToSlide(currentSlide + 1), [currentSlide, goToSlide]);
  const prevSlide = useCallback(() => goToSlide(currentSlide - 1), [currentSlide, goToSlide]);

  // Replay Morph (R): pulses ring rotation/scale + replays content reveal cleanly
  const replayMorph = useCallback(() => {
    setReplayPulse(true);
    setReplayCount((c) => c + 1);
    setTimeout(() => setReplayPulse(false), 180);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Fixed 1280x720 (16:9) Responsive Scale via ResizeObserver
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const updateScale = (w, h) => {
      const padX = 20;
      const padY = (showNotes ? 164 : 28) + (cinemaMode ? 96 : 0);
      const availW = Math.max(320, w - padX);
      const availH = Math.max(180, h - padY);
      setScale(Math.min(availW / 1280, availH / 720));
    };

    updateScale(el.clientWidth, el.clientHeight);
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateScale(entry.contentRect.width, entry.contentRect.height);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [showNotes, cinemaMode]);

  // Pro Presenter Keyboard Shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const key = e.key.toLowerCase();
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        if (!showOverview) nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (!showOverview) prevSlide();
      } else if (key === 'r') {
        e.preventDefault();
        if (!showOverview) replayMorph();
      } else if (key === 'c') {
        e.preventDefault();
        setCinemaMode((v) => !v);
      } else if (key === 'g') {
        e.preventDefault();
        setShowOverview((v) => !v);
      } else if (key === 'n') {
        e.preventDefault();
        setShowNotes((v) => !v);
      } else if (key === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        setShowOverview(false);
        setShowNotes(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextSlide, prevSlide, replayMorph, showOverview, toggleFullscreen]);

  // Throttled Mouse Wheel Navigation
  useEffect(() => {
    const onWheel = (e) => {
      if (showOverview || wheelLockRef.current || Math.abs(e.deltaY) < 35) return;
      wheelLockRef.current = true;
      if (e.deltaY > 0) nextSlide();
      else prevSlide();
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 650);
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [nextSlide, prevSlide, showOverview]);

  // Auto-hide Floating Glass Dock on idle
  useEffect(() => {
    const onMove = () => {
      setDockVisible(true);
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => setDockVisible(false), 3200);
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      clearTimeout(idleTimerRef.current);
    };
  }, []);

  // Presenter Timer
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => setTimerSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const renderSlideContent = (num) => {
    switch (num) {
      case 1:
        return <Slide01 onNext={nextSlide} />;
      case 2:
        return <Slide02 onJump={goToSlide} />;
      case 3:
        return <Slide03 />;
      case 4:
        return <Slide04 direction={direction} />;
      case 5:
        return <Slide05 />;
      case 6:
        return <Slide06 onInteractiveRotate={setInteractiveRotate} />;
      case 7:
        return <Slide07 onInteractiveRotate={setInteractiveRotate} />;
      case 8:
        return <Slide08 onInteractiveRotate={setInteractiveRotate} />;
      case 9:
        return (
          <Slide09
            direction={direction}
            onInteractiveRotate={setInteractiveRotate}
            onDynamicGlow={setDynamicGlow}
          />
        );
      case 10:
        return <Slide10 />;
      case 11:
        return <Slide11 onInteractiveRotate={setInteractiveRotate} />;
      case 12:
        return <Slide12 onRestart={() => goToSlide(1)} />;
      default:
        return <Slide01 onNext={nextSlide} />;
    }
  };

  return (
    <div
      ref={viewportRef}
      className={`min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden select-none transition-colors duration-500 ${
        cinemaMode ? 'bg-[#02050B]' : 'bg-[#081224]'
      }`}
      style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
    >
      {/* Dynamic Google Fonts + Print CSS (zero changes needed in index.html) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,600;1,500;1,600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');
        .font-heading { font-family: 'Plus Jakarta Sans', 'Be Vietnam Pro', sans-serif; }
        .font-editorial { font-family: 'Playfair Display', Georgia, serif; }
        .font-mono-num { font-family: 'JetBrains Mono', monospace; font-variant-numeric: tabular-nums; }
        @media print {
          @page { size: 1280px 720px landscape; margin: 0; }
          body { margin: 0; padding: 0; background: #061022 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          .print-slide-page {
            width: 1280px; height: 720px; page-break-after: always;
            position: relative; overflow: hidden; background: #061022;
          }
        }
      `}</style>

      {/* Cinema Letterbox 2.39:1 Bars (C) */}
      <motion.div
        animate={{ height: cinemaMode ? 48 : 0 }}
        transition={{ duration: 0.45, ease: CONTENT_EASE }}
        className="no-print fixed top-0 left-0 right-0 bg-black z-40 pointer-events-none"
      />
      <motion.div
        animate={{ height: cinemaMode ? 48 : 0 }}
        transition={{ duration: 0.45, ease: CONTENT_EASE }}
        className="no-print fixed bottom-0 left-0 right-0 bg-black z-40 pointer-events-none"
      />

      {/* Ultra-Thin VIB Blue-to-Gold Top Progress Bar */}
      <div className="no-print fixed top-0 left-0 right-0 h-[3px] bg-white/10 z-50">
        <motion.div
          animate={{ width: `${(currentSlide / totalSlides) * 100}%` }}
          transition={{ type: 'spring', stiffness: 200, damping: 28 }}
          className="h-full bg-gradient-to-r from-[#0052A5] via-[#38BDF8] to-[#F59E0B]"
        />
      </div>

      {/* FIXED 16:9 (1280x720) SCALED PRESENTATION STAGE */}
      <div
        className="no-print relative flex items-center justify-center transition-all duration-300"
        style={{
          width: `${1280 * scale}px`,
          height: `${720 * scale}px`,
          marginBottom: showNotes ? '128px' : '0px'
        }}
      >
        <div
          className="origin-top-left relative overflow-hidden shadow-[0_35px_120px_rgba(0,0,0,0.75)] ring-1 ring-white/15 bg-[#061022]"
          style={{
            width: '1280px',
            height: '720px',
            transform: `scale(${scale})`,
            position: 'absolute',
            top: 0,
            left: 0
          }}
        >
          {/* ALWAYS-MOUNTED PERSISTENT MORPH STAGE (Background + 3 Concentric Rings + Lens Portal + Crosshair + Spotlight) */}
          <PersistentMorphStage
            currentSlide={currentSlide}
            morph={activeMorph}
            interactiveRotate={interactiveRotate}
            dynamicGlow={dynamicGlow}
            replayPulse={replayPulse}
          />

          {/* Top-Right Subtle Slide Index Watermark */}
          <div className="pointer-events-none absolute top-5 right-7 z-30 font-mono-num text-[11px] font-bold tracking-[0.2em] text-white/55">
            {String(currentSlide).padStart(2, '0')} / {totalSlides}
          </div>

          {/* Active Slide Foreground Content (Smooth Crossfade / Vertical Reel synced with Morph Stage) */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`content-${currentSlide}-${replayCount}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.24 } }}
              transition={{ duration: 0.45, ease: CONTENT_EASE }}
              className="absolute inset-0 z-20"
            >
              {renderSlideContent(currentSlide)}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* FLOATING AUTO-HIDING GLASS NAVIGATION DOCK */}
      <div
        className={`no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          dockVisible || showNotes
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3 hover:opacity-100 hover:translate-y-0'
        }`}
      >
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#061022]/85 backdrop-blur-xl border border-white/18 shadow-[0_18px_45px_rgba(0,0,0,0.55)] text-white">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 1}
            title="Slide trước (←)"
            className="p-2 rounded-full hover:bg-white/10 disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="px-2 font-mono-num text-xs font-bold">
            <span className="text-[#F59E0B]">{String(currentSlide).padStart(2, '0')}</span>
            <span className="text-slate-500 mx-1">/</span>
            <span className="text-slate-200">{totalSlides}</span>
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === totalSlides}
            title="Slide tiếp theo (→ / Space)"
            className="p-2 rounded-full hover:bg-white/10 disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="w-px h-4 bg-white/15 mx-1" />

          <button
            onClick={replayMorph}
            title={`Phát lại Morph: ${activeMorph.name} (R)`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0052A5]/45 hover:bg-[#0052A5]/75 border border-sky-400/30 font-mono-num text-[11px] font-bold text-sky-100 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3 h-3 text-[#F59E0B]" />
            <span className="hidden sm:inline">{activeMorph.name}</span>
          </button>

          <button
            onClick={() => setCinemaMode((v) => !v)}
            title="Chế độ Cinema Letterbox 2.39:1 (C)"
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              cinemaMode ? 'bg-[#F59E0B]/25 text-[#F59E0B]' : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Film className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowOverview(true)}
            title="Toàn cảnh 12 slide (G)"
            className="p-2 rounded-full text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowNotes((v) => !v)}
            title="Speaker Notes & Đồng hồ (N)"
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              showNotes ? 'bg-[#0052A5]/50 text-sky-200' : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <FileText className="w-4 h-4" />
          </button>

          <button
            onClick={toggleFullscreen}
            title="Toàn màn hình (F)"
            className="p-2 rounded-full text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => window.print()}
            title="Xuất PDF chuẩn 16:9"
            className="p-2 rounded-full text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* SPEAKER NOTES DRAWER + PRESENTER TIMER (N) */}
      <AnimatePresence>
        {showNotes && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="no-print fixed bottom-0 left-0 right-0 z-40 bg-[#061022]/96 backdrop-blur-xl border-t border-white/15 px-8 py-4 text-white shadow-2xl"
          >
            <div className="max-w-5xl mx-auto flex items-start justify-between gap-6">
              <div className="flex-1">
                <div className="font-mono-num text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#F59E0B] mb-1">
                  SPEAKER NOTES • SLIDE {String(currentSlide).padStart(2, '0')} ({activeMeta.shortTitle}) • MORPH: {activeMorph.name}
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{activeMeta.speakerNotes}</p>
              </div>

              <div className="flex items-center gap-2 bg-white/[0.06] border border-white/15 rounded-xl px-3.5 py-2 shrink-0">
                <Clock className="w-4 h-4 text-[#F59E0B]" />
                <span className="font-mono-num font-bold text-sm w-12">
                  {formatTime(timerSeconds)}
                </span>
                <button
                  onClick={() => setTimerRunning((r) => !r)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-[#0052A5] cursor-pointer transition-colors"
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerSeconds(0);
                  }}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-rose-600 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setShowNotes(false)}
                  className="p-1.5 text-slate-400 hover:text-white cursor-pointer ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SLIDE OVERVIEW GRID MODAL (G) */}
      <AnimatePresence>
        {showOverview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="no-print fixed inset-0 z-50 bg-[#040914]/82 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="bg-[#081428] border border-white/15 rounded-2xl shadow-2xl max-w-5xl w-full p-7 max-h-[90vh] overflow-y-auto text-white"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/12">
                <div>
                  <h3 className="font-heading text-xl font-extrabold">
                    Toàn cảnh 12 Slide &amp; Kịch bản Morph Ống kính
                  </h3>
                  <p className="font-mono-num text-[11px] text-slate-400 mt-0.5">
                    ← / → / SPACE: CHUYỂN TRANG • R: REPLAY MORPH • C: CINEMA 2.39:1 • N: GHI CHÚ • F: FULLSCREEN
                  </p>
                </div>
                <button
                  onClick={() => setShowOverview(false)}
                  className="p-2 rounded-full hover:bg-white/10 text-slate-300 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                {slidesData.slides.map((s) => {
                  const isAct = s.id === currentSlide;
                  const preset = slidesData.morphPresets[s.id];
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        goToSlide(s.id);
                        setShowOverview(false);
                      }}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between h-28 ${
                        isAct
                          ? 'bg-[#0052A5] border-[#38BDF8] shadow-[0_10px_28px_rgba(0,82,165,0.45)]'
                          : 'bg-white/[0.04] border-white/12 hover:border-[#F59E0B]/70 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-num font-extrabold text-sm text-[#F59E0B]">
                          {String(s.id).padStart(2, '0')}
                        </span>
                        <span className="font-mono-num text-[9.5px] uppercase tracking-wider text-slate-300">
                          {s.section}
                        </span>
                      </div>
                      <div>
                        <div className="font-heading font-bold text-sm leading-snug text-white">
                          {s.shortTitle}
                        </div>
                        <div className="font-mono-num text-[10px] mt-1 text-sky-200/85 truncate">
                          {preset.name}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PRINT-ONLY 12 SLIDES (Export PDF chuẩn 16:9) */}
      <div className="hidden print-only">
        {slidesData.slides.map((s) => {
          const preset = slidesData.morphPresets[s.id];
          return (
            <div key={s.id} className="print-slide-page">
              <PersistentMorphStage
                currentSlide={s.id}
                morph={preset}
                interactiveRotate={0}
                dynamicGlow={null}
                replayPulse={false}
              />
              <div className="absolute inset-0 z-20">{renderSlideContent(s.id)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}