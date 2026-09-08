# Karthika Vinod Portfolio

This ZIP is the complete GitHub Pages website.

## Files

- `index.html` — page structure
- `styles.css` — visual design
- `script.js` — loads your editable JSON content
- `content.json` — **the main file you edit**
- `assets/images/` — upload portfolio screenshots here
- `assets/favicon.svg` — browser icon

## Edit your portfolio

You usually only need to edit `content.json`.

You can update:
- headline and intro
- stats
- portfolio section titles
- banner text
- portfolio descriptions
- About section
- experience
- skills/tools
- contact information

### Add a real image to a portfolio card

Upload an image into:

`assets/images/`

Example:

`assets/images/ai-security-campaign.jpg`

Then in `content.json`, change:

```json
"image": ""
```

to:

```json
"image": "assets/images/ai-security-campaign.jpg"
```

If the image field is empty, the designed banner placeholder will show instead.

## Publish to GitHub Pages

1. Unzip this folder.
2. Upload **all files and folders inside it** to the root of your GitHub repository.
3. Make sure `index.html` and `content.json` sit at repository root.
4. Go to **Settings → Pages**.
5. Choose **Deploy from a branch**.
6. Select `main` and `/ (root)`.
7. Save.

## Update later directly on GitHub

Open `content.json` in the GitHub repository, click the pencil icon, edit the text, and commit your change.

GitHub Pages will redeploy automatically.

## Important

Because the page loads `content.json` using JavaScript, simply double-clicking `index.html` on your computer may show a loading error. This is a browser security limitation, not a site problem.

Preview it using:
- GitHub Pages, or
- VS Code with Live Server.
