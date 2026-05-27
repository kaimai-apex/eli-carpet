export interface LeadRecord {
  id?: string;
  type: "estimate" | "contact";
  name: string;
  email: string;
  phone: string;
  message?: string;
  service?: string;
  estimateLow?: number;
  estimateHigh?: number;
  marketingOptIn: boolean;
  createdAt: string;
}

// Demo mode: log leads when DATABASE_URL is not configured
export async function saveLead(lead: LeadRecord): Promise<{ success: boolean }> {
  if (!process.env.DATABASE_URL) {
    console.log("[Demo] Lead saved:", JSON.stringify(lead, null, 2));
    return { success: true };
  }

  // Vercel Postgres integration would go here in production
  console.log("[DB] Lead saved:", lead);
  return { success: true };
}
