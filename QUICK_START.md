# Quick Start Guide

## ✅ Files Verified - All Good!

Your project files are ready. Here's how to run it:

## Method 1: Double-Click Script (Easiest)

1. **Double-click** `start-server.bat` in File Explorer
2. A terminal window will open showing the server is running
3. Open your browser and go to: **http://localhost:8000/example.html**
4. Keep the terminal window open while viewing the page
5. Press `Ctrl+C` in the terminal to stop the server

## Method 2: Manual Commands

**Step 1:** Open PowerShell or Command Prompt

**Step 2:** Navigate to project folder:
```powershell
cd c:\Users\USER\Desktop\kodnest_job
```

**Step 3:** Start the server:
```powershell
python -m http.server 8000
```

**Step 4:** Open browser and go to:
```
http://localhost:8000/example.html
```

**Step 5:** Keep the terminal window open. To stop server, press `Ctrl+C`

## Method 3: Open Directly (No Server)

If you just want to view the file without a server:

1. Navigate to: `c:\Users\USER\Desktop\kodnest_job`
2. Double-click `example.html`
3. It will open in your default browser

**Note:** Some browsers may block local file access. If CSS doesn't load, use Method 1 or 2 instead.

## Troubleshooting

**If you see "ERR_EMPTY_RESPONSE":**
- Make sure the server is running (check the terminal window)
- The terminal should show: "Serving HTTP on 0.0.0.0 port 8000"
- If not, restart the server

**If port 8000 is busy:**
- Use a different port: `python -m http.server 8080`
- Then access: `http://localhost:8080/example.html`

**If Python is not found:**
- Make sure Python is installed and in your PATH
- Try: `py -m http.server 8000` instead
