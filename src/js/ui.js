class UI {
	static setMode(mode) {
		let elScreens = document.getElementsByClassName("screen");
		for (let screen of elScreens) {
			screen.style['display'] = ("screen-" + mode === screen.getAttribute("id")) ? null : "none";
		}
	}
}
