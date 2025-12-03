# How to Add Your Image to the About Me Section

## Method 1: Using Google Drive (Recommended for Google Sites)

### Step 1: Upload Your Image to Google Drive
1. Go to [Google Drive](https://drive.google.com)
2. Click "New" → "File upload"
3. Select your image file
4. Wait for upload to complete

### Step 2: Get Shareable Link
1. Right-click on your uploaded image
2. Click "Get link" or "Share"
3. Change sharing settings to "Anyone with the link can view"
4. Click "Copy link"

### Step 3: Convert to Direct Image URL
The link you copied will look like:
```
https://drive.google.com/file/d/FILE_ID/view?usp=sharing
```

You need to convert it to this format:
```
https://drive.google.com/uc?export=view&id=FILE_ID
```

To get the FILE_ID:
- Copy the FILE_ID from the URL (the long string between `/d/` and `/view`)
- Replace `YOUR_IMAGE_URL_HERE` in your code with:
  ```
  https://drive.google.com/uc?export=view&id=FILE_ID
  ```

**Example:**
- Original link: `https://drive.google.com/file/d/1a2b3c4d5e6f7g8h9i0j/view?usp=sharing`
- File ID: `1a2b3c4d5e6f7g8h9i0j`
- Direct image URL: `https://drive.google.com/uc?export=view&id=1a2b3c4d5e6f7g8h9i0j`

### Step 4: Update Your Code
In your HTML code, find:
```html
<img src="YOUR_IMAGE_URL_HERE" alt="Sarah Batool" ... />
```

Replace `YOUR_IMAGE_URL_HERE` with your direct image URL:
```html
<img src="https://drive.google.com/uc?export=view&id=1a2b3c4d5e6f7g8h9i0j" alt="Sarah Batool" ... />
```

---

## Method 2: Using Imgur or Other Image Hosting

### Step 1: Upload to Imgur
1. Go to [Imgur.com](https://imgur.com)
2. Click "New post"
3. Upload your image
4. Right-click the image → "Copy image address"
5. Use that URL directly

### Step 2: Update Your Code
Replace `YOUR_IMAGE_URL_HERE` with the Imgur URL you copied.

---

## Method 3: Upload Directly to Google Sites

1. In Google Sites, upload your image to the site
2. Right-click the uploaded image in Google Sites
3. Click "Copy image address" or inspect element to get the URL
4. Use that URL in your embed code

---

## Quick Checklist:
- [ ] Image is uploaded to Google Drive (or other hosting)
- [ ] Image sharing is set to "Anyone with the link can view"
- [ ] You have the direct image URL
- [ ] You've replaced `YOUR_IMAGE_URL_HERE` in your HTML code
- [ ] Test the URL by pasting it in a browser - you should see just the image

---

## Troubleshooting:
- **Image not showing?** Make sure the sharing settings allow "Anyone with the link"
- **Image is blurry?** Make sure you're using the direct image URL, not the preview link
- **Still having issues?** Try using Imgur or another image hosting service

