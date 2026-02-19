# Fix Server Connection Issue

## The Problem
You're seeing "ERR_EMPTY_RESPONSE" which means the browser can't connect to the server.

## Solution: Run Server Manually

**Step 1:** Close all browser tabs with localhost:8000

**Step 2:** Open a NEW PowerShell or Command Prompt window

**Step 3:** Copy and paste these commands ONE BY ONE:

```powershell
cd c:\Users\USER\Desktop\kodnest_job
```

```powershell
python -m http.server 8080
```

**Step 4:** You should see:
```
Serving HTTP on 0.0.0.0 port 8080 (http://0.0.0.0:8080/) ...
```

**Step 5:** Open your browser and go to:
```
http://localhost:8080/example.html
```

**IMPORTANT:** Keep the PowerShell/Command Prompt window open while viewing the page!

**Step 6:** To stop the server, go back to the terminal and press `Ctrl+C`

---

## Alternative: Use the Batch File

1. **Double-click** `start-server.bat` in File Explorer
2. A terminal window will open
3. Wait for it to say "Serving HTTP on..."
4. Open browser to: `http://localhost:8080/example.html`
5. Keep terminal open!

---

## If Still Not Working

**Check 1:** Make sure Python is installed
```powershell
python --version
```

**Check 2:** Try a different port (if 8080 is busy)
```powershell
python -m http.server 3000
```
Then use: `http://localhost:3000/example.html`

**Check 3:** Open file directly (no server)
- Navigate to: `c:\Users\USER\Desktop\kodnest_job`
- Double-click `example.html`
- If CSS doesn't load, use the server method above

---

## Quick Test

1. Start server: `python -m http.server 8080`
2. Open: `http://localhost:8080/test-server.html`
3. If test page works, then try: `http://localhost:8080/example.html`
