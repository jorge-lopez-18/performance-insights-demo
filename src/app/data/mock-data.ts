// All data in this file is fictional and generated for demo purposes only.
// No real students, professionals, organizations or financial records are represented.

export interface Program {
  id: string;
  name: string;
  type: 'Academic' | 'Scholarship' | 'Outreach';
  status: 'active' | 'inactive';
  enrolled: number;
  description: string;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  programId: string;
  gradeLevel: string;
  status: 'active' | 'inactive' | 'graduated';
  advisor: string;
  gpa: number;
  enrollmentDate: string;
}

export interface Professional {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  specialty: string;
  programId: string;
  status: 'active' | 'inactive';
  email: string;
  hireDate: string;
}

export interface ServiceSession {
  id: string;
  title: string;
  type: 'Tutoring' | 'Counseling' | 'Workshop' | 'Mentoring';
  studentName: string;
  professionalName: string;
  date: string;
  status: 'scheduled' | 'completed' | 'cancelled';
}

export interface FinanceRecord {
  id: string;
  studentName: string;
  type: 'Scholarship' | 'Service Cost';
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'overdue';
}

export interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: 'Administrator' | 'Staff' | 'Viewer';
  active: boolean;
  lastLogin: string;
}

export const programs: Program[] = [
  {
    id: 'prog-stem',
    name: 'STEM Pathways',
    type: 'Academic',
    status: 'active',
    enrolled: 128,
    description: 'Accelerated coursework and mentoring in science, technology, engineering and math.',
  },
  {
    id: 'prog-college-ready',
    name: 'College Readiness',
    type: 'Academic',
    status: 'active',
    enrolled: 214,
    description: 'Advising and test-prep support to help students prepare for college applications.',
  },
  {
    id: 'prog-first-gen',
    name: 'First-Gen Scholars',
    type: 'Scholarship',
    status: 'active',
    enrolled: 96,
    description: 'Scholarship and mentorship track for first-generation college-bound students.',
  },
  {
    id: 'prog-community',
    name: 'Community Outreach',
    type: 'Outreach',
    status: 'active',
    enrolled: 61,
    description: 'Family engagement workshops and community resource navigation.',
  },
  {
    id: 'prog-leadership',
    name: 'Leadership Academy',
    type: 'Academic',
    status: 'active',
    enrolled: 74,
    description: 'Student leadership development through workshops and peer mentoring.',
  },
  {
    id: 'prog-arts',
    name: 'Arts & Humanities Fellows',
    type: 'Scholarship',
    status: 'inactive',
    enrolled: 22,
    description: 'A paused fellowship for students pursuing creative and humanities fields.',
  },
];

const firstNames = [
  'Ava', 'Liam', 'Sofia', 'Noah', 'Mia', 'Ethan', 'Emma', 'Lucas', 'Olivia', 'Mateo',
  'Isabella', 'Daniel', 'Camila', 'Diego', 'Valentina', 'Samuel', 'Elena', 'Gabriel', 'Luna', 'Adrian',
  'Aria', 'Julian', 'Nora', 'Marcus', 'Zoe', 'Xavier', 'Layla', 'Isaac', 'Maya', 'Tobias',
];

const lastNames = [
  'Garcia', 'Martinez', 'Johnson', 'Lopez', 'Nguyen', 'Kim', 'Patel', 'Rivera', 'Anderson', 'Reyes',
  'Flores', 'Cooper', 'Ramirez', 'Bennett', 'Torres', 'Diaz', 'Morales', 'Bailey', 'Ortiz', 'Ward',
];

const advisors = ['Marta Solis', 'Daniel Reeves', 'Priya Shah', 'Carlos Vega', 'Sofia Marín', 'Jorge Tapia'];

const gradeLevels = ['9th grade', '10th grade', '11th grade', '12th grade'];

function pick<T>(arr: T[], index: number): T {
  return arr[index % arr.length];
}

function seededGpa(index: number): number {
  const value = 2.4 + ((index * 37) % 160) / 100;
  return Math.round(value * 100) / 100;
}

export const students: Student[] = Array.from({ length: 32 }, (_, i) => {
  const status: Student['status'] =
    i % 11 === 0 ? 'graduated' : i % 7 === 0 ? 'inactive' : 'active';
  return {
    id: `stu-${String(i + 1).padStart(3, '0')}`,
    firstName: pick(firstNames, i),
    lastName: pick(lastNames, i + 3),
    programId: pick(programs, i).id,
    gradeLevel: pick(gradeLevels, i),
    status,
    advisor: pick(advisors, i),
    gpa: seededGpa(i),
    enrollmentDate: `202${1 + (i % 4)}-0${1 + (i % 8) % 9}-15`,
  };
});

const roles = ['Academic Advisor', 'Counselor', 'Tutor Coordinator', 'Program Coordinator', 'Data Specialist'];
const specialties = ['College Advising', 'Mental Health Support', 'STEM Tutoring', 'Financial Aid', 'Family Engagement'];

export const professionals: Professional[] = Array.from({ length: 20 }, (_, i) => {
  const firstName = pick(firstNames, i + 5);
  const lastName = pick(lastNames, i + 8);
  return {
    id: `pro-${String(i + 1).padStart(3, '0')}`,
    firstName,
    lastName,
    role: pick(roles, i),
    specialty: pick(specialties, i + 1),
    programId: pick(programs, i + 2).id,
    status: i % 9 === 0 ? 'inactive' : 'active',
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@performanceinsights-demo.org`,
    hireDate: `201${8 + (i % 5)}-0${1 + (i % 9)}-01`,
  };
});

const serviceTypes: ServiceSession['type'][] = ['Tutoring', 'Counseling', 'Workshop', 'Mentoring'];
const serviceTitles: Record<ServiceSession['type'], string[]> = {
  Tutoring: ['Algebra II Support Session', 'Chemistry Lab Review', 'Reading Comprehension Workshop'],
  Counseling: ['College Application Check-in', 'Wellness Check-in', 'Academic Plan Review'],
  Workshop: ['Financial Aid 101', 'Resume Building Workshop', 'Study Skills Bootcamp'],
  Mentoring: ['Peer Mentoring Circle', 'Career Pathways Chat', 'Leadership Mentoring Session'],
};

export const services: ServiceSession[] = Array.from({ length: 24 }, (_, i) => {
  const type = pick(serviceTypes, i);
  const student = students[i % students.length];
  const professional = professionals[i % professionals.length];
  const status: ServiceSession['status'] = i % 6 === 0 ? 'cancelled' : i % 3 === 0 ? 'scheduled' : 'completed';
  return {
    id: `svc-${String(i + 1).padStart(3, '0')}`,
    title: pick(serviceTitles[type], i),
    type,
    studentName: `${student.firstName} ${student.lastName}`,
    professionalName: `${professional.firstName} ${professional.lastName}`,
    date: `2026-0${1 + (i % 9)}-${10 + (i % 18)}`,
    status,
  };
});

export const financeRecords: FinanceRecord[] = Array.from({ length: 18 }, (_, i) => {
  const student = students[(i * 3) % students.length];
  const type: FinanceRecord['type'] = i % 2 === 0 ? 'Scholarship' : 'Service Cost';
  const amount = type === 'Scholarship' ? 500 + ((i * 173) % 2500) : 40 + ((i * 29) % 260);
  const status: FinanceRecord['status'] = i % 8 === 0 ? 'overdue' : i % 3 === 0 ? 'pending' : 'paid';
  return {
    id: `fin-${String(i + 1).padStart(3, '0')}`,
    studentName: `${student.firstName} ${student.lastName}`,
    type,
    amount,
    date: `2026-0${1 + (i % 9)}-0${1 + (i % 8)}`,
    status,
  };
});

export const systemUsers: SystemUser[] = [
  { id: 'usr-001', name: 'Jordan Ávila', email: 'jordan.avila@performanceinsights-demo.org', role: 'Administrator', active: true, lastLogin: '2026-07-28' },
  { id: 'usr-002', name: 'Marta Solis', email: 'marta.solis@performanceinsights-demo.org', role: 'Staff', active: true, lastLogin: '2026-07-27' },
  { id: 'usr-003', name: 'Daniel Reeves', email: 'daniel.reeves@performanceinsights-demo.org', role: 'Staff', active: true, lastLogin: '2026-07-25' },
  { id: 'usr-004', name: 'Priya Shah', email: 'priya.shah@performanceinsights-demo.org', role: 'Staff', active: true, lastLogin: '2026-07-20' },
  { id: 'usr-005', name: 'Carlos Vega', email: 'carlos.vega@performanceinsights-demo.org', role: 'Viewer', active: true, lastLogin: '2026-07-18' },
  { id: 'usr-006', name: 'Sofia Marín', email: 'sofia.marin@performanceinsights-demo.org', role: 'Staff', active: false, lastLogin: '2026-05-02' },
  { id: 'usr-007', name: 'Jorge Tapia', email: 'jorge.tapia@performanceinsights-demo.org', role: 'Viewer', active: true, lastLogin: '2026-07-10' },
  { id: 'usr-008', name: 'Elena Fuentes', email: 'elena.fuentes@performanceinsights-demo.org', role: 'Administrator', active: true, lastLogin: '2026-07-29' },
];

export function getProgramLabel(id: string): string {
  return programs.find((p) => p.id === id)?.name ?? id;
}

export function getStudentById(id: string): Student | undefined {
  return students.find((s) => s.id === id);
}

export function getProfessionalById(id: string): Professional | undefined {
  return professionals.find((p) => p.id === id);
}
