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
	step: null,
	enemy: null,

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
		this.step = this.card.steps[stepId];
		if (typeof this.step === "undefined") {
			console.error("The card has no \"" + stepId + "\" step!")
		}
		if (typeof this.step.script !== "undefined" && this.step.script !== null) {
			eval(this.step.script);
		}
		if (typeof this.step.enemy !== "undefined" && this.step.enemy !== null) {
			document.getElementById("screen-fight").style["display"] = "block";
			document.getElementById("screen-peace").style["display"] = "none";
			this.startFight(this.step.enemy);
		} else {
			document.getElementById("screen-fight").style["display"] = "none";
			document.getElementById("screen-peace").style["display"] = "block";
			document.getElementById("card-text").innerHTML = this.step.text;
			document.getElementById("card-options").innerHTML = "";
			for (let o in this.step.options) {
				if (!this.step.options.hasOwnProperty(o)) continue;
				let option = this.step.options[o];
				if (typeof option.requirement !== "undefined" && option.requirement !== "" && !eval(option.requirement)) {
					continue;
				}
				let elOption = document.createElement("div");
				elOption.className = "card-option";
				elOption.textContent = option.text;
				// TODO Need to understand if there's a memory leak here.
				// elOption.onclick = this.onOption.bind(this, o.id);
				elOption.onclick = () => this.onOption(option);
				document.getElementById("card-options").appendChild(elOption);
			}
			this.updateState();
		}
	},

	startFight(enemy) {
		this.enemy = {
			// TODO Do not copy all of these.
			name: enemy.name,
			health: enemy.health,
			success: enemy.success,
			failure: enemy.failure,
			escape: enemy.escape,
			options: enemy.options
		};
		this.refreshFight();
	},

	refreshFight() {
		if (this.enemy === null) {
			console.error("Enemy is null!");
		}
		document.getElementById("enemy-name").innerHTML = this.enemy.name;
		document.getElementById("enemy-health").innerHTML = this.enemy.health;
		let elFightOptions = document.getElementById("fight-options");
		elFightOptions.innerHTML = "";
		for (let o in this.enemy.options) {
			if (!this.enemy.options.hasOwnProperty(o)) continue;
			let option = this.enemy.options[o];
			if (typeof option.requirement !== "undefined" && option.requirement !== "" && !eval(option.requirement)) {
				continue;
			}
			let elOption = document.createElement("div");
			elOption.className = "fight-option";
			elOption.textContent = option.text;
			// TODO Need to understand if there's a memory leak here.
			// elOption.onclick = this.onOption.bind(this, o.id);
			elOption.onclick = () => eval(option.script);
			document.getElementById("fight-options").appendChild(elOption);
		}
		this.updateState();
	},

	attack(damage) {
		this.enemy.health -= damage;
		if (this.enemy.health <= 0) {
			let successStep = this.enemy.success;
			this.enemy = null;
			this.openStep(successStep);
		} else {
			this.refreshFight();
		}
	},

	escape() {
		let escapeStep = this.enemy.escape;
		this.enemy = null;
		this.openStep(escapeStep);
	},

	onOption(option) {
		if (typeof option.script !== "undefined" && option.script !== null) {
			eval(option.script);
		}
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
		if (this.enemy !== null) {
			document.getElementById("enemy-name").innerHTML = this.enemy.name;
			document.getElementById("enemy-health").innerHTML = this.enemy.health;
		}
	}
};

Game.start();