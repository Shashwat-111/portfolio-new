# How to Add Screenshots/Videos to Phone Mockups

This guide explains how to add your actual app screenshots or videos to the phone mockups in your portfolio.

## 📁 Folder Structure

First, create the following folders in your `client/public` directory:

```
client/public/
├── screenshots/          # For app screenshots (PNG, JPG, etc.)
│   ├── hero-app.png
│   ├── trace-to-sketch.png
│   ├── rootvestor.png
│   └── ai-chat.png
└── videos/              # For app demo videos (MP4, WebM, etc.)
    ├── app-demo.mp4
    ├── trace-to-sketch-demo.mp4
    ├── rootvestor-demo.mp4
    └── ai-chat-demo.mp4
```

## 📸 Adding Screenshots

### Step 1: Prepare Your Screenshots

1. Take screenshots of your apps on a phone (or use a simulator)
2. Recommended dimensions: **390x844 pixels** (iPhone 13/14 size) or similar
3. Save them as PNG or JPG files
4. Name them descriptively (e.g., `trace-to-sketch.png`)

### Step 2: Add Screenshots to the Project

1. Create the `screenshots` folder in `client/public/` if it doesn't exist
2. Copy your screenshot files into `client/public/screenshots/`

### Step 3: Update the Components

#### Hero Section (Main Landing Page)

Edit `client/src/components/hero-section.tsx` and uncomment/update the `imageSrc` prop:

```tsx
<FloatingPhone 
  imageSrc="/screenshots/hero-app.png"  // Add your screenshot path here
  imageAlt="My App Screenshot"
>
  {/* Fallback content - only shown if imageSrc is not provided */}
</FloatingPhone>
```

#### App Showcases

Edit `client/src/components/app-showcase.tsx` and uncomment/update the `phoneImageSrc` prop for each app:

**Trace to Sketch AI:**
```tsx
<AppShowcase
  id="trace-to-sketch"
  // ... other props
  phoneImageSrc="/screenshots/trace-to-sketch.png"
  phoneImageAlt="Trace to Sketch AI screenshot"
/>
```

**Rootvestor:**
```tsx
<AppShowcase
  id="rootvestor"
  // ... other props
  phoneImageSrc="/screenshots/rootvestor.png"
  phoneImageAlt="Rootvestor app screenshot"
/>
```

**AI Chat Assistant:**
```tsx
<AppShowcase
  id="ai-chat"
  // ... other props
  phoneImageSrc="/screenshots/ai-chat.png"
  phoneImageAlt="AI Chat Assistant screenshot"
/>
```

## 🎥 Adding Videos

### Step 1: Prepare Your Videos

1. Record a screen recording of your app in action
2. Recommended format: **MP4** (H.264 codec)
3. Recommended resolution: **390x844 pixels** or similar
4. Keep videos short (5-15 seconds work best)
5. Optimize file size (use tools like HandBrake or FFmpeg)

### Step 2: Add Videos to the Project

1. Create the `videos` folder in `client/public/` if it doesn't exist
2. Copy your video files into `client/public/videos/`

### Step 3: Update the Components

#### Hero Section

```tsx
<FloatingPhone 
  videoSrc="/videos/app-demo.mp4"
  videoAutoplay={true}   // Auto-play when visible
  videoLoop={true}       // Loop the video
  videoMuted={true}      // Muted (required for autoplay in browsers)
>
  {/* Fallback content */}
</FloatingPhone>
```

#### App Showcases

```tsx
<AppShowcase
  id="trace-to-sketch"
  // ... other props
  phoneVideoSrc="/videos/trace-to-sketch-demo.mp4"
  phoneVideoAutoplay={true}
  phoneVideoLoop={true}
  phoneVideoMuted={true}
/>
```

## 🎨 Tips for Best Results

### Screenshots:
- **Use high-quality screenshots** - At least 2x resolution for retina displays
- **Remove status bar** - Use a screenshot tool that hides the status bar for cleaner look
- **Consistent styling** - Use the same device frame/style for all screenshots
- **Show key features** - Choose screenshots that highlight your app's best features

### Videos:
- **Keep it short** - 5-15 seconds is ideal for looping videos
- **Show key interactions** - Demonstrate the main features or user flows
- **Optimize file size** - Compress videos to keep page load times fast
- **Consider GIFs** - You can also convert short videos to GIFs and use them as images

### Image Optimization:
- Use tools like [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/) to compress images
- Consider using WebP format for better compression (modern browsers support it)

## 🔄 Fallback Behavior

If you don't provide `imageSrc` or `videoSrc`, the components will show the default animated placeholder UI. This is useful for:
- Development/testing
- Apps that aren't ready yet
- Keeping placeholder designs

## 📝 Example: Complete Setup

Here's a complete example for the Trace to Sketch app:

1. **Add the screenshot:**
   - Save as: `client/public/screenshots/trace-to-sketch.png`

2. **Update the component:**
   ```tsx
   <AppShowcase
     id="trace-to-sketch"
     title="Trace to Sketch AI"
     subtitle="Creative Tool"
     description="Transform photos into beautiful sketches..."
     features={[...]}
     theme="creative"
     phoneImageSrc="/screenshots/trace-to-sketch.png"
     phoneImageAlt="Trace to Sketch AI - Transform photos into sketches"
   />
   ```

3. **That's it!** The screenshot will automatically appear in the phone mockup.

## 🚀 Quick Start Checklist

- [ ] Create `client/public/screenshots/` folder
- [ ] Create `client/public/videos/` folder (optional)
- [ ] Add your screenshot/video files
- [ ] Update `hero-section.tsx` with `imageSrc` or `videoSrc`
- [ ] Update each app showcase in `app-showcase.tsx` with `phoneImageSrc` or `phoneVideoSrc`
- [ ] Test in browser to make sure images/videos load correctly

## 💡 Pro Tips

1. **Use videos for dynamic apps** - If your app has animations or interactions, videos work great
2. **Use screenshots for static apps** - Faster loading and better for SEO
3. **Mix and match** - Use videos for hero section, screenshots for app showcases (or vice versa)
4. **Test on mobile** - Make sure your images/videos look good on mobile devices too
5. **Lazy loading** - The components automatically handle image/video loading efficiently

