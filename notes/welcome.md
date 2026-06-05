# Welcome 👋

This is my personal notebook for **protein design** — a place to collect and organize
everything I'm learning as I get started in the lab.

The site is intentionally simple: a sidebar of notes on the left, the note you're
reading on the right, and a light/dark toggle up top (it defaults to dark).

## How this notebook works

Each note is a Markdown file in the `notes/` folder, listed in `notes.json`. That means
adding a new note is just two small steps:

1. Drop a new `.md` file into `notes/`.
2. Add one line to `notes.json` pointing at it.

That's it — refresh and it shows up in the sidebar.

## What goes here

- Core concepts (protein structure, folding, the design problem)
- Tools and methods I'm learning
- Paper summaries and takeaways
- Anything else worth remembering

> This page is just a placeholder. Once I send the content I've gathered, it'll be
> organized into proper notes here.

## A quick formatting demo

Math renders nicely, e.g. the Boltzmann weighting of a conformation:

$$ P_i = \frac{e^{-E_i / k_B T}}{\sum_j e^{-E_j / k_B T}} $$

Code blocks are highlighted too:

```python
from Bio.PDB import PDBParser

parser = PDBParser(QUIET=True)
structure = parser.get_structure("example", "1abc.pdb")
print([chain.id for chain in structure.get_chains()])
```

| Element | Why it matters |
| ------- | -------------- |
| Sequence | Determines the fold |
| Structure | Determines the function |
| Dynamics | Determines the mechanism |
