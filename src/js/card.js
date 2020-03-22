class Card {
	constructor(data) {
		this.id = data.id;
		this.title = data.title;
		this.cooldowns = (typeof data.cooldowns === "undefined" || data.cooldowns === null) ? {} : data.cooldowns;
		this.requirement = (typeof data.requirement === "undefined" || data.requirement === null) ? null : data.requirement;

		this.steps = {};
		data.steps.forEach(stepData => this.steps[stepData.id] = new Step(stepData));
	}

	checkRequirements() {
		for (let cooldownId in GAME.cooldowns.cards) {
			if (!GAME.cooldowns.cards.hasOwnProperty(cooldownId)) continue;
			if (GAME.cooldowns.cards[cooldownId] > 0
				&& this.cooldowns.hasOwnProperty(cooldownId)) return false;
		}
		return this.requirement === null
			|| eval(this.requirement);
	}
}