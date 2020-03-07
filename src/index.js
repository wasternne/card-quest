const Game = {

	state: {
		health: 100,
		satiation: 100,
		money: 0,
		karma: 0,
		fame: 0,
		energy: 0
	},

	cooldowns: {},
	relations: {},
	values: {},

	deck: MODULE.deck
		.map(c => [c, Math.random()])
		.sort((a, b) => a[1] - b[1])
		.map(c => c[0]),

	card: null,

	start() {
		this.nextCard();
	},

	available(card) {
		if (typeof card.requirement !== "undefined" && card.requirement !== "" && !eval(card.requirement)) {
			return false;
		}
		if (typeof card.cooldowns !== "undefined" && card.cooldowns !== null) {
			for (let cd in card.cooldowns) {
				if (!card.cooldowns.hasOwnProperty(cd)) continue;
				if (typeof this.cooldowns[cd] !== "undefined" && this.cooldowns[cd] > 0) return false;
			}
		}
		return true;
	},

	updateCooldowns() {
		for (let c in this.cooldowns) {
			if (!this.cooldowns.hasOwnProperty(c)) continue;
			this.cooldowns[c]--;
		}
	},

	nextCard() {
		this.updateCooldowns();
		this.card = this.deck.find(c => this.available(c));
		if (typeof this.card === "undefined") {
			// TODO Consider the situation when no available cards left.
			console.error("No available cards left!")
		}
		this.deck = this.deck.filter(c => c !== this.card);
		this.openCard();
	},

	openCard() {
		if (typeof this.card.cooldowns !== "undefined" && this.card.cooldowns !== null) {
			for (let c in this.card.cooldowns) {
				if (!this.card.cooldowns.hasOwnProperty(c)) continue;
				this.cooldowns[c] = this.card.cooldowns[c];
			}
		}
		document.getElementById("card-title").innerHTML = this.card.title;
		this.openStep("start");
	},

	openStep(stepId) {
		let step = this.card.steps[stepId];
		if (typeof step === "undefined") {
			console.error("The card has no \"" + stepId + "\" step!")
		}
		if (typeof step.script !== "undefined" && step.script !== null) {
			eval(step.script);
		}
		document.getElementById("card-text").innerHTML = step.text;
		document.getElementById("card-options").innerHTML = "";
		for (let o in step.options) {
			if (!step.options.hasOwnProperty(o)) continue;
			let option = step.options[o];
			if (typeof option.requirement !== "undefined" && option.requirement !== "" && !eval(option.requirement)) {
				continue;
			}
			let elOption = document.createElement("div");
			elOption.setAttribute("id", option.id);
			elOption.className = "card-option";
			elOption.textContent = option.text;
			// TODO Need to understand if there's a memory leak here.
			// elOption.onclick = this.onOption.bind(this, o.id);
			elOption.onclick = () => this.onOption(option);
			document.getElementById("card-options").appendChild(elOption);
		}
		this.updateState();
	},

	onOption(option) {
		let success = typeof option.check === "undefined" || option.check === "" || eval(option.check);
		let resultId = success ? option.success : option.failure;
		if (typeof resultId === "undefined" || resultId === "") {
			this.nextCard();
		} else {
			this.openStep(resultId);
		}
	},

	updateState() {
		document.getElementById("state-energy").innerHTML = this.state.energy;
		document.getElementById("state-fame").innerHTML = this.state.fame;
		document.getElementById("state-health").innerHTML = this.state.health;
		document.getElementById("state-karma").innerHTML = this.state.karma;
		document.getElementById("state-money").innerHTML = this.state.money;
		document.getElementById("state-satiation").innerHTML = this.state.satiation;
	}
};

Game.start();