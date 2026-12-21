# Tübinger Theologischer Standard (TTS)

Arbeitsentwurf für die Wiederaufnahme des **Tübinger Theologischen Standards**.
Der Entwurf basiert auf dem Repository `bsesic/tts`, dem Word-Dokument
„Tuebinger Theologische Standard.docx“ (Version 1.0, 29.03.2016) und dem
LaTeX-Vorläufer `bsesic/theotex`.

## Stand dieses Entwurfs

- Die Originaldateien bleiben unverändert erhalten.
- Die Website unter `docs/` ist ein statischer, responsiver Prototyp für GitHub Pages.
- `LICENSING-PROPOSAL.md` ist **noch keine Lizenzänderung**.
- Rechtliche Seiten enthalten Platzhalter und dürfen so nicht veröffentlicht werden.
- Der Workflow läuft nur manuell und bricht ab, solange Platzhalter vorhanden sind.

## Vorschau

```bash
python3 -m http.server 8000 --directory docs
```

Danach `http://localhost:8000` aufrufen.

## Projektstruktur

- `standard/` – normative Spezifikation und versionierte Profile (geplant)
- `docs/` – Website und Handreichungen
- `data/` – strukturierte Referenzdaten (geplant)
- `styles/` – CSL-, BibLaTeX- und Software-Integrationen (geplant)
- `tools/` – Validatoren und Konverter (geplant)

## Urheberschaft

Begründet und entwickelt von **Benjamin Schnabel** und **Jonathan Wahl**.

