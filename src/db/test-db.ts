import { createUser, readUsers, updateUser, deleteUser } from "./db";

async function run() {
  console.log("➡ Creating user...");
  const user = await createUser("Nitin");
  console.log("CREATED:", user);

  console.log("➡ Reading users...");
  console.log(await readUsers());

  console.log("➡ Updating user...");
  await updateUser(user.id, "Nitin QA Lead");
  console.log(await readUsers());

  console.log("➡ Deleting user...");
  await deleteUser(user.id);
  console.log(await readUsers());
}

run();
