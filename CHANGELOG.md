# T.E.A.R.S. 0.1.12

- Store and display the positive T.E.A.R.S. INI value in Foundry.
- Sort combatants in ascending initiative order (lower INI acts earlier).
- Migrate legacy negative tracker values (e.g. -11) to their positive values at startup, preserving the current combatant where possible.
- Keep the existing initiative formula and weapon initiative modifier.

---

# Changelog

## 0.1.11
- Restored the ApplicationV2 native window header as a visible drag handle for the character builder.
- Reworked the five variable profession bonus points: they are now invested in individual talents, not added to a group pool. Weapon-talent increases cost 2 TP; other talent increases cost 1 TP.
- Added a separate `professionVariableBonus` item value and applied it to talent checks and weapon allocation calculations.
- Kept group budgets separate from fixed profession talent floor, variable profession bonuses and hobby bonuses.
- Added per-attribute AP cost breakdowns and a clear 13-to-18 cost example.
- Re-themed the biography/background tab, including headers, controls and text fields, to the Forest-Green UI with rounded corners.

# Changelog

## 0.1.10 — Character-builder input and point accounting fix
- Removed the form-level ApplicationV2 `data-action="submit"` that intercepted clicks in child inputs and selects. Real form submission is handled separately.
- Hobby name and associated-talent controls remain independently interactive and have clearer instructions.
- Replaced the single-group variable-profession-points selector with five explicit fields; the 5 points may be split across one or more talent rubrics.
- Persisted the split allocation on the actor details schema.
- Fixed positive specifica: printed +3/+5 TP now increase the appropriate talent-group budget; negative specifica continue to subtract their printed values.
- Added live validation and remaining-point indication for the five flexible profession points.
- Harmonized Background and Conditions tabs with forest-green headers, sage cards, rounded inputs and dark high-contrast text.
- Expanded the character-builder window to show more of the identity and hobby fields without hiding them below the fixed footer.


## T.E.A.R.S. rule alignment update (working copy)

- Applied the one-time GM modifier to the shared Talentprobe point pool. `rollTalent(talent, { modifier, blind })` now supports a per-probe modifier and optional GM-only blind message mode.
- Corrected the military profession starting profile to AU 12 / GE 12, matching the profession table on printed page 20.
- Rounded the derived initiative value to the nearest whole number.
- On equal initiative, combatants are now ordered by higher Körperkraft before the name fallback.
- Expanded the inventory's general-category SVG icon catalogue to exactly 30 broad categories. Added category icons for food supplies, drinking water, fuel, lighting, communication, electronics, and camping/sleeping equipment. No individual food items were added.
- No NPC generator was added.

The more extensive Trauernden, infection, and specialized combat workflows require a dedicated implementation pass and in-Foundry playtesting; they are not represented as complete by this update.

## 0.1.13 – Monster-Kompendium und NPC-Generator
- Ergänzt einen NPC-Generator im Akteursverzeichnis mit Gefahrenstufen 1–5.
- Generierte Gegner werden im Akteursordner „T.E.A.R.S. – Monster-Kompendium“ gespeichert.
- Vorlagen: Schlurfer, Läufer, Fettbrocken, Spucker, Monstrosität, Boss-Monstrum, toter Hund und tote Katze.
- NPC-Bögen zeigen editierbare Lebensenergie, Nah-/Fernkampf-AT, PA, INI, Schaden, Bewegung und Spezialfähigkeit.
- NPC-Angriffe würfeln mit dem eigenen W20-Angriffswert; bei Erfolg wird die Schadensformel gewürfelt.
- NPC-Kampfwerte und Lebensenergie werden nicht aus SC-Attributen abgeleitet.
- Alle Monsterwerte und Level-Bereiche sind als Hausregel-Vorschläge gekennzeichnet, da das Regelbuch keine Zahlenprofile für Gegnerstufen liefert.


## 0.1.15 – Monster-Unterordner und lokale Bildgalerien
- Organisiert die Monster-Vorlagen im echten Foundry-Akteurskompendium in fünf interne Level-Unterordner.
- Migriert bestehende Monster-Vorlagen in die passenden Level-Ordner, ohne vorhandene Kampfwerte zu überschreiben.
- Weist allen acht Standardvorlagen ein lokales Standardporträt zu.
- Ergänzt lokale Galerien für Schlurfer, Läufer, Fettbrocken, Spucker, Monstrositäten/Bosse, infizierte Tiere und Überlebende.
- Der NPC-Generator wählt automatisch ein Bild aus der passenden Galerie und legt generierte NPCs in Weltordnern nach Level ab.
- Ergänzt im Bearbeitungsmodus der Akteursbögen eine Galerie-Schaltfläche zum Austauschen von NPC- und SC-Porträts.
- Hält das vollständige PDF-Regelwerk als Journal-Eintrag im separaten Regelwerk-Kompendium verfügbar.
- Die Gegnerwerte bleiben ausdrücklich Hausregel-/Balancing-Vorschläge; sie werden nicht als offizielle Zahlenwerte des Regelbuchs ausgegeben.


## 0.1.16 – Kompendium- und Galerieabschluss
- Erstellt beim ersten Weltstart durch einen Spielleiter einen gemeinsamen T.E.A.R.S.-Ordner im Foundry-Kompendium-Reiter.
- Legt darin ein echtes Monster-Akteurskompendium und ein Regelwerk-Journal-Kompendium an.
- Organisiert die Monster innerhalb des Akteurskompendiums in fünf echte Foundry-Kompendium-Unterordner (Level 1–5).
- Stellt sicher, dass acht vorgefertigte Monster-NPCs als Akteure im Kompendium liegen und aus dem Kompendium in die Welt gezogen werden können.
- Hinterlegt das vollständige Original-PDF als Journal-Eintrag im Regelwerk-Kompendium.
- Packt 28 lokale WebP-Porträts in die Bildgalerien: Monster/Tiere und Überlebende.
- Weist allen Monster-Vorlagen automatisch ein Standardporträt zu; generierte NPCs erhalten zufällig ein Bild aus der passenden Galerie.
- Ergänzt die Galerie-Schaltfläche am Actor-Porträt zum Austausch von NPC- und SC-Bildern.
- Die Kompendien und Einträge werden idempotent angelegt: Bereits vorhandene Monster werden nicht dupliziert und manuell bearbeitete Werte nicht überschrieben.
- Syntax-, JSON-, ZIP- und Bildpfadprüfungen ausgeführt; ein vollständiger Laufzeittest in einer echten Foundry-Installation bleibt erforderlich.

## Version 0.1.17
- Gegnernamen lokalisiert: Schlurfer und Fettbrocken.
- Bildgalerien erweitert: 43 auswählbare Motive in acht Kategorien (Schlurfer, Läufer, Fettbrocken, Spucker, Monstrosität, Boss, Tiere, Überlebende).
- Tierporträts durch einzeln illustrierte Motive ersetzt/ergänzt; die Standardbilder für Hund und Katze verweisen auf diese Einzelmotive.
- Alte Kompendium-Einträge „Slowfer“ und „Fat Clot“ werden beim Einrichten in „Schlurfer“ bzw. „Fettbrocken“ umbenannt; vorhandene Einträge werden nicht verdoppelt.

## Version 0.1.18
- Updated generated NPC melee attack ranges: Level 1 = 8–9, Level 2 = 10–14, Level 3 = 12–15, Level 4 = 15–18, Level 5 = 15–18.
- Brought the prebuilt monster templates into the requested melee-AT ranges.
- Moved NPC melee and ranged attack rolls into two circular, clickable buttons in the sheet header.
- Chat output now explicitly marks a successful/failed attack; damage is automatically rolled only after a hit.
- Replaced the infected-cat portrait with a full, clean transparent cutout and set it as the default cat image.
- Existing generated NPC actors are clamped into their selected level's melee-AT band on GM world startup; values already inside the band are preserved.
