(() => {
  const MAP = {
    "Home": "Főoldal",
    "Calendar": "Naptár",
    "Migration Closed": "Migráció zárva",
    "Join Mighty Ducks 3173 Discord": "Csatlakozz a Mighty Ducks 3173 Discordhoz",
    "Kings": "Királyok",
    "KvK Victories": "KvK győzelmek",
    "Next Events (UTC)": "Következő események (UTC)",
    "WAR BEGINS": "KEZDŐDIK A HARC",
    "No upcoming events": "Nincs közelgő esemény",
    "No upcoming events.": "Nincs közelgő esemény.",
    "Built for Kingdom #3173 • [T:MD] The Mighty Ducks": "Készült a #3173 királyságnak • [T:MD] The Mighty Ducks",
    "TIDES OF WAR — KvK": "TIDES OF WAR — KvK",
    "Kingdom #3173 • 4 Camps • 2026/12/25 - 2027/02/13": "#3173 királyság • 4 tábor • 2026/12/25 - 2027/02/13",
    "Pre-KvK Champions • #1 Place": "Pre-KvK bajnokok • 1. hely",
    "Congratulations, Fire Camp!": "Gratulálunk, Fire Tábor!",
    "Huge congrats to our camp for taking 1st place in Pre-KvK and earning a massive kingdom-wide combat advantage for Tides of War!": "Hatalmas gratuláció a táborunknak az 1. helyhez a Pre-KvK-ban és a megszerzett harci előnyhöz!",
    "+3% Damage Bonus Unlocked": "+3% sebzésbónusz feloldva",
    "KvK Map": "KvK térkép",
    "4 Camps Overview": "4 tábor áttekintése",
    "KvK News": "KvK hírek",
    "Pre-KvK Results": "Pre-KvK eredmények",
    "Tide Information": "Tide információk",
    "Personal Directives": "Egyéni directive-ek",
    "Personal Directives available starting 2027/01/02 (Tide of Unity PvP):": "2027/01/02-től (Tide of Unity PvP) választható egyéni directive-ek:",
    "Offense": "Támadás",
    "Defense": "Védekezés",
    "Hospital": "Kórház",
    "Deaths": "Halottak",
    "While in combat, your field troops outside of your coalition's territory gain 8% Attack.": "Harc közben a koalíciód területén kívül harcoló nyílt terepi csapataid +8% támadást (Attack) kapnak.",
    "Best for aggressive open-field players pushing past Pass 4 into enemy or neutral territory.": "Kinek ajánlott: agresszív nyílt terepi (open-field) játékosoknak, akik a Pass 4 után semleges vagy ellenséges területen nyomulnak előre.",
    "While in combat, your field troops within your coalition's territory take 10% less counterattack damage.": "Harc közben a koalíciód területén belül harcoló nyílt terepi csapataid 10%-kal kevesebb ellentámadás-sebzést (counterattack damage) kapnak.",
    "Best for open-field fighters holding our coalition flags, passes, and defensive lines.": "Kinek ajánlott: nyílt terepi harcosoknak, akik a koalíciós zászlókat, hágókat és védvonalakat tartják.",
    "5% of your field troops' severely wounded units will instead only be slightly wounded. Does not affect the number of dead units.": "A nyílt terepi csapataid súlyosan sérült egységeinek 5%-a csak könnyebben sérül meg. A halott egységek számára nincs hatással.",
    "Best for active open-field players (especially F2P / low spenders) who want lower hospital bills and healing speedup costs.": "Kinek ajánlott: sokat harcoló open-field játékosoknak (főleg F2P / keveset költőknek), akik spórolni akarnak a nyersanyagon és a gyógyító gyorsítókon.",
    "Increases the resurrection rate of all your units sent to the Hall of Heroes during the current Tide by 5%.": "5%-kal növeli a jelenlegi Tide alatt a Hall of Heroes-ba kerülő összes egységed feltámasztási arányát.",
    "Best for rally and garrison fillers taking heavy dead troops in Pass 4, flag, and structure fights.": "Kinek ajánlott: rally- és helyőrségtöltőknek (fillereknek), akik sok halottat vállalnak a Pass 4, zászló- és épületharcokban.",
    "Under update": "Frissítés alatt",
    "Under update — check back soon.": "Frissítés alatt — nézz vissza hamarosan.",
    "← Back to KvK": "← Vissza a KvK-hoz",
    "Fire Camp (Our Camp)": "Fire tábor (Mi táborunk)",
    "Water Camp": "Water tábor",
    "Wind Camp": "Wind tábor",
    "Earth Camp": "Earth tábor",
    "6 Kingdoms": "6 királyság",
    "5 Kingdoms": "5 királyság",
    "KvK DKP CALCULATOR": "KvK DKP KALKULÁTOR",
    "Kingdom #3173 • Search by Name or Governor ID": "#3173 királyság • Keresés név vagy ID alapján",
    "Find Player (Name or ID)": "Játékos keresése (név vagy ID)",
    "Loading players.csv...": "players.csv betöltése...",
    "Upload players.csv to enable search.": "Töltsd fel a players.csv fájlt a kereséshez.",
    "Could not load players.csv.": "Nem sikerült betölteni a players.csv fájlt.",
    "Starting Power": "Kezdő erő (Power)",
    "T4 Kills (×4)": "T4 ölés (×4)",
    "T5 Kills (×10)": "T5 ölés (×10)",
    "Dead Troops (×15)": "Halott csapat (×15)",
    "Required DKP (Power × 0.8)": "Elvárt DKP (Power × 0.8)",
    "Current DKP": "Jelenlegi DKP",
    "Remaining Needed": "Még szükséges",
    "Surplus DKP": "Többlet DKP",
    "Copy for Discord": "Másolás Discordra",
    "Copied!": "Kimásolva!",
    "Reset": "Törlés",
    "MIGHTIEST GOVERNOR (MGE)": "MIGHTIEST GOVERNOR (MGE)",
    "Free MGE during KvK": "Szabad MGE a KvK alatt",
    "All MGE events during Tides of War (2026/12/25 – 2027/02/13) are free for all Kingdom #3173 players.": "A Tides of War (2026/12/25 – 2027/02/13) alatti összes MGE szabad a #3173 királyság minden játékosának.",
    "MGE Schedule": "MGE beosztás",
    "Golden Battlefield • Victory": "Golden Battlefield • Győzelem",
    "THE DUCKS RULED THE ARENA!": "A KACSÁK URALTÁK AZ ARÉNÁT!",
    "Huge congratulations to Team I for an unstoppable performance on the Golden Battlefield. Sharp calls, fearless rallies, and true teamwork brought another proud win home to Kingdom #3173!": "Hatalmas gratuláció az I. csapatnak a megállíthatatlan játékhoz! Pontos hívások, bátor rallyk és igazi csapatmunka hozta el az újabb győzelmet a #3173 királyságnak!",
    "Team I • Winners": "Team I • Győztesek",
    "Team I • Opponent": "Team I • Ellenfél",
    "13/30 Combatants": "13/30 harcos",
    "9/30 Combatants": "9/30 harcos",
    "ARK OF OSIRIS (AoO)": "ARK OF OSIRIS (AoO)",
    "Match Start: 01.10 Sunday • 14 UTC": "Meccs kezdete: 01.10 vasárnap • 14 UTC",
    "Sign up by entering your in-game player name in the official application form.": "Jelentkezz a játékbeli neved megadásával a hivatalos űrlapon.",
    "Apply for AoO": "Jelentkezés AoO-ra",
    "Signed-up Players": "Jelentkezett játékosok",
    "Loading sign-ups...": "Jelentkezések betöltése...",
    "No sign-ups yet for this match.": "Még nincs jelentkező erre a meccsre.",
    "Could not load sign-ups right now.": "Most nem sikerült betölteni a jelentkezéseket.",
    "TIDES OF WAR CALENDAR": "TIDES OF WAR NAPTÁR",
    "Kingdom #3173 • Upcoming Events (UTC)": "#3173 királyság • Közelgő események (UTC)",
    "Add to Google Calendar (.ics)": "Hozzáadás Google Naptárhoz (.ics)",
    "For all events at once: Google Calendar → Settings → Import & export": "Az összes eseményhez egyszerre: Google Naptár → Beállítások → Importálás és exportálás",
    "All": "Összes",
    "Other Events": "Egyéb események"
  };
  const orig = new WeakMap();
  const tr = s => {
    const k = s.trim();
    if (!k) return s;
    let out = MAP[k];
    if (!out) {
      if (k.endsWith(" players loaded.")) out = k.replace(" players loaded.", " játékos betöltve.");
      else if (k.includes("• TODAY")) out = k.replace("• TODAY", "• MA");
    }
    return out ? s.replace(k, out) : s;
  };
  function apply(lang) {
    document.documentElement.lang = lang;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      const p = n.parentElement;
      if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!orig.has(n)) orig.set(n, n.nodeValue);
      n.nodeValue = lang === "hu" ? tr(orig.get(n)) : orig.get(n);
    }
    document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  }
  window.setSiteLang = lang => {
    localStorage.setItem("kd3173_lang", lang);
    apply(lang);
  };
  const cur = () => localStorage.getItem("kd3173_lang") || "en";
  const l = cur();
  if (l === "hu") apply("hu");
  else document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === "en"));
  new MutationObserver(() => { if (cur() === "hu") apply("hu"); }).observe(document.body, { childList: true, subtree: true });
})();
