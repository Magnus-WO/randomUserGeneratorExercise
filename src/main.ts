import "./style.css";
import { getRandomUsers } from "./requests/getRandomUsers";

async function showAllUsers() {
  const allUsers = await getRandomUsers();
  console.log(allUsers);
}

showAllUsers();
