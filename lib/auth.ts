import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectDB } from "./db";
import SignUp from "@/models/authentication/signup";

// Store failed login attempts per email or IP
const loginAttempts = new Map<string, { attempts: number; blockedUntil: number }>();

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
authorize: async (credentials, req) => {
  await connectDB();

  if (!credentials?.email || !credentials.password) {
    throw new Error("Email and password are required ❌");
  }

  const user = await SignUp.findOne({ email: credentials.email });
  if (!user) {
    throw new Error("No account found with this email ❌");
  }

  const now = new Date();

  // Check if user is blocked
  if (user.isBlocked && user.blockUntil && user.blockUntil > now) {
    const minutes = Math.ceil((user.blockUntil.getTime() - now.getTime()) / 60000);
    throw new Error(`Too many failed attempts. Try again after ${minutes} minutes 🚫`);
  }

  // Check password
  const isValid = await bcrypt.compare(credentials.password, user.password);
  if (!isValid) {
    // Increment failed attempts
    user.failedAttempts = (user.failedAttempts || 0) + 1;

    if (user.failedAttempts >= 3) {
      user.isBlocked = true;
      user.blockUntil = new Date(Date.now() + 60 * 60 * 1000); // block 1 hour
    }

    await user.save();
    throw new Error(`Incorrect password ❌ (${user.failedAttempts}/3 attempts used)`);
  }

  // Successful login → reset failed attempts
  user.failedAttempts = 0;
  user.isBlocked = false;
  user.blockUntil = null;
  await user.save();

  const { password, ...userWithoutPassword } = user.toObject();
  return userWithoutPassword;
}


    }),
  ],

  pages: {
    signIn: "/authentication/login",
    signOut: "/authentication/logout",
  },

  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET || "fallback_secret_here",

  callbacks: {
    async jwt({ token, user }) {
      if (user) token.user = user;
      return token;
    },
    async session({ session, token }) {
      if (token.user) session.user = token.user;
      return session;
    },
  },
};

// Helper function to track failed attempts
function incrementAttempts(key: string) {
  const now = Date.now();
  const record = loginAttempts.get(key) || { attempts: 0, blockedUntil: 0 };
  record.attempts += 1;

  if (record.attempts >= 3) {
    record.blockedUntil = now + 60 * 60 * 1000; // block 1 hour
  }

  loginAttempts.set(key, record);
}
