import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { env } from '../config/env';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const ADMIN_PASSWORD_HASH = bcrypt.hashSync(env.adminPassword, 10);

export const login = async (req: Request, res: Response) => {
  const parsed = loginSchema.safeParse(req.body);
  
  if (!parsed.success) {
    return res.status(400).json({ message: 'Invalid email or password format' });
  }

  const { email, password } = parsed.data;

  if (email === env.adminEmail) {
    const isValidPassword = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
    
    if (isValidPassword) {
      const token = jwt.sign(
        { email, role: 'admin' },
        env.jwtSecret,
        { expiresIn: '24h' }
      );

      return res.json({
        token,
        user: {
          email,
          role: 'admin',
        },
      });
    }
  }

  return res.status(401).json({ message: 'Invalid email or password' });
};

export const verify = (req: Request, res: Response) => {
  res.json({ valid: true });
};


