import * as AuthService from '../services/auth.service.js';

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const result = await AuthService.authenticate(username, password);
    res.json({ token: result.token });
  } catch (err) { next(err); }
};
