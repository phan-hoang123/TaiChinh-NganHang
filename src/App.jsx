import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  LayoutGrid,
  Printer,
  RefreshCw,
  X,
  User,
  Hash,
  Users,
  GraduationCap,
  Coins,
  Building2,
  Smartphone,
  TriangleAlert,
  Target,
  FlaskConical,
  MapPin,
  CalendarDays,
  Crosshair,
  Database,
  CircleCheck,
  CircleAlert,
  Globe,
  Landmark,
  ArrowRight,
  BookOpen,
  Activity,
  Percent,
  Briefcase,
  Layers,
  House,
  SlidersHorizontal,
  ShieldAlert,
  Compass,
  Zap,
  Sparkles
} from 'lucide-react';
import emblemImg from './assets/haui-emblem.png';

// ============================================================================
// 1. MÀU SẮC & HẰNG SỐ GIAO DIỆN (theo template HaUI – xanh sáng + vàng)
// ============================================================================
const GOLD = '#FFC93C';
const GOLD_DEEP = '#F5B000';
const NAVY_TEXT = '#0E2A63';
const CH_BLUE = '#0A72BA';
const CH_ORANGE = '#F39C1F';
const CH_NAVY = '#0B3A63';

const MORPH = { duration: 1.35, ease: [0.22, 1, 0.36, 1] };
const EASE = [0.22, 1, 0.36, 1];
const FLIP_SPRING = { type: 'spring', stiffness: 70, damping: 16, mass: 1.05 };

const BACKDROP =
  'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1800&q=80';

// Hiệu ứng chuyển slide chồng lớp êm và chậm rãi hơn
const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 64 : -64,
    opacity: 0,
    scale: 0.985
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { duration: 0.85, ease: EASE },
      scale: { duration: 0.85, ease: EASE },
      opacity: { duration: 0.65, ease: 'easeOut' }
    }
  },
  exit: (dir) => ({
    x: dir > 0 ? -48 : 48,
    opacity: 0,
    scale: 0.99,
    transition: {
      x: { duration: 0.55, ease: [0.4, 0, 0.6, 1] },
      scale: { duration: 0.55, ease: [0.4, 0, 0.6, 1] },
      opacity: { duration: 0.42, ease: 'easeIn' }
    }
  })
};

const fadeUp = (delay = 0, y = 18) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.95, delay, ease: EASE }
});

const fadeX = (delay = 0, x = -24) => ({
  initial: { opacity: 0, x },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.95, delay, ease: EASE }
});

// Định dạng số kiểu Việt Nam
const vnNum = (v) => Number(v).toLocaleString('vi-VN');
const vnPct = (v) => `${String(v).replace('.', ',')}%`;
const vnPct2 = (v) => `${Number(v).toFixed(2).replace('.', ',')}%`;

// Cho phép **in đậm** trong chuỗi nội dung
function Rich({ text, strongClass = 'text-[#FFC93C] font-bold' }) {
  const parts = text.split('**');
  return parts.map((p, i) =>
    i % 2 === 1 ? (
      <strong key={i} className={strongClass}>
        {p}
      </strong>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}

// ============================================================================
// 2. DỮ LIỆU NỘI DUNG (14 slide)
// ============================================================================
const slides = [
  { id: 1, short: 'Trang bìa' },
  { id: 2, short: 'Đề tài & thông tin sinh viên' },
  { id: 3, short: 'Lý do chọn đề tài' },
  { id: 4, short: 'Mục tiêu – Phương pháp – Phạm vi – Đối tượng' },
  { id: 5, short: 'Kết cấu đề tài' },
  { id: 6, short: 'Kết quả hoạt động kinh doanh' },
  { id: 7, short: 'Thứ nhất: Danh mục tín dụng' },
  { id: 8, short: 'Thứ hai: Nợ nhóm 5' },
  { id: 9, short: 'Thứ ba: Tỷ lệ nợ quá hạn & nợ xấu' },
  { id: 10, short: 'Thứ tư: Trích lập dự phòng' },
  { id: 11, short: 'Đánh giá chung thực trạng' },
  { id: 12, short: 'Nguyên nhân' },
  { id: 13, short: 'Hạn chế – Giải pháp – Kết quả kỳ vọng' },
  { id: 14, short: 'Cảm ơn' }
];

// Các slide có hiệu ứng lật biểu đồ 3D (2 mặt)
const FLIP_SLIDES = new Set([6, 9]);

const topic = {
  title: 'Giải pháp hạn chế rủi ro tín dụng tại Ngân hàng TMCP Quốc Tế Việt Nam',
  info: [
    { icon: User, label: 'Sinh viên thực hiện', value: 'Nguyễn Hoài Anh' },
    { icon: Hash, label: 'Mã sinh viên', value: '2023607040' },
    { icon: Users, label: 'Lớp', value: '2023DHTCNH02' },
    { icon: GraduationCap, label: 'Giảng viên hướng dẫn', value: 'TS. Bùi Thị Thu Loan' }
  ]
};

const reasons = [
  {
    icon: Coins,
    text: 'Tín dụng là nguồn tạo ra thu nhập chủ yếu, đồng thời cũng tiềm ẩn nhiều rủi ro ảnh hưởng trực tiếp đến lợi nhuận và sự an toàn của ngân hàng.'
  },
  {
    icon: Building2,
    text: 'Trong giai đoạn 2023–2025, những biến động của nền kinh tế, khó khăn của thị trường bất động sản và sự suy giảm khả năng trả nợ của một bộ phận khách hàng đã tạo áp lực lên chất lượng tín dụng.'
  },
  {
    icon: Smartphone,
    text: 'Sự phát triển nhanh chóng của hạ tầng công nghệ thông tin, mạng Internet và sự phổ biến rộng rãi của các thiết bị di động thông minh, hoạt động ngân hàng đang từng bước chuyển dịch từ mô hình truyền thống sang mô hình ngân hàng số.'
  },
  {
    icon: TriangleAlert,
    text: 'Tại VIB mảng bán lẻ được đẩy mạnh nhưng vẫn tồn tại một số hạn chế trong công tác kiểm soát rủi ro tín dụng (quy mô nợ xấu vẫn ở mức hơn **11.300 tỷ đồng**, trong đó nợ có khả năng mất vốn chiếm tới **56,12%**)'
  }
];

const research = {
  objectives: [
    'Phân tích, đánh giá thực trạng rủi ro tín dụng tại Ngân hàng Thương mại Cổ phần Quốc tế Việt Nam giai đoạn 2023-2025.',
    'Xác định những kết quả đạt được, hạn chế và nguyên nhân trong công tác quản lý rủi ro tín dụng.',
    'Đề xuất các giải pháp và kiến nghị nhằm hạn chế rủi ro tín dụng trong thời gian sắp tới.'
  ],
  data: 'Thu thập từ báo cáo tài chính, báo cáo thường niên, báo cáo quản trị rủi ro và bản tin công khai của VIB giai đoạn 2023-2025.',
  methodsIntro: 'Đề tài sử dụng các phương pháp định tính, cụ thể:',
  methods: ['Phương pháp phân tích và tổng hợp', 'Phương pháp so sánh', 'Phương pháp thống kê mô tả'],
  scope: [
    { icon: Globe, label: 'Về không gian', value: 'Tại hệ thống VIB' },
    { icon: CalendarDays, label: 'Về thời gian', value: 'Giai đoạn 2023-2025' }
  ],
  subject: 'Rủi ro tín dụng tại VIB.'
};

const chapters = [
  { num: 'Chương 1', roman: 'I', text: 'Cơ sở lý luận về hạn chế rủi ro tín dụng tại Ngân hàng Thương mại' },
  { num: 'Chương 2', roman: 'II', text: 'Thực trạng rủi ro tín dụng tại Ngân hàng Thương mại Cổ phần Quốc Tế Việt Nam' },
  { num: 'Chương 3', roman: 'III', text: 'Giải pháp hạn chế rủi ro tín dụng tại Ngân hàng Thương mại Cổ phần Quốc Tế Việt Nam' }
];

// Kết quả hoạt động kinh doanh của VIB giai đoạn 2023–2025
const businessBarData = [
  { year: '2023', nii: 17360553, opex: 6610743, pat: 8563053 },
  { year: '2024', nii: 16750412, opex: 7211292, pat: 7204470 },
  { year: '2025', nii: 16092160, opex: 7435006, pat: 7285430 }
];

const businessRatioData = [
  { year: '2023', roe: 24.26, nim: 4.75, roa: 2.27 },
  { year: '2024', roe: 18.06, nim: 3.79, roa: 1.6 },
  { year: '2025', roe: 16.41, nim: 3.14, roa: 1.39 }
];

// Thứ nhất – cơ cấu tín dụng (%)
const portfolioData = [
  { year: '2023', a: 84.4, b: 61.44 },
  { year: '2024', a: 78.57, b: 56.16 },
  { year: '2025', a: 69.81, b: 58.41 }
];

// Thứ hai – bảng chất lượng nợ xấu Nhóm 3, 4, 5 (Đơn vị: Triệu đồng)
const debtGroupData = [
  { year: '2023', n3: 2479317, n4: 3697136, n5: 2198138 },
  { year: '2024', n3: 2305497, n4: 2670580, n5: 6397437 },
  { year: '2025', n3: 2149202, n4: 2824185, n5: 6361298 }
];

// Thứ ba – tỷ lệ (%) và so sánh tỷ lệ nợ xấu với một số NHTM (%)
const ratioData = [
  { year: '2023', qh: 8.71, xau: 3.14 },
  { year: '2024', qh: 6.82, xau: 3.51 },
  { year: '2025', qh: 5.36, xau: 2.97 }
];

const bankCompareData = [
  { year: '2023', vib: 3.14, acb: 1.21, tcb: 1.2, vpb: 5.08 },
  { year: '2024', vib: 3.51, acb: 1.49, tcb: 1.17, vpb: 4.22 },
  { year: '2025', vib: 2.97, acb: 0.97, tcb: 1.13, vpb: 3.46 }
];

// Thứ tư – bảng dự phòng
const provisionRows = [
  { label: 'Dự phòng chung', v: ['1.981.106', '2.382.092', '2.817.081'] },
  { label: 'Dự phòng cụ thể', v: ['2.289.424', '3.311.542', '2.041.740'] },
  { label: 'Tổng quỹ dự phòng', v: ['4.270.530', '5.693.634', '4.858.821'], strong: true },
  { label: 'Nợ xấu', v: ['8.374.591', '11.373.514', '11.334.685'] },
  { label: 'Dư nợ cho vay khách hàng', v: ['266.345.545', '324.009.713', '381.972.016'] },
  { label: 'Tỷ lệ dự phòng/Tổng dư nợ', v: ['1,60%', '1,76%', '1,27%'], ratio: true },
  { label: 'Tỷ lệ bao phủ nợ xấu', v: ['50,99%', '50,06%', '42,87%'], ratio: true }
];

const assessment = {
  achieved: [
    'Tỷ lệ nợ quá hạn có xu hướng giảm',
    'Tỷ lệ nợ xấu được cải thiện trong năm 2025',
    'VIB đã chú trọng hoàn thiện hệ thống quản trị rủi ro, ứng dụng công nghệ số trong hoạt động tín dụng và triển khai chuẩn mực quản trị rủi ro quốc tế'
  ],
  limits: [
    'Giá trị nợ xấu tuyệt đối vẫn ở mức cao đặc biệt là nợ nhóm 5',
    'Khả năng bao phủ nợ xấu còn hạn chế',
    'Danh mục tín dụng còn tiềm ẩn rủi ro tập trung (Năm 2025, cho vay mua nhà chiếm 52% tổng dư nợ bán lẻ của VIB).'
  ]
};

const causes = {
  objective: [
    {
      icon: Activity,
      text: 'Ảnh hưởng kéo dài của đại dịch Covid-19 đến thu nhập và khả năng trả nợ của khách hàng.'
    },
    {
      icon: RefreshCw,
      text: 'Một số khoản vay hết thời hạn cơ cấu nhưng khách hàng chưa phục hồi năng lực tài chính.'
    },
    {
      icon: Percent,
      text: 'Biến động lãi suất làm gia tăng áp lực trả nợ.'
    },
    {
      icon: Building2,
      text: 'Thị trường bất động sản biến động, ảnh hưởng đến giá trị và khả năng thanh khoản của tài sản bảo đảm.'
    },
    {
      icon: Briefcase,
      text: 'Môi trường kinh doanh còn nhiều khó khăn, ảnh hưởng đến dòng tiền của khách hàng.'
    }
  ],
  subjective: [
    {
      icon: Layers,
      text: 'Danh mục tín dụng còn tập trung cao vào một số sản phẩm bán lẻ.'
    },
    {
      icon: House,
      text: 'Cho vay mua nhà chiếm 52% tổng dư nợ bán lẻ năm 2025.'
    },
    {
      icon: SlidersHorizontal,
      text: 'Cơ cấu tín dụng chưa được đa dạng hóa, làm gia tăng mức độ nhạy cảm trước biến động lãi suất và thị trường bất động sản.'
    },
    {
      icon: ShieldAlert,
      text: 'Công tác kiểm soát rủi ro tập trung cần tiếp tục được hoàn thiện.'
    }
  ]
};

const linkage = [
  [
    'Nguy cơ suy giảm khả năng trả nợ',
    'Nâng cao chất lượng thẩm định và đánh giá khả năng trả nợ của khách hàng',
    'Hạn chế phát sinh nợ xấu mới và kiểm soát rủi ro ngay từ khâu cấp tín dụng'
  ],
  [
    'Mức độ tập trung tín dụng cao',
    'Đa dạng hóa danh mục và kiểm soát rủi ro tập trung',
    'Phân tán rủi ro tín dụng'
  ],
  [
    'Nguy cơ chuyển dịch sang nhóm nợ xấu',
    'Tăng cường giám sát sau giải ngân và hoàn thiện hệ thống cảnh báo sớm',
    'Phát hiện và ngăn ngừa rủi ro kịp thời'
  ],
  [
    'Quy mô nợ xấu và nợ nhóm 5 còn cao',
    'Đẩy mạnh xử lý nợ xấu và thu hồi nợ',
    'Giảm nợ xấu tồn đọng và tổn thất tín dụng'
  ],
  [
    'Khả năng bao phủ nợ xấu còn hạn chế',
    'Nâng cao chất lượng trích lập dự phòng và khả năng bao phủ nợ xấu',
    'Tăng khả năng hấp thụ tổn thất'
  ]
];

// ============================================================================
// 3. KỊCH BẢN MORPH CỦA VÒNG BIỂU TƯỢNG HaUI (dịch chuyển linh hoạt qua slide 6–10)
// ============================================================================
const corner = (rot, extra = {}) => ({
  x: 600,
  y: -300,
  scale: 0.6,
  rotate: rot,
  opacity: 0.55,
  disc: 0.08,
  ...extra
});

const ringPresets = {
  1: { x: 590, y: -20, scale: 1.0, rotate: 0, opacity: 1, disc: 0.16 },
  2: { x: 560, y: 10, scale: 1.08, rotate: 45, opacity: 1, disc: 0.16 },
  3: corner(120),
  4: corner(180, { x: 640, y: -330, scale: 0.55 }),
  5: { x: -400, y: 40, scale: 0.86, rotate: 250, opacity: 1, disc: 0.62 },
  6: corner(300, { x: -560, y: 290, scale: 0.58 }),
  7: corner(345, { x: 600, y: -300, scale: 0.6 }),
  8: corner(390, { x: 610, y: 280, scale: 0.56 }),
  9: corner(435, { x: -580, y: -290, scale: 0.58 }),
  10: corner(480, { x: 600, y: -300, scale: 0.56 }),
  11: corner(525),
  12: corner(570),
  13: corner(615, { x: 640, y: -330, scale: 0.55 }),
  14: { x: 590, y: -20, scale: 1.0, rotate: 720, opacity: 1, disc: 0.16 }
};

// ---------- Hình học cho vòng HaUI ----------
const polar = (cx, cy, r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};
function sectorPath(cx, cy, R, r, a0, a1) {
  const [x0, y0] = polar(cx, cy, R, a0);
  const [x1, y1] = polar(cx, cy, R, a1);
  const [x2, y2] = polar(cx, cy, r, a1);
  const [x3, y3] = polar(cx, cy, r, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${x0} ${y0} A${R} ${R} 0 ${large} 1 ${x1} ${y1} L${x2} ${y2} A${r} ${r} 0 ${large} 0 ${x3} ${y3} Z`;
}
function starPath(cx, cy, R, r) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const [x, y] = polar(cx, cy, i % 2 === 0 ? R : r, i * 36);
    d += `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return `${d}Z`;
}

const RING_C = 350;
const RING_R = 310;
const RING_r = 205;
const SEGMENTS = [
  [2, 58],
  [62, 128],
  [132, 178],
  [182, 238],
  [242, 298],
  [302, 358]
];
const [STAR_X, STAR_Y] = polar(RING_C, RING_C, 257, 322);
const [ATOM_X, ATOM_Y] = polar(RING_C, RING_C, 257, 262);

function HauiRing({ preset }) {
  return (
    <motion.div
      initial={false}
      animate={{ x: preset.x, y: preset.y, scale: preset.scale, opacity: preset.opacity }}
      transition={MORPH}
      className="absolute"
      style={{ left: 640, top: 360, width: 0, height: 0, willChange: 'transform, opacity' }}
    >
      <motion.div
        initial={false}
        animate={{ backgroundColor: `rgba(8, 30, 84, ${preset.disc})` }}
        transition={MORPH}
        className="absolute rounded-full"
        style={{
          width: 396,
          height: 396,
          marginLeft: -198,
          marginTop: -198,
          boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.14), 0 0 80px rgba(4,20,70,0.25)'
        }}
      />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 95, repeat: Infinity, ease: 'linear' }}
        className="absolute"
        style={{ width: 760, height: 760, marginLeft: -380, marginTop: -380, willChange: 'transform' }}
      >
        <svg viewBox="0 0 760 760" width="760" height="760">
          <circle cx="380" cy="380" r="372" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" strokeDasharray="3 12" />
          <circle cx="380" cy="380" r="372" fill="none" stroke={GOLD} strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" strokeDasharray="120 2217" />
          <circle cx="380" cy="380" r="372" fill="none" stroke={GOLD} strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" strokeDasharray="40 2297" strokeDashoffset="-1100" />
        </svg>
      </motion.div>

      <motion.div
        initial={false}
        animate={{ rotate: preset.rotate }}
        transition={MORPH}
        className="absolute"
        style={{ width: 700, height: 700, marginLeft: -350, marginTop: -350, willChange: 'transform' }}
      >
        <svg viewBox="0 0 700 700" width="700" height="700">
          <defs>
            <linearGradient id="segGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.07" />
            </linearGradient>
          </defs>
          {SEGMENTS.map(([a0, a1], i) => (
            <path
              key={i}
              d={sectorPath(RING_C, RING_C, RING_R, RING_r, a0, a1)}
              fill="url(#segGrad)"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1"
            />
          ))}
          <path d={starPath(STAR_X, STAR_Y, 36, 15)} fill="rgba(10,36,98,0.55)" />
          <g transform={`translate(${ATOM_X} ${ATOM_Y})`} fill="none" stroke="rgba(10,36,98,0.55)" strokeWidth="5">
            <ellipse rx="40" ry="15" />
            <ellipse rx="40" ry="15" transform="rotate(60)" />
            <ellipse rx="40" ry="15" transform="rotate(120)" />
            <circle r="6" fill="rgba(10,36,98,0.55)" stroke="none" />
          </g>
          <circle cx={RING_C} cy={RING_C} r={RING_R + 6} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

// ============================================================================
// 4. SÂN KHẤU NỀN (luôn mounted – tối ưu GPU)
// ============================================================================
function BrandStage({ slide, animateBg = true }) {
  const preset = ringPresets[slide] || ringPresets[1];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #2A5CC0 0%, #1E4DAA 45%, #173F92 100%)' }}
      />
      <motion.img
        src={BACKDROP}
        alt=""
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        animate={animateBg ? { scale: [1.04, 1.1, 1.04], x: [0, -18, 0] } : undefined}
        transition={{ duration: 36, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          opacity: 0.2,
          mixBlendMode: 'luminosity',
          filter: 'grayscale(1) contrast(1.1)',
          willChange: 'transform'
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(1100px 640px at 15% 0%, rgba(80,140,255,0.28) 0%, rgba(30,77,170,0) 60%), linear-gradient(180deg, rgba(23,63,146,0) 55%, rgba(14,44,110,0.55) 100%)'
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '26px 26px'
        }}
      />
      <HauiRing preset={preset} />
    </div>
  );
}

// ============================================================================
// 5. THÀNH PHẦN HÌNH HỌC, BIỂU ĐỒ SVG HIỆN SỐ VĨNH VIỄN & PHÁO GIẤY
// ============================================================================
function HauiLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <img src={emblemImg} alt="HaUI" className="w-[40px] h-[40px] rounded-[3px] shadow-md" />
      <span className="font-head text-[36px] leading-none font-black tracking-[-0.04em] text-white">HaUI</span>
      <span className="w-[2px] h-[30px] bg-[#E53935] rounded-full" />
      <span className="font-head text-[10.5px] leading-[1.15] font-bold text-white/95 tracking-wide">
        SCHOOL OF
        <br />
        ECONOMICS
      </span>
    </div>
  );
}

function InstitutionHeader() {
  return (
    <motion.div
      {...fadeUp(0.14, -14)}
      className="absolute top-[32px] left-0 right-0 text-center font-head text-white text-[28px] font-medium leading-[1.4] tracking-wide"
    >
      <div>BỘ CÔNG THƯƠNG</div>
      <div>ĐẠI HỌC CÔNG NGHIỆP HÀ NỘI</div>
    </motion.div>
  );
}

function SlideTitle({ children }) {
  const isLong = typeof children === 'string' && children.length > 52;
  return (
    <div className="absolute left-10 top-[82px] right-[125px] flex items-stretch gap-4">
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
        className="w-[6px] rounded-full origin-top shrink-0"
        style={{ background: `linear-gradient(${GOLD}, ${GOLD_DEEP})` }}
      />
      <motion.h2
        {...fadeX(0.18)}
        className={`font-head ${
          isLong ? 'text-[29px]' : 'text-[34px]'
        } leading-[1.2] font-bold text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.28)]`}
      >
        {children}
      </motion.h2>
    </div>
  );
}

function Content({ children, className = '' }) {
  return (
    <div
      className={className}
      style={{ position: 'absolute', left: 36, right: 36, top: 144, bottom: 44 }}
    >
      {children}
    </div>
  );
}

function HexCrest({ size = 46, fill = GOLD, stroke = 'rgba(255,255,255,0.5)', children, className = '' }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.38)]">
        <polygon
          points="50,4 93,27 93,73 50,96 7,73 7,27"
          fill={fill}
          stroke={stroke}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
      <div className="relative z-10 flex items-center justify-center">{children}</div>
    </div>
  );
}

function PolyPanel({
  clip = 'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 14px 100%, 0 calc(100% - 14px))',
  accent = GOLD,
  fill = 'linear-gradient(135deg, rgba(6, 20, 58, 0.9) 0%, rgba(15, 44, 110, 0.78) 100%)',
  glowPos = '0% 0%',
  className = '',
  innerClass = '',
  style,
  children,
  ...motionProps
}) {
  return (
    <motion.div
      {...motionProps}
      className={`relative p-[1.5px] min-w-0 ${className}`}
      style={{
        clipPath: clip,
        background: `linear-gradient(135deg, ${accent}CC 0%, rgba(255,255,255,0.24) 50%, ${accent}55 100%)`,
        ...style
      }}
    >
      <div
        className={`w-full h-full relative overflow-hidden ${innerClass}`}
        style={{ clipPath: clip, background: fill }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(280px circle at ${glowPos}, ${accent}26 0%, transparent 72%)`
          }}
        />
        {children}
      </div>
    </motion.div>
  );
}

function FindingAside({ num, label, text, compact = false, footer = null }) {
  return (
    <div className="w-[310px] shrink-0 flex flex-col justify-center gap-3">
      <PolyPanel
        {...fadeUp(0.2, 20)}
        clip="polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 20px 100%, 0 calc(100% - 20px))"
        accent={GOLD}
        innerClass={`px-6 ${footer ? 'py-4' : 'py-7'} flex flex-col justify-center`}
      >
        <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#FFC93C]/70" />
        <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#FFC93C]/70" />

        <div
          className={`font-head ${
            String(num).length >= 3 ? 'text-[72px]' : footer ? 'text-[68px]' : 'text-[96px]'
          } leading-none font-black select-none`}
          style={{
            WebkitTextStroke: `2.5px ${GOLD}`,
            paintOrder: 'stroke fill',
            color: '#091E52'
          }}
        >
          {num}
        </div>
        <div
          className="mt-2 inline-flex self-start items-center gap-2 pl-4 pr-5 py-1 text-[14.5px] font-extrabold tracking-[0.16em] uppercase"
          style={{
            background: GOLD,
            color: NAVY_TEXT,
            clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)'
          }}
        >
          {label}
        </div>
        <p
          className={`font-head mt-3 ${
            compact || footer ? 'text-[22px] leading-[1.34]' : 'text-[26px] leading-[1.32]'
          } font-bold text-white`}
        >
          {text}
        </p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.95, delay: 0.48, ease: EASE }}
          className="mt-3.5 h-[3px] w-28 origin-left rounded-full"
          style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }}
        />
      </PolyPanel>
      {footer}
    </div>
  );
}

function WhiteCard({ children, className = '', delay = 0.24 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.95, delay, ease: EASE }}
      className={`relative rounded-2xl bg-white shadow-[0_26px_64px_rgba(3,14,48,0.48)] ring-1 ring-white/50 overflow-hidden ${className}`}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[6px]"
        style={{ background: `linear-gradient(90deg, ${CH_NAVY}, ${CH_BLUE} 55%, ${GOLD})` }}
      />
      {children}
    </motion.div>
  );
}

function LegendChip({ color, label, line = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[16.5px] font-bold text-slate-800">
      {line ? (
        <span className="w-7 h-[4.5px] rounded-full" style={{ background: color }} />
      ) : (
        <span className="w-4 h-4 rounded-[4px]" style={{ background: color }} />
      )}
      {label}
    </span>
  );
}

// ---------- Biểu đồ Cột Nhóm SVG (số liệu luôn hiển thị vĩnh viễn) ----------
function PermanentGroupedBarChart({
  data,
  series,
  yMax,
  yTicks,
  yFormat = (v) => String(v),
  leftPad = 60,
  barWidth = 68,
  barGap = 14,
  labelFontSize = 18,
  svgWidth = 816,
  svgHeight = 438,
  print = false
}) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const W = svgWidth;
  const H = svgHeight;
  const top = 38;
  const bottom = H - 44;
  const right = W - 18;
  const plotW = right - leftPad;
  const plotH = bottom - top;
  const groupW = plotW / data.length;
  const totalBarsW = series.length * barWidth + (series.length - 1) * barGap;

  const yPos = (v) => bottom - (v / yMax) * plotH;

  return (
    <div className="relative w-full flex-1 min-h-0 flex items-center justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full overflow-visible select-none">
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`bar-grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.topColor || s.color} />
              <stop offset="100%" stopColor={s.color} />
            </linearGradient>
          ))}
        </defs>

        {/* Đường lưới ngang & nhãn trục Y */}
        {yTicks.map((t) => {
          const y = yPos(t);
          return (
            <g key={t}>
              <line
                x1={leftPad}
                y1={y}
                x2={right}
                y2={y}
                stroke={t === 0 ? '#94A3B8' : '#E2E8F0'}
                strokeWidth={t === 0 ? 1.6 : 1.2}
                strokeDasharray={t === 0 ? undefined : '5 5'}
              />
              <text
                x={leftPad - 10}
                y={y + 5}
                textAnchor="end"
                fill="#475569"
                fontSize="15"
                fontWeight="700"
              >
                {yFormat(t)}
              </text>
            </g>
          );
        })}

        {/* Các nhóm cột theo từng năm */}
        {data.map((row, gi) => {
          const gx = leftPad + groupW * gi;
          const gCenter = gx + groupW / 2;
          const startX = gCenter - totalBarsW / 2;
          const isHovered = hoverIdx === gi;

          return (
            <g
              key={row.year}
              onMouseEnter={() => setHoverIdx(gi)}
              onMouseLeave={() => setHoverIdx(null)}
              className="cursor-pointer"
            >
              <rect
                x={gx + 8}
                y={top - 10}
                width={groupW - 16}
                height={plotH + 10}
                rx="10"
                fill={isHovered ? 'rgba(10, 114, 186, 0.06)' : 'transparent'}
              />

              <text
                x={gCenter}
                y={bottom + 30}
                textAnchor="middle"
                fill="#0F172A"
                fontSize="18.5"
                fontWeight="800"
              >
                {row.year}
              </text>

              {series.map((s, si) => {
                const val = row[s.key];
                const bx = startX + si * (barWidth + barGap);
                const by = yPos(val);
                const bh = Math.max(2, bottom - by);

                return (
                  <motion.rect
                    key={`bar-${s.key}`}
                    x={bx}
                    y={by}
                    width={barWidth}
                    height={bh}
                    rx="7"
                    fill={`url(#bar-grad-${s.key})`}
                    initial={print ? false : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      duration: 1.15,
                      delay: 0.28 + gi * 0.12 + si * 0.12,
                      ease: EASE
                    }}
                    style={{ transformOrigin: `${bx + barWidth / 2}px ${bottom}px` }}
                  />
                );
              })}

              {series.map((s, si) => {
                const val = row[s.key];
                const bx = startX + si * (barWidth + barGap);
                const by = yPos(val);
                const labelText = s.format(val);
                const prevBy = si > 0 ? yPos(row[series[si - 1].key]) : -999;
                const lift = si > 0 && labelText.length >= 8 && Math.abs(by - prevBy) < 18 ? 19 : 0;
                const cx = bx + barWidth / 2;

                return (
                  <g key={`lbl-${s.key}`}>
                    {lift > 0 && (
                      <line
                        x1={cx}
                        y1={by - 3}
                        x2={cx}
                        y2={by - 10 - lift + 4}
                        stroke={s.color}
                        strokeOpacity="0.6"
                        strokeWidth="1.5"
                      />
                    )}
                    <text
                      x={cx}
                      y={by - 11 - lift}
                      textAnchor="middle"
                      fill={s.labelColor || '#0F172A'}
                      stroke="#FFFFFF"
                      strokeWidth="5"
                      strokeLinejoin="round"
                      style={{ paintOrder: 'stroke fill', fontVariantNumeric: 'tabular-nums' }}
                      fontSize={labelFontSize}
                      fontWeight="800"
                    >
                      {labelText}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      {hoverIdx !== null && (
        <div className="pointer-events-none absolute top-2 right-3 rounded-xl bg-[#0E2A63]/95 text-white px-4 py-3 shadow-xl border border-white/20 min-w-[235px]">
          <div className="text-[13px] font-extrabold tracking-[0.14em] text-[#FFC93C] mb-1.5">
            NĂM {data[hoverIdx].year}
          </div>
          {series.map((s) => (
            <div key={s.key} className="flex items-center justify-between gap-4 text-[14px] py-0.5">
              <span className="flex items-center gap-2 text-white/90">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                {s.name}
              </span>
              <span className="font-extrabold">
                {s.tooltipFormat ? s.tooltipFormat(data[hoverIdx][s.key]) : s.format(data[hoverIdx][s.key])}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Biểu đồ Đường SVG (số liệu luôn hiển thị vĩnh viễn trên từng điểm) ----------
function PermanentLineChart({
  data,
  series,
  yMax = 10,
  yTicks = [0, 2, 4, 6, 8, 10],
  bottomPad = 46,
  svgWidth = 816,
  svgHeight = 438,
  print = false
}) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const W = svgWidth;
  const H = svgHeight;
  const leftPad = 56;
  const right = W - 28;
  const top = 40;
  const bottom = H - bottomPad;
  const plotW = right - leftPad;
  const plotH = bottom - top;
  const yearLabelY = bottomPad > 52 ? H - 14 : bottom + 30;
  const colW = plotW / data.length;

  const xPositions = data.map((_, i) => leftPad + plotW * ((i + 0.5) / data.length));
  const yPos = (v) => bottom - (v / yMax) * plotH;

  return (
    <div className="relative w-full flex-1 min-h-0 flex items-center justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full overflow-visible select-none">
        {yTicks.map((t) => {
          const y = yPos(t);
          return (
            <g key={t}>
              <line
                x1={leftPad}
                y1={y}
                x2={right}
                y2={y}
                stroke={t === 0 ? '#94A3B8' : '#E2E8F0'}
                strokeWidth={t === 0 ? 1.6 : 1.2}
                strokeDasharray={t === 0 ? undefined : '5 5'}
              />
              <text
                x={leftPad - 12}
                y={y + 5}
                textAnchor="end"
                fill="#475569"
                fontSize="15.5"
                fontWeight="700"
              >
                {t}
              </text>
            </g>
          );
        })}

        {data.map((row, gi) => {
          const cx = xPositions[gi];
          return (
            <g
              key={row.year}
              onMouseEnter={() => setHoverIdx(gi)}
              onMouseLeave={() => setHoverIdx(null)}
              className="cursor-pointer"
            >
              {hoverIdx === gi && (
                <line
                  x1={cx}
                  y1={top}
                  x2={cx}
                  y2={bottom}
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              )}
              <rect x={cx - colW / 2} y={top} width={colW} height={H - top} fill="transparent" />
              <text
                x={cx}
                y={yearLabelY}
                textAnchor="middle"
                fill="#0F172A"
                fontSize="18.5"
                fontWeight="800"
              >
                {row.year}
              </text>
            </g>
          );
        })}

        {series.map((s, si) => {
          const pts = data.map((d, i) => [xPositions[i], yPos(d[s.key])]);
          const pathD = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
          return (
            <motion.path
              key={`line-${s.key}`}
              d={pathD}
              fill="none"
              stroke={s.color}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none"
              initial={print ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.45, delay: 0.28 + si * 0.24, ease: EASE }}
            />
          );
        })}

        {series.map((s) => {
          const pts = data.map((d, i) => [xPositions[i], yPos(d[s.key])]);
          const isBelow = s.labelPlacement === 'below';

          return (
            <g key={`pts-${s.key}`} className="pointer-events-none">
              {pts.map(([x, y], pi) => {
                const labelText = vnPct(data[pi][s.key]);
                const pillW = Math.max(76, labelText.length * 11.2 + 18);
                return (
                  <g key={pi}>
                    <circle
                      cx={x}
                      cy={y}
                      r={hoverIdx === pi ? 9.5 : 8}
                      fill="#FFFFFF"
                      stroke={s.color}
                      strokeWidth="4"
                    />
                    <g transform={`translate(${x}, ${isBelow ? y + 30 : y - 18})`}>
                      <rect
                        x={-pillW / 2}
                        y={-21}
                        width={pillW}
                        height={27}
                        rx="6"
                        fill="rgba(255,255,255,0.96)"
                        stroke={s.color}
                        strokeOpacity="0.3"
                        strokeWidth="1.2"
                      />
                      <text
                        x={0}
                        y={-1}
                        textAnchor="middle"
                        fill={s.labelColor || s.color}
                        fontSize="18"
                        fontWeight="800"
                      >
                        {labelText}
                      </text>
                    </g>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      {hoverIdx !== null && (
        <div className="pointer-events-none absolute top-2 right-3 rounded-xl bg-[#0E2A63]/95 text-white px-4 py-3 shadow-xl border border-white/20 min-w-[210px]">
          <div className="text-[13px] font-extrabold tracking-[0.14em] text-[#FFC93C] mb-1.5">
            NĂM {data[hoverIdx].year}
          </div>
          {series.map((s) => (
            <div key={s.key} className="flex items-center justify-between gap-4 text-[14.5px] py-0.5">
              <span className="flex items-center gap-2 text-white/90">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                {s.name}
              </span>
              <span className="font-extrabold">{vnPct(data[hoverIdx][s.key])}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Pháo Giấy Chúc Mừng 60FPS (Confetti Cannon cho Slide Cảm Ơn) ----------
const CONFETTI_COLORS = [
  '#FFC93C',
  '#FFE066',
  '#FF6B8B',
  '#38BDF8',
  '#4ADE80',
  '#FB923C',
  '#C084FC',
  '#FFFFFF'
];

function ConfettiCelebration({ burstTrigger }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);

  const spawnCannonBurst = useCallback((leftX, rightX, countPerSide = 75) => {
    const list = particlesRef.current;
    const makePiece = (originX, originY, minDeg, maxDeg) => {
      const rad = ((minDeg + Math.random() * (maxDeg - minDeg)) * Math.PI) / 180;
      const speed = 11 + Math.random() * 14;
      const shapeRoll = Math.random();
      return {
        x: originX,
        y: originY,
        vx: Math.cos(rad) * speed,
        vy: Math.sin(rad) * speed,
        w: shapeRoll > 0.7 ? 16 : 9 + Math.random() * 6,
        h: shapeRoll > 0.7 ? 5.5 : 7 + Math.random() * 5,
        isCircle: shapeRoll < 0.16,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.22,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: 0.08 + Math.random() * 0.14,
        gravity: 0.26 + Math.random() * 0.08,
        drag: 0.982,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.05 + Math.random() * 0.06,
        opacity: 1
      };
    };

    for (let i = 0; i < countPerSide; i++) {
      list.push(makePiece(leftX, 700, -78, -36));
      list.push(makePiece(rightX, 700, -144, -102));
    }
  }, []);

  useEffect(() => {
    spawnCannonBurst(45, 1235, 80);
    const t2 = setTimeout(() => spawnCannonBurst(230, 1050, 55), 850);
    return () => clearTimeout(t2);
  }, [burstTrigger, spawnCannonBurst]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = null;
    let frame = 0;

    const loop = () => {
      frame += 1;
      ctx.clearRect(0, 0, 1280, 720);

      if (frame % 14 === 0 && particlesRef.current.length < 220) {
        particlesRef.current.push({
          x: 80 + Math.random() * 1120,
          y: -16,
          vx: (Math.random() - 0.5) * 1.4,
          vy: 1.6 + Math.random() * 1.8,
          w: 11 + Math.random() * 6,
          h: 6 + Math.random() * 4,
          isCircle: Math.random() < 0.18,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.1,
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: 0.06 + Math.random() * 0.08,
          gravity: 0.02,
          drag: 0.996,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.04 + Math.random() * 0.04,
          opacity: 0.92
        });
      }

      const nextList = [];
      for (const p of particlesRef.current) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.9;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        p.tilt += p.tiltSpeed;

        if (p.y > 650) p.opacity -= 0.025;
        if (p.y < 745 && p.opacity > 0.02) {
          nextList.push(p);
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          const scaleY = Math.max(0.18, Math.abs(Math.cos(p.tilt)));
          ctx.scale(1, scaleY);
          ctx.fillStyle = p.color;
          if (p.isCircle) {
            ctx.beginPath();
            ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          }
          ctx.restore();
        }
      }
      particlesRef.current = nextList;
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={1280}
      height={720}
      className="no-print pointer-events-none absolute inset-0 w-full h-full z-30"
    />
  );
}

// ============================================================================
// 6. CÁC SLIDE (14 SLIDE – BỐ CỤC ĐA DẠNG TỪ SLIDE 6–10)
// ============================================================================

// --- 01. TRANG BÌA ---
function Slide01() {
  return (
    <div className="w-full h-full relative text-white">
      <InstitutionHeader />
      <div className="absolute left-[78px] top-[220px] flex items-stretch gap-6">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.05, delay: 0.28, ease: EASE }}
          className="w-[7px] rounded-full origin-top"
          style={{ background: GOLD }}
        />
        <div className="py-5">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.46, ease: EASE }}
              className="font-head text-[56px] leading-[1.15] font-bold tracking-[0.01em] drop-shadow-[0_6px_24px_rgba(0,0,0,0.3)]"
              style={{ color: GOLD }}
            >
              LỄ BẢO VỆ KHÓA LUẬN TỐT NGHIỆP
            </motion.h1>
          </div>
          <div className="overflow-hidden mt-3">
            <motion.p
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.68, ease: EASE }}
              className="font-head text-[43px] leading-[1.2] font-normal tracking-[0.01em]"
            >
              NGÀNH TÀI CHÍNH - NGÂN HÀNG
            </motion.p>
          </div>
        </div>
      </div>
      <motion.p
        {...fadeUp(1.05)}
        className="absolute right-[88px] top-[438px] font-head italic text-[26px] font-medium text-white/95"
      >
        Hà Nội, ngày 23 tháng 12 năm 2026
      </motion.p>
    </div>
  );
}

// --- 02. ĐỀ TÀI & THÔNG TIN SINH VIÊN ---
function Slide02() {
  return (
    <div className="w-full h-full relative text-white">
      <div className="absolute left-[74px] top-[106px] w-[940px]">
        <motion.div
          {...fadeUp(0.14)}
          className="inline-flex items-center gap-2.5 pl-4 pr-6 py-1.5 text-[16px] font-extrabold tracking-[0.22em] uppercase shadow-lg"
          style={{
            background: `linear-gradient(90deg, ${GOLD}, ${GOLD_DEEP})`,
            color: NAVY_TEXT,
            clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)'
          }}
        >
          <BookOpen className="w-4 h-4" /> Đề tài
        </motion.div>

        <div className="mt-4 flex items-stretch gap-5">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.95, delay: 0.25, ease: EASE }}
            className="w-[7px] rounded-full origin-top shrink-0"
            style={{ background: GOLD }}
          />
          <motion.h1
            {...fadeX(0.34, -30)}
            className="font-head text-[43px] leading-[1.22] font-bold uppercase drop-shadow-[0_6px_24px_rgba(0,0,0,0.34)]"
            style={{ color: GOLD }}
          >
            {topic.title}
          </motion.h1>
        </div>
      </div>

      <div className="absolute left-[74px] top-[388px] w-[940px] grid grid-cols-2 gap-4">
        {topic.info.map((it, i) => {
          const Icon = it.icon;
          return (
            <PolyPanel
              key={it.label}
              {...fadeUp(0.48 + i * 0.12, 20)}
              clip="polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 16px 100%, 0 calc(100% - 16px))"
              accent={GOLD}
              innerClass="px-5 py-4 flex items-center gap-4"
            >
              <span
                className="pointer-events-none absolute right-0 top-0 w-16 h-full opacity-15"
                style={{
                  background: `linear-gradient(135deg, transparent 45%, ${GOLD} 100%)`
                }}
              />
              <HexCrest size={54} fill={GOLD}>
                <Icon className="w-6 h-6" style={{ color: NAVY_TEXT }} />
              </HexCrest>
              <div className="min-w-0 flex-1">
                <div className="text-[15.5px] uppercase tracking-[0.1em] text-amber-200 font-bold">
                  {it.label}
                </div>
                <div className="font-head text-[24px] font-extrabold text-white leading-tight mt-1 truncate">
                  {it.value}
                </div>
              </div>
            </PolyPanel>
          );
        })}
      </div>
    </div>
  );
}

// --- 03. LÝ DO CHỌN ĐỀ TÀI ---
function Slide03() {
  const quadrantClips = [
    'polygon(18px 0, 100% 0, 100% calc(100% - 44px), calc(100% - 44px) 100%, 0 100%, 0 18px)',
    'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 44px 100%, 0 calc(100% - 44px))',
    'polygon(0 0, calc(100% - 44px) 0, 100% 44px, 100% 100%, 18px 100%, 0 calc(100% - 18px))',
    'polygon(44px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 44px)'
  ];
  const glowPositions = ['100% 100%', '0% 100%', '100% 0%', '0% 0%'];

  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Lý do chọn đề tài</SlideTitle>

      <Content>
        <div className="pointer-events-none absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#FFC93C]/45 to-transparent" />
        <div className="pointer-events-none absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#FFC93C]/45 to-transparent" />

        <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-5">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            const isAlert = i === 3;
            const accent = isAlert ? '#FF8A5B' : i === 1 ? '#7CC4FF' : i === 2 ? '#5EEAD4' : GOLD;
            const isRight = i % 2 === 1;
            const isBottom = i >= 2;

            return (
              <PolyPanel
                key={i}
                {...fadeUp(0.24 + i * 0.14, 22)}
                clip={quadrantClips[i]}
                accent={accent}
                glowPos={glowPositions[i]}
                fill={
                  isAlert
                    ? 'linear-gradient(135deg, rgba(48, 16, 50, 0.92) 0%, rgba(12, 34, 88, 0.86) 100%)'
                    : 'linear-gradient(135deg, rgba(6, 20, 58, 0.9) 0%, rgba(15, 44, 110, 0.78) 100%)'
                }
                innerClass="px-6 py-4 flex flex-col justify-between"
              >
                <div
                  className={`flex items-center gap-3 ${
                    isBottom && isRight ? 'pl-6' : isBottom && !isRight ? 'pr-6' : ''
                  }`}
                >
                  <HexCrest size={44} fill={accent}>
                    <Icon className="w-5 h-5" style={{ color: NAVY_TEXT }} />
                  </HexCrest>
                  <div
                    className="h-[2px] flex-1 rounded-full"
                    style={{ background: `linear-gradient(90deg, ${accent}99, transparent)` }}
                  />
                  <span
                    className="font-head text-[32px] leading-none font-black select-none"
                    style={{
                      WebkitTextStroke: `1.5px ${accent}`,
                      paintOrder: 'stroke fill',
                      color: '#091E52'
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <p
                  className={`text-[19px] leading-[1.5] font-medium text-white my-auto pt-1 ${
                    !isBottom && !isRight ? 'pr-5' : !isBottom && isRight ? 'pl-4' : ''
                  }`}
                >
                  <Rich
                    text={r.text}
                    strongClass="text-[#FFC93C] font-extrabold underline decoration-[#FF8A5B]/75 underline-offset-4"
                  />
                </p>
              </PolyPanel>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.4, rotate: -60 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.05, delay: 0.65, ease: EASE }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[88px] h-[88px] rounded-full border border-dashed border-[#FFC93C]/70"
          />
          <div
            className="w-[64px] h-[64px] rounded-full flex items-center justify-center shadow-[0_0_36px_rgba(255,201,60,0.45)]"
            style={{
              background: 'radial-gradient(circle, #102C6E 0%, #06143A 100%)',
              boxShadow: `0 0 0 2.5px ${GOLD}, 0 12px 30px rgba(0,0,0,0.6)`
            }}
          >
            <Compass className="w-7 h-7" style={{ color: GOLD }} />
          </div>
        </motion.div>
      </Content>
    </div>
  );
}

// --- 04. MỤC TIÊU, PHƯƠNG PHÁP, PHẠM VI, ĐỐI TƯỢNG ---
function SectionRibbon({ icon: Icon, title, color = GOLD }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="inline-flex items-center gap-2.5 pl-4 pr-6 py-1.5 shadow-md"
        style={{
          background: color,
          color: NAVY_TEXT,
          clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)'
        }}
      >
        <Icon className="w-[18px] h-[18px] shrink-0" />
        <span className="font-head text-[17px] font-black uppercase tracking-[0.07em]">{title}</span>
      </div>
      <div
        className="h-[2px] flex-1 rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}AA, transparent)` }}
      />
    </div>
  );
}

function Slide04() {
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Mục tiêu, phương pháp, phạm vi và đối tượng nghiên cứu</SlideTitle>

      <Content className="flex flex-col justify-between gap-3.5">
        <div className="grid grid-cols-[1.04fr_0.96fr] gap-6 flex-1 min-h-0">
          {/* TRÁI: Mục tiêu nghiên cứu */}
          <div className="flex flex-col">
            <motion.div {...fadeX(0.18, -20)}>
              <SectionRibbon icon={Target} title="Mục tiêu nghiên cứu" color={GOLD} />
            </motion.div>

            <div className="relative flex-1 flex flex-col justify-between pl-5 mt-2.5">
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 1.05, delay: 0.3, ease: EASE }}
                className="absolute left-[22px] top-6 bottom-6 w-[2.5px] origin-top"
                style={{ background: `linear-gradient(180deg, ${GOLD}, rgba(255,201,60,0.2))` }}
              />

              {research.objectives.map((o, i) => (
                <motion.div
                  key={i}
                  {...fadeX(0.32 + i * 0.14, -24)}
                  className="relative flex items-center gap-3.5"
                >
                  <div className="relative z-10 -ml-[18px]">
                    <HexCrest size={44} fill={GOLD}>
                      <span className="font-head text-[16px] font-black" style={{ color: NAVY_TEXT }}>
                        0{i + 1}
                      </span>
                    </HexCrest>
                  </div>

                  <PolyPanel
                    clip="polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"
                    accent={GOLD}
                    className="flex-1"
                    innerClass="px-5 py-3.5"
                  >
                    <p className="text-[17.8px] leading-[1.44] font-medium text-white">{o}</p>
                  </PolyPanel>
                </motion.div>
              ))}
            </div>
          </div>

          {/* PHẢI: Phương pháp nghiên cứu */}
          <div className="flex flex-col">
            <motion.div {...fadeX(0.24, 20)}>
              <SectionRibbon icon={FlaskConical} title="Phương pháp nghiên cứu" color="#7CC4FF" />
            </motion.div>

            <div className="flex-1 flex flex-col justify-between mt-2.5">
              <PolyPanel
                {...fadeUp(0.34, 16)}
                clip="polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 14px 100%, 0 calc(100% - 14px))"
                accent="#7CC4FF"
                innerClass="px-4 py-3 flex items-start gap-3.5"
              >
                <HexCrest size={44} fill="#7CC4FF">
                  <Database className="w-5 h-5" style={{ color: NAVY_TEXT }} />
                </HexCrest>
                <p className="text-[17px] leading-[1.46] font-medium text-white">
                  <strong className="text-[#7CC4FF] font-extrabold">Dữ liệu sử dụng:</strong> {research.data}
                </p>
              </PolyPanel>

              <motion.p
                {...fadeUp(0.46, 10)}
                className="text-[17px] font-semibold text-sky-100 pl-1"
              >
                {research.methodsIntro}
              </motion.p>

              <div className="flex flex-col gap-2">
                {research.methods.map((m, i) => (
                  <PolyPanel
                    key={m}
                    {...fadeX(0.54 + i * 0.12, 24)}
                    style={{ marginLeft: i * 14 }}
                    clip="polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)"
                    accent="#7CC4FF"
                    innerClass="pl-4 pr-6 py-2.5 flex items-center gap-3.5"
                  >
                    <span
                      className="w-6 h-6 rotate-45 rounded-[4px] flex items-center justify-center shrink-0 ml-1"
                      style={{ background: '#7CC4FF', color: NAVY_TEXT }}
                    >
                      <span className="-rotate-45 font-head text-[12px] font-black">{i + 1}</span>
                    </span>
                    <span className="font-head text-[18px] font-bold text-white flex-1">{m}</span>
                    <CircleCheck className="w-5 h-5 text-[#7CC4FF] shrink-0" />
                  </PolyPanel>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* TẦNG DƯỚI: Phạm vi nghiên cứu + Đối tượng nghiên cứu */}
        <div className="grid grid-cols-[1.35fr_0.85fr] gap-6 h-[116px] shrink-0">
          <PolyPanel
            {...fadeUp(0.68, 18)}
            clip="polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)"
            accent="#FFB4A2"
            innerClass="flex items-stretch h-full"
          >
            <div
              className="px-5 flex flex-col justify-center gap-1 shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(255,180,162,0.25), rgba(255,180,162,0.06))',
                borderRight: '1px dashed rgba(255,180,162,0.4)'
              }}
            >
              <div className="flex items-center gap-2 text-[#FFB4A2]">
                <MapPin className="w-5 h-5" />
                <span className="font-head text-[16px] font-black uppercase tracking-[0.06em]">
                  Phạm vi
                  <br />
                  nghiên cứu
                </span>
              </div>
            </div>

            <div className="flex-1 grid grid-cols-2 divide-x divide-white/15">
              {research.scope.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="px-4 flex items-center gap-3">
                    <HexCrest size={42} fill="rgba(255,180,162,0.22)" stroke="#FFB4A2">
                      <Icon className="w-5 h-5 text-[#FFB4A2]" />
                    </HexCrest>
                    <div className="min-w-0">
                      <div className="text-[15px] text-amber-100/90 font-semibold">{s.label}</div>
                      <div className="font-head text-[19.5px] font-extrabold text-white mt-0.5 whitespace-nowrap">
                        {s.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </PolyPanel>

          <PolyPanel
            {...fadeUp(0.78, 18)}
            clip="polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px))"
            accent="#5EEAD4"
            glowPos="100% 50%"
            innerClass="px-6 flex items-center gap-4 h-full"
          >
            <div className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 w-36 h-36 rounded-full border border-[#5EEAD4]/20" />
            <div className="pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-[#5EEAD4]/25" />

            <HexCrest size={54} fill="#5EEAD4">
              <Crosshair className="w-6 h-6" style={{ color: NAVY_TEXT }} />
            </HexCrest>
            <div className="relative z-10">
              <div className="font-head text-[15px] font-black uppercase tracking-[0.12em] text-[#5EEAD4]">
                Đối tượng nghiên cứu
              </div>
              <div className="font-head text-[23.5px] font-extrabold text-white mt-1 leading-snug">
                {research.subject}
              </div>
            </div>
          </PolyPanel>
        </div>
      </Content>
    </div>
  );
}

// --- 05. KẾT CẤU ĐỀ TÀI ---
function Slide05() {
  const stepMargins = [0, 22, 44];
  return (
    <div className="w-full h-full relative text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, delay: 0.38, ease: EASE }}
        className="absolute flex flex-col items-center justify-center text-center"
        style={{ left: 240 - 155, top: 400 - 105, width: 310, height: 210 }}
      >
        <div className="w-16 h-[2.5px] mb-3 rounded-full" style={{ background: GOLD }} />
        <div className="font-head text-[46px] leading-[1.05] font-black" style={{ color: GOLD }}>
          KẾT CẤU
        </div>
        <div className="font-head text-[36px] leading-tight font-bold tracking-[0.1em] mt-1">ĐỀ TÀI</div>
        <div className="w-16 h-[2.5px] mt-3 rounded-full" style={{ background: GOLD }} />
      </motion.div>

      <div className="absolute left-[520px] right-[40px] top-[102px] bottom-[62px] flex flex-col justify-center gap-6">
        {chapters.map((c, i) => (
          <motion.div
            key={c.num}
            {...fadeX(0.32 + i * 0.18, 40)}
            style={{ marginLeft: stepMargins[i] }}
            className="relative flex items-center"
          >
            <div className="relative z-20 -mr-7">
              <HexCrest size={76} fill={GOLD}>
                <span className="font-head text-[29px] font-black" style={{ color: NAVY_TEXT }}>
                  0{i + 1}
                </span>
              </HexCrest>
            </div>

            <PolyPanel
              clip="polygon(0 0, calc(100% - 24px) 0, 100% 50%, calc(100% - 24px) 100%, 0 100%)"
              accent={GOLD}
              className="flex-1"
              innerClass="pl-11 pr-11 py-5 flex items-center justify-between gap-4"
            >
              <div>
                <span
                  className="inline-block px-3.5 py-0.5 text-[15px] font-black tracking-[0.18em] uppercase mb-1.5"
                  style={{
                    background: 'rgba(255,201,60,0.22)',
                    color: GOLD,
                    borderLeft: `3px solid ${GOLD}`
                  }}
                >
                  {c.num}
                </span>
                <div className="font-head text-[23.5px] font-bold leading-[1.34] text-white">
                  {c.text}
                </div>
              </div>

              <span
                className="font-head text-[54px] leading-none font-black select-none shrink-0"
                style={{
                  WebkitTextStroke: '1.5px rgba(255,201,60,0.32)',
                  paintOrder: 'stroke fill',
                  color: 'transparent'
                }}
              >
                {c.roman}
              </span>
            </PolyPanel>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// --- 06. KẾT QUẢ HOẠT ĐỘNG KINH DOANH (Bố cục 1: Thanh ngang trên đầy đủ chữ + Biểu đồ lật 3D toàn chiều rộng) ---
const BUSINESS_BAR_SERIES = [
  {
    key: 'nii',
    name: 'Thu nhập lãi thuần',
    color: CH_BLUE,
    topColor: '#1E8FE0',
    format: vnNum,
    tooltipFormat: (v) => `${vnNum(v)} triệu đồng`,
    labelColor: '#0E2A63'
  },
  {
    key: 'opex',
    name: 'Chi phí hoạt động',
    color: CH_ORANGE,
    topColor: '#FFB547',
    format: vnNum,
    tooltipFormat: (v) => `${vnNum(v)} triệu đồng`,
    labelColor: '#9A3412'
  },
  {
    key: 'pat',
    name: 'Lợi nhuận sau thuế',
    color: '#16A34A',
    topColor: '#34D399',
    format: vnNum,
    tooltipFormat: (v) => `${vnNum(v)} triệu đồng`,
    labelColor: '#14532D'
  }
];

const BUSINESS_RATIO_SERIES = [
  { key: 'roe', name: 'ROE', color: CH_BLUE, labelColor: CH_BLUE, labelPlacement: 'above' },
  { key: 'nim', name: 'NIM', color: CH_ORANGE, labelColor: '#C2410C', labelPlacement: 'above' },
  { key: 'roa', name: 'ROA', color: '#16A34A', labelColor: '#15803D', labelPlacement: 'below' }
];

function FlipTabSwitch({ flipped, onToggleFlip, tab1, tab2 }) {
  return (
    <PolyPanel
      {...fadeUp(0.36, 14)}
      clip="polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 14px 100%, 0 calc(100% - 14px))"
      accent={GOLD}
      innerClass="p-2"
    >
      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => flipped && onToggleFlip?.()}
          className={`px-2 py-2.5 rounded-lg font-head text-[13.5px] font-extrabold transition-all cursor-pointer ${
            !flipped
              ? 'bg-[#FFC93C] text-[#0E2A63] shadow-md'
              : 'bg-white/[0.07] text-white/80 hover:bg-white/[0.14]'
          }`}
        >
          {tab1}
        </button>
        <button
          type="button"
          onClick={() => !flipped && onToggleFlip?.()}
          className={`px-2 py-2.5 rounded-lg font-head text-[13.5px] font-extrabold transition-all cursor-pointer ${
            flipped
              ? 'bg-[#FFC93C] text-[#0E2A63] shadow-md'
              : 'bg-white/[0.07] text-white/80 hover:bg-white/[0.14]'
          }`}
        >
          {tab2}
        </button>
      </div>
    </PolyPanel>
  );
}

function SlideBusinessBarFace({ onToggleFlip, isPrint = false }) {
  return (
    <div
      onClick={!isPrint ? onToggleFlip : undefined}
      className={`w-full h-full relative rounded-2xl bg-white shadow-[0_26px_64px_rgba(3,14,48,0.48)] ring-1 ring-white/50 overflow-hidden px-8 pt-4 pb-2.5 flex flex-col ${
        !isPrint ? 'cursor-pointer' : ''
      }`}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[6px]"
        style={{ background: `linear-gradient(90deg, ${CH_NAVY}, ${CH_BLUE} 55%, ${GOLD})` }}
      />
      <div className="flex items-center justify-between mb-1">
        <div className="flex gap-7">
          {BUSINESS_BAR_SERIES.map((s) => (
            <LegendChip key={s.key} color={s.color} label={s.name} />
          ))}
        </div>
        <span className="text-[16px] text-slate-700 font-bold">Đơn vị: Triệu đồng</span>
      </div>
      <PermanentGroupedBarChart
        data={businessBarData}
        series={BUSINESS_BAR_SERIES}
        yMax={20000000}
        yTicks={[0, 5000000, 10000000, 15000000, 20000000]}
        yFormat={vnNum}
        leftPad={96}
        barWidth={70}
        barGap={20}
        labelFontSize={16}
        svgWidth={1060}
        svgHeight={365}
        print={isPrint}
      />
    </div>
  );
}

function SlideBusinessRatioFace({ flipped, onToggleFlip, isPrint = false }) {
  return (
    <div
      onClick={!isPrint ? onToggleFlip : undefined}
      className={`w-full h-full relative rounded-2xl bg-white shadow-[0_26px_64px_rgba(3,14,48,0.48)] ring-1 ring-white/50 overflow-hidden px-8 pt-4 pb-2.5 flex flex-col ${
        !isPrint ? 'cursor-pointer' : ''
      }`}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[6px]"
        style={{ background: `linear-gradient(90deg, ${GOLD}, ${CH_BLUE} 50%, #16A34A)` }}
      />
      <div className="flex items-center justify-between mb-1">
        <div className="flex gap-8">
          {BUSINESS_RATIO_SERIES.map((s) => (
            <LegendChip key={s.key} color={s.color} label={s.name} line />
          ))}
        </div>
        <span className="text-[16px] text-slate-700 font-bold">Đơn vị: %</span>
      </div>
      <PermanentLineChart
        key={isPrint ? 'biz-line-print' : flipped ? 'biz-line-active' : 'biz-line-idle'}
        data={businessRatioData}
        series={BUSINESS_RATIO_SERIES}
        yMax={30}
        yTicks={[0, 5, 10, 15, 20, 25, 30]}
        bottomPad={62}
        svgWidth={1060}
        svgHeight={365}
        print={isPrint}
      />
    </div>
  );
}

function SlideBusinessResult({ flipped = false, onToggleFlip, print = false, printFace = 0 }) {
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Kết quả hoạt động kinh doanh của VIB (2023 – 2025)</SlideTitle>
      <Content className="flex flex-col gap-3.5">
        {/* Thanh tóm tắt & nút lật 2 mặt nằm ngang – bỏ truncate để hiển thị đủ toàn bộ chữ */}
        <PolyPanel
          {...fadeUp(0.18, 16)}
          clip="polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 14px 100%, 0 calc(100% - 14px))"
          accent={GOLD}
          className="shrink-0"
          innerClass="px-5 py-2.5 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5 flex-1 min-w-0">
            <span
              className="px-3 py-1 font-head text-[13.5px] font-black tracking-[0.12em] uppercase shrink-0"
              style={{
                background: GOLD,
                color: NAVY_TEXT,
                clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)'
              }}
            >
              VIB • 2023–2025
            </span>
            <p className="font-head text-[16px] leading-[1.35] font-bold text-white">
              {flipped
                ? 'Hiệu quả sinh lời (ROA, ROE, NIM) có xu hướng thu hẹp dần qua 3 năm'
                : 'Thu nhập lãi thuần và lợi nhuận sau thuế giảm trong khi chi phí hoạt động tăng'}
            </p>
          </div>

          {!print && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => flipped && onToggleFlip?.()}
                className={`px-3.5 py-1.5 rounded-lg font-head text-[13.5px] font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  !flipped
                    ? 'bg-[#FFC93C] text-[#0E2A63] shadow-md'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                1. Thu – Chi – Lợi nhuận
              </button>
              <button
                type="button"
                onClick={() => !flipped && onToggleFlip?.()}
                className={`px-3.5 py-1.5 rounded-lg font-head text-[13.5px] font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  flipped
                    ? 'bg-[#FFC93C] text-[#0E2A63] shadow-md'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                2. ROA • ROE • NIM
              </button>
            </div>
          )}
        </PolyPanel>

        {/* Thẻ biểu đồ lật 3D rộng toàn khung */}
        {print ? (
          <div className="flex-1 min-h-0">
            {printFace === 1 ? (
              <SlideBusinessRatioFace flipped isPrint />
            ) : (
              <SlideBusinessBarFace isPrint />
            )}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease: EASE }}
            className="flex-1 min-h-0 relative"
            style={{ perspective: '1600px' }}
          >
            <motion.div
              initial={false}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={FLIP_SPRING}
              className="w-full h-full relative"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(0deg) translateZ(2px)',
                  pointerEvents: flipped ? 'none' : 'auto'
                }}
              >
                <SlideBusinessBarFace onToggleFlip={onToggleFlip} />
              </div>

              <div
                className="absolute inset-0"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg) translateZ(2px)',
                  pointerEvents: flipped ? 'auto' : 'none'
                }}
              >
                <SlideBusinessRatioFace flipped={flipped} onToggleFlip={onToggleFlip} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </Content>
    </div>
  );
}

// --- 07. THỨ NHẤT – DANH MỤC TÍN DỤNG (Bố cục 2: Đảo trục — Biểu đồ trái + KPI phải) ---
const PORTFOLIO_SERIES = [
  { key: 'a', name: 'Cá nhân và hộ kinh doanh', color: CH_BLUE, topColor: '#1E8FE0', format: vnPct, labelColor: '#0E2A63' },
  { key: 'b', name: 'Trung và dài hạn', color: CH_ORANGE, topColor: '#FFB547', format: vnPct, labelColor: '#9A3412' }
];

function Slide06({ print }) {
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Thực trạng 01: Cơ cấu danh mục tín dụng</SlideTitle>
      <Content className="flex gap-6">
        {/* Biểu đồ nằm lớn bên trái */}
        <WhiteCard className="flex-1 px-7 pt-5 pb-3 flex flex-col" delay={0.2}>
          <div className="flex items-center justify-between mb-1">
            <div className="flex gap-7">
              <LegendChip color={CH_BLUE} label="Cá nhân và hộ kinh doanh" />
              <LegendChip color={CH_ORANGE} label="Trung và dài hạn" />
            </div>
            <span className="text-[16px] text-slate-700 font-bold">Đơn vị: %</span>
          </div>
          <PermanentGroupedBarChart
            data={portfolioData}
            series={PORTFOLIO_SERIES}
            yMax={100}
            yTicks={[0, 20, 40, 60, 80, 100]}
            leftPad={52}
            barWidth={78}
            barGap={16}
            labelFontSize={19}
            print={print}
          />
        </WhiteCard>

        {/* Nhận định + 2 chỉ số KPI nổi bật bên phải */}
        <div className="w-[330px] shrink-0 flex flex-col justify-between gap-3.5">
          <PolyPanel
            {...fadeX(0.24, 22)}
            clip="polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)"
            accent={GOLD}
            innerClass="px-6 py-5"
          >
            <div className="flex items-center justify-between">
              <span
                className="px-3.5 py-1 text-[14px] font-black tracking-[0.16em] uppercase"
                style={{ background: GOLD, color: NAVY_TEXT }}
              >
                Thứ nhất
              </span>
              <span className="font-head text-[40px] leading-none font-black text-[#FFC93C]/35">01</span>
            </div>
            <p className="font-head mt-3 text-[23px] leading-[1.34] font-bold text-white">
              Danh mục tín dụng vẫn tập trung cao vào mảng bán lẻ
            </p>
          </PolyPanel>

          <PolyPanel
            {...fadeUp(0.38, 16)}
            accent="#7CC4FF"
            innerClass="px-5 py-4 flex flex-col gap-1"
          >
            <span className="text-[13.5px] font-bold uppercase tracking-wider text-sky-200">
              Cá nhân & hộ kinh doanh (2025)
            </span>
            <div className="flex items-baseline gap-2.5">
              <span className="font-head text-[38px] font-black text-[#7CC4FF] leading-none">69,81%</span>
              <span className="text-[14px] text-white/80">từ 84,4% (2023)</span>
            </div>
          </PolyPanel>

          <PolyPanel
            {...fadeUp(0.5, 16)}
            accent="#FFB547"
            innerClass="px-5 py-4 flex flex-col gap-1"
          >
            <span className="text-[13.5px] font-bold uppercase tracking-wider text-amber-200">
              Dư nợ trung và dài hạn (2025)
            </span>
            <div className="flex items-baseline gap-2.5">
              <span className="font-head text-[38px] font-black text-[#FFC93C] leading-none">58,41%</span>
              <span className="text-[14px] text-white/80">chiếm tỷ trọng lớn</span>
            </div>
          </PolyPanel>
        </div>
      </Content>
    </div>
  );
}

// --- 08. THỨ HAI – NỢ NHÓM 5 (Bố cục 3: Tầng trên cảnh báo ×2,9 lần + Biểu đồ rộng phía dưới) ---
const DEBT_GROUP_SERIES = [
  {
    key: 'n3',
    name: 'Nhóm 3',
    color: CH_BLUE,
    topColor: '#1E8FE0',
    format: vnNum,
    tooltipFormat: (v) => `${vnNum(v)} triệu đồng`,
    labelColor: '#0E2A63'
  },
  {
    key: 'n4',
    name: 'Nhóm 4',
    color: CH_ORANGE,
    topColor: '#FFB547',
    format: vnNum,
    tooltipFormat: (v) => `${vnNum(v)} triệu đồng`,
    labelColor: '#9A3412'
  },
  {
    key: 'n5',
    name: 'Nhóm 5',
    color: CH_NAVY,
    topColor: '#1A5490',
    format: vnNum,
    tooltipFormat: (v) => `${vnNum(v)} triệu đồng`,
    labelColor: '#B91C1C'
  }
];

function Slide07({ print }) {
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Thực trạng 02: Biến động nợ xấu theo nhóm nợ</SlideTitle>
      <Content className="flex flex-col gap-3.5">
        {/* Tầng trên bất đối xứng: Nhận định trái + Thẻ cảnh báo Nợ nhóm 5 phải */}
        <div className="grid grid-cols-[1.35fr_0.65fr] gap-4 shrink-0">
          <PolyPanel
            {...fadeX(0.18, -18)}
            accent={GOLD}
            innerClass="px-6 py-3 flex items-center gap-4"
          >
            <span
              className="font-head text-[46px] leading-none font-black shrink-0"
              style={{ WebkitTextStroke: `2px ${GOLD}`, paintOrder: 'stroke fill', color: '#091E52' }}
            >
              02
            </span>
            <div>
              <div className="text-[13px] font-black uppercase tracking-[0.16em] text-[#FFC93C]">Thứ hai</div>
              <p className="font-head text-[21.5px] font-bold text-white leading-snug">
                Nợ nhóm 5 chiếm hơn 56% tổng nợ xấu (2025)
              </p>
            </div>
          </PolyPanel>

          <PolyPanel
            {...fadeX(0.28, 18)}
            accent="#FF8A5B"
            fill="linear-gradient(135deg, rgba(68, 18, 44, 0.94) 0%, rgba(16, 36, 88, 0.88) 100%)"
            innerClass="px-5 py-3 flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-[#FF9F6B]">
                Nợ nhóm 5 (2023 → 2025)
              </div>
              <div className="font-head text-[24px] font-black text-white leading-tight mt-0.5">
                2.198 → 6.361 tỷ
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-[#FF8A5B] text-[#0E2A63] font-head text-[18px] font-black shrink-0">
              ×2,9 lần
            </span>
          </PolyPanel>
        </div>

        {/* Biểu đồ rộng toàn khung phía dưới */}
        <WhiteCard className="flex-1 min-h-0 px-8 pt-4 pb-2 flex flex-col" delay={0.26}>
          <div className="flex items-center justify-between mb-1">
            <div className="flex gap-7">
              <LegendChip color={CH_BLUE} label="Nhóm 3" />
              <LegendChip color={CH_ORANGE} label="Nhóm 4" />
              <LegendChip color={CH_NAVY} label="Nhóm 5" />
            </div>
            <span className="text-[16px] text-slate-700 font-bold">Đơn vị: Triệu đồng</span>
          </div>
          <PermanentGroupedBarChart
            data={debtGroupData}
            series={DEBT_GROUP_SERIES}
            yMax={7000000}
            yTicks={[0, 1000000, 2000000, 3000000, 4000000, 5000000, 6000000, 7000000]}
            yFormat={vnNum}
            leftPad={92}
            barWidth={68}
            barGap={20}
            labelFontSize={16}
            svgWidth={1060}
            svgHeight={345}
            print={print}
          />
        </WhiteCard>
      </Content>
    </div>
  );
}

const RATIO_SERIES = [
  { key: 'qh', name: 'Nợ quá hạn', color: CH_BLUE, labelColor: CH_BLUE },
  { key: 'xau', name: 'Nợ xấu', color: CH_ORANGE, labelColor: '#C2410C' }
];

const BANK_COMPARE_SERIES = [
  {
    key: 'vib',
    name: 'VIB',
    color: '#2F7DE1',
    topColor: '#5BA3FA',
    format: vnPct2,
    labelColor: '#0E2A63'
  },
  {
    key: 'acb',
    name: 'ACB',
    color: '#4BBF86',
    topColor: '#6EDAA4',
    format: vnPct2,
    labelColor: '#14532D'
  },
  {
    key: 'tcb',
    name: 'Techcombank',
    color: '#EC8255',
    topColor: '#FAA37D',
    format: vnPct2,
    labelColor: '#9A3412'
  },
  {
    key: 'vpb',
    name: 'VPBank',
    color: '#F2C94C',
    topColor: '#FDE073',
    format: vnPct2,
    labelColor: '#92400E'
  }
];

function Slide08RatioFace({ onToggleFlip, isPrint = false }) {
  return (
    <div
      onClick={!isPrint ? onToggleFlip : undefined}
      className={`w-full h-full relative rounded-2xl bg-white shadow-[0_26px_64px_rgba(3,14,48,0.48)] ring-1 ring-white/50 overflow-hidden px-7 pt-5 pb-3 flex flex-col ${
        !isPrint ? 'cursor-pointer' : ''
      }`}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[6px]"
        style={{ background: `linear-gradient(90deg, ${CH_NAVY}, ${CH_BLUE} 55%, ${GOLD})` }}
      />
      <div className="flex items-center justify-between mb-1">
        <div className="flex gap-7">
          <LegendChip color={CH_BLUE} label="Nợ quá hạn" line />
          <LegendChip color={CH_ORANGE} label="Nợ xấu" line />
        </div>
        <span className="text-[16px] text-slate-700 font-bold">Đơn vị: %</span>
      </div>
      <PermanentLineChart data={ratioData} series={RATIO_SERIES} print={isPrint} />
    </div>
  );
}

function Slide08CompareFace({ flipped, onToggleFlip, isPrint = false }) {
  return (
    <div
      onClick={!isPrint ? onToggleFlip : undefined}
      className={`w-full h-full relative rounded-2xl bg-white shadow-[0_26px_64px_rgba(3,14,48,0.48)] ring-1 ring-white/50 overflow-hidden px-7 pt-4 pb-2.5 flex flex-col ${
        !isPrint ? 'cursor-pointer' : ''
      }`}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[6px]"
        style={{ background: `linear-gradient(90deg, ${GOLD}, ${CH_BLUE} 50%, #4BBF86)` }}
      />
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-head text-[18px] font-extrabold text-[#0E2A63] leading-snug">
          So sánh tỷ lệ nợ xấu của VIB với một số ngân hàng TMCP giai đoạn 2023–2025
        </h3>
      </div>

      <div className="flex items-center justify-between mt-1.5 mb-0.5">
        <div className="flex items-center gap-6">
          {BANK_COMPARE_SERIES.map((b) => (
            <LegendChip key={b.key} color={b.color} label={b.name} />
          ))}
        </div>
        <span className="text-[15.5px] text-slate-700 font-bold">Đơn vị: %</span>
      </div>

      <PermanentGroupedBarChart
        key={isPrint ? 'cmp-print' : flipped ? 'cmp-active' : 'cmp-idle'}
        data={bankCompareData}
        series={BANK_COMPARE_SERIES}
        yMax={6}
        yTicks={[0, 2, 4, 6]}
        yFormat={(v) => `${v}%`}
        leftPad={52}
        barWidth={45}
        barGap={11}
        labelFontSize={15}
        svgHeight={398}
        print={isPrint}
      />
    </div>
  );
}

// --- 09. THỨ BA – TỶ LỆ NỢ QUÁ HẠN & NỢ XẤU (Slide 9 trong trình chiếu) ---
function Slide08({ flipped = false, onToggleFlip, print = false, printFace = 0 }) {
  const flipControl = (
    <div className="flex flex-col gap-2.5">
      <PolyPanel
        {...fadeUp(0.28, 14)}
        clip="polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 14px 100%, 0 calc(100% - 14px))"
        accent="#FFB547"
        innerClass="px-5 py-3.5"
      >
        <p className="font-head text-[16.5px] leading-[1.45] font-semibold text-white">
          Dư nợ xấu chỉ giảm nhẹ từ{' '}
          <strong className="text-[#FFC93C] font-extrabold">11.374 tỷ đồng</strong> xuống còn{' '}
          <strong className="text-[#FFC93C] font-extrabold">11.335 tỷ đồng</strong>{' '}
          <span className="text-sky-200 font-bold">(0,34%)</span>.
        </p>
      </PolyPanel>

      {!print && (
        <FlipTabSwitch
          flipped={flipped}
          onToggleFlip={onToggleFlip}
          tab1="1. Tỷ lệ tại VIB"
          tab2="2. So sánh NHTM"
        />
      )}
    </div>
  );

  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Thực trạng 03: Tỷ lệ nợ quá hạn & nợ xấu</SlideTitle>
      <Content className="flex gap-7">
        <FindingAside
          num="03"
          label="Thứ ba"
          compact
          text="Tỷ lệ nợ quá hạn giảm dần nhưng nợ xấu vẫn đáng chú ý"
          footer={flipControl}
        />

        {print ? (
          <div className="flex-1 h-full">
            {printFace === 1 ? <Slide08CompareFace flipped isPrint /> : <Slide08RatioFace isPrint />}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease: EASE }}
            className="flex-1 h-full relative"
            style={{ perspective: '1600px' }}
          >
            <motion.div
              initial={false}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={FLIP_SPRING}
              className="w-full h-full relative"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(0deg) translateZ(2px)',
                  pointerEvents: flipped ? 'none' : 'auto'
                }}
              >
                <Slide08RatioFace onToggleFlip={onToggleFlip} />
              </div>

              <div
                className="absolute inset-0"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg) translateZ(2px)',
                  pointerEvents: flipped ? 'auto' : 'none'
                }}
              >
                <Slide08CompareFace flipped={flipped} onToggleFlip={onToggleFlip} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </Content>
    </div>
  );
}

// --- 10. THỨ TƯ – TRÍCH LẬP DỰ PHÒNG (Slide 10 trong trình chiếu) ---
function Slide09() {
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Thực trạng 04: Trích lập dự phòng và bao phủ nợ xấu</SlideTitle>
      <Content className="flex gap-6">
        {/* Bảng mở rộng sang trái */}
        <WhiteCard className="flex-1 px-6 pt-5 pb-4 flex flex-col" delay={0.2}>
          <div className="flex items-baseline justify-between gap-4">
            <div className="font-head text-[18px] font-extrabold text-[#0E2A63]">
              Tình hình trích lập dự phòng và bù đắp nợ xấu (2023–2025)
            </div>
            <div className="text-[14.5px] italic font-semibold text-slate-600 shrink-0">
              Đơn vị: Triệu đồng
            </div>
          </div>
          <div className="mt-2.5 rounded-xl overflow-hidden border border-slate-300 flex-1 flex flex-col">
            <div
              className="grid grid-cols-[1.55fr_1fr_1fr_1fr] text-white font-head font-extrabold text-[17.5px]"
              style={{ background: CH_BLUE }}
            >
              <div className="px-4 py-2.5">Chỉ tiêu</div>
              {['2023', '2024', '2025'].map((y) => (
                <div key={y} className="px-4 py-2.5 text-right">
                  {y}
                </div>
              ))}
            </div>
            <div className="flex-1 flex flex-col">
              {provisionRows.map((r, i) => (
                <motion.div
                  key={r.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.65, delay: 0.28 + i * 0.08, ease: EASE }}
                  className={`flex-1 grid grid-cols-[1.55fr_1fr_1fr_1fr] items-center text-[17.5px] border-t border-slate-200 ${
                    r.ratio ? 'bg-amber-50' : i % 2 ? 'bg-slate-50' : 'bg-white'
                  }`}
                >
                  <div
                    className={`px-4 py-1.5 ${
                      r.strong || r.ratio ? 'font-extrabold text-[#0E2A63]' : 'font-semibold text-slate-800'
                    }`}
                  >
                    {r.label}
                  </div>
                  {r.v.map((v, j) => (
                    <div
                      key={j}
                      className={`px-4 py-1.5 text-right tabular-nums ${
                        r.ratio
                          ? 'font-black text-[#C2410C]'
                          : r.strong
                          ? 'font-extrabold text-[#0E2A63]'
                          : 'font-semibold text-slate-800'
                      }`}
                    >
                      {v}
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </WhiteCard>

        {/* Cột phải: Nhận định chính + 1 ô gộp cảnh báo bộ đệm dự phòng */}
        <div className="w-[310px] shrink-0 flex flex-col justify-center gap-5">
          <PolyPanel
            {...fadeX(0.24, 20)}
            clip="polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)"
            accent={GOLD}
            innerClass="px-6 py-6"
          >
            <div className="flex items-center justify-between">
              <span
                className="px-3.5 py-1 text-[14px] font-black uppercase tracking-[0.14em]"
                style={{ background: GOLD, color: NAVY_TEXT }}
              >
                Thứ tư
              </span>
              <span className="font-head text-[40px] leading-none font-black text-[#FFC93C]/35">04</span>
            </div>
            <p className="font-head mt-3.5 text-[21px] leading-[1.38] font-bold text-white">
              Trích lập dự phòng và khả năng bao phủ nợ xấu giảm mạnh trong năm 2025
            </p>
          </PolyPanel>

          <PolyPanel
            {...fadeUp(0.38, 16)}
            clip="polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 16px 100%, 0 calc(100% - 16px))"
            accent="#FF8A5B"
            fill="linear-gradient(135deg, rgba(64, 20, 44, 0.94) 0%, rgba(12, 30, 78, 0.88) 100%)"
            innerClass="px-6 py-6"
          >
            <div className="flex items-center gap-2.5 text-[#FF9F6B] mb-2.5">
              <TriangleAlert className="w-5 h-5 shrink-0" />
              <span className="font-head text-[14px] font-black uppercase tracking-[0.12em]">
                Nhận định
              </span>
            </div>
            <p className="font-head text-[20px] leading-[1.45] font-bold text-white">
              Bộ đệm dự phòng đang <span className="text-[#FFC93C]">thu hẹp tương đối</span> so với quy mô nợ xấu.
            </p>
          </PolyPanel>
        </div>
      </Content>
    </div>
  );
}

// --- 11. ĐÁNH GIÁ CHUNG THỰC TRẠNG ---
function AssessmentTier({ title, items, icon: Icon, color, baseDelay }) {
  return (
    <div className="flex-1 flex flex-col min-h-0">
      <motion.div {...fadeX(baseDelay, -22)} className="flex items-center gap-4 mb-2.5 shrink-0">
        <div
          className="inline-flex items-center gap-2.5 pl-4 pr-7 py-1.5 shadow-lg"
          style={{
            background: color,
            color: NAVY_TEXT,
            clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)'
          }}
        >
          <Icon className="w-5 h-5 shrink-0" />
          <span className="font-head text-[19px] font-black uppercase tracking-[0.06em]">{title}</span>
        </div>
        <div
          className="h-[2px] flex-1 rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}22)` }}
        />
      </motion.div>

      <div className="grid grid-cols-3 gap-5 flex-1 min-h-0">
        {items.map((t, i) => (
          <PolyPanel
            key={i}
            {...fadeUp(baseDelay + 0.14 + i * 0.12, 18)}
            clip="polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 16px 100%, 0 calc(100% - 16px))"
            accent={color}
            innerClass="px-5 py-3.5 flex flex-col justify-between h-full"
          >
            <span
              className="absolute top-0 left-6 w-16 h-[3.5px] rounded-b-full"
              style={{ background: color }}
            />
            <span
              className="pointer-events-none select-none absolute right-4 bottom-1 font-head text-[58px] leading-none font-black"
              style={{
                WebkitTextStroke: `1.5px ${color}28`,
                paintOrder: 'stroke fill',
                color: 'transparent'
              }}
            >
              0{i + 1}
            </span>

            <div className="flex items-center gap-3">
              <HexCrest size={36} fill={color}>
                <span className="font-head text-[14px] font-black" style={{ color: NAVY_TEXT }}>
                  0{i + 1}
                </span>
              </HexCrest>
              <div
                className="h-[1.5px] w-12"
                style={{ background: `linear-gradient(90deg, ${color}AA, transparent)` }}
              />
            </div>

            <p className="relative z-10 text-[18px] leading-[1.43] font-medium text-white my-auto pt-1">
              {t}
            </p>
          </PolyPanel>
        ))}
      </div>
    </div>
  );
}

function Slide10() {
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Đánh giá chung thực trạng</SlideTitle>
      <Content className="flex flex-col gap-4">
        <AssessmentTier
          title="Kết quả đạt được"
          items={assessment.achieved}
          icon={CircleCheck}
          color="#4ADE80"
          baseDelay={0.18}
        />
        <AssessmentTier
          title="Hạn chế"
          items={assessment.limits}
          icon={CircleAlert}
          color="#FF9F6B"
          baseDelay={0.44}
        />
      </Content>
    </div>
  );
}

// --- 12. NGUYÊN NHÂN ---
function Slide11() {
  const objColor = '#7CC4FF';
  const subColor = GOLD;

  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Nguyên nhân</SlideTitle>

      <Content className="grid grid-cols-[minmax(0,1fr)_58px_minmax(0,1fr)] items-stretch">
        {/* CÁNH TRÁI: KHÁCH QUAN */}
        <div className="flex flex-col">
          <motion.div {...fadeX(0.16, -24)} className="flex items-center mb-2.5 shrink-0">
            <div className="relative z-20 -mr-4">
              <HexCrest size={50} fill={objColor}>
                <Globe className="w-6 h-6" style={{ color: NAVY_TEXT }} />
              </HexCrest>
            </div>
            <div
              className="flex-1 pl-7 pr-8 py-2 flex items-center justify-between"
              style={{
                background: `linear-gradient(90deg, ${objColor} 0%, rgba(124,196,255,0.24) 100%)`,
                clipPath:
                  'polygon(0 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 0 100%)'
              }}
            >
              <span className="font-head text-[21px] font-black uppercase tracking-[0.08em]" style={{ color: NAVY_TEXT }}>
                Khách quan
              </span>
              <span className="font-head text-[15px] font-black tracking-widest text-white">05</span>
            </div>
          </motion.div>

          <div className="flex-1 flex flex-col justify-between gap-2">
            {causes.objective.map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <motion.div
                  key={i}
                  {...fadeX(0.28 + i * 0.11, -24)}
                  className="relative flex items-center flex-1 min-h-0"
                >
                  <div className="relative z-20 -mr-4">
                    <HexCrest size={42} fill="#081C4B" stroke={objColor}>
                      <span className="font-head text-[14.5px] font-black text-[#7CC4FF]">
                        0{i + 1}
                      </span>
                    </HexCrest>
                  </div>

                  <PolyPanel
                    clip="polygon(0 0, calc(100% - 15px) 0, 100% 50%, calc(100% - 15px) 100%, 0 100%)"
                    accent={objColor}
                    className="flex-1 h-full"
                    innerClass="pl-7 pr-6 py-1.5 flex items-center justify-between gap-2.5 h-full"
                  >
                    <p className="text-[17.5px] leading-[1.36] font-medium text-white flex-1">
                      {item.text}
                    </p>
                    <ItemIcon className="w-[18px] h-[18px] text-[#7CC4FF]/70 shrink-0" />
                  </PolyPanel>

                  <span
                    className="w-3 h-[2px] shrink-0"
                    style={{ background: `linear-gradient(90deg, ${objColor}, ${objColor}40)` }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* TRỤC HỘI TỤ TRUNG TÂM */}
        <div className="relative flex flex-col items-center justify-center">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.1, delay: 0.24, ease: EASE }}
            className="w-[4px] h-full rounded-full origin-center"
            style={{
              background: `linear-gradient(180deg, transparent 2%, ${objColor} 28%, ${GOLD} 72%, transparent 98%)`,
              boxShadow: '0 0 18px rgba(255,201,60,0.4)'
            }}
          />
          {[18, 36, 68, 86].map((pct, idx) => (
            <span
              key={idx}
              style={{ top: `${pct}%`, borderColor: idx < 2 ? objColor : subColor }}
              className="absolute w-3 h-3 rounded-full bg-[#06143A] border-2 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
            />
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.56, ease: EASE }}
            className="absolute top-1/2 -translate-y-1/2 z-30 flex items-center justify-center"
          >
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[62px] h-[62px] rounded-full border border-dashed border-[#FFC93C]/75"
            />
            <HexCrest size={50} fill="#071844" stroke={GOLD}>
              <Zap className="w-6 h-6" style={{ color: GOLD }} />
            </HexCrest>
          </motion.div>
        </div>

        {/* CÁNH PHẢI: CHỦ QUAN */}
        <div className="flex flex-col">
          <motion.div {...fadeX(0.22, 24)} className="flex items-center mb-2.5 shrink-0">
            <div
              className="flex-1 pl-8 pr-7 py-2 flex items-center justify-between"
              style={{
                background: `linear-gradient(270deg, ${subColor} 0%, rgba(255,201,60,0.24) 100%)`,
                clipPath: 'polygon(18px 0, 100% 0, 100% 100%, 18px 100%, 0 50%)'
              }}
            >
              <span className="font-head text-[15px] font-black tracking-widest text-white">04</span>
              <span className="font-head text-[21px] font-black uppercase tracking-[0.08em]" style={{ color: NAVY_TEXT }}>
                Chủ quan
              </span>
            </div>
            <div className="relative z-20 -ml-4">
              <HexCrest size={50} fill={subColor}>
                <Landmark className="w-6 h-6" style={{ color: NAVY_TEXT }} />
              </HexCrest>
            </div>
          </motion.div>

          <div className="flex-1 flex flex-col justify-between gap-3">
            {causes.subjective.map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <motion.div
                  key={i}
                  {...fadeX(0.34 + i * 0.12, 24)}
                  className="relative flex items-center flex-1 min-h-0"
                >
                  <span
                    className="w-3 h-[2px] shrink-0"
                    style={{ background: `linear-gradient(270deg, ${subColor}, ${subColor}40)` }}
                  />

                  <PolyPanel
                    clip="polygon(15px 0, 100% 0, 100% 100%, 15px 100%, 0 50%)"
                    accent={subColor}
                    glowPos="100% 50%"
                    className="flex-1 h-full"
                    innerClass="pl-6 pr-8 py-2 flex items-center justify-between gap-3 h-full"
                  >
                    <ItemIcon className="w-[19px] h-[19px] text-[#FFC93C]/75 shrink-0" />
                    <p className="text-[18.2px] leading-[1.42] font-medium text-white flex-1">
                      {item.text}
                    </p>
                  </PolyPanel>

                  <div className="relative z-20 -ml-4">
                    <HexCrest size={42} fill="#081C4B" stroke={subColor}>
                      <span className="font-head text-[14.5px] font-black" style={{ color: GOLD }}>
                        0{i + 1}
                      </span>
                    </HexCrest>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Content>
    </div>
  );
}

// --- 13. MỐI LIÊN HỆ HẠN CHẾ – GIẢI PHÁP – KẾT QUẢ ---
function Slide12() {
  const heads = [
    {
      t: 'Hạn chế và vấn đề đặt ra',
      c: '#FF9F6B',
      clip: 'polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)'
    },
    {
      t: 'Giải pháp đề xuất',
      c: GOLD,
      clip: 'polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%, 16px 50%)'
    },
    {
      t: 'Kết quả kỳ vọng',
      c: '#4ADE80',
      clip: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 16px 50%)'
    }
  ];

  const rowClips = [
    'polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)',
    'polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%, 16px 50%)',
    'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 16px 50%)'
  ];

  const rowFills = [
    'linear-gradient(90deg, rgba(64, 20, 44, 0.9) 0%, rgba(12, 30, 78, 0.86) 100%)',
    'linear-gradient(90deg, rgba(46, 36, 16, 0.9) 0%, rgba(12, 34, 88, 0.88) 100%)',
    'linear-gradient(90deg, rgba(10, 48, 56, 0.9) 0%, rgba(10, 32, 82, 0.86) 100%)'
  ];

  const cols = 'grid-cols-[46px_minmax(0,1fr)_minmax(0,1.24fr)_minmax(0,1.15fr)] gap-2';

  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Mối liên hệ giữa hạn chế, giải pháp đề xuất và kết quả kỳ vọng tại VIB</SlideTitle>

      <Content className="flex flex-col gap-2">
        <motion.div {...fadeUp(0.16, 12)} className={`grid ${cols} items-center shrink-0`}>
          <div />
          {heads.map((h, i) => (
            <div
              key={h.t}
              className={`py-2.5 font-head text-[18px] font-black uppercase tracking-[0.03em] text-center shadow-md ${
                i > 0 ? 'pl-6 pr-4' : 'px-4'
              }`}
              style={{ background: h.c, color: NAVY_TEXT, clipPath: h.clip }}
            >
              {h.t}
            </div>
          ))}
        </motion.div>

        {linkage.map((row, r) => (
          <div key={r} className={`grid ${cols} items-stretch flex-1 min-h-0`}>
            <motion.div
              {...fadeX(0.28 + r * 0.12, -16)}
              className="flex items-center justify-center"
            >
              <HexCrest size={42} fill="#081C4B" stroke={GOLD}>
                <span className="font-head text-[15px] font-black" style={{ color: GOLD }}>
                  0{r + 1}
                </span>
              </HexCrest>
            </motion.div>

            {row.map((cell, c) => (
              <PolyPanel
                key={c}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.72, delay: 0.32 + r * 0.12 + c * 0.1, ease: EASE }}
                clip={rowClips[c]}
                accent={heads[c].c}
                fill={rowFills[c]}
                innerClass={`h-full flex items-center text-[17px] leading-[1.35] font-medium ${
                  c === 0 ? 'pl-4 pr-6' : c === 1 ? 'pl-7 pr-6 font-semibold text-amber-50' : 'pl-7 pr-5'
                }`}
              >
                {c === 0 && (
                  <span
                    className="w-[3.5px] self-stretch my-2 mr-3 rounded-full shrink-0"
                    style={{ background: heads[0].c }}
                  />
                )}
                <span className="flex-1">{cell}</span>
                {c === 1 && <ArrowRight className="w-4 h-4 text-[#FFC93C]/85 ml-2 shrink-0" />}
                {c === 2 && <CircleCheck className="w-4 h-4 text-[#4ADE80] ml-2 shrink-0" />}
              </PolyPanel>
            ))}
          </div>
        ))}
      </Content>
    </div>
  );
}

// --- 14. CẢM ƠN ---
function Slide13({ print }) {
  const [burstCount, setBurstCount] = useState(0);

  return (
    <div
      onClick={() => setBurstCount((c) => c + 1)}
      title="Nhấp chuột để bắn thêm pháo giấy chúc mừng!"
      className="w-full h-full relative text-white cursor-pointer"
    >
      {!print && <ConfettiCelebration burstTrigger={burstCount} />}

      <InstitutionHeader />

      <div
        className="pointer-events-none absolute left-1/2 top-[330px] -translate-x-1/2 -translate-y-1/2 w-[780px] h-[300px] rounded-full blur-[90px]"
        style={{ background: 'radial-gradient(circle, rgba(255,201,60,0.22) 0%, rgba(8,26,78,0) 75%)' }}
      />

      <div className="absolute left-0 right-0 top-[204px] flex flex-col items-center text-center z-20 px-12">
        <motion.div {...fadeUp(0.24, -10)} className="flex items-center gap-3 mb-4">
          <span className="w-20 h-[2px] rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
          <Sparkles className="w-5 h-5" style={{ color: GOLD }} />
          <span className="w-20 h-[2px] rounded-full" style={{ background: `linear-gradient(270deg, transparent, ${GOLD})` }} />
        </motion.div>

        <div className="overflow-hidden px-4 py-1">
          <motion.h1
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.05, delay: 0.34, ease: EASE }}
            className="font-head text-[60px] leading-[1.18] font-black tracking-[0.02em]"
            style={{
              color: GOLD,
              textShadow: '0 8px 28px rgba(4, 16, 54, 0.65), 0 2px 6px rgba(4, 16, 54, 0.55)'
            }}
          >
            CHÂN THÀNH CẢM ƠN
          </motion.h1>
        </div>

        <div className="overflow-hidden px-4 py-1">
          <motion.h2
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.05, delay: 0.54, ease: EASE }}
            className="font-head text-[54px] leading-[1.2] font-black tracking-[0.02em]"
            style={{
              color: GOLD,
              textShadow: '0 8px 28px rgba(4, 16, 54, 0.65), 0 2px 6px rgba(4, 16, 54, 0.55)'
            }}
          >
            QUÝ HỘI ĐỒNG ĐÃ LẮNG NGHE!
          </motion.h2>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.05, delay: 0.78, ease: EASE }}
          className="mt-6 h-[3px] w-64 rounded-full"
          style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }}
        />

        <PolyPanel
          {...fadeUp(0.95, 18)}
          clip="polygon(18px 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 18px 100%, 0 50%)"
          accent={GOLD}
          className="mt-7"
          innerClass="px-9 py-3.5 flex items-center gap-3.5"
        >
          <GraduationCap className="w-6 h-6 shrink-0" style={{ color: GOLD }} />
          <span className="font-head text-[24px] font-bold text-white">
            Sinh viên thực hiện: <strong style={{ color: GOLD }}>Nguyễn Hoài Anh</strong>
          </span>
        </PolyPanel>
      </div>
    </div>
  );
}

// ============================================================================
// 7. APP – TRÌNH CHIẾU
// ============================================================================
export default function App() {
  const [[current, direction], setNav] = useState(() => {
    const h = parseInt(window.location.hash.replace('#', ''), 10);
    return [Number.isFinite(h) && h >= 1 && h <= slides.length ? h : 1, 1];
  });
  const [cardFlipped, setCardFlipped] = useState(false);
  const [replay, setReplay] = useState(0);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dockVisible, setDockVisible] = useState(true);
  const [printMount, setPrintMount] = useState(false);
  const [scale, setScale] = useState(1);

  const viewportRef = useRef(null);
  const wheelLockRef = useRef(false);
  const idleTimerRef = useRef(null);

  const total = slides.length;

  const goTo = useCallback(
    (t) => {
      setCardFlipped(false);
      setNav(([c]) => {
        const target = Math.max(1, Math.min(total, t));
        return [target, target >= c ? 1 : -1];
      });
    },
    [total]
  );

  const next = useCallback(() => {
    if (FLIP_SLIDES.has(current) && !cardFlipped) {
      setCardFlipped(true);
      return;
    }
    setCardFlipped(false);
    setNav(([c]) => (c < total ? [c + 1, 1] : [c, 1]));
  }, [current, cardFlipped, total]);

  const prev = useCallback(() => {
    if (FLIP_SLIDES.has(current) && cardFlipped) {
      setCardFlipped(false);
      return;
    }
    const prevSlide = Math.max(1, current - 1);
    setCardFlipped(FLIP_SLIDES.has(prevSlide));
    setNav(([c]) => (c > 1 ? [c - 1, -1] : [c, -1]));
  }, [current, cardFlipped]);

  const toggleCardFlip = useCallback(() => setCardFlipped((f) => !f), []);
  const replayAnim = useCallback(() => setReplay((r) => r + 1), []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }, []);

  const handlePrint = useCallback(() => {
    setPrintMount(true);
    setTimeout(() => window.print(), 1200);
  }, []);

  useEffect(() => {
    window.history.replaceState(null, '', `#${current}`);
  }, [current]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = (w, h) => setScale(Math.min((w - 16) / 1280, (h - 20) / 720));
    update(el.clientWidth, el.clientHeight);
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) update(e.contentRect.width, e.contentRect.height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const k = e.key;
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) {
        e.preventDefault();
        if (!showOverview) next();
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) {
        e.preventDefault();
        if (!showOverview) prev();
      } else if (k === 'Home') goTo(1);
      else if (k === 'End') goTo(total);
      else if (k.toLowerCase() === 'f') toggleFullscreen();
      else if (k.toLowerCase() === 'g') setShowOverview((v) => !v);
      else if (k.toLowerCase() === 'r') replayAnim();
      else if (k.toLowerCase() === 'l' && FLIP_SLIDES.has(current)) toggleCardFlip();
      else if (k === 'Escape') setShowOverview(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, goTo, total, showOverview, toggleFullscreen, replayAnim, current, toggleCardFlip]);

  useEffect(() => {
    const onWheel = (e) => {
      if (showOverview || wheelLockRef.current || Math.abs(e.deltaY) < 35) return;
      wheelLockRef.current = true;
      if (e.deltaY > 0) next();
      else prev();
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 850);
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [next, prev, showOverview]);

  useEffect(() => {
    const onMove = () => {
      setDockVisible(true);
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => setDockVisible(false), 2800);
    };
    onMove();
    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      clearTimeout(idleTimerRef.current);
    };
  }, []);

  const renderSlide = (n, print = false, printFace = 0) => {
    switch (n) {
      case 1:
        return <Slide01 />;
      case 2:
        return <Slide02 />;
      case 3:
        return <Slide03 />;
      case 4:
        return <Slide04 />;
      case 5:
        return <Slide05 />;
      case 6:
        return (
          <SlideBusinessResult
            flipped={cardFlipped}
            onToggleFlip={toggleCardFlip}
            print={print}
            printFace={printFace}
          />
        );
      case 7:
        return <Slide06 print={print} />;
      case 8:
        return <Slide07 print={print} />;
      case 9:
        return (
          <Slide08
            flipped={cardFlipped}
            onToggleFlip={toggleCardFlip}
            print={print}
            printFace={printFace}
          />
        );
      case 10:
        return <Slide09 />;
      case 11:
        return <Slide10 />;
      case 12:
        return <Slide11 />;
      case 13:
        return <Slide12 />;
      case 14:
        return <Slide13 print={print} />;
      default:
        return null;
    }
  };

  return (
    <div
      ref={viewportRef}
      className="h-screen w-full flex items-center justify-center relative overflow-hidden select-none bg-[#0A1A3F]"
    >
      <style>{`
        .font-head { font-family: 'Roboto', 'Be Vietnam Pro', sans-serif; }
        body { font-family: 'Be Vietnam Pro', 'Roboto', sans-serif; margin: 0; }
        .print-only { display: none; }
        @media print {
          @page { size: 1280px 720px; margin: 0; }
          html, body { margin: 0; padding: 0; background: #173F92 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          .print-page { width: 1280px; height: 720px; page-break-after: always; break-after: page; position: relative; overflow: hidden; }
        }
      `}</style>

      {/* SÂN KHẤU 16:9 */}
      <div className="no-print relative" style={{ width: 1280 * scale, height: 720 * scale }}>
        <div
          className="absolute top-0 left-0 origin-top-left overflow-hidden shadow-[0_35px_120px_rgba(0,0,0,0.6)]"
          style={{ width: 1280, height: 720, transform: `scale(${scale})` }}
        >
          <BrandStage slide={current} />

          <AnimatePresence>
            <motion.div
              key={`sheen-${current}-${replay}`}
              initial={{ x: -700, opacity: 0 }}
              animate={{ x: 1500, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
              className="absolute top-0 bottom-0 w-[420px] z-10 pointer-events-none"
              style={{
                background:
                  'linear-gradient(100deg, transparent 0%, rgba(255,255,255,0.09) 45%, rgba(255,215,90,0.12) 52%, transparent 100%)',
                transform: 'skewX(-12deg)',
                willChange: 'transform, opacity'
              }}
            />
          </AnimatePresence>

          <Chrome n={current} total={total} />

          {/* Thanh tiến trình vàng mảnh, chuẩn tỷ lệ slide và không đè lên dock/footer */}
          <div className="absolute left-0 right-0 bottom-0 h-[5px] bg-white/15 z-30 pointer-events-none">
            <motion.div
              initial={false}
              animate={{ scaleX: current / total }}
              transition={MORPH}
              className="h-full w-full origin-left"
              style={{
                background: `linear-gradient(90deg, ${GOLD_DEEP}, ${GOLD})`,
                boxShadow: '0 0 12px rgba(255, 201, 60, 0.5)',
                willChange: 'transform'
              }}
            />
          </div>

          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={`slide-${current}-${replay}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{ willChange: 'transform, opacity' }}
              className="absolute inset-0 z-20"
            >
              {renderSlide(current)}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* THANH ĐIỀU KHIỂN NỔI */}
      <div
        className={`no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          dockVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 hover:opacity-100 hover:translate-y-0'
        }`}
      >
        <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#0E2A63]/90 backdrop-blur-xl border border-white/20 shadow-[0_18px_45px_rgba(0,0,0,0.5)] text-white">
          <DockBtn onClick={prev} disabled={current === 1} title="Slide trước (←)">
            <ChevronLeft className="w-4 h-4" />
          </DockBtn>
          <div className="px-2 text-xs font-bold tabular-nums">
            <span style={{ color: GOLD }}>{String(current).padStart(2, '0')}</span>
            <span className="text-white/40 mx-1">/</span>
            <span>{total}</span>
          </div>
          <DockBtn onClick={next} disabled={current === total} title="Slide tiếp (→ / Space)">
            <ChevronRight className="w-4 h-4" />
          </DockBtn>
          <div className="w-px h-4 bg-white/20 mx-1" />
          <DockBtn onClick={replayAnim} title="Phát lại hiệu ứng (R)">
            <RefreshCw className="w-4 h-4" />
          </DockBtn>
          <DockBtn onClick={() => setShowOverview(true)} title="Xem tất cả slide (G)">
            <LayoutGrid className="w-4 h-4" />
          </DockBtn>
          <DockBtn onClick={toggleFullscreen} title="Toàn màn hình (F)">
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </DockBtn>
          <DockBtn onClick={handlePrint} title="Xuất PDF (in)">
            <Printer className="w-4 h-4" />
          </DockBtn>
        </div>
      </div>

      {/* TOÀN CẢNH SLIDE */}
      <AnimatePresence>
        {showOverview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="no-print fixed inset-0 z-50 bg-[#06122E]/85 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setShowOverview(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#123A8A] border border-white/20 rounded-2xl shadow-2xl max-w-5xl w-full p-7 max-h-[90vh] overflow-y-auto text-white"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/15">
                <div>
                  <h3 className="font-head text-xl font-bold">Danh sách {total} slide</h3>
                  <p className="text-[12px] text-white/60 mt-0.5">
                    ← / → / Space: chuyển slide • R: phát lại hiệu ứng • G: danh sách • F: toàn màn hình
                  </p>
                </div>
                <button
                  onClick={() => setShowOverview(false)}
                  className="p-2 rounded-full hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {slides.map((s) => {
                  const act = s.id === current;
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        goTo(s.id);
                        setShowOverview(false);
                      }}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer h-24 flex flex-col justify-between ${
                        act
                          ? 'border-[#FFC93C] bg-[#FFC93C]/15'
                          : 'border-white/15 bg-white/[0.06] hover:border-[#FFC93C]/60'
                      }`}
                    >
                      <span className="font-head font-black text-sm" style={{ color: GOLD }}>
                        {String(s.id).padStart(2, '0')}
                      </span>
                      <span className="font-head font-semibold text-[14px] leading-snug">{s.short}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BẢN IN PDF (in đủ cả 2 mặt của các slide có hiệu ứng lật 3D) */}
      {printMount && (
        <div className="print-only">
          {slides
            .flatMap((s) =>
              FLIP_SLIDES.has(s.id)
                ? [
                    { id: s.id, key: `${s.id}-a`, face: 0 },
                    { id: s.id, key: `${s.id}-b`, face: 1 }
                  ]
                : [{ id: s.id, key: String(s.id), face: 0 }]
            )
            .map((item) => (
              <div key={item.key} className="print-page">
                <BrandStage slide={item.id} animateBg={false} />
                <Chrome n={item.id} total={total} />
                <div className="absolute left-0 right-0 bottom-0 h-[5px] bg-white/15 z-30">
                  <div
                    className="h-full"
                    style={{
                      width: `${(item.id / total) * 100}%`,
                      background: `linear-gradient(90deg, ${GOLD_DEEP}, ${GOLD})`
                    }}
                  />
                </div>
                <div className="absolute inset-0 z-20">{renderSlide(item.id, true, item.face)}</div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

function Chrome({ n, total }) {
  return (
    <>
      <div className="absolute top-[24px] left-[40px] z-30 pointer-events-none">
        <HauiLogo />
      </div>
      {n !== 1 && n !== total && (
        <div className="absolute top-[30px] right-[34px] z-30 pointer-events-none font-head text-[15px] font-bold tracking-[0.18em] text-white/75">
          <span style={{ color: GOLD }}>{String(n).padStart(2, '0')}</span> / {total}
        </div>
      )}
      <div className="absolute bottom-[12px] right-[28px] z-30 pointer-events-none text-[11px] text-white/90">
        https://se.haui.edu.vn&nbsp;&nbsp;|&nbsp;&nbsp;© 2026 <strong>Hanoi University of Industry</strong> All rights reserved
      </div>
    </>
  );
}

function DockBtn({ children, ...props }) {
  return (
    <button
      {...props}
      className="p-2 rounded-full hover:bg-white/15 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
    >
      {children}
    </button>
  );
}