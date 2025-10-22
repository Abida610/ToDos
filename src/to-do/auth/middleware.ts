import { Request, Response } from 'express';
import { verify } from 'jsonwebtoken';

export function authMiddleware(req: Request, res: Response, next: () => void) {
  const token = req.headers['auth-user'];

  if (!token || typeof token !== 'string') {
    return res.status(401).json({ message: 'Accès refusé : token manquant' });
  }

  try {
    const decoded = verify(token, 'nest') as { userId: string };
    if (!decoded.userId) {
      return res.status(403).json({ message: 'Token invalide : userId manquant' });
    }

    req['userId'] = decoded.userId;
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Token invalide ou expiré' });
  }
}
