export const admissions = [
  { id: 'ADM-2701', name: 'Meera Sinha', grade: 'Grade 6', stage: 'Documents', owner: 'R. Nair', updated: 'Today, 09:20' },
  { id: 'ADM-2702', name: 'Kabir Joshi', grade: 'Grade 9', stage: 'Interview', owner: 'S. Bose', updated: 'Today, 08:45' },
  { id: 'ADM-2703', name: 'Zoya Khan', grade: 'Grade 1', stage: 'New enquiry', owner: 'R. Nair', updated: 'Yesterday' },
  { id: 'ADM-2704', name: 'Arnav Rao', grade: 'Grade 11', stage: 'Decision', owner: 'A. Das', updated: '29 Nov' },
];

export const courses = [
  { id: 'LMS-01', title: 'Mathematics · Class 10-A', teacher: 'Radhika Sengupta', lessons: 18, completion: 78, next: 'Quadratic roots live class' },
  { id: 'LMS-02', title: 'Physics · Class 10-A', teacher: 'Aman Verma', lessons: 14, completion: 64, next: 'Optics lab submission' },
  { id: 'LMS-03', title: 'English · Class 9-B', teacher: 'Neha Roy', lessons: 21, completion: 86, next: 'Literature essay review' },
  { id: 'LMS-04', title: 'Computer Science · Class 11-A', teacher: 'Priya Menon', lessons: 16, completion: 71, next: 'Python module assessment' },
];

export const feeLedger = [
  { receipt: 'NST-REC-2026-8812', item: 'Term 2 tuition and STEM lab', amount: 42500, status: 'Paid', mode: 'UPI', date: '14 Oct 2026' },
  { receipt: 'NST-REC-2026-1920', item: 'Term 1 tuition and annual development', amount: 58000, status: 'Paid', mode: 'Netbanking', date: '05 Jun 2026' },
  { receipt: 'NST-REC-2026-0842', item: 'Uniform, books and sports kit', amount: 14200, status: 'Paid', mode: 'Card', date: '12 Apr 2026' },
  { receipt: 'NST-INV-2027-0104', item: 'Term 3 tuition and composite lab', amount: 42500, status: 'Due soon', mode: 'Auto-debit', date: '10 Jul 2027' },
];

export const examRows = [
  { roll: '01', name: 'Aarav Kumar', maths: 92, science: 88, english: 85, status: 'Ready' },
  { roll: '02', name: 'Ananya Singh', maths: 96, science: 91, english: 90, status: 'Ready' },
  { roll: '03', name: 'Vivaan Patel', maths: 78, science: 82, english: 76, status: 'Review' },
  { roll: '04', name: 'Diya Sharma', maths: 89, science: 94, english: 92, status: 'Ready' },
  { roll: '05', name: 'Reyansh Gupta', maths: null, science: 84, english: 80, status: 'Missing mark' },
];

export const vehicles = [
  { route: 'Route 14', vehicle: 'BR-01-PB-4912', driver: 'Rajesh Tiwari', progress: 72, status: 'On route', next: 'Green Valley · 8 min' },
  { route: 'Route 08', vehicle: 'BR-01-PB-1834', driver: 'Nisha Kumari', progress: 100, status: 'At campus', next: 'North gate' },
  { route: 'Route 21', vehicle: 'BR-01-PB-7310', driver: 'Amit Singh', progress: 38, status: 'Delayed', next: 'Bailey Road · 14 min' },
  { route: 'Route 05', vehicle: 'BR-01-PB-2038', driver: 'Suresh Yadav', progress: 56, status: 'On route', next: 'Patliputra · 11 min' },
];

export const payroll = [
  { id: 'EMP-014', name: 'Radhika Sengupta', role: 'PGT Mathematics', gross: 68400, deductions: 6200, net: 62200, status: 'Processed' },
  { id: 'EMP-027', name: 'Aman Verma', role: 'TGT Science', gross: 58600, deductions: 5100, net: 53500, status: 'Processed' },
  { id: 'EMP-031', name: 'Neha Roy', role: 'TGT English', gross: 56100, deductions: 4800, net: 51300, status: 'Review' },
  { id: 'EMP-044', name: 'K. P. Verma', role: 'Accounts Officer', gross: 49200, deductions: 3900, net: 45300, status: 'Processed' },
];

export const visitors = [
  { pass: 'GP-2026-1184', name: 'Sanjay Mehta', purpose: 'Parent meeting', host: 'Academic office', time: '09:20', status: 'On campus' },
  { pass: 'GP-2026-1185', name: 'Ritu Kapoor', purpose: 'Vendor delivery', host: 'Stores', time: '09:42', status: 'Expected' },
  { pass: 'GP-2026-1186', name: 'Dr. Arif Khan', purpose: 'Student medical review', host: 'Wellness room', time: '10:10', status: 'Approved' },
  { pass: 'GP-2026-1187', name: 'Mohit Das', purpose: 'Maintenance', host: 'Facilities', time: '10:35', status: 'Review' },
];

export const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(value);
