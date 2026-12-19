export type ExamType = 'KCET' | 'NEET' | 'JEE Main' | 'COMEDK';

export type CollegeType = 'Government' | 'Autonomous' | 'Private';

export type AdmissionProbability = 'High Chance' | 'Moderate Chance' | 'Low Chance';

export interface Student {
  id: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  registeredAt: string;
  targetExam?: ExamType;
  savedPredictionsCount?: number;
  totalDownloads?: number;
  status: 'Active' | 'Suspended';
}

export interface AdminUser {
  id: string;
  username: string;
  email: string;
  role: 'admin';
  lastLogin: string;
}

export interface College {
  id: string;
  name: string;
  shortCode: string;
  location: string;
  state: string;
  type: CollegeType;
  established: number;
  rating: number; // e.g. 4.6
  nirfRank?: number;
  image: string;
  website: string;
  accredited: string; // e.g. "NAAC A++", "NBA Accredited"
  campusArea?: string;
  highlights: string[];
}

export interface CutoffRecord {
  id: string;
  collegeId: string;
  collegeName: string;
  exam: ExamType;
  course: string;
  category: string; // e.g. "GM", "2A", "3B", "SC", "ST", "General", "OBC", "EWS"
  admissionYear: number;
  counsellingRound: 'Round 1' | 'Round 2' | 'Mop-Up Round';
  cutoffRank: number;
  quota: string;
  feesPerYear: string;
  avgPlacementPackage: string;
  highestPackage?: string;
}

export interface PredictionInput {
  exam: ExamType;
  rank: number;
  category: string;
  preferredCourse: string;
  location: string;
  counsellingRound: string;
  collegeTypeFilter?: string;
}

export interface PredictionResult {
  id: string;
  college: College;
  cutoffRecord: CutoffRecord;
  admissionProbability: AdmissionProbability;
  probabilityScore: number; // 0 to 100
  rankDifference: number; // CutoffRank - StudentRank
  advice: string;
}

export interface SavedPrediction {
  id: string;
  studentId: string;
  studentEmail: string;
  date: string;
  exam: ExamType;
  rank: number;
  category: string;
  preferredCourse: string;
  counsellingRound: string;
  highChanceCount: number;
  moderateChanceCount: number;
  lowChanceCount: number;
  results: PredictionResult[];
}

export interface StudyMaterial {
  id: string;
  title: string;
  subject: string;
  exam: ExamType | 'General';
  category: 'Formula Sheet' | 'Comprehensive Notes' | 'Previous Year Questions' | 'Revision Handbook' | 'Short Notes';
  description: string;
  fileName: string;
  fileFormat: 'PDF' | 'DOC' | 'DOCX';
  fileSize: string;
  pages: number;
  uploadDate: string;
  uploadedBy: string;
  downloadCount: number;
  viewCount: number;
  allowDownload: boolean;
  contentPages: string[]; // text/markdown rendered per page for the protected viewer
  tags: string[];
}

export interface DocumentAccessLog {
  id: string;
  materialId: string;
  materialTitle: string;
  studentId: string;
  studentEmail: string;
  studentName: string;
  action: 'VIEW' | 'DOWNLOAD';
  timestamp: string;
  ipAddress: string;
  userAgent: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'Counseling Alert' | 'New Notes Released' | 'Exam Update' | 'Cutoff Trend' | 'Important Notice';
  pinned: boolean;
  publishDate: string;
  author: string; // Strictly single authorized admin
  relatedExam?: ExamType | 'All';
  attachmentNoteId?: string; // Optional link to a study material
}
