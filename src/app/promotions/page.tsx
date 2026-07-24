import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Promotions & Special Packages | om.life Jersey City",
  description: "Current special packages at om.life Jersey City — couples escapes, intro bundles, and guided AM cold plunge sessions.",
};

export default function PromotionsPage() {
  return (
    <>
      
      <div>
  <main className="page active">
    <div className="page-hero"><div className="wrap">
        <p className="crumb"><a href="/">Home</a> / Plan Your Visit / Promotions</p>
        <p className="eyebrow">Promotions</p>
        <h1>Special packages &amp; limited offers</h1>
        <p className="lede">Bundles built to make your first visits — or your favorite rituals — easier on the wallet.</p>
      </div></div>
    <div className="section"><div className="wrap">
        <div className="mem-grid">
          <div className="mem">
            <h3>Reset Package</h3>
            <div className="mem-price">$264 <small style={{textDecoration: 'line-through', color: 'rgba(34,26,51,.4)'}}>$352</small></div>
            <ul className="mem-inc"><li>Multi-session wellness bundle for one guest</li><li>Credits expire 30 days after first appointment</li></ul>
            <p className="mem-detail">Non-shareable · Limit one purchase per guest</p>
            <a className="btn btn-gold" href="https://omlife.floathelm.com/store" target="_blank" rel="noopener noreferrer">Book now</a>
          </div>
          <div className="mem featured">
            <h3 style={{color: '#fff'}}>Couples Escape</h3>
            <div className="mem-price" style={{color: 'var(--gold)'}}>$269 <small style={{textDecoration: 'line-through', color: 'rgba(247,245,250,.4)'}}>$288</small></div>
            <ul className="mem-inc"><li>30-minute infrared sauna session for two</li><li>Two 60-minute float sessions</li></ul>
            <p className="mem-detail">Designed for two guests · Services scheduled for the same day</p>
            <a className="btn btn-gold" href="https://omlife.floathelm.com/store" target="_blank" rel="noopener noreferrer">Book now</a>
          </div>
          <div className="mem">
            <h3>AM Cold Plunge</h3>
            <div className="mem-price">$44</div>
            <ul className="mem-inc"><li>Guided morning ice bath, up to 6 minutes</li><li>Mon, Wed, Thu, Fri · 7:45–9:15am</li><li>Facilitated by an om.life team member</li></ul>
            <p className="mem-detail">The best meeting you'll take before 9am.</p>
            <a className="btn btn-gold" href="https://omlife.floathelm.com/store" target="_blank" rel="noopener noreferrer">Book now</a>
          </div>
        </div>
        <p className="note">Production build: sync this page with live FloatHelm packages so expired promos automatically disappear.</p>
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