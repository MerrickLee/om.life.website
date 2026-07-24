"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);

  useEffect(() => {
    if (drawerOpen) {
      document.body.classList.add("drawer-open");
    } else {
      document.body.classList.remove("drawer-open");
    }
    return () => document.body.classList.remove("drawer-open");
  }, [drawerOpen]);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <div className="topbar"><strong>FSA &amp; HSA accepted</strong> on eligible therapies · New guests: first Light System hour on us</div>

      <header className="nav">
        <div className="nav-inner">
          <Link href="/" className="logo" aria-label="om.life home" onClick={closeDrawer}>om<span>.</span>life</Link>
          <nav className="links" aria-label="Primary">
            <Link href="#services">Services</Link>
            <Link href="#first-visit">First Visit</Link>
            <Link href="#memberships">Memberships</Link>
            <Link href="#visit">Plan Your Visit</Link>
            <Link href="#faq">FAQ</Link>
          </nav>
          <div className="nav-cta">
            <a className="nav-phone" href="tel:+12013338116">201.333.8116</a>
            <a className="btn btn-gold btn-nav" href="https://omlife.floathelm.com/store" target="_blank" rel="noopener noreferrer">Book now</a>
            <button 
              className={`hamburger ${drawerOpen ? "open" : ""}`} 
              id="hamburger" 
              aria-label="Open menu" 
              aria-expanded={drawerOpen} 
              aria-controls="drawer" 
              onClick={() => setDrawerOpen(!drawerOpen)}
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`drawer ${drawerOpen ? "open" : ""}`} id="drawer" aria-hidden={!drawerOpen}>
        <nav aria-label="Mobile">
          <div className={`d-item ${servicesExpanded ? "expanded" : ""}`} id="svcItem">
            <button className="d-toggle" aria-expanded={servicesExpanded} onClick={() => setServicesExpanded(!servicesExpanded)}>
              Services <span className="chev">▾</span>
            </button>
            <div className="d-sub">
              <div className="d-subhead">Deep Rest</div>
              <Link href="#services" onClick={closeDrawer}>Float Therapy</Link>
              <Link href="#services" onClick={closeDrawer}>The Light System</Link>
              <Link href="#services" onClick={closeDrawer}>Sonic Vibration Therapy</Link>
              <div className="d-subhead">Heat &amp; Cold</div>
              <Link href="#services" onClick={closeDrawer}>Fire &amp; Ice</Link>
              <Link href="#services" onClick={closeDrawer}>Infrared Sauna</Link>
              <Link href="#services" onClick={closeDrawer}>NormaTec Compression</Link>
              <div className="d-subhead">Bodywork &amp; Mind</div>
              <Link href="#services" onClick={closeDrawer}>Massage Therapy</Link>
              <Link href="#services" onClick={closeDrawer}>Fascial Stretch Therapy</Link>
              <Link href="#services" onClick={closeDrawer}>Guided Breathwork</Link>
              <Link href="#services" onClick={closeDrawer}>Hypno-Reiki Therapy</Link>
            </div>
          </div>
          <div className="d-item"><Link className="d-link" href="#first-visit" onClick={closeDrawer}>First Visit</Link></div>
          <div className="d-item"><Link className="d-link" href="#memberships" onClick={closeDrawer}>Memberships</Link></div>
          <div className="d-item"><Link className="d-link" href="#visit" onClick={closeDrawer}>Plan Your Visit</Link></div>
          <div className="d-item"><Link className="d-link" href="#faq" onClick={closeDrawer}>FAQ</Link></div>
        </nav>
        <div className="d-contact">
          <a href="tel:+12013338116">201.333.8116</a>
          <a href="mailto:info@om.life">info@om.life</a>
          <span>18 Park View Ave, Suite 2A, Jersey City, NJ 07302</span>
        </div>
        <div className="d-book">
          <a className="btn btn-gold" style={{width: "100%"}} href="https://omlife.floathelm.com/store" target="_blank" rel="noopener noreferrer">Book now</a>
        </div>
        <div className="d-social">
          <a href="https://www.instagram.com/omlifewellness/">Instagram</a>
          <a href="http://www.facebook.com/omlifewellness">Facebook</a>
          <a href="https://www.yelp.com/biz/om-life-wellness-spa-jersey-city">Yelp</a>
        </div>
      </div>
    </>
  );
}
