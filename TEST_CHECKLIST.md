# Quick Test Checklist

## Manual Testing Steps

### 1. Test All Routes
Open `index.html` in your browser and verify each route:

- [ ] `/` (root) - Shows "Dashboard" page
- [ ] `/dashboard` - Shows "Dashboard" page  
- [ ] `/saved` - Shows "Saved" page
- [ ] `/digest` - Shows "Digest" page
- [ ] `/settings` - Shows "Settings" page
- [ ] `/proof` - Shows "Proof" page

**Expected:** Each route shows a large serif heading with the page name and muted subtext.

---

### 2. Test Active Route Highlighting
Click through navigation links:

- [ ] Dashboard link shows deep red underline when on `/` or `/dashboard`
- [ ] Saved link shows deep red underline when on `/saved`
- [ ] Digest link shows deep red underline when on `/digest`
- [ ] Settings link shows deep red underline when on `/settings`
- [ ] Proof link shows deep red underline when on `/proof`

**Expected:** Active link has deep red (#8B0000) text color and 2px underline.

---

### 3. Test Mobile Hamburger Menu
Resize browser to < 768px width:

- [ ] Hamburger icon (3 lines) appears in top right
- [ ] Clicking hamburger opens menu (slides down)
- [ ] Hamburger icon transforms to X when menu is open
- [ ] Clicking a navigation link closes the menu
- [ ] Menu items stack vertically
- [ ] Active link still shows underline in mobile menu

**Expected:** Menu collapses smoothly, hamburger animates to X, menu closes on navigation.

---

### 4. Test Design System Compliance
Visual check:

- [ ] Background is off-white (#F7F6F3), not pure white
- [ ] Page headings use serif font (Georgia/Times New Roman)
- [ ] Active navigation links use deep red (#8B0000)
- [ ] Generous whitespace throughout
- [ ] No visual drift or inconsistent styling

**Expected:** Calm, professional, coherent design matching KodNest Premium Build System.

---

## Quick Browser Test

1. **Open:** `http://localhost:8080/index.html` (or double-click `index.html`)
2. **Click:** Each navigation link
3. **Resize:** Browser window to test mobile menu
4. **Check:** Browser console (F12) for any JavaScript errors

**Expected:** No errors, smooth navigation, all routes work.

---

## All Tests Pass? ✅

If all checkboxes pass, the route skeleton is working correctly!
