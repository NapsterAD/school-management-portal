
export const seed = {
  attendance: [
    { date: '2026-11-27', status: 'Present' },
    { date: '2026-11-26', status: 'Present' },
    { date: '2026-11-25', status: 'Absent' },
    { date: '2026-11-24', status: 'Present' },
    { date: '2026-11-23', status: 'Present' },
    { date: '2026-11-20', status: 'Present' },
  ],

  homework: [
    { id: 1, subject: 'Mathematics', title: 'Algebra Worksheet', due: '2026-11-30', status: 'Pending' },
    { id: 2, subject: 'Science', title: 'Human Body Project', due: '2026-12-02', status: 'Submitted' },
    { id: 3, subject: 'English', title: 'Essay Writing', due: '2026-12-04', status: 'Pending' },
    { id: 4, subject: 'History', title: 'Chapter Questions', due: '2026-12-05', status: 'Submitted' },
  ],

  results: [
    { subject: 'Mathematics', score: 92, total: 100, grade: 'A+' },
    { subject: 'Science', score: 88, total: 100, grade: 'A' },
    { subject: 'English', score: 85, total: 100, grade: 'A' },
    { subject: 'Social Studies', score: 90, total: 100, grade: 'A+' },
    { subject: 'Computer', score: 96, total: 100, grade: 'A+' },
  ],

  announcements: [
    { id: 1, title: 'Annual Sports Day', message: 'Our Annual Sports Day will be held on the school grounds. All students are encouraged to participate.', date: '2026-12-10', category: 'Event' },
    { id: 2, title: 'Parent-Teacher Meeting', message: 'The next Parent-Teacher Meeting will take place this month. Parents are requested to attend.', date: '2026-12-05', category: 'Notice' },
    { id: 3, title: 'Winter Vacation', message: 'Winter vacation dates will be announced shortly. Please check the school portal for updates.', date: '2026-12-15', category: 'Holiday' },
  ],

  students: [
    { id: 1, name: 'Aarav Sharma', roll: '101', class: 'Class 8', attendance: 96 },
    { id: 2, name: 'Ananya Verma', roll: '102', class: 'Class 8', attendance: 94 },
    { id: 3, name: 'Rohan Gupta', roll: '103', class: 'Class 8', attendance: 89 },
    { id: 4, name: 'Priya Singh', roll: '104', class: 'Class 8', attendance: 98 },
    { id: 5, name: 'Arjun Kumar', roll: '105', class: 'Class 8', attendance: 91 },
    { id: 6, name: 'Meera Patel', roll: '106', class: 'Class 8', attendance: 95 },
  ],

  fees: {
    tuition: 18000,
    transport: 3500,
    paid: 18000,
    due: 3500,
  },
};

export const initial = () => {
  try {
    const saved = localStorage.getItem('northstar-school-data');
    return saved ? { ...seed, ...JSON.parse(saved) } : seed;
  } catch {
    return seed;
  }
};

export const money = (amount) =>
  '₹' + Number(amount).toLocaleString('en-IN');

export const dateLabel = (date) =>
  new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
