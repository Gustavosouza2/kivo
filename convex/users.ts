import { mutation } from "./_generated/server";

export const createUser = mutation(
  async (
    { db, auth }: { db: any; auth: any },
    args: { email: string; name: string },
  ) => {
    const identity = await auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthenticated – cannot create user record");
    }

    await db.insert("users", {
      email: args.email,
      name: args.name,
      createdAt: Date.now(),
    });
  },
);
