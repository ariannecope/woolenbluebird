import dns from 'node:dns'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from './generated/prisma/client.ts'

// Neon's hostnames resolve to both IPv4 and IPv6. Node's default Happy
// Eyeballs ordering can still pick a AAAA record on a network with
// advertised-but-unroutable IPv6 (no working route to the resolved
// address). Prisma's bundled "classic" query engine is a separate Rust
// binary that does its own DNS resolution — this setting has no effect on
// it — which is why the app connects to Neon through a driver adapter
// (below) instead: a driver adapter routes queries through Node's own
// networking (the `pg` package here), which does respect this setting.
dns.setDefaultResultOrder('ipv4first')

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)

export const prisma = new PrismaClient({ adapter })
