import type { Lead } from "@/lib/leads/types";

const leads: Lead[] = [];

export function memoryInsert(lead: Lead): Lead {
  leads.unshift(lead);
  return lead;
}

export function memoryList(): Lead[] {
  return [...leads];
}

export function memoryReset() {
  leads.length = 0;
}
