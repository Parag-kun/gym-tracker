import { eq, and, between } from "drizzle-orm";
import { db } from "@/core/db/index.js";
import { Sessions, SessionWorkouts } from "@/core/db/schema.js";
import { CreateSessionInput, UpdateSessionInput } from "./schema.js";
import { NotFoundError } from "@/utils/error.js";

export const getSessionsByDateRange = async (
  userId: number,
  startDate: string,
  endDate: string,
) => {
  const sessions = await db.query.Sessions.findMany({
    where: and(
      eq(Sessions.userId, userId),
      between(Sessions.date, startDate, endDate),
    ),
    with: {
      sessionWorkouts: {
        with: {
          workout: true,
        },
      },
    },
    orderBy: (Sessions, { desc }) => [desc(Sessions.date)],
  });

  return sessions.map((session) => ({
    ...session,
    sessionWorkouts: undefined,
    workouts: session.sessionWorkouts.map((sw) => ({
      id: sw.workout.id,
      sets: sw.sets,
    })),
  }));
};

export const getSessionById = async (sessionId: number, userId: number) => {
  const session = await db.query.Sessions.findFirst({
    where: and(eq(Sessions.id, sessionId), eq(Sessions.userId, userId)),
    with: {
      sessionWorkouts: {
        with: {
          workout: true,
        },
      },
    },
  });

  if (!session) {
    throw new NotFoundError("Session not found");
  }

  return {
    ...session,
    sessionWorkouts: undefined,
    workouts: session.sessionWorkouts.map((sw) => ({
      id: sw.workout.id,
      sets: sw.sets,
    })),
  };
};

export const createSession = async (
  userId: number,
  data: CreateSessionInput,
) => {
  return db.transaction(async (tx) => {
    const [newSession] = await tx
      .insert(Sessions)
      .values({
        userId,
        date: data.date,
      })
      .returning();

    if (data.workouts.length > 0) {
      const workoutValues = data.workouts.map((w) => ({
        sessionId: newSession.id,
        workoutId: w.id,
        sets: w.sets,
      }));

      await tx.insert(SessionWorkouts).values(workoutValues);
    }

    return newSession;
  });
};

export const updateSession = async (
  sessionId: number,
  userId: number,
  data: UpdateSessionInput,
) => {
  const result = await db.transaction(async (tx) => {
    // 1. Update session date if provided
    if (data.date) {
      await tx
        .update(Sessions)
        .set({ date: data.date })
        .where(and(eq(Sessions.id, sessionId), eq(Sessions.userId, userId)));
    }

    // 2. Replace workouts if provided
    if (data.workouts) {
      // First, confirm ownership/existence and delete old workout sets
      await tx
        .delete(SessionWorkouts)
        .where(eq(SessionWorkouts.sessionId, sessionId));

      const workoutValues = data.workouts.map((w) => ({
        sessionId,
        workoutId: w.id,
        sets: w.sets,
      }));

      if (workoutValues.length > 0) {
        await tx.insert(SessionWorkouts).values(workoutValues);
      }
    }

    return { id: sessionId };
  });

  if (!result) {
    throw new NotFoundError("Session not found or permission denied");
  }

  return result;
};

export const deleteSession = async (sessionId: number, userId: number) => {
  const [result] = await db
    .delete(Sessions)
    .where(and(eq(Sessions.id, sessionId), eq(Sessions.userId, userId)))
    .returning();

  if (!result) {
    throw new NotFoundError("Session not found or permission denied");
  }

  return result;
};
