/**
 * Generate a unique booking reference: JS-<8 uppercase alphanumeric>.
 * Example: JS-A1B2C3D4
 */
export function generateBookingReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let ref = 'JS-'
  for (let i = 0; i < 8; i++) {
    ref += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return ref
}
