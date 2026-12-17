## Probleem

Het logo in de header (`SiteHeader.tsx`) is `logo-volta.webp` — dat bestand bevat een **witte rechthoekige achtergrond** rondom de letters. Op de header (die `bg-background/95` is, ofwel licht/grijsachtig) zie je daardoor een zichtbaar wit blok om het logo heen. Dat moet weg: het logo moet transparant op de header staan, met behoud van de zwarte letters en de rode bliksem/accenten.

## Oplossing

Een **nieuwe transparante variant** van het logo maken met **zwarte letters** (tegenhanger van de bestaande `logo-volta-light.webp` die witte letters heeft voor de footer), en die in de header gebruiken.

### Stappen

1. **Nieuw asset genereren: `src/assets/logo-volta-dark.webp`**
   - Vertrek van het originele `logo-volta.webp`
   - Met een Python script (PIL/NumPy):
     - Witte/lichte achtergrondpixels → volledig transparant maken (alpha = luminance-based, zelfde aanpak als bij `logo-volta-light.webp`)
     - Donkere pixels (de letters) → zwart laten (niet inverteren, in tegenstelling tot de light-variant)
     - Rode pixels (bliksem-T, "7" in CONNEC7ION, "Elektrotechniek") → ongemoeid laten via een rood-masker (`r > 130 & g < 110 & b < 110`)
   - Resultaat: zwart+rood logo met volledig transparante achtergrond

2. **`src/components/SiteHeader.tsx` aanpassen**
   - Import wijzigen van `@/assets/logo-volta.webp` → `@/assets/logo-volta-dark.webp`
   - Verder geen wijzigingen (zelfde afmetingen, alt-tekst, layout)

3. **Visuele controle**
   - Screenshot van de header om te bevestigen dat er geen wit blok meer rond het logo zit en de rode accenten correct zijn behouden

### Niet wijzigen
- Footer blijft `logo-volta-light.webp` gebruiken (witte letters op zwart)
- Het originele `logo-volta.webp` blijft staan als bron-asset
