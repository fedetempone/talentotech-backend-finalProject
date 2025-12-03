import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'changeme';
const JWT_EXPIRES = process.env.JWT_EXPIRES_IN || '2h';

const fakeUser = {
  id: 'admin-1',
  username: 'admin',
  password: 'password123'
};

export const authenticate = async (username, password) => {
  if (username === fakeUser.username && password === fakeUser.password) {
    const token = jwt.sign(
      { sub: fakeUser.id, username: fakeUser.username },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES }
    );
    return { token };
  }

  const err = new Error('Credenciales inválidas');
  err.status = 401;
  throw err;
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    const e = new Error('Token inválido');
    e.status = 401;
    throw e;
  }
};
