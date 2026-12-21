# Roadmap

## Phase 0 – Rechte, Provenienz und Bestand

- Word-Fassung 1.0 als historischen Ausgangspunkt archivieren.
- Beiträge und Rechte von Benjamin Schnabel und Jonathan Wahl dokumentieren.
- Lizenz- und Namensmodell beschließen.
- `theotex` als historischen Implementierungsprototyp inventarisieren.

## Phase 1 – Referenzfähiges MVP

- TTS Core, TTS-DE und TTS-EN in Markdown verfassen.
- normative Regeln klar von Erläuterungen und Beispielen trennen.
- Monografie, Sammelbandbeitrag, Zeitschriftenartikel, Lexikonartikel,
  Hochschulschrift, Website, Podcast/Video und Bibelstellen abdecken.
- Versionierung, Konformität und lokale Erweiterungen festlegen.
- statische GitHub-Pages-Website veröffentlichen.
- erste CSL-Datei mit automatisierten Tests bereitstellen.

## Phase 2 – Software und Daten

- CSL-JSON als internes Austauschformat nutzen.
- Exporte: BibLaTeX, RIS und EndNote XML.
- Integrationen: Zotero, Pandoc, Quarto und Typst.
- Abkürzungssuche mit Rückwärtssuche, Aliasen und stabilen Eintrags-URLs.
- Zitationsvalidator, Bibelstellenparser und DOI/ISBN-Metadatenimport.

## Phase 3 – TheoTeX 2

- aus dem Mustertext ein versioniertes LaTeX-Paket und Template machen;
- nach Rechteklärung unter LPPL 1.3c mit ausgewiesenem Current Maintainer führen;
- LuaLaTeX als Referenzengine, XeLaTeX als unterstützte Alternative;
- Unicode-Hebräisch und -Griechisch mit Babel oder Polyglossia konsistent;
- BibLaTeX/Biber-Stil aus denselben Testfällen wie CSL generieren;
- Tests mit `l3build`, CI und reproduzierbare Beispieldokumente;
- private Dateipfade und fehlerhafte Beispieldaten entfernen.

## Später

- Word-/LibreOffice-Vorlagen und Installationsanleitungen;
- TEI `biblStruct` und JATS für digitale Editionen und Journale;
- Browsererweiterung „Diese Seite zitieren“;
- Transliteration, Schrift-/Unicode-Hilfen und textkritische Siglen;
- Offline/PWA, persönliche Abkürzungsliste und Export.

