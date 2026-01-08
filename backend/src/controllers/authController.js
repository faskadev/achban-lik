import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, PolicyAcceptance, Restaurant } from "../models/index.js";

export const register = async (req, res) => {
  const {
    fullName,
    email,
    password,
    role,
    restaurant,
    acceptedPolicy,
  } = req.body;

  if (!acceptedPolicy)
    return res.status(400).json({ message: "Policy not accepted" });

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    fullName,
    email,
    password: hashed,
    role,
  });

  if (role === "OWNER" && restaurant) {
    await Restaurant.create({
      ...restaurant,
      ownerId: user.id,
    });
  }

  await PolicyAcceptance.create({
    userId: user.id,
    acceptedAt: new Date(),
  });

  res.status(201).json({ message: "Account created" });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });
  if (!user) return res.sendStatus(404);

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.sendStatus(401);

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ token, user });
};
