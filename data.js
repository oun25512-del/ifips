// Poetforio — Mock Data & Storage Layer

const UNIVERSITIES = [
  { id: 'cu', nameTh: 'จุฬาลงกรณ์มหาวิทยาลัย', nameEn: 'Chulalongkorn University', abbr: 'CU', province: 'กรุงเทพฯ', emoji: '🏛️' },
  { id: 'tu', nameTh: 'มหาวิทยาลัยธรรมศาสตร์', nameEn: 'Thammasat University', abbr: 'TU', province: 'กรุงเทพฯ', emoji: '🎓' },
  { id: 'mu', nameTh: 'มหาวิทยาลัยมหิดล', nameEn: 'Mahidol University', abbr: 'MU', province: 'นครปฐม', emoji: '🔬' },
  { id: 'ku', nameTh: 'มหาวิทยาลัยเกษตรศาสตร์', nameEn: 'Kasetsart University', abbr: 'KU', province: 'กรุงเทพฯ', emoji: '🌿' },
  { id: 'kmutt', nameTh: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี', nameEn: 'KMUTT', abbr: 'KMUTT', province: 'กรุงเทพฯ', emoji: '⚙️' },
  { id: 'kmitl', nameTh: 'สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง', nameEn: 'KMITL', abbr: 'KMITL', province: 'กรุงเทพฯ', emoji: '🔧' },
  { id: 'cmu', nameTh: 'มหาวิทยาลัยเชียงใหม่', nameEn: 'Chiang Mai University', abbr: 'CMU', province: 'เชียงใหม่', emoji: '🏔️' },
  { id: 'kku', nameTh: 'มหาวิทยาลัยขอนแก่น', nameEn: 'Khon Kaen University', abbr: 'KKU', province: 'ขอนแก่น', emoji: '🌾' },
  { id: 'su', nameTh: 'มหาวิทยาลัยศิลปากร', nameEn: 'Silpakorn University', abbr: 'SU', province: 'นครปฐม', emoji: '🎨' },
  { id: 'swu', nameTh: 'มหาวิทยาลัยศรีนครินทรวิโรฒ', nameEn: 'Srinakharinwirot University', abbr: 'SWU', province: 'กรุงเทพฯ', emoji: '📚' }
];

const FACULTIES = [
  { id: 'eng', name: 'วิศวกรรมศาสตร์', nameEn: 'Engineering', category: 'engineering', icon: '⚙️' },
  { id: 'sci', name: 'วิทยาศาสตร์', nameEn: 'Science', category: 'science', icon: '🔬' },
  { id: 'art', name: 'ศิลปกรรมศาสตร์', nameEn: 'Fine Arts', category: 'art', icon: '🎨' },
  { id: 'bus', name: 'บริหารธุรกิจ', nameEn: 'Business', category: 'business', icon: '💼' },
  { id: 'edu', name: 'ครุศาสตร์/ศึกษาศาสตร์', nameEn: 'Education', category: 'education', icon: '📖' },
  { id: 'med', name: 'แพทยศาสตร์', nameEn: 'Medicine', category: 'health', icon: '🏥' },
  { id: 'arch', name: 'สถาปัตยกรรมศาสตร์', nameEn: 'Architecture', category: 'art', icon: '🏗️' },
  { id: 'com', name: 'วิทยาการคอมพิวเตอร์', nameEn: 'Computer Science', category: 'engineering', icon: '💻' },
  { id: 'law', name: 'นิติศาสตร์', nameEn: 'Law', category: 'social', icon: '⚖️' },
  { id: 'comm', name: 'นิเทศศาสตร์', nameEn: 'Communication Arts', category: 'art', icon: '📺' }
];

const TEMPLATES = [
  { id: 't1', name: 'Minimal Pro', category: 'general', desc: 'ดีไซน์สะอาด เรียบง่าย เหมาะกับทุกสาย', color: '#3b82f6', icon: '✨', premium: false },
  { id: 't2', name: 'Creative Studio', category: 'art', desc: 'สำหรับสายครีเอทีฟ ศิลปะ ออกแบบ', color: '#ec4899', icon: '🎨', premium: false },
  { id: 't3', name: 'Tech Blueprint', category: 'engineering', desc: 'สำหรับสายวิศวกรรม เทคโนโลยี', color: '#06b6d4', icon: '⚙️', premium: false },
  { id: 't4', name: 'Business Elite', category: 'business', desc: 'สำหรับสายบริหาร การเงิน การตลาด', color: '#8b5cf6', icon: '💼', premium: false },
  { id: 't5', name: 'Academic Focus', category: 'education', desc: 'สำหรับสายวิชาการ วิจัย การศึกษา', color: '#10b981', icon: '📚', premium: false },
  { id: 't6', name: 'Neon Gradient', category: 'general', desc: 'ดีไซน์โมเดิร์น สีสันสดใส โดดเด่น', color: '#f59e0b', icon: '🌈', premium: true }
];

const SAMPLE_PORTFOLIOS = [
  {
    id: 'p1', slug: 'somchai-eng', title: 'Somchai\'s Engineering Portfolio',
    userName: 'สมชาย วิศวกร', universityId: 'kmutt', facultyId: 'eng', templateId: 't3',
    purpose: 'job', status: 'published', viewCount: 1247, coverColor: '#06b6d4',
    description: 'Portfolio รวมผลงาน IoT และ Embedded Systems',
    tags: ['IoT', 'Arduino', 'Python'],
    sections: {
      about: 'นักศึกษาวิศวกรรมคอมพิวเตอร์ ชั้นปีที่ 4 KMUTT สนใจด้าน IoT และ Embedded Systems มีประสบการณ์ฝึกงานที่ SCG',
      education: [{ school: 'KMUTT', degree: 'วิศวกรรมคอมพิวเตอร์', year: '2565-2569', gpa: '3.45' }],
      projects: [
        { title: 'Smart Farm IoT System', desc: 'ระบบเกษตรอัจฉริยะด้วย Arduino + MQTT', tags: ['Arduino', 'MQTT'] },
        { title: 'AI Traffic Counter', desc: 'นับจำนวนรถด้วย YOLOv5 + OpenCV', tags: ['Python', 'AI'] }
      ],
      activities: ['ประธานชมรม Robotics KMUTT', 'แข่ง Hackathon LINE 2024 — รอบ Final'],
      awards: ['รางวัลชนะเลิศ IoT Challenge 2024', 'Dean\'s List ปี 2566-2567'],
      reflection: 'การเรียนวิศวกรรมสอนให้ผมคิดอย่างเป็นระบบ ทุกโปรเจกต์คือบทเรียนที่มีค่า'
    }
  },
  {
    id: 'p2', slug: 'ploy-design', title: 'Ploy\'s Design Portfolio',
    userName: 'พลอย ดีไซเนอร์', universityId: 'su', facultyId: 'art', templateId: 't2',
    purpose: 'showcase', status: 'published', viewCount: 2103, coverColor: '#ec4899',
    description: 'ผลงานออกแบบกราฟิกและ UI/UX Design',
    tags: ['UI/UX', 'Graphic Design', 'Figma'],
    sections: {
      about: 'นักศึกษาศิลปกรรม สาขาออกแบบนิเทศศิลป์ ม.ศิลปากร หลงใหลในการสร้างสรรค์ดีไซน์ที่สวยงามและใช้งานได้จริง',
      education: [{ school: 'Silpakorn University', degree: 'ออกแบบนิเทศศิลป์', year: '2566-2570', gpa: '3.78' }],
      projects: [
        { title: 'Redesign BTS App', desc: 'ออกแบบ UI/UX ใหม่สำหรับแอป BTS Rabbit LINE Pay', tags: ['Figma', 'UI/UX'] },
        { title: 'Brand Identity: Café Noir', desc: 'ออกแบบ Brand Identity ให้ร้านกาแฟ', tags: ['Branding', 'Illustrator'] }
      ],
      activities: ['Design Lead ชมรม Creative Lab', 'Volunteer สอน Design ให้น้อง ม.ปลาย'],
      awards: ['Gold Award — Young Creative Awards 2024', 'Behance Featured Project'],
      reflection: 'ดีไซน์ไม่ใช่แค่ทำให้สวย แต่คือการแก้ปัญหาด้วยความคิดสร้างสรรค์'
    }
  },
  {
    id: 'p3', slug: 'nat-business', title: 'Nat\'s Business Portfolio',
    userName: 'ณัฐ ผู้ประกอบการ', universityId: 'tu', facultyId: 'bus', templateId: 't4',
    purpose: 'tcas', status: 'published', viewCount: 892, coverColor: '#8b5cf6',
    description: 'Portfolio สำหรับ TCAS รอบ Portfolio สาขาบริหารธุรกิจ',
    tags: ['Marketing', 'Leadership', 'Startup'],
    sections: {
      about: 'นักเรียน ม.6 ที่มีความฝันอยากเป็นผู้ประกอบการ เริ่มทำธุรกิจตั้งแต่ ม.4',
      education: [{ school: 'โรงเรียนเตรียมอุดมศึกษา', degree: 'วิทย์-คณิต', year: '2566-2568', gpa: '3.92' }],
      projects: [
        { title: 'NatShop — ร้านค้าออนไลน์', desc: 'สร้างร้านค้าออนไลน์ขายสินค้าแฮนด์เมด ยอดขาย 100K+/เดือน', tags: ['E-commerce', 'Marketing'] },
        { title: 'Market Research: Gen Z', desc: 'วิจัยพฤติกรรมผู้บริโภค Gen Z ในประเทศไทย', tags: ['Research'] }
      ],
      activities: ['ประธานนักเรียน ปี 2567', 'ตัวแทนประเทศไทย ASEAN Youth Summit'],
      awards: ['Young Entrepreneur Award 2024', 'Top 10 SET Young Rising Star'],
      reflection: 'ธุรกิจสอนให้เข้าใจคน และการเข้าใจคนคือทักษะที่สำคัญที่สุดในชีวิต'
    }
  },
  {
    id: 'p4', slug: 'mint-compsci', title: 'Mint\'s CS Portfolio',
    userName: 'มิ้นท์ โปรแกรมเมอร์', universityId: 'cu', facultyId: 'com', templateId: 't3',
    purpose: 'job', status: 'published', viewCount: 1580, coverColor: '#3b82f6',
    description: 'Full-Stack Developer Portfolio — React, Node.js, Cloud',
    tags: ['React', 'Node.js', 'AWS'],
    sections: {
      about: 'นักศึกษาวิทยาศาสตร์คอมพิวเตอร์ จุฬาฯ ชั้นปีที่ 3 — Full-Stack Developer ที่รักการสร้างเว็บแอปพลิเคชัน',
      education: [{ school: 'Chulalongkorn University', degree: 'Computer Science', year: '2566-2570', gpa: '3.67' }],
      projects: [
        { title: 'StudyBuddy App', desc: 'แอปหาเพื่อนอ่านหนังสือ — React Native + Firebase', tags: ['React Native', 'Firebase'] },
        { title: 'E-Waste Tracker', desc: 'ระบบติดตามขยะอิเล็กทรอนิกส์ด้วย Blockchain', tags: ['Solidity', 'Next.js'] }
      ],
      activities: ['Core Team — Google Developer Student Club CU', 'Mentor — Code in the Wind'],
      awards: ['Winner — SCB 10X Hackathon 2024', '1st Runner Up — AWS GameDay'],
      reflection: 'โค้ดที่ดีไม่ใช่แค่ทำงานได้ แต่ต้องอ่านง่าย ดูแลง่าย และ scale ได้'
    }
  },
  {
    id: 'p5', slug: 'fern-education', title: 'Fern\'s Education Portfolio',
    userName: 'เฟิร์น ครูน้อย', universityId: 'swu', facultyId: 'edu', templateId: 't5',
    purpose: 'tcas', status: 'published', viewCount: 634, coverColor: '#10b981',
    description: 'Portfolio สำหรับ TCAS คณะครุศาสตร์ — ความฝันอยากเป็นครู',
    tags: ['Teaching', 'Volunteer', 'Education'],
    sections: {
      about: 'นักเรียน ม.6 ที่มีความฝันอยากเป็นครูวิทยาศาสตร์ เชื่อว่าการศึกษาเปลี่ยนชีวิตคนได้',
      education: [{ school: 'โรงเรียนสาธิต มศว', degree: 'วิทย์-คณิต', year: '2566-2568', gpa: '3.85' }],
      projects: [
        { title: 'สอนน้องเรียนวิทย์', desc: 'โครงการสอนวิทยาศาสตร์ให้เด็กชนบท จ.นครราชสีมา', tags: ['Volunteer'] },
        { title: 'Science Board Game', desc: 'ออกแบบบอร์ดเกมสอนวิทยาศาสตร์ ม.ต้น', tags: ['Game Design', 'Education'] }
      ],
      activities: ['ประธานชมรมอาสาพัฒนา', 'จิตอาสา สอนหนังสือเด็กด้อยโอกาส 200+ ชม.'],
      awards: ['รางวัลเยาวชนดีเด่น จ.กรุงเทพฯ 2567', 'Best Volunteer Award SWU'],
      reflection: 'ครูที่ดีไม่ใช่แค่สอนหนังสือ แต่คือคนที่จุดประกายให้เด็กอยากเรียนรู้ตลอดชีวิต'
    }
  },
  {
    id: 'p6', slug: 'tong-arch', title: 'Tong\'s Architecture Portfolio',
    userName: 'ต่อง สถาปนิก', universityId: 'cu', facultyId: 'arch', templateId: 't2',
    purpose: 'showcase', status: 'published', viewCount: 976, coverColor: '#f59e0b',
    description: 'สถาปัตยกรรมเพื่อชุมชน — Sustainable Architecture',
    tags: ['Architecture', 'Sustainable', '3D'],
    sections: {
      about: 'นักศึกษาสถาปัตยกรรม จุฬาฯ ปี 5 สนใจการออกแบบที่ยั่งยืนและเป็นมิตรกับสิ่งแวดล้อม',
      education: [{ school: 'Chulalongkorn University', degree: 'สถาปัตยกรรมศาสตรบัณฑิต', year: '2564-2569', gpa: '3.52' }],
      projects: [
        { title: 'Community Library', desc: 'ออกแบบห้องสมุดชุมชนจากวัสดุรีไซเคิล', tags: ['Sustainable', 'SketchUp'] },
        { title: 'Floating Market Pavilion', desc: 'ศาลาตลาดน้ำร่วมสมัย — ผสมผสานวัฒนธรรมไทยกับความทันสมัย', tags: ['Cultural', 'Rhino'] }
      ],
      activities: ['Design Workshop Leader', 'ASA Student Chapter — Vice President'],
      awards: ['Honorable Mention — ASA Student Design Competition', 'Best Thesis Proposal 2024'],
      reflection: 'สถาปัตยกรรมที่ดีต้องตอบโจทย์ทั้งคนใช้งานและสิ่งแวดล้อม ไม่ใช่แค่สวยอย่างเดียว'
    }
  }
];

// Storage helpers
const Storage = {
  get(key, fallback = null) {
    try { const v = localStorage.getItem('poetforio_' + key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, value) { localStorage.setItem('poetforio_' + key, JSON.stringify(value)); },
  remove(key) { localStorage.removeItem('poetforio_' + key); }
};

// Initialize data
function initData() {
  if (!Storage.get('initialized')) {
    Storage.set('universities', UNIVERSITIES);
    Storage.set('faculties', FACULTIES);
    Storage.set('templates', TEMPLATES);
    Storage.set('portfolios', SAMPLE_PORTFOLIOS);
    Storage.set('users', []);
    Storage.set('initialized', true);
  }
}

function getPortfolios(filters = {}) {
  let portfolios = Storage.get('portfolios', SAMPLE_PORTFOLIOS);
  if (filters.status) portfolios = portfolios.filter(p => p.status === filters.status);
  if (filters.university) portfolios = portfolios.filter(p => p.universityId === filters.university);
  if (filters.faculty) portfolios = portfolios.filter(p => p.facultyId === filters.faculty);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    portfolios = portfolios.filter(p =>
      p.title.toLowerCase().includes(q) || p.userName.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q))
    );
  }
  return portfolios;
}

function getPortfolioBySlug(slug) {
  const portfolios = Storage.get('portfolios', SAMPLE_PORTFOLIOS);
  return portfolios.find(p => p.slug === slug);
}

function getUniversities() { return Storage.get('universities', UNIVERSITIES); }
function getFaculties() { return Storage.get('faculties', FACULTIES); }
function getTemplates() { return Storage.get('templates', TEMPLATES); }

// Auth
function getCurrentUser() { return Storage.get('currentUser'); }
function login(email, password) {
  const users = Storage.get('users', []);
  const user = users.find(u => u.email === email);
  if (user && user.password === password) { Storage.set('currentUser', user); return user; }
  return null;
}
function register(data) {
  const users = Storage.get('users', []);
  if (users.find(u => u.email === data.email)) return { error: 'Email นี้ถูกใช้แล้ว' };
  const user = { id: 'u' + Date.now(), ...data, role: 'student', createdAt: new Date().toISOString() };
  users.push(user);
  Storage.set('users', users);
  Storage.set('currentUser', user);
  return user;
}
function logout() { Storage.remove('currentUser'); }

function savePortfolio(portfolio) {
  const portfolios = Storage.get('portfolios', SAMPLE_PORTFOLIOS);
  const idx = portfolios.findIndex(p => p.id === portfolio.id);
  if (idx >= 0) portfolios[idx] = portfolio;
  else portfolios.push(portfolio);
  Storage.set('portfolios', portfolios);
}

function deletePortfolio(id) {
  let portfolios = Storage.get('portfolios', SAMPLE_PORTFOLIOS);
  portfolios = portfolios.filter(p => p.id !== id);
  Storage.set('portfolios', portfolios);
}

function generateSlug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString(36);
}

initData();
