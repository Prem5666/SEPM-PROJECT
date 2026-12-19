import { Student, DocumentAccessLog } from '../types';

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-101',
    fullName: 'Karthik S. Rao',
    email: 'karthik.rao@gmail.com',
    mobileNumber: '+91 98450 12345',
    registeredAt: '2026-02-10 14:30',
    targetExam: 'KCET',
    savedPredictionsCount: 4,
    totalDownloads: 3,
    status: 'Active'
  },
  {
    id: 'std-102',
    fullName: 'Priya Narayanan',
    email: 'priya.n@outlook.com',
    mobileNumber: '+91 97410 88219',
    registeredAt: '2026-02-14 09:15',
    targetExam: 'NEET',
    savedPredictionsCount: 6,
    totalDownloads: 5,
    status: 'Active'
  },
  {
    id: 'std-103',
    fullName: 'Mohammed Farhan',
    email: 'farhan.m@yahoo.com',
    mobileNumber: '+91 99801 44520',
    registeredAt: '2026-02-20 18:45',
    targetExam: 'JEE Main',
    savedPredictionsCount: 2,
    totalDownloads: 2,
    status: 'Active'
  },
  {
    id: 'std-104',
    fullName: 'Ananya Deshmukh',
    email: 'ananya.deshmukh@gmail.com',
    mobileNumber: '+91 96112 33490',
    registeredAt: '2026-02-28 11:20',
    targetExam: 'COMEDK',
    savedPredictionsCount: 3,
    totalDownloads: 4,
    status: 'Active'
  }
];

export const INITIAL_ACCESS_LOGS: DocumentAccessLog[] = [
  {
    id: 'log-001',
    materialId: 'mat-001',
    materialTitle: 'KCET & JEE Physics Master Formula Sheet & Short Notes',
    studentId: 'std-101',
    studentEmail: 'karthik.rao@gmail.com',
    studentName: 'Karthik S. Rao',
    action: 'VIEW',
    timestamp: '2026-03-01 10:14:22',
    ipAddress: '157.49.201.12 (Bengaluru, KA)',
    userAgent: 'Chrome 122.0.0 / macOS'
  },
  {
    id: 'log-002',
    materialId: 'mat-001',
    materialTitle: 'KCET & JEE Physics Master Formula Sheet & Short Notes',
    studentId: 'std-101',
    studentEmail: 'karthik.rao@gmail.com',
    studentName: 'Karthik S. Rao',
    action: 'DOWNLOAD',
    timestamp: '2026-03-01 10:18:05',
    ipAddress: '157.49.201.12 (Bengaluru, KA)',
    userAgent: 'Chrome 122.0.0 / macOS'
  },
  {
    id: 'log-003',
    materialId: 'mat-002',
    materialTitle: 'NEET Biology Botany & Zoology High-Yield NCERT Crux',
    studentId: 'std-102',
    studentEmail: 'priya.n@outlook.com',
    studentName: 'Priya Narayanan',
    action: 'VIEW',
    timestamp: '2026-03-02 14:40:11',
    ipAddress: '49.207.214.88 (Mysuru, KA)',
    userAgent: 'Firefox 123.0 / Windows 11'
  },
  {
    id: 'log-004',
    materialId: 'mat-002',
    materialTitle: 'NEET Biology Botany & Zoology High-Yield NCERT Crux',
    studentId: 'std-102',
    studentEmail: 'priya.n@outlook.com',
    studentName: 'Priya Narayanan',
    action: 'DOWNLOAD',
    timestamp: '2026-03-02 14:42:30',
    ipAddress: '49.207.214.88 (Mysuru, KA)',
    userAgent: 'Firefox 123.0 / Windows 11'
  },
  {
    id: 'log-005',
    materialId: 'mat-003',
    materialTitle: 'Calculus & Coordinate Geometry Short Tricks & Solved PYQs',
    studentId: 'std-103',
    studentEmail: 'farhan.m@yahoo.com',
    studentName: 'Mohammed Farhan',
    action: 'DOWNLOAD',
    timestamp: '2026-03-03 08:22:15',
    ipAddress: '106.51.72.31 (Mangaluru, KA)',
    userAgent: 'Edge 122.0 / Windows 10'
  }
];
