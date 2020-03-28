class Item {
	constructor(data) {
		// TODO Gradually reduce usage of .data fields, and migrate all data to normal fields.
		this.id = data.id;
		this.name = data.name;
		this.description = data.description;
		this.actions = [];
		if (typeof data.actions !== "undefined" && data.actions !== null) {
			this.actions = data.actions.map(actionData => new Action(actionData));
		}
	}
}