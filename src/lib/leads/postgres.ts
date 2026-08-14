import { Pool } from "pg";
import { LeadStoreError, type Lead } from "@/lib/leads/types";

const CREATE_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company TEXT NOT NULL,
  service TEXT NOT NULL,
  budget TEXT NOT NULL,
  description TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'website',
  landing_page TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  status TEXT NOT NULL DEFAULT 'NEW',
  assigned_to TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;

let pool: Pool | null = null;
let schemaReady = false;

function createPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new LeadStoreError("DATABASE_URL is not configured.");
  }

  return new Pool({
    connectionString,
    max: 5,
    ssl: postgresSsl(connectionString),
  });
}

export function postgresSsl(connectionString: string) {
  const isLocal =
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1");
  const mode = (process.env.DATABASE_SSL || (isLocal ? "disable" : "verify"))
    .trim()
    .toLowerCase();

  if (mode === "disable") return false;
  if (mode === "noverify") return { rejectUnauthorized: false };
  return { rejectUnauthorized: true };
}

function getPool(): Pool {
  if (!pool) pool = createPool();
  return pool;
}

async function ensureSchema(client: Pool) {
  if (schemaReady) return;
  await client.query(CREATE_TABLE_SQL);
  schemaReady = true;
}

export async function postgresInsert(lead: Lead): Promise<Lead> {
  try {
    const client = getPool();
    await ensureSchema(client);
    await client.query(
      `INSERT INTO leads (
        id, full_name, email, phone, company, service, budget, description,
        source, landing_page, utm_source, utm_medium, utm_campaign,
        status, assigned_to, created_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8,
        $9, $10, $11, $12, $13,
        $14, $15, $16, $17
      )`,
      [
        lead.id,
        lead.fullName,
        lead.email,
        lead.phone,
        lead.company,
        lead.service,
        lead.budget,
        lead.description,
        lead.source,
        lead.landingPage,
        lead.utmSource,
        lead.utmMedium,
        lead.utmCampaign,
        lead.status,
        lead.assignedTo,
        lead.createdAt,
        lead.updatedAt,
      ],
    );
    return lead;
  } catch (error) {
    if (error instanceof LeadStoreError) throw error;
    throw new LeadStoreError("Unable to persist the enquiry.");
  }
}
