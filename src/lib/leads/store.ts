import { memoryInsert } from "@/lib/leads/memory";
import { postgresInsert } from "@/lib/leads/postgres";
import { LeadStoreError, type Lead, type NewLead } from "@/lib/leads/types";

function canUseMemoryStore() {
  return (
    process.env.NODE_ENV !== "production" ||
    process.env.ALLOW_IN_MEMORY_LEADS === "true"
  );
}

export async function saveLead(input: NewLead): Promise<Lead> {
  const now = new Date().toISOString();
  const lead: Lead = {
    id: crypto.randomUUID(),
    ...input,
    status: "NEW",
    assignedTo: null,
    createdAt: now,
    updatedAt: now,
  };

  if (process.env.DATABASE_URL) {
    return postgresInsert(lead);
  }

  if (canUseMemoryStore()) {
    return memoryInsert(lead);
  }

  throw new LeadStoreError(
    "Lead storage is not configured. Set DATABASE_URL before accepting production enquiries.",
  );
}
