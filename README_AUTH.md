# Backend a Autentizace - Implementováno! ✅

Backend s databází a autentizací je **plně funkční**! 🎉

## Co je implementováno

### ✅ Databáze (SQLite + Prisma)
- **Tabulka User**: id, email, name, password, timestamps
- **Tabulka Order**: připraveno pro budoucí e-shop
- **Prisma ORM**: pro snadné dotazy do databáze
- **Automatické migrace**: databázové změny se snadno aplikují

### ✅ API Routes
- `POST /api/auth/register` - Registrace nového uživatele
- `POST /api/auth/login` - Přihlášení uživatele
- `GET /api/auth/me` - Získání aktuálního uživatele

### ✅ Autentizace
- **Bcrypt**: hash hesel (bezpečné ukládání)
- **JWT**: autentizační tokeny (7 dní platnost)
- **Session persistence**: uživatel zůstane přihlášený i po obnovení stránky

### ✅ Frontend integrace
- `AuthContext`: globální stav přihlášení
- Přihlašovací formulář s validací a chybovými hláškami
- Registrační formulář s validací hesla
- Navigace zobrazuje jméno uživatele po přihlášení
- Tlačítko "Odhlásit se"

---

## Jak otestovat

### 1. Spustit dev server (už běží)
```bash
cd vinarna
npm run dev
```

Server běží na: **http://localhost:3000**

### 2. Registrace nového uživatele
1. Klikněte na "Registrace" v menu
2. Vyplňte formulář:
   - Jméno: Jan Novák
   - Email: jan@example.com
   - Heslo: test123 (minimálně 6 znaků)
   - Potvrzení hesla: test123
3. Klikněte "Zaregistrovat se"
4. ✅ Budete automaticky přihlášeni a přesměrováni na domovskou stránku
5. V menu se zobrazí: "Ahoj, Jan Novák!" a tlačítko "Odhlásit se"

### 3. Odhlášení
1. Klikněte na "Odhlásit se" v menu
2. ✅ Budete odhlášeni a menu se vrátí k "Přihlásit se" / "Registrace"

### 4. Přihlášení
1. Klikněte na "Přihlásit se" v menu
2. Zadejte email a heslo
3. Klikněte "Přihlásit se"
4. ✅ Budete přihlášeni

### 5. Session persistence
1. Po přihlášení obnovte stránku (F5)
2. ✅ Zůstanete přihlášeni! Token je uložen v localStorage

---

## Struktura souborů

```
vinarna/
├── prisma/
│   ├── schema.prisma           # Databázové schema
│   ├── dev.db                  # SQLite databáze
│   └── migrations/             # Databázové migrace
│
├── app/
│   ├── api/auth/
│   │   ├── register/route.ts  # API registrace
│   │   ├── login/route.ts     # API přihlášení
│   │   └── me/route.ts        # API ověření tokenu
│   │
│   ├── prihlaseni/page.tsx    # Přihlašovací stránka
│   └── registrace/page.tsx    # Registrační stránka
│
├── components/
│   ├── Navigation.tsx         # Navigace s auth stavy
│   └── Providers.tsx          # AuthProvider wrapper
│
└── lib/
    ├── AuthContext.tsx        # Auth context s hooks
    └── prisma.ts              # Prisma client singleton
```

---

## Databáze

### Kde je databáze?
`prisma/dev.db` - SQLite soubor

### Jak zobrazit data v databázi?

**Prisma Studio** (grafické rozhraní):
```bash
cd vinarna
npx prisma studio
```
Otevře se na http://localhost:5555

### Jak resetovat databázi?
```bash
cd vinarna
npx prisma migrate reset
```

---

## Bezpečnost

✅ **Hesla jsou hashována** pomocí bcryptjs
✅ **JWT tokeny** s expirací 7 dní
✅ **Email validace** - musí být unikátní
✅ **Password validace** - minimálně 6 znaků
✅ **Bez SQL injection** - používáme Prisma ORM
✅ **HTTPS ready** - funguje s SSL certifikáty

⚠️ **Pro produkci:**
- Změňte `JWT_SECRET` v `.env` souboru
- Migrujte na PostgreSQL (doporučeno)
- Přidejte rate limiting
- Implementujte email verifikaci

---

## Environment Variables

Vytvořte soubor `.env.local`:

```env
# Database
DATABASE_URL="file:./dev.db"

# JWT Secret (změňte pro produkci!)
JWT_SECRET="your-super-secret-key-change-in-production"
```

---

## Další kroky

### Nyní můžete:
1. ✅ Testovat registraci a přihlášení
2. ✅ Vytvořit více uživatelských účtů
3. ✅ Implementovat "Můj účet" stránku
4. ✅ Přidat reset hesla
5. ✅ Přidat OAuth (Google, Facebook)

### Pro produkci:
1. Nasadit na Vercel
2. Připojit PostgreSQL databázi (např. Supabase)
3. Nastavit environment variables ve Vercel
4. Připravit e-shop funkcionalitu

Návod na nasazení: **DEPLOYMENT.md**

---

## Troubleshooting

### "Přihlášení selhalo"
- Zkontrolujte, že server běží
- Otevřete browser console (F12) a podívejte se na chyby
- Zkontrolujte, že email existuje v databázi

### "Registrace selhala - email již existuje"
- Tento email už je registrovaný
- Použijte jiný email nebo se přihlaste

### Database problémy
```bash
# Resetovat databázi
npx prisma migrate reset

# Znovu vygenerovat Prisma Client
npx prisma generate
```

---

## Databázové dotazy (příklady)

### Zobrazit všechny uživatele
```typescript
const users = await prisma.user.findMany({
  select: {
    id: true,
    name: true,
    email: true,
    createdAt: true,
  },
});
```

### Najít uživatele podle emailu
```typescript
const user = await prisma.user.findUnique({
  where: { email: "jan@example.com" },
});
```

### Vytvořit objednávku (připraveno pro e-shop)
```typescript
const order = await prisma.order.create({
  data: {
    userId: user.id,
    items: JSON.stringify([{ name: "Víno XY", qty: 2, price: 250 }]),
    total: 500,
    status: "pending",
  },
});
```

---

**Databáze a backend jsou nyní plně funkční! 🚀**

Můžete začít testovat nebo pokračovat s implementací dalších funkcí!
