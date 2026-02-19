# Job Notification Tracker - Routes

## Available Routes

1. **/** (Root) - Dashboard
2. **/dashboard** - Dashboard (alias for root)
3. **/saved** - Saved items
4. **/digest** - Digest view
5. **/settings** - Settings page
6. **/proof** - Proof page

## Navigation

- Top navigation bar with links to all routes
- Active route highlighted with deep red underline (#8B0000)
- Responsive hamburger menu on mobile devices (< 768px)
- Client-side routing (no page reloads)

## File Structure

```
index.html              # Main HTML file with navigation
js/
  router.js             # Client-side router
styles/
  navigation.css        # Navigation bar styles
  pages.css             # Page placeholder styles
```

## Usage

Open `index.html` in your browser or via local server:
- Direct: `file:///path/to/index.html`
- Server: `http://localhost:8080/index.html`

All routes currently show placeholder content. Content will be added in subsequent steps.
