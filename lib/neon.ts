import { Pool, type PoolConfig } from "pg";
import dns from "dns";

const NEON_CONNECTION_STRING =
  process.env.DATABASE_URL ||
  process.env.NEON_DATABASE_URL ||
  "postgresql://neondb_owner:npg_yF6XDmWs2OYZ@ep-damp-wind-beoyl1fo-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

export const isNeonConfigured = Boolean(NEON_CONNECTION_STRING);

// Fallback DNS Resolver to bypass local ISP DNS blocks (resolves via Google/Cloudflare 8.8.8.8)
const fallbackResolver = new dns.Resolver();
fallbackResolver.setServers(["8.8.8.8", "1.1.1.1"]);

let poolInstance: Pool | null = null;
let tablesInitialized = false;

export async function getNeonPool(): Promise<Pool | null> {
  if (poolInstance) return poolInstance;
  if (!isNeonConfigured) return null;

  try {
    const url = new URL(NEON_CONNECTION_STRING);
    const host = url.hostname;
    const port = parseInt(url.port || "5432", 10);
    const user = decodeURIComponent(url.username);
    const password = decodeURIComponent(url.password);
    const database = url.pathname.replace(/^\//, "");

    // Resolve IP using Google DNS fallback to ensure 100% connection reliability
    let resolvedHost = host;
    try {
      const addresses = await new Promise<string[]>((resolve, reject) => {
        fallbackResolver.resolve4(host, (err, addrs) => {
          if (err) {
            // If hostname is CNAME like pooler, resolve c-9 host
            if (host.includes("-pooler.")) {
              const baseHost = host.split("-pooler.")[1] || "c-9.us-east-2.aws.neon.tech";
              fallbackResolver.resolve4(baseHost, (e2, a2) => (e2 ? reject(err) : resolve(a2)));
            } else {
              reject(err);
            }
          } else {
            resolve(addrs);
          }
        });
      });
      if (addresses && addresses.length > 0) {
        resolvedHost = addresses[0];
      }
    } catch (dnsErr) {
      console.warn("[Neon DNS Warning]: Using direct hostname", dnsErr);
    }

    const config: PoolConfig = {
      host: resolvedHost,
      port,
      user,
      password,
      database,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
      ssl: {
        rejectUnauthorized: false,
        servername: host,
      },
    };

    poolInstance = new Pool(config);
    return poolInstance;
  } catch (err) {
    console.error("[Neon Pool Init Error]:", err);
    return null;
  }
}

/**
 * Automatically creates all tables if they don't already exist in Neon Postgres
 */
export async function initNeonTables(): Promise<boolean> {
  if (tablesInitialized) return true;
  const pool = await getNeonPool();
  if (!pool) return false;

  try {
    const client = await pool.connect();
    try {
      // 1. Leads Table (stores contact forms, signups, logins, whatsapp leads)
      await client.query(`
        CREATE TABLE IF NOT EXISTS leads (
          id VARCHAR(255) PRIMARY KEY,
          collection VARCHAR(50) DEFAULT 'leads',
          type VARCHAR(100),
          name VARCHAR(255),
          email VARCHAR(255),
          phone VARCHAR(100),
          website VARCHAR(255),
          timezone VARCHAR(100),
          service VARCHAR(255),
          budget VARCHAR(100),
          message TEXT,
          status VARCHAR(50) DEFAULT 'new',
          "sourceUrl" TEXT,
          "clientIp" VARCHAR(100),
          "userAgent" TEXT,
          notes TEXT,
          "isDeleted" BOOLEAN DEFAULT FALSE,
          "createdAt" TIMESTAMPTZ DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // 2. Payments Table (stores orders, settlements, invoices)
      await client.query(`
        CREATE TABLE IF NOT EXISTS payments (
          id VARCHAR(255) PRIMARY KEY,
          collection VARCHAR(50) DEFAULT 'payments',
          "transactionId" VARCHAR(255),
          "clientName" VARCHAR(255),
          "clientEmail" VARCHAR(255),
          "companyName" VARCHAR(255),
          "planId" VARCHAR(100),
          "planName" VARCHAR(255),
          mode VARCHAR(100),
          "invoiceNumber" VARCHAR(255),
          currency VARCHAR(10) DEFAULT 'INR',
          amount VARCHAR(100),
          "paymentMethod" VARCHAR(100),
          "paymentStatus" VARCHAR(50) DEFAULT 'Paid',
          status VARCHAR(50) DEFAULT 'Paid',
          "clientIp" VARCHAR(100),
          "userAgent" TEXT,
          notes TEXT,
          "isDeleted" BOOLEAN DEFAULT FALSE,
          "createdAt" TIMESTAMPTZ DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // 3. Interactions Table (clicks, calls, chats)
      await client.query(`
        CREATE TABLE IF NOT EXISTS interactions (
          id VARCHAR(255) PRIMARY KEY,
          collection VARCHAR(50) DEFAULT 'interactions',
          action VARCHAR(100),
          title VARCHAR(255),
          name VARCHAR(255),
          phone VARCHAR(100),
          email VARCHAR(255),
          details TEXT,
          "clientIdentifier" VARCHAR(255),
          "sourcePage" TEXT,
          "targetUrl" TEXT,
          type VARCHAR(100),
          status VARCHAR(50),
          "clientIp" VARCHAR(100),
          "userAgent" TEXT,
          notes TEXT,
          "isDeleted" BOOLEAN DEFAULT FALSE,
          "createdAt" TIMESTAMPTZ DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // 4. Audits Table
      await client.query(`
        CREATE TABLE IF NOT EXISTS audits (
          id VARCHAR(255) PRIMARY KEY,
          collection VARCHAR(50) DEFAULT 'audits',
          type VARCHAR(100),
          domain VARCHAR(255),
          url TEXT,
          "emailSubmitted" VARCHAR(255),
          scores JSONB,
          metrics JSONB,
          status VARCHAR(50),
          "clientIp" VARCHAR(100),
          "userAgent" TEXT,
          notes TEXT,
          "isDeleted" BOOLEAN DEFAULT FALSE,
          "createdAt" TIMESTAMPTZ DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // 5. Admin Data Table
      await client.query(`
        CREATE TABLE IF NOT EXISTS admin_data (
          id VARCHAR(255) PRIMARY KEY,
          key VARCHAR(255) UNIQUE NOT NULL,
          category VARCHAR(100) DEFAULT 'general',
          title VARCHAR(255),
          description TEXT,
          data JSONB NOT NULL DEFAULT '{}'::jsonb,
          author VARCHAR(255) DEFAULT 'admin@balajiprimemedia.in',
          status VARCHAR(50) DEFAULT 'active',
          metadata JSONB DEFAULT '{}'::jsonb,
          "isDeleted" BOOLEAN DEFAULT FALSE,
          "deletedAt" TIMESTAMPTZ,
          "createdAt" TIMESTAMPTZ DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // 6. Admin Users Table
      await client.query(`
        CREATE TABLE IF NOT EXISTS admin_users (
          id VARCHAR(255) PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          name VARCHAR(255),
          role VARCHAR(50) DEFAULT 'admin',
          permissions JSONB DEFAULT '["all"]'::jsonb,
          status VARCHAR(50) DEFAULT 'active',
          "lastLoginAt" TIMESTAMPTZ,
          "clientIp" VARCHAR(100),
          metadata JSONB DEFAULT '{}'::jsonb,
          "isDeleted" BOOLEAN DEFAULT FALSE,
          "deletedAt" TIMESTAMPTZ,
          "createdAt" TIMESTAMPTZ DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // 7. Blog Posts CMS Table (stores full BlogPost payload for /blog and /blog/[slug])
      await client.query(`
        CREATE TABLE IF NOT EXISTS blog_posts (
          id VARCHAR(255) PRIMARY KEY,
          title VARCHAR(500) NOT NULL,
          category VARCHAR(120),
          "categoryGroup" VARCHAR(50) DEFAULT 'seo',
          author VARCHAR(255),
          status VARCHAR(50) DEFAULT 'published',
          payload JSONB NOT NULL DEFAULT '{}'::jsonb,
          "isDeleted" BOOLEAN DEFAULT FALSE,
          "createdAt" TIMESTAMPTZ DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // 8. Case Studies / Portfolio Projects CMS Table (stores full CaseStudyData payload for /projects and /projects/[slug])
      await client.query(`
        CREATE TABLE IF NOT EXISTS case_studies (
          id VARCHAR(255) PRIMARY KEY,
          title VARCHAR(500) NOT NULL,
          "shortTitle" VARCHAR(255),
          category VARCHAR(120),
          "categoryGroup" VARCHAR(50) DEFAULT 'ecommerce',
          client VARCHAR(255),
          status VARCHAR(50) DEFAULT 'published',
          payload JSONB NOT NULL DEFAULT '{}'::jsonb,
          "isDeleted" BOOLEAN DEFAULT FALSE,
          "createdAt" TIMESTAMPTZ DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // 9. Activity & Security Logs Table
      await client.query(`
        CREATE TABLE IF NOT EXISTS activity_logs (
          id VARCHAR(255) PRIMARY KEY,
          timestamp TIMESTAMPTZ DEFAULT NOW(),
          action VARCHAR(100),
          collection VARCHAR(100),
          "recordId" VARCHAR(255),
          summary TEXT,
          metadata JSONB DEFAULT '{}'::jsonb
        );
      `);

      tablesInitialized = true;
      console.log("[Neon Postgres] ✓ All database tables created and verified successfully!");
      return true;
    } finally {
      client.release();
    }
  } catch (err) {
    console.error("[Neon Postgres Init Error]:", err);
    return false;
  }
}

/**
 * Insert or update a lead in Neon Postgres
 */
export async function pushLeadToNeon(record: any): Promise<boolean> {
  const pool = await getNeonPool();
  if (!pool) return false;

  try {
    await initNeonTables();
    const query = `
      INSERT INTO leads (
        id, collection, type, name, email, phone, website, timezone,
        service, budget, message, status, "sourceUrl", "clientIp",
        "userAgent", notes, "isDeleted", "createdAt", "updatedAt"
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8,
        $9, $10, $11, $12, $13, $14,
        $15, $16, $17, $18, $19
      )
      ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name,
        email = EXCLUDED.email,
        phone = EXCLUDED.phone,
        status = EXCLUDED.status,
        notes = EXCLUDED.notes,
        "updatedAt" = NOW();
    `;
    const values = [
      record.id || `LEAD-${Date.now()}`,
      record.collection || "leads",
      record.type || "contact_form",
      record.name || "Anonymous",
      record.email || "client@domain.com",
      record.phone || "",
      record.website || "",
      record.timezone || "IST",
      record.service || "Growth Strategy",
      record.budget || "",
      record.message || "",
      record.status || "new",
      record.sourceUrl || "",
      record.clientIp || "127.0.0.1",
      record.userAgent || "",
      record.notes || "",
      Boolean(record.isDeleted),
      record.createdAt ? new Date(record.createdAt).toISOString() : new Date().toISOString(),
      new Date().toISOString(),
    ];

    await pool.query(query, values);
    return true;
  } catch (err) {
    console.error("[Neon Postgres Push Error]:", err);
    return false;
  }
}

/**
 * Insert or update a payment in Neon Postgres
 */
export async function pushPaymentToNeon(record: any): Promise<boolean> {
  const pool = await getNeonPool();
  if (!pool) return false;

  try {
    await initNeonTables();
    const query = `
      INSERT INTO payments (
        id, collection, "transactionId", "clientName", "clientEmail",
        "companyName", "planId", "planName", mode, "invoiceNumber",
        currency, amount, "paymentMethod", "paymentStatus", status,
        "clientIp", "userAgent", notes, "isDeleted", "createdAt", "updatedAt"
      ) VALUES (
        $1, $2, $3, $4, $5,
        $6, $7, $8, $9, $10,
        $11, $12, $13, $14, $15,
        $16, $17, $18, $19, $20, $21
      )
      ON CONFLICT (id) DO UPDATE SET
        amount = EXCLUDED.amount,
        status = EXCLUDED.status,
        "paymentStatus" = EXCLUDED."paymentStatus",
        "updatedAt" = NOW();
    `;
    const values = [
      record.id || `PAY-${Date.now()}`,
      record.collection || "payments",
      record.transactionId || "",
      record.clientName || "",
      record.clientEmail || "",
      record.companyName || "",
      record.planId || "",
      record.planName || "",
      record.mode || "",
      record.invoiceNumber || "",
      record.currency || "INR",
      record.amount || "0",
      record.paymentMethod || "UPI",
      record.paymentStatus || "Paid",
      record.status || "Paid",
      record.clientIp || "127.0.0.1",
      record.userAgent || "",
      record.notes || "",
      Boolean(record.isDeleted),
      record.createdAt ? new Date(record.createdAt).toISOString() : new Date().toISOString(),
      new Date().toISOString(),
    ];

    await pool.query(query, values);
    return true;
  } catch (err) {
    console.error("[Neon Postgres Payment Error]:", err);
    return false;
  }
}

/**
 * Insert or update an interaction event in Neon Postgres
 */
export async function pushInteractionToNeon(record: any): Promise<boolean> {
  const pool = await getNeonPool();
  if (!pool) return false;

  try {
    await initNeonTables();
    const query = `
      INSERT INTO interactions (
        id, collection, action, title, name, phone, email, details,
        "clientIdentifier", "sourcePage", "targetUrl", type, status,
        "clientIp", "userAgent", notes, "isDeleted", "createdAt", "updatedAt"
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8,
        $9, $10, $11, $12, $13,
        $14, $15, $16, $17, $18, $19
      )
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        status = EXCLUDED.status,
        notes = EXCLUDED.notes,
        "updatedAt" = NOW();
    `;
    const values = [
      record.id || `INTR-${Date.now()}`,
      record.collection || "interactions",
      record.action || "login",
      record.title || "User Action",
      record.name || "",
      record.phone || "",
      record.email || "",
      record.details || "",
      record.clientIdentifier || "",
      record.sourcePage || "",
      record.targetUrl || "",
      record.type || "user_action",
      record.status || "completed",
      record.clientIp || "127.0.0.1",
      record.userAgent || "",
      record.notes || "",
      Boolean(record.isDeleted),
      record.createdAt ? new Date(record.createdAt).toISOString() : new Date().toISOString(),
      new Date().toISOString(),
    ];

    await pool.query(query, values);
    return true;
  } catch (err) {
    console.error("[Neon Postgres Interaction Error]:", err);
    return false;
  }
}

/**
 * Insert or update an audit in Neon Postgres
 */
export async function pushAuditToNeon(record: any): Promise<boolean> {
  const pool = await getNeonPool();
  if (!pool) return false;

  try {
    await initNeonTables();
    const query = `
      INSERT INTO audits (
        id, collection, type, domain, url, "emailSubmitted",
        scores, metrics, status, "clientIp", "userAgent",
        notes, "isDeleted", "createdAt", "updatedAt"
      ) VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9, $10, $11,
        $12, $13, $14, $15
      )
      ON CONFLICT (id) DO UPDATE SET
        status = EXCLUDED.status,
        scores = EXCLUDED.scores,
        metrics = EXCLUDED.metrics,
        "updatedAt" = NOW();
    `;
    const values = [
      record.id || `AUDIT-${Date.now()}`,
      record.collection || "audits",
      record.type || "seo_audit",
      record.domain || "",
      record.url || "",
      record.emailSubmitted || "",
      JSON.stringify(record.scores || {}),
      JSON.stringify(record.metrics || {}),
      record.status || "completed",
      record.clientIp || "127.0.0.1",
      record.userAgent || "",
      record.notes || "",
      Boolean(record.isDeleted),
      record.createdAt ? new Date(record.createdAt).toISOString() : new Date().toISOString(),
      new Date().toISOString(),
    ];

    await pool.query(query, values);
    return true;
  } catch (err) {
    console.error("[Neon Postgres Audit Error]:", err);
    return false;
  }
}

/**
 * Seed all local database records into Neon Postgres
 */
export async function seedAllLocalDataToNeon(): Promise<{ leads: number; payments: number; interactions: number; audits: number }> {
  const pool = await getNeonPool();
  if (!pool) return { leads: 0, payments: 0, interactions: 0, audits: 0 };

  let counts = { leads: 0, payments: 0, interactions: 0, audits: 0 };
  try {
    const fs = await import("fs");
    const path = await import("path");
    const filePath = path.join(process.cwd(), "data", "nova_db.json");
    if (!fs.existsSync(filePath)) return counts;

    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);

    if (Array.isArray(data.leads)) {
      for (const lead of data.leads) {
        const ok = await pushLeadToNeon(lead);
        if (ok) counts.leads++;
      }
    }
    if (Array.isArray(data.payments)) {
      for (const p of data.payments) {
        const ok = await pushPaymentToNeon(p);
        if (ok) counts.payments++;
      }
    }
    if (Array.isArray(data.interactions)) {
      for (const i of data.interactions) {
        const ok = await pushInteractionToNeon(i);
        if (ok) counts.interactions++;
      }
    }
    if (Array.isArray(data.audits)) {
      for (const a of data.audits) {
        const ok = await pushAuditToNeon(a);
        if (ok) counts.audits++;
      }
    }
  } catch (e) {
    console.error("[Neon Seed Error]:", e);
  }
  return counts;
}

/**
 * Fetch all leads from Neon
 */
export async function fetchLeadsFromNeon(): Promise<any[]> {
  const pool = await getNeonPool();
  if (!pool) return [];

  try {
    await initNeonTables();
    const result = await pool.query(`SELECT * FROM leads WHERE COALESCE("isDeleted", FALSE) = FALSE ORDER BY "createdAt" DESC LIMIT 1000`);
    return result.rows || [];
  } catch (err) {
    console.warn("[Neon Fetch Leads Error]:", err);
    return [];
  }
}

/**
 * Fetch all payments from Neon
 */
export async function fetchPaymentsFromNeon(): Promise<any[]> {
  const pool = await getNeonPool();
  if (!pool) return [];

  try {
    await initNeonTables();
    const result = await pool.query(`SELECT * FROM payments WHERE COALESCE("isDeleted", FALSE) = FALSE ORDER BY "createdAt" DESC LIMIT 1000`);
    return result.rows || [];
  } catch (err) {
    console.warn("[Neon Fetch Payments Error]:", err);
    return [];
  }
}

/**
 * Fetch all interactions from Neon Postgres
 */
export async function fetchInteractionsFromNeon(): Promise<any[]> {
  const pool = await getNeonPool();
  if (!pool) return [];

  try {
    await initNeonTables();
    const result = await pool.query(
      `SELECT * FROM interactions WHERE COALESCE("isDeleted", FALSE) = FALSE ORDER BY "createdAt" DESC LIMIT 1000`
    );
    return result.rows || [];
  } catch (err) {
    console.warn("[Neon Fetch Interactions Error]:", err);
    return [];
  }
}

/**
 * Fetch recent admin security alert logs from Neon Postgres
 */
export async function fetchSecurityAlertsFromNeon(): Promise<
  { id: string; timestamp: string; action: string; summary: string; metadata: Record<string, unknown> }[]
> {
  const pool = await getNeonPool();
  if (!pool) return [];

  try {
    await initNeonTables();
    const result = await pool.query(
      `SELECT id, timestamp, action, summary, metadata FROM activity_logs WHERE collection = 'admin_security' ORDER BY timestamp DESC LIMIT 25`
    );
    return result.rows || [];
  } catch (err) {
    console.warn("[Neon Fetch Security Alerts Error]:", err);
    return [];
  }
}

/**
 * Fetch all SEO audits from Neon Postgres
 */
export async function fetchAuditsFromNeon(): Promise<any[]> {
  const pool = await getNeonPool();
  if (!pool) return [];

  try {
    await initNeonTables();
    const result = await pool.query(
      `SELECT * FROM audits WHERE COALESCE("isDeleted", FALSE) = FALSE ORDER BY "createdAt" DESC LIMIT 500`
    );
    return result.rows || [];
  } catch (err) {
    console.warn("[Neon Fetch Audits Error]:", err);
    return [];
  }
}

/**
 * Update status / notes / soft-delete flag directly in Neon Postgres
 */
export async function updateRecordInNeon(
  table: "leads" | "interactions" | "audits" | "payments",
  id: string,
  updates: { status?: string; notes?: string; isDeleted?: boolean }
): Promise<boolean> {
  const pool = await getNeonPool();
  if (!pool) return false;

  try {
    await initNeonTables();
    const setClauses: string[] = [`"updatedAt" = NOW()`];
    const values: unknown[] = [];

    if (updates.status !== undefined) {
      values.push(updates.status);
      setClauses.push(`status = $${values.length}`);
    }
    if (updates.notes !== undefined) {
      values.push(updates.notes);
      setClauses.push(`notes = $${values.length}`);
    }
    if (updates.isDeleted !== undefined) {
      values.push(Boolean(updates.isDeleted));
      setClauses.push(`"isDeleted" = $${values.length}`);
    }

    values.push(id);
    const query = `UPDATE ${table} SET ${setClauses.join(", ")} WHERE id = $${values.length}`;
    const res = await pool.query(query, values);
    return (res.rowCount ?? 0) > 0;
  } catch (err) {
    console.warn(`[Neon Update ${table} Error]:`, err);
    return false;
  }
}

/**
 * Upsert a blog post payload in Neon Postgres
 */
export async function upsertBlogPostInNeon(post: any): Promise<boolean> {
  const pool = await getNeonPool();
  if (!pool) return false;

  try {
    await initNeonTables();
    const query = `
      INSERT INTO blog_posts (
        id, title, category, "categoryGroup", author, status, payload, "isDeleted", "createdAt", "updatedAt"
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7::jsonb, FALSE, NOW(), NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        category = EXCLUDED.category,
        "categoryGroup" = EXCLUDED."categoryGroup",
        author = EXCLUDED.author,
        status = EXCLUDED.status,
        payload = EXCLUDED.payload,
        "isDeleted" = FALSE,
        "updatedAt" = NOW();
    `;
    await pool.query(query, [
      post.id,
      post.title,
      post.category || "Growth Strategy",
      post.categoryGroup || "seo",
      post.author || "Balaji Prime Media Editorial",
      post.status || "published",
      JSON.stringify(post),
    ]);
    return true;
  } catch (err) {
    console.error("[Neon Upsert BlogPost Error]:", err);
    return false;
  }
}

/**
 * Fetch published blog posts from Neon Postgres
 */
export async function fetchBlogPostsFromNeon(slug?: string): Promise<any[]> {
  const pool = await getNeonPool();
  if (!pool) return [];

  try {
    await initNeonTables();
    if (slug) {
      const res = await pool.query(
        `SELECT payload, "createdAt", "updatedAt" FROM blog_posts WHERE id = $1 AND "isDeleted" = FALSE LIMIT 1`,
        [slug]
      );
      return res.rows.map((r: any) => ({
        ...r.payload,
        createdAt: r.createdAt,
        updatedAt: r.updatedAt,
      }));
    }
    const res = await pool.query(
      `SELECT payload, "createdAt", "updatedAt" FROM blog_posts WHERE "isDeleted" = FALSE ORDER BY "createdAt" DESC LIMIT 200`
    );
    return res.rows.map((r: any) => ({
      ...r.payload,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
    }));
  } catch (err) {
    console.warn("[Neon Fetch BlogPosts Error]:", err);
    return [];
  }
}

/**
 * Soft-delete a blog post in Neon Postgres
 */
export async function deleteBlogPostInNeon(id: string): Promise<boolean> {
  const pool = await getNeonPool();
  if (!pool) return false;

  try {
    await initNeonTables();
    await pool.query(
      `UPDATE blog_posts SET "isDeleted" = TRUE, "updatedAt" = NOW() WHERE id = $1`,
      [id]
    );
    return true;
  } catch (err) {
    console.error("[Neon Delete BlogPost Error]:", err);
    return false;
  }
}

/**
 * Upsert a case study / project payload in Neon Postgres
 */
export async function upsertCaseStudyInNeon(study: any): Promise<boolean> {
  const pool = await getNeonPool();
  if (!pool) return false;

  try {
    await initNeonTables();
    const query = `
      INSERT INTO case_studies (
        id, title, "shortTitle", category, "categoryGroup", client, status, payload, "isDeleted", "createdAt", "updatedAt"
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8::jsonb, FALSE, NOW(), NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        "shortTitle" = EXCLUDED."shortTitle",
        category = EXCLUDED.category,
        "categoryGroup" = EXCLUDED."categoryGroup",
        client = EXCLUDED.client,
        status = EXCLUDED.status,
        payload = EXCLUDED.payload,
        "isDeleted" = FALSE,
        "updatedAt" = NOW();
    `;
    await pool.query(query, [
      study.id,
      study.title,
      study.shortTitle || study.title,
      study.category || "Growth Engineering",
      study.categoryGroup || "ecommerce",
      study.client || "Enterprise Client",
      study.status || "published",
      JSON.stringify(study),
    ]);
    return true;
  } catch (err) {
    console.error("[Neon Upsert CaseStudy Error]:", err);
    return false;
  }
}

/**
 * Fetch published case studies / projects from Neon Postgres
 */
export async function fetchCaseStudiesFromNeon(slug?: string): Promise<any[]> {
  const pool = await getNeonPool();
  if (!pool) return [];

  try {
    await initNeonTables();
    if (slug) {
      const res = await pool.query(
        `SELECT payload, "createdAt", "updatedAt" FROM case_studies WHERE id = $1 AND "isDeleted" = FALSE LIMIT 1`,
        [slug]
      );
      return res.rows.map((r: any) => ({
        ...r.payload,
        createdAt: r.createdAt,
        updatedAt: r.updatedAt,
      }));
    }
    const res = await pool.query(
      `SELECT payload, "createdAt", "updatedAt" FROM case_studies WHERE "isDeleted" = FALSE ORDER BY "createdAt" DESC LIMIT 200`
    );
    return res.rows.map((r: any) => ({
      ...r.payload,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
    }));
  } catch (err) {
    console.warn("[Neon Fetch CaseStudies Error]:", err);
    return [];
  }
}

/**
 * Soft-delete a case study / project in Neon Postgres
 */
export async function deleteCaseStudyInNeon(id: string): Promise<boolean> {
  const pool = await getNeonPool();
  if (!pool) return false;

  try {
    await initNeonTables();
    await pool.query(
      `UPDATE case_studies SET "isDeleted" = TRUE, "updatedAt" = NOW() WHERE id = $1`,
      [id]
    );
    return true;
  } catch (err) {
    console.error("[Neon Delete CaseStudy Error]:", err);
    return false;
  }
}
