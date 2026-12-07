# N5 Mall — shared starter

Open `index.html` in a browser. HTML and CSS only. The mall illustration is the only AI-generated visual; the layout and links are HTML/CSS. The image is cropped from the approved mockup, and the entrance name is overlaid with HTML text.

## Team folders
Each member owns only one folder. There are no department pages, CSS files or content yet. `.gitkeep` is an empty marker so Git tracks the folder.

| Folder | Required filenames |
|---|---|
| `departments/fashion/` | `clothing.html`, `shoes-bags.html`, `jewelry.html` |
| `departments/beauty/` | `makeup.html`, `skincare.html`, `perfumes.html` |
| `departments/dining/` | `restaurants.html`, `cafes.html`, `desserts.html` |
| `departments/technology/` | `mobiles.html`, `computers.html`, `gaming.html` |
| `departments/entertainment/` | `cinema.html`, `arcade.html`, `bowling.html` |

## Integration
- The shared pages and `assets/css/shared.css` belong to the project lead.
- Each member creates her own HTML files, local `style.css` and images in her folder. Link the shared stylesheet with `../../assets/css/shared.css`. Use `../../index.html`, `../../directory.html`, etc. for shared navigation.
- The directory currently shows planned pages as Coming soon, not broken links. Once a page is merged, the lead should replace the corresponding span with an anchor to `departments/<folder>/<file>.html` and remove Coming soon.
- Home map hotspots go to the relevant directory section. Hover or keyboard focus previews its three sections. Category photos are supplied by the team.
- The contact form is a static demonstration; nothing is sent.

## GitHub
Create one repository and upload the contents of this folder (including hidden `.gitkeep` files). Invite the team as collaborators. Each member clones the repository, then creates her own branch, for example:

```sh
git switch -c feature/fashion
# work on your own files
git add departments/fashion/
git commit -m "Build fashion pages"
git push -u origin feature/fashion
```
Open a pull request to main and ask the lead to review. Avoid editing shared files. For GitHub Pages, deploy main / root when available. No backend or JavaScript required.
