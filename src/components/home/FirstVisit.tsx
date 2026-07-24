export default function FirstVisit() {
  return (
    <section className="section" id="first-visit">
      <div className="wrap">
        <p className="eyebrow">Your First Reset</p>
        <h2>Never done this before? Good.</h2>
        <p style={{ maxWidth: "58ch", marginTop: "16px", color: "rgba(34,26,51,.74)" }}>
          Most of our guests walked in the first time stressed, skeptical, and short on time. Here's exactly how it goes.
        </p>
        <div className="steps">
          <div className="step">
            <span className="step-k">Before</span>
            <h3>Book in 60 seconds</h3>
            <p>Pick a service and a time online. Not sure what to choose? Start with a float or a Fire &amp; Ice session — or call us and we'll match you to the right first visit.</p>
          </div>
          <div className="step">
            <span className="step-k">Arrival</span>
            <h3>Arrive 15 minutes early</h3>
            <p>We'll show you around, answer questions, and get you settled with tea. Everything you need — towels, robes, showers, amenities — is provided.</p>
          </div>
          <div className="step">
            <span className="step-k">After</span>
            <h3>Leave lighter</h3>
            <p>Take your time in our lounge before re-entering the world. Most guests describe the after-feeling as the deepest calm they've had in months.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
