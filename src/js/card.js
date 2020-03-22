class Card {
	constructor(data) {
		this.data = data;
	}

	get id() {
		return this.data.id;
	}

	get title() {
		return this.data.title;
	}

	get cooldowns() {
		if (typeof this.data.cooldowns === "undefined" || this.data.cooldowns === null) return {};
		return this.data.cooldowns;
	}

	checkRequirements() {
		for (let cooldownId in GAME.cooldowns.cards) {
			if (!GAME.cooldowns.cards.hasOwnProperty(cooldownId)) continue;
			if (GAME.cooldowns.cards[cooldownId] > 0
				&& this.cooldowns.hasOwnProperty(cooldownId)) return false;
		}
		return typeof this.data.requirement === "undefined"
			|| this.data.requirement === ""
			|| eval(this.data.requirement);
	}
}