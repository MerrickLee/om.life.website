import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "In the News | om.life Wellness Spa Jersey City",
  description: "Press coverage of om.life, Jersey City's modern recovery spa.",
};

export default function InTheNewsPage() {
  return (
    <>
      
      <div>
  <main className="page active">
    <div className="page-hero"><div className="wrap">
        <p className="crumb"><a href="index.html">Home</a> / About / In the News</p>
        <p className="eyebrow">In the News</p>
        <h1>What people are saying about om.life</h1>
      </div></div>
    <div className="section"><div className="wrap">
        <div className="press-list">
          <a className="press" href="https://bestofnj.com/features/om-life-brings-floatation-therapy-jersey-city/" target="_blank" rel="noopener">
            <div className="p-src">Best of NJ</div>
            <h3>om.life brings floatation therapy to Jersey City</h3>
            <p>A feature on the spa's opening, its founder's vision, and how more than a thousand guests found their calm in the first six months.</p>
          </a>
          <a className="press" href="#">
            <div className="p-src">Hoboken Girl</div>
            <h3>Floatation therapy in Jersey City at om.life</h3>
            <p>"Floating in a tank concentrated with more salt than the Dead Sea is the most rejuvenating experience."</p>
          </a>
          <a className="press" href="#">
            <div className="p-src">Placeholder</div>
            <h3>Add remaining press features here</h3>
            <p>Production build: each press item links to the original article with publication logo, date, and a one-line pull quote.</p>
          </a>
          <a className="press" href="#">
            <div className="p-src">Press inquiries</div>
            <h3>Writing about wellness in the NYC metro?</h3>
            <p>We'd love to host you. Email info@om.life with "Press" in the subject line.</p>
          </a>
        </div>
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
        <a href="float-therapy-jersey-city.html">Float Therapy</a>
        <a href="fire-and-ice-jersey-city.html">Fire &amp; Ice</a>
        <a href="infrared-sauna-jersey-city.html">Infrared Sauna</a>
        <a href="massage-therapy-jersey-city.html">Massage Therapy</a>
        <a href="services.html">All services</a>
      </div>
      <div>
        <h4>Plan Your Visit</h4>
        <a href="pricing.html">Pricing</a>
        <a href="memberships.html">Memberships</a>
        <a href="gift-cards.html">Gift Cards</a>
        <a href="promotions.html">Promotions</a>
        <a href="hours-location.html">Hours &amp; Location</a>
        <a href="faq.html">FAQ</a>
      </div>
      <div>
        <h4>About</h4>
        <a href="who-we-are.html">Who We Are</a>
        <a href="in-the-news.html">In the News</a>
        <a href="wellness-architecture.html">Wellness Architecture</a>
        <a href="green-commitment.html">Green Commitment</a>
        <a href="careers.html">Careers</a>
        <a href="privacy-policy.html">Privacy Policy</a>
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