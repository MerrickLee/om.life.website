export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div>
          <p className="eyebrow">Modern Recovery Spa · Jersey City, NJ</p>
          <h1>Reset your nervous system. <em>Reclaim your calm.</em></h1>
          <p className="lede">Float therapy, infrared sauna, cold plunge, massage and breathwork — engineered for people whose days never slow down. Ten minutes from the PATH. A world away from your inbox.</p>
          <div className="hero-ctas">
            <a className="btn btn-gold" href="https://omlife.floathelm.com/store" target="_blank" rel="noopener noreferrer">Book Appointment</a>
            <a className="btn btn-ghost" href="#services">Explore services</a>
          </div>
          <ul className="hero-proof">
            <li><span className="dot"></span> FSA &amp; HSA accepted</li>
            <li><span className="dot"></span> Jersey City since 2017</li>
            <li><span className="dot"></span> Hundreds of 5-star reviews</li>
          </ul>
        </div>
        <div className="breath-wrap" aria-hidden="true">
          <div className="breath">
            <div className="breath-core">
              <span className="b-word">Breathe</span>
              <span className="b-sub">in · hold · out</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
