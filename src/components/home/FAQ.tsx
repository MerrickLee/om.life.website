export default function FAQ() {
  return (
    <section className="section reviews" id="faq">
      <div className="wrap">
        <p className="eyebrow" style={{ textAlign: "center" }}>Questions, Answered</p>
        <h2 style={{ textAlign: "center" }}>Jersey City wellness spa FAQs</h2>
        <div className="faq-list">
          <details open>
            <summary>I've never floated before. What should I expect?</summary>
            <div className="faq-a">You'll shower, step into a private tank filled with skin-temperature water and 1,000 lbs of Epsom salt, and float effortlessly for 60 minutes. Lights and music are in your control. Most first-timers take about 15 minutes to fully let go — and then wonder where the hour went.</div>
          </details>
          <details>
            <summary>Can I really use my FSA or HSA card?</summary>
            <div className="faq-a">Yes — many of our therapies qualify as eligible medical expenses, particularly when supporting a diagnosed condition like chronic pain, anxiety, or muscle injury. Eligibility depends on your plan; our front desk can walk you through it, and we recommend confirming with your plan administrator.</div>
          </details>
          <details>
            <summary>How do I book, and what if I need to reschedule?</summary>
            <div className="faq-a">Book online in about a minute, or call us at 201.333.8116. If plans change, please give us 24 hours' notice so we can offer your spot to another guest.</div>
          </details>
          <details>
            <summary>Which service should I start with if I'm stressed and burned out?</summary>
            <div className="faq-a">Float therapy is our most popular first visit for exactly this — it's the quickest way to give your nervous system a true break. If sitting still isn't your thing yet, start with a Fire &amp; Ice session or a massage and work your way in.</div>
          </details>
          <details>
            <summary>Where is om.life located and is there parking?</summary>
            <div className="faq-a">We're at 18 Park View Avenue, Suite 2A in downtown Jersey City, a short walk from the Grove Street PATH. Street parking is available nearby, and we're happy to point you to the easiest options when you book.</div>
          </details>
          <details>
            <summary>Can I combine services in one visit?</summary>
            <div className="faq-a">Absolutely — many guests pair a sauna with a float, or a massage with NormaTec compression. Ask about our combo sessions and memberships, which are built around exactly this.</div>
          </details>
        </div>
      </div>
    </section>
  );
}
