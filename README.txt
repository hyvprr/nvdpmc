NVD PMC WEBSITE — README
=========================

HOW TO RUN
----------
Open index.html in any modern browser.
For full functionality use a local server:
  python3 -m http.server 8080
  Then visit: http://localhost:8080

Keep ALL files in this exact structure:

  nvd-pmc-website/
  ├── index.html       ← Homepage
  ├── services.html    ← Services (8 core services)
  ├── projects.html    ← International Projects
  ├── about.html       ← About / Founder / Timeline
  ├── contact.html     ← Contact & Quote Form
  ├── style.css        ← All styles
  ├── site.js          ← Nav, footer, animations
  └── img/             ← All images (keep this folder!)
      ├── fnc_logo_transparent.png
      ├── founder.jpg
      ├── world_map.jpg
      ├── completed_1-6.jpg
      ├── construction_1-5.jpg
      └── arch_sketch.png

UPDATE CONTACT DETAILS
----------------------
Open site.js — edit the PMC object at the top:
  phone, email, whatsapp, linkedin, youtube
  nvdGroup ← set this to the NVD Group website URL

LINK BACK TO NVD GROUP SITE
----------------------------
In site.js, set:
  nvdGroup: 'https://yourdomain.com/index.html'

DESIGN
------
Font: Cormorant Garamond (headings) + Outfit (body) + Space Mono (labels)
Colour: #004BAC (brand blue) on deep navy/black backgrounds
