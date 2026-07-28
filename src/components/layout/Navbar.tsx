"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<{ [key: string]: boolean }>({});

  const toggleDrawer = () => {
    const newState = !drawerOpen;
    setDrawerOpen(newState);
    if (newState) {
      document.body.classList.add("drawer-open");
    } else {
      document.body.classList.remove("drawer-open");
    }
  };
  
  const toggleSub = (menuName: string) => {
    setExpandedItems(prev => ({ ...prev, [menuName]: !prev[menuName] }));
  };

  return (
    <>
      <div className="topbar"><strong>FSA &amp; HSA accepted</strong> on eligible therapies · Members save up to 80% off retail</div>
      <header className="nav">
        <div className="nav-inner">
          <Link className="logo" href="/" aria-label="om.life home">om<span>.</span>life</Link>
          <nav className="links" aria-label="Primary">
            <div className="nav-item">
              <button aria-haspopup="true">Services <span style={{ fontSize: '10px' }}>▾</span></button>
              <div className="dropdown">
                <Link href="/services" style={{ fontWeight: 800 }}>All Services</Link>
                <Link href="/float-therapy-jersey-city">Float Therapy</Link>
                <Link href="/fire-and-ice-jersey-city">Fire &amp; Ice</Link>
                <Link href="/infrared-sauna-jersey-city">Infrared Sauna</Link>
                <Link href="/massage-therapy-jersey-city">Massage Therapy</Link>
                <Link href="/hypno-reiki-jersey-city">Hypno-Reiki Therapy</Link>
                <Link href="/fascial-stretch-jersey-city">Fascial Stretch Therapy</Link>
                <Link href="/normatec-jersey-city">NormaTec Recovery</Link>
                <Link href="/sonic-vibration-jersey-city">Sonic Vibration Therapy</Link>
                <Link href="/breathwork-jersey-city">Breathwork</Link>
                <Link href="/corporate-wellness-jersey-city">Corporate Wellness</Link>
              </div>
            </div>
            <div className="nav-item"><Link href="/memberships">Memberships</Link></div>
            <div className="nav-item">
              <button aria-haspopup="true">Plan Your Visit <span style={{ fontSize: '10px' }}>▾</span></button>
              <div className="dropdown">
                <Link href="/pricing">Pricing</Link>
                <Link href="/promotions">Promotions</Link>
                <Link href="/gift-cards">Gift Cards</Link>
                <Link href="/hours-location">Hours &amp; Location</Link>
                <Link href="/faq">FAQ</Link>
                <Link href="/contact">Contact Us</Link>
              </div>
            </div>
            <div className="nav-item">
              <button aria-haspopup="true">About <span style={{ fontSize: '10px' }}>▾</span></button>
              <div className="dropdown">
                <Link href="/who-we-are">Who We Are</Link>
                <Link href="/in-the-news">In the News</Link>
                <Link href="/wellness-architecture">Wellness Architecture</Link>
                <Link href="/green-commitment">Green Commitment</Link>
                <Link href="/careers">Careers</Link>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </div>
            </div>
          </nav>
          <div className="nav-cta">
            <a className="nav-phone" href="tel:+12013338116">201.333.8116</a>
            <a className="btn btn-gold btn-nav" href="https://omlife.floathelm.com/booking" target="_blank" rel="noopener noreferrer">Book now</a>
            <button className="hamburger" aria-label="Open menu" aria-expanded={drawerOpen} onClick={toggleDrawer}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>
      
      <div className={`drawer ${drawerOpen ? "open" : ""}`} aria-hidden={!drawerOpen}>
        <div className="d-head">
          <Link className="d-logo" href="/" onClick={toggleDrawer}>om<span>.</span>life</Link>
          <button className="d-close" onClick={toggleDrawer} aria-label="Close menu"><span className="x">✕</span> Close</button>
        </div>
        <nav aria-label="Mobile">
          <div className={`d-item ${expandedItems['services'] ? 'expanded' : ''}`}>
            <button className="d-toggle" aria-expanded={expandedItems['services'] || false} onClick={() => toggleSub('services')}>Services <span className="chev">▾</span></button>
            <div className="d-sub">
              <Link href="/services" style={{ fontWeight: 800, color: '#fff' }} onClick={toggleDrawer}>All Services</Link>
              <Link href="/float-therapy-jersey-city" onClick={toggleDrawer}>Float Therapy</Link>
              <Link href="/fire-and-ice-jersey-city" onClick={toggleDrawer}>Fire &amp; Ice</Link>
              <Link href="/infrared-sauna-jersey-city" onClick={toggleDrawer}>Infrared Sauna</Link>
              <Link href="/massage-therapy-jersey-city" onClick={toggleDrawer}>Massage Therapy</Link>
              <Link href="/hypno-reiki-jersey-city" onClick={toggleDrawer}>Hypno-Reiki Therapy</Link>
              <Link href="/fascial-stretch-jersey-city" onClick={toggleDrawer}>Fascial Stretch Therapy</Link>
              <Link href="/normatec-jersey-city" onClick={toggleDrawer}>NormaTec Recovery</Link>
              <Link href="/sonic-vibration-jersey-city" onClick={toggleDrawer}>Sonic Vibration Therapy</Link>
              <Link href="/breathwork-jersey-city" onClick={toggleDrawer}>Breathwork</Link>
              <Link href="/corporate-wellness-jersey-city" onClick={toggleDrawer}>Corporate Wellness</Link>
            </div>
          </div>
          <div className="d-item"><Link className="d-link" href="/memberships" onClick={toggleDrawer}>Memberships</Link></div>
          <div className={`d-item ${expandedItems['plan'] ? 'expanded' : ''}`}>
            <button className="d-toggle" aria-expanded={expandedItems['plan'] || false} onClick={() => toggleSub('plan')}>Plan Your Visit <span className="chev">▾</span></button>
            <div className="d-sub">
              <Link href="/pricing" onClick={toggleDrawer}>Pricing</Link>
              <Link href="/promotions" onClick={toggleDrawer}>Promotions</Link>
              <Link href="/gift-cards" onClick={toggleDrawer}>Gift Cards</Link>
              <Link href="/hours-location" onClick={toggleDrawer}>Hours &amp; Location</Link>
              <Link href="/faq" onClick={toggleDrawer}>FAQ</Link>
              <Link href="/contact" onClick={toggleDrawer}>Contact Us</Link>
            </div>
          </div>
          <div className={`d-item ${expandedItems['about'] ? 'expanded' : ''}`}>
            <button className="d-toggle" aria-expanded={expandedItems['about'] || false} onClick={() => toggleSub('about')}>About <span className="chev">▾</span></button>
            <div className="d-sub">
              <Link href="/who-we-are" onClick={toggleDrawer}>Who We Are</Link>
              <Link href="/in-the-news" onClick={toggleDrawer}>In the News</Link>
              <Link href="/wellness-architecture" onClick={toggleDrawer}>Wellness Architecture</Link>
              <Link href="/green-commitment" onClick={toggleDrawer}>Green Commitment</Link>
              <Link href="/careers" onClick={toggleDrawer}>Careers</Link>
              <Link href="/privacy-policy" onClick={toggleDrawer}>Privacy Policy</Link>
            </div>
          </div>
        </nav>
        <div className="d-contact">
          <a href="tel:+12013338116">201.333.8116</a>
          <a href="mailto:info@om.life">info@om.life</a>
          <span>18 Park View Ave, Suite 2A, Jersey City, NJ 07302</span>
        </div>
        <div className="d-book"><a className="btn btn-gold" style={{ width: '100%' }} href="https://omlife.floathelm.com/booking" target="_blank" rel="noopener noreferrer" onClick={toggleDrawer}>Book now</a></div>
        <div className="d-social">
          <a href="https://www.instagram.com/omlifewellness/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="http://www.facebook.com/omlifewellness" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://www.yelp.com/biz/om-life-wellness-spa-jersey-city" target="_blank" rel="noopener noreferrer">Yelp</a>
        </div>
      </div>
    </>
  );
}
