class Card {
	constructor(data) {
		this.id = data.id;
		this.title = data.title;
		this.chapters = data.chapters; // TODO If null, make it universal?
		this.chapterStart = (typeof data.chapterStart === "undefined" || data.chapterStart === null) ? false : data.chapterStart;
		this.cooldowns = (typeof data.cooldowns === "undefined" || data.cooldowns === null) ? {} : data.cooldowns;
		this.requirement = (typeof data.requirement === "undefined" || data.requirement === null) ? null : data.requirement;

		this.steps = {};
		data.steps.forEach(stepData => this.steps[stepData.id] = new Step(stepData));
	}

	checkRequirements(game) { // TODO Move outside, to Game?
		for (let cooldownId in game.cooldowns.cards) {
			if (!game.cooldowns.cards.hasOwnProperty(cooldownId)) continue;
			if (game.cooldowns.cards[cooldownId] > 0
				&& this.cooldowns.hasOwnProperty(cooldownId)) return false;
		}
		return this.requirement === null
			|| eval(this.requirement);
	}
}