import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fire & Ice in Jersey City, NJ | om.life",
  description: "Fire & Ice combines the healing heat of a full-spectrum infrared sauna with the jolt of a cold plunge in one private 45-minute suite: 26 minutes of sa…",
};

export default function FireAndIceJerseyCityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Service", "name": "Fire & Ice", "description": "Fire & Ice combines the healing heat of a full-spectrum infrared sauna with the jolt of a cold plunge in one private 45-minute suite: 26 minutes of sauna, up to 6 minutes of cold.", "areaServed": "Jersey City, NJ", "provider": {"@type": "HealthAndBeautyBusiness", "name": "om.life Wellness", "telephone": "+12013338116", "address": {"@type": "PostalAddress", "streetAddress": "18 Park View Avenue, Suite 2A", "addressLocality": "Jersey City", "addressRegion": "NJ", "postalCode": "07302"}}}) }} />
      <div>
  <main className="page active">
    <div className="page-hero"><div className="wrap">
        <p className="crumb"><a href="/">Home</a> / <a href="/services">Services</a> / Fire &amp; Ice</p>
        <p className="eyebrow">Contrast therapy, private suite · Jersey City, NJ</p>
        <h1>Fire &amp; Ice</h1>
        <p className="lede">Fire &amp; Ice combines the healing heat of a full-spectrum infrared sauna with the jolt of a cold plunge in one private 45-minute suite: 26 minutes of sauna, up to 6 minutes of cold.</p>
        <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 28}}>
          <a className="btn btn-gold" href="https://omlife.floathelm.com/store/services/1235924" target="_blank" rel="noopener noreferrer">Book fire &amp; ice</a>
          <a className="btn btn-ghost" href="/pricing">See pricing</a>
        </div>
      </div></div>
    <div className="section"><div className="wrap">
        <div className="two-col">
          <div className="prose"><p>Alternating heat and cold drives circulation, eases inflammation, and produces the kind of clear-headed, energized calm that regular guests plan their week around. New to cold exposure? Our team will walk you through breathing and pacing — and our facilitated AM Cold Plunge sessions are the perfect on-ramp.</p></div>
          <div>
            <div className="img-panel" style={{minHeight: 260, marginBottom: 24}}>Photo · fire &amp; ice</div>
            <div style={{background: '#fff', border: '1px solid var(--line)', borderRadius: 'var(--radius)', padding: 26}}>
              <h3 style={{fontSize: 14, marginBottom: 14}}>Session pricing</h3>
              <div className="price-row" style={{padding: '12px 0'}}><span className="p-name" style={{fontWeight: 600, fontSize: '14.5px'}}>Infrared sauna + cold plunge · 45 min</span><span className="p-amt" style={{fontSize: 15}}>$88</span></div><div className="price-row" style={{padding: '12px 0'}}><span className="p-name" style={{fontWeight: 600, fontSize: '14.5px'}}>AM cold plunge · Mon/Wed/Fri · 6 min</span><span className="p-amt" style={{fontSize: 15}}>$44</span></div>
              <a className="btn btn-gold" style={{width: '100%', marginTop: 18}} href="https://omlife.floathelm.com/store/services/1235924" target="_blank" rel="noopener noreferrer">Book now</a>
            </div>
          </div>
        </div>
        <div className="benefits"><div className="benefit"><h3>Circulation boost</h3><p>Heat-cold contrast gets blood moving</p></div><div className="benefit"><h3>Recovery &amp; inflammation</h3><p>A favorite of athletes and weekend warriors</p></div><div className="benefit"><h3>Mood &amp; energy</h3><p>Most guests leave noticeably sharper</p></div></div>
      </div></div>
    <div className="section reviews-bg" style={{paddingTop: 'clamp(40px,6vw,64px)', paddingBottom: 'clamp(40px,6vw,64px)'}}><div className="wrap">
        <p className="eyebrow">Keep exploring</p>
        <h2 style={{fontSize: 'clamp(20px,2.6vw,28px)'}}>Guests also book</h2>
        <div className="cards" style={{marginTop: 34}}><a className="card" href="/infrared-sauna-jersey-city"><div className="card-img v3"><span className="ph">Photo · infrared sauna</span></div><div className="card-body"><h3>Infrared Sauna</h3><p>Full-spectrum infrared heat in a private room. Sweat out the week, ease sore muscles, sleep better tonight.</p><span className="card-link">Learn more →</span></div></a><a className="card" href="/massage-therapy-jersey-city"><div className="card-img "><span className="ph">Photo · massage therapy</span></div><div className="card-body"><h3>Massage Therapy</h3><p>Swedish massage with anti-inflammatory oils, tailored to where your body holds its tension.</p><span className="card-link">Learn more →</span></div></a><a className="card" href="/hypno-reiki-jersey-city"><div className="card-img v2"><span className="ph">Photo · hypno-reiki therapy</span></div><div className="card-body"><h3>Hypno-Reiki Therapy</h3><p>Clinical hypnotherapy paired with reiki — a deeply restorative session for stress, sleep, and stuck patterns.</p><span className="card-link">Learn more →</span></div></a></div>
      </div></div>
  </main>
  <footer>
    <div className="foot-inner">
      <div>
        <div className="foot-logo">om<span>.</span>life</div>
        <p>Jersey City's modern recovery spa — where ancient knowledge meets modern technology.</p>
        <p style={{marginTop: 16}}>18 Park View Ave, Suite 2A<br />Jersey City, NJ 07302<br /><a href="tel:+12013338116" style={{display: 'inline', padding: 0}}>201.333.8116</a> · <a href="mailto:info@om.life" style={{display: 'inline', padding: 0}}>info@om.life</a></p>
      </div>
      <div>
        <h4>Services</h4>
        <a href="/float-therapy-jersey-city">Float Therapy</a>
        <a href="/fire-and-ice-jersey-city">Fire &amp; Ice</a>
        <a href="/infrared-sauna-jersey-city">Infrared Sauna</a>
        <a href="/massage-therapy-jersey-city">Massage Therapy</a>
        <a href="/services">All services</a>
      </div>
      <div>
        <h4>Plan Your Visit</h4>
        <a href="/pricing">Pricing</a>
        <a href="/memberships">Memberships</a>
        <a href="/gift-cards">Gift Cards</a>
        <a href="/promotions">Promotions</a>
        <a href="/hours-location">Hours &amp; Location</a>
        <a href="/faq">FAQ</a>
      </div>
      <div>
        <h4>About</h4>
        <a href="/who-we-are">Who We Are</a>
        <a href="/in-the-news">In the News</a>
        <a href="/wellness-architecture">Wellness Architecture</a>
        <a href="/green-commitment">Green Commitment</a>
        <a href="/careers">Careers</a>
        <a href="/privacy-policy">Privacy Policy</a>
      </div>
    </div>
    <div className="foot-bottom">
      <span>© 2026 om.life, LLC. All rights reserved.</span>
      <span>Mon, Wed–Fri 10:30–7:30 · Sat–Sun 9:30–6:30 · Closed Tue</span>
    </div>
  </footer>
</div>
    </>
  );
}