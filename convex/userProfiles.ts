import { mutation } from './_generated/server';

export const create = mutation(
  async (
    { db, auth }: { db: any; auth: any },
    args: {
      age: number;
      heightCm: number;
      weightKg: number;
      goalDistanceKm: number;
      daysPerWeek: number;
    },
  ) => {
    const identity = await auth.getUserIdentity();
    if (!identity) {
      throw new Error('Unauthenticated – cannot create user profile');
    }

    const user = await db
      .query('users')
      .withIndex('by_token', (q: any) => q.eq('tokenIdentifier', identity.tokenIdentifier))
      .first();

    if (!user) {
      throw new Error('User not found');
    }

    await db.insert('userProfiles', {
      userId: user._id,
      age: args.age,
      heightCm: args.heightCm,
      weightKg: args.weightKg,
      goalDistanceKm: args.goalDistanceKm,
      daysPerWeek: args.daysPerWeek,
    });
  },
);

export const update = mutation(
  async (
    { db, auth }: { db: any; auth: any },
    args: {
      age?: number;
      heightCm?: number;
      weightKg?: number;
      goalDistanceKm?: number;
      daysPerWeek?: number;
    },
  ) => {
    const identity = await auth.getUserIdentity();
    if (!identity) {
      throw new Error('Unauthenticated');
    }

    const user = await db
      .query('users')
      .withIndex('by_token', (q: any) => q.eq('tokenIdentifier', identity.tokenIdentifier))
      .first();

    if (!user) {
      throw new Error('User not found');
    }

    const profile = await db
      .query('userProfiles')
      .withIndex('by_userId', (q: any) => q.eq('userId', user._id))
      .first();

    if (!profile) {
      throw new Error('Profile not found');
    }

    await db.patch(profile._id, args);
  },
);
