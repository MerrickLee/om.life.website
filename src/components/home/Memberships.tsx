export default function Memberships() {
  return (
    <section className="section" id="memberships" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="band" style={{ borderRadius: "var(--radius)", overflow: "hidden" }}>
          <div className="band-inner" style={{ padding: "clamp(44px,6vw,64px) clamp(28px,5vw,56px)" }}>
            <div>
              <p className="eyebrow">Memberships</p>
              <h2 style={{ fontSize: "clamp(24px,3vw,34px)" }}>Make the reset a ritual</h2>
              <p>One-off visits feel great. Monthly rituals change your baseline. Combo memberships bundle floats, sauna, cold plunge and more at member pricing — built around how often you actually want to come.</p>
            </div>
            <div className="band-right">
              <a className="btn btn-gold" href="#" title="Proposed URL: /memberships/">View memberships</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
