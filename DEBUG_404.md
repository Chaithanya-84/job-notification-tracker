# Step-by-Step Analysis Guide for 404 Error

## Step 1: Verify Server is Running

**Check if Python HTTP server is active:**

```powershell
netstat -ano | findstr :8080
```

**Expected Result:** Should show LISTENING status on port 8080

**If not running, start server:**
```powershell
cd c:\Users\USER\Desktop\kodnest_job
python -m http.server 8080
```

---

## Step 2: Verify File Structure

**Check if index.html exists:**

```powershell
cd c:\Users\USER\Desktop\kodnest_job
dir index.html
```

**Expected Result:** Should show `index.html` file exists

**Check required directories:**
```powershell
dir js
dir styles
dir data
```

**Expected Result:** All three directories should exist

---

## Step 3: Verify Correct URL

**The correct URL to access:**

```
http://localhost:8080/index.html
```

**OR**

```
http://localhost:8080/
```

**Common mistakes:**
- ❌ `http://localhost:8080/example.html` (wrong file)
- ❌ `http://localhost:8080/dashboard` (needs index.html first)
- ✅ `http://localhost:8080/index.html` (correct)

---

## Step 4: Check Browser Console

**Open Developer Tools:**
1. Press `F12` in your browser
2. Go to **Console** tab
3. Look for errors

**Common errors to check:**

1. **404 errors for CSS/JS files:**
   - Check if paths are correct
   - Example: `styles/main.css` should exist

2. **CORS errors:**
   - Shouldn't happen with local server
   - If present, check server is running correctly

3. **JavaScript errors:**
   - Check if all script files load
   - Look for undefined variables or functions

---

## Step 5: Verify File Paths in index.html

**Check script imports in index.html:**

Open `index.html` and verify these files exist:

```html
<script src="data/jobs.js"></script>
<script src="js/preferencesManager.js"></script>
<script src="js/matchScorer.js"></script>
<script src="js/statusManager.js"></script>
<script src="js/jobManager.js"></script>
<script src="js/jobRenderer.js"></script>
<script src="js/digestManager.js"></script>
<script src="js/digestRenderer.js"></script>
<script src="js/router.js"></script>
```

**Check CSS import:**
```html
<link rel="stylesheet" href="styles/main.css">
```

**Verification command:**
```powershell
cd c:\Users\USER\Desktop\kodnest_job
dir data\jobs.js
dir js\*.js
dir styles\main.css
```

---

## Step 6: Test File Access Directly

**Test if files are accessible via browser:**

1. **Test CSS:**
   ```
   http://localhost:8080/styles/main.css
   ```
   Should show CSS content (not 404)

2. **Test JavaScript:**
   ```
   http://localhost:8080/js/router.js
   ```
   Should show JavaScript code (not 404)

3. **Test Data:**
   ```
   http://localhost:8080/data/jobs.js
   ```
   Should show JavaScript array (not 404)

---

## Step 7: Check Router Initialization

**In browser console, after loading index.html:**

```javascript
// Check if router exists
console.log(typeof Router);

// Check if routes are defined
console.log(routes);

// Check if jobManager exists
console.log(typeof jobManager);

// Check if statusManager exists
console.log(typeof statusManager);
```

**Expected Results:**
- Router should be defined
- routes should be an object
- jobManager should be an object
- statusManager should be an object

---

## Step 8: Verify Router is Handling Routes

**After loading index.html:**

1. Check URL in browser address bar
2. Check if content renders in `#appContent` div
3. Try clicking navigation links
4. Check if URL changes without page reload

**In console:**
```javascript
// Check current route
console.log(window.location.pathname);

// Check if appContent exists
console.log(document.getElementById('appContent'));
```

---

## Step 9: Check Network Tab

**In browser Developer Tools:**

1. Go to **Network** tab
2. Refresh page (`F5`)
3. Check which files fail to load (red status)
4. Look for 404 errors

**Common issues:**
- Missing CSS files
- Missing JavaScript files
- Wrong file paths
- Case sensitivity issues (Windows vs Linux)

---

## Step 10: Verify All Required Files Exist

**Run this PowerShell script:**

```powershell
cd c:\Users\USER\Desktop\kodnest_job

# Check main file
Test-Path index.html

# Check JavaScript files
Test-Path js\router.js
Test-Path js\jobManager.js
Test-Path js\jobRenderer.js
Test-Path js\preferencesManager.js
Test-Path js\matchScorer.js
Test-Path js\statusManager.js
Test-Path js\digestManager.js
Test-Path js\digestRenderer.js

# Check data file
Test-Path data\jobs.js

# Check CSS file
Test-Path styles\main.css
```

**Expected Result:** All should return `True`

---

## Step 11: Check for Port Conflicts

**If multiple servers are running:**

```powershell
netstat -ano | findstr :8080
```

**If multiple processes:**
- Kill all Python processes on port 8080
- Restart server on clean port

**Kill process (replace PID with actual process ID):**
```powershell
taskkill /PID <PID> /F
```

---

## Step 12: Test Minimal Setup

**Create a simple test:**

1. Create `test.html` in project root:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Test</title>
</head>
<body>
    <h1>Server is working!</h1>
    <p>If you see this, server is running correctly.</p>
</body>
</html>
```

2. Access: `http://localhost:8080/test.html`
3. If this works, server is fine - issue is with index.html or routing
4. If this fails, server configuration issue

---

## Quick Diagnostic Checklist

- [ ] Server is running on port 8080
- [ ] `index.html` exists in project root
- [ ] All `js/` files exist
- [ ] All `styles/` files exist
- [ ] `data/jobs.js` exists
- [ ] Accessing `http://localhost:8080/index.html` (not example.html)
- [ ] Browser console shows no 404 errors
- [ ] Network tab shows all files loading successfully
- [ ] Router initializes correctly
- [ ] No JavaScript errors in console

---

## Common Solutions

### Solution 1: Wrong URL
**Problem:** Accessing `/example.html` instead of `/index.html`
**Fix:** Use `http://localhost:8080/index.html`

### Solution 2: Server Not Running
**Problem:** No server process active
**Fix:** Start server: `python -m http.server 8080`

### Solution 3: Wrong Directory
**Problem:** Server running in wrong directory
**Fix:** `cd` to project root before starting server

### Solution 4: Port Already in Use
**Problem:** Multiple servers on same port
**Fix:** Kill existing processes or use different port

### Solution 5: File Path Case Sensitivity
**Problem:** File paths case-sensitive on some systems
**Fix:** Verify exact case matches in HTML imports

---

## Next Steps After Analysis

Once you identify the issue:

1. **If 404 on index.html:** Check server is running in correct directory
2. **If 404 on CSS/JS:** Check file paths and case sensitivity
3. **If page loads but blank:** Check browser console for JavaScript errors
4. **If routes don't work:** Check router.js initialization and route definitions
