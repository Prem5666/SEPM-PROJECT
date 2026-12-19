import { Announcement } from '../types';

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-001',
    title: 'KCET 2026 Option Entry & Round 1 Cutoff Analysis Advisory',
    content: 'Students are advised to prepare priority preference lists with at least 15 choices combining High Chance and Moderate Chance institutions. Historical closing ranks have shifted by approximately 4-7% in core computing branches.',
    category: 'Counseling Alert',
    pinned: true,
    publishDate: '2026-03-04',
    author: 'Admin (Prof. R. Hegde - Authorized Administrator)',
    relatedExam: 'KCET'
  },
  {
    id: 'ann-002',
    title: 'NEET UG Biology Botany & Zoology NCERT Masterclass Crux Released',
    content: 'A comprehensive 88-page revision booklet focusing on high-frequency genetics and human physiology questions has been uploaded to the Study Materials catalog. Open the protected viewer for in-browser study or download an authenticated copy.',
    category: 'New Notes Released',
    pinned: true,
    publishDate: '2026-03-02',
    author: 'Admin (Dr. Ananya Sharma - Authorized Administrator)',
    relatedExam: 'NEET',
    attachmentNoteId: 'mat-002'
  },
  {
    id: 'ann-003',
    title: 'Document Watermarking & Digital Rights Security Policy Enforcement',
    content: 'All educational study materials are protected under EduPredict SRS Section 6. Every downloaded and viewed document contains dynamic student licensing watermarks and IP tracking. Redistribution on public channels is strictly forbidden.',
    category: 'Important Notice',
    pinned: false,
    publishDate: '2026-02-28',
    author: 'Admin (System Security Officer - Authorized Administrator)',
    relatedExam: 'All'
  },
  {
    id: 'ann-004',
    title: 'COMEDK & JEE Main 2025 Closing Cutoff Benchmarks Synchronized',
    content: 'Verified closing cutoffs for Round 1 and Round 2 across premier institutions including RVCE, BMSCE, NIT Surathkal, and DTU Delhi have been updated in the prediction engine.',
    category: 'Cutoff Trend',
    pinned: false,
    publishDate: '2026-02-25',
    author: 'Admin (Prof. K. Venkatesh - Authorized Administrator)',
    relatedExam: 'COMEDK'
  }
];
