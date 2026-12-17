# 🎄 Cambrian College IoT Data Analytics Holiday Card 2026

Instructor: Jupsimar Singh

An animated holiday card for **Cambrian College IoT students (2026)**, used as an in-class activity. It's built with plain HTML, CSS, and JavaScript. It has no frameworks or build tools, and you can host it free on **GitHub Pages**.

**Features**

- ❄️ Falling snow and 🎉 a confetti burst, both drawn on an HTML `<canvas>`
- 💡 Twinkling string lights and a shimmering gradient headline (CSS keyframes)
- 🎁 A wiggling gift box that opens to show the message
- 📡 Simulated live IoT sensor readings that update every 2 seconds
- 🟩 Contribution-graph squares that light up in holiday colors
- ♿ A **Pause animations** button, plus support for the `prefers-reduced-motion` setting. The gift is a real button, so you can open it with the keyboard.
- 🎨 GitHub-style design: Primer colors, the Mona Sans font, and GitHub button styles

## 📁 Project structure

| File | What it does |
|---|---|
| `index.html` | Page structure (the card, gift, and footer links) |
| `styles.css` | Colors, layout, and CSS animations. The theme variables are at the top. |
| `script.js` | Card text (the `CARD` object at the top), simulated sensors, snow, confetti, lights, and the gift interaction |
| `Lesson.md` | A ready-to-teach web development lesson built around this card |

## 🚀 Publish your own copy on GitHub Pages

1. Click **Fork** (or **Use this template**) to copy this repository to your account.
2. In your copy, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Then choose the `main` branch and the `/ (root)` folder, and click **Save**.
4. Wait a minute or two. Your card will be live at `https://<your-username>.github.io/<repo-name>/`.

> 💡 If the repository is private, Pages requires a plan that supports private Pages. Otherwise, make the repository public.

## ✏️ Customize the card

### 1. Change the words (easiest)
Open `script.js` and edit the `CARD` object at the top:

```js
const CARD = {
  headline: "Happy Holidays,",
  recipient: "Ms. Rivera's Class!",          // who the card is for
  message: "Your message goes here…",
  stats: ["🚀 12 projects shipped", "🐛 300 bugs squashed"],
  signature: "— From Room 204",
  snowflakes: 120,                            // more or fewer flakes
  confettiOnOpen: true,
};
```

### 2. Change the colors
Open `styles.css` and edit the variables in the `:root` block. For example, set `--accent-red: #d62828;` to change the gift color, or change `--bg-top` and `--bg-bottom` for the background.

### 3. Change the animations
- **Snow speed:** in `script.js`, change `speed: Math.random() * 0.8 + 0.4` in `makeFlake`.
- **Twinkle speed:** in `styles.css`, change `1.8s` in `.lights li { animation: twinkle … }`.
- **Gift wiggle:** edit `@keyframes wiggle`.
- **Light colors:** edit `lightColors` in the `CARD` object.

## 🍎 Class activity
See **[Lesson.md](Lesson.md)** for the 45–60 minute IoT activity. Students fork the card, customize it, and publish it with GitHub Pages.

## 🎓 More from GitHub Education
- [GitHub Education](https://education.github.com/): free tools and benefits for teachers and students
- [GitHub Classroom](https://classroom.github.com/): manage assignments with GitHub
- [GitHub Skills](https://skills.github.com/): free, interactive courses

## Credits
- The GitHub mark is from [Octicons](https://github.com/primer/octicons) (MIT). The GitHub and GitHub Education names and logos are trademarks of GitHub, Inc.
- The font is [Mona Sans](https://github.com/github/mona-sans) (SIL Open Font License).

Happy holidays, and happy building! 💚

## ▶️ Run it in Codespaces

```bash
python3 -m http.server 8000
```

Then open port 8000 from the **Ports** tab and refresh after each save.
