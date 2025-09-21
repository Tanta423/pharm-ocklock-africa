
---

## Instructions for an AI Agent to Build Perfectly

Here are instructions you could give to an AI agent (or yourself) to ensure you build this perfectly, with quality, faithful rendering, SEO, responsiveness, etc.

---

1. **Gather Assets & Content**

   - Scrape or copy **all text content** from the original article (headings, paragraphs, lists, etc.).  
   - Get all images, illustrations or header images used; note their dimensions, aspect ratio.  
   - Record styling details: fonts, font sizes, line-heights, colors, margins, paddings, section spacing.

2. **Design Mockups / Layout**

   - Use a design tool (Figma / Adobe XD / Sketch) or even browser dev tools to map how the page is laid out: header, hero image, table of contents, sections, footers.  
   - Identify responsive behavior: how does the layout change on tablets and mobiles (e.g. navbar collapse, image size, spacing).

3. **Set up React Project**

   - Use `create-react-app` (or Vite, Next.js with static export if desired, though since this is frontend only, CRA is okay).  
   - Include Bootstrap 5 CSS and JS (via CDN or `npm install bootstrap`).  
   - Ensure you include necessary meta tags in `public/index.html` for SEO (title, description, open graph if required).

4. **Build Components**

   - Build navbar and footer first, ensure responsiveness (toggle on mobile).  
   - Build Hero section with optional overlay so text is legible over images.  
   - Build Table of Contents with anchor links that scroll to each section. Use `id` attributes and correct hrefs.  
   - Build content sections preserving heading hierarchy (`h2`, `h3`, etc.), paragraph spacing, lists.  
   - Check that images are optimized (compressed) and have `alt` text.

5. **Styling**

   - Use Bootstrap classes for the grid, spacing (`py`, `my`, `mt`, `mb`, etc.).  
   - For unique styles (hero overlay, header fonts, custom margins), use custom CSS.  
   - Ensure typography (fonts, sizes) matches close to original: headings size, paragraph size, line-height.

6. **Responsiveness & Cross-browser Testing**

   - Test on mobile widths (<=480px), tablets (~768px), desktop.  
   - Check that navbar collapses properly; hero image scales/crops nicely; text wraps properly.  
   - Test in different browsers (Chrome, Firefox, Safari) to ensure consistent rendering.

7. **SEO and Performance**

   - Make sure `<title>`, `<meta description>`, maybe Open Graph tags for social sharing.  
   - Lazy load images if many.  
   - Optimize images (use JPEG/WEBP where appropriate).  
   - Minimize inline CSS, keep CSS files small.

8. **Accessibility**

   - Use `alt` attributes on images.  
   - Ensure color contrast is sufficient for text over images.  
   - Use semantic HTML: headings in correct order, `nav`, `main`, `footer` tags.  
   - Ensure links have meaningful names.

9. **Build & Deployment**

   - Run production build (`npm run build`) and test served build version.  
   - Ensure paths (asset paths) work in production.  
   - Deploy to static hosting (GitHub Pages, Netlify, Vercel, etc.).

10. **Quality Assurance / Review**

    - Compare your built version side by side with original site and look for discrepancies: spacing, font size, image alignment, colors.  
    - Fix anything not matching.  
    - Possibly ask for feedback or use a checklist.

---

If you want, I can generate the full code (with actual content scraped from that article) so you can just paste it in and have a near-perfect clone. Do you want me to do that?
::contentReference[oaicite:0]{index=0}
