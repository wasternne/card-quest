class Option {
	constructor(data) {
		this.id = data.id;
		this.text = data.text;
		this.death = (typeof data.death === "undefined" || data.death === null) ? false : data.death;
		this.script = (typeof data.script === "undefined" || data.script === null) ? null : data.script;
		this.requirement = (typeof data.requirement === "undefined" || data.requirement === null) ? null : data.requirement;

		this.success = (typeof data.success === "undefined" || data.success === null) ? null : data.success;
		this.chapterFinish = (typeof data.chapterFinish === "undefined" || data.chapterFinish === null) ? false : data.chapterFinish;
		if ((this.death === null) !== (this.chapterFinish === null))
			throw "Step fields 'death' and 'chapterFinish' must be present or not present simultaneously.";
		// TODO Probably there are more uncompartible fields.

		this.check = (typeof data.check === "undefined" || data.check === null) ? null : data.check;
		this.failure = (typeof data.failure === "undefined" || data.failure === null) ? null : data.failure;
		if ((this.check === null) !== (this.failure === null))
			throw "Step fields 'check' and 'failure' must be present or not present simultaneously.";
	}

	checkRequirements() {
		return this.requirement === null || eval(this.requirement);
	}

	rollCheck() {
		return this.check === null || eval(this.check);
	}
}