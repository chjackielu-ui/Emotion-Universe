import type { NextFunction, Request, Response } from 'express'
import { fail } from '../lib/response'
import { verifyAccessToken } from '../lib/auth'

declare module 'express-serve-static-core' {
  interface Request {
    userId?: string
  }
}

export function authRequired(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json(fail(4010, '未登录'))
    return
  }
  const token = header.slice('Bearer '.length).trim()
  try {
    const payload = verifyAccessToken(token)
    req.userId = payload.userId
    next()
  } catch {
    res.status(401).json(fail(4011, '登录已失效'))
  }
}

