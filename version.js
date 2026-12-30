// The only place that changes with a new version of the game. The values belong between the quotation marks.
const SPIEL = {
	// The same as ReleaseVersion in Config\DefaultGame.ini of the game; the main menu and README.txt show it as well.
	version: "1.1",
	// Address of the ZIP file. While it is empty, the page says "Coming soon". Without JavaScript the address in index.html counts.
	download: "https://github.com/1Royalee/clash-of-empires/releases/latest/download/ClashOfEmpires.zip",
	// Size of ClashOfEmpires.zip, for example "450 MB". The page leaves out what is empty.
	groesse: "413 MB",
	// Disk space of the extracted folder, for example "1 GB".
	platz: "520 MB",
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

// Downloads of all versions together, counted by GitHub. It answers only 60 times an hour per address, so the browser keeps the number for a while.
// Without an answer the line stays hidden.
const zeigeDownloads = async () => {
	const FACH = "clash-downloads";
	const lies = () => { try { return JSON.parse(localStorage.getItem(FACH)); } catch { return null; } };
	const alt = lies();
	let anzahl = alt?.anzahl;
	if (!alt || !(Date.now() - alt.zeit < 10 * 60 * 1000)) {
		try {
			const antwort = await fetch("https://api.github.com/repos/1Royalee/clash-of-empires/releases?per_page=100", { signal: AbortSignal.timeout(8000) });
			if (antwort.ok) {
				const dateien = (await antwort.json()).flatMap((ausgabe) => ausgabe.assets);
				anzahl = dateien.filter((datei) => datei.name.endsWith(".zip")).reduce((summe, datei) => summe + datei.download_count, 0);
				localStorage.setItem(FACH, JSON.stringify({ anzahl, zeit: Date.now() }));
			}
		} catch { /* offline, blocked or no storage: an older number is better than none */ }
	}
	if (Number.isFinite(anzahl) && anzahl > 0) {
		setze("anzahl", anzahl.toLocaleString("en-US"));
		setze("wort", anzahl === 1 ? "download" : "downloads");
		document.querySelectorAll("[data-zaehler]").forEach((zeile) => { zeile.hidden = false; });
	}
};
zeigeDownloads();

document.querySelectorAll("[data-netz]").forEach((satz) => { satz.hidden = (satz.dataset.netz === "internet") !== SPIEL.internet; });
