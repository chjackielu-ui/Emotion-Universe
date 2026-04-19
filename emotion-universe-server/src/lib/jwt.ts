import jwt from 'jsonwebtoken'
import type { Secret } from 'jsonwebtoken'
import type { SignOptions } from 'jsonwebtoken'

export type JwtUserPayload = {
  userId: string
}

export function signAccessToken(payload: JwtUserPayload) {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error('JWT_SECRET is missing')
  const expiresIn = (process.env.JWT_EXPIRES_IN || '30d') as SignOptions['expiresIn']
  return jwt.sign(payload, secret as Secret, { expiresIn } as SignOptions)
}

export function verifyAccessToken(token: string): JwtUserPayload {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error('JWT_SECRET is missing')
  return jwt.verify(token, secret as Secret) as JwtUserPayload
}

