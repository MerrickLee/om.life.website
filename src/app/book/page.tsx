import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Session | om.life Wellness Spa Jersey City",
  description: "Book float therapy, infrared sauna, Fire & Ice, massage and more at om.life in Jersey City. Online booking in about sixty seconds.",
};

export default function BookPage() {
  return (
    <>
      
      <div>
  <main className="page active">
    <div className="page-hero"><div className="wrap">
        <p className="crumb"><a href="index.html">Home</a> / Book</p>
        <p className="eyebrow">Book Your Session</p>
        <h1>Reserve your reset</h1>
        <p className="lede">Pick a service, choose a time, and you're done — about sixty seconds, start to finish.</p>
      </div></div>
    <div className="section"><div className="wrap" style={{maxWidth: 860}}>
        <h2 style={{fontSize: 18, marginBottom: 8}}>1 · Choose a service</h2>
        <div id="bookServices" className="tabs" style={{margin: '18px 0 34px'}}><button className="tab" aria-selected="true">Float Therapy</button><button className="tab">Fire &amp; Ice</button><button className="tab">Infrared Sauna</button><button className="tab">Massage Therapy</button><button className="tab">Hypno-Reiki Therapy</button><button className="tab">Fascial Stretch Therapy</button><button className="tab">NormaTec Recovery</button><button className="tab">Sonic Vibration Therapy</button><button className="tab">Breathwork</button><button className="tab">Corporate Wellness</button></div>
        <h2 style={{fontSize: 18, marginBottom: 8}}>2 · Choose a time</h2>
        <div className="tabs" id="bookTimes" style={{margin: '18px 0 34px'}}>
          <button className="tab">Today 4:30 PM</button>
          <button className="tab">Today 6:00 PM</button>
          <button className="tab">Tomorrow 10:30 AM</button>
          <button className="tab">Tomorrow 12:00 PM</button>
          <button className="tab">Sat 9:30 AM</button>
          <button className="tab">Sun 11:00 AM</button>
        </div>
        <button className="btn btn-gold">Confirm booking</button>
        <div id="bookConfirm" style={{display: 'none', marginTop: 28, background: '#fff', border: '1px solid var(--line)', borderLeft: '4px solid var(--gold)', borderRadius: 'var(--radius)', padding: 26}}>
          <h3 style={{fontSize: 15, marginBottom: 8, color: 'var(--plum)'}}>You're booked ✓</h3>
          <p id="bookSummary" style={{fontSize: 15, color: 'rgba(34,26,51,.8)'}} />
          <p style={{fontSize: '13.5px', color: 'rgba(34,26,51,.6)', marginTop: 10}}>A confirmation email with prep tips is on its way. Arrive 15 minutes early — the tea is on us.</p>
        </div>
        <p className="note">Prototype only. In production this page connects directly to the FloatHelm booking system (embedded or via API) so guests complete real bookings without leaving the site — a big conversion win versus today's redirect to a separate storefront.</p>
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