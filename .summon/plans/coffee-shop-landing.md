---
status: implemented
title: Coffee Shop Landing Page
---

1. Ensure the base styling file exists at /app/src/styles/global.css starting with the Tailwind import, and define a warm brand color palette (deep espresso brown, cream, caramel accent) plus a heading/body font pairing. Expected outcome: consistent warm coffee-themed colors and typography available site-wide.

2. Confirm /app/src/main.tsx imports the global styling file once and renders the main app component. Expected outcome: styles load correctly and the page displays.

3. Create a top navigation bar component at /app/src/components/Navbar.tsx with the shop name/logo on the left and links to Home, Menu, About, and Contact, plus a highlighted "Order Now" button on the right. Include a mobile-friendly collapsible menu. Expected outcome: a sticky header that stays visible while scrolling and works on phones.

4. Create a hero section component at /app/src/components/Hero.tsx with a large appetizing headline (e.g. "Freshly Brewed, Every Morning"), a short welcoming subtext, two buttons ("View Menu" and "Visit Us"), and a warm coffee background image with a subtle dark overlay for readable text. Expected outcome: an eye-catching first impression above the fold.

5. Create a featured highlights section at /app/src/components/Features.tsx showing three cards — such as "Ethically Sourced Beans", "Roasted In-House", and "Cozy Atmosphere" — each with an icon, title, and short description. Expected outcome: quick reasons to choose the shop.

6. Create a menu preview section at /app/src/components/MenuPreview.tsx displaying a grid of signature drinks and pastries, each with an image, name, short description, and price. Expected outcome: visitors get a taste of the offerings with a "See Full Menu" link.

7. Create an about/story section at /app/src/components/About.tsx pairing an image of the shop or a barista with a short paragraph about the shop's origin and passion for coffee. Expected outcome: a personal, trustworthy brand story.

8. Create a testimonials section at /app/src/components/Testimonials.tsx showing 2–3 customer quotes with names and star ratings in a clean card layout. Expected outcome: social proof that builds trust.

9. Create a location and hours section at /app/src/components/Location.tsx with the address, opening hours for each day, and a "Get Directions" button, alongside a simple map-style image or embedded map placeholder. Expected outcome: visitors know where and when to visit.

10. Create a footer component at /app/src/components/Footer.tsx with the shop name, quick links, social media icons, a short newsletter sign-up field, and copyright text. Expected outcome: a complete, polished page ending.

11. Assemble all sections in order inside the main page at /app/src/pages/Home.tsx, and render it from /app/src/App.tsx. Expected outcome: the full landing page flows naturally from navigation through hero, features, menu, story, testimonials, location, and footer.

12. Add reusable shared TypeScript types at /app/src/types/index.ts for menu items and testimonials so the sample content is consistently structured. Expected outcome: clean, consistent placeholder data across sections.

13. Do a final responsiveness and spacing pass across all sections so everything looks good on mobile, tablet, and desktop with comfortable padding and readable text sizes. Expected outcome: a smooth, professional experience on any screen.
