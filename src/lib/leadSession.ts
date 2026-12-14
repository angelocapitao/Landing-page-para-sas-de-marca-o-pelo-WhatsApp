export interface InitialLeadData {
  fullName: string;
  phone: string;
  businessType: string;
  submittedAt: string;
}

export type CurrentSituationOption = 'switch_software' | 'first_time';

export interface QualificationData {
  contactFallback?: string;
  currentSituation: CurrentSituationOption;
  situationReason: string;
  whyAgendaPrivada: string;
  concerns: string[];
  concernDetails: string;
  submittedAt: string;
}

const LEAD_STORAGE_KEY = 'agendaprivada_initial_lead';
const QUALIFICATION_STORAGE_KEY = 'agendaprivada_qualification';

export function saveInitialLead(data: InitialLeadData): void {
  try {
    sessionStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage unavailability in restricted contexts
  }
}

export function getInitialLead(): InitialLeadData | null {
  try {
    const raw = sessionStorage.getItem(LEAD_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as InitialLeadData;
    if (parsed && parsed.fullName && parsed.phone) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveQualification(data: QualificationData): void {
  try {
    sessionStorage.setItem(QUALIFICATION_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage unavailability in restricted contexts
  }
}
