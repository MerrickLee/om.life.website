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
          <Link href="#">Float Therapy</Link>
          <Link href="#">Fire &amp; Ice</Link>
          <Link href="#">Infrared Sauna</Link>
          <Link href="#">Massage Therapy</Link>
          <Link href="#">The Light System</Link>
          <Link href="#">All services</Link>
        </div>
        <div>
          <h4>Plan Your Visit</h4>
          <Link href="#">Pricing</Link>
          <Link href="#">Memberships</Link>
          <Link href="#">Gift Cards</Link>
          <Link href="#">Promotions</Link>
          <Link href="#">Hours &amp; Location</Link>
          <Link href="#">FAQ</Link>
        </div>
        <div>
          <h4>About</h4>
          <Link href="#">Our Story</Link>
          <Link href="#">Wellness Journal</Link>
          <Link href="#">Corporate Wellness</Link>
          <Link href="#">Careers</Link>
          <Link href="#">Privacy Policy</Link>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2026 om.life, LLC. All rights reserved.</span>
        <span>Mon, Wed–Fri 10:30–7:30 · Sat–Sun 9:30–6:30 · Closed Tue</span>
      </div>
    </footer>
  );
}
