# Job Notification Tracker - App Structure

## Routes

1. **/** (Landing Page)
   - Headline: "Stop Missing The Right Jobs."
   - Subtext: "Precision-matched job discovery delivered daily at 9AM."
   - CTA Button: "Start Tracking" → navigates to /settings

2. **/dashboard**
   - Empty state: "No jobs yet. In the next step, you will load a realistic dataset."

3. **/saved**
   - Empty state: "No saved jobs yet."

4. **/digest**
   - Empty state: "No digest available yet."

5. **/settings**
   - Preference fields (placeholders):
     - Role keywords (text input)
     - Preferred locations (text input)
     - Mode (select: Remote/Hybrid/Onsite)
     - Experience level (select: Entry/Mid/Senior/Lead)

6. **/proof**
   - Placeholder: "Artifact collection placeholder."

## Navigation

Top navigation bar:
- Dashboard → /dashboard
- Saved → /saved
- Digest → /digest
- Settings → /settings
- Proof → /proof

Active route highlighted with deep red underline (#8B0000).

## Design System Compliance

- ✅ Off-white background (#F7F6F3)
- ✅ Deep red accent (#8B0000) for active links and CTA button
- ✅ Serif headings (Georgia/Times New Roman)
- ✅ Calm, high whitespace layout
- ✅ Consistent 8px spacing scale
- ✅ Responsive hamburger menu on mobile (< 768px)

## Files Structure

```
index.html              # Main HTML with navigation
js/
  router.js             # Client-side router with all routes
styles/
  main.css              # Main stylesheet (imports all)
  landing.css           # Landing page styles
  forms.css             # Settings form styles
  navigation.css        # Navigation bar styles
  pages.css             # Page container styles
  components.css        # Reusable components
  design-tokens.css     # Design system variables
  base.css              # Base/reset styles
  layout.css            # Layout styles
```

## Next Steps (Not Implemented Yet)

- ❌ Dataset loading
- ❌ Job matching logic
- ❌ Digest generation
- ❌ Filters
- ❌ Save functionality
