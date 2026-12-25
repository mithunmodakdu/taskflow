import {
	boolean,
	integer,
	pgTable,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core"

export const usersTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 255 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 300 }).notNull().unique(),
	phone: varchar({ length: 20 }).unique(),
	isActive: boolean("is_active").notNull().default(false),
	createdAt: timestamp("created_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
})

export type User = typeof usersTable.$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;
