import { eq } from "drizzle-orm"
import { db } from "./db"
import { usersTable } from "./db/schema/users"

// const main = async() => {
//   try {
//     const result = await db.execute<{now: Date}>('select now()');
//     console.log("Database connected successfully.");
//     console.log(result.rows);

//   } catch (error) {
//       console.error("Database connection failed", error);
//       process.exitCode = 1;
//   }finally{
//     await db.$client.end();
//   }
// }

// const main = async() => {
//   const result = await db
//   .insert(usersTable)
//   .values({name: 'John1', age: 30, email: 'john1@gmail.com'})
//   .returning();

//   console.log(result)

//   await db.$client.end();
// }

// const main = async() => {
//  const users = await db.select().from(usersTable);
//  console.log("All:", users)

//  const [user] = await db.select().from(usersTable).where(eq(usersTable.email, 'john@gmail.com'))
//   console.log("One", user)

//   await db.$client.end();
// }

// const main = async () => {
// 	const [updated] = await db
// 		.update(usersTable)
// 		.set({ age: 50 })
// 		.where(eq(usersTable.email, "john@gmail.com"))
//     .returning();

// 	console.log("updated:", updated)

// 	await db.$client.end()
// }

const main = async () => {
	await db.delete(usersTable).where(eq(usersTable.email, "john1@gmail.com"))

	await db.$client.end()
}

main()
