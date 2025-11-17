import { ICashEntry } from "./cashEntry.js";

export default class CashManager {
	private cacheData: {
		[key: string]: ICashEntry;
	} = {};
	
	get(key: string) {
		const entry = this.cacheData[key];
		if (!entry) return undefined;

		if (entry.expiryDate < new Date()) {
			delete this.cacheData[key];
			return undefined;
		}

		return entry;
	}

	set(key: string, value: any, ttl: number) {
		const expiryDate = new Date(Date.now() + ttl);
		this.cacheData[key] = { value, expiryDate };
	}
}
	
