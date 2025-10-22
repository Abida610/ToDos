import { sign } from 'jsonwebtoken';

const token = sign({ userId: '123' }, 'nest', { expiresIn: '1h' });
console.log(token);
