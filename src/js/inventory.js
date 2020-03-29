class Inventory {
	constructor() {
		this.items = {
			"sword-1": 1
		};
	}

	count(itemId) {
		if (!this.items.hasOwnProperty(itemId)) return 0;
		if (typeof this.items[itemId] === "undefined") return 0;
		if (this.items[itemId] === null) return 0;
		return this.items[itemId];
	}

	// TODO Make remove(itemId, amount = 1)
	removeItem(itemId, amount) {
		if (this.count(itemId) < amount) throw "Not enough items: " + itemId;
		this.items[itemId] -= amount;
		if (this.items[itemId] === 0) {
			delete this.items[itemId];
		}
	};

	add(itemId, count = 1) {
		let c = this.count(itemId);
		this.items[itemId] = c + count;
	}

	saveObject() {
		let save = {};
		for (let itemId in this.items) {
			if (!this.items.hasOwnProperty(itemId)) continue;
			save[itemId] = this.items[itemId];
		}
		return save;
	}
}