// The only place that changes with a new version of the game. The values belong between the quotation marks.
const SPIEL = {
	// It stands at the top of README.txt in the game folder, for example "2026.12.24.2130".
	version: "2026.12.25.0613",
	// Address of the ZIP file. While it is empty, the page says "Coming soon". Without JavaScript the address in index.html counts.
	download: "https://github.com/1Royalee/clash-of-empires/releases/latest/download/ClashOfEmpires.zip",
	// Size of ClashOfEmpires.zip, for example "450 MB". The page leaves out what is empty.
	groesse: "340 MB",
	// Disk space of the extracted folder, for example "1 GB".
	platz: "450 MB",
	// false: the page says that players find each other only in the same network.
	// true: it says that they play over the internet. Only once the keys from Epic are in the game and the ZIP file is built with them.
	internet: true
};

const setze = (name, text) => {
	if (text) {
		document.querySelectorAll(`[data-${name}]`).forEach((stelle) => { stelle.textContent = text; });
	}
};
// Keeps number and unit in one line.
const zusammen = (text) => text.replaceAll(" ", "\u00a0");

setze("version", SPIEL.version && `Version ${SPIEL.version}`);
setze("groesse", SPIEL.groesse && ` (${zusammen(SPIEL.groesse)})`);
setze("platz", zusammen(SPIEL.platz));
document.querySelectorAll("[data-platz]").forEach((stelle) => { stelle.closest("tr").hidden = !SPIEL.platz; });

document.querySelectorAll("[data-download]").forEach((knopf) => { knopf.href = SPIEL.download || "#start"; });
if (!SPIEL.download) {
	setze("download", "Coming soon");
}

document.querySelectorAll("[data-netz]").forEach((satz) => { satz.hidden = (satz.dataset.netz === "internet") !== SPIEL.internet; });
