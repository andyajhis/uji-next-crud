import bcrypt from "bcryptjs";
import { getServerSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { db } from "./db";

export const authOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/masuk" },
  providers: [
    Credentials({
      credentials: { email: {}, sandi: {} },
      async authorize(input) {
        const user = await db.pengguna.findUnique({ where: { email: String(input?.email || "") } });
        if (!user || !(await bcrypt.compare(String(input?.sandi || ""), user.sandi))) return null;
        return { id: String(user.id), email: user.email };
      },
    }),
  ],
};

export async function currentUser() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return null;
  return db.pengguna.findUnique({ where: { email: session.user.email } });
}
