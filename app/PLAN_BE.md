# Plán implementace Backend a Databáze

## 1. Backend (Node.js + Express nebo Next.js API Routes)

### Možnost A: Next.js API Routes (doporučeno)
- Použít vestavěné API routes v Next.js
- Vytvoření endpointů v `app/api/`:
  - `/api/auth/register` - registrace uživatele
  - `/api/auth/login` - přihlášení
  - `/api/auth/logout` - odhlášení
  - `/api/auth/me` - získání aktuálního uživatele

### Možnost B: Samostatný Express server
- Vytvořit složku `backend/`
- Express.js server
- CORS konfigurace pro komunikaci s frontendem

## 2. Databáze

### Možnost A: PostgreSQL (doporučeno pro produkci)
- Relační databáze
- Dobře strukturovaná
- Výborná podpora v hostingu službách

### Možnost B: MongoDB
- NoSQL databáze
- Jednodušší pro rychlý vývoj
- Atlas poskytuje free tier

### Možnost C: SQLite (pro vývoj)
- Jednoduchá lokální databáze
- Snadné nastavení
- Později migrovat na PostgreSQL

## 3. ORM/Database Tool

### Prisma (doporučeno)
```bash
npm install prisma @prisma/client
npx prisma init
```

Schéma pro uživatele:
```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Pro budoucnost e-shop
  orders    Order[]
}

model Order {
  id        String   @id @default(uuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  items     Json
  total     Float
  status    String
  createdAt DateTime @default(now())
}
```

## 4. Autentizace

### JWT (JSON Web Tokens)
```bash
npm install jsonwebtoken bcryptjs
```

- Hash hesel pomocí bcrypt
- Generování JWT tokenů při přihlášení
- Middleware pro ověření tokenů

### Nebo použít Next-Auth
```bash
npm install next-auth
```

## 5. Deployment (Nasazení)

### Možnost A: Vercel (nejjednodušší pro Next.js)
- Free tier dostačující pro začátek
- Automatické deployments z GitHub
- Podpora Next.js API routes
- Potřeba externí databáze (Supabase, PlanetScale, Railway)

### Možnost B: Railway
- Free tier s $5 credit/měsíc
- Podpora PostgreSQL databáze
- Jednoduchý deployment

### Možnost C: DigitalOcean
- $5/měsíc droplet
- Plná kontrola
- Více manuální práce

### Možnost D: Netlify + Supabase
- Netlify pro frontend
- Supabase pro backend + databázi
- Free tier pro oba

## 6. Kroky k implementaci

1. **Nastavení databáze**
   ```bash
   npm install prisma @prisma/client
   npx prisma init
   ```

2. **Vytvoření API endpointů**
   - Vytvořit `/app/api/auth/register/route.ts`
   - Vytvořit `/app/api/auth/login/route.ts`

3. **Implementace autentizace**
   - Nainstalovat bcryptjs a jsonwebtoken
   - Hash hesel při registraci
   - Generování tokenů při přihlášení

4. **Propojení s frontendem**
   - Aktualizovat AuthContext
   - Volat API endpointy místo mock dat

5. **Deployment**
   - Push na GitHub
   - Propojit s Vercel
   - Nastavit environment variables
   - Připojit databázi

## 7. Environment Variables (.env.local)

```env
DATABASE_URL="postgresql://..."
JWT_SECRET="your-secret-key"
NEXTAUTH_SECRET="another-secret"
NEXTAUTH_URL="http://localhost:3000"
```

## Další kroky po implementaci BE

- Email verifikace
- Reset hesla
- OAuth (Google, Facebook)
- Admin panel
- E-shop funkcionalita (košík, platby, objednávky)
