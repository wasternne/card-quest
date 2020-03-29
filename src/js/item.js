class Item {
	constructor(data) {
		this.id = data.id;
		this.name = data.name;
		this.description = data.description;
		this.actions = [];
		if (typeof data.actions !== "undefined" && data.actions !== null) {
			this.actions = data.actions.map(actionData => new Action(actionData));
		}
	}
}