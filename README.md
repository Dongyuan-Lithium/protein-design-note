# Protein Design Notes

A tiny, dark-by-default note-taking website for my protein design notes.
No build tools, no framework — just static HTML/CSS/JS that renders Markdown.
Hosted on GitHub Pages.

## Adding a note

1. Create a Markdown file in `notes/`, e.g. `notes/protein-folding.md`.
2. Add an entry to `notes.json`. You can group notes under sections:

```json
{
  "title": "Protein Design Notes",
  "repo": "https://github.com/Dongyuan-Lithium/<repo-name>",
  "notes": [
    {
      "section": "Fundamentals",
      "notes": [
        { "id": "folding", "title": "Protein Folding", "file": "notes/protein-folding.md" }
      ]
    }
  ]
}
```

- `id` is the URL hash (`#folding`) and must be unique.
- `file` is the path to the Markdown file.
- Top-level entries can be a `section` group (as above) or a single flat note
  `{ "id": "...", "title": "...", "file": "..." }`.

## Markdown features supported

- GitHub-flavored Markdown (tables, task lists, etc.)
- Syntax-highlighted code blocks
- Math via KaTeX: inline `$...$` and display `$$...$$`
- Auto heading anchors

## Preview locally

`fetch` is blocked when opening `index.html` directly from disk, so run a tiny server:

```bash
cd Protein_Design_Website
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy (GitHub Pages)

See `DEPLOY.md` for the exact steps.
