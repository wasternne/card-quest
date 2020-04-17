class Character {
	constructor(save) {
		this.state = {
			health: {
				max: save.character.state.health.max,
				level: save.character.state.health.level
			},
			energy: {
				max: save.character.state.energy.max,
				level: save.character.state.energy.level
			},
			satiation: {
				max: save.character.state.satiation.max,
				level: save.character.state.satiation.level
			},
			money: save.character.state.money,
			karma: save.character.state.karma,
			fame: save.character.state.fame
		};
		this.inventory = new Inventory();
		for (let itemId in save.character.inventory) {
			if (!save.character.inventory.hasOwnProperty(itemId)) continue;
			this.inventory.add(itemId, save.character.inventory[itemId], false);
		}
		this.relations = {};
		for (let relationKey in save.character.relations) {
			if (!save.character.relations.hasOwnProperty(relationKey)) continue;
			this.relations[relationKey] = save.character.relations[relationKey];
		}
		this.values = {};
		for (let valueKey in save.character.values) {
			if (!save.character.values.hasOwnProperty(valueKey)) continue;
			this.values[valueKey] = save.character.values[valueKey];
		}
	}

	saveObject() {
		const save = {
			state: {
				health: {
					max: this.state.health.max,
					level: this.state.health.level
				},
				energy: {
					max: this.state.energy.max,
					level: this.state.energy.level
				},
				satiation: {
					max: this.state.satiation.max,
					level: this.state.satiation.level
				},
				money: this.state.money,
				karma: this.state.karma,
				fame: this.state.fame
			},
			inventory: this.inventory.saveObject(),
			relations: {},
			value: {}
		};
		for (let relationKey in this.relations) {
			if (!this.relations.hasOwnProperty(relationKey)) continue;
			save.character.relations[relationKey] = this.relations[relationKey];
		}
		this.values = {};
		for (let valueKey in this.values) {
			if (!this.values.hasOwnProperty(valueKey)) continue;
			save.character.values[valueKey] = this.values[valueKey];
		}
		return save;
	}
}