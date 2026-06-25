import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';

export interface AdminPayload {
  id: string;
  email: string;
  name: string;
}

export interface AuthenticatedRequest extends Request {
  admin?: AdminPayload;
}

export const authenticateAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authorization token required. Access denied.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const secret = process.env.JWT_SECRET || 'sri_vasavi_dental_clinic_super_secret_jwt_key_2026';
    const decoded = jwt.verify(token, secret) as AdminPayload;
    req.admin = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid or expired token. Access denied.' });
  }
};
