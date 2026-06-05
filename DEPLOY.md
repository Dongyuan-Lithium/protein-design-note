# Publishing to GitHub Pages

The local git repo is already initialized and committed. Follow these steps once.

## 1. Create the public repository on GitHub

Go to <https://github.com/new> and create a **public** repo (no README/.gitignore —
this folder already has them). Suggested name: `protein-design-notes`.

## 2. Connect this folder and push

Replace `<repo-name>` with what you chose, then run:

```bash
cd /Users/lidongyuan/Protein_Design_Website
git remote add origin https://github.com/Dongyuan-Lithium/<repo-name>.git
git branch -M main
git push -u origin main
```

## 3. Enable GitHub Pages

1. On GitHub, open the repo → **Settings** → **Pages**.
2. Under **Build and deployment** → **Source**, pick **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)**. Click **Save**.
4. Wait ~1 minute. Your site will be live at:

   `https://Dongyuan-Lithium.github.io/<repo-name>/`

## 4. (Optional) Show a GitHub link in the banner

Edit `notes.json` and set `"repo"` to your repository URL, e.g.:

```json
"repo": "https://github.com/Dongyuan-Lithium/protein-design-notes"
```

## Updating the site later

Every push to `main` redeploys automatically:

```bash
git add -A
git commit -m "Add new notes"
git push
```
