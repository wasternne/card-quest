class Action {

	constructor(data) {
		this.id = (typeof data.id === "undefined" || data.id === null) ? null : data.id; // Nullable
		this.name = (typeof data.name === "undefined" || data.name === null) ? null : data.name; // Nullable
		this.attack = data.attack;
		this.consume = typeof data.consume !== "undefined" && data.consume !== null && data.consume;
		this.energy = (typeof data.energy === "undefined" || data.energy === null) ? 0 : data.energy;
		this.attackText = data.attackText;
		this.successText = data.successText;
		this.min = data.min;
		this.max = data.max;
		this.cooldown = (typeof data.cooldown === "undefined" || data.cooldown === null) ? 0 : data.cooldown;
		this.onAttempt = (typeof data.onAttempt === "undefined" || data.onAttempt === null) ? null : data.onAttempt;
		this.onSuccess = (typeof data.onSuccess === "undefined" || data.onSuccess === null) ? null : data.onSuccess;
	}

	roll() {
		return RNG.roll(this.min, this.max);
	}
}