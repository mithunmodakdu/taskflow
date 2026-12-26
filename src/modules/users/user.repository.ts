import { eq } from "drizzle-orm";
import { db } from "../../db";
import { NewUser, usersTable } from "../../db/schema/users";

export const findAllUsers = () => {
  return db.select().from(usersTable);
};

export const findUserById = async (id: number) => {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, id));
  return user;
};

export const findUserByEmail = async (email: string) => {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));
  return user;
};

export const createUser = async (data: NewUser) => {
  const [user] = await db.insert(usersTable).values(data).returning();
  if (!user) {
    throw new Error("Failed to create user");
  }
  return user;
};

export const updateUser = async (id: number, data: Partial<NewUser>) => {
  const [user] = await db.update(usersTable).set(data).where(eq(usersTable.id, id)).returning();
  if (!user) {
    throw new Error("Failed to update user");
  }

  return user;
};

export const deleteUser = async (id: number) => {
  await db.delete(usersTable).where(eq(usersTable.id, id));

};
