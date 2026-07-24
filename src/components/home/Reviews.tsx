export default function Reviews() {
  return (
    <section className="section reviews">
      <div className="wrap">
        <p className="eyebrow">Guest Stories</p>
        <h2>Rated 5 stars by the people who needed it most</h2>
        <div className="review-grid">
          <figure className="review">
            <div className="stars" aria-label="5 stars">★★★★★</div>
            <p>"Amazing place for all of your recovery needs. The owner is very involved and has created an awesome environment to recover properly. I came for my body — I stayed for what it does for my mind."</p>
            <cite>Nestor T. <span>Float &amp; membership guest</span></cite>
          </figure>
          <figure className="review">
            <div className="stars" aria-label="5 stars">★★★★★</div>
            <p>"I book a float every other Friday after work. It's the only 60 minutes of my week with no phone, no noise, no one needing anything from me. I sleep better that whole weekend."</p>
            <cite>Priya S. <span>Float therapy guest</span></cite>
          </figure>
          <figure className="review">
            <div className="stars" aria-label="5 stars">★★★★★</div>
            <p>"The Fire &amp; Ice suite is my reset button. Sauna, plunge, repeat — I walk out feeling like a different person than the one who walked in from the PATH an hour earlier."</p>
            <cite>Marcus D. <span>Fire &amp; Ice guest</span></cite>
          </figure>
        </div>
        <p style={{ marginTop: "34px", fontSize: "14px", color: "rgba(34,26,51,.6)" }}>
          Note for build: pull live Google reviews via API and mark up with Review schema. Placeholder quotes 2–3 to be replaced with real guest reviews.
        </p>
      </div>
    </section>
  );
}
