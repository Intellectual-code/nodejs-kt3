import User from "../models/User.js";
import passwordService from "../services/hashService.js";
import tokenService from "../services/tokenService.js";
class AuthController {
  async register(req, res) {
    try {
      const { firstName, lastName, email, password } = req.body;
      if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ message: "заполните все поля" });
      }
      const condidate = await User.findOne({ email });

      if (condidate) {
        return res.status(400).json({ message: "Email занят" });
      }
      const hashPassword = await passwordService.hashPassword(password);

      const user = await User.create({
        firstName,
        lastName,
        email,
        password: hashPassword,
      });
      const token = tokenService.generateToken(user._id.toString());

      return res.status(200).json({
        token,
        user: {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          password: user.password,
        },
      });
    } catch (error) {
      console.error("Ошибка регистрации:", error);
      res
        .status(500)
        .json({ message: "Ошибка при регистрации", error: error.message });
    }
  }
  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email  и пароль обязательны" });
      }

      const user = await User.findOne({ email }).select("+password");

      if (!user) {
        return res.status(400).json({ message: "Неверные данные" });
      }

      const ok = await passwordService.comparePassword(password, user.password);

      if (!ok) {
        return res.status(400).json({ message: "Неверные данные" });
      }

      const token = tokenService.generateToken(user._id);

      res.json({
        token,
        user: {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          avatar: user.avatar,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Ошибка логина:", error);
      res
        .status(500)
        .json({ message: "Ошибка при авторизации", error: error.message });
    }
  }
}

export default new AuthController();
