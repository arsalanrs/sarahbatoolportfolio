# Google Sites Setup Instructions

## The Problem
Google Sites often strips out `<style>` tags and complex CSS, which is why you're only seeing the title. 

## Solution: Use Inline Styles Version

I've created a new file `google-sites-simple.html` that uses **inline styles** instead of CSS classes. This works much better with Google Sites.

## Steps to Fix:

### Option 1: Replace Your Current Embed (Recommended)
1. Go to your Google Site
2. Find the embed block you already added
3. Click on it and select "Edit"
4. Delete all the current code
5. Copy the **entire contents** of `google-sites-simple.html`
6. Paste it into the embed block
7. Replace `YOUR_IMAGE_URL_HERE` with your actual image URL
8. Click "Update" or "Insert"

### Option 2: Alternative - Use Google Sites Native Elements
If the embed still doesn't work perfectly, you can also:

1. **About Me Section:**
   - Use Google Sites' native "Two Columns" layout
   - Put your image in the left column
   - Put your text in the right column

2. **Other Sections:**
   - Use Google Sites' text boxes and dividers
   - Add sections one by one using native Google Sites elements

### Option 3: Split Into Multiple Embeds
If needed, I can create separate embed codes for each section that you can add one at a time.

## Getting Your Image URL:

1. Upload your image to Google Drive
2. Right-click → "Get link"
3. Set sharing to "Anyone with the link can view"
4. Copy the link
5. Replace `YOUR_IMAGE_URL_HERE` in the code

## Troubleshooting:

- **If you still only see the title:** Google Sites might be blocking the embed entirely. Try using Google Sites' native layout options instead.
- **If styles aren't showing:** The inline version should work better, but Google Sites has limitations.
- **If you see error messages:** Make sure you copied the entire HTML block, including the opening and closing `<div>` tags.

Let me know if you need the content split into separate sections or a different approach!

