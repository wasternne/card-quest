class Game {
	constructor() {

		this.state= {
			health: {
				max: 10,
				level: 10
			},
			satiation: {
				max: 10,
				level: 10
			},
			money: 0,
			karma: 0,
			fame: 0,
			energy: {
				max: 10,
				level: 10
			}
		};

		this.inventory= [
			{
				id: "monster-core-4",
				name: "monster core (4th grade)"
			},
			{
				id: "sword-1",
				name: "wooden sword",
				actions: [
					{
						id: "feint",
						attack: true,
						name: "Финт (меч)",
						attackText: "Ты демонстративно замахиваешься, но в последний момент меняешь направление удара!",
						successText: "Обманув врага, ты успешно обходишь его защиту!",
						cooldown: 1,
						min: 1,
						max: 3
					},
					{
						id: "soar",
						attack: false,
						name: "Парение (меч)",
						attackText: "Запрыгнув на меч, ты пытаешься взлететь, ускользнув от вражеских атак...",
						successText: "На несколько секунд ты воспаряешь над полем боя, ускользая от вражеских атак!",
						cooldown: 0,
						min: 2,
						max: 2
					}
				]
			},
			{
				id: "fire",
				name: "Heavenly Fire",
				actions: [
					{
						id: "heavenly-fire",
						attack: true,
						name: "Огненный Дождь (заклинание)",
						energy: 3,
						attackText: "Мысленно ты взываешь к Небесам о помощи...",
						successText: "Поток яростного пламени низвергается на землю, обжигая твоего врага!",
						cooldown: 0,
						min: 2,
						max: 5
					}
				]
			},
			{
				id: "fire",
				name: "Berserk Pill",
				count: 3,
				actions: [
					{
						id: "pill-berserk",
						attack: false,
						consume: true,
						name: "Берсерк (пилююля)",
						attackText: "Ты спешно проглатываешь пилюлю...",
						successText: "Ты не должен видеть это сообщение!", // TODO Some items are not supposed to be successful. Support undefined successText.
						onAttempt: "GAME.state.health.level = GAME.state.health.max;",
						min: 0,
						max: 0
					}
				]
			}
		];

		this.cooldowns= {
			actions: {

			},
			cards: {

			}
		};
		this.relations= {};
		this.values= {};

		this.deck= LIBRARY.deck();

		this.card= null;
		this.step= null;
		this.battle= null;
	}
	start() {
		UI.setMode("peace");
		this.nextCard();
	};

	removeItem(item, count) {
		// TODO Make inventory an object instead of array.
		let i = this.inventory.indexOf(item);
		if (i < 0) {
			console.error("Item not found: " + item.id);
			return;
		}
		if (this.inventory[i].count <= 0) {
			console.error("Item count <= 0: " + item.id);
		}
		this.inventory[i].count --;
		if (this.inventory[i].count === 0) {
			this.inventory.splice(i, 1);
		}
	};

	updateCooldowns() {
		for (let c in this.cooldowns.cards) {
			if (!this.cooldowns.cards.hasOwnProperty(c)) continue;
			this.cooldowns.cards[c]--;
		}
		for (let c in this.cooldowns.items) {
			if (!this.cooldowns.items.hasOwnProperty(c)) continue;
			this.cooldowns.items[c]--;
		}
	};

	nextCard() {
		this.updateCooldowns();
		this.card = this.deck.find(c => c.checkRequirements());
		if (typeof this.card === "undefined") {
			// TODO Consider the situation when no available cards left.
			console.error("No available cards left!")
		}
		this.deck = this.deck.filter(c => c !== this.card);
		this.openCard();
	};

	openCard() {
		for (let c in this.card.cooldowns) {
			if (!this.card.cooldowns.hasOwnProperty(c)) continue;
			this.cooldowns.cards[c] = this.card.cooldowns[c];
		}
		document.getElementById("card-title").innerHTML = this.card.title;
		this.openStep("start");
	};

	openStep(stepId) {
		this.step = this.card.data.steps[stepId];
		if (typeof this.step === "undefined") {
			console.error("The card has no \"" + stepId + "\" step!")
		}
		if (typeof this.step.script !== "undefined" && this.step.script !== null) {
			eval(this.step.script);
		}
		if (typeof this.step.enemy !== "undefined" && this.step.enemy !== null) {
			this.startFight(this.step.enemy);
		} else {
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
			// Fully regenerate energy every step. TODO Decide if this should be only when new card is opened.
			this.state.energy.level = this.state.energy.max;
			this.updateState();
		}
	};

	startFight(enemy) {
		this.battle = new Battle(enemy);
		UI.setMode("fight");
		this.refreshFight(enemy.introText);
	};

	refreshFight(description) {
		if (this.battle === null) {
			console.error("No battle is happening!");
		}
		let elFightOptions = document.getElementById("fight-options");
		elFightOptions.innerHTML = "";

		if (GAME.state.health.level <= 0) {
			let elOption = document.createElement("div");
			elOption.className = "fight-option";
			elOption.textContent = "Поражение";
			elOption.onclick = () => {
				UI.setMode("peace");
				this.openStep(this.battle.enemy.failure);
			};
			document.getElementById("fight-options").appendChild(elOption);
		} else if (this.battle.enemy.health.level <= 0) {
			let elOption = document.createElement("div");
			elOption.className = "fight-option";
			elOption.textContent = "Победа";
			elOption.onclick = () => {
				UI.setMode("peace");
				this.openStep(this.battle.enemy.success);
			};
			document.getElementById("fight-options").appendChild(elOption);
		} else for (let item of GAME.inventory) {
			if (typeof item.actions === "undefined" || item.actions === null) continue;
			for (let action of item.actions) {
				let energyCost = (typeof action.energy !== "undefined" && action.energy !== null) ?	action.energy : 0;
				let energyEnough = energyCost <= this.state.energy.level;
				let cooldown = this.cooldowns.actions[action.id];
				let cooldownReady = typeof cooldown === "undefined" || cooldown === null || cooldown <= 0;

				let elOption = document.createElement("div");
				elOption.className = (energyEnough && cooldownReady) ? "fight-option" : "fight-option unavailable";
				if (energyEnough && cooldownReady) {
					// TODO Need to understand if there's a memory leak here.
					// elOption.onclick = this.onOption.bind(this, o.id);
					elOption.onclick = () => this.battle.act(item, action);
				}

				document.getElementById("fight-options").appendChild(elOption);

				let elOptionName = document.createElement("div");
				elOptionName.className = "fight-option-name";
				elOptionName.textContent = action.name;
				elOption.appendChild(elOptionName);

				if (typeof action.consume !== "undefined" && action.consume !== null && action.consume) {
					let elOptionCount = document.createElement("div");
					elOptionCount.className = "fight-option-cost";
					elOptionCount.textContent = item.count;
					elOption.appendChild(elOptionCount);
				}

				if (typeof action.energy !== "undefined" && action.energy !== null && action.energy !== 0) {
					let elOptionCost = document.createElement("div");
					elOptionCost.className = "fight-option-cost";
					elOptionCost.textContent = "⚡" + action.energy; // TODO Fuck Unicode.
					elOption.appendChild(elOptionCost);
				}

				// TODO Make a sort of actions not supposed to be attacks or defences, and on them, make the enemy automatically succeed.
				if (action.max > 0) {
					let elOptionRange = document.createElement("div");
					elOptionRange.className = "fight-option-cost";
					elOptionRange.textContent = (action.attack ? '⚔' : '🛡') + action.min + "-" + action.max; // TODO Fuck Unicode.
					elOption.appendChild(elOptionRange);
				}
			}
		}
		document.getElementById("fight-title").innerHTML = this.battle.enemy.name;
		document.getElementById("enemy-health").innerHTML = this.battle.enemy.health.level;
		document.getElementById("fight-text").innerHTML = description;
		GAME.updateState();
	};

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
	};

	updateState() {
		document.getElementById("state-energy").innerHTML = this.state.energy.level + "/" + this.state.energy.max;
		document.getElementById("state-fame").innerHTML = this.state.fame;
		document.getElementById("state-health").innerHTML = this.state.health.level + "/" + this.state.health.max;
		document.getElementById("state-karma").innerHTML = this.state.karma > 0 ? ("+" + this.state.karma) : this.state.karma;
		document.getElementById("state-money").innerHTML = this.state.money;
		document.getElementById("state-satiation").innerHTML = this.state.satiation.level + "/" + this.state.satiation.max;
	}
}
