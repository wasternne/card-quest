class Inventory {
	constructor() {
		this.items = {
			"monster-core-4": 1,
			"sword-1": 1,
			"heavenly-fire": 1,
			"pill-berserk": 3
		};
	}

	count(itemId) {
		if (!this.items.hasOwnProperty(itemId)) return 0;
		if (typeof this.items[itemId] === "undefined") return 0;
		if (this.items[itemId] === null) return 0;
		return this.items[itemId];
	}

	removeItem(itemId, amount) {
		if (this.count(itemId) < amount) throw "Not enough items: " + itemId;
		this.items[itemId] -= amount;
		if (this.items[itemId] === 0) {
			delete this.items[itemId];
		}
	};
}