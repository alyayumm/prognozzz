import { callReportApi, refreshReportData } from "./reportApi";

export type LeadConversionRecord = {
  id: string;
  date: string;
  city: "МСК" | "СПБ" | "Не определён";
  brand: string;
  domain: string;
  source: string;
  rawSource?: string;
  utmCampaign?: string;
  utmMedium?: string;
  schoolId?: string;
  visits: number;
  leads: number;
};

export type LeadConversionSnapshot = {
  records: LeadConversionRecord[];
  coverage: { fromDate: string; toDate: string } | null;
  updatedAt: string;
  warnings: string[];
  configured: boolean;
  history?: {
    records: Array<Pick<LeadConversionRecord, "date" | "city" | "brand" | "source" | "rawSource" | "visits" | "leads">>;
    months: Array<{ monthKey: string; ranges: Array<{ fromDate: string; toDate: string }>; updatedAt: string }>;
  };
};

export function loadLeadConversion(monthKey: string): Promise<LeadConversionSnapshot> {
  return callReportApi<LeadConversionSnapshot>("getLeadConversion", { monthKey, includeHistory: true });
}

export function refreshLeadConversion(fromDate: string, toDate: string): Promise<LeadConversionSnapshot> {
  return refreshReportData<LeadConversionSnapshot>("syncLeadConversion", { fromDate, toDate });
}
