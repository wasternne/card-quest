class UI {
	static setMode(mode) {
		let elScreens = document.getElementsByClassName("screen");
		for (let screen of elScreens) {
			screen.style['display'] = ("screen-" + mode === screen.getAttribute("id")) ? null : "none";
		}
	}

	static clearFightOptions() {
		document.getElementById("fight-options").innerHTML = "";
	}

	static addFightOption(energyEnough, cooldownReady, item, action, battle) {

		let elOption = document.createElement("div");

		elOption.className = (energyEnough && cooldownReady) ? "fight-option" : "fight-option unavailable";
		if (energyEnough && cooldownReady) {
			// TODO Need to understand if there's a memory leak here.
			// elOption.onclick = this.onOption.bind(this, o.id);
			elOption.onclick = () => battle.act(item, action);
		}

		let elOptionName = document.createElement("div");
		elOptionName.className = "fight-option-name";
		elOptionName.textContent = action.name;
		elOption.appendChild(elOptionName);

		if (typeof action.consume !== "undefined" && action.consume !== null && action.consume) {
			let elOptionCount = document.createElement("div");
			elOptionCount.className = "fight-option-cost";
			elOptionCount.textContent = GAME.inventory.count(item.id);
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

		document.getElementById("fight-options").appendChild(elOption);
	}

	static addFightLoseOption(nextStep) {
		let elOption = document.createElement("div");
		elOption.className = "fight-option-end";
		elOption.textContent = "Поражение";
		elOption.onclick = () => {
			UI.setMode("peace");
			this.openStep(nextStep);
		};
		document.getElementById("fight-options").appendChild(elOption);
	}

	static addFightWinOption(nextStep) {
		let elOption = document.createElement("div");
		elOption.className = "fight-option-end";
		elOption.textContent = "Победа";
		elOption.onclick = () => {
			UI.setMode("peace");
			GAME.openStep(nextStep);
		};
		document.getElementById("fight-options").appendChild(elOption);
	}

	static updateState() {
		document.getElementById("state-energy").innerHTML = GAME.state.energy.level + "/" + GAME.state.energy.max;
		document.getElementById("state-fame").innerHTML = GAME.state.fame;
		document.getElementById("state-health").innerHTML = GAME.state.health.level + "/" + GAME.state.health.max;
		document.getElementById("state-karma").innerHTML = GAME.state.karma > 0 ? ("+" + GAME.state.karma) : GAME.state.karma;
		document.getElementById("state-money").innerHTML = GAME.state.money;
		document.getElementById("state-satiation").innerHTML = GAME.state.satiation.level + "/" + GAME.state.satiation.max;
	}

	static updateFight(enemyName, enemyHealth, log) {
		document.getElementById("fight-title").innerHTML = enemyName;
		document.getElementById("enemy-health").innerHTML = enemyHealth;
		document.getElementById("fight-text").innerHTML = log;
	}

	static updateCard(title, text) {
		document.getElementById("card-title").innerHTML = title;
		document.getElementById("card-text").innerHTML = text;
	}

	static clearCardOptions() {
		document.getElementById("card-options").innerHTML = "";
	}

	static addCardOption(option) {
		let elOption = document.createElement("div");
		elOption.className = "card-option";
		elOption.textContent = option.text;
		// TODO Need to understand if there's a memory leak here.
		// elOption.onclick = this.onOption.bind(this, o.id);
		elOption.onclick = () => GAME.onOption(option);
		document.getElementById("card-options").appendChild(elOption);
	}
}
