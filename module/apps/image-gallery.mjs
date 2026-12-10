/**
 * Local portrait galleries for T.E.A.R.S. actors.
 * All images are shipped with the system; no external image service is used.
 */
const ROOT = "systems/tears/assets/gallery";

const GALLERIES = {
  schlurfer: [
    { label: "Schlurfer – zerfallen", path: `${ROOT}/monsters/schlurfer/schlurfer_01.webp` },
    { label: "Schlurfer – verwest", path: `${ROOT}/monsters/schlurfer/schlurfer_02.webp` },
    { label: "Schlurfer – hager", path: `${ROOT}/monsters/schlurfer/schlurfer_03.webp` },
    { label: "Schlurfer – zerlumpt", path: `${ROOT}/monsters/schlurfer/schlurfer_04.webp` },
    { label: "Schlurfer – im zerrissenen Anzug", path: `${ROOT}/monsters/schlurfer/schlurfer_05.webp` },
    { label: "Schlurfer – verwundeter Infizierter", path: `${ROOT}/monsters/schlurfer/schlurfer_06.webp` },
    { label: "Schlurfer – mit Kapuze", path: `${ROOT}/monsters/schlurfer/schlurfer_07.webp` },
    { label: "Schlurfer – zerschlissene Kleidung", path: `${ROOT}/monsters/schlurfer/schlurfer_08.webp` },
    { label: "Schlurfer – ausgezehrt", path: `${ROOT}/monsters/schlurfer/schlurfer_09.webp` },
    { label: "Schlurfer – schwer verwundet", path: `${ROOT}/monsters/schlurfer/schlurfer_10.webp` }
  ],
  laeufer: [
    { label: "Läufer – geduckt", path: `${ROOT}/monsters/laeufer/laeufer_01.webp` },
    { label: "Läufer – verwundet", path: `${ROOT}/monsters/laeufer/laeufer_02.webp` },
    { label: "Läufer – zäh", path: `${ROOT}/monsters/laeufer/laeufer_03.webp` }
  ],
  fettbrocken: [
    { label: "Fettbrocken – massig", path: `${ROOT}/monsters/fettbrocken/fettbrocken_01.webp` },
    { label: "Fettbrocken – verwachsen", path: `${ROOT}/monsters/monstrositaet/monstrositaet_01.webp` },
    { label: "Fettbrocken – brutale Variante", path: `${ROOT}/monsters/boss/boss_01.webp` }
  ],
  spucker: [
    { label: "Spucker – Trauernder", path: `${ROOT}/monsters/spucker/spucker_01.webp` },
    { label: "Spucker – Säurespeier", path: `${ROOT}/monsters/spucker/spucker_02.webp` },
    { label: "Spucker – ätzende Variante", path: `${ROOT}/monsters/spucker/spucker_03.webp` }
  ],
  monstrositaet: [
    { label: "Monstrosität – verwachsen", path: `${ROOT}/monsters/monstrositaet/monstrositaet_01.webp` },
    { label: "Monstrosität – deformiert", path: `${ROOT}/monsters/monstrositaet/monstrositaet_02.webp` }
  ],
  boss: [
    { label: "Boss-Monstrum – massig", path: `${ROOT}/monsters/boss/boss_01.webp` },
    { label: "Boss-Monstrum – verwachsen", path: `${ROOT}/monsters/monstrositaet/monstrositaet_02.webp` },
    { label: "Boss-Monstrum – brute Variante", path: `${ROOT}/monsters/fettbrocken/fettbrocken_01.webp` }
  ],
  tiere: [
    { label: "Toter Hund – verwest", path: `${ROOT}/monsters/tiere/toter_hund_01.webp` },
    { label: "Toter Hund – zweite Variante", path: `${ROOT}/monsters/tiere/toter_hund_02.webp` },
    { label: "Infizierter Hund", path: `${ROOT}/monsters/tiere/hund_infiziert_02.webp` },
    { label: "Infizierte Katze", path: `${ROOT}/monsters/tiere/katze_infiziert.webp` },
    { label: "Infizierte Krähe", path: `${ROOT}/monsters/tiere/kraehe_infiziert_02.webp` },
    { label: "Infizierter Hirsch", path: `${ROOT}/monsters/tiere/hirsch_infiziert_02.webp` }
  ],
  survivors: [
    { label: "Überlebender – Späher", path: `${ROOT}/survivors/survivor_scout.webp` },
    { label: "Überlebende – Läuferin", path: `${ROOT}/survivors/survivor_runner.webp` },
    { label: "Überlebender – Techniker", path: `${ROOT}/survivors/survivor_techniker.webp` },
    { label: "Überlebender – Haudrauf", path: `${ROOT}/survivors/survivor_haudrauf.webp` },
    { label: "Überlebende – Punk", path: `${ROOT}/survivors/survivor_punk.webp` },
    { label: "Überlebender – Jäger", path: `${ROOT}/survivors/survivor_jaeger.webp` },
    { label: "Überlebende – Sanitäterin", path: `${ROOT}/survivors/survivor_sanitaeter.webp` },
    { label: "Überlebender – mit Bart", path: `${ROOT}/survivors/survivor_bearded.webp` },
    { label: "Überlebende – mit Schutzbrille", path: `${ROOT}/survivors/survivor_goggles.webp` },
    { label: "Überlebender – Plünderer", path: `${ROOT}/survivors/survivor_scavenger.webp` },
    { label: "Überlebende – mit Nagelkeule", path: `${ROOT}/survivors/survivor_bat.webp` },
    { label: "Überlebender – mit Brecheisen", path: `${ROOT}/survivors/survivor_crowbar.webp` },
    { label: "Überlebender – mit Schrotflinte", path: `${ROOT}/survivors/survivor_shotgun.webp` }
  ]
};


export function getTearsGalleryEntries(category = "survivors") {
  if (category === "slowfer") category = "schlurfer";
  if (category === "fat-clot") category = "fettbrocken";
  return GALLERIES[category] ?? GALLERIES.schlurfer;
}

export function getTearsGalleryCategory(actor) {
  if (!actor || actor.type === "character") return "survivors";
  const stored = actor.getFlag?.("tears", "galleryCategory");
  if (stored && GALLERIES[stored]) return stored;
  const isMonster = actor.getFlag?.("tears", "monsterTemplate") === true
    || actor.getFlag?.("tears", "generatedMonster") === true
    || String(actor.system?.details?.profession ?? "").toLocaleLowerCase("de") === "gegner";
  if (!isMonster) return "survivors";
  const name = String(actor.system?.npc?.archetype ?? actor.name ?? "").toLocaleLowerCase("de");
  const level = Number(actor.system?.npc?.level ?? 1);
  if (/hund|katze|tier|krähe|hirsch/.test(name)) return "tiere";
  if (/spuck|kotz/.test(name)) return "spucker";
  if (/fettbrocken|fat clot|klops|wucht/.test(name)) return "fettbrocken";
  if (/läufer|runner/.test(name) || level === 2) return "laeufer";
  if (/boss/.test(name) || level >= 5) return "boss";
  if (/monstr|mutant|abomination/.test(name) || level === 4) return "monstrositaet";
  return "schlurfer";
}

/** Open a selectable thumbnail gallery and return the selected local image path. */
export function openTearsImageGallery({ category = "survivors", current = "", onSelect } = {}) {
  const entries = getTearsGalleryEntries(category);
  if (!entries.length) return ui.notifications?.warn("Für diese Kategorie sind noch keine Bilder hinterlegt.");
  const cards = entries.map((entry, index) => `
    <label class="tears-gallery-card ${entry.path === current ? "selected" : ""}">
      <input type="radio" name="tears-gallery-image" value="${entry.path}" ${entry.path === current || (!current && index === 0) ? "checked" : ""}>
      <img src="${entry.path}" alt="${entry.label}" loading="lazy">
      <span>${entry.label}</span>
    </label>`).join("");
  const content = `
    <form class="tears-image-gallery-form">
      <p class="hint">Wähle ein Bild aus der lokal integrierten Galerie. Das ausgewählte Bild wird als Porträt übernommen.</p>
      <div class="tears-image-gallery-grid">${cards}</div>
    </form>`;
  new Dialog({
    title: `T.E.A.R.S. – Bildgalerie (${category === "survivors" ? "Überlebende" : "Trauernde"})`,
    content,
    buttons: {
      choose: {
        label: "Bild übernehmen",
        icon: '<i class="fas fa-check"></i>',
        callback: html => {
          const element = html?.[0] ?? html;
          const selected = element?.querySelector?.('input[name="tears-gallery-image"]:checked')?.value
            ?? html?.find?.('input[name="tears-gallery-image"]:checked')?.val?.();
          if (selected) onSelect?.(selected);
        }
      },
      cancel: { label: "Abbrechen" }
    },
    default: "choose"
  }, { width: 760, height: 720, resizable: true }).render(true);
}
