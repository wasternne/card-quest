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

		if (action.consume && showCount) {
			let elOptionCount = document.createElement("div");
			elOptionCount.className = "fight-option-cost";
			elOptionCount.textContent = GAME.player.inventory.count(item.id);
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

	static updateState() {
		document.getElementById("state-energy").innerHTML = GAME.player.state.energy.level + "/" + GAME.player.state.energy.max;
		document.getElementById("state-fame").innerHTML = GAME.player.state.fame;
		document.getElementById("state-health").innerHTML = GAME.player.state.health.level + "/" + GAME.player.state.health.max;
		document.getElementById("state-karma").innerHTML = GAME.player.state.karma > 0 ? ("+" + GAME.player.state.karma) : GAME.player.state.karma;
		document.getElementById("state-money").innerHTML = GAME.player.state.money;
		document.getElementById("state-satiation").innerHTML = GAME.player.state.satiation.level + "/" + GAME.player.state.satiation.max;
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
		for (let itemId in GAME.player.inventory.items) {
			if (!GAME.player.inventory.items.hasOwnProperty(itemId)) continue;
			elInventory.appendChild(UI.generateItemTile(itemId));
		}
	}

	static generateItemTile(itemId) {
		const count = GAME.player.inventory.items[itemId];
		const item = LIBRARY.items[itemId];
		// TODO Add cooldown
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
//	<div class="item-full"><div class="item-top"><div class="item-portrait"></div><div class="item-description"><div class="item-title">Hell Rain</div>A heavy rain of fire</div></div><div class="item-option"><div class="item-option-name">Финт (меч)</div><div class="item-option-cost">⚔1-3</div></div><div class="item-option"><div class="item-option-name">Финт (меч)</div><div class="item-option-cost">⚔1-3</div></div></div>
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
