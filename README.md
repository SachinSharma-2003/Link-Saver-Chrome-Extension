# 🔗 Link Saver

A modern **Chrome Extension** that helps you **save, manage, and organize your favorite links** with an elegant UI and built-in dark/light theme support.  
Evolved from the original “Link Saver” project — now upgraded with enhanced design, usability, and smart features.

---

## ✨ Features

- 💾 Save any link manually or directly from your current browser tab  
- 🏷️ Add optional titles for better organization  
- 🗑️ Delete individual links or clear all saved links  
- ✏️ Edit and update saved links easily  
- 📋 Copy links to the clipboard with one click  
- 🔍 Real-time search to quickly find saved links  
- 🌙 Toggle between **Dark** and **Light** themes  
- 💎 Sleek, responsive, and modern user interface  

---

## 🧠 Tech Stack

- **HTML5**  
- **CSS3 (Modern UI + Glassmorphism + Responsive Design)**  
- **JavaScript (Vanilla JS)**  
- **Chrome Extension APIs**

---

## 📸 Screenshots

| Light Mode | Dark Mode |
|-------------|------------|
| <img width="450" height="450" alt="Image" src="https://github.com/user-attachments/assets/8afda740-1564-4eda-8484-00133443da2f" /> | <img width="450" height="450" alt="Image" src="https://github.com/user-attachments/assets/14f316dd-324a-4537-9f25-35f1f8a353be" /> |

---

## ⚙️ Installation Guide

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/link-saver-plus.git

```

### 2️⃣ Open in Chrome

Go to chrome://extensions/

Enable Developer mode (top-right corner)

Click “Load unpacked”

Select your project folder (where manifest.json is located)

### 3️⃣ Enjoy!

Start saving your favorite tabs and links effortlessly. 🎉

## 📁 Folder Structure

```bash
link-saver-plus/
│
├── index.html        # Main popup UI
├── index.css         # Styles (supports dark & light themes)
├── index.js          # Core logic and Chrome extension functions
├── manifest.json     # Chrome extension configuration
└── assets/           # (Optional) Screenshots or icons

```

### 🧩 Manifest Setup (Example)

If you don’t already have one, here’s a sample manifest.json you can use:

``` 
{
  "manifest_version": 3,
  "name": "Link Saver+",
  "version": "2.0",
  "description": "Save and manage your favorite links in a beautiful, minimal UI.",
  "action": {
    "default_popup": "index.html",
    "default_icon": {
      "16": "icon16.png",
      "48": "icon48.png",
      "128": "icon128.png"
    }
  },
  "permissions": ["tabs", "storage"]
}

```

### 🧑‍💻 Author

Sachin Sharma A

Full Stack Developer | Passionate about clean UI and web innovation
