# Yusuf Hambali - Personal Web Page

A web page that introduces me. It uses only HTML, CSS and JavaScript, with no libraries.

**Live site:** https://autonote888.github.io/mission4-personal-webpage/

## Features

- 6 sections: Hero, About, Skills, Projects, Contact and Footer
- Dark mode that stays the same after a reload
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
| `data/sample-repos.json` | Sample repositories for practice |
| `images/` | Profile photo and screenshots |

## How to run

Open the folder in VS Code, right-click `index.html` and select **Open with Live Server**.

To practice without the GitHub API, set `USE_SAMPLE_DATA` to `true` in `js/main.js`.

## How dark mode works

TODO: write my own explanation (event, state, screen update).
