class Inventory {
	constructor() {
		this.items = {};
	}

	count(itemId) {
		if (!this.items.hasOwnProperty(itemId)) return 0;
		if (typeof this.items[itemId] === "undefined") return 0;
		if (this.items[itemId] === null) return 0;
		return this.items[itemId];
	}

	remove(itemId, amount = 1) {
		if (this.count(itemId) < amount) throw "Not enough items: " + itemId;
		this.items[itemId] -= amount;
		if (this.items[itemId] === 0) {
			delete this.items[itemId];
		}
	};

	add(itemId, count = 1, blink = false) {
		let c = this.count(itemId);
		this.items[itemId] = c + count;
		if (blink) UI.blinkInventory();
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