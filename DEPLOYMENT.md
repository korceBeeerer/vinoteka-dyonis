# Nasazení webu Vinotéka DIONYS

Web je čistě statický (žádný server ani databáze) a nasazuje se zdarma na **GitHub Pages**.
Platí se jen doména.

## Jak to funguje

Při každém `git push` do větve `main` workflow `.github/workflows/deploy.yml`
web sestaví (`npm run build` → složka `out/`) a nasadí na GitHub Pages.
Průběh je vidět na GitHubu v záložce **Actions**.

## 1. Zapnutí GitHub Pages (jednou)

1. Repozitář na GitHubu → **Settings → Pages**
2. **Source:** zvolit **GitHub Actions**
3. V záložce **Actions** spustit workflow „Nasazení na GitHub Pages“ znovu (nebo udělat push)
4. Web poběží na `https://korcebeeerer.github.io/vinoteka-dyonis/`

## 2. Koupě domény

- Ověřit dostupnost: https://www.nic.cz/whois/
- Koupit u registrátora (VEDOS/WEDOS, FORPSI, Active24, Webglobe…) – porovnat i **cenu prodloužení**
- Jako **držitele** uvést provozovatele vinotéky (firmu / OSVČ)
- Potvrdit e-mail od CZ.NIC

## 3. Připojení domény

1. **Ověřit doménu** (ochrana proti zneužití): profil na GitHubu → **Settings → Pages → Add a domain**,
   zadat `znojemnskymostik.cz` a u registrátora přidat TXT záznam, který GitHub ukáže
2. V repozitáři **Settings → Pages → Custom domain**: `www.znojemnskymostik.cz` → Save
3. U registrátora v DNS nastavit:

   | Typ   | Název | Hodnota                  |
   |-------|-------|--------------------------|
   | CNAME | www   | korcebeeerer.github.io   |
   | A     | @     | 185.199.108.153          |
   | A     | @     | 185.199.109.153          |
   | A     | @     | 185.199.110.153          |
   | A     | @     | 185.199.111.153          |

   (A záznamy zajistí přesměrování `znojemnskymostik.cz` → `www.znojemnskymostik.cz`.)
4. Počkat na propagaci DNS (až 24 h), pak v **Settings → Pages** zaškrtnout **Enforce HTTPS**
5. Workflow spustit znovu (Actions → Run workflow), aby se web sestavil bez cesty `/vinoteka-dyonis`

Podrobnosti: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Omezení

- GitHub Pages není určené pro e-shopy a weby „zaměřené hlavně na obchodní transakce“ –
  prezentační web je v pořádku, prodej by vyžadoval jiný hosting
- Bez serveru nejsou možné formuláře ani přihlašování (kontakt = telefon, e-mail, Facebook)
- Repozitář musí být veřejný (Pages pro soukromé repozitáře vyžaduje placený GitHub)
