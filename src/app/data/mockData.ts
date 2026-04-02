// ─────────────────────────────────────────────────────────────
//  SchoolFinder — Enriched Data Model  (all 8 schools fully populated)
// ─────────────────────────────────────────────────────────────

export interface HostelDetails {
  available: boolean;
  capacity: number;
  feesTermly: string;
  mealsIncluded: boolean;
  mealsPlan: string;
  security: string;
  facilities: string[];
  rules: string[];
}

export interface FeeRow {
  grade: string;
  tuition: string;   // annual value stored; ÷3 for per-term
  activity: string;
  transport: string;
  total: string;
}

export interface BusRoute {
  id: string;
  name: string;
  stops: string[];
  timing: string;
  returnTime: string;
  color: string;
}

export interface Landmark {
  name: string;
  type: 'hospital' | 'market' | 'bus' | 'train' | 'landmark';
  lat: number;
  lng: number;
}

export interface School {
  id: string;
  name: string;
  shortName: string;
  board: 'CBSE' | 'ICSE' | 'State Board' | 'IB';
  city: string;
  state: string;
  area: string;
  rating: number;
  reviewCount: number;
  feesLabel: string;
  feesAnnual: number;
  hiddenFees: { label: string; amount: string }[];
  activityFees: { item: string; amount: string }[];
  type: 'Private' | 'Government' | 'Aided';
  gender: 'Co-Ed' | 'Boys' | 'Girls';
  founded: number;
  students: number;
  teachers: number;
  passRate: number;
  hostel: boolean;
  hostelDetails: HostelDetails;
  transport: boolean;
  transportRouteCount: number;
  facilities: string[];
  about: string;
  highlights: string[];
  admissionDifficulty: 'Open' | 'Moderate' | 'Competitive';
  relocationScore: number;
  principal: string;
  principalMessage: string;
  phone: string;
  email: string;
  whatsapp: string;
  address: string;
  lat: number;
  lng: number;
  areaInsights: { label: string; value: string }[];
  // ── per-school enriched data ──
  feeRows: FeeRow[];
  busRoutes: BusRoute[];
  landmarks: Landmark[];
  commonAreas: string[];   // quick-select areas in commute calculator
}

// ─────────────────────────────────────────────────────────────
//  SCHOOL DATA
// ─────────────────────────────────────────────────────────────
export const mockSchools: School[] = [
  // ── 1 · DPS Chennai ───────────────────────────────────────
  {
    id: '1',
    name: 'Delhi Public School',
    shortName: 'DPS',
    board: 'CBSE',
    city: 'Chennai',
    state: 'Tamil Nadu',
    area: 'Anna Nagar',
    rating: 4.8,
    reviewCount: 234,
    feesLabel: '1,20,000',
    feesAnnual: 120000,
    hiddenFees: [
      { label: 'Uniform (set of 4)', amount: '₹4,200' },
      { label: 'Books & Stationery', amount: '₹6,500' },
      { label: 'PTA / Development Fee', amount: '₹3,000' },
      { label: 'Sports Kit', amount: '₹2,800' },
    ],
    activityFees: [
      { item: 'Music / Instrument', amount: '₹1,200/term' },
      { item: 'Dance (optional)', amount: '₹900/term' },
      { item: 'Swimming (optional)', amount: '₹1,500/term' },
      { item: 'Robotics Club', amount: '₹800/term' },
    ],
    type: 'Private',
    gender: 'Co-Ed',
    founded: 1995,
    students: 3200,
    teachers: 180,
    passRate: 98,
    hostel: true,
    hostelDetails: {
      available: true,
      capacity: 240,
      feesTermly: '₹28,000',
      mealsIncluded: true,
      mealsPlan: '3 meals + 2 snacks daily. Jain & vegetarian options. Monthly menu published.',
      security: '24/7 CCTV, biometric entry, warden on every floor, panic button in rooms.',
      facilities: ['AC rooms (2-share)', 'Laundry service', 'Reading room', 'Indoor games', 'Medical room', 'WiFi (limited hours)'],
      rules: ['Lights out by 10 PM on weekdays', 'Weekend leave requires parent approval 48 hrs prior', 'Mobile phones surrendered on weekdays', 'Visits permitted every Sunday 10 AM–5 PM'],
    },
    transport: true,
    transportRouteCount: 6,
    facilities: ['Library', 'Computer Lab', 'Science Lab', 'Swimming Pool', 'Sports Ground', 'Cafeteria', 'Art Room', 'Auditorium'],
    about: 'Delhi Public School, Chennai is one of the premier CBSE-affiliated schools in Tamil Nadu, known for its holistic approach to education and state-of-the-art facilities. Consistently ranked among the top 10 schools in Chennai for academic excellence and co-curricular achievements. With a sprawling 12-acre campus, DPS Chennai offers an unparalleled educational experience for students from Grade 1 to 12. The school\'s dedicated Relocation Desk ensures a smooth transition for families moving to Chennai from other states.',
    highlights: [
      'Only CBSE school in Anna Nagar with an Olympic-size swimming pool',
      '98% board result rate for 5 consecutive years',
      'Dedicated "Relocation Desk" — priority admission for transfer families',
      'Mid-year admissions accepted subject to seat availability',
      'Bilingual support (Tamil + Hindi) for out-of-state students',
    ],
    admissionDifficulty: 'Competitive',
    relocationScore: 9,
    principal: 'Dr. Radha Krishnamurthy',
    principalMessage: 'We believe in nurturing every child\'s unique potential while maintaining academic excellence. Our goal is to create global citizens with strong Indian values, ready to face the challenges of tomorrow.',
    phone: '+91 XX XXXX XXXX',
    email: 'admissions@dpschennai.edu.in',
    whatsapp: '+91 XXXXX XXXXX',
    address: '123 Anna Salai, Anna Nagar, Chennai, Tamil Nadu 600040',
    lat: 13.0827,
    lng: 80.2707,
    areaInsights: [
      { label: 'Avg Rent (2BHK nearby)', value: '₹22,000–₹35,000/mo' },
      { label: 'Nearest Metro', value: 'Thirumangalam (1.2 km)' },
      { label: 'Area Character', value: 'Upscale residential, expat-friendly' },
      { label: 'Safety Rating', value: '9 / 10' },
    ],
    feeRows: [
      { grade: 'Grade 1–2',   tuition: '₹72,000',  activity: '₹20,000', transport: '₹18,000', total: '₹1,10,000' },
      { grade: 'Grade 3–5',   tuition: '₹80,000',  activity: '₹22,000', transport: '₹18,000', total: '₹1,20,000' },
      { grade: 'Grade 6–8',   tuition: '₹90,000',  activity: '₹24,000', transport: '₹18,000', total: '₹1,32,000' },
      { grade: 'Grade 9–10',  tuition: '₹1,00,000', activity: '₹26,000', transport: '₹18,000', total: '₹1,44,000' },
      { grade: 'Grade 11–12', tuition: '₹1,10,000', activity: '₹28,000', transport: '₹18,000', total: '₹1,56,000' },
    ],
    busRoutes: [
      { id: 'r1a', name: 'Route A – North Chennai', stops: ['Ambattur', 'Koyambedu', 'Anna Nagar West', 'School'], timing: '7:00 AM – 7:45 AM', returnTime: '4:15 PM', color: '#F59E0B' },
      { id: 'r1b', name: 'Route B – South Chennai', stops: ['Velachery', 'Adyar', 'Nandanam', 'School'], timing: '6:45 AM – 7:45 AM', returnTime: '4:15 PM', color: '#10B981' },
      { id: 'r1c', name: 'Route C – West Chennai', stops: ['Porur', 'Vadapalani', 'Ashok Nagar', 'School'], timing: '7:00 AM – 7:45 AM', returnTime: '4:15 PM', color: '#3B82F6' },
      { id: 'r1d', name: 'Route D – Central', stops: ['T. Nagar', 'Thyagaraya Nagar', 'Nungambakkam', 'School'], timing: '7:05 AM – 7:45 AM', returnTime: '4:15 PM', color: '#8B5CF6' },
      { id: 'r1e', name: 'Route E – East Chennai', stops: ['Royapettah', 'Egmore', 'Anna Salai', 'School'], timing: '7:10 AM – 7:45 AM', returnTime: '4:15 PM', color: '#EF4444' },
      { id: 'r1f', name: 'Route F – Far North', stops: ['Pattabiram', 'Avadi', 'Ambattur', 'School'], timing: '6:30 AM – 7:45 AM', returnTime: '4:15 PM', color: '#06B6D4' },
    ],
    landmarks: [
      { name: 'Apollo Hospital',       type: 'hospital',  lat: 13.0897, lng: 80.275 },
      { name: 'Anna Nagar Market',     type: 'market',    lat: 13.0855, lng: 80.268 },
      { name: 'Koyambedu Bus Depot',   type: 'bus',       lat: 13.0810, lng: 80.273 },
      { name: 'City Hospital',         type: 'hospital',  lat: 13.0780, lng: 80.276 },
      { name: 'D-Mart Anna Nagar',     type: 'market',    lat: 13.0840, lng: 80.266 },
    ],
    commonAreas: ['Ambattur', 'Velachery', 'Porur', 'T. Nagar', 'Adyar', 'Mylapore', 'Guindy', 'Egmore'],
  },

  // ── 2 · Bishops Pune ──────────────────────────────────────
  {
    id: '2',
    name: 'Bishops Co-ed School',
    shortName: 'BCS',
    board: 'ICSE',
    city: 'Pune',
    state: 'Maharashtra',
    area: 'Camp',
    rating: 4.6,
    reviewCount: 189,
    feesLabel: '85,000',
    feesAnnual: 85000,
    hiddenFees: [
      { label: 'Admission Processing', amount: '₹5,000' },
      { label: 'Books', amount: '₹5,200' },
      { label: 'Uniform (set of 3)', amount: '₹3,600' },
      { label: 'Annual Magazine', amount: '₹800' },
    ],
    activityFees: [
      { item: 'Drama / Theatre', amount: '₹600/term' },
      { item: 'Cricket Academy', amount: '₹1,100/term' },
      { item: 'Public Speaking', amount: '₹500/term' },
    ],
    type: 'Private',
    gender: 'Co-Ed',
    founded: 1935,
    students: 2800,
    teachers: 156,
    passRate: 97,
    hostel: false,
    hostelDetails: { available: false, capacity: 0, feesTermly: 'N/A', mealsIncluded: false, mealsPlan: 'No hostel facility', security: 'N/A', facilities: [], rules: [] },
    transport: true,
    transportRouteCount: 4,
    facilities: ['Library', 'Computer Lab', 'Sports Ground', 'Science Lab', 'Art Room', 'Auditorium'],
    about: 'Bishops Co-ed School is a prestigious ICSE institution with over 85 years of educational excellence. Located in the heart of Pune\'s historic Camp area, it combines traditional values with modern teaching methodologies. The school\'s rich heritage is evident in its colonial-era buildings alongside state-of-the-art classrooms. Bishops is widely considered Pune\'s premier ICSE institution, producing outstanding alumni across industry, arts and public service.',
    highlights: [
      'Heritage institution — 90 years of academic legacy in Pune',
      'ICSE district topper in 5 of the last 7 years',
      'Strong alumni network across Fortune 500 companies and IIMs',
      'Theatre and performing arts programme unique in central Pune',
      'Accepts transfer students from other states with simplified process',
    ],
    admissionDifficulty: 'Moderate',
    relocationScore: 7,
    principal: 'Mrs. Sunita Mehta',
    principalMessage: 'Education at Bishops is about building character alongside academic excellence. We prepare students for life, not just exams.',
    phone: '+91 XX XXXX XXXX',
    email: 'admissions@bishops.edu.in',
    whatsapp: '+91 XXXXX XXXXX',
    address: 'Camp Road, Pune, Maharashtra 411001',
    lat: 18.5204,
    lng: 73.8567,
    areaInsights: [
      { label: 'Avg Rent (2BHK nearby)', value: '₹18,000–₹28,000/mo' },
      { label: 'Nearest Metro', value: 'Civil Court (0.8 km, upcoming)' },
      { label: 'Area Character', value: 'Historic commercial + residential mix' },
      { label: 'Safety Rating', value: '8 / 10' },
    ],
    feeRows: [
      { grade: 'Grade 1–2',   tuition: '₹52,000', activity: '₹14,000', transport: '₹14,000', total: '₹80,000' },
      { grade: 'Grade 3–5',   tuition: '₹58,000', activity: '₹15,000', transport: '₹14,000', total: '₹87,000' },
      { grade: 'Grade 6–8',   tuition: '₹64,000', activity: '₹16,000', transport: '₹14,000', total: '₹94,000' },
      { grade: 'Grade 9–10',  tuition: '₹72,000', activity: '₹17,000', transport: '₹14,000', total: '₹1,03,000' },
      { grade: 'Grade 11–12', tuition: '₹78,000', activity: '₹18,000', transport: '₹14,000', total: '₹1,10,000' },
    ],
    busRoutes: [
      { id: 'r2a', name: 'Route A – Koregaon Park',  stops: ['Koregaon Park', 'East Street', 'MG Road', 'Camp', 'School'], timing: '7:00 AM – 7:40 AM', returnTime: '4:00 PM', color: '#F59E0B' },
      { id: 'r2b', name: 'Route B – Baner / Aundh',  stops: ['Baner', 'Aundh', 'FC Road', 'Camp', 'School'], timing: '6:45 AM – 7:40 AM', returnTime: '4:00 PM', color: '#10B981' },
      { id: 'r2c', name: 'Route C – Hadapsar',        stops: ['Hadapsar', 'Wanowrie', 'Fatima Nagar', 'School'], timing: '7:05 AM – 7:40 AM', returnTime: '4:00 PM', color: '#3B82F6' },
      { id: 'r2d', name: 'Route D – Kothrud',         stops: ['Kothrud', 'Karve Road', 'Deccan', 'School'], timing: '7:10 AM – 7:40 AM', returnTime: '4:00 PM', color: '#8B5CF6' },
    ],
    landmarks: [
      { name: 'Ruby Hall Clinic',     type: 'hospital',  lat: 18.5190, lng: 73.8570 },
      { name: 'Camp Market',          type: 'market',    lat: 18.5210, lng: 73.8550 },
      { name: 'Pune Railway Station', type: 'train',     lat: 18.5279, lng: 73.8741 },
      { name: 'East Street Mall',     type: 'market',    lat: 18.5170, lng: 73.8600 },
      { name: 'Central Bus Stand',    type: 'bus',       lat: 18.5289, lng: 73.8630 },
    ],
    commonAreas: ['Koregaon Park', 'Baner', 'Aundh', 'Hadapsar', 'Kothrud', 'Wakad', 'Hinjewadi', 'Viman Nagar'],
  },

  // ── 3 · Vidya Niketan Bangalore ───────────────────────────
  {
    id: '3',
    name: 'Vidya Niketan School',
    shortName: 'VNS',
    board: 'State Board',
    city: 'Bangalore',
    state: 'Karnataka',
    area: 'Koramangala',
    rating: 4.3,
    reviewCount: 312,
    feesLabel: '45,000',
    feesAnnual: 45000,
    hiddenFees: [
      { label: 'Books & Stationery', amount: '₹3,800' },
      { label: 'Uniform', amount: '₹2,200' },
      { label: 'Sports Kit', amount: '₹1,200' },
    ],
    activityFees: [
      { item: 'Yoga / Sports', amount: '₹400/term' },
      { item: 'Art & Craft', amount: '₹300/term' },
    ],
    type: 'Aided',
    gender: 'Co-Ed',
    founded: 1978,
    students: 4500,
    teachers: 220,
    passRate: 94,
    hostel: false,
    hostelDetails: { available: false, capacity: 0, feesTermly: 'N/A', mealsIncluded: false, mealsPlan: '', security: '', facilities: [], rules: [] },
    transport: true,
    transportRouteCount: 8,
    facilities: ['Library', 'Computer Lab', 'Sports Ground', 'Cafeteria', 'Science Lab', 'Art Room'],
    about: 'Vidya Niketan School is a well-established Karnataka State Board institution serving the community for over 45 years. Known for affordable quality education and strong community roots in Koramangala — one of Bangalore\'s most dynamic tech neighbourhoods. The school operates both Kannada and English medium sections, making it exceptionally welcoming to families from across India. With 8 bus routes covering the city\'s major tech corridors, it is the top choice for IT sector families.',
    highlights: [
      'Most affordable quality school in Koramangala — ₹45K/yr all-inclusive',
      'Largest sports ground among government-aided schools in the area',
      '8 bus routes covering major tech corridors (HSR, Electronic City, Whitefield)',
      'Kannada + English medium available — ideal for out-of-state families',
      'Open admissions throughout the year based on seat availability',
    ],
    admissionDifficulty: 'Open',
    relocationScore: 8,
    principal: 'Mr. Venkatesh Rao',
    principalMessage: 'Quality education should be accessible to all. We are committed to providing excellent learning opportunities at affordable costs, nurturing every child to their fullest potential.',
    phone: '+91 XX XXXX XXXX',
    email: 'info@vidyaniketan.edu.in',
    whatsapp: '+91 XXXXX XXXXX',
    address: '12th Main, Koramangala 5th Block, Bangalore, Karnataka 560034',
    lat: 12.9352,
    lng: 77.6245,
    areaInsights: [
      { label: 'Avg Rent (2BHK nearby)', value: '₹28,000–₹45,000/mo' },
      { label: 'Nearest Metro', value: 'Jayanagar (2.1 km)' },
      { label: 'Area Character', value: 'Tech hub, cosmopolitan, fast-growing' },
      { label: 'Safety Rating', value: '8.5 / 10' },
    ],
    feeRows: [
      { grade: 'Grade 1–2',   tuition: '₹28,000', activity: '₹6,000', transport: '₹9,000', total: '₹43,000' },
      { grade: 'Grade 3–5',   tuition: '₹30,000', activity: '₹7,000', transport: '₹9,000', total: '₹46,000' },
      { grade: 'Grade 6–8',   tuition: '₹33,000', activity: '₹8,000', transport: '₹9,000', total: '₹50,000' },
      { grade: 'Grade 9–10',  tuition: '₹36,000', activity: '₹8,000', transport: '₹9,000', total: '₹53,000' },
      { grade: 'Grade 11–12', tuition: '₹40,000', activity: '₹9,000', transport: '₹9,000', total: '₹58,000' },
    ],
    busRoutes: [
      { id: 'r3a', name: 'Route A – Marathahalli',    stops: ['Marathahalli', 'Kalyananagar', 'Indiranagar', 'Koramangala', 'School'], timing: '6:55 AM – 7:50 AM', returnTime: '4:30 PM', color: '#F59E0B' },
      { id: 'r3b', name: 'Route B – Electronic City', stops: ['Electronic City Phase 2', 'HSR Layout', 'BTM Layout', 'Koramangala', 'School'], timing: '6:40 AM – 7:50 AM', returnTime: '4:30 PM', color: '#10B981' },
      { id: 'r3c', name: 'Route C – Bellandur',       stops: ['Bellandur', 'Sarjapur Road', 'Koramangala 1st Block', 'School'], timing: '6:50 AM – 7:50 AM', returnTime: '4:30 PM', color: '#3B82F6' },
      { id: 'r3d', name: 'Route D – Whitefield',      stops: ['Whitefield', 'Mahadevpura', 'Indiranagar', 'School'], timing: '6:30 AM – 7:50 AM', returnTime: '4:30 PM', color: '#8B5CF6' },
      { id: 'r3e', name: 'Route E – Banashankari',    stops: ['Banashankari', 'Jayanagar', 'Koramangala', 'School'], timing: '7:05 AM – 7:50 AM', returnTime: '4:30 PM', color: '#EF4444' },
      { id: 'r3f', name: 'Route F – JP Nagar',        stops: ['JP Nagar 6th Phase', 'Bannerghatta Road', 'Koramangala', 'School'], timing: '7:00 AM – 7:50 AM', returnTime: '4:30 PM', color: '#06B6D4' },
      { id: 'r3g', name: 'Route G – Rajajinagar',     stops: ['Rajajinagar', 'Vijayanagar', 'Jayanagar', 'School'], timing: '6:50 AM – 7:50 AM', returnTime: '4:30 PM', color: '#F97316' },
      { id: 'r3h', name: 'Route H – Yelahanka',       stops: ['Yelahanka', 'Hebbal', 'Ulsoor', 'School'], timing: '6:25 AM – 7:50 AM', returnTime: '4:30 PM', color: '#84CC16' },
    ],
    landmarks: [
      { name: 'Manipal Hospital',  type: 'hospital',  lat: 12.9400, lng: 77.6220 },
      { name: 'Forum Mall',        type: 'market',    lat: 12.9340, lng: 77.6230 },
      { name: 'BTM Bus Terminal',  type: 'bus',       lat: 12.9300, lng: 77.6180 },
      { name: 'Jayanagar Market',  type: 'market',    lat: 12.9280, lng: 77.5990 },
      { name: 'Koramangala Park',  type: 'landmark',  lat: 12.9370, lng: 77.6200 },
    ],
    commonAreas: ['Marathahalli', 'Electronic City', 'Whitefield', 'Bellandur', 'JP Nagar', 'Banashankari', 'Indiranagar', 'HSR Layout'],
  },

  // ── 4 · Ecole Mondiale Mumbai ─────────────────────────────
  {
    id: '4',
    name: 'Ecole Mondiale',
    shortName: 'EM',
    board: 'IB',
    city: 'Mumbai',
    state: 'Maharashtra',
    area: 'Juhu',
    rating: 4.9,
    reviewCount: 156,
    feesLabel: '4,50,000',
    feesAnnual: 450000,
    hiddenFees: [
      { label: 'IB Examination Fees', amount: '₹85,000' },
      { label: 'Laptop (mandatory)',   amount: '₹70,000' },
      { label: 'Field Trips (annual)', amount: '₹25,000' },
      { label: 'Resource Materials',  amount: '₹15,000' },
    ],
    activityFees: [
      { item: 'CAS Programme (IB)', amount: 'Included' },
      { item: 'MUN participation',  amount: '₹5,000/event' },
      { item: 'International Exchange', amount: '₹80,000 (optional)' },
      { item: 'Summer Programme (MIT/Oxford)', amount: '₹1,20,000 (optional)' },
    ],
    type: 'Private',
    gender: 'Co-Ed',
    founded: 2002,
    students: 1200,
    teachers: 95,
    passRate: 99,
    hostel: false,
    hostelDetails: { available: false, capacity: 0, feesTermly: 'N/A', mealsIncluded: false, mealsPlan: '', security: '', facilities: [], rules: [] },
    transport: false,
    transportRouteCount: 0,
    facilities: ['Swimming Pool', 'Library', 'Computer Lab', 'Science Lab', 'Art Room', 'Auditorium'],
    about: 'Ecole Mondiale is Mumbai\'s premier International Baccalaureate school, offering a truly global education experience on a stunning Juhu campus. The school\'s IB average score of 36/45 is among the highest in India, with 100% university placement in top institutions worldwide including Ivy League, Oxford, Cambridge and IIT. With 18 nationalities represented, students develop a genuinely international perspective while staying rooted in Indian values.',
    highlights: [
      'IB average score of 36/45 — among the highest in India',
      '100% university placement in the last 5 batches',
      'Partnerships with Oxford, Cambridge, and MIT for summer programmes',
      'Multicultural student body — 18 nationalities represented',
      'Dedicated university counsellor from Grade 9 onwards',
    ],
    admissionDifficulty: 'Competitive',
    relocationScore: 6,
    principal: 'Dr. Priya Sharma',
    principalMessage: 'We create internationally-minded learners who think critically and act compassionately in our interconnected world. Excellence here is measured not just by scores but by the quality of questions our students ask.',
    phone: '+91 XX XXXX XXXX',
    email: 'admissions@ecolemondiale.edu.in',
    whatsapp: '+91 XXXXX XXXXX',
    address: 'JVPD Scheme, Juhu, Mumbai, Maharashtra 400049',
    lat: 19.0760,
    lng: 72.8777,
    areaInsights: [
      { label: 'Avg Rent (2BHK nearby)', value: '₹55,000–₹1,10,000/mo' },
      { label: 'Nearest Metro', value: 'Andheri (2.5 km)' },
      { label: 'Area Character', value: 'Upscale seaside — affluent, expat-heavy' },
      { label: 'Safety Rating', value: '9 / 10' },
    ],
    feeRows: [
      { grade: 'Grade 1–5 (PYP)',    tuition: '₹3,00,000', activity: '₹80,000', transport: '₹0', total: '₹3,80,000' },
      { grade: 'Grade 6–8 (MYP I)',  tuition: '₹3,40,000', activity: '₹90,000', transport: '₹0', total: '₹4,30,000' },
      { grade: 'Grade 9–10 (MYP II)',tuition: '₹3,60,000', activity: '₹90,000', transport: '₹0', total: '₹4,50,000' },
      { grade: 'Grade 11 (DP Yr 1)', tuition: '₹3,80,000', activity: '₹1,00,000', transport: '₹0', total: '₹4,80,000' },
      { grade: 'Grade 12 (DP Yr 2)', tuition: '₹3,80,000', activity: '₹1,00,000', transport: '₹0', total: '₹4,80,000' },
    ],
    busRoutes: [],   // no school bus; private transport only
    landmarks: [
      { name: 'Kokilaben Hospital',  type: 'hospital',  lat: 19.0770, lng: 72.8620 },
      { name: 'Juhu Beach',          type: 'landmark',  lat: 19.0970, lng: 72.8260 },
      { name: 'JVPD Market',         type: 'market',    lat: 19.0740, lng: 72.8700 },
      { name: 'Andheri Station',     type: 'train',     lat: 19.1197, lng: 72.8468 },
      { name: 'Lokhandwala Market',  type: 'market',    lat: 19.1290, lng: 72.8330 },
    ],
    commonAreas: ['Andheri West', 'Santacruz', 'Vile Parle', 'Bandra', 'Versova', 'Lokhandwala', 'Powai', 'Goregaon'],
  },

  // ── 5 · Kendriya Vidyalaya Delhi ──────────────────────────
  {
    id: '5',
    name: 'Kendriya Vidyalaya',
    shortName: 'KV',
    board: 'CBSE',
    city: 'Delhi',
    state: 'Delhi',
    area: 'Vasant Vihar',
    rating: 4.4,
    reviewCount: 567,
    feesLabel: '12,000',
    feesAnnual: 12000,
    hiddenFees: [
      { label: 'VVN (Vidyalaya Vikas Nidhi)', amount: '₹500/yr' },
      { label: 'Computer Fee', amount: '₹100/mo' },
      { label: 'Library Fee', amount: '₹200/yr' },
    ],
    activityFees: [
      { item: 'NCC / Scouts / Guides', amount: 'Nil' },
      { item: 'Sports (all)', amount: 'Nil' },
      { item: 'Cultural activities', amount: 'Nil' },
    ],
    type: 'Government',
    gender: 'Co-Ed',
    founded: 1963,
    students: 5200,
    teachers: 289,
    passRate: 96,
    hostel: true,
    hostelDetails: {
      available: true,
      capacity: 120,
      feesTermly: '₹8,500',
      mealsIncluded: true,
      mealsPlan: '3 meals daily. Subsidised government canteen rates. No non-veg on premises. Weekly special meal on Sundays.',
      security: '24/7 guard, CCTV, warden quarters inside compound, in-house medical nurse.',
      facilities: ['Shared dormitories (4–6 per room)', 'Common study hall', 'Indoor games room', 'Medical room with nurse', 'Reading corner'],
      rules: ['Strict 9 PM curfew', 'Weekly home visits on Sundays only', 'No personal electronic devices on weekdays', 'Mandatory study hour 6–8 PM'],
    },
    transport: true,
    transportRouteCount: 5,
    facilities: ['Library', 'Computer Lab', 'Sports Ground', 'Cafeteria', 'Science Lab', 'Auditorium'],
    about: 'Kendriya Vidyalaya, Vasant Vihar is part of the prestigious KV network run by the Ministry of Education, providing quality CBSE education at highly subsidised fees. Among the largest KVs in South Delhi with over 5,200 students, it is the go-to school for central government employees — particularly those on transfers. The TC transfer policy makes this school the #1 relocation-friendly school in India, with instant admission for families moving between government postings.',
    highlights: [
      'Fees just ₹12,000/yr — best value CBSE in South Delhi',
      'Priority admissions for government employees (transferable job families)',
      'Largest NCC battalion among KVs in the Delhi region',
      'Acceptance of Transfer Certificates from any KV in India — instant admission',
      'National-level sports exposure through KV Sangathan tournaments',
    ],
    admissionDifficulty: 'Moderate',
    relocationScore: 10,
    principal: 'Sh. Rajesh Kumar Gupta',
    principalMessage: 'We follow the KV motto: Reveal thyself. We work to unveil the potential of every student through discipline, character, and dedication to learning.',
    phone: '+91 XX XXXX XXXX',
    email: 'kvvasantvihar@kvsangathan.nic.in',
    whatsapp: '+91 XXXXX XXXXX',
    address: 'Vasant Vihar, New Delhi, Delhi 110057',
    lat: 28.5355,
    lng: 77.1549,
    areaInsights: [
      { label: 'Avg Rent (2BHK nearby)', value: '₹30,000–₹55,000/mo' },
      { label: 'Nearest Metro', value: 'Vasant Vihar (0.4 km)' },
      { label: 'Area Character', value: 'Embassy district — premium, very safe' },
      { label: 'Safety Rating', value: '9.5 / 10' },
    ],
    feeRows: [
      { grade: 'Grade 1–2',   tuition: '₹2,400',  activity: '₹600',   transport: '₹3,600', total: '₹6,600' },
      { grade: 'Grade 3–5',   tuition: '₹3,600',  activity: '₹600',   transport: '₹3,600', total: '₹7,800' },
      { grade: 'Grade 6–8',   tuition: '₹6,000',  activity: '₹1,200', transport: '₹3,600', total: '₹10,800' },
      { grade: 'Grade 9–10',  tuition: '₹7,200',  activity: '₹1,200', transport: '₹3,600', total: '₹12,000' },
      { grade: 'Grade 11–12', tuition: '₹9,600',  activity: '₹1,200', transport: '₹3,600', total: '₹14,400' },
    ],
    busRoutes: [
      { id: 'r5a', name: 'Route A – Vasant Kunj',  stops: ['Vasant Kunj Sec D', 'Munirka', 'Vasant Vihar', 'School'], timing: '7:05 AM – 7:45 AM', returnTime: '2:45 PM', color: '#F59E0B' },
      { id: 'r5b', name: 'Route B – Saket',        stops: ['Saket', 'Malviya Nagar', 'Vasant Vihar', 'School'], timing: '7:00 AM – 7:45 AM', returnTime: '2:45 PM', color: '#10B981' },
      { id: 'r5c', name: 'Route C – Dhaula Kuan',  stops: ['Dhaula Kuan', 'RK Puram Sec 6', 'Vasant Vihar', 'School'], timing: '7:10 AM – 7:45 AM', returnTime: '2:45 PM', color: '#3B82F6' },
      { id: 'r5d', name: 'Route D – Mehrauli',     stops: ['Mehrauli', 'Qutab Minar', 'Hauz Khas', 'School'], timing: '7:00 AM – 7:45 AM', returnTime: '2:45 PM', color: '#8B5CF6' },
      { id: 'r5e', name: 'Route E – Dwarka',       stops: ['Dwarka Sec 21', 'Palam', 'Kapashera', 'Vasant Vihar', 'School'], timing: '6:40 AM – 7:45 AM', returnTime: '2:45 PM', color: '#EF4444' },
    ],
    landmarks: [
      { name: 'Safdarjung Hospital', type: 'hospital',  lat: 28.5681, lng: 77.2083 },
      { name: 'Vasant Vihar Market', type: 'market',    lat: 28.5360, lng: 77.1530 },
      { name: 'Vasant Vihar Metro',  type: 'bus',       lat: 28.5342, lng: 77.1527 },
      { name: 'IIT Delhi Gate',      type: 'landmark',  lat: 28.5448, lng: 77.1926 },
      { name: 'Priya Cinema Complex',type: 'market',    lat: 28.5374, lng: 77.1579 },
    ],
    commonAreas: ['Vasant Kunj', 'Saket', 'Malviya Nagar', 'Dhaula Kuan', 'Mehrauli', 'Dwarka', 'RK Puram', 'Green Park'],
  },

  // ── 6 · Sri Ram School Gurugram ───────────────────────────
  {
    id: '6',
    name: 'Sri Ram School',
    shortName: 'SRS',
    board: 'CBSE',
    city: 'Delhi',
    state: 'Delhi',
    area: 'Moulsari',
    rating: 4.7,
    reviewCount: 198,
    feesLabel: '1,80,000',
    feesAnnual: 180000,
    hiddenFees: [
      { label: 'Annual Development Fund', amount: '₹25,000' },
      { label: 'Uniform (full set)', amount: '₹8,500' },
      { label: 'Smart devices', amount: '₹15,000' },
      { label: 'Annual trip (optional)', amount: '₹18,000' },
    ],
    activityFees: [
      { item: 'Equestrian (optional)', amount: '₹8,000/term' },
      { item: 'Golf Academy', amount: '₹12,000/term' },
      { item: 'Debate / MUN', amount: '₹3,000/event' },
      { item: 'Robotics & AI Lab', amount: '₹4,000/term' },
    ],
    type: 'Private',
    gender: 'Co-Ed',
    founded: 1988,
    students: 2600,
    teachers: 165,
    passRate: 98,
    hostel: false,
    hostelDetails: { available: false, capacity: 0, feesTermly: 'N/A', mealsIncluded: false, mealsPlan: '', security: '', facilities: [], rules: [] },
    transport: true,
    transportRouteCount: 7,
    facilities: ['Swimming Pool', 'Library', 'Computer Lab', 'Sports Ground', 'Cafeteria', 'Science Lab', 'Art Room'],
    about: 'Sri Ram School is consistently ranked the #1 day school in NCR, known for its innovative project-based learning and emphasis on holistic development. Located in the heart of Gurugram\'s prestigious DLF Phase 3, it draws students from the city\'s corporate elite. With over 40 clubs and activities and a strong IIT/AIIMS pipeline, Sri Ram sets the benchmark for CBSE education in the National Capital Region.',
    highlights: [
      'Ranked #1 day school in NCR by Education World 2025',
      'Extensive co-curricular portfolio — 40+ clubs and activities',
      'Strong IIT/AIIMS alumni pipeline — 35 selections in 2025',
      'Project-based learning approach adopted school-wide since 2020',
      'Dedicated "New Student Buddy" programme for relocating children',
    ],
    admissionDifficulty: 'Competitive',
    relocationScore: 8,
    principal: 'Mrs. Aarti Chopra',
    principalMessage: 'At Sri Ram, we don\'t just teach curriculum — we ignite curiosity and help children discover their passions. Our graduates don\'t just clear exams; they create solutions.',
    phone: '+91 XX XXXX XXXX',
    email: 'info@sriramschool.edu.in',
    whatsapp: '+91 XXXXX XXXXX',
    address: 'Moulsari Avenue, DLF Phase 3, Gurugram, Haryana 122002',
    lat: 28.4595,
    lng: 77.0266,
    areaInsights: [
      { label: 'Avg Rent (2BHK nearby)', value: '₹35,000–₹65,000/mo' },
      { label: 'Nearest Metro', value: 'Sikanderpur (1.8 km)' },
      { label: 'Area Character', value: 'Corporate hub — DLF, Cyber City nearby' },
      { label: 'Safety Rating', value: '8.5 / 10' },
    ],
    feeRows: [
      { grade: 'Grade 1–2',   tuition: '₹1,20,000', activity: '₹24,000', transport: '₹24,000', total: '₹1,68,000' },
      { grade: 'Grade 3–5',   tuition: '₹1,28,000', activity: '₹26,000', transport: '₹24,000', total: '₹1,78,000' },
      { grade: 'Grade 6–8',   tuition: '₹1,40,000', activity: '₹28,000', transport: '₹24,000', total: '₹1,92,000' },
      { grade: 'Grade 9–10',  tuition: '₹1,52,000', activity: '₹30,000', transport: '₹24,000', total: '₹2,06,000' },
      { grade: 'Grade 11–12', tuition: '₹1,64,000', activity: '₹32,000', transport: '₹24,000', total: '₹2,20,000' },
    ],
    busRoutes: [
      { id: 'r6a', name: 'Route A – DLF Phase 1',     stops: ['DLF Phase 1', 'Sikanderpur', 'MG Road', 'School'], timing: '7:00 AM – 7:40 AM', returnTime: '3:30 PM', color: '#F59E0B' },
      { id: 'r6b', name: 'Route B – Golf Course Rd',  stops: ['Sector 54', 'Golf Course Rd', 'DLF Phase 3', 'School'], timing: '7:05 AM – 7:40 AM', returnTime: '3:30 PM', color: '#10B981' },
      { id: 'r6c', name: 'Route C – Sohna Road',      stops: ['Sector 50', 'South City 2', 'Sohna Rd', 'School'], timing: '6:50 AM – 7:40 AM', returnTime: '3:30 PM', color: '#3B82F6' },
      { id: 'r6d', name: 'Route D – NH48 Corridor',   stops: ['Signature Tower', 'MG Road', 'Sector 14', 'School'], timing: '7:00 AM – 7:40 AM', returnTime: '3:30 PM', color: '#8B5CF6' },
      { id: 'r6e', name: 'Route E – South Delhi',     stops: ['Saket', 'DLF Cyber City', 'School'], timing: '7:10 AM – 7:40 AM', returnTime: '3:30 PM', color: '#EF4444' },
      { id: 'r6f', name: 'Route F – Dwarka',          stops: ['Dwarka Sec 10', 'Kapashera', 'NH48', 'School'], timing: '6:45 AM – 7:40 AM', returnTime: '3:30 PM', color: '#06B6D4' },
      { id: 'r6g', name: 'Route G – Faridabad',       stops: ['Sector 29 Faridabad', 'Badkhal', 'NH48', 'School'], timing: '6:30 AM – 7:40 AM', returnTime: '3:30 PM', color: '#F97316' },
    ],
    landmarks: [
      { name: 'Medanta Hospital',  type: 'hospital',  lat: 28.4406, lng: 77.0432 },
      { name: 'DLF Cyber Hub',     type: 'market',    lat: 28.4947, lng: 77.0901 },
      { name: 'Sikanderpur Metro', type: 'bus',       lat: 28.4797, lng: 77.0784 },
      { name: 'Ambience Mall',     type: 'market',    lat: 28.4799, lng: 77.0929 },
      { name: 'IFFCO Chowk',       type: 'landmark',  lat: 28.4735, lng: 77.0800 },
    ],
    commonAreas: ['DLF Phase 1', 'Golf Course Road', 'Sikanderpur', 'Sector 50', 'Saket Delhi', 'Dwarka', 'Faridabad', 'South Delhi'],
  },

  // ── 7 · Hyderabad Public School ───────────────────────────
  {
    id: '7',
    name: 'Hyderabad Public School',
    shortName: 'HPS',
    board: 'ICSE',
    city: 'Hyderabad',
    state: 'Telangana',
    area: 'Banjara Hills',
    rating: 4.5,
    reviewCount: 143,
    feesLabel: '1,40,000',
    feesAnnual: 140000,
    hiddenFees: [
      { label: 'Security Deposit (refundable)', amount: '₹50,000' },
      { label: 'Annual Maintenance', amount: '₹8,000' },
      { label: 'Lab Usage Fee', amount: '₹4,000' },
      { label: 'Swimming Fee (mandatory)', amount: '₹6,000' },
    ],
    activityFees: [
      { item: 'Swimming (mandatory)', amount: '₹2,000/term' },
      { item: 'Coding Club', amount: '₹1,500/term' },
      { item: 'Music / Carnatic', amount: '₹1,000/term' },
    ],
    type: 'Private',
    gender: 'Co-Ed',
    founded: 2008,
    students: 1800,
    teachers: 120,
    passRate: 97,
    hostel: true,
    hostelDetails: {
      available: true,
      capacity: 180,
      feesTermly: '₹32,000',
      mealsIncluded: true,
      mealsPlan: '3 meals + evening snacks. Both veg and non-veg options. Weekly special Sunday meal. Hyderabadi biryani every Friday!',
      security: 'CCTV across entire campus, separate boys & girls residential blocks, female wardens in girls hostel, night medical staff on call.',
      facilities: ['AC twin-sharing rooms', 'Common TV lounge', 'Study room 24/7', 'Gym access evenings', 'Medical room with doctor visits'],
      rules: ['Out-pass required for weekend visits', 'Mobile phones allowed on weekends only', 'Lights out 10:30 PM', 'Monthly parent meeting mandatory'],
    },
    transport: true,
    transportRouteCount: 5,
    facilities: ['Swimming Pool', 'Library', 'Computer Lab', 'Sports Ground', 'Science Lab', 'Cafeteria'],
    about: 'Hyderabad Public School offers a unique blend of ICSE curriculum with modern teaching approaches, providing students with skills needed for the 21st century. Located in the prestigious Banjara Hills, this school has carved a niche as Hyderabad\'s premium ICSE institution. The school\'s compulsory swimming programme, dedicated Telangana state counsellor for relocating families, and mid-year management quota admissions make it particularly welcoming to families from outside the state.',
    highlights: [
      'Compulsory swimming for all students — world-class pool facility',
      'Dedicated Telangana state counsellor for out-of-state families',
      'Strong IT sector alumni in HITEC City — Hyderabad\'s tech community',
      'Mid-year admission available on management quota basis',
      'Telugu language offered as optional second language for non-Telugu students',
    ],
    admissionDifficulty: 'Moderate',
    relocationScore: 9,
    principal: 'Dr. Lakshmi Prasad',
    principalMessage: 'Excellence is our tradition, innovation is our future. We prepare students to lead with confidence, compassion and the courage to question the world around them.',
    phone: '+91 XX XXXX XXXX',
    email: 'admissions@hpshyderabad.edu.in',
    whatsapp: '+91 XXXXX XXXXX',
    address: 'Road 10, Banjara Hills, Hyderabad, Telangana 500034',
    lat: 17.4150,
    lng: 78.4400,
    areaInsights: [
      { label: 'Avg Rent (2BHK nearby)', value: '₹20,000–₹38,000/mo' },
      { label: 'Nearest Metro', value: 'Jubilee Hills (1.0 km)' },
      { label: 'Area Character', value: 'Premium residential, diplomatic zone' },
      { label: 'Safety Rating', value: '9 / 10' },
    ],
    feeRows: [
      { grade: 'Grade 1–2',   tuition: '₹88,000',  activity: '₹20,000', transport: '₹18,000', total: '₹1,26,000' },
      { grade: 'Grade 3–5',   tuition: '₹96,000',  activity: '₹22,000', transport: '₹18,000', total: '₹1,36,000' },
      { grade: 'Grade 6–8',   tuition: '₹1,04,000', activity: '₹24,000', transport: '₹18,000', total: '₹1,46,000' },
      { grade: 'Grade 9–10',  tuition: '₹1,12,000', activity: '₹26,000', transport: '₹18,000', total: '₹1,56,000' },
      { grade: 'Grade 11–12', tuition: '₹1,20,000', activity: '₹28,000', transport: '₹18,000', total: '₹1,66,000' },
    ],
    busRoutes: [
      { id: 'r7a', name: 'Route A – HITEC City',  stops: ['HITEC City', 'Madhapur', 'Jubilee Hills', 'Banjara Hills', 'School'], timing: '7:00 AM – 7:50 AM', returnTime: '4:15 PM', color: '#F59E0B' },
      { id: 'r7b', name: 'Route B – Kondapur',    stops: ['Kondapur', 'Gachibowli', 'Banjara Hills', 'School'], timing: '6:55 AM – 7:50 AM', returnTime: '4:15 PM', color: '#10B981' },
      { id: 'r7c', name: 'Route C – Secunderabad',stops: ['Secunderabad Station', 'Begumpet', 'Somajiguda', 'School'], timing: '6:50 AM – 7:50 AM', returnTime: '4:15 PM', color: '#3B82F6' },
      { id: 'r7d', name: 'Route D – Ameerpet',    stops: ['Ameerpet', 'Punjagutta', 'Raj Bhavan Road', 'School'], timing: '7:05 AM – 7:50 AM', returnTime: '4:15 PM', color: '#8B5CF6' },
      { id: 'r7e', name: 'Route E – LB Nagar',    stops: ['LB Nagar', 'Dilsukhnagar', 'Kothapet', 'Malakpet', 'School'], timing: '6:40 AM – 7:50 AM', returnTime: '4:15 PM', color: '#EF4444' },
    ],
    landmarks: [
      { name: 'Continental Hospital',    type: 'hospital',  lat: 17.4120, lng: 78.4360 },
      { name: 'GVK One Mall',            type: 'market',    lat: 17.4160, lng: 78.4530 },
      { name: 'Jubilee Hills CheckPost', type: 'landmark',  lat: 17.4320, lng: 78.4200 },
      { name: 'Peddamma Temple Metro',   type: 'bus',       lat: 17.4138, lng: 78.4624 },
      { name: 'Road No.12 Market',       type: 'market',    lat: 17.4200, lng: 78.4460 },
    ],
    commonAreas: ['HITEC City', 'Kondapur', 'Secunderabad', 'Ameerpet', 'LB Nagar', 'Gachibowli', 'Madhapur', 'Begumpet'],
  },

  // ── 8 · GD Goenka Kolkata ─────────────────────────────────
  {
    id: '8',
    name: 'GD Goenka School',
    shortName: 'GDG',
    board: 'CBSE',
    city: 'Kolkata',
    state: 'West Bengal',
    area: 'New Town',
    rating: 4.4,
    reviewCount: 276,
    feesLabel: '95,000',
    feesAnnual: 95000,
    hiddenFees: [
      { label: 'Infrastructure Fee', amount: '₹10,000' },
      { label: 'Books & Material', amount: '₹7,000' },
      { label: 'Uniform (full)', amount: '₹5,500' },
      { label: 'Annual Excursion', amount: '₹8,000' },
    ],
    activityFees: [
      { item: 'Football Academy', amount: '₹1,200/term' },
      { item: 'Art & Craft', amount: '₹800/term' },
      { item: 'Rabindra Sangeet', amount: '₹600/term' },
    ],
    type: 'Private',
    gender: 'Co-Ed',
    founded: 1997,
    students: 3100,
    teachers: 175,
    passRate: 96,
    hostel: true,
    hostelDetails: {
      available: true,
      capacity: 200,
      feesTermly: '₹24,000',
      mealsIncluded: true,
      mealsPlan: '3 meals daily. Bengali and pan-Indian cuisine. Luchi-tarkari on Sunday mornings. Monthly special feast.',
      security: 'CCTV across all floors, 24/7 security personnel, biometric access control, medical room with full-time nurse.',
      facilities: ['Twin-sharing rooms (non-AC)', 'Common room with TV & TT', 'Laundry room', 'Outdoor sports court', 'Library access after school'],
      rules: ['Weekly home visit permitted (Sunday)', 'Device policy — no smartphones during school hours', 'Study hours 7–9 PM daily', 'Morning PT compulsory 5:30 AM'],
    },
    transport: true,
    transportRouteCount: 9,
    facilities: ['Swimming Pool', 'Library', 'Computer Lab', 'Sports Ground', 'Cafeteria', 'Science Lab', 'Art Room'],
    about: 'GD Goenka School Kolkata is part of the prestigious GD Goenka group, offering world-class CBSE education on an 18-acre campus in the planned Rajarhat New Town township. One of the largest private CBSE schools in Kolkata, it serves the city\'s growing IT and corporate community with 9 bus routes covering the entire metro area. The school seamlessly blends Kolkata\'s rich cultural heritage — including Tagore\'s literary tradition — with cutting-edge academics.',
    highlights: [
      'Largest campus among private CBSE schools in Kolkata — 18 acres',
      '9 bus routes spanning the entire Kolkata metro area',
      'GD Goenka network TC transfer accepted across 50+ branches nationally',
      'Rich cultural programme — Kolkata\'s arts & Tagore heritage integrated',
      'New Town location — central to the IT corridor and Rajarhat township',
    ],
    admissionDifficulty: 'Moderate',
    relocationScore: 8,
    principal: 'Mrs. Debika Chatterjee',
    principalMessage: 'We believe in creating well-rounded individuals who excel academically and contribute meaningfully to society. The GD Goenka tradition of excellence finds its finest expression here in the cultural capital of India.',
    phone: '+91 XX XXXX XXXX',
    email: 'kolkata@gdgoenka.edu.in',
    whatsapp: '+91 XXXXX XXXXX',
    address: 'AA-1, New Town, Rajarhat, Kolkata, West Bengal 700135',
    lat: 22.5726,
    lng: 88.4358,
    areaInsights: [
      { label: 'Avg Rent (2BHK nearby)', value: '₹14,000–₹25,000/mo' },
      { label: 'Nearest Metro', value: 'New Town (0.6 km, extended line)' },
      { label: 'Area Character', value: 'Planned township — IT hub, family-friendly' },
      { label: 'Safety Rating', value: '8 / 10' },
    ],
    feeRows: [
      { grade: 'Grade 1–2',   tuition: '₹58,000', activity: '₹14,000', transport: '₹16,000', total: '₹88,000' },
      { grade: 'Grade 3–5',   tuition: '₹64,000', activity: '₹15,000', transport: '₹16,000', total: '₹95,000' },
      { grade: 'Grade 6–8',   tuition: '₹70,000', activity: '₹16,000', transport: '₹16,000', total: '₹1,02,000' },
      { grade: 'Grade 9–10',  tuition: '₹78,000', activity: '₹18,000', transport: '₹16,000', total: '₹1,12,000' },
      { grade: 'Grade 11–12', tuition: '₹84,000', activity: '₹20,000', transport: '₹16,000', total: '₹1,20,000' },
    ],
    busRoutes: [
      { id: 'r8a', name: 'Route A – Salt Lake',  stops: ['Salt Lake Sec V', 'Bidhannagar', 'New Town Gate', 'School'], timing: '6:55 AM – 7:45 AM', returnTime: '4:00 PM', color: '#F59E0B' },
      { id: 'r8b', name: 'Route B – Kasba',      stops: ['Kasba', 'Gariahat', 'EM Bypass', 'School'], timing: '6:45 AM – 7:45 AM', returnTime: '4:00 PM', color: '#10B981' },
      { id: 'r8c', name: 'Route C – Garia',      stops: ['Garia', 'Jadavpur', 'Kasba', 'EM Bypass', 'School'], timing: '6:35 AM – 7:45 AM', returnTime: '4:00 PM', color: '#3B82F6' },
      { id: 'r8d', name: 'Route D – Behala',     stops: ['Behala', 'Tollygunge', 'Gariahat', 'School'], timing: '6:30 AM – 7:45 AM', returnTime: '4:00 PM', color: '#8B5CF6' },
      { id: 'r8e', name: 'Route E – Park Street',stops: ['Park Street', 'Theatre Road', 'Science City', 'School'], timing: '7:00 AM – 7:45 AM', returnTime: '4:00 PM', color: '#EF4444' },
      { id: 'r8f', name: 'Route F – Dum Dum',    stops: ['Dum Dum', 'Airport', 'Baguiati', 'School'], timing: '6:40 AM – 7:45 AM', returnTime: '4:00 PM', color: '#06B6D4' },
      { id: 'r8g', name: 'Route G – Ballygunge', stops: ['Ballygunge', 'Dhakuria', 'Kasba', 'School'], timing: '6:50 AM – 7:45 AM', returnTime: '4:00 PM', color: '#F97316' },
      { id: 'r8h', name: 'Route H – Howrah',     stops: ['Howrah Station', 'BBD Bag', 'Esplanade', 'New Town', 'School'], timing: '6:20 AM – 7:45 AM', returnTime: '4:00 PM', color: '#84CC16' },
      { id: 'r8i', name: 'Route I – Rajarhat',   stops: ['Rajarhat Gopalpur', 'Eco Park Gate', 'School'], timing: '7:10 AM – 7:45 AM', returnTime: '4:00 PM', color: '#A855F7' },
    ],
    landmarks: [
      { name: 'AMRI Hospital Mukundapur', type: 'hospital',  lat: 22.5031, lng: 88.3908 },
      { name: 'City Centre 2',            type: 'market',    lat: 22.5743, lng: 88.4414 },
      { name: 'New Town Bus Terminus',    type: 'bus',       lat: 22.5756, lng: 88.4324 },
      { name: 'TCS-Cognizant IT Park',    type: 'landmark',  lat: 22.5800, lng: 88.4402 },
      { name: 'Eco Park Entrance',        type: 'landmark',  lat: 22.6070, lng: 88.4787 },
    ],
    commonAreas: ['Salt Lake', 'Kasba', 'Garia', 'Behala', 'Park Street', 'Dum Dum', 'Ballygunge', 'Rajarhat'],
  },
];

// ─────────────────────────────────────────────────────────────
//  REVIEWS  — all 8 schools
// ─────────────────────────────────────────────────────────────
export const mockReviews = [
  // School 1 – DPS Chennai
  { id: 'r1', schoolId: '1', author: 'Priya Sundaram', initials: 'PS', rating: 5, date: 'March 2026', text: 'Excellent school for our daughter. The teachers are very supportive and the facilities are top-notch. The school\'s Relocation Desk made our move from Bangalore so much easier — we got admission within a week.', avatarColor: '#8B5CF6', relocated: true, relocatedFrom: 'Bangalore' },
  { id: 'r2', schoolId: '1', author: 'Karthik Ramesh', initials: 'KR', rating: 4, date: 'February 2026', text: 'Good school overall. My son has been here for 3 years and has shown tremendous growth. The transport system is excellent — covers almost all parts of Chennai reliably.', avatarColor: '#10B981', relocated: true, relocatedFrom: 'Delhi' },
  { id: 'r3', schoolId: '1', author: 'Meena Krishnaswamy', initials: 'MK', rating: 5, date: 'January 2026', text: 'One of the best decisions we made for our children. The school has an amazing balance of academic rigor and creative freedom. Highly recommend for parents relocating to Chennai.', avatarColor: '#F59E0B', relocated: false, relocatedFrom: '' },
  { id: 'r4', schoolId: '1', author: 'Suresh Nair', initials: 'SN', rating: 4, date: 'December 2025', text: 'Great infrastructure and dedicated teachers. The admission process was smooth and accommodating to our special needs as a family relocating from Kerala. The bilingual support was a lifesaver.', avatarColor: '#EF4444', relocated: true, relocatedFrom: 'Kerala' },

  // School 2 – Bishops Pune
  { id: 'r5', schoolId: '2', author: 'Arnav Shah', initials: 'AS', rating: 5, date: 'March 2026', text: 'Admitted our son mid-year when we relocated from Mumbai for work. The principal personally met us and ensured a seamless transition. The drama programme is exceptional — our son found his passion within weeks.', avatarColor: '#10B981', relocated: true, relocatedFrom: 'Mumbai' },
  { id: 'r6', schoolId: '2', author: 'Prachi Joshi', initials: 'PJ', rating: 4, date: 'February 2026', text: 'A heritage institution with genuine values. The ICSE curriculum is rigorous but teachers are approachable. Only gripe is the school canteen could be better. Otherwise highly recommended.', avatarColor: '#3B82F6', relocated: false, relocatedFrom: '' },
  { id: 'r7', schoolId: '2', author: 'Siddharth Malhotra', initials: 'SM', rating: 4, date: 'January 2026', text: 'Transferred from DPS Delhi and was worried about the ICSE board switch. The academic team assigned a mentor for my daughter who helped her get up to speed in 3 weeks. Very commendable.', avatarColor: '#8B5CF6', relocated: true, relocatedFrom: 'Delhi' },
  { id: 'r8', schoolId: '2', author: 'Nidhi Deshmukh', initials: 'ND', rating: 5, date: 'December 2025', text: '90 years of legacy and it shows in every aspect — the campus, the teachers, the discipline. This is what real education looks like. Bishops shaped my character in ways I still carry today.', avatarColor: '#F59E0B', relocated: false, relocatedFrom: '' },

  // School 3 – Vidya Niketan Bangalore
  { id: 'r9', schoolId: '3', author: 'Rajesh Kumar', initials: 'RK', rating: 5, date: 'March 2026', text: 'Moved from Chennai and was worried about State Board vs CBSE. Admissions accepted our CBSE certificates without fuss. The 8 bus routes cover our Electronic City area perfectly.', avatarColor: '#10B981', relocated: true, relocatedFrom: 'Chennai' },
  { id: 'r10', schoolId: '3', author: 'Kavitha Reddy', initials: 'KR', rating: 4, date: 'February 2026', text: 'Great value for money. My two kids study here and the overall quality for ₹45,000 per year is unbelievable. The science labs were recently renovated to a very good standard.', avatarColor: '#8B5CF6', relocated: true, relocatedFrom: 'Hyderabad' },
  { id: 'r11', schoolId: '3', author: 'Anand Swamy', initials: 'AS', rating: 4, date: 'January 2026', text: 'Long-established school with a very community-oriented atmosphere. The teachers are caring and approachable. A good choice for families who want quality without the premium price tag.', avatarColor: '#EF4444', relocated: false, relocatedFrom: '' },

  // School 4 – Ecole Mondiale
  { id: 'r12', schoolId: '4', author: 'Ananya Singh', initials: 'AS', rating: 5, date: 'March 2026', text: 'We moved from London and Ecole Mondiale made the IB transition seamless. My daughter\'s TOK teacher is extraordinary. The multicultural environment feels just like an international school abroad.', avatarColor: '#3B82F6', relocated: true, relocatedFrom: 'London (UK)' },
  { id: 'r13', schoolId: '4', author: 'Rahul Bhatia', initials: 'RB', rating: 5, date: 'February 2026', text: 'After CBSE in Delhi, this IB school was a revelation. The CAS programme completely changed my son\'s perspective on education. University counselling from Grade 9 onwards is a huge advantage.', avatarColor: '#10B981', relocated: true, relocatedFrom: 'Delhi' },
  { id: 'r14', schoolId: '4', author: 'Sheena Mathur', initials: 'SM', rating: 4, date: 'January 2026', text: 'Academics are genuinely world-class. Expensive, yes, but every rupee shows in the quality of teaching and resources. The science block is better equipped than most engineering colleges I have seen.', avatarColor: '#F59E0B', relocated: false, relocatedFrom: '' },

  // School 5 – KV Delhi
  { id: 'r15', schoolId: '5', author: 'Sunil Verma', initials: 'SV', rating: 5, date: 'March 2026', text: 'As a Tamil Nadu state government employee transferred to Delhi, KV was the obvious choice. The TC transfer process was completely seamless — admission confirmed within 2 days. My son slotted right in.', avatarColor: '#F59E0B', relocated: true, relocatedFrom: 'Chennai' },
  { id: 'r16', schoolId: '5', author: 'Alka Sharma', initials: 'AS', rating: 4, date: 'February 2026', text: 'Best value government school in South Delhi bar none. Teachers are experienced and genuinely committed. The NCC programme has been transformative for my son\'s confidence and discipline.', avatarColor: '#10B981', relocated: false, relocatedFrom: '' },
  { id: 'r17', schoolId: '5', author: 'Dinesh Tripathi', initials: 'DT', rating: 5, date: 'January 2026', text: 'Transferred from KV Lucknow and the experience was exactly as good here. The KV network truly is a family — teachers, students, culture, curriculum — it\'s all consistent and reliable across every campus.', avatarColor: '#8B5CF6', relocated: true, relocatedFrom: 'Lucknow' },
  { id: 'r18', schoolId: '5', author: 'Poonam Singh', initials: 'PS', rating: 4, date: 'December 2025', text: 'Affordable and reliable. The pass rates speak for themselves. Would easily be 5 stars if the infrastructure received the same level of investment as the teaching quality.', avatarColor: '#EF4444', relocated: true, relocatedFrom: 'Allahabad' },

  // School 6 – Sri Ram School
  { id: 'r19', schoolId: '6', author: 'Vikram Kapoor', initials: 'VK', rating: 5, date: 'March 2026', text: 'Shifted from Kolkata two years ago and Sri Ram\'s buddy programme made my daughter feel at home within a month. The project-based learning approach is genuinely engaging — she never wants to miss school.', avatarColor: '#F59E0B', relocated: true, relocatedFrom: 'Kolkata' },
  { id: 'r20', schoolId: '6', author: 'Neha Agarwal', initials: 'NA', rating: 5, date: 'February 2026', text: 'Ranked #1 for a reason. Facilities, teachers, culture — everything is exceptional. 40+ clubs means my son found his passion in robotics within the first term. The AI lab is state-of-the-art.', avatarColor: '#10B981', relocated: false, relocatedFrom: '' },
  { id: 'r21', schoolId: '6', author: 'Sameer Jain', initials: 'SJ', rating: 4, date: 'January 2026', text: 'Relocated from Hyderabad. Premium fees are justified by premium delivery. Slightly competitive atmosphere which takes adjustment, but that\'s expected for a top NCR school. No regrets.', avatarColor: '#3B82F6', relocated: true, relocatedFrom: 'Hyderabad' },

  // School 7 – HPS Hyderabad
  { id: 'r22', schoolId: '7', author: 'Ravi Kiran', initials: 'RK', rating: 5, date: 'March 2026', text: 'Moved from Pune with our daughter who was nervous about the change. The counsellor assigned to us made the transition incredibly smooth. She dreaded swimming at first — now she\'s on the school team!', avatarColor: '#10B981', relocated: true, relocatedFrom: 'Pune' },
  { id: 'r23', schoolId: '7', author: 'Swathi Narayana', initials: 'SN', rating: 4, date: 'February 2026', text: 'Excellent ICSE school in Hyderabad. The hostel facility is very well managed for our son in Grade 9 — good security, clean rooms and the food is genuinely good by hostel standards.', avatarColor: '#8B5CF6', relocated: false, relocatedFrom: '' },
  { id: 'r24', schoolId: '7', author: 'Suresh Rao', initials: 'SR', rating: 4, date: 'January 2026', text: 'Transferred from Chennai. The Telugu language support for non-Telugu students is a thoughtful touch. Mid-year admission on management quota saved us from waiting a full year. Very grateful.', avatarColor: '#F59E0B', relocated: true, relocatedFrom: 'Chennai' },

  // School 8 – GD Goenka Kolkata
  { id: 'r25', schoolId: '8', author: 'Biplab Sen', initials: 'BS', rating: 5, date: 'March 2026', text: 'All three of my children have studied here. The 18-acre campus gives them space to breathe and grow. The cultural integration — especially Rabindranath Tagore\'s philosophy — is woven into the school\'s DNA.', avatarColor: '#10B981', relocated: false, relocatedFrom: '' },
  { id: 'r26', schoolId: '8', author: 'Aparajita Das', initials: 'AD', rating: 4, date: 'February 2026', text: 'Relocated from Delhi NCR. Was impressed by how quickly the GD Goenka TC from our old branch was processed. The New Town campus is much greener and quieter than I expected — a great environment for learning.', avatarColor: '#3B82F6', relocated: true, relocatedFrom: 'Delhi' },
  { id: 'r27', schoolId: '8', author: 'Sanjay Dey', initials: 'SD', rating: 4, date: 'January 2026', text: 'Mumbai to Kolkata was a big cultural change but GD Goenka\'s pan-India network made the school feel familiar from day one. The football academy here is genuinely excellent — my son trains seriously now.', avatarColor: '#F59E0B', relocated: true, relocatedFrom: 'Mumbai' },
  { id: 'r28', schoolId: '8', author: 'Moumita Roy', initials: 'MR', rating: 5, date: 'December 2025', text: 'The arts and music integration here is outstanding. My daughter attends Rabindra Sangeet classes and it has been a beautiful, enriching experience. This school knows how to honour Bengali heritage while being thoroughly modern.', avatarColor: '#8B5CF6', relocated: false, relocatedFrom: '' },
];

// ─────────────────────────────────────────────────────────────
//  DESIGN HELPERS
// ─────────────────────────────────────────────────────────────
export const boardBadgeClass: Record<string, string> = {
  CBSE: 'badge badge-cbse',
  ICSE: 'badge badge-icse',
  'State Board': 'badge badge-state',
  IB: 'badge badge-ib',
  Government: 'badge badge-govt',
};

export const boardGradient: Record<string, string> = {
  CBSE: 'linear-gradient(135deg,#1D4ED8,#3B82F6)',
  ICSE: 'linear-gradient(135deg,#065F46,#10B981)',
  'State Board': 'linear-gradient(135deg,#B45309,#F59E0B)',
  IB: 'linear-gradient(135deg,#6D28D9,#A855F7)',
  Government: 'linear-gradient(135deg,#9F1239,#EF4444)',
};

export const boardColors: Record<string, string> = {
  CBSE: '#3B82F6',
  ICSE: '#10B981',
  'State Board': '#F59E0B',
  IB: '#A855F7',
};

export const difficultyConfig = {
  Open:        { color: '#10B981', bg: 'rgba(16,185,129,0.12)',  border: 'rgba(16,185,129,0.25)',  label: 'Open Admissions' },
  Moderate:    { color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.25)',  label: 'Moderate Selection' },
  Competitive: { color: '#EF4444', bg: 'rgba(239,68,68,0.12)',  border: 'rgba(239,68,68,0.25)',   label: 'Highly Competitive' },
};

// ─────────────────────────────────────────────────────────────
//  LEGACY GLOBALS  (kept for backward-compat; prefer school.feeRows etc.)
// ─────────────────────────────────────────────────────────────
export const feeStructure = mockSchools[0].feeRows;   // DPS Chennai fallback
export const transportRoutes = mockSchools[0].busRoutes;
export const nearbyLandmarks = mockSchools[0].landmarks;

// ─────────────────────────────────────────────────────────────
//  ADMISSION TIMELINE
// ─────────────────────────────────────────────────────────────
export const admissionTimeline = [
  { step: 1, title: 'Registration Opens', date: 'Oct 15, 2026', status: 'completed', description: 'Online registration portal opens. Create your account and fill in basic details about your child.' },
  { step: 2, title: 'Form Submission',    date: 'Nov 30, 2026', status: 'completed', description: 'Submit completed application form with all required documents.' },
  { step: 3, title: 'Entrance Test',      date: 'Jan 15, 2027', status: 'current',   description: 'Written entrance examination for Grade 4 and above. Sample papers available on school website.' },
  { step: 4, title: 'Parent Interview',   date: 'Feb 1, 2027',  status: 'upcoming',  description: 'One-on-one interaction with the principal and academic coordinator.' },
  { step: 5, title: 'Results Declared',   date: 'Feb 10, 2027', status: 'upcoming',  description: 'Admission results published on school portal. Offers valid for 7 days.' },
  { step: 6, title: 'Fee Payment',        date: 'Feb 20, 2027', status: 'upcoming',  description: 'Pay first term fees to confirm your child\'s seat.' },
  { step: 7, title: 'Orientation Day',    date: 'Mar 5, 2027',  status: 'upcoming',  description: 'Campus orientation for new students and parents. Meet your class teacher.' },
];

// ─────────────────────────────────────────────────────────────
//  SMART MATCH QUESTIONS
// ─────────────────────────────────────────────────────────────
export const smartMatchQuestions = [
  {
    id: 'city',
    text: 'Which city are you relocating to?',
    type: 'single' as const,
    options: ['Chennai', 'Bangalore', 'Mumbai', 'Delhi / NCR', 'Hyderabad', 'Kolkata', 'Pune'],
  },
  {
    id: 'board',
    text: 'Which curriculum do you prefer?',
    type: 'single' as const,
    options: ['CBSE', 'ICSE', 'State Board', 'IB', 'No preference'],
  },
  {
    id: 'budget',
    text: 'What is your annual fee budget?',
    type: 'single' as const,
    options: ['Under ₹50,000', '₹50,000–₹1,50,000', '₹1,50,000–₹3,00,000', 'Above ₹3,00,000'],
  },
  {
    id: 'priorities',
    text: 'What matters most to you?',
    type: 'multi' as const,
    options: ['Hostel availability', 'Strong academics', 'Sports facilities', 'Low fees', 'Relocation-friendly', 'Transport coverage'],
  },
];
