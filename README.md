# PRO PRODUCTION – web (verzia 2)

Statický web (HTML + CSS + JavaScript), bez inštalácie a bez build procesu.

## Spustenie vo VS Code

1. Rozbaľte ZIP a vo VS Code otvorte priečinok `proproduction-web` (File → Open Folder).
2. Nainštalujte rozšírenie **Live Server** (VS Code ho sám ponúkne).
3. Pravým tlačidlom na `index.html` → **Open with Live Server**.
4. Stránka sa otvorí na `http://127.0.0.1:5500` a po každom uložení sa obnoví.

Zobrazenie na mobile a tablete otestujete v prehliadači: F12 → ikona telefónu (Toggle device toolbar).
Na skutočnom telefóne: telefón a počítač v rovnakej Wi-Fi, otvorte `http://IP-POČÍTAČA:5500`.

## Štruktúra

```
proproduction-web/
├── index.html      obsah stránky (texty, služby, zoznamy techniky, kontakty)
├── css/style.css   vzhľad, farby, responzívne zobrazenie
├── js/main.js      mobilné menu, animovaná scéna, formulár dopytu
└── assets/         logo a obrázky
```

Akcentová farba (firemná žltá #FFDF00) sa mení na jednom mieste: `css/style.css` → `--accent`.

## Čo je nové vo verzii 2

- Originálne logo v hlavičke a na LED obrazovke v úvodnej scéne, firemná žltá farba.
- Firemná grafika „event solutions“ ako pozadie sekcie Podujatia.
- Každá služba má vlastný vizuál: Pódiá – technický výkres, LED – sekcia ako LED stena
  s fotkami, Osvetlenie – svetelný pult, Ozvučenie – digitálny mixpult s pohyblivými fadermi,
  Online prenosy – displej kamery, Videá a grafika – monitor so strihovým programom.
  Text služby je priamo na displeji zariadenia.

## Pred nasadením na produkciu (TODO)

V kóde sú tieto miesta označené komentárom `TODO (produkcia)`:

- **Fotky do sekcie LED** – nahrať do `assets/foto/` ako `led-1.jpg`, `led-2.jpg`, `led-3.jpg`
  (odporúčaná šírka 1200 px). Kým tam nie sú, zobrazí sa rámik s názvom súboru.
- **Logo vo vektore** – `assets/logo-dark.png` je upravené z dodaného JPG (biely text na tmavé pozadie).
  Ak má firma logo v SVG, nahraďte ho – bude ostrejšie.
- **Zoznam techniky** – v `index.html` nahradiť všetky `[doplniť]` skutočnými modelmi a počtami.
- **Facebook feed** – v sekcii `#sledujte` odkomentovať pripravený Facebook Page Plugin.
  Funguje len na verejnej doméne cez https, nie pri lokálnom spustení.
- **Formulár** – teraz otvára e-mailový program (mailto). Na produkcii odporúčame
  odosielanie cez server (PHP mail, Formspree, Netlify Forms a pod.).
- **og:image** – pripravený `assets/og-image.jpg` z firemnej grafiky; po nasadení overte adresu v `<meta property="og:image">`.

## Nasadenie

Stačí nahrať celý obsah priečinka na hosting (FTP alebo správca súborov) do koreňa webu
(zvyčajne `public_html` alebo `www`). Netreba databázu ani PHP.

## Prístupnosť a mobil

- Responzívne rozloženie pre mobil (od 320 px), tablet aj desktop; na mobile a tablete je menu skryté pod tlačidlom „Menu“.
- Klikacie prvky majú aspoň 44 px na dotyk.
- Animácie sa vypnú automaticky, ak má návštevník v systéme zapnuté obmedzenie pohybu,
  alebo ručne tlačidlom „Vypnúť animácie“ v pätičke.
