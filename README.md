# Pantry Scan im Browser

Vorrat, Einkaufsliste und Wochenplan für iPhone und Browser, gekoppelt mit den Haushalten der Android-App Pantry Scan.

- `docs/` ist die ganze App, ohne Build. GitHub Pages zeigt diesen Ordner an.
- Die Inhalte werden auf den Geräten verschlüsselt. Der Schlüssel steht nie in diesem Projekt oder auf dem Server.
- `docs/config.js` enthält nur öffentliche Kennungen des Firebase-Projekts.
- Bei jeder Änderung `VERSION` in `docs/sw.js` erhöhen, sonst behalten die Geräte die alten Dateien.
- `docs/core.js` muss im Format mit der Android-App übereinstimmen.

Enthält [jsQR](https://github.com/cozmo/jsQR) (Apache 2.0) und [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT).
