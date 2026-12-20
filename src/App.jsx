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
  ChevronsRight,
  Activity,
  Percent,
  Briefcase,
  Layers,
  House,
  SlidersHorizontal,
  ShieldAlert,
  Compass,
  Zap
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList
} from 'recharts';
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

const MORPH = { duration: 1.15, ease: [0.65, 0, 0.35, 1] };
const EASE = [0.22, 1, 0.36, 1];

const BACKDROP =
  'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1800&q=80';

const fadeUp = (delay = 0, y = 18) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE }
});

const fadeX = (delay = 0, x = -24) => ({
  initial: { opacity: 0, x },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.7, delay, ease: EASE }
});

// Định dạng số kiểu Việt Nam
const vnNum = (v) => Number(v).toLocaleString('vi-VN');
const vnPct = (v) => `${String(v).replace('.', ',')}%`;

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
// 2. DỮ LIỆU NỘI DUNG (đúng theo file YÊU CẦU PPT.docx)
// ============================================================================
const slides = [
  { id: 1, short: 'Trang bìa' },
  { id: 2, short: 'Đề tài & thông tin sinh viên' },
  { id: 3, short: 'Nội dung trình bày' },
  { id: 4, short: 'Lý do chọn đề tài' },
  { id: 5, short: 'Mục tiêu – Phương pháp – Phạm vi – Đối tượng' },
  { id: 6, short: 'Kết cấu đề tài' },
  { id: 7, short: 'Thứ nhất: Danh mục tín dụng' },
  { id: 8, short: 'Thứ hai: Nợ nhóm 5' },
  { id: 9, short: 'Thứ ba: Tỷ lệ nợ quá hạn & nợ xấu' },
  { id: 10, short: 'Thứ tư: Trích lập dự phòng' },
  { id: 11, short: 'Đánh giá chung thực trạng' },
  { id: 12, short: 'Nguyên nhân' },
  { id: 13, short: 'Hạn chế – Giải pháp – Kết quả kỳ vọng' },
  { id: 14, short: 'Cảm ơn' }
];

const topic = {
  title: 'Giải pháp hạn chế rủi ro tín dụng tại Ngân hàng TMCP Quốc Tế Việt Nam',
  info: [
    { icon: User, label: 'Sinh viên thực hiện', value: 'Nguyễn Hoài Anh' },
    { icon: Hash, label: 'Mã sinh viên', value: '2023607040' },
    { icon: Users, label: 'Lớp', value: '2023DHTCNH02' },
    { icon: GraduationCap, label: 'Giảng viên hướng dẫn', value: 'TS. Bùi Thị Thu Loan' }
  ]
};

const agenda = [
  { title: 'Lý do chọn đề tài', target: 4 },
  { title: 'Mục tiêu, phương pháp, phạm vi và đối tượng nghiên cứu', target: 5 },
  { title: 'Kết cấu đề tài', target: 6 },
  { title: 'Nội dung và kết quả nghiên cứu', target: 7 },
  { title: 'Đánh giá chung thực trạng', target: 11 },
  { title: 'Nguyên nhân', target: 12 },
  { title: 'Mối liên hệ giữa hạn chế, giải pháp đề xuất và kết quả kỳ vọng tại VIB', target: 13 }
];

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

// Thứ nhất – cơ cấu tín dụng (%)
const portfolioData = [
  { year: '2023', a: 84.4, b: 61.44 },
  { year: '2024', a: 78.57, b: 56.16 },
  { year: '2025', a: 69.81, b: 58.41 }
];

// Bảng chất lượng nợ (triệu đồng)
const debtTable = {
  n3: [2479317, 2305497, 2149202],
  n4: [3697136, 2670580, 2824185],
  n5: [2198138, 6397437, 6361298]
};
const debtGroupData = ['2023', '2024', '2025'].map((year, i) => ({
  year,
  n3: Math.round(debtTable.n3[i] / 1000),
  n4: Math.round(debtTable.n4[i] / 1000),
  n5: Math.round(debtTable.n5[i] / 1000),
  raw3: debtTable.n3[i],
  raw4: debtTable.n4[i],
  raw5: debtTable.n5[i]
}));

// Thứ ba – tỷ lệ (%)
const ratioData = [
  { year: '2023', qh: 8.71, xau: 3.14 },
  { year: '2024', qh: 6.82, xau: 3.51 },
  { year: '2025', qh: 5.36, xau: 2.97 }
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
// 3. KỊCH BẢN MORPH CỦA VÒNG BIỂU TƯỢNG HaUI (luôn mounted – GIỮ NGUYÊN BACKGROUND)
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
  2: { x: 560, y: 10, scale: 1.08, rotate: 40, opacity: 1, disc: 0.16 },
  3: { x: -390, y: 20, scale: 0.92, rotate: 100, opacity: 1, disc: 0.62 },
  4: corner(160),
  5: corner(200, { x: 640, y: -330, scale: 0.55 }),
  6: { x: -400, y: 40, scale: 0.86, rotate: 260, opacity: 1, disc: 0.62 },
  7: corner(320),
  8: corner(365),
  9: corner(410),
  10: corner(455),
  11: corner(500),
  12: corner(545),
  13: corner(590, { x: 640, y: -330, scale: 0.55 }),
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
      style={{ left: 640, top: 360, width: 0, height: 0 }}
    >
      {/* Đĩa tâm (đậm dần khi cần đặt chữ vào giữa) */}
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

      {/* Quỹ đạo mảnh quay liên tục */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        className="absolute"
        style={{ width: 760, height: 760, marginLeft: -380, marginTop: -380 }}
      >
        <svg viewBox="0 0 760 760" width="760" height="760">
          <circle cx="380" cy="380" r="372" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" strokeDasharray="3 12" />
          <circle cx="380" cy="380" r="372" fill="none" stroke={GOLD} strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" strokeDasharray="120 2217" />
          <circle cx="380" cy="380" r="372" fill="none" stroke={GOLD} strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" strokeDasharray="40 2297" strokeDashoffset="-1100" />
        </svg>
      </motion.div>

      {/* Vòng phân đoạn kiểu biểu tượng HaUI (ngôi sao + nguyên tử) */}
      <motion.div
        initial={false}
        animate={{ rotate: preset.rotate }}
        transition={MORPH}
        className="absolute"
        style={{ width: 700, height: 700, marginLeft: -350, marginTop: -350 }}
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
// 4. SÂN KHẤU NỀN (luôn mounted – GIỮ NGUYÊN 100%)
// ============================================================================
function BrandStage({ slide, animateBg = true }) {
  const preset = ringPresets[slide] || ringPresets[1];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Nền xanh sáng theo template */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #2A5CC0 0%, #1E4DAA 45%, #173F92 100%)' }}
      />
      {/* Ảnh toà nhà mờ (ken burns) */}
      <motion.img
        src={BACKDROP}
        alt=""
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        animate={animateBg ? { scale: [1.04, 1.1, 1.04], x: [0, -18, 0] } : undefined}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.2, mixBlendMode: 'luminosity', filter: 'grayscale(1) contrast(1.1)' }}
      />
      {/* Phủ màu xanh + ánh sáng góc trái trên */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(1100px 640px at 15% 0%, rgba(80,140,255,0.28) 0%, rgba(30,77,170,0) 60%), linear-gradient(180deg, rgba(23,63,146,0) 55%, rgba(14,44,110,0.55) 100%)'
        }}
      />
      {/* Lưới chấm tinh tế */}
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
// 5. THÀNH PHẦN HÌNH HỌC & KHUNG ĐA GIÁC HIỆN ĐẠI (thay thế các ô chữ nhật đơn điệu)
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
      {...fadeUp(0.1, -14)}
      className="absolute top-[34px] left-0 right-0 text-center font-head text-white text-[27px] leading-[1.42] tracking-wide"
    >
      <div>BỘ CÔNG THƯƠNG</div>
      <div>ĐẠI HỌC CÔNG NGHIỆP HÀ NỘI</div>
    </motion.div>
  );
}

function SlideTitle({ children }) {
  const isLong = typeof children === 'string' && children.length > 52;
  return (
    <div className="absolute left-10 top-[84px] right-[130px] flex items-stretch gap-4">
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
        className="w-[6px] rounded-full origin-top shrink-0"
        style={{ background: `linear-gradient(${GOLD}, ${GOLD_DEEP})` }}
      />
      <motion.h2
        {...fadeX(0.12)}
        className={`font-head ${
          isLong ? 'text-[28px]' : 'text-[32px]'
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
      style={{ position: 'absolute', left: 40, right: 40, top: 146, bottom: 46 }}
    >
      {children}
    </div>
  );
}

// Huy hiệu lục giác Vector sắc nét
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

// Khung đa giác vát góc (Chamfer / Chevron) với viền phát sáng 1.5px và nền kính navy đậm tương phản cao
function PolyPanel({
  clip = 'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 14px 100%, 0 calc(100% - 14px))',
  accent = GOLD,
  fill = 'linear-gradient(135deg, rgba(6, 20, 58, 0.86) 0%, rgba(15, 44, 110, 0.68) 100%)',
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
      className={`relative p-[1.5px] backdrop-blur-md min-w-0 ${className}`}
      style={{
        clipPath: clip,
        background: `linear-gradient(135deg, ${accent}CC 0%, rgba(255,255,255,0.22) 50%, ${accent}55 100%)`,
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

function FindingAside({ num, label, text }) {
  return (
    <div className="w-[304px] shrink-0 flex flex-col justify-center">
      <PolyPanel
        {...fadeUp(0.14, 22)}
        clip="polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 20px 100%, 0 calc(100% - 20px))"
        accent={GOLD}
        innerClass="px-6 py-7 flex flex-col justify-center"
      >
        {/* Góc trang trí kỹ thuật */}
        <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#FFC93C]/70" />
        <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#FFC93C]/70" />

        <div
          className="font-head text-[104px] leading-none font-black select-none"
          style={{ WebkitTextStroke: `2px ${GOLD}`, color: 'rgba(255,201,60,0.08)' }}
        >
          {num}
        </div>
        <div
          className="mt-2 inline-flex self-start items-center gap-2 px-4 py-1 text-[13px] font-extrabold tracking-[0.18em] uppercase"
          style={{
            background: GOLD,
            color: NAVY_TEXT,
            clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)'
          }}
        >
          {label}
        </div>
        <p className="font-head mt-4 text-[25px] leading-[1.32] font-bold text-white">{text}</p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
          className="mt-5 h-[3px] w-28 origin-left rounded-full"
          style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }}
        />
      </PolyPanel>
    </div>
  );
}

function WhiteCard({ children, className = '', delay = 0.2 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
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
    <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-slate-700">
      {line ? (
        <span className="w-6 h-[4px] rounded-full" style={{ background: color }} />
      ) : (
        <span className="w-3.5 h-3.5 rounded-[3px]" style={{ background: color }} />
      )}
      {label}
    </span>
  );
}

function ChartTip({ active, payload, label, render }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-xl bg-[#0E2A63] text-white px-4 py-3 shadow-2xl border border-white/15 min-w-[220px]">
      <div className="text-[12px] font-bold tracking-[0.16em] text-[#FFC93C] mb-1.5">NĂM {label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center justify-between gap-4 text-[13px] py-0.5">
          <span className="flex items-center gap-2 text-white/85">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color || p.stroke }} />
            {p.name}
          </span>
          <span className="font-bold">{render(p)}</span>
        </div>
      ))}
    </div>
  );
}

const axisTick = { fill: '#334155', fontSize: 15, fontWeight: 600 };
const yTick = { fill: '#64748B', fontSize: 13 };

// ============================================================================
// 6. CÁC SLIDE (THIẾT KẾ ĐA DẠNG HÌNH KHỐI – NỘI DUNG GIỮ NGUYÊN 100%)
// ============================================================================

// --- 01. TRANG BÌA ---
function Slide01() {
  return (
    <div className="w-full h-full relative text-white">
      <InstitutionHeader />
      <div className="absolute left-[78px] top-[222px] flex items-stretch gap-6">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          className="w-[7px] rounded-full origin-top"
          style={{ background: GOLD }}
        />
        <div className="py-5">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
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
              transition={{ duration: 0.9, delay: 0.62, ease: EASE }}
              className="font-head text-[42px] leading-[1.2] font-normal tracking-[0.01em]"
            >
              NGÀNH TÀI CHÍNH - NGÂN HÀNG
            </motion.p>
          </div>
        </div>
      </div>
      <motion.p
        {...fadeUp(0.95)}
        className="absolute right-[92px] top-[436px] font-head italic text-[24px] text-white/95"
      >
        Hà Nội, ngày 22 tháng 05 năm 2026
      </motion.p>
    </div>
  );
}

// --- 02. ĐỀ TÀI & THÔNG TIN SINH VIÊN (Thẻ hồ sơ vát góc + huy hiệu lục giác) ---
function Slide02() {
  return (
    <div className="w-full h-full relative text-white">
      <div className="absolute left-[78px] top-[110px] w-[900px]">
        <motion.div
          {...fadeUp(0.1)}
          className="inline-flex items-center gap-2.5 pl-4 pr-6 py-1.5 text-[15px] font-extrabold tracking-[0.22em] uppercase shadow-lg"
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
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="w-[7px] rounded-full origin-top shrink-0"
            style={{ background: GOLD }}
          />
          <motion.h1
            {...fadeX(0.3, -30)}
            className="font-head text-[41px] leading-[1.22] font-bold uppercase drop-shadow-[0_6px_24px_rgba(0,0,0,0.34)]"
            style={{ color: GOLD }}
          >
            {topic.title}
          </motion.h1>
        </div>
      </div>

      {/* 4 Thẻ hồ sơ vát chéo 2 đầu sang trọng */}
      <div className="absolute left-[78px] top-[392px] w-[890px] grid grid-cols-2 gap-4">
        {topic.info.map((it, i) => {
          const Icon = it.icon;
          return (
            <PolyPanel
              key={it.label}
              {...fadeUp(0.46 + i * 0.1, 22)}
              clip="polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 16px 100%, 0 calc(100% - 16px))"
              accent={GOLD}
              innerClass="px-5 py-4 flex items-center gap-4"
            >
              {/* Dải chéo vàng trang trí góc phải */}
              <span
                className="pointer-events-none absolute right-0 top-0 w-16 h-full opacity-15"
                style={{
                  background: `linear-gradient(135deg, transparent 45%, ${GOLD} 100%)`
                }}
              />
              <HexCrest size={52} fill={GOLD}>
                <Icon className="w-6 h-6" style={{ color: NAVY_TEXT }} />
              </HexCrest>
              <div className="min-w-0 flex-1">
                <div className="text-[13.5px] uppercase tracking-[0.12em] text-amber-200/85 font-semibold">
                  {it.label}
                </div>
                <div className="font-head text-[22px] font-bold text-white leading-tight mt-1 truncate">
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

// --- 03. NỘI DUNG TRÌNH BÀY (Dải Chevron uốn cong ôm theo quỹ đạo vòng HaUI) ---
function Slide03({ onJump }) {
  const arcOffsets = [0, 22, 36, 44, 36, 22, 0];
  return (
    <div className="w-full h-full relative text-white">
      {/* Tâm vòng HaUI tại x=250, y=380 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
        className="absolute flex flex-col items-center justify-center text-center"
        style={{ left: 250 - 160, top: 380 - 110, width: 320, height: 220 }}
      >
        <div className="w-14 h-[2px] mb-3 rounded-full" style={{ background: GOLD }} />
        <div className="font-head text-[46px] leading-[1.05] font-black" style={{ color: GOLD }}>
          NỘI DUNG
        </div>
        <div className="font-head text-[30px] leading-tight font-bold tracking-[0.12em] mt-1">TRÌNH BÀY</div>
        <div className="w-14 h-[2px] mt-3 rounded-full" style={{ background: GOLD }} />
      </motion.div>

      {/* Đường cung quỹ đạo mảnh nối 7 mục */}
      <svg
        viewBox="0 0 120 560"
        className="pointer-events-none absolute left-[535px] top-[96px] w-[120px] h-[560px] opacity-45"
      >
        <path
          d="M 28 32 Q 108 280 28 528"
          fill="none"
          stroke={GOLD}
          strokeWidth="2"
          strokeDasharray="5 7"
        />
      </svg>

      <div className="absolute left-[545px] right-[44px] top-[92px] bottom-[54px] flex flex-col justify-between">
        {agenda.map((a, i) => (
          <motion.button
            key={a.title}
            {...fadeX(0.2 + i * 0.075, 42)}
            whileHover={{ x: 10 }}
            onClick={() => onJump(a.target)}
            style={{ marginLeft: arcOffsets[i] }}
            className="group relative flex items-center text-left cursor-pointer"
          >
            {/* Huy hiệu số lục giác nằm đè lên cạnh trái của thanh chevron */}
            <div className="relative z-20 -mr-5">
              <HexCrest size={54} fill={GOLD}>
                <span className="font-head text-[19px] font-black" style={{ color: NAVY_TEXT }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </HexCrest>
            </div>

            <div
              className="flex-1 p-[1.5px] transition-transform"
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 0 100%)',
                background:
                  'linear-gradient(90deg, rgba(255,201,60,0.85) 0%, rgba(255,255,255,0.28) 55%, rgba(255,201,60,0.55) 100%)'
              }}
            >
              <div
                className="flex items-center gap-3 pl-8 pr-6 py-[12px] transition-colors bg-[#071844]/85 group-hover:bg-[#0D2A6E]/95"
                style={{
                  clipPath:
                    'polygon(0 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 0 100%)'
                }}
              >
                <span className="font-head text-[18.5px] font-semibold leading-snug text-white group-hover:text-[#FFE082] transition-colors flex-1">
                  {a.title}
                </span>
                <ChevronsRight className="w-5 h-5 text-[#FFC93C]/65 group-hover:text-[#FFC93C] group-hover:translate-x-1 transition-all shrink-0" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// --- 04. LÝ DO CHỌN ĐỀ TÀI (Ma trận 4 Cánh Quạt Khóa Tâm La Bàn – Interlocking Pinwheel) ---
function Slide04() {
  // 4 góc vát chéo ôm quanh tâm la bàn ở chính giữa sân khấu
  const quadrantClips = [
    // Top-Left: vát góc dưới-phải ôm tâm + vát nhẹ góc trên-trái
    'polygon(18px 0, 100% 0, 100% calc(100% - 46px), calc(100% - 46px) 100%, 0 100%, 0 18px)',
    // Top-Right: vát góc dưới-trái ôm tâm + vát nhẹ góc trên-phải
    'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 46px 100%, 0 calc(100% - 46px))',
    // Bottom-Left: vát góc trên-phải ôm tâm + vát nhẹ góc dưới-trái
    'polygon(0 0, calc(100% - 46px) 0, 100% 46px, 100% 100%, 18px 100%, 0 calc(100% - 18px))',
    // Bottom-Right: vát góc trên-trái ôm tâm + vát nhẹ góc dưới-phải
    'polygon(46px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 46px)'
  ];
  const glowPositions = ['100% 100%', '0% 100%', '100% 0%', '0% 0%'];

  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Lý do chọn đề tài</SlideTitle>

      <Content>
        {/* 4 đường tia sáng mảnh tỏa ra từ tâm */}
        <div className="pointer-events-none absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#FFC93C]/45 to-transparent" />
        <div className="pointer-events-none absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#FFC93C]/45 to-transparent" />

        <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-6">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            const isAlert = i === 3;
            const accent = isAlert ? '#FF8A5B' : i === 1 ? '#7CC4FF' : i === 2 ? '#5EEAD4' : GOLD;
            const isRight = i % 2 === 1;
            const isBottom = i >= 2;

            return (
              <PolyPanel
                key={i}
                {...fadeUp(0.2 + i * 0.11, 24)}
                clip={quadrantClips[i]}
                accent={accent}
                glowPos={glowPositions[i]}
                fill={
                  isAlert
                    ? 'linear-gradient(135deg, rgba(44, 16, 48, 0.86) 0%, rgba(12, 34, 88, 0.78) 100%)'
                    : 'linear-gradient(135deg, rgba(6, 20, 58, 0.86) 0%, rgba(15, 44, 110, 0.68) 100%)'
                }
                innerClass="px-7 py-5 flex flex-col justify-between"
              >
                {/* Hàng tiêu đề thẻ: tránh góc vát tâm (góc trên-phải thẻ 03 & góc trên-trái thẻ 04) */}
                <div
                  className={`flex items-center gap-3.5 ${
                    isBottom && isRight ? 'pl-6' : isBottom && !isRight ? 'pr-6' : ''
                  }`}
                >
                  <HexCrest size={46} fill={accent}>
                    <Icon className="w-5 h-5" style={{ color: NAVY_TEXT }} />
                  </HexCrest>
                  <div
                    className="h-[2px] flex-1 rounded-full"
                    style={{ background: `linear-gradient(90deg, ${accent}99, transparent)` }}
                  />
                  <span
                    className="font-head text-[34px] leading-none font-black select-none"
                    style={{ WebkitTextStroke: `1.5px ${accent}`, color: `${accent}1F` }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Nội dung giữ nguyên 100%, căn thẳng hàng, tránh nhẹ góc dưới gần tâm của thẻ 01 & 02 */}
                <p
                  className={`text-[17px] leading-[1.56] text-white/95 my-auto pt-1 ${
                    !isBottom && !isRight ? 'pr-6' : !isBottom && isRight ? 'pl-4' : ''
                  }`}
                >
                  <Rich text={r.text} strongClass="text-[#FFC93C] font-extrabold underline decoration-[#FF8A5B]/70 underline-offset-4" />
                </p>
              </PolyPanel>
            );
          })}
        </div>

        {/* Nút Khóa Tâm La Bàn ở giao điểm 4 cánh */}
        <motion.div
          initial={{ opacity: 0, scale: 0.4, rotate: -60 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.85, delay: 0.55, ease: EASE }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[92px] h-[92px] rounded-full border border-dashed border-[#FFC93C]/70"
          />
          <div
            className="w-[68px] h-[68px] rounded-full flex items-center justify-center shadow-[0_0_36px_rgba(255,201,60,0.45)]"
            style={{
              background: 'radial-gradient(circle, #102C6E 0%, #06143A 100%)',
              boxShadow: `0 0 0 2.5px ${GOLD}, 0 12px 30px rgba(0,0,0,0.6)`
            }}
          >
            <Compass className="w-8 h-8" style={{ color: GOLD }} />
          </div>
        </motion.div>
      </Content>
    </div>
  );
}

// --- 05. MỤC TIÊU, PHƯƠNG PHÁP, PHẠM VI, ĐỐI TƯỢNG (Bản thiết kế 3 phân khu bất đối xứng) ---
function SectionRibbon({ icon: Icon, title, color = GOLD }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="inline-flex items-center gap-2.5 pl-3.5 pr-6 py-1.5 shadow-md"
        style={{
          background: color,
          color: NAVY_TEXT,
          clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)'
        }}
      >
        <Icon className="w-4 h-4 shrink-0" />
        <span className="font-head text-[15.5px] font-black uppercase tracking-[0.08em]">{title}</span>
      </div>
      <div
        className="h-[2px] flex-1 rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}AA, transparent)` }}
      />
    </div>
  );
}

function Slide05() {
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Mục tiêu, phương pháp, phạm vi và đối tượng nghiên cứu</SlideTitle>

      <Content className="flex flex-col justify-between gap-4">
        {/* TẦNG TRÊN: Cột trái = Lộ trình 3 Mục tiêu | Cột phải = Tổ hợp Phương pháp */}
        <div className="grid grid-cols-[1.05fr_0.95fr] gap-7 flex-1 min-h-0">
          {/* TRÁI: Mục tiêu nghiên cứu dạng Trục Timeline 3 Cột Mốc (không bọc khung chữ nhật lớn) */}
          <div className="flex flex-col">
            <motion.div {...fadeX(0.15, -20)}>
              <SectionRibbon icon={Target} title="Mục tiêu nghiên cứu" color={GOLD} />
            </motion.div>

            <div className="relative flex-1 flex flex-col justify-between pl-5 mt-3">
              {/* Trục dọc phát sáng */}
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.85, delay: 0.25, ease: EASE }}
                className="absolute left-[22px] top-6 bottom-6 w-[2.5px] origin-top"
                style={{ background: `linear-gradient(180deg, ${GOLD}, rgba(255,201,60,0.2))` }}
              />

              {research.objectives.map((o, i) => (
                <motion.div
                  key={i}
                  {...fadeX(0.28 + i * 0.11, -24)}
                  className="relative flex items-center gap-3.5"
                >
                  <div className="relative z-10 -ml-[18px]">
                    <HexCrest size={42} fill={GOLD}>
                      <span className="font-head text-[15px] font-black" style={{ color: NAVY_TEXT }}>
                        0{i + 1}
                      </span>
                    </HexCrest>
                  </div>

                  <PolyPanel
                    clip="polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"
                    accent={GOLD}
                    className="flex-1"
                    innerClass="px-5 py-4"
                  >
                    <p className="text-[15.5px] leading-[1.48] text-white/95">{o}</p>
                  </PolyPanel>
                </motion.div>
              ))}
            </div>
          </div>

          {/* PHẢI: Phương pháp nghiên cứu (Thẻ nguồn dữ liệu vát góc + 3 thanh Chevron bậc thang) */}
          <div className="flex flex-col">
            <motion.div {...fadeX(0.2, 20)}>
              <SectionRibbon icon={FlaskConical} title="Phương pháp nghiên cứu" color="#7CC4FF" />
            </motion.div>

            <div className="flex-1 flex flex-col justify-between mt-3">
              {/* Khối Dữ liệu sử dụng */}
              <PolyPanel
                {...fadeUp(0.3, 18)}
                clip="polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 14px 100%, 0 calc(100% - 14px))"
                accent="#7CC4FF"
                innerClass="px-4 py-3.5 flex items-start gap-3.5"
              >
                <HexCrest size={42} fill="#7CC4FF">
                  <Database className="w-[18px] h-[18px]" style={{ color: NAVY_TEXT }} />
                </HexCrest>
                <p className="text-[15.2px] leading-[1.5] text-white/95">
                  <strong className="text-[#7CC4FF]">Dữ liệu sử dụng:</strong> {research.data}
                </p>
              </PolyPanel>

              <motion.p
                {...fadeUp(0.42, 10)}
                className="text-[15px] font-medium text-sky-100/95 pl-1 my-1"
              >
                {research.methodsIntro}
              </motion.p>

              {/* 3 Thanh Chevron xếp bậc thang */}
              <div className="flex flex-col gap-2">
                {research.methods.map((m, i) => (
                  <PolyPanel
                    key={m}
                    {...fadeX(0.48 + i * 0.1, 26)}
                    style={{ marginLeft: i * 16 }}
                    clip="polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)"
                    accent="#7CC4FF"
                    innerClass="pl-4 pr-6 py-2.5 flex items-center gap-3"
                  >
                    <span
                      className="w-6 h-6 rotate-45 rounded-[4px] flex items-center justify-center shrink-0 ml-1"
                      style={{ background: '#7CC4FF', color: NAVY_TEXT }}
                    >
                      <span className="-rotate-45 font-head text-[11px] font-black">{i + 1}</span>
                    </span>
                    <span className="font-head text-[16px] font-semibold text-white flex-1">{m}</span>
                    <CircleCheck className="w-4 h-4 text-[#7CC4FF] shrink-0" />
                  </PolyPanel>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* TẦNG DƯỚI: Thanh Dock Ngang Đôi (Phạm vi nghiên cứu + Đối tượng nghiên cứu) */}
        <div className="grid grid-cols-[1.35fr_0.85fr] gap-7 h-[116px] shrink-0">
          {/* Phạm vi nghiên cứu: Thanh Ticket Kép */}
          <PolyPanel
            {...fadeUp(0.6, 20)}
            clip="polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)"
            accent="#FFB4A2"
            innerClass="flex items-stretch h-full"
          >
            {/* Nhãn dọc bên trái */}
            <div
              className="px-5 flex flex-col justify-center gap-1 shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(255,180,162,0.25), rgba(255,180,162,0.06))',
                borderRight: '1px dashed rgba(255,180,162,0.4)'
              }}
            >
              <div className="flex items-center gap-2 text-[#FFB4A2]">
                <MapPin className="w-5 h-5" />
                <span className="font-head text-[15px] font-black uppercase tracking-[0.08em]">
                  Phạm vi
                  <br />
                  nghiên cứu
                </span>
              </div>
            </div>

            {/* 2 Khoang Không gian | Thời gian */}
            <div className="flex-1 grid grid-cols-2 divide-x divide-white/15">
              {research.scope.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="px-4 flex items-center gap-3">
                    <HexCrest size={40} fill="rgba(255,180,162,0.2)" stroke="#FFB4A2">
                      <Icon className="w-[18px] h-[18px] text-[#FFB4A2]" />
                    </HexCrest>
                    <div className="min-w-0">
                      <div className="text-[13px] text-white/70 font-medium">{s.label}</div>
                      <div className="font-head text-[17.5px] font-bold text-white mt-0.5 whitespace-nowrap">{s.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </PolyPanel>

          {/* Đối tượng nghiên cứu: Biểu trưng Tâm Ngắm Nổi Bật */}
          <PolyPanel
            {...fadeUp(0.68, 20)}
            clip="polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px))"
            accent="#5EEAD4"
            glowPos="100% 50%"
            innerClass="px-6 flex items-center gap-4 h-full"
          >
            {/* Vòng tròn đồng tâm mờ trang trí góc phải */}
            <div className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 w-36 h-36 rounded-full border border-[#5EEAD4]/20" />
            <div className="pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-[#5EEAD4]/25" />

            <HexCrest size={52} fill="#5EEAD4">
              <Crosshair className="w-6 h-6" style={{ color: NAVY_TEXT }} />
            </HexCrest>
            <div className="relative z-10">
              <div className="font-head text-[13.5px] font-black uppercase tracking-[0.14em] text-[#5EEAD4]">
                Đối tượng nghiên cứu
              </div>
              <div className="font-head text-[22px] font-extrabold text-white mt-1 leading-snug">
                {research.subject}
              </div>
            </div>
          </PolyPanel>
        </div>
      </Content>
    </div>
  );
}

// --- 06. KẾT CẤU ĐỀ TÀI (3 Đại Kỳ Chevron Bậc Thang Ôm Vòng HaUI) ---
function Slide06() {
  const stepMargins = [0, 28, 56];
  return (
    <div className="w-full h-full relative text-white">
      {/* Tâm vòng tại x=240, y=400 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
        className="absolute flex flex-col items-center justify-center text-center"
        style={{ left: 240 - 150, top: 400 - 100, width: 300, height: 200 }}
      >
        <div className="w-14 h-[2px] mb-3 rounded-full" style={{ background: GOLD }} />
        <div className="font-head text-[44px] leading-[1.05] font-black" style={{ color: GOLD }}>
          KẾT CẤU
        </div>
        <div className="font-head text-[34px] leading-tight font-bold tracking-[0.1em] mt-1">ĐỀ TÀI</div>
        <div className="w-14 h-[2px] mt-3 rounded-full" style={{ background: GOLD }} />
      </motion.div>

      <div className="absolute left-[535px] right-[48px] top-[106px] bottom-[68px] flex flex-col justify-center gap-7">
        {chapters.map((c, i) => (
          <motion.div
            key={c.num}
            {...fadeX(0.32 + i * 0.14, 44)}
            style={{ marginLeft: stepMargins[i] }}
            className="relative flex items-center"
          >
            {/* Huy hiệu lục giác Vàng lớn đè lên cạnh trái */}
            <div className="relative z-20 -mr-7">
              <HexCrest size={74} fill={GOLD}>
                <span className="font-head text-[28px] font-black" style={{ color: NAVY_TEXT }}>
                  0{i + 1}
                </span>
              </HexCrest>
            </div>

            <PolyPanel
              clip="polygon(0 0, calc(100% - 24px) 0, 100% 50%, calc(100% - 24px) 100%, 0 100%)"
              accent={GOLD}
              className="flex-1"
              innerClass="pl-11 pr-10 py-5 flex items-center justify-between gap-4"
            >
              <div>
                <span
                  className="inline-block px-3 py-0.5 text-[13px] font-black tracking-[0.2em] uppercase mb-1.5"
                  style={{
                    background: 'rgba(255,201,60,0.2)',
                    color: GOLD,
                    borderLeft: `3px solid ${GOLD}`
                  }}
                >
                  {c.num}
                </span>
                <div className="font-head text-[21.5px] font-semibold leading-[1.35] text-white">
                  {c.text}
                </div>
              </div>

              {/* Chữ số La Mã chìm nghệ thuật bên phải */}
              <span
                className="font-head text-[56px] leading-none font-black select-none shrink-0"
                style={{ WebkitTextStroke: '1.5px rgba(255,201,60,0.28)', color: 'transparent' }}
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

// --- 07. THỨ NHẤT – DANH MỤC TÍN DỤNG ---
function Slide07({ print }) {
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Nội dung và kết quả nghiên cứu</SlideTitle>
      <Content className="flex gap-7">
        <FindingAside num="01" label="Thứ nhất" text="Danh mục tín dụng vẫn tập trung vào bán lẻ" />
        <WhiteCard className="flex-1 px-7 pt-6 pb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex gap-6">
              <LegendChip color={CH_BLUE} label="Cá nhân và hộ kinh doanh" />
              <LegendChip color={CH_ORANGE} label="Trung và dài hạn" />
            </div>
            <span className="text-[13px] text-slate-500 font-medium">Đơn vị: %</span>
          </div>
          <BarChart width={800} height={440} data={portfolioData} margin={{ top: 34, right: 10, left: -10, bottom: 0 }} barGap={10} barCategoryGap="24%">
            <defs>
              <linearGradient id="g7a" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1A8AD8" />
                <stop offset="100%" stopColor={CH_BLUE} />
              </linearGradient>
              <linearGradient id="g7b" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFB547" />
                <stop offset="100%" stopColor={CH_ORANGE} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="year" tick={axisTick} axisLine={{ stroke: '#CBD5E1' }} tickLine={false} />
            <YAxis domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} tick={yTick} axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fill: 'rgba(10,114,186,0.06)' }} content={<ChartTip render={(p) => vnPct(p.value)} />} />
            <Bar dataKey="a" name="Cá nhân và hộ kinh doanh" fill="url(#g7a)" radius={[8, 8, 0, 0]} isAnimationActive={!print} animationBegin={350} animationDuration={1100}>
              <LabelList dataKey="a" position="top" offset={10} formatter={vnPct} fill="#0F172A" fontSize={17} fontWeight={800} />
            </Bar>
            <Bar dataKey="b" name="Trung và dài hạn" fill="url(#g7b)" radius={[8, 8, 0, 0]} isAnimationActive={!print} animationBegin={600} animationDuration={1100}>
              <LabelList dataKey="b" position="top" offset={10} formatter={vnPct} fill="#0F172A" fontSize={17} fontWeight={800} />
            </Bar>
          </BarChart>
        </WhiteCard>
      </Content>
    </div>
  );
}

// --- 08. THỨ HAI – NỢ NHÓM 5 ---
function Slide08({ print }) {
  const raw = { n3: 'raw3', n4: 'raw4', n5: 'raw5' };
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Nội dung và kết quả nghiên cứu</SlideTitle>
      <Content className="flex gap-7">
        <FindingAside num="02" label="Thứ hai" text="Nợ nhóm 5 tăng mạnh so với năm 2023" />
        <WhiteCard className="flex-1 px-7 pt-6 pb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex gap-6">
              <LegendChip color={CH_BLUE} label="Nhóm 3" />
              <LegendChip color={CH_ORANGE} label="Nhóm 4" />
              <LegendChip color={CH_NAVY} label="Nhóm 5" />
            </div>
            <span className="text-[13px] text-slate-500 font-medium">Đơn vị: tỷ đồng</span>
          </div>
          <BarChart width={800} height={440} data={debtGroupData} margin={{ top: 34, right: 10, left: 0, bottom: 0 }} barGap={8} barCategoryGap="20%">
            <defs>
              <linearGradient id="g8n5" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#174F86" />
                <stop offset="100%" stopColor={CH_NAVY} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="year" tick={axisTick} axisLine={{ stroke: '#CBD5E1' }} tickLine={false} />
            <YAxis domain={[0, 7000]} ticks={[0, 1000, 2000, 3000, 4000, 5000, 6000, 7000]} tickFormatter={vnNum} tick={yTick} axisLine={false} tickLine={false} />
            <Tooltip
              cursor={{ fill: 'rgba(10,114,186,0.06)' }}
              content={<ChartTip render={(p) => `${vnNum(p.payload[raw[p.dataKey]])} tr.đ`} />}
            />
            <Bar dataKey="n3" name="Nhóm 3" fill={CH_BLUE} radius={[7, 7, 0, 0]} isAnimationActive={!print} animationBegin={300} animationDuration={1000}>
              <LabelList dataKey="n3" position="top" offset={9} formatter={vnNum} fill="#0F172A" fontSize={15} fontWeight={800} />
            </Bar>
            <Bar dataKey="n4" name="Nhóm 4" fill={CH_ORANGE} radius={[7, 7, 0, 0]} isAnimationActive={!print} animationBegin={500} animationDuration={1000}>
              <LabelList dataKey="n4" position="top" offset={9} formatter={vnNum} fill="#0F172A" fontSize={15} fontWeight={800} />
            </Bar>
            <Bar dataKey="n5" name="Nhóm 5" fill="url(#g8n5)" radius={[7, 7, 0, 0]} isAnimationActive={!print} animationBegin={750} animationDuration={1300}>
              <LabelList dataKey="n5" position="top" offset={9} formatter={vnNum} fill="#B91C1C" fontSize={16} fontWeight={900} />
            </Bar>
          </BarChart>
        </WhiteCard>
      </Content>
    </div>
  );
}

// --- 09. THỨ BA – TỶ LỆ NỢ QUÁ HẠN & NỢ XẤU ---
function Slide09({ print }) {
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Nội dung và kết quả nghiên cứu</SlideTitle>
      <Content className="flex gap-7">
        <FindingAside num="03" label="Thứ ba" text="Tỷ lệ nợ quá hạn và nợ xấu vẫn đáng chú ý" />
        <WhiteCard className="flex-1 px-7 pt-6 pb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex gap-6">
              <LegendChip color={CH_BLUE} label="Nợ quá hạn" line />
              <LegendChip color={CH_ORANGE} label="Nợ xấu" line />
            </div>
            <span className="text-[13px] text-slate-500 font-medium">Đơn vị: %</span>
          </div>
          <LineChart width={800} height={440} data={ratioData} margin={{ top: 40, right: 50, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="year" tick={axisTick} axisLine={{ stroke: '#CBD5E1' }} tickLine={false} padding={{ left: 50, right: 10 }} />
            <YAxis domain={[0, 10]} ticks={[0, 2, 4, 6, 8, 10]} tick={yTick} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTip render={(p) => vnPct(p.value)} />} />
            <Line type="monotone" dataKey="qh" name="Nợ quá hạn" stroke={CH_BLUE} strokeWidth={4.5} dot={{ r: 7, fill: '#fff', stroke: CH_BLUE, strokeWidth: 3.5 }} activeDot={{ r: 9 }} isAnimationActive={!print} animationBegin={300} animationDuration={1400}>
              <LabelList dataKey="qh" position="top" offset={16} formatter={vnPct} fill={CH_BLUE} fontSize={18} fontWeight={800} />
            </Line>
            <Line type="monotone" dataKey="xau" name="Nợ xấu" stroke={CH_ORANGE} strokeWidth={4.5} dot={{ r: 7, fill: '#fff', stroke: CH_ORANGE, strokeWidth: 3.5 }} activeDot={{ r: 9 }} isAnimationActive={!print} animationBegin={700} animationDuration={1400}>
              <LabelList dataKey="xau" position="top" offset={16} formatter={vnPct} fill="#C2410C" fontSize={18} fontWeight={800} />
            </Line>
          </LineChart>
        </WhiteCard>
      </Content>
    </div>
  );
}

// --- 10. THỨ TƯ – TRÍCH LẬP DỰ PHÒNG (BẢNG) ---
function Slide10() {
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Nội dung và kết quả nghiên cứu</SlideTitle>
      <Content className="flex gap-7">
        <FindingAside num="04" label="Thứ tư" text="Về tình hình trích lập dự phòng và khả năng bao phủ nợ xấu" />
        <WhiteCard className="flex-1 px-7 pt-6 pb-5 flex flex-col">
          <div className="text-center">
            <div className="font-head text-[17px] font-bold text-[#0E2A63] leading-snug">
              Bảng: Tình hình trích lập dự phòng và khả năng bù đắp nợ xấu tại VIB giai đoạn 2023–2025
            </div>
            <div className="text-[13px] italic text-slate-500 text-right mt-1">Đơn vị: Triệu đồng</div>
          </div>
          <div className="mt-2 rounded-xl overflow-hidden border border-slate-200 flex-1 flex flex-col">
            <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] text-white font-head font-bold text-[16px]" style={{ background: CH_BLUE }}>
              <div className="px-4 py-3">Chỉ tiêu</div>
              {['2023', '2024', '2025'].map((y) => (
                <div key={y} className="px-4 py-3 text-right">
                  {y}
                </div>
              ))}
            </div>
            <div className="flex-1 flex flex-col">
              {provisionRows.map((r, i) => (
                <motion.div
                  key={r.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.45 + i * 0.08, ease: EASE }}
                  className={`flex-1 grid grid-cols-[1.5fr_1fr_1fr_1fr] items-center text-[16px] border-t border-slate-200 ${
                    r.ratio ? 'bg-amber-50' : i % 2 ? 'bg-slate-50' : 'bg-white'
                  }`}
                >
                  <div className={`px-4 py-2 ${r.strong || r.ratio ? 'font-bold text-[#0E2A63]' : 'text-slate-700'}`}>{r.label}</div>
                  {r.v.map((v, j) => (
                    <div
                      key={j}
                      className={`px-4 py-2 text-right tabular-nums ${
                        r.ratio ? 'font-extrabold text-[#C2410C]' : r.strong ? 'font-bold text-[#0E2A63]' : 'text-slate-800'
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
      </Content>
    </div>
  );
}

// --- 11. ĐÁNH GIÁ CHUNG THỰC TRẠNG (Ma trận 2 Tầng x 3 Trụ Cột Vát Góc – hoàn toàn khác bố cục 2 ô cũ) ---
function AssessmentTier({ title, items, icon: Icon, color, baseDelay }) {
  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Thanh Dải Tiêu Đề Phân Tầng + Đường Mạch Kết Nối 3 Cột */}
      <motion.div {...fadeX(baseDelay, -22)} className="flex items-center gap-4 mb-3 shrink-0">
        <div
          className="inline-flex items-center gap-2.5 pl-4 pr-7 py-2 shadow-lg"
          style={{
            background: color,
            color: NAVY_TEXT,
            clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)'
          }}
        >
          <Icon className="w-5 h-5 shrink-0" />
          <span className="font-head text-[18px] font-black uppercase tracking-[0.06em]">{title}</span>
        </div>
        <div
          className="h-[2px] flex-1 rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}22)` }}
        />
      </motion.div>

      {/* 3 Trụ Cột Ngang Độc Lập */}
      <div className="grid grid-cols-3 gap-5 flex-1 min-h-0">
        {items.map((t, i) => (
          <PolyPanel
            key={i}
            {...fadeUp(baseDelay + 0.14 + i * 0.1, 22)}
            clip="polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 16px 100%, 0 calc(100% - 16px))"
            accent={color}
            innerClass="px-5 py-4 flex flex-col justify-between h-full"
          >
            {/* Thanh sáng đỉnh thẻ */}
            <span
              className="absolute top-0 left-6 w-16 h-[3.5px] rounded-b-full"
              style={{ background: color }}
            />

            {/* Số chìm nghệ thuật góc dưới phải */}
            <span
              className="pointer-events-none select-none absolute right-4 bottom-1 font-head text-[64px] leading-none font-black"
              style={{ WebkitTextStroke: `1.5px ${color}30`, color: 'transparent' }}
            >
              0{i + 1}
            </span>

            <div className="flex items-center gap-3">
              <HexCrest size={38} fill={color}>
                <span className="font-head text-[14px] font-black" style={{ color: NAVY_TEXT }}>
                  0{i + 1}
                </span>
              </HexCrest>
              <div
                className="h-[1.5px] w-12"
                style={{ background: `linear-gradient(90deg, ${color}AA, transparent)` }}
              />
            </div>

            <p className="relative z-10 text-[16px] leading-[1.5] text-white/95 my-auto pt-1.5">{t}</p>
          </PolyPanel>
        ))}
      </div>
    </div>
  );
}

function Slide11() {
  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Đánh giá chung thực trạng</SlideTitle>
      <Content className="flex flex-col gap-5">
        <AssessmentTier
          title="Kết quả đạt được"
          items={assessment.achieved}
          icon={CircleCheck}
          color="#4ADE80"
          baseDelay={0.15}
        />
        <AssessmentTier
          title="Hạn chế"
          items={assessment.limits}
          icon={CircleAlert}
          color="#FF9F6B"
          baseDelay={0.38}
        />
      </Content>
    </div>
  );
}

// --- 12. NGUYÊN NHÂN (Sơ Đồ Xương Cá / Đối Lưu 2 Cánh Hội Tụ Về Trục Giữa – Thay Bỏ Hoàn Toàn 2 Hộp Đơn Giản) ---
function Slide12() {
  const objColor = '#7CC4FF';
  const subColor = GOLD;

  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Nguyên nhân</SlideTitle>

      <Content className="grid grid-cols-[minmax(0,1fr)_72px_minmax(0,1fr)] items-stretch">
        {/* CÁNH TRÁI: KHÁCH QUAN (5 mũi tên đa giác hướng vào trục hội tụ) */}
        <div className="flex flex-col">
          {/* Đầu mục Khách quan dạng Cờ Chevron hướng vào tâm */}
          <motion.div {...fadeX(0.14, -26)} className="flex items-center mb-3 shrink-0">
            <div className="relative z-20 -mr-4">
              <HexCrest size={50} fill={objColor}>
                <Globe className="w-6 h-6" style={{ color: NAVY_TEXT }} />
              </HexCrest>
            </div>
            <div
              className="flex-1 pl-7 pr-8 py-2 flex items-center justify-between"
              style={{
                background: `linear-gradient(90deg, ${objColor} 0%, rgba(124,196,255,0.22) 100%)`,
                clipPath:
                  'polygon(0 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 0 100%)'
              }}
            >
              <span className="font-head text-[20px] font-black uppercase tracking-[0.08em]" style={{ color: NAVY_TEXT }}>
                Khách quan
              </span>
              <span className="font-head text-[14px] font-black tracking-widest text-white/90">05</span>
            </div>
          </motion.div>

          {/* 5 Thẻ Chevron riêng biệt nối vào trục giữa */}
          <div className="flex-1 flex flex-col justify-between gap-2.5">
            {causes.objective.map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <motion.div
                  key={i}
                  {...fadeX(0.24 + i * 0.08, -28)}
                  className="relative flex items-center flex-1 min-h-0"
                >
                  {/* Huy hiệu lục giác số đè cạnh trái */}
                  <div className="relative z-20 -mr-4">
                    <HexCrest size={40} fill="#081C4B" stroke={objColor}>
                      <span className="font-head text-[13.5px] font-black text-[#7CC4FF]">
                        0{i + 1}
                      </span>
                    </HexCrest>
                  </div>

                  <PolyPanel
                    clip="polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)"
                    accent={objColor}
                    className="flex-1 h-full"
                    innerClass="pl-7 pr-7 py-2 flex items-center justify-between gap-3 h-full"
                  >
                    <p className="text-[15.6px] leading-[1.42] text-white/95 flex-1">{item.text}</p>
                    <ItemIcon className="w-[18px] h-[18px] text-[#7CC4FF]/65 shrink-0" />
                  </PolyPanel>

                  {/* Mạch nối ngang chạm vào trục giữa */}
                  <span
                    className="w-3.5 h-[2px] shrink-0"
                    style={{ background: `linear-gradient(90deg, ${objColor}, ${objColor}40)` }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* TRỤC HỘI TỤ TRUNG TÂM (Central Convergence Spine) */}
        <div className="relative flex flex-col items-center justify-center">
          {/* Thanh ray đôi phát sáng */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="w-[4px] h-full rounded-full origin-center"
            style={{
              background: `linear-gradient(180deg, transparent 2%, ${objColor} 28%, ${GOLD} 72%, transparent 98%)`,
              boxShadow: '0 0 18px rgba(255,201,60,0.4)'
            }}
          />

          {/* Các nút giao điểm dọc trên trục */}
          {[18, 36, 68, 86].map((pct, idx) => (
            <span
              key={idx}
              style={{ top: `${pct}%`, borderColor: idx < 2 ? objColor : subColor }}
              className="absolute w-3 h-3 rounded-full bg-[#06143A] border-2 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
            />
          ))}

          {/* Tâm Hội Tụ Rủi Ro Chính Giữa */}
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.5, ease: EASE }}
            className="absolute top-1/2 -translate-y-1/2 z-30 flex items-center justify-center"
          >
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[68px] h-[68px] rounded-full border border-dashed border-[#FFC93C]/75"
            />
            <HexCrest size={54} fill="#071844" stroke={GOLD}>
              <Zap className="w-6 h-6" style={{ color: GOLD }} />
            </HexCrest>
          </motion.div>
        </div>

        {/* CÁNH PHẢI: CHỦ QUAN (4 mũi tên đa giác đối xứng hướng vào trục hội tụ) */}
        <div className="flex flex-col">
          {/* Đầu mục Chủ quan đối xứng */}
          <motion.div {...fadeX(0.18, 26)} className="flex items-center mb-3 shrink-0">
            <div
              className="flex-1 pl-8 pr-7 py-2 flex items-center justify-between"
              style={{
                background: `linear-gradient(270deg, ${subColor} 0%, rgba(255,201,60,0.22) 100%)`,
                clipPath: 'polygon(18px 0, 100% 0, 100% 100%, 18px 100%, 0 50%)'
              }}
            >
              <span className="font-head text-[14px] font-black tracking-widest text-white/90">04</span>
              <span className="font-head text-[20px] font-black uppercase tracking-[0.08em]" style={{ color: NAVY_TEXT }}>
                Chủ quan
              </span>
            </div>
            <div className="relative z-20 -ml-4">
              <HexCrest size={50} fill={subColor}>
                <Landmark className="w-6 h-6" style={{ color: NAVY_TEXT }} />
              </HexCrest>
            </div>
          </motion.div>

          {/* 4 Thẻ Chevron hướng mũi nhọn về trục giữa */}
          <div className="flex-1 flex flex-col justify-between gap-3.5">
            {causes.subjective.map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <motion.div
                  key={i}
                  {...fadeX(0.3 + i * 0.09, 28)}
                  className="relative flex items-center flex-1 min-h-0"
                >
                  {/* Mạch nối ngang từ trục giữa vào thẻ */}
                  <span
                    className="w-3.5 h-[2px] shrink-0"
                    style={{ background: `linear-gradient(270deg, ${subColor}, ${subColor}40)` }}
                  />

                  <PolyPanel
                    clip="polygon(16px 0, 100% 0, 100% 100%, 16px 100%, 0 50%)"
                    accent={subColor}
                    glowPos="100% 50%"
                    className="flex-1 h-full"
                    innerClass="pl-7 pr-8 py-2.5 flex items-center justify-between gap-3 h-full"
                  >
                    <ItemIcon className="w-[19px] h-[19px] text-[#FFC93C]/70 shrink-0" />
                    <p className="text-[16px] leading-[1.48] text-white/95 flex-1">{item.text}</p>
                  </PolyPanel>

                  {/* Huy hiệu lục giác số đè cạnh phải */}
                  <div className="relative z-20 -ml-4">
                    <HexCrest size={42} fill="#081C4B" stroke={subColor}>
                      <span className="font-head text-[13.5px] font-black" style={{ color: GOLD }}>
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

// --- 13. MỐI LIÊN HỆ HẠN CHẾ – GIẢI PHÁP – KẾT QUẢ (5 Dây Chuyền Mũi Tên Chevron Khớp Nối Liên Hoàn) ---
function Slide13() {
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
    'linear-gradient(90deg, rgba(64, 20, 44, 0.84) 0%, rgba(12, 30, 78, 0.78) 100%)',
    'linear-gradient(90deg, rgba(46, 36, 16, 0.84) 0%, rgba(12, 34, 88, 0.8) 100%)',
    'linear-gradient(90deg, rgba(10, 48, 56, 0.84) 0%, rgba(10, 32, 82, 0.78) 100%)'
  ];

  const cols = 'grid-cols-[46px_minmax(0,1fr)_minmax(0,1.24fr)_minmax(0,1.14fr)] gap-2';

  return (
    <div className="w-full h-full relative text-white">
      <SlideTitle>Mối liên hệ giữa hạn chế, giải pháp đề xuất và kết quả kỳ vọng tại VIB</SlideTitle>

      <Content className="flex flex-col gap-2.5">
        {/* Thanh tiêu đề 3 chặng khớp mũi tên */}
        <motion.div {...fadeUp(0.15, 12)} className={`grid ${cols} items-center shrink-0`}>
          <div />
          {heads.map((h, i) => (
            <div
              key={h.t}
              className={`py-2.5 font-head text-[16.5px] font-black uppercase tracking-[0.04em] text-center shadow-md ${
                i > 0 ? 'pl-6 pr-4' : 'px-4'
              }`}
              style={{ background: h.c, color: NAVY_TEXT, clipPath: h.clip }}
            >
              {h.t}
            </div>
          ))}
        </motion.div>

        {/* 5 Dây chuyền liên kết khớp mũi tên */}
        {linkage.map((row, r) => (
          <div key={r} className={`grid ${cols} items-stretch flex-1 min-h-0`}>
            {/* Huy hiệu số thứ tự dòng */}
            <motion.div
              {...fadeX(0.26 + r * 0.1, -16)}
              className="flex items-center justify-center"
            >
              <HexCrest size={42} fill="#081C4B" stroke={GOLD}>
                <span className="font-head text-[14px] font-black" style={{ color: GOLD }}>
                  0{r + 1}
                </span>
              </HexCrest>
            </motion.div>

            {row.map((cell, c) => (
              <PolyPanel
                key={c}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.3 + r * 0.1 + c * 0.09, ease: EASE }}
                clip={rowClips[c]}
                accent={heads[c].c}
                fill={rowFills[c]}
                innerClass={`h-full flex items-center text-[15px] leading-[1.38] ${
                  c === 0 ? 'pl-4 pr-6' : c === 1 ? 'pl-7 pr-6 font-medium text-amber-50' : 'pl-7 pr-5'
                }`}
              >
                {c === 0 && (
                  <span
                    className="w-[3.5px] self-stretch my-2 mr-3 rounded-full shrink-0"
                    style={{ background: heads[0].c }}
                  />
                )}
                <span className="flex-1">{cell}</span>
                {c === 1 && <ArrowRight className="w-4 h-4 text-[#FFC93C]/80 ml-2 shrink-0" />}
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
function Slide14() {
  const lines = ['CHÂN THÀNH CẢM ƠN', 'QUÝ HỘI ĐỒNG ĐÃ LẮNG NGHE!'];
  return (
    <div className="w-full h-full relative text-white">
      <InstitutionHeader />
      <div className="absolute left-0 right-0 top-[230px] flex flex-col items-center text-center">
        {lines.map((l, i) => (
          <div key={l} className="overflow-hidden">
            <motion.h1
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.95, delay: 0.35 + i * 0.18, ease: EASE }}
              className="font-head text-[62px] leading-[1.22] font-black tracking-[0.02em]"
              style={{
                color: GOLD,
                WebkitTextStroke: '1.5px #0B2A6E',
                textShadow: '0 6px 24px rgba(0,0,0,0.3)'
              }}
            >
              {l}
            </motion.h1>
          </div>
        ))}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
          className="mt-6 h-[3px] w-48 rounded-full"
          style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }}
        />
        <motion.p {...fadeUp(1.0)} className="mt-6 font-head text-[24px] font-bold">
          Sinh viên thực hiện: Nguyễn Hoài Anh
        </motion.p>
      </div>
    </div>
  );
}

// ============================================================================
// 7. APP – TRÌNH CHIẾU
// ============================================================================
export default function App() {
  const [current, setCurrent] = useState(() => {
    const h = parseInt(window.location.hash.replace('#', ''), 10);
    return Number.isFinite(h) && h >= 1 && h <= slides.length ? h : 1;
  });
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

  const goTo = useCallback((t) => setCurrent(Math.max(1, Math.min(total, t))), [total]);
  const next = useCallback(() => setCurrent((c) => Math.min(total, c + 1)), [total]);
  const prev = useCallback(() => setCurrent((c) => Math.max(1, c - 1)), []);
  const replayAnim = useCallback(() => setReplay((r) => r + 1), []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }, []);

  const handlePrint = useCallback(() => {
    setPrintMount(true);
    setTimeout(() => window.print(), 1800);
  }, []);

  useEffect(() => {
    window.history.replaceState(null, '', `#${current}`);
  }, [current]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Co giãn sân khấu 1280x720 theo cửa sổ
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = (w, h) => setScale(Math.min((w - 16) / 1280, (h - 16) / 720));
    update(el.clientWidth, el.clientHeight);
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) update(e.contentRect.width, e.contentRect.height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Phím tắt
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
      else if (k === 'Escape') setShowOverview(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, goTo, total, showOverview, toggleFullscreen, replayAnim]);

  // Cuộn chuột
  useEffect(() => {
    const onWheel = (e) => {
      if (showOverview || wheelLockRef.current || Math.abs(e.deltaY) < 35) return;
      wheelLockRef.current = true;
      if (e.deltaY > 0) next();
      else prev();
      setTimeout(() => (wheelLockRef.current = false), 750);
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [next, prev, showOverview]);

  // Tự ẩn thanh điều khiển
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

  const renderSlide = (n, print = false) => {
    switch (n) {
      case 1:
        return <Slide01 />;
      case 2:
        return <Slide02 />;
      case 3:
        return <Slide03 onJump={goTo} />;
      case 4:
        return <Slide04 />;
      case 5:
        return <Slide05 />;
      case 6:
        return <Slide06 />;
      case 7:
        return <Slide07 print={print} />;
      case 8:
        return <Slide08 print={print} />;
      case 9:
        return <Slide09 print={print} />;
      case 10:
        return <Slide10 />;
      case 11:
        return <Slide11 />;
      case 12:
        return <Slide12 />;
      case 13:
        return <Slide13 />;
      case 14:
        return <Slide14 />;
      default:
        return null;
    }
  };

  const goldWidth = (n) => `${42 + (58 * (n - 1)) / (total - 1)}%`;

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

          {/* Vệt sáng quét qua khi chuyển slide */}
          <AnimatePresence>
            <motion.div
              key={`sheen-${current}-${replay}`}
              initial={{ x: -700, opacity: 0 }}
              animate={{ x: 1500, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
              className="absolute top-0 bottom-0 w-[420px] z-10 pointer-events-none"
              style={{
                background: 'linear-gradient(100deg, transparent 0%, rgba(255,255,255,0.09) 45%, rgba(255,215,90,0.12) 52%, transparent 100%)',
                transform: 'skewX(-12deg)'
              }}
            />
          </AnimatePresence>

          <Chrome n={current} total={total} />

          {/* Thanh vàng dưới (kiêm thanh tiến độ) */}
          <motion.div
            initial={false}
            animate={{ width: goldWidth(current) }}
            transition={MORPH}
            className="absolute left-0 bottom-0 h-[12px] z-30"
            style={{ background: `linear-gradient(90deg, ${GOLD_DEEP}, ${GOLD})` }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={`slide-${current}-${replay}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 z-20"
            >
              {renderSlide(current)}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* THANH ĐIỀU KHIỂN NỔI */}
      <div
        className={`no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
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
                  <h3 className="font-head text-xl font-bold">Danh sách slide</h3>
                  <p className="text-[12px] text-white/60 mt-0.5">
                    ← / → / Space: chuyển slide • R: phát lại hiệu ứng • G: danh sách • F: toàn màn hình
                  </p>
                </div>
                <button onClick={() => setShowOverview(false)} className="p-2 rounded-full hover:bg-white/10 cursor-pointer">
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
                        act ? 'border-[#FFC93C] bg-[#FFC93C]/15' : 'border-white/15 bg-white/[0.06] hover:border-[#FFC93C]/60'
                      }`}
                    >
                      <span className="font-head font-black text-sm" style={{ color: GOLD }}>
                        {String(s.id).padStart(2, '0')}
                      </span>
                      <span className="font-head font-semibold text-[13.5px] leading-snug">{s.short}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BẢN IN PDF (chỉ mount khi bấm nút in) */}
      {printMount && (
        <div className="print-only">
          {slides.map((s) => (
            <div key={s.id} className="print-page">
              <BrandStage slide={s.id} animateBg={false} />
              <Chrome n={s.id} total={total} />
              <div className="absolute left-0 bottom-0 h-[12px] z-30" style={{ width: goldWidth(s.id), background: GOLD }} />
              <div className="absolute inset-0 z-20">{renderSlide(s.id, true)}</div>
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
      {n !== 1 && n !== 14 && (
        <div className="absolute top-[30px] right-[34px] z-30 pointer-events-none font-head text-[14px] font-bold tracking-[0.18em] text-white/70">
          <span style={{ color: GOLD }}>{String(n).padStart(2, '0')}</span> / {total}
        </div>
      )}
      <div className="absolute bottom-[14px] right-[28px] z-30 pointer-events-none text-[11px] text-white/90">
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
