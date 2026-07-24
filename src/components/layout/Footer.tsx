import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="foot-inner">
        <div>
          <div className="foot-logo">om<span>.</span>life</div>
          <p>Jersey City's modern recovery spa — where ancient knowledge meets modern technology.</p>
          <p style={{marginTop: "16px"}}>18 Park View Ave, Suite 2A<br/>Jersey City, NJ 07302<br/>
            <a href="tel:+12013338116" style={{display: "inline", padding: 0}}>201.333.8116</a> · 
            <a href="mailto:info@om.life" style={{display: "inline", padding: 0}}>info@om.life</a>
          </p>
        </div>
        <div>
          <h4>Services</h4>
          <Link href="/float-therapy-jersey-city">Float Therapy</Link>
          <Link href="/fire-and-ice-jersey-city">Fire &amp; Ice</Link>
          <Link href="/infrared-sauna-jersey-city">Infrared Sauna</Link>
          <Link href="/massage-therapy-jersey-city">Massage Therapy</Link>
          <Link href="/hypno-reiki-jersey-city">Hypno-Reiki Therapy</Link>
          <Link href="/services">All services</Link>
        </div>
        <div>
          <h4>Plan Your Visit</h4>
          <Link href="/pricing">Pricing</Link>
          <Link href="/memberships">Memberships</Link>
          <Link href="/gift-cards">Gift Cards</Link>
          <Link href="/promotions">Promotions</Link>
          <Link href="/hours-location">Hours &amp; Location</Link>
          <Link href="/faq">FAQ</Link>
        </div>
        <div>
          <h4>About</h4>
          <Link href="/who-we-are">Who We Are</Link>
          <Link href="/in-the-news">In the News</Link>
          <Link href="/corporate-wellness-jersey-city">Corporate Wellness</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2026 om.life, LLC. All rights reserved.</span>
        <span>Mon, Wed–Fri 10:30–7:30 · Sat–Sun 9:30–6:30 · Closed Tue</span>
      </div>
    </footer>
  );
}
