# 🚀 Trading Signals Pro

Një aplikacion i avancuar për sinjalet e tregtimit kripto me dashboard admin të fuqishëm dhe qimet real-time.

## ✨ Karakteristikat

- 📊 Dashboard administratori me qimet në kohë reale
- 📈 Qimet live për kriptovalutat kryesore (BTC, ETH, SOL, ADA, XRP, DOT)
- 🔐 Autentifikimi i sigurt me login
- 💻 Interface moderne dhe responsive
- ⚡ Ndërtuar me Next.js 16 dhe React 18
- 🎨 Styling i modernizuar
- 🔄 Auto-refresh çdo 5 sekonda

## 🛠️ Teknologjitë

- **Next.js 16.2.6** - React framework
- **React 18** - UI library
- **TypeScript** - Type safety
- **SWR** - Data fetching me cache
- **CoinGecko API** - Real-time crypto prices (Free)
- **Tailwind CSS** - Styling (optional)

## 📋 Faqet

### Faqja Bazë (`/`)
- Prezantimi i aplikacionit
- Link në Admin Dashboard
- Statistika të shpejta

### Admin Login (`/admin/login`)
- Login form i sigurt
- Kredenciale: `admin` / `admin123`
- Error handling

### Admin Dashboard (`/admin`)
- Qimet real-time për 6 kriptovaluta kryesore
- Ndryshimet 24h me ngjyra (green/red)
- Auto-refresh çdo 5 sekonda
- Logout button
- Protected route (kërkon login)

## 🚀 Instalimi dhe Ekzekutimi

### Përgatitja

```bash
# Klono repository-n
git clone https://github.com/shefqetkrasniqi1987-svg/trading-app.git
cd trading-app

# Instalo paketat
npm install
```

### Zhvilluesi

```bash
# Nis serverin e zhvillimit
npm run dev
```

Aplikacioni do të jetë i disponueshëm në:
- **Local**: http://localhost:3000
- **Network**: http://192.168.x.x:3000 (optional)

### Produksion

```bash
# Ndërto aplikacionin
npm run build

# Nis serverin e produksionit
npm start
```

## 📁 Struktura e Projektit

```
trading-app/
├── app/
│   ├── page.tsx              # Faqja bazë
│   ├── layout.tsx            # Layout kryesore
│   └── admin/
│       ├── page.tsx          # Admin dashboard me qimet
│       └── login/
│           └── page.tsx      # Admin login
├── package.json
├── tsconfig.json
├── next.config.js
├── .gitignore
├── .eslintrc.json
└── README.md
```

## 🔐 Kredenciale të Testimit

**Username**: `admin`  
**Password**: `admin123`

⚠️ **Shënim**: Këto janë kredenciale testimi. Në produksion, përdor një sistem autentifikimi më të sigurt!

## 📊 API të Përdorura

### CoinGecko (Free)
- **Endpoint**: `https://api.coingecko.com/api/v3`
- **Përparësi**: 
  - ✅ Falas
  - ✅ Nuk kërkon API key
  - ✅ Qimet real-time
  - ✅ 5000+ requests/muaj

### Kriptovalutat e Mbështetjes
- Bitcoin (BTC)
- Ethereum (ETH)
- Solana (SOL)
- Cardano (ADA)
- Ripple (XRP)
- Polkadot (DOT)

## 🌐 Deploying në Vercel

### 1. Push në GitHub
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Shko në Vercel.com
- Kliko "New Project"
- Zgjedh repository `trading-app`
- Deploy automatikisht

### 3. Acceso në:
```
https://trading-app-your-username.vercel.app
```

## 🔄 Auto-Refresh

Dashboard-i përditësohet çdo 5 sekonda:
- Qimet real-time
- Ndryshimet përqindjeje
- Data e përditësimit të fundit

## 📝 Skenarë të Ardhshëm

- [ ] Integrimi me Binance API për më shumë të dhëna
- [ ] Historical charts
- [ ] Notifikime push për ndryshime të mëdha
- [ ] Database për ruajtjen e sinjaleve
- [ ] Export raportesh
- [ ] Tema e zezë/e ndritshme
- [ ] Multi-language support
- [ ] Mobile app

## 🐛 Troubleshooting

### "Port 3000 is already in use"
```bash
# Linux/Mac
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### "Module not found"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📞 Suporta

Për pyetje ose probleme, preje të hap një issue në repository.

## 📄 Licenca

MIT License - shih fajlin LICENSE për detajet.

---

**Zhvilluar me ❤️ duke përdorur Next.js 16**

🚀 Gati për të filluar? Ekzekuto `npm run dev`!
