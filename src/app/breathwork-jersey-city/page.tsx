import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Breathwork in Jersey City, NJ | om.life",
  description: "An 80-minute psychedelic breathwork journey — active circular breathing enhanced by music and sound healing, connecting mind, body, and spirit.",
};

export default function BreathworkJerseyCityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Service", "name": "Breathwork", "description": "An 80-minute psychedelic breathwork journey \u2014 active circular breathing enhanced by music and sound healing, connecting mind, body, and spirit.", "areaServed": "Jersey City, NJ", "provider": {"@type": "HealthAndBeautyBusiness", "name": "om.life Wellness", "telephone": "+12013338116", "address": {"@type": "PostalAddress", "streetAddress": "18 Park View Avenue, Suite 2A", "addressLocality": "Jersey City", "addressRegion": "NJ", "postalCode": "07302"}}}) }} />
      <div>
  <main className="page active">
    <div className="page-hero"><div className="wrap">
        <p className="crumb"><a href="/">Home</a> / <a href="/services">Services</a> / Breathwork</p>
        <p className="eyebrow">Guided breathing journeys · Jersey City, NJ</p>
        <h1>Breathwork</h1>
        <p className="lede">An 80-minute psychedelic breathwork journey — active circular breathing enhanced by music and sound healing, connecting mind, body, and spirit.</p>
        <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 28}}>
          <a className="btn btn-gold" href="https://omlife.floathelm.com/store" target="_blank" rel="noopener noreferrer">Book breathwork</a>
          <a className="btn btn-ghost" href="/pricing">See pricing</a>
        </div>
      </div></div>
    <div className="section"><div className="wrap">
        <div className="two-col">
          <div className="prose"><p>Guided breathing cycles help return you to a healing frequency, releasing stress the body has been holding for months. Many guests describe their first journey as one of the most powerful experiences of their year. No experience necessary — your facilitator guides every breath.</p></div>
          <div>
            <div className="img-panel" style={{minHeight: 260, marginBottom: 24}}>Photo · breathwork</div>
            <div style={{background: '#fff', border: '1px solid var(--line)', borderRadius: 'var(--radius)', padding: 26}}>
              <h3 style={{fontSize: 14, marginBottom: 14}}>Session pricing</h3>
              <div className="price-row" style={{padding: '12px 0'}}><span className="p-name" style={{fontWeight: 600, fontSize: '14.5px'}}>Psychedelic breathwork journey · 80 min</span><span className="p-amt" style={{fontSize: 15}}>$191</span></div>
              <a className="btn btn-gold" style={{width: '100%', marginTop: 18}} href="https://omlife.floathelm.com/store" target="_blank" rel="noopener noreferrer">Book now</a>
            </div>
          </div>
        </div>
        <div className="benefits"><div className="benefit"><h3>Deep release</h3><p>Let go of what the body's been carrying</p></div><div className="benefit"><h3>Fully guided</h3><p>Music, sound healing, and expert facilitation</p></div><div className="benefit"><h3>No experience needed</h3><p>Just show up and breathe</p></div></div>
      </div></div>
    <div className="section reviews-bg" style={{paddingTop: 'clamp(40px,6vw,64px)', paddingBottom: 'clamp(40px,6vw,64px)'}}><div className="wrap">
        <p className="eyebrow">Keep exploring</p>
        <h2 style={{fontSize: 'clamp(20px,2.6vw,28px)'}}>Guests also book</h2>
        <div className="cards" style={{marginTop: 34}}><a className="card" href="/corporate-wellness-jersey-city"><div className="card-img "><span className="ph">Photo · corporate wellness</span></div><div className="card-body"><h3>Corporate Wellness</h3><p>Bring the reset to your team — private bookings and wellness programs for companies across the NYC metro.</p><span className="card-link">Learn more →</span></div></a><a className="card" href="/float-therapy-jersey-city"><div className="card-img "><span className="ph">Photo · float therapy</span></div><div className="card-body"><h3>Float Therapy</h3><p>Sixty weightless minutes in a zero-gravity Epsom salt tank. The fastest off-switch we know of for a racing mind.</p><span className="card-link">Learn more →</span></div></a><a className="card" href="/fire-and-ice-jersey-city"><div className="card-img v2"><span className="ph">Photo · fire &amp; ice</span></div><div className="card-body"><h3>Fire &amp; Ice</h3><p>Private suite pairing infrared sauna with a cold plunge. Contrast therapy that leaves you clear-headed for hours.</p><span className="card-link">Learn more →</span></div></a></div>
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