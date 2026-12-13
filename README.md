# Pennywise — Personal Expense Tracker

A responsive personal finance tracker built with **HTML, CSS and vanilla JavaScript**. It helps users record income and expenses and see their current balance.

## Features
- Add income and expense transactions
- Categorise entries and choose a date
- Automatically calculate total income, expenses and balance
- View recent transactions and delete entries
- Save entries in the browser using `localStorage`
- Responsive layout for desktop and mobile
- Indian Rupee (INR) currency formatting

## Run locally
1. Download and extract this project.
2. Open the `personal-expense-tracker` folder.
3. Double-click `index.html` to open it in a browser.

You can also open the folder in Visual Studio Code and use the **Live Server** extension.

## Publish with GitHub Pages
1. Sign in to GitHub and create a new public repository named `personal-expense-tracker`.
2. Choose **Add file → Upload files**.
3. Upload `index.html`, `style.css`, `script.js` and `README.md` (upload the files themselves, not only the ZIP).
4. Commit the files to the `main` branch.
5. Open **Settings → Pages** in the repository.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch `main` and folder `/ (root)`, then click **Save**.
8. Wait for GitHub Pages to publish the site. The published URL will appear in the Pages section.

## Data and privacy
Transactions are stored in the browser's local storage on the device where the site is used. They are not sent to a server. Clearing browser data or using another browser/device will not carry the entries over. This project does not include user accounts, cloud sync, or bank integration.

## Suggested improvements
- Monthly filters and charts
- Export transactions to CSV
- Budget limits by category
- Optional backend and database

## Tech stack
HTML5 · CSS3 · JavaScript (ES6) · Browser Local Storage
