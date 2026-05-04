# Neeshu Tomar — Portfolio Website

A fully-loaded personal portfolio for **Neeshu Tomar**, electronics researcher seeking PhD positions globally.

**Features:**
- 6 fully animated themes (Neon, Nothing OS, Elegant, Classic, Glass, Arcade)
- LLM chatbot (`gpt-oss-120b` via HuggingFace) trained on Neeshu's full research profile
- Hamburger menu with hidden theme switcher
- Interactive publications timeline with clickable DOI links
- Three.js particle universe + per-theme animated backgrounds
- Profile photo swaps with theme (6 placeholder SVGs)
- Contact form with Supabase storage
- Admin panel at `/admin` to view chats + contact submissions
- Resume download wired in 3 places

---

# 🚀 Complete Deployment Guide (zero terminal commands needed)

You'll need accounts on these 4 free services. **Total time: ~15 minutes.**

## Step 1 — Create a HuggingFace account & get LLM token (3 min)

1. Go to **https://huggingface.co** → click "Sign Up" (free)
2. Verify your email
3. Click your profile pic (top right) → **Settings** → **Access Tokens**
4. Click **"+ Create new token"**
   - Name: `neeshu-portfolio`
   - Type: **Read**
5. Click **Create token**
6. **Copy the token** (starts with `hf_...`) — save it somewhere, you'll need it in step 5

⚠️ The token is shown only once. If you lose it, just create a new one.

## Step 2 — Create Supabase project (5 min)

1. Go to **https://supabase.com** → click "Start your project" → sign in with GitHub
2. Click **"New Project"**
   - Name: `neeshu-portfolio`
   - Database Password: anything you like (you won't need it again — Supabase saves it)
   - Region: pick the closest to India (e.g., Mumbai)
   - Plan: **Free**
3. Click **Create new project** — wait ~2 minutes for provisioning
4. Once ready, click **SQL Editor** in the left sidebar
5. Click **+ New query**
6. Open the `supabase-schema.sql` file from the project zip in any text editor (Notepad works)
7. Copy ALL its contents → paste into the Supabase SQL editor
8. Click **Run** (bottom right)
9. You should see "Success. No rows returned" — tables are created
10. In the left sidebar, click the gear icon (**Project Settings**) → **API**
11. Copy these two values, save them somewhere:
    - **Project URL** (looks like `https://xxxxx.supabase.co`)
    - **service_role secret** (the long `eyJ...` one — NOT the anon key)

## Step 3 — Push the project to GitHub (3 min)

1. **Unzip** the `neeshu-portfolio.zip` file you have
2. Go to **https://github.com/new** (sign up if you haven't)
3. Repository name: `neeshu-portfolio`
4. Set to **Public**
5. ⚠️ **Don't check** "Add a README", ".gitignore", or any other option — leave all empty
6. Click **Create repository**
7. On the empty repo page, click the blue **"uploading an existing file"** link
8. Open your unzipped `neeshu-portfolio` folder. **Go INSIDE the folder** and select all the contents — `src`, `public`, `package.json`, `README.md`, etc. (NOT the wrapper folder itself)
9. Drag everything onto the GitHub upload page
10. Wait for upload to finish (~30 seconds)
11. Scroll down → commit message: `Initial commit` → click **Commit changes**

## Step 4 — Deploy on Vercel (5 min)

1. Go to **https://vercel.com** → sign in with GitHub
2. Click **"Add New..."** → **"Project"**
3. Find your `neeshu-portfolio` repo → click **Import**
4. **Don't click Deploy yet** — first scroll to **"Environment Variables"** and add these 6 entries one by one:

| Key | Value |
|-----|-------|
| `HF_TOKEN` | Your HuggingFace token from Step 1 (starts with `hf_`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL from Step 2 (`https://xxxxx.supabase.co`) |
| `SUPABASE_SERVICE_ROLE_KEY` | service_role secret from Step 2 (long `eyJ...`) |
| `ADMIN_USERNAME` | `neeshu103` |
| `ADMIN_PASSWORD_HASH` | `03d260813c5b3e7d0744f8b7eecbf7ce16c6253c7e073b87869f9d4fa1bb66d6` |
| `JWT_SECRET` | `UNxc9Dgq7ZZk8mtAkf8CpyOG4PM8Knie4nPFrPUzuvIUuiOrX+qiAuZyrzG10Zpj` |

For each one: type the **Key** in the left field, paste the **Value** in the right field, click **Add**.

5. Once all 6 are added, click **Deploy**
6. Wait ~60 seconds for the build to finish
7. Site is live! Vercel gives you a URL like `https://neeshu-portfolio.vercel.app`

---

# 🔑 Your Admin Login

After deployment, your admin panel is at:

**`https://your-site.vercel.app/admin`**

| Field | Value |
|-------|-------|
| Username | `neeshu103` |
| Password | `neeshu103` |

The admin panel shows you:
- Every contact form submission
- Every chatbot conversation (so you can see what visitors / professors are asking)

⚠️ **The password and JWT_SECRET above are real working values, ready to use as-is.** If you want to change the password later, see "Changing the Password" at the bottom of this README.

---

# 🔄 What to do AFTER it's live

### 1. Replace placeholder profile photos
- 6 placeholder SVGs are at `public/images/neeshu-1.svg` through `neeshu-6.svg` (each theme uses a different one)
- To replace: in your GitHub repo, navigate to `public/images/`, click any file, click **"Edit"** (pencil icon at top right) → drag-replace, OR delete + upload new file with same name
- **Use square images** (~600×600 works best). If using JPG/PNG, you'll also need to update the file extension references in:
  - `src/components/Menu.tsx` (in `themeToImage` map)
  - `src/components/ClientEffects.tsx` (in `themeToImage` map)
  - `src/app/page.tsx` (the hero `backgroundImage` line)
- Vercel auto-redeploys on commit

### 2. Replace certification PDFs (when you have them)
Upload PDFs to `public/files/` with these exact filenames:
- `Neeshu_ISWDP_Advanced_Certificate.pdf`
- `Neeshu_Verilog_FPGA_Certificate.pdf`

The download buttons are already wired to these names.

### 3. Update certification verify links (when you have them)
Currently they point to `https://github.com/` as placeholder. Update in `src/app/page.tsx` — search for `cert-card` blocks and replace the verify URLs.

### 4. Update the resume
Replace `public/files/Neeshu-Tomar-Resume.pdf` with the new version (keep the same filename). Vercel auto-redeploys on commit.

---

# 📁 What's Inside

```
neeshu-portfolio/
├── public/
│   ├── files/Neeshu-Tomar-Resume.pdf
│   └── images/neeshu-{1..6}.svg            # placeholder photos
├── src/
│   ├── app/
│   │   ├── api/{chat,contact,admin,auth}/  # backend endpoints
│   │   ├── admin/page.tsx                  # admin dashboard
│   │   ├── login/page.tsx                  # admin login
│   │   ├── globals.css                     # 6-theme CSS (~1900 lines)
│   │   ├── layout.tsx
│   │   └── page.tsx                        # main page
│   ├── components/
│   │   ├── Chatbot.tsx                     # LLM chat UI
│   │   ├── ClientEffects.tsx               # cursor, typewriter, reveal
│   │   ├── ContactForm.tsx
│   │   ├── Menu.tsx                        # hamburger + theme dropdown
│   │   ├── ParticleUniverse.tsx            # Three.js hero
│   │   ├── PublicationsTimeline.tsx
│   │   └── ThemeBackground.tsx             # per-theme animated canvas
│   └── lib/
│       ├── auth.ts                         # SHA-256 + JWT
│       ├── hf.ts                           # LLM client + Neeshu's bio
│       └── supabase.ts                     # Supabase client
├── .env.example
├── README.md (this file)
├── supabase-schema.sql                     # Supabase DB schema
└── package.json
```

---

# 🎨 The 6 Themes

User picks via the hamburger menu (top-right). Choice persists across sessions.

| ID | Name | Vibe |
|----|------|------|
| `neon` (default) | Neon Cyberpunk | Cyan/magenta on deep space |
| `nothing` | Nothing OS | Black + red dot-matrix |
| `elegant` | Elegant Editorial | Gold on charcoal serif |
| `classic` | Classic Newspaper | Sepia/tan academic poster |
| `glass` | Glassmorphism | Frosted blue/pink bubbles |
| `game` | Arcade | Pixel grid, neon stars |

---

# 🤖 The Chatbot

Powered by HuggingFace's `openai/gpt-oss-120b`. Neeshu's full research profile lives in `src/lib/hf.ts` as the LLM's system prompt.

To update what the AI knows about Neeshu: edit `NEESHU_SYSTEM_PROMPT` in `src/lib/hf.ts`.

Every chat is logged to Supabase `portfolio_chats` table — view at `/admin`.

⚠️ **First request after idle takes 15-20 seconds** (model cold-start). Subsequent requests are fast.

---

# 🔐 Changing the Password (optional)

If you ever want to change the password from `neeshu103` to something else:

1. Pick your new password
2. Go to **https://emn178.github.io/online-tools/sha256.html** (any free SHA-256 tool)
3. Type your new password → copy the resulting hash
4. Go to Vercel → your project → **Settings** → **Environment Variables**
5. Edit `ADMIN_PASSWORD_HASH` → paste the new hash → save
6. Vercel will redeploy automatically

That's it. No bcrypt, no terminal commands needed.

---

# 📜 License

Personal portfolio — © 2026 Neeshu Tomar. All circuits reserved.
