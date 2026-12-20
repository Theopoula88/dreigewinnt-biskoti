# 🍪 Biskotis Keks-Chaos – Drei gewinnt

Ein Drei-gewinnt-Spiel aus dem **kiki.bros.bot**-Projekt mit Kiki, Mick, Joti und dem Roboter Biskoti.

👉 **Jetzt spielen:** https://theopoula88.github.io/dreigewinnt-biskoti/

## Als App installieren

Das Spiel ist eine **Web-App (PWA)**: Man kann es wie eine App installieren, es bekommt ein eigenes Symbol und läuft auch ohne Internet.

- **Laptop (Chrome oder Edge):** Seite öffnen → rechts in der Adressleiste auf das Symbol **„App installieren“** klicken
- **Android-Handy (Chrome):** Seite öffnen → Menü ⋮ → **„App installieren“** oder „Zum Startbildschirm hinzufügen“
- **iPhone/iPad (Safari):** Seite öffnen → Teilen-Knopf □↑ → **„Zum Home-Bildschirm“**

## Die Geschichte

In der Stadtbibliothek lernen Kiki, Mick und Joti jeden Nachmittag zusammen. Mit dabei ist Biskoti, ihr kleiner Roboter mit Kopfhörern und Lorbeerkranz. Für die Lernpause wollte er Kekse backen – aber nach seinem Update spielt sein Backprogramm verrückt!

**8 Kapitel mit je 40 Runden = 320 Runden**

| Kapitel | Ort | Lieblingskeks |
|---|---|---|
| 1. Biskotis Backprogramm | Bibliothek | Smarties-Keks |
| 2. Micks Sternenplan | Küche | Sternkeks |
| 3. Die Keks-Radtour | Radweg am See | Herzkeks |
| 4. Spielenachmittag bei Mick | Micks Zimmer | Mondkeks |
| 5. Das große Picknick | am See | Blumenkeks |
| 6. Paddeltag auf dem See | auf dem See | Herzkeks |
| 7. Im Hühnerhof | Hühnerhof | Blumenkeks |
| 8. Weihnachten mit Tea | unterm Tannenbaum | Sternkeks |

Jede Runde hat **30 Züge**. Alle 10 Runden mischen sich 1 oder 2 neue Gäste zwischen die Kekse – nur Backsachen wie Orange, Erdbeere, Brezel, Zimtstern, Lebkuchenmann oder Zuckerstange. Die Ziele wechseln: Kekse einer Sorte sammeln, zwei Sorten sammeln, Punkte holen oder (ab Kapitel 2) rosa Zuckerguss entfernen. Die Runden werden langsam schwieriger, die Kapitel 6 bis 8 sind noch etwas kniffliger.

## Hindernisse

| Hindernis | Ab wann | So wird man es los |
|---|---|---|
| 🥫 **Keksdose** | ab Runde 3 | Kekse direkt daneben abräumen oder mit einem Spezial-Stein treffen. Dosen lassen sich wie Kekse verschieben. |
| 🎀 **Keksdose mit Schleife** | ab Kapitel 2 | braucht 2 Treffer: erst geht die Schleife ab, dann die Dose auf |
| **Rosa Zuckerguss** | ab Kapitel 2 | auf dem Feld Kekse abräumen |
| **Dicker Zuckerguss** (dunkelrosa, gestreift) | ab Kapitel 3 | braucht 2 Treffer auf demselben Feld |

Liegen Hindernisse auf dem Feld, müssen sie **zusätzlich zum Ziel** alle entfernt werden.

## Spielregeln

- Tausche zwei benachbarte Kekse – durch Anklicken oder Wischen.
- **3 gleiche** in einer Reihe verschwinden (10 Punkte pro Keks).
- **Viereck:** 4 gleiche Kekse im Quadrat (2 × 2) verschwinden auch.
- **Kombo:** Entstehen danach von selbst neue Reihen, zählen die Punkte doppelt, dreifach …
- Der **Tipp**-Knopf zeigt einen möglichen Zug. Geht kein Zug mehr, wird neu gemischt.
- Für jede geschaffte Runde gibt es 1 bis 3 Sterne – je mehr Züge übrig, desto mehr Sterne.

## Spezial-Steine

| So entsteht er | Spezial-Stein | Wirkung |
|---|---|---|
| 4 in einer Reihe | 🧁 Muffin | räumt die ganze Reihe und Spalte ab |
| über Eck (L- oder T-Form) | 🧁 Cupcake | räumt alles rundherum ab |
| 5 in einer Reihe | 🎂 Torte | alle Kekse der getauschten Sorte verschwinden |

**Benutzen:** Spezial-Stein mit irgendeinem Nachbarn tauschen – er wirkt sofort.

## Extras

- Bunter **Streusel-Regen** nach jeder geschafften Runde
- Entspannte **Lo-Fi-Musik** und Geräusche (Knopf oben rechts: Musik an/aus)
- Der Fortschritt wird im Browser gespeichert

## Technik

- Eine einzige Datei: `index.html` mit HTML, CSS und JavaScript – ohne Frameworks oder Bibliotheken
- Kekse, Muffins und Torte sind als SVG direkt im Code gezeichnet
- Musik und Geräusche erzeugt der Browser selbst (Web Audio API) – keine Musikdateien nötig
- Streusel-Regen mit Canvas
- Bilder im WebP- und JPG-Format, veröffentlicht mit GitHub Pages
- Web-App: `manifest.webmanifest` (Name, Symbol, Farben) und `sw.js` (Service Worker für den Offline-Speicher)

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das komplette Spiel |
| `kiki.webp`, `mick.webp`, `joti.webp`, `biskoti.webp` | Köpfe der Figuren |
| `bibliothek.webp`, `kueche.webp`, `fahrrad.webp`, `zocken.jpg`, `see.jpg`, `paddeln.webp`, `huehnerhof.webp`, `weihnachten.webp` | Szenenbilder der Kapitel |
| `biskoti-herz.webp` | Bild für das große Ende |

---

Entstanden im Rahmen der Weiterbildung zur KI-Managerin (DSP Academy, Baustein 3: KI-gestützte Webentwicklung) – mit Unterstützung von Claude.
