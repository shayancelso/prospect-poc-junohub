export type LocationStatus = 'normal' | 'busy' | 'over';

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  region: 'Toronto' | 'Burlington' | 'Vancouver';
  capacityDaily: number;
  staffCount: number;
  operatingHours: string;
  status: LocationStatus;
  currentWaitTime: number;
  appointmentsToday: number;
  walkIns: number;
  staffOn: number;
  memberCount: number;
}

export type MemberStatus = 'highly_engaged' | 'active' | 'at_risk' | 'churned';

export interface Member {
  id: string;
  name: string;
  email: string;
  primaryLocationId: string;
  joinDate: string;
  membershipStatus: 'active' | 'lapsed' | 'cancelled';
  engagementScore: number;
  churnRisk: number;
  lastVisit: string;
  visitsLast12Months: number;
  virtualCareUsed: boolean;
  virtualCareSessions: number;
}

export type PetSpecies = 'dog' | 'cat' | 'other';

export interface Pet {
  id: string;
  memberId: string;
  name: string;
  species: PetSpecies;
  breed: string;
  birthDate: string;
  weight: number;
  lastVisitDate: string;
  lastVaccineDate: string;
  preventiveStatus: 'current' | 'overdue' | 'unknown';
}

export type StaffRole = 'veterinarian' | 'vet_tech' | 'admin' | 'manager';

export interface Staff {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  primaryLocationId: string;
  hireDate: string;
  maxDailyAppointments: number;
}

export type BurnoutRisk = 'low' | 'medium' | 'high';

export interface StaffWellbeing {
  id: string;
  staffId: string;
  weekStart: string;
  appointmentsCount: number;
  hoursWorked: number;
  overtimeHours: number;
  jobLoveScore: number;
  burnoutRisk: BurnoutRisk;
}

export type VirtualCareOutcome = 'resolved' | 'scheduled_visit' | 'emergency';

export interface VirtualCareSession {
  id: string;
  memberId: string;
  petId: string;
  providerId: string;
  startedAt: string;
  endedAt: string;
  durationMinutes: number;
  reasonCategory: string;
  outcome: VirtualCareOutcome;
}

export interface ExpansionCandidate {
  id: string;
  neighborhood: string;
  city: string;
  memberDemandScore: number;
  competitionScore: number;
  realEstateScore: number;
  overallScore: number;
  membersIn3km: number;
  competitors: number;
  realEstateCost: '$' | '$$' | '$$$';
}

export interface DailyAppointmentData {
  day: string;
  hours: number[];
}

export interface MonthlyMemberData {
  month: string;
  newMembers: number;
  churnedMembers: number;
}

export interface VirtualCareHourlyData {
  hour: number;
  sessions: number;
}
