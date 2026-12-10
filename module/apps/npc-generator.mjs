import { getTearsGalleryEntries } from "./image-gallery.mjs";

const ARCHETYPES = [
  { name: "Schlurfer", level: 1, gallery: "schlurfer", special: "Zäher Griff", description: "Langsamer Trauernder. Bei erfolgreichem Folgeangriff kann er das Ziel nach den T.E.A.R.S.-Regeln ins Handgemenge ziehen." },
  { name: "Toter Hund", level: 1, gallery: "tiere", special: "Anspringen", description: "Infiziertes Tier. Kann ein Ziel anspringen und nach Entscheidung der Spielleitung zu Fall bringen." },
  { name: "Tote Katze", level: 1, gallery: "tiere", special: "Kratzen", description: "Kleiner, schneller infizierter Gegner." },
  { name: "Läufer", level: 2, gallery: "laeufer", special: "Hetzen", description: "Schneller Trauernder, der sich rasch nähern kann." },
  { name: "Fettbrocken", level: 3, gallery: "fettbrocken", special: "Body Slam", description: "Massiger Spezialgegner. Ein wuchtiger Nahkampfangriff kann ein Ziel zu Fall bringen." },
  { name: "Spucker", level: 3, gallery: "spucker", special: "Ätzende Spucke", description: "Spezialgegner mit Fernkampfangriff. Der zusätzliche ätzende Effekt wird von der Spielleitung festgelegt." },
  { name: "Monstrosität", level: 4, gallery: "monstrositaet", special: "Zermalmen", description: "Schwere Monstrosität mit massivem Nahkampfangriff." },
  { name: "Boss-Monstrum", level: 5, gallery: "boss", special: "Bossfähigkeit", description: "Bossgegner mit besonderer Aktion. Zusätzliche Effekte bestimmt die Spielleitung." }
];

// Eigene Hausregel-Balancingbereiche, keine offiziellen Werte aus dem Regelbuch.
const LEVEL_RANGES = {
  1: { hp:[10,20], at:[8,9], pa:[0,2], ranged:[0,0], ini:[5,10], melee:"1W6-2", rangedDamage:"" },
  2: { hp:[18,30], at:[10,14], pa:[1,3], ranged:[0,0], ini:[8,13], melee:"1W6", rangedDamage:"" },
  3: { hp:[28,45], at:[12,15], pa:[2,5], ranged:[0,9], ini:[6,11], melee:"1W6+2", rangedDamage:"1W6" },
  4: { hp:[45,75], at:[15,18], pa:[3,7], ranged:[0,8], ini:[5,10], melee:"2W6", rangedDamage:"1W6+2" },
  5: { hp:[75,115], at:[15,18], pa:[5,10], ranged:[0,12], ini:[5,12], melee:"2W6+3", rangedDamage:"2W6" }
};

const rand = ([min, max]) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = values => values[Math.floor(Math.random() * values.length)];

async function ensureActorFolder(level) {
  const rootName = "T.E.A.R.S. – Erstellte NPCs";
  let root = game.folders?.find(folder => folder.type === "Actor" && folder.name === rootName && !folder.folder);
  if (!root) root = await Folder.create({ name: rootName, type: "Actor", sorting: "a", color: "#53616b" });
  const childName = `Level ${level}`;
  let child = game.folders?.find(folder => folder.type === "Actor" && folder.name === childName && (folder.folder?.id === root.id || folder.folder === root.id));
  if (!child) child = await Folder.create({ name: childName, type: "Actor", folder: root.id, sorting: "a" });
  return child;
}

function chooseImage(category) {
  const entries = getTearsGalleryEntries(category);
  return entries.length ? pick(entries).path : "icons/svg/mystery-man.svg";
}

function createNPCData({ archetype, level, image, folderId, suffix = "" }) {
  const range = LEVEL_RANGES[level];
  const hp = rand(range.hp);
  const meleeAttack = rand(range.at);
  const rangedAttack = archetype.name === "Spucker" ? rand([6, 10]) : archetype.name === "Boss-Monstrum" ? rand([8, 12]) : 0;
  const parry = rand(range.pa);
  const initiative = rand(range.ini);
  const name = `${archetype.name}${suffix ? ` ${suffix}` : ""} (Level ${level})`;
  return {
    name,
    type: "npc",
    img: image,
    folder: folderId,
    flags: { tears: { galleryCategory: archetype.gallery, generatedMonster: true } },
    system: {
      attributes: {
        health: { value: hp, max: hp },
        mentalHealth: { value: 0, max: 0 },
        combat: {
          attackMelee: meleeAttack,
          attackRanged: rangedAttack,
          parry,
          initiative,
          attackModifier: 0,
          parryModifier: 0
        }
      },
      details: {
        background: "Automatisch generierter Gegner. Werte sind Hausregel-Vorschläge und können durch die Spielleitung angepasst werden.",
        appearance: archetype.description,
        profession: "Gegner"
      },
      npc: {
        level,
        archetype: archetype.name,
        meleeDamage: range.melee,
        rangedDamage: rangedAttack > 0 ? (range.rangedDamage || "1W6") : "",
        specialName: archetype.special,
        specialDescription: archetype.description,
        movement: level === 2 ? "Schnell" : level === 1 && archetype.gallery === "tiere" ? "Sehr schnell" : "Normal",
        notes: "Automatisch gewürfelte Hausregel-Werte. Die Spielleitung kann Werte, Schaden, Bild und Sonderfähigkeit jederzeit bearbeiten. Angriffe würfeln mit den eigenen NPC-AT-Werten."
      }
    }
  };
}

export function openTearsNPCGenerator() {
  const content = `
    <form class="tears-npc-generator">
      <div class="form-group">
        <label>Gefahrenstufe</label>
        <select name="level">${[1,2,3,4,5].map(level => `<option value="${level}">Level ${level}${level === 5 ? " – Bossmonster" : ""}</option>`).join("")}</select>
      </div>
      <div class="form-group">
        <label>Gegnertyp</label>
        <select name="archetype">
          <option value="Zufällig" selected>Zufälliger Gegnertyp dieser Stufe</option>
          ${ARCHETYPES.map(a => `<option value="${a.name}">${a.name} (Level ${a.level})</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label>Anzahl</label>
        <input type="number" name="count" min="1" max="10" value="1">
      </div>
      <p class="hint">Der Generator würfelt LE, Nahkampf-AT, Fernkampf-AT, PA und INI passend zur Gefahrenstufe. Ein Standardbild wird automatisch aus der Galerie gewählt. Nach dem Erstellen kannst du Werte und Porträt im NPC-Bogen ändern.</p>
      <p class="hint"><strong>Hinweis:</strong> Die Gefahrenstufen und Zahlenbereiche sind eigene Balancing-Vorschläge. Das Regelwerk enthält keine fertigen Gegner-Werteprofile.</p>
    </form>`;

  new Dialog({
    title: "T.E.A.R.S. – NPC-Generator",
    content,
    buttons: {
      create: {
        label: "NPC(s) generieren",
        icon: '<i class="fas fa-dice"></i>',
        callback: async html => {
          try {
            const form = html[0]?.querySelector("form") ?? html.querySelector?.("form");
            const level = Math.min(5, Math.max(1, Number(form?.elements.level.value ?? 1)));
            const count = Math.min(10, Math.max(1, Number(form?.elements.count.value ?? 1)));
            const archetypeName = form?.elements.archetype.value ?? "Zufällig";
            const candidates = ARCHETYPES.filter(entry => entry.level === level);
            const folder = await ensureActorFolder(level);
            const actorData = [];
            for (let index = 0; index < count; index++) {
              let archetype = ARCHETYPES.find(entry => entry.name === archetypeName && entry.level === level);
              if (!archetype) archetype = pick(candidates);
              const image = chooseImage(archetype.gallery);
              actorData.push(createNPCData({ archetype, level, image, folderId: folder.id, suffix: count > 1 ? `${index + 1}` : "" }));
            }
            const created = await Actor.createDocuments(actorData);
            if (created[0]) created[0].sheet.render(true);
            ui.notifications.info(`${created.length} NPC(s) wurden unter „T.E.A.R.S. – Erstellte NPCs / Level ${level}“ angelegt.`);
          } catch (error) {
            console.error("T.E.A.R.S. | NPC generation failed:", error);
            ui.notifications.error("Der NPC konnte nicht erstellt werden. Details stehen in der Browser-Konsole.");
          }
        }
      },
      cancel: { label: "Abbrechen" }
    },
    default: "create"
  }, { width: 520, height: "auto", resizable: true }).render(true);
}

async function migrateExistingGeneratedMonsterAT() {
  if (!game.user.isGM) return;
  const actors = game.actors?.contents ?? [];
  for (const actor of actors) {
    if (actor.type !== "npc") continue;
    const generated = actor.getFlag("tears", "generatedMonster") === true
      || actor.getFlag("tears", "monsterTemplate") === true;
    if (!generated) continue;
    const level = Math.min(5, Math.max(1, Number(actor.system?.npc?.level) || 1));
    const [minAT, maxAT] = LEVEL_RANGES[level].at;
    const currentAT = Number(actor.system?.attributes?.combat?.attackMelee) || 0;
    const correctedAT = Math.min(maxAT, Math.max(minAT, currentAT));
    if (correctedAT !== currentAT) {
      await actor.update({ "system.attributes.combat.attackMelee": correctedAT });
    }
  }
}

export function installTearsNPCGeneratorButton() {
  const add = (app, html) => {
    const root = html instanceof HTMLElement ? html : html?.[0] instanceof HTMLElement ? html[0] : document.querySelector("#actors");
    const directory = root?.id === "actors" ? root : root?.querySelector?.("#actors") ?? document.querySelector("#actors");
    if (!directory || directory.querySelector("[data-tears-npc-launch]")) return;
    const header = directory.querySelector(".directory-header .header-actions") ?? directory.querySelector(".directory-header");
    if (!header) return;
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.tearsNpcLaunch = "true";
    button.className = "tears-builder-launch";
    button.innerHTML = '<i class="fas fa-skull" aria-hidden="true"></i><span>NPC-Generator</span>';
    button.addEventListener("click", openTearsNPCGenerator);
    header.append(button);
  };
  Hooks.on("renderActorDirectory", add);
  Hooks.on("renderActorDirectoryV2", add);
  Hooks.once("ready", async () => {
    add(null, document.querySelector("#actors"));
    try { await migrateExistingGeneratedMonsterAT(); }
    catch (error) { console.warn("T.E.A.R.S. | Could not migrate existing generated NPC melee attack values", error); }
  });
  if (game.tears) game.tears.openNPCGenerator = openTearsNPCGenerator;
}
