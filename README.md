# Sunita Tours and Travel (React)

Frontend only. React 18 + Vite, styled with Tailwind CSS.

## Libraries
- react-router-dom: pages (Home, About, Services, Contact) with a hash router, so refresh never 404s
- tailwindcss: all styling and the navy and amber theme (see tailwind.config.js)
- framer-motion: scroll reveals, counters, page fade-in
- swiper: hero image slider
- lucide-react: icons

## Run
    npm install
    npm run dev       # open the address it prints
    npm run build     # production files in dist/
    npm run preview   # test the build

Needs Node.js 18 or newer.

## Structure
    src/
      main.jsx, App.jsx, index.css
      data/siteData.js          business details, services, destinations, images
      assets/images/            logo, owner photo, hero and city photos
      components/
        layout/   Header, Footer, Layout, ScrollToTop
        common/   Button, Reveal, SectionHeading, PageBanner, PageWrapper, Counter
        home/     HeroSlider, ImageCrawler, ServicesGrid, ExploreIndia, ExtraordinarySection
        about/    OwnerCard, StorySection, ValuesGrid
        contact/  ContactInfo, EnquiryForm
      pages/      Home, About, Services, Contact, NotFound

## Change content
Phone numbers, address, email, services and destinations are all in src/data/siteData.js.
Colours are in tailwind.config.js.
To use normal URLs (/about) instead of #/about, swap HashRouter for BrowserRouter in src/main.jsx
and make your host send every path to index.html.
