class UI {
	static setMode(mode) {
		let elScreens = document.getElementsByClassName("screen");
		switch (mode) {
			case "menu":
				UI.updateMenu();
				document.getElementById("character-bar").style['display'] = "none";
				break;
			case "inventory":
				UI.updateInventory();
				document.getElementById("character-bar").style['display'] = "flex";
				break;
			default:
				document.getElementById("character-bar").style['display'] = "flex";
				break;
			// TODO Should update any mode.
		}
		for (let screen of elScreens) {
			screen.style['display'] = ("screen-" + mode === screen.getAttribute("id")) ? null : "none";
		}
	}

	static clearFightOptions() {
		document.getElementById("fight-options").innerHTML = "";
	}

	static addFightOption(available, item, action, battle) {

		let elOption = UI.generateActionOption(available, item, action, "fight-option", true);
		if (available) {
			// TODO Need to understand if there's a memory leak here.
			// elOption.onclick = this.onOption.bind(this, o.id);
			elOption.onclick = () => battle.act(item, action);
		}
		document.getElementById("fight-options").appendChild(elOption);
	}

	static generateActionOption(available, item, action, baseClass, showCount = false) {

		let elOption = document.createElement("div");

		elOption.className = baseClass + (available ? "" : " unavailable");

		let elOptionName = document.createElement("div");
		elOptionName.className = "fight-option-name";
		elOptionName.textContent = action.name;
		elOption.appendChild(elOptionName);

		if (item !== null && action.consume && showCount) {
			let elOptionCount = document.createElement("div");
			elOptionCount.className = "fight-option-cost";
			elOptionCount.textContent = GAME.character.inventory.count(item.id);
			elOption.appendChild(elOptionCount);
		}

		if (action.energy > 0) {
			let elOptionCost = document.createElement("div");
			elOptionCost.className = "fight-option-cost";
			elOptionCost.textContent = "⚡" + action.energy; // TODO Fuck Unicode.
			elOption.appendChild(elOptionCost);
		}

		let remainingCooldown = GAME.remainingActionCooldown(action.id);
		let fullCooldown = action.cooldown;
		if (fullCooldown > 0) {
			let elOptionCost = document.createElement("div");
			elOptionCost.className = "fight-option-cost";
			elOptionCost.textContent = "⏳" + (fullCooldown - remainingCooldown) + "/" + fullCooldown; // TODO Fuck Unicode.
			elOption.appendChild(elOptionCost);
		}

		// TODO Make a sort of actions not supposed to be attacks or defences, and on them, make the enemy automatically succeed.
		if (action.max > 0) {
			let elOptionRange = document.createElement("div");
			elOptionRange.className = "fight-option-cost";
			elOptionRange.textContent = (action.attack ? '⚔' : '🛡') + action.min + "-" + action.max; // TODO Fuck Unicode.
			elOption.appendChild(elOptionRange);
		}

		return elOption;
	}

	static addFightLoseOption(nextStep) {
		let elOption = document.createElement("div");
		elOption.className = "fight-option-end";
		elOption.textContent = "Поражение";
		elOption.onclick = () => {
			UI.setMode("peace");
			GAME.openStep(nextStep);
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

	static updateStat(htmlId, statValue) {
		let s = document.getElementById(htmlId).innerHTML;
		let n = NaN;
		if (s !== "") {
			n = Number.parseInt(s);
		}
		document.getElementById(htmlId).innerHTML = statValue;
		if (n < statValue || n > statValue) {
			var el = document.getElementById(htmlId);
			el.className = "";
			void el.offsetHeight;
			el.className = n < statValue ? "green-flare" : "red-flare";
		}
	}

	static blinkInventory() {
		var el = document.getElementById("inventory-button");
		el.classList.toggle("inventory-flare", false);
		void el.offsetHeight;
		el.classList.toggle("inventory-flare", true);
	}

	static updateState() {
		let state = GAME.character.state;
		UI.updateStat("state-energy-level", state.energy.level);
		UI.updateStat("state-energy-max", state.energy.max);
		UI.updateStat("state-fame", state.fame);
		UI.updateStat("state-health-level", state.health.level);
		UI.updateStat("state-health-max", state.health.max);
		UI.updateStat("state-karma", state.karma);
		document.getElementById("state-karma-sign").innerHTML = state.karma > 0 ? "+" : "";
		UI.updateStat("state-money", state.money);
		UI.updateStat("state-satiation-level", state.satiation.level);
		UI.updateStat("state-satiation-max", state.satiation.max);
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

	static updateInventory() {
		const elInventory = document.getElementById("inventory-body");
		elInventory.innerHTML = "";
		for (let itemId in GAME.character.inventory.items) {
			if (!GAME.character.inventory.items.hasOwnProperty(itemId)) continue;
			elInventory.appendChild(UI.generateItemTile(itemId));
		}
	}

	static generateItemTile(itemId) {
		const count = GAME.character.inventory.items[itemId];
		const item = LIBRARY.items[itemId];

		const elItemFull = document.createElement("div");
		elItemFull.className = "item-full";

		const elItemTop = document.createElement("div");
		elItemTop.className = "item-top";
		elItemFull.appendChild(elItemTop);

		const elItemPortrait = document.createElement("div");
		elItemPortrait.className = "item-portrait";
		elItemTop.appendChild(elItemPortrait);

		const elItemDescription = document.createElement("div");
		elItemDescription.className = "item-description";
		elItemTop.appendChild(elItemDescription);

		const elItemTitle = document.createElement("div");
		elItemTitle.className = "item-title";
		elItemDescription.appendChild(elItemTitle);

		const elItemName = document.createElement("div");
		elItemName.className = "item-name";
		elItemName.innerHTML = item.name;
		elItemTitle.appendChild(elItemName);

		if (count > 1) {
			const elItemCount = document.createElement("div");
			elItemCount.className = "item-count";
			elItemCount.innerHTML = count + " шт.";
			elItemTitle.appendChild(elItemCount);
		}

		const elItemDescriptionText = document.createElement("div");
		elItemDescriptionText.className = "item-description-text";
		elItemDescriptionText.innerHTML = item.description;
		elItemDescription.appendChild(elItemDescriptionText);

		for (let action of item.actions) {
			let cooldownReady = GAME.remainingActionCooldown(action.id) <= 0;
			let elOption = UI.generateActionOption(cooldownReady, item, action, "item-option", false);
			elItemFull.appendChild(elOption);
		}

		return elItemFull;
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

	static updateMenu() {
		let elMenuContainer = document.getElementById("menu-container");
		elMenuContainer.innerHTML = "";

		if (SAVES.current === null && SAVES.checkpoint === null && GAME === null) {
			let elMenuItemNew = document.createElement("div");
			elMenuItemNew.className = "menu-item";
			elMenuItemNew.innerHTML = "NEW GAME";
			elMenuItemNew.onclick = () => {
				GAME = new Game(LIBRARY.initialSave);
				GAME.continue();
			};
			elMenuContainer.appendChild(elMenuItemNew);
		} else {
			let elMenuItemContinue = document.createElement("div");
			elMenuItemContinue.className = "menu-item";
			elMenuItemContinue.innerHTML = "CONTINUE";
			elMenuItemContinue.onclick = () => {
				if (GAME !== null) {
					UI.setMode("peace");
					return;
				}
				if (SAVES.current !== null) {
					GAME = new Game(SAVES.current);
					GAME.continue();
					return;
				}
				if (SAVES.checkpoint !== null) {
					GAME = new Game(SAVES.checkpoint);
					GAME.continue();
					return;
				}
			};
			elMenuContainer.appendChild(elMenuItemContinue);
			let elMenuItemRestart = document.createElement("div");
			elMenuItemRestart.className = "menu-item";
			elMenuItemRestart.innerHTML = "<div>START FROM SCRATCH</div><div>(all progress will be lost)</div>";
			elMenuItemRestart.onclick = () => {
				SAVES.current = null;
				SAVES.checkpoint = null;
				window.localStorage.removeItem("SAVES");
				GAME = new Game(LIBRARY.initialSave);
				GAME.continue();
			};
			elMenuContainer.appendChild(elMenuItemRestart);
		}
		if (SAVES.checkpoint !== null) {
			let elMenuItemNew = document.createElement("div");
			elMenuItemNew.className = "menu-item";
			elMenuItemNew.innerHTML = "RESTART THE CHAPTER " + SAVES.checkpoint.chapter;
			elMenuItemNew.onclick = () => {
				GAME = new Game(SAVES.checkpoint);
				GAME.continue();
			};
			elMenuContainer.appendChild(elMenuItemNew);
		}
	}

	static updatePeace() {
		UI.updateCard(GAME.card.title, GAME.step.text);
		UI.clearCardOptions();
		for (let o in GAME.step.options) {
			if (!GAME.step.options.hasOwnProperty(o)) continue;
			let option = GAME.step.options[o];
			if (!option.checkRequirements(this)) {
				continue;
			}
			UI.addCardOption(option);
		}
		UI.updateState();
	}
}
