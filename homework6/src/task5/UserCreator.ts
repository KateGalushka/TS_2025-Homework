import IUser from "./User.js";

export default class UserCreator {
	constructor(public name: string, public age: number) {}

	public static validateUser(name: string, age: number): boolean {
		if (typeof name !== "string" || name.trim().length === 0) {
			return false;
		}
		if (typeof age !== "number" || age < 0 || age > 120) {
			return false;
		}
		return true;
	}

	public static createUser(name: string, age: number): IUser {
		if (!this.validateUser(name, age)) {
			throw new Error("Invalid user data");
		}
		return { name, age };
	}
} 