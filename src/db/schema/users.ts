import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer(),
  name: varchar({length: 255}),
  email: varchar({length: 300}),
  age: integer()

});