# 🍔 Campus Bites - College Canteen Food Ordering Website

A responsive and interactive college canteen food ordering web application created with **HTML5**, **CSS3**, and **Vanilla JavaScript**.

---

## 📌 Project Overview & Requirements Met

| Requirement | Implementation Details |
|---|---|
| **Header with Canteen Name** | Header bar with canteen logo, title (*Campus Bites*), tagline, and live cart counter badge. |
| **At least 5 food items** | Features **8 diverse food items** (Samosa, Burger, Dosa, Paneer Roll, Fries, Cold Coffee, Noodles, Chole Bhature) with photos, categories, descriptions, and prices. |
| **Add to Cart Button** | Interactive `+ Add to Cart` button on every food card. |
| **Cart Section** | Dedicated sticky/responsive order summary section displaying selected items. |
| **Remove Items** | Individual item remove (`✖`) button as well as `+` / `-` quantity controls. |
| **Calculate Total Bill Automatically** | Real-time calculation of subtotal, student discount (5%), and final bill upon any addition/removal. |
| **Clear Cart Button** | `Clear Cart` button to wipe all selected items with confirmation. |
| **Attractive & Responsive CSS** | Responsive grid layout that adapts seamlessly to desktop, tablet, and mobile screens. |
| **Pure JavaScript** | Clean Vanilla JS without any external libraries or frameworks. |

---

## 📁 File Structure

```text
college-canteen-website/
├── index.html       # Semantic HTML layout and markup
├── style.css        # Responsive styling, color scheme, and typography
├── script.js       # Dynamic menu generation, cart logic, and calculations
└── README.md        # Documentation & setup guide
```

---

## 🚀 How to Run Locally

1. Open the project folder:
   ```text
   C:\Users\PRINCE\.gemini\antigravity\scratch\college-canteen-website
   ```
2. Double-click **`index.html`** to open it directly in any web browser (Chrome, Edge, Firefox, Brave).
3. (Optional) If you use VS Code, right-click `index.html` and select **"Open with Live Server"**.

---

## 🐙 How to Push to GitHub

Follow these steps in your terminal (PowerShell or Git Bash) inside the project folder:

### Step 1: Open Terminal in the project folder
```powershell
cd C:\Users\PRINCE\.gemini\antigravity\scratch\college-canteen-website
```

### Step 2: Initialize Git & Commit Files
```bash
git init
git add .
git commit -m "Initial commit: College canteen food ordering website"
```

### Step 3: Link to your GitHub Repository & Push
Create a new empty repository on [GitHub](https://github.com/new), copy your repo URL, and run:
```bash
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO-NAME>.git
git push -u origin main
```
*(Replace `<YOUR-USERNAME>` and `<YOUR-REPO-NAME>` with your actual GitHub username and repository name).*
