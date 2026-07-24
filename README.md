# om.life Wellness Spa Website

## About This Project
om.life is Jersey City's modern recovery spa, offering float therapy, infrared sauna, cold plunge, massage, and breathwork to help reset the nervous system. This repository contains the Next.js 15 rewrite of the om.life website prototype, originally designed in HTML/CSS. The site is built prioritizing performance and flexibility, and is ready to be hosted on Vercel.

## Current Development Status
- **Next.js Migration**: The monolithic HTML/CSS prototype has been fully migrated to the Next.js App Router.
- **Componentization**: The UI is divided into modular, reusable React components (`Navbar`, `Hero`, `Services`, `Footer`, etc.).
- **Interactivity**: Client-side interactivity (such as the tabs in the Services section and the mobile navigation drawer) has been successfully implemented using React state.
- **Styling**: Standardized on Vanilla CSS using the provided brand tokens, gradients, and layouts. The typography leverages `next/font/google` for optimized loading of the Jost and Mulish fonts.

## Next Steps / To-Do
- [ ] **Dynamic Content**: Replace the hardcoded Google Reviews with an actual API integration (or static fetching during build) to show live guest stories.
- [ ] **Deploy to Vercel**: Connect this GitHub repository to a Vercel project for live hosting.
- [ ] **Routing / Multiple Pages**: Expand the single-page prototype into multiple pages (e.g., individual service pages, memberships page) to complete the site hierarchy.
- [ ] **SEO & Metadata Validation**: Finalize the metadata and schema (JSON-LD) for production SEO. 
- [ ] **Analytics & Tracking**: Integrate Google Analytics, Meta Pixel, or any desired conversion tracking.
