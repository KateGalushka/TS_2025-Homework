export default class UserCreator {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    static validateUser(name, age) {
        if (typeof name !== "string" || name.trim().length === 0) {
            return false;
        }
        if (typeof age !== "number" || age < 0 || age > 120) {
            return false;
        }
        return true;
    }
    static createUser(name, age) {
        if (!this.validateUser(name, age)) {
            throw new Error("Invalid user data");
        }
        return { name, age };
    }
}
