import type { L } from '@/lib/LanguageContext';

// Verified mental health professionals. EMPTY ON PURPOSE.
//
// Nobody may be added here until ALL of these are true:
// 1. The person agreed in writing to be listed.
// 2. Their registration was checked with the regulator (for doctors, the
//    Pakistan Medical and Dental Council register) and their qualification
//    for psychologists was checked against the original degree/certificate.
// 3. Fees, hours and languages came from the professional themself.
// 4. `verifiedOn` and `verifiedBy` are filled in.
// Never add example or placeholder people: the page shows this list as real.
// When the app has a backend (see docs/ADMIN.md) this list moves to the
// database and is managed from the admin dashboard.

export type Professional = {
  id: string;
  name: L;
  role: 'psychiatrist' | 'clinical-psychologist' | 'counsellor';
  gender: 'female' | 'male';
  district: string;              // id from src/data/directory.ts
  languages: ('ps' | 'ur' | 'en' | 'hindko' | 'saraiki')[];
  modes: ('in-person' | 'online' | 'phone')[];
  place?: L;                     // clinic or hospital
  hours?: L;
  fee?: L;                       // only as stated by the professional
  contact?: string;              // how to book, as given by the professional
  registration: string;          // e.g. PMDC number
  verifiedOn: string;            // YYYY-MM-DD
  verifiedBy: string;            // name/role of the reviewer
};

export const PROFESSIONALS: Professional[] = [];
