export default class CashManager {
    constructor() {
        this.cacheData = {};
    }
    get(key) {
        const entry = this.cacheData[key];
        if (!entry)
            return undefined;
        if (entry.expiryDate < new Date()) {
            delete this.cacheData[key];
            return undefined;
        }
        return entry;
    }
    set(key, value, ttl) {
        const expiryDate = new Date(Date.now() + ttl);
        this.cacheData[key] = { value, expiryDate };
    }
}
