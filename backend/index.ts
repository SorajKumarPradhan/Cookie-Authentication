import express from "express";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import z from "zod";
import cors from "cors";

const app = express();
//storage
//jwt secret
const JWT_SECRET = "soraj123";
//zod schema
const userSchema = z.object({
  username: z.string().trim().min(1).describe("your name ,e.g rahul , monaj"),
  email: z.email(),
  password: z.string().trim().min(6).describe("your password"),
});
const signinSchema = z.object({
  username: z.string().trim().min(1).describe("your username"),
  email: z.email().describe("your email"),
});
app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    credentials: true,
    origin: "http://localhost:5173",
  }),
);
app.get("/health", (req, res) => {
  res.json({
    msg: "ok",
  });
});

app.post("/signup", (req, res) => {
  const body = req.body;
  const { success, data } = userSchema.safeParse(body);
  if (!success) {
    return res.send("Invalid inputs");
  }
  //db calls
  console.log(data.username);
  console.log(data.email);
  //
  res.json({
    msg: "user created successfully",
  });
});

app.post("/signin", (req, res) => {
  const body = req.body;
  const { success, data } = signinSchema.safeParse(body);
  if (!success) {
    return res.send("no user found!!");
  }
  console.log(data.username);
  const token = jwt.sign({ username: data.username }, JWT_SECRET);
  res.cookie("token", token);
  res.json({
    token,
    msg: "user logged  in successfully",
  });
});

app.get("/user", (req, res) => {
  const token = req.cookies.token;
  const decoded = jwt.verify(token, JWT_SECRET) as any;
  res.json({
    user: decoded.username,
  });
});

app.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.send("user logged out");
});

app.listen(3000, () => {
  console.log("server start on port 3000");
});
