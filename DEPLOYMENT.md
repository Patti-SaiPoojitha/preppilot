# Deploying PrepPilot

Order: database and API key, then GitHub, Render (backend), Vercel (frontend), then connect the two.

## 1. Get your values
1. **Database:** create a project at https://neon.tech and copy the connection string (`postgresql://...?sslmode=require`).
2. **Gemini key:** create one at https://aistudio.google.com/apikey.
3. **Login secret:** any long random text (40+ characters). On a computer with Python:
   `python -c "import secrets; print(secrets.token_urlsafe(48))"`

Never put these in the code or on GitHub.

## 2. Upload to GitHub
1. Unzip the file.
2. On https://github.com/new create an empty **private** repository named `preppilot` (no README, no .gitignore).
3. Open a terminal inside the unzipped `preppilot` folder (the one containing `backend` and `frontend`):

```bash
git init
git add .
git commit -m "PrepPilot first version"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/preppilot.git
git push -u origin main
```
No terminal? Use GitHub Desktop: File > Add local repository > choose the folder > create repository > Publish.

## 3. Backend on Render
1. https://dashboard.render.com > **New > Web Service** > connect GitHub > pick `preppilot`.
2. Settings:

| Setting | Value |
|---|---|
| Root Directory | `backend` |
| Language | Python 3 |
| Build Command | `pip install -r requirements.txt` |
| Start Command | `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |
| Instance Type | Free |

3. Environment variables:

| Key | Value |
|---|---|
| `DATABASE_URL` | your Neon connection string |
| `GEMINI_API_KEY` | your Gemini key |
| `JWT_SECRET_KEY` | your random secret |
| `PYTHON_VERSION` | `3.12.3` |
| `APP_TIMEZONE` | `Asia/Kolkata` |

4. Click **Deploy**. When it is live, open `https://YOUR-SERVICE.onrender.com/health`. You should see `{"status":"healthy"}`.
   Database tables are created automatically on first start.

## 4. Frontend on Vercel
1. https://vercel.com/new > import `preppilot`.
2. **Root Directory:** `frontend`. Framework preset: Vite (keep the default commands).
3. Environment variable: `VITE_API_BASE_URL` = your Render address, with no `/` at the end.
4. Click **Deploy** and copy your Vercel address.

## 5. Connect them
In Render > your service > Environment, add `FRONTEND_URL` = your Vercel address (example `https://preppilot.vercel.app`, no `/` at the end). Save and let it redeploy.

## 6. Test
Register, log in, upload a PDF resume, run a voice interview in Chrome or Edge (allow the microphone), and check the report and history.

## Troubleshooting
| Problem | What to do |
|---|---|
| First request is very slow | Free Render sleeps when idle. Wait about a minute. |
| Browser console shows a CORS error | `FRONTEND_URL` must exactly match the address in the browser. |
| Frontend calls `localhost` | Set `VITE_API_BASE_URL` on Vercel, then **Redeploy**. |
| Interview will not start | Check Render **Logs**. Usually the Gemini key, quota or model name (`GEMINI_MODEL`). |
| "Interview session not found" | The server restarted mid-interview. Start again. |
| Vercel build fails | Copy the error from the build log and share it. |

## Updating later
```bash
git add . && git commit -m "Describe the change" && git push
```
Render and Vercel redeploy automatically.

## Run on your computer (optional)
```bash
cd backend && pip install -r requirements.txt   # copy .env.example to .env and fill it in
uvicorn app.main:app --reload
cd frontend && npm install && npm run dev       # in a second terminal
```
For local use, `frontend/.env.example` copied to `.env.local` points to the local backend.
