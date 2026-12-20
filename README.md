# Spelletjes van Defne

Spelletjes in eenvoudig Nederlands (groep 3/4): **Pizzeria Defne**, **Klas van Defne**, **Voetbalkaarten**, **Lezen met Misem** (de woorden uit je eigen leesboek leren), **De kamer van Defne** (opruimen en je kamer inrichten, bedacht door Defne), **Grote schoonmaak** (het hele huis schoonmaken: kleed, bank, bord, pan, spiegel, wc, raam, voetbal en voetbalschoen), **Mijn blokpoppetje** (een eigen 3D-poppetje aankleden en op de foto zetten) en **Defne ve Nisan'ın Şehri** (een stad om in rond te lopen met Misem de stokstaart).

- `index.html` – startpagina met alle spellen
- `pizza.html`, `klas.html`, `voetbal.html`, `lezen.html`, `kamer.html`, `poetsen.html`, `pop.html`, `stad.html`, `stad3d.html` – de spellen
- `boeken.js` – de boeken en woorden voor Lezen met Misem
- `stad-kern.js`, `stad.css` – wat de 2D- en 3D-stad delen (kamers, kleding, Misem, lopen)
- `vendor/three.module.min.js` – Three.js r160 (MIT, zie `vendor/three-LICENSE`) voor de 3D-stad
- `sommen.js` – gedeelde sommen (tot 20 / 30 / 50) en het antwoordtoetsenbord
- `sw.js`, `pwa.js`, `manifest.webmanifest` – offline spelen en installeren als app

## Online zetten (GitHub Pages)

Settings → Pages → *Deploy from a branch* → `master` / `(root)` → Save.

## Offline spelen

Open de site één keer met internet. Daarna werkt alles zonder internet.
Op iPad/iPhone: Safari → Deel → *Zet op beginscherm*. Op Android: Chrome → ⋮ → *App installeren*.

Na een wijziging aan de bestanden: verhoog `VERSION` in `sw.js`.

## Foto's van de voetballers

Zet een foto per speler in `photos/` (liefst staand, gezicht bovenin, ca. 400×500 px):
`haaland.jpg`, `messi.jpg`, `benzema.jpg`, `salah.jpg`, `mbappe.jpg`, `kenan.jpg`, `arda.jpg`, `vandijk.jpg`, `bellingham.jpg`, `vinicius.jpg`, `kane.jpg`, `neymar.jpg` enz. (zie `PLAYERS` in `voetbal.html`),
`ronaldo.jpg`, `nico.jpg`, `yamal.jpg`. Zonder foto toont de kaart een shirt.
Deze site is openbaar: gebruik foto's met een vrije licentie (bijv. Wikimedia Commons) en vermeld de makers.

## Een boek toevoegen aan Lezen met Misem

Maak foto's van de kaft en van de bladzijden en stuur ze naar Claude. Claude kiest woorden die passen bij Defne,
met een plaatje (emoji) en een korte zin, en zet het boek in `boeken.js` (de kaft als `boeken/<id>.jpg`).
Zet niet het hele boek over: alleen losse woorden en korte zinnen.

In het spel kan papa of mama ook zelf een boek maken (knop *Nieuw boek*). Dat boek staat alleen op dat apparaat.
