export default function PlanVisit() {
  return (
    <section className="section" id="visit" style={{ paddingTop: "20px" }}>
      <div className="wrap">
        <p className="eyebrow">Plan Your Visit</p>
        <h2>Ten minutes from the PATH, a world away</h2>
        <div className="visit-grid">
          <div className="visit-map">Embedded Google Map<br/>18 Park View Ave, Jersey City</div>
          <div className="visit-list">
            <div className="visit-item">
              <h3>Where we are</h3>
              <p>18 Park View Avenue, Suite 2A, Jersey City, NJ 07302 — an easy walk from Grove Street PATH and downtown JC. <a href="#">Get directions</a></p>
            </div>
            <div className="visit-item">
              <h3>Hours</h3>
              <p>Mon, Wed–Fri: 10:30am – 7:30pm · Sat–Sun: 9:30am – 6:30pm · Closed Tuesdays</p>
            </div>
            <div className="visit-item">
              <h3>Parking &amp; transit</h3>
              <p>Street parking is available nearby, and we're a short ride from Grove Street and Journal Square PATH stations. Coming from Manhattan? You can be here in under 25 minutes.</p>
            </div>
            <div className="visit-item">
              <h3>What to bring</h3>
              <p>Just yourself. Towels, robes, showers, and all amenities are provided. Arrive 15 minutes early for your first visit.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
