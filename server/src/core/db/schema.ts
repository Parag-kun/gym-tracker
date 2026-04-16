import { relations } from "drizzle-orm";
import { jsonb } from "drizzle-orm/pg-core";
import {
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
  integer,
  date,
  primaryKey,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const Users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  otp: varchar("otp", { length: 6 }),
  otpExpiry: timestamp("otp_expiry"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const CategoryGroups = pgTable("category_groups", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
});

export const Categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  categoryGroupId: integer("category_group_id").references(
    () => CategoryGroups.id,
    { onDelete: "set null" },
  ),
  name: varchar("name", { length: 255 }).notNull().unique(),
});

export const Sessions = pgTable("sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => Users.id)
    .notNull(),
  date: date("date").notNull(),
});

export const Workouts = pgTable(
  "workouts",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .references(() => Users.id)
      .notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    status: varchar("status", { length: 20 }).default("ACTIVE").notNull(),
  },
  (table) => ({
    nameUserUnique: uniqueIndex("workouts_name_user_idx").on(
      table.userId,
      table.name,
    ),
  }),
);

export const WorkoutCategories = pgTable(
  "workout_categories",
  {
    workoutId: integer("workout_id")
      .references(() => Workouts.id, { onDelete: "cascade" })
      .notNull(),
    categoryId: integer("category_id")
      .references(() => Categories.id, { onDelete: "cascade" })
      .notNull(),
  },
  (table) => ({
    primaryKey: primaryKey(table.workoutId, table.categoryId),
  }),
);

export const SessionWorkouts = pgTable("session_workouts", {
  id: serial("id").primaryKey(),
  sessionId: integer("session_id")
    .references(() => Sessions.id, { onDelete: "cascade" })
    .notNull(),
  workoutId: integer("workout_id")
    .references(() => Workouts.id, { onDelete: "set null" })
    .notNull(),
  sets: jsonb("sets").array().notNull(),
});

export const usersRelations = relations(Users, ({ many }) => ({
  sessions: many(Sessions),
  workouts: many(Workouts),
}));

export const sessionsRelations = relations(Sessions, ({ one, many }) => ({
  user: one(Users, { fields: [Sessions.userId], references: [Users.id] }),
  sessionWorkouts: many(SessionWorkouts),
}));

export const categoryGroupsRelations = relations(
  CategoryGroups,
  ({ many }) => ({
    categories: many(Categories),
  }),
);

export const categoriesRelations = relations(Categories, ({ one, many }) => ({
  categoryGroup: one(CategoryGroups, {
    fields: [Categories.categoryGroupId],
    references: [CategoryGroups.id],
  }),
  workoutCategories: many(WorkoutCategories),
}));

export const workoutsRelations = relations(Workouts, ({ one, many }) => ({
  user: one(Users, { fields: [Workouts.userId], references: [Users.id] }),
  workoutCategories: many(WorkoutCategories),
  sessionWorkouts: many(SessionWorkouts),
}));

export const workoutCategoriesRelations = relations(
  WorkoutCategories,
  ({ one }) => ({
    workout: one(Workouts, {
      fields: [WorkoutCategories.workoutId],
      references: [Workouts.id],
    }),
    category: one(Categories, {
      fields: [WorkoutCategories.categoryId],
      references: [Categories.id],
    }),
  }),
);

export const sessionWorkoutsRelations = relations(
  SessionWorkouts,
  ({ one }) => ({
    session: one(Sessions, {
      fields: [SessionWorkouts.sessionId],
      references: [Sessions.id],
    }),
    workout: one(Workouts, {
      fields: [SessionWorkouts.workoutId],
      references: [Workouts.id],
    }),
  }),
);
