import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gift Cards | om.life Wellness Spa Jersey City",
  description: "Give the gift of true quiet. om.life digital gift cards for floats, saunas, massage and more — delivered instantly.",
};

export default function GiftCardsPage() {
  return (
    <>
      
      <div>
  <main className="page active">
    <div className="page-hero"><div className="wrap">
        <p className="crumb"><a href="/">Home</a> / Plan Your Visit / Gift Cards</p>
        <p className="eyebrow">Gift Cards</p>
        <h1>Give someone an hour of true quiet</h1>
        <p className="lede">The rarest gift in the NYC metro: genuine, uninterrupted calm. Digital gift cards are delivered instantly and never expire.</p>
      </div></div>
    <div className="section"><div className="wrap">
        <div className="mem-grid">
          <div className="mem">
            <h3>The First Float</h3>
            <div className="mem-price">$114</div>
            <ul className="mem-inc"><li>One 60-minute float session</li><li>The perfect introduction to om.life</li></ul>
            <p className="mem-detail">For the friend who "can never switch off."</p>
            <a className="btn btn-gold" href="https://omlife.floathelm.com/store" target="_blank" rel="noopener noreferrer">Gift this</a>
          </div>
          <div className="mem featured">
            <h3 style={{color: '#fff'}}>Couples Escape</h3>
            <div className="mem-price" style={{color: 'var(--gold)'}}>$269</div>
            <ul className="mem-inc"><li>30-minute infrared sauna for two</li><li>Two 60-minute float sessions</li></ul>
            <p className="mem-detail">Anniversaries, weddings, or a very good apology.</p>
            <a className="btn btn-gold" href="https://omlife.floathelm.com/store" target="_blank" rel="noopener noreferrer">Gift this</a>
          </div>
          <div className="mem">
            <h3>Choose an Amount</h3>
            <div className="mem-price">$50+</div>
            <ul className="mem-inc"><li>Any value, usable on any service</li><li>Delivered by email, instantly or scheduled</li></ul>
            <p className="mem-detail">Let them pick their own path to calm.</p>
            <a className="btn btn-gold" href="https://omlife.floathelm.com/store" target="_blank" rel="noopener noreferrer">Gift this</a>
          </div>
        </div>
        <p className="note">Prototype only. In production this page connects to FloatHelm gift card checkout, keeping the purchase on-site and fully branded.</p>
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