# How to Run KodNest Premium Build System

## Step-by-Step Commands

### Option 1: Open Directly in Browser (Simplest)

**Step 1:** Navigate to project directory
```powershell
cd c:\Users\USER\Desktop\kodnest_job
```

**Step 2:** Open the HTML file in your default browser
```powershell
Start-Process index.html
```

Or simply double-click `index.html` in File Explorer.

---

### Option 2: Run Local Development Server (Recommended)

**Step 1:** Navigate to project directory
```powershell
cd c:\Users\USER\Desktop\kodnest_job
```

**Step 2:** Check if Python is installed
```powershell
python --version
```

**Step 3a:** If Python 3 is available, start HTTP server:
```powershell
python -m http.server 8000
```

**Step 3b:** If Python 2 is available, use:
```powershell
python -m SimpleHTTPServer 8000
```

**Step 4:** Open browser and navigate to:
```
http://localhost:8000/index.html
```

**Step 5:** To stop the server, press `Ctrl+C` in the terminal

---

### Option 3: Using Node.js (if installed)

**Step 1:** Navigate to project directory
```powershell
cd c:\Users\USER\Desktop\kodnest_job
```

**Step 2:** Install http-server globally (one-time setup)
```powershell
npm install -g http-server
```

**Step 3:** Start the server
```powershell
http-server -p 8000
```

**Step 4:** Open browser and navigate to:
```
http://localhost:8000/index.html
```

**Step 5:** To stop the server, press `Ctrl+C` in the terminal

---

### Option 4: Using VS Code Live Server Extension

**Step 1:** Install "Live Server" extension in VS Code

**Step 2:** Right-click on `index.html` in VS Code

**Step 3:** Select "Open with Live Server"

---

## Quick Verification Commands

**Check if files exist:**
```powershell
cd c:\Users\USER\Desktop\kodnest_job
Get-ChildItem
```

**Check styles directory:**
```powershell
Get-ChildItem styles
```

**View file contents:**
```powershell
Get-Content index.html
```

---

## Troubleshooting

**If browser doesn't open:**
- Manually navigate to: `file:///c:/Users/USER/Desktop/kodnest_job/index.html`
- Or use one of the server options above

**If CSS doesn't load:**
- Make sure `styles/main.css` exists
- Check browser console for errors (F12)
- Verify file paths are correct

**If you see blank page:**
- Open browser Developer Tools (F12)
- Check Console tab for errors
- Verify all CSS files are in the `styles/` directory
