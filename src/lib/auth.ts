import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key-change-in-production'
const ADMIN_PASSWORD_SALT = 12

// Admin credentials - seed these during deployment, or check against environment
export async function verifyAdminCredentials(username: string, password: string): Promise<boolean> {
  // Only allow the 2 predefined admin accounts
  const adminUsernames = process.env.ADMIN_USERNAMES?.split(',') || []

  if (!adminUsernames.includes(username)) {
    return false
  }

  const storedPasswordHash = process.env[`ADMIN_${username.toUpperCase().replace(/[^A-Z0-9]/g, '_')}_HASH`]
  if (!storedPasswordHash) {
    return false
  }

  return bcrypt.compareSync(password, storedPasswordHash)
}

export function generateAdminToken(adminId: string, username: string): string {
  return jwt.sign({ adminId, username }, JWT_SECRET, { expiresIn: '24h' })
}

export function verifyAdminToken(token: string): { adminId: string; username: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { adminId: string; username: string }
  } catch {
    return null
  }
}

export function hashPassword(password: string): string {
  return bcrypt.hashSync(password, ADMIN_PASSWORD_SALT)
}

export function seedAdminCredentials() {
  // This function should be called during deployment setup
  // It generates the password hashes for the 2 admins
  // Admins are defined via environment variables:
  // - ADMIN_1_USER, ADMIN_1_PASSWORD
  // - ADMIN_2_USER, ADMIN_2_PASSWORD

  const admin1User = process.env.ADMIN_1_USER
  const admin1Pass = process.env.ADMIN_1_PASSWORD
  const admin2User = process.env.ADMIN_2_USER
  const admin2Pass = process.env.ADMIN_2_PASSWORD

  console.log('Admin credentials to initialize:')
  if (admin1User && admin1Pass) {
    console.log(`Admin 1: ${admin1User} -> hash: ${hashPassword(admin1Pass)}`)
  }
  if (admin2User && admin2Pass) {
    console.log(`Admin 2: ${admin2User} -> hash: ${hashPassword(admin2Pass)}`)
  }
}