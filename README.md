# Shady Launcher Website

Static, dependency-free website for **Shady Launcher** — an independent Windows
launcher for Minecraft: Java Edition.

The site is plain HTML, CSS, and JavaScript. It loads no external fonts, scripts,
images, analytics, or advertising. All styling and behaviour live in this folder,
so it works offline and on GitHub Pages without a build step.

---

## Public files (safe to publish)

| File | Purpose |
| --- | --- |
| `index.html` | Home page: hero, features, about, FAQ |
| `privacy.html` | Privacy policy |
| `404.html` | Custom GitHub Pages not-found page |
| `style.css` | All site styling |
| `script.js` | Navigation, reveal animations, GitHub-link handling |
| `assets/` | Favicon, touch icon, and social preview image |
| `.nojekyll` | Tells GitHub Pages to serve files without Jekyll processing |
| `README.md` | This publishing guide |
| `.gitignore` | Keeps private and operator-only material out of the repository |

## Never publish

These stay local. They are excluded by `.gitignore`, but do not drag the whole
folder into a browser upload either.

- `private-dashboard/` — authenticated local dashboard
- `backups/` — timestamped backups and QA artifacts
- `downloads/` — release ZIPs and the downloader binary
- `DEPLOYMENT_PREPARATION.md`, `DOWNLOADER_UPLOAD_CHECKLIST.md` — operator notes
- `LOCAL_VERIFICATION_REPORT.md` — local test report with machine-specific detail

If you publish with Git, `.gitignore` prevents these from being committed. Always
run `git status` before the first commit and confirm they are absent.

---

## Local preview

Open `index.html` directly in a browser for a quick check. For a more realistic
test (and to exercise the custom 404 page), serve the folder locally:

```powershell
# If Python is installed
python -m http.server 8000

# If Node.js is installed
npx serve .
```

Then open <http://localhost:8000/>.

A local HTTP server is optional. The site does not use `fetch`, modules, or
server-side code, so opening the file directly works too.

---

## Before publishing: set the GitHub URL

The GitHub buttons read a single constant near the top of `script.js`:

```js
var GITHUB_URL = "";
```

Replace it with the public repository URL once the repository exists:

```js
var GITHUB_URL = "https://github.com/<username>/<repository>";
```

Commit and push that change. While the constant is empty, the buttons do not send
visitors to a broken or unrelated page — they show a short notice that the
repository is not published yet.

---

## Publish with GitHub Pages

You can create the repository first and then push, or push and then enable Pages.
Do not create a public repository until you have approved that step yourself.

### Option A — GitHub Desktop (no command line)

1. Install GitHub Desktop and sign in.
2. **File → Add local repository** and select this website folder.
3. If prompted that the folder is not a repository, choose **create a repository**
   here. Name it something like `shady-launcher-website`. Do **not** initialize it
   with a README, license, or `.gitignore` — this folder already has files.
4. Open the **Changes** tab. Confirm that `private-dashboard/`, `backups/`,
   `downloads/`, and the operator documents are **not** listed.
5. Commit to `main`, then click **Publish repository**.
6. Choose public visibility only if you intend the site to be public. GitHub Pages
   for private repositories requires a paid plan.
7. On GitHub, open **Settings → Pages**.
8. Under **Build and deployment → Source**, choose **Deploy from a branch**.
9. Select branch **main** and folder **/ (root)**, then **Save**.
10. Wait for the deployment to finish, then open the URL GitHub shows.

### Option B — Git command line

Run these from this folder, replacing the placeholders:

```powershell
git init
git add .
git status
git commit -m "Add Shady Launcher website"
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

Then enable Pages in the repository:

1. **Settings → Pages**
2. **Source:** Deploy from a branch
3. **Branch:** `main` — **Folder:** `/ (root)`
4. **Save**

If you use an existing repository, do not overwrite its README or other files
without reviewing the diff first.

---

## Expected GitHub Pages URLs

| Repository type | URL |
| --- | --- |
| Project site, any repository name | `https://<username>.github.io/<repository>/` |
| User site, repository named `<username>.github.io` | `https://<username>.github.io/` |
| Custom domain (optional) | The domain configured in **Settings → Pages → Custom domain** |

The site uses **relative paths only** (`style.css`, `assets/favicon.svg`,
`privacy.html`, and so on), so it works at a repository subpath with no base-path
configuration. Do not change these paths to start with `/`, which would break
project-site hosting.

GitHub Pages serves `404.html` automatically for unknown paths.

---

## GitHub safety checklist

- [ ] Repository visibility approved by the owner before creation
- [ ] `git status` shows only the public allowlist
- [ ] No `.env`, credentials, tokens, local config, or secrets
- [ ] No `private-dashboard/`, `backups/`, `downloads/`, or operator notes
- [ ] `GITHUB_URL` set in `script.js`
- [ ] Pages source is `main` / `(root)`
- [ ] Deployment checked at the live URL
- [ ] No download link added unless a verified public release exists

---

## Content accuracy

The site reflects the current project as of **December 1, 2026**:

- Vanilla and Fabric are the verified loader paths.
- Forge, NeoForge, and Quilt are not complete and are labeled as unsupported.
- Microsoft sign-in is implemented with the official OAuth flow, but live sign-in
  is pending Minecraft Services app-registration approval.
- AI assistance is optional, disabled by default, and local-first.
- The site intentionally has **no download button**, because no new public release
  is being announced here.

Update the content if these facts change. Do not add claims that the launcher does
not support.

---

## Remaining owner-only steps

1. Approve repository creation and public visibility.
2. Create or select the GitHub repository.
3. Set `GITHUB_URL` in `script.js` and commit it.
4. Enable GitHub Pages (`main` / root).
5. Verify the live URL, navigation, and privacy page.
6. Optionally configure a custom domain (not done here; no DNS changes were made).
7. Have the privacy policy reviewed before each public release.

### After the final URL is known

Open Graph and Twitter preview images are currently relative paths. Some social
scrapers require absolute URLs. Once the Pages URL exists, update both pages:

```html
<meta property="og:url" content="https://<username>.github.io/<repository>/">
<meta property="og:image" content="https://<username>.github.io/<repository>/assets/og-image.png">
<meta name="twitter:image" content="https://<username>.github.io/<repository>/assets/og-image.png">
```

Adding `<link rel="canonical" href="https://<username>.github.io/<repository>/">`
is also recommended. These are the only URL-dependent tags in the site.

