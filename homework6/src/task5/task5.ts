import UserCreator from "./UserCreator.js";

const validUser = UserCreator.createUser("Alice", 30);
console.log("Valid user created:", validUser);

const invalidUser = UserCreator.createUser("", -5);
console.log("Invalid user creation attempt:", invalidUser);
