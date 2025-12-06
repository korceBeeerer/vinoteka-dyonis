# Návod na nasazení webu Vinotéka DIONYS

Tento návod vás provede procesem nasazení webových stránek na internet, aby byly veřejně přístupné.

## Možnosti nasazení (od nejjednodušších)

---

## 1. Vercel (⭐ DOPORUČENO - Nejjednodušší)

### Proč Vercel?
- ✅ Vytvořili Next.js, takže je to optimální platforma
- ✅ Kompletně zdarma pro osobní projekty
- ✅ Automatické deployments při každém push na GitHub
- ✅ Automatické HTTPS certifikáty
- ✅ Vlastní doména zdarma (.vercel.app)

### Kroky nasazení:

#### 1. Vytvoření GitHub repozitáře
```bash
# V adresáři vinarna/
git init
git add .
git commit -m "Initial commit - Vinotéka DIONYS"

# Vytvořte nový repozitář na https://github.com/new
# Poté:
git remote add origin https://github.com/VASE_JMENO/vinoteka-dionys.git
git branch -M main
git push -u origin main
```

#### 2. Nasazení na Vercel
1. Jděte na [vercel.com](https://vercel.com)
2. Přihlaste se pomocí GitHub účtu
3. Klikněte na "Add New Project"
4. Importujte váš GitHub repozitář
5. Vercel automaticky detekuje Next.js
6. Klikněte "Deploy"
7. ✨ Hotovo! Za 1-2 minuty je web live

#### 3. Vlastní doména (volitelné)
1. V Vercel dashboardu jděte do Settings → Domains
2. Přidejte vaši doménu (např. vinoteka-dionys.cz)
3. Nastavte DNS záznamy u vašeho registrátora domén
4. Vercel automaticky vygeneruje HTTPS certifikát

**URL po nasazení:** `https://vinoteka-dionys.vercel.app`

---

## 2. Netlify (Alternativa k Vercel)

### Kroky:
1. Push kódu na GitHub (stejně jako u Vercel)
2. Jděte na [netlify.com](https://netlify.com)
3. "Add new site" → "Import from Git"
4. Vyberte repozitář
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Deploy

**URL:** `https://vinoteka-dionys.netlify.app`

---

## 3. Cloudflare Pages

### Výhody:
- Zdarma
- Rychlý CDN po celém světě
- Snadné nastavení

### Kroky:
1. Push na GitHub
2. [dash.cloudflare.com/pages](https://dash.cloudflare.com/pages)
3. "Create a project"
4. Připojte GitHub
5. Vyberte repozitář
6. Framework preset: Next.js
7. Deploy

---

## 4. Railway (Pro fullstack s databází)

### Kdy použít:
- Když budete potřebovat PostgreSQL databázi
- Když implementujete backend

### Kroky:
1. [railway.app](https://railway.app)
2. "New Project"
3. "Deploy from GitHub repo"
4. Railway automaticky detekuje Next.js
5. Můžete přidat PostgreSQL databázi jedním kliknutím

**Free tier:** $5 credit/měsíc (stačí pro malé projekty)

---

## 5. DigitalOcean App Platform

### Pro pokročilejší
- $5/měsíc
- Více kontroly
- Dobré pro škálování

---

## Environment Variables

Po nasazení nezapomeňte nastavit environment variables:

### Ve Vercel:
1. Project Settings → Environment Variables
2. Přidejte:
```
NEXT_PUBLIC_SITE_URL=https://vinoteka-dionys.vercel.app
# Později přidáte:
DATABASE_URL=...
JWT_SECRET=...
```

---

## Checklist před nasazením

- [ ] Zkontrolovat, že `npm run build` funguje lokálně
- [ ] Nastavit správné URL v kódu (ne localhost)
- [ ] Přidat .gitignore soubor:
```
node_modules/
.next/
.env.local
.DS_Store
*.log
```
- [ ] Vytvořit README.md s popisem projektu
- [ ] Push na GitHub
- [ ] Nasadit na Vercel/Netlify

---

## Po nasazení

1. **Testování:**
   - Otestujte všechny stránky
   - Zkontrolujte na mobilu i desktopu
   - Ověřte, že obrázky fungují

2. **Google Analytics (volitelné):**
   - Přidat tracking pro sledování návštěvnosti

3. **Google Search Console:**
   - Přidat web pro SEO
   - Odeslat sitemap

4. **Monitorování:**
   - Vercel poskytuje analytics zdarma
   - Sledujte rychlost webu

---

## Časté problémy a řešení

### "Module not found" při buildu
```bash
npm install
rm -rf .next
npm run build
```

### Obrázky z Unsplash se nenačítají
- Jsou již správně nakonfigurovány v `next.config.ts`

### 404 chyba po nasazení
- Zkontrolujte, že máte všechny stránky správně v `app/` složce

---

## Aktualizace webu

Jakmile je web nasazený na Vercel/Netlify:

1. Udělejte změny v kódu
2. Commit:
   ```bash
   git add .
   git commit -m "Popis změn"
   git push
   ```
3. Vercel/Netlify automaticky nasadí novou verzi

---

## Doporučený postup (krok za krokem)

1. **TEĎKA - Bez databáze:**
   - Nasadit na Vercel
   - Získat živý web

2. **POZDĚJI - S backendem:**
   - Implementovat backend API
   - Přidat PostgreSQL databázi (Vercel + Supabase nebo Railway)
   - Nastavit environment variables

3. **BUDOUCNOST - E-shop:**
   - Integrovat platební bránu (Stripe, GoPay)
   - Přidat správu objednávek

---

## Kontakt a podpora

- Vercel dokumentace: https://vercel.com/docs
- Next.js dokumentace: https://nextjs.org/docs
- Discord komunita Next.js: https://nextjs.org/discord

**Odhadovaný čas nasazení:** 10-15 minut ⚡
