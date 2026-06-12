import { imagePath } from '../utils/assets';

export const textSymbols = {
  rupee: '\u20B9',
  arrow: '\u2192',
  bullet: '\u2022',
  chevron: '\u2304',
  menu: '\u2630',
};

export const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: imagePath('icon-dashboard') },
  { id: 'attendance', label: 'Child Attendance', icon: imagePath('icon-attendance') },
  { id: 'academic', label: 'Academic Performance', icon: imagePath('icon-academic') },
  { id: 'notifications', label: 'School Notifications', icon: imagePath('icon-notifications'), badge: 4 },
  { id: 'communication', label: 'Teacher Communication', icon: imagePath('icon-teacher-chat') },
  { id: 'fees', label: 'Fee Payments & Due Dates', icon: imagePath('icon-fees') },
];

export const stats = [
  {
    title: 'Attendance',
    value: '96%',
    caption: 'This Month',
    icon: imagePath('icon-stat-attendance'),
    tone: 'green',
    path: 'M3 35 C18 28 25 33 38 25 S62 34 74 16 S94 30 118 15',
  },
  {
    title: 'Average Score',
    value: '88%',
    caption: 'All Subjects',
    icon: imagePath('icon-stat-score'),
    tone: 'blue',
    path: 'M3 36 C18 34 20 29 35 31 S52 22 62 21 S75 31 88 14 S102 11 118 14',
  },
  {
    title: 'Notifications',
    value: '4',
    caption: 'Unread',
    icon: imagePath('icon-stat-bell'),
    tone: 'orange',
    path: 'M3 34 C20 27 26 33 39 24 S55 29 66 16 S86 24 96 8 S108 9 118 14',
  },
  {
    title: 'Due Amount',
    value: `${textSymbols.rupee}4,500`,
    caption: 'Due on 20 Jun, 2026',
    icon: imagePath('icon-stat-wallet'),
    tone: 'purple',
    path: 'M3 34 C14 31 17 24 29 26 S44 19 50 8 S68 12 77 17 S99 12 118 7',
  },
];

export const notices = [
  { title: 'Annual Day Practice', date: '15 Jun, 2026', time: '10:00 AM', icon: imagePath('icon-annual-day'), tone: 'purple-bg' },
  { title: 'Parent Teacher Meeting', date: '18 Jun, 2026', time: '02:00 PM', icon: imagePath('icon-ptm'), tone: 'green-bg' },
  { title: 'Science Exhibition', date: '28 Jun, 2026', time: '11:00 AM', icon: imagePath('icon-science'), tone: 'orange-bg' },
];

export const teachers = [
  {
    name: 'Mrs. Sarah Wilson',
    subject: 'English Teacher',
    active: true,
    unread: 2,
    image: imagePath('avatar-teacher-1'),
    messages: [
      { from: 'teacher', text: 'Aarav has shown excellent improvement in creative writing. Keep up the great work!', time: '1h ago' },
      { from: 'parent', text: "Thank you ma'am for your guidance and support.", time: 'Just now' },
    ],
  },
  {
    name: 'Mr. Rahul Verma',
    subject: 'Maths Teacher',
    image: imagePath('avatar-teacher-2'),
    messages: [
      { from: 'teacher', text: 'Please ask Aarav to revise fractions and linear equations before Friday.', time: '1d ago' },
      { from: 'parent', text: 'Sure, we will revise both topics today.', time: 'Today' },
    ],
  },
  {
    name: 'Ms. Priya Sharma',
    subject: 'Science Teacher',
    image: imagePath('avatar-teacher-3'),
    messages: [
      { from: 'teacher', text: 'The science project model can be submitted on Monday morning.', time: '2d ago' },
      { from: 'parent', text: 'Thank you for confirming the deadline.', time: '2d ago' },
    ],
  },
];

export const attendanceRows = [
  { subject: 'Mathematics', icon: imagePath('icon-academic'), total: 40, present: 39, absent: 1, percentage: '97.50%' },
  { subject: 'Science', icon: imagePath('icon-science'), total: 38, present: 36, absent: 2, percentage: '94.74%' },
  { subject: 'English', icon: imagePath('icon-school-book'), total: 42, present: 40, absent: 2, percentage: '95.24%' },
  { subject: 'Social Studies', icon: imagePath('icon-panel-performance'), total: 36, present: 34, absent: 2, percentage: '94.44%' },
  { subject: 'Computer', icon: imagePath('icon-panel-fees'), total: 32, present: 31, absent: 1, percentage: '96.88%' },
  { subject: 'Art', icon: imagePath('icon-annual-day'), total: 16, present: 15, absent: 1, percentage: '93.75%' },
  { subject: 'Music', icon: imagePath('icon-heart'), total: 16, present: 16, absent: 0, percentage: '100%' },
  { subject: 'Physical Education', icon: imagePath('icon-attendance'), total: 20, present: 20, absent: 0, percentage: '100%' },
];

export const timetableSlots = ['08:00 - 09:00 AM', '09:00 - 10:00 AM', '10:00 - 11:00 AM', '11:15 - 12:15 PM', '12:15 - 01:15 PM', '01:15 - 02:15 PM', '02:15 - 03:15 PM'];

export const timetableRows = [
  { day: 'Monday', subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer', 'Hindi', 'Physical Edu.'] },
  { day: 'Tuesday', subjects: ['Science', 'Mathematics', 'Hindi', 'English', 'Social Studies', 'Art', 'Library'] },
  { day: 'Wednesday', subjects: ['English', 'Social Studies', 'Mathematics', 'Science', 'Computer', 'Hindi', 'Physical Edu.'] },
  { day: 'Thursday', subjects: ['Mathematics', 'English', 'Science', 'Hindi', 'Social Studies', 'Computer', 'Music'] },
  { day: 'Friday', subjects: ['Science', 'Mathematics', 'English', 'Computer', 'Hindi', 'Art', 'Physical Edu.'] },
  { day: 'Saturday', subjects: ['Social Studies', 'English', 'Mathematics', 'Library', 'Science', 'Music', 'Sports'] },
];

export const resultRows = [
  { subject: 'Mathematics', icon: imagePath('icon-academic'), fullMarks: 100, marks: 92, percentage: '92%', result: 'Pass' },
  { subject: 'Science', icon: imagePath('icon-science'), fullMarks: 100, marks: 88, percentage: '88%', result: 'Pass' },
  { subject: 'English', icon: imagePath('icon-school-book'), fullMarks: 100, marks: 85, percentage: '85%', result: 'Pass' },
  { subject: 'Social Studies', icon: imagePath('icon-panel-performance'), fullMarks: 100, marks: 91, percentage: '91%', result: 'Pass' },
  { subject: 'Hindi', icon: imagePath('icon-morning'), fullMarks: 100, marks: 78, percentage: '78%', result: 'Pass' },
  { subject: 'Computer', icon: imagePath('icon-panel-fees'), fullMarks: 100, marks: 95, percentage: '95%', result: 'Pass' },
  { subject: 'Physical Education', icon: imagePath('icon-attendance'), fullMarks: 100, marks: 97, percentage: '97%', result: 'Pass' },
];

export const notificationMessages = [
  { title: 'Annual Day Practice', body: 'Students should report to the auditorium with their costumes for the rehearsal.', date: '15 Jun, 2026', time: '10:00 AM', tone: 'purple-bg', icon: imagePath('icon-annual-day') },
  { title: 'Parent Teacher Meeting', body: 'PTM is scheduled for grade 7 parents. Please carry the student diary.', date: '18 Jun, 2026', time: '02:00 PM', tone: 'green-bg', icon: imagePath('icon-ptm') },
  { title: 'Science Exhibition', body: 'Final models must be submitted two days before the exhibition date.', date: '28 Jun, 2026', time: '11:00 AM', tone: 'orange-bg', icon: imagePath('icon-science') },
  { title: 'Library Reminder', body: 'Two library books are due for return by this Friday.', date: '21 Jun, 2026', time: '09:30 AM', tone: 'blue-bg', icon: imagePath('icon-school-book') },
];

export const paymentHistory = [
  { receipt: 'RCPT-1027', date: '05 Apr, 2026', amount: `${textSymbols.rupee}25,000`, mode: 'UPI', status: 'Paid' },
  { receipt: 'RCPT-1184', date: '10 May, 2026', amount: `${textSymbols.rupee}20,500`, mode: 'Net Banking', status: 'Paid' },
];

export const dueDates = [
  { item: 'Term 1 Remaining Fee', date: '20 Jun, 2026', amount: `${textSymbols.rupee}4,500`, status: 'Due' },
  { item: 'Transport Fee', date: '05 Jul, 2026', amount: `${textSymbols.rupee}2,000`, status: 'Upcoming' },
];
