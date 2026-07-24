import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | om.life Wellness Spa Jersey City",
  description: "Questions about services, custom memberships, corporate wellness or gifting? Contact om.life — we reply within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      
      <div>
  <main className="page active">
    <div className="page-hero"><div className="wrap">
        <p className="crumb"><a href="index.html">Home</a> / Plan Your Visit / Contact</p>
        <p className="eyebrow">Contact Us</p>
        <h1>We'd love to hear from you</h1>
        <p className="lede">Questions about services, custom memberships, corporate wellness, or gifting? Reach out — a real human will get back to you within 24 hours.</p>
      </div></div>
    <div className="section"><div className="wrap">
        <div className="two-col">
          <div className="form">
            <div><label htmlFor="cname">Name</label><input id="cname" type="text" placeholder="Your name" /></div>
            <div><label htmlFor="cemail">Email</label><input id="cemail" type="email" placeholder="you@email.com" /></div>
            <div><label htmlFor="ctopic">Topic</label><select id="ctopic"><option>General question</option><option>Custom membership</option><option>Corporate wellness</option><option>Gift cards</option><option>Press</option></select></div>
            <div><label htmlFor="cmsg">Message</label><textarea id="cmsg" placeholder="How can we help?" defaultValue={""} /></div>
            <button className="btn btn-gold">Send message</button>
          </div>
          <div>
            <div className="visit-item"><h3>Call or email</h3><p><a href="tel:+12013338116">201.333.8116</a><br /><a href="mailto:info@om.life">info@om.life</a></p></div>
            <div className="visit-item"><h3>Visit</h3><p>18 Park View Avenue, Suite 2A<br />Jersey City, NJ 07302</p></div>
            <div className="visit-item"><h3>Hours</h3><p>Mon, Wed–Fri: 10:30am – 7:30pm<br />Sat–Sun: 9:30am – 6:30pm · Closed Tue</p></div>
            <div className="visit-item"><h3>Social</h3><p><a href="https://www.instagram.com/omlifewellness/">Instagram</a> · <a href="http://www.facebook.com/omlifewellness">Facebook</a> · <a href="https://www.yelp.com/biz/om-life-wellness-spa-jersey-city">Yelp</a></p></div>
          </div>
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