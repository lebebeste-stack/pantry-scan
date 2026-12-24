# Virtuelle Küche im Browser

Vorrat, Einkaufsliste und Wochenplan für iPhone und Browser, gekoppelt mit den Haushalten der Android-App «Virtuelle Küche» (früher «Pantry Scan»).

- `docs/` ist die ganze App, ohne Build. GitHub Pages zeigt diesen Ordner an.
- Die Inhalte werden auf den Geräten verschlüsselt. Der Schlüssel steht nie in diesem Projekt oder auf dem Server.
- `docs/config.js` enthält nur öffentliche Kennungen des Firebase-Projekts.
- Bei jeder Änderung `VERSION` in `docs/sw.js` erhöhen, sonst behalten die Geräte die alten Dateien.
- `docs/core.js` muss im Format mit der Android-App übereinstimmen.
- `docs/food.js` ist aus dem Kotlin-Code der Android-App übersetzt und wird nicht von Hand geändert. Das gilt auch für `docs/shelves.js` und die Textdateien in `docs/data/`.

Das Bildmodell in `docs/model/` ist [SigLIP 2](https://huggingface.co/google/siglip2-base-patch16-224) (Apache 2.0), gerechnet mit [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (MIT). Es wird erst auf Wunsch geladen.

Enthält [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) (MIT) mit [ZXing-C++](https://github.com/zxing-cpp/zxing-cpp) (Apache 2.0) und [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT). `docs/data/` stammt teilweise aus [Open Food Facts](https://world.openfoodfacts.org) und steht unter der [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

`docs/products/` sind Produktlisten nach Land für die Android-App und die Webseite, abgeleitet aus Open Food Facts und ebenfalls unter der ODbL 1.0 ([Hinweise](docs/products/README.md)). Beim Aktualisieren von `docs/` diesen Ordner stehen lassen; eine neue Liste bekommt eine neue Nummer im Namen, zum Beispiel `fr-2.bin`.
