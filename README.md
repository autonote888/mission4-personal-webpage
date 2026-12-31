# Yusuf Hambali - Personal Web Page

A web page that introduces me. It uses only HTML, CSS and JavaScript, with no libraries.

**Live site:** https://autonote888.github.io/mission4-personal-webpage/

## Features

- 6 sections: Hero, About, Skills, Projects, Contact and Footer
- Dark mode that stays the same after a reload
- Button to switch between English and Indonesian
- Layouts for mobile, tablet (768px) and desktop (1024px)
- Header color change, "go to top" button and scroll animation
- Contact form that checks empty fields and the email format (practice only, it does not send email)
- Project cards loaded from the GitHub API, with loading, success, error and empty states

## Screenshots

### Desktop

![Desktop view of the page in light mode](images/screenshot-desktop.png)

### Mobile

![Mobile view of the page at 375px wide](images/screenshot-mobile.png)

### Dark mode

![Desktop view of the page in dark mode](images/screenshot-dark.png)

## Files

| File | What it does |
|---|---|
| `index.html` | Structure and text of the page |
| `css/style.css` | Colors, layout and responsive design |
| `js/main.js` | Menu, dark mode, scroll effects, form check and GitHub API |
| `js/indonesian.js` | Indonesian translations |
| `data/sample-repos.json` | Sample repositories for practice |
| `images/` | Profile photo and screenshots |

## How to run

Open the folder in VS Code, right-click `index.html` and select **Open with Live Server**.

To practice without the GitHub API, set `USE_SAMPLE_DATA` to `true` in `js/main.js`.

## How dark mode works

1. **Event:** When I click the 🌙 button, the page changes to dark mode.
2. **State:** The `theme` data changes from `light` to `dark`.
3. The data is saved in `localStorage`, so the browser remembers my choice.
4. **Screen update:** `renderTheme()` sets `data-theme="dark"`, and then CSS changes the colors of each part of the screen.
5. When I reload the page, it stays dark, because JavaScript reads the data from `localStorage` again.
