# LinkedINspiración 🚀

Convierte cualquier tontería en un post motivacional de LinkedIn. Sátira pura.

## Setup (5 minutos)

### 1. API Key de Gemini (gratis)
Ve a [aistudio.google.com/apikey](https://aistudio.google.com/apikey) → Create API key → copia la key.

### 2. Instala y configura
```bash
npm install
```
Abre `.env.local` y reemplaza `tu_api_key_aqui` con tu key real.

### 3. Corre en local
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000)

## Deploy a Vercel (5 minutos)

```bash
# Opción A: CLI
npm i -g vercel
vercel

# Opción B: GitHub
# 1. Sube el repo a GitHub
# 2. Ve a vercel.com → Import Project → selecciona el repo
# 3. Agrega la variable de entorno GEMINI_API_KEY
# 4. Deploy
```

**Importante**: En Vercel, ve a Settings → Environment Variables y agrega:
- Key: `GEMINI_API_KEY`
- Value: tu key de Gemini

## Estructura
```
linkedinspiracion/
├── app/
│   ├── api/generate/route.js   # Backend: llama a Gemini (key segura)
│   ├── globals.css
│   ├── layout.js               # SEO + metadata
│   └── page.js                 # UI principal
├── components/
│   ├── LinkedInCard.js          # Card estilo LinkedIn (para screenshots)
│   └── ShareButtons.js          # Compartir en Twitter/WhatsApp/Copiar
├── .env.local                   # API key (no se sube a git)
└── package.json
```

## Costo de operación
- Hosting: $0 (Vercel free tier)
- IA: $0 (Gemini free tier)
- Dominio: ~$10/año (opcional pero recomendado)

## Ideas para monetizar después
- Estilos premium (más tipos de cringe)
- Remover "watermark" del resultado
- API para bots de Twitter/Discord
- Versión en inglés (mercado más grande)

## Estrategia de lanzamiento
1. Comparte en Twitter con un ejemplo gracioso
2. Publica en subreddits de humor/LinkedIn
3. Manda a grupos de WhatsApp (efecto cadena)
4. El producto se viraliza solo si es gracioso
