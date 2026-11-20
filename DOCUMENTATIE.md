# Documentatie Examenopdracht 3 - Florist Website

Dit document legt op een eenvoudige manier uit hoe de website in elkaar zit. Dit kun je gebruiken om je code uit te leggen tijdens het examen.

---

## 1. Mappenstructuur

Alle componenten staan direct in de map `src/components/`, met ieder hun eigen eenvoudige `.css`-bestand (net als opdracht 1):

- `Navbar.jsx` & `Navbar.css`: De navigatiebalk met de links en een hamburgermenu voor mobiel.
- `Herosection.jsx` & `Herosection.css`: De hoofdsectie met de titel, knop en de Bootstrap carousel fotoslider.
- `CategoriesSection.jsx` & `CategoriesSection.css`: Haalt de categorieën op uit `categories.json` via `fetch()` en toont ze in blokken.
- `VisitShop.jsx` & `VisitShop.css`: De sectie met de foto van de winkel, het adres en openingstijden.
- `Footer.jsx` & `Footer.css`: De onderkant van de pagina met social media links.

---

## 2. Gebruikte Technieken

### A. React Componenten
We delen de pagina op in losse stukjes (componenten). Dit maakt de code overzichtelijk, modulair en makkelijk te onderhouden.

### B. Fetch() voor het ophalen van `categories.json`
In `CategoriesSection.jsx` halen we de categoriegegevens asynchroon op met `fetch()`:
```javascript
useEffect(() => {
  fetch("/categories.json")
    .then((res) => res.json())
    .then((data) => setCategories(data));
}, []);
```
- **Waarom:** Scheiding van data (JSON-bestand) en weergave (React). Met `.map()` maken we voor elk item automatisch een kaartje aan.

### C. Responsive Grid (3 Stappen met Bootstrap)
We gebruiken eenvoudige Bootstrap grid-klassen:
- **Mobiel (`col-12`):** 1 kolom (alles netjes onder elkaar gestapeld).
- **Tablet (`col-md-6`):** 2 kolommen naast elkaar.
- **PC (`col-lg-4`):** 3 kolommen naast elkaar voor de categorieën.

### D. Bootstrap Carousel
In `Herosection.jsx` gebruiken we de officiële Bootstrap Carousel met `data-bs-ride="carousel"`, automatische rotatie en klikbare indicatoren/pijlen.

---

## 3. Hoe start je het project?
```bash
cd opdracht-3
npm run dev
```
Open daarna in je browser: [http://localhost:5173/](http://localhost:5173/)
