# T.E.A.R.S. – Monster-Kompendium, NPC-Generator und Bildgalerien

## Monster-Kompendium im Foundry-Reiter
Beim ersten Weltstart richtet das System für die Spielleitung ein echtes, persistentes Foundry-Welt-Kompendium vom Typ **Akteure** ein: **T.E.A.R.S. – Monster-Kompendium**.

Innerhalb dieses Kompendiums liegen die Vorlagen in den Unterordnern:
- Level 1 – Schwache Gegner
- Level 2 – Läufer
- Level 3 – Spezialgegner
- Level 4 – Monstrositäten
- Level 5 – Bossmonster

Die Einträge sind normale T.E.A.R.S.-NPC-Akteure. Sie lassen sich aus dem geöffneten Kompendium per Drag-and-drop in die Welt ziehen. Das Kompendium wird nach dem Einrichten gesperrt, damit die Vorlagen nicht versehentlich überschrieben werden; importierte Akteure in der Welt bleiben regulär bearbeitbar.

## Regelwerk im Kompendium
Zusätzlich wird ein Journal-Kompendium **T.E.A.R.S. – Regelwerk** angelegt. Darin befindet sich ein Journal-Eintrag mit einem Link auf das vollständige, lokal mitgelieferte Original-PDF unter `assets/rulebook/T.E.A.R.S.-Regelwerk.pdf`.

## NPC-Generator
1. Öffne das Akteursverzeichnis.
2. Wähle **NPC-Generator**.
3. Wähle Gefahrenstufe 1–5, einen passenden Gegnertyp oder die Zufallsauswahl sowie die Anzahl.
4. Der Generator würfelt LE, Nahkampf-AT, Fernkampf-AT, PA und INI innerhalb der jeweiligen Stufenbereiche.
5. Für jeden NPC wird automatisch ein Standardbild aus der passenden lokalen Bildgalerie ausgewählt. Die generierten Akteure werden unter **T.E.A.R.S. – Erstellte NPCs / Level N** abgelegt.
6. Die NPC-Bögen lassen sich anschließend wie normale T.E.A.R.S.-Akteure bearbeiten. Nah- und Fernkampfangriffe würfeln mit dem eigenen NPC-Angriffswert; bei Erfolg wird die hinterlegte Schadensformel gewürfelt.

## Lokale Bildgalerien
Alle Galerie-Bilder liegen lokal im System unter `assets/gallery/`; es wird keine externe Bildsuche benötigt. Die Galerie bietet 43 auswählbare Einträge in acht Kategorien (42 lokale WebP-Dateien; einzelne Motive werden für passende Varianten in mehreren Kategorien wiederverwendet).

- **Schlurfer:** mehrere verweste Standard-Trauernde
- **Läufer:** mehrere agile Trauernde
- **Fettbrocken:** massige Spezialgegner und Varianten
- **Spucker:** Trauernde mit Säure-/Spuckdarstellung
- **Monstrosität und Boss:** große, deformierte Gegner
- **Tiere:** infizierter Hund, Katze, Krähe und Hirsch
- **Überlebende:** dreizehn unterschiedliche Standardporträts für Charaktere und menschliche NPCs

Im Bearbeitungsmodus erscheint am Porträt die Schaltfläche **Galerie**. Dort kann ein Bild aus der zum Akteur passenden Galerie ausgewählt werden. Bei Spielercharakteren wird automatisch die Überlebenden-Galerie geöffnet; bei Monster-NPCs die Galerie ihres Archetyps.

## Vorlagen und Werteherkunft
Enthaltene Monster: Schlurfer, Läufer, Fettbrocken, Spucker, Monstrosität, Boss-Monstrum, toter Hund und tote Katze.

Das T.E.A.R.S.-Regelbuch beschreibt auf den gedruckten Seiten 43–45 den Kampfablauf der Trauernden, enthält dort aber keine Zahlenprofile für verschiedene Gegnerklassen. Die Level, zufälligen Wertebereiche, Archetypen, Spezialfähigkeiten und Schadensformeln des Generators sind deshalb ausdrücklich **Hausregel-/Balancing-Vorschläge**, keine offiziellen Regelbuchwerte. Die Spielleitung kann Werte und Spezialeffekte jederzeit anpassen.
