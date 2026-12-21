# Lizenzvorschlag – noch nicht beschlossen

> Dieser Text dokumentiert die empfohlene Zielstruktur. Er ändert die derzeitige
> GPL-3.0-Lizenz des Altbestands nicht. Eine Neulizenzierung gemeinsamer früherer
> Beiträge sollte von allen betroffenen Rechteinhabern bestätigt werden.

## Ziel

Der offizielle TTS soll unverändert zitier- und weitergebbar sein. Forschende
dürfen für eine konkrete Arbeit sofort lokale Ergänzungen verwenden, ohne auf
einen Release warten zu müssen. Solche Ergänzungen sollen den offiziellen TTS
aber nicht unbemerkt in konkurrierende „TTS“-Varianten aufspalten.

## Empfohlenes Mehr-Lizenz-Modell

| Bestandteil | Empfohlene Lizenz | Grund |
| --- | --- | --- |
| Normativer Regeltext | CC BY-ND 4.0 | Unveränderte Weitergabe mit Namensnennung; lokal bearbeitete Kopien dürfen erstellt, aber nicht als bearbeiteter Standard verbreitet werden. |
| Erläuterungen und Tutorials | CC BY-SA 4.0 | Übersetzungen, Lehrmaterial und Verbesserungen dürfen geteilt werden und bleiben offen. |
| Website, Konverter und Validatoren | Apache-2.0 | Freie Softwarenutzung mit ausdrücklicher Patentlizenz und klarer Trennung von Markenrechten. |
| TheoTeX-Paket und LaTeX-Klassen | LPPL 1.3c | Für LaTeX-Werke etablierte Lizenz mit Maintainer-Status und klarer Kennzeichnung abgeleiteter Komponenten. |
| Offizielle CSL-Stildateien | CC BY-SA 3.0 Unported | Kompatibilität mit dem offiziellen CSL-Stil-Repository. |
| Strukturierte Referenzdaten | erst nach Rechteprüfung; voraussichtlich CC BY 4.0 oder ODbL 1.0 | Datenbankrechte und Rechte externer Verzeichnisse müssen getrennt geprüft werden. |
| Historische Dateien | bisherige Lizenz und Provenienz dokumentieren | Bestehende Rechte werden nicht rückwirkend übergangen. |

## Lokale Anpassung ohne Fork

Eine lokale Ergänzung wird **nicht in den normativen Text eingearbeitet**, sondern
in einer separaten Datei oder einem Anhang dokumentiert. Empfohlene Bezeichnung:

> Zitiert nach TTS-DE 1.0 mit lokaler Erweiterung „Rabbinische Responsa“, Stand 2027-02-14.

Das ist sofort in einer Hausarbeit, Dissertation oder Publikation möglich. Die
Erweiterung ist dann nicht „der TTS“, sondern eine transparent benannte lokale
Regel. Ein Zweifelsfall kann später als Issue, E-Mail oder Formular gemeldet und
in einem regulären Release zentral übernommen werden.

## Was eine Lizenz nicht leisten kann

- Keine Lizenz zwingt Nutzer, ihre Verbesserungen an das Ursprungsprojekt zurückzusenden.
- ShareAlike verlangt bei veröffentlichter Bearbeitung dieselbe Lizenz, aber keinen Pull Request.
- Zitierregeln als abstrakte Methode sind nicht vollständig durch Urheberrecht monopolisierbar.
- Eine Lizenz verhindert keinen unabhängig entwickelten ähnlichen Standard.

Darum braucht das Projekt zusätzlich eine **Namens- und Konformitätsrichtlinie**:
Nur freigegebene Releases dürfen „Tübinger Theologischer Standard“ oder „TTS
conformant“ heißen. Abgeleitete Werke dürfen „basiert auf TTS X.Y“ sagen, aber
nicht den Eindruck einer offiziellen Ausgabe erwecken.

## Vor der Umstellung

1. Rechteinhaber und Beiträge des Altmaterials feststellen.
2. Zustimmung von Benjamin Schnabel und Jonathan Wahl dokumentieren.
3. Markenrecherche für Langname, Abkürzung und Logo durchführen.
4. `LICENSES/`, SPDX-Kennzeichnungen und eine Datei `REUSE.toml` einführen.
5. Erst danach die bisherige pauschale GPL-Datei durch eine komponentengenaue
   Lizenzierung ersetzen.

Für den vorhandenen GPL-3.0-Stand von `theotex` gilt derselbe Vorbehalt: Eine
Umstellung auf LPPL 1.3c setzt die Zustimmung aller Rechteinhaber der betroffenen
Beiträge voraus. Die LPPL verhindert keine Forks, sorgt aber dafür, dass
abgeleitete Komponenten nicht mit der gepflegten Originalfassung verwechselt
werden und ein Current Maintainer ausgewiesen werden kann.

