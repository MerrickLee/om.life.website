"use client";

import { useState } from "react";
import Link from "next/link";

export default function Services() {
  const [activeTab, setActiveTab] = useState("p-float");

  return (
    <section className="section" id="services">
      <div className="wrap">
        <p className="eyebrow">Wellness Services</p>
        <h2>Choose how you want to come back to yourself</h2>

        <div className="tabs" role="tablist" aria-label="Service categories">
          <button className="tab" role="tab" aria-selected={activeTab === "p-float"} onClick={() => setActiveTab("p-float")}>Deep Rest</button>
          <button className="tab" role="tab" aria-selected={activeTab === "p-heat"} onClick={() => setActiveTab("p-heat")}>Heat &amp; Cold</button>
          <button className="tab" role="tab" aria-selected={activeTab === "p-body"} onClick={() => setActiveTab("p-body")}>Bodywork</button>
          <button className="tab" role="tab" aria-selected={activeTab === "p-mind"} onClick={() => setActiveTab("p-mind")}>Mind</button>
        </div>

        <div className={`panel ${activeTab === "p-float" ? "active" : ""}`} id="p-float" role="tabpanel">
          <div className="cards">
            <Link className="card" href="#" title="Proposed URL: /services/float-therapy-jersey-city/">
              <div className="card-img"><span className="ph">Photo · float suite</span></div>
              <div className="card-body">
                <h3>Float Therapy</h3>
                <p>Sixty weightless minutes in a zero-gravity Epsom salt tank. The fastest off-switch we know of for a racing mind.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
            <Link className="card" href="#" title="Proposed URL: /services/light-system-jersey-city/">
              <div className="card-img v2"><span className="ph">Photo · light system room</span></div>
              <div className="card-body">
                <h3>The Light System</h3>
                <p>Our 24-unit light and frequency room. Recline, close your eyes, and let a full hour of deep rest do its work.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
            <Link className="card" href="#" title="Proposed URL: /services/sonic-vibration-therapy-jersey-city/">
              <div className="card-img v3"><span className="ph">Photo · sound lounge</span></div>
              <div className="card-body">
                <h3>Sonic Vibration Therapy</h3>
                <p>Low-frequency sound moves through the body while you lie still. Like a massage for your nervous system.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
          </div>
        </div>

        <div className={`panel ${activeTab === "p-heat" ? "active" : ""}`} id="p-heat" role="tabpanel">
          <div className="cards">
            <Link className="card" href="#" title="Proposed URL: /services/fire-and-ice-jersey-city/">
              <div className="card-img"><span className="ph">Photo · fire &amp; ice suite</span></div>
              <div className="card-body">
                <h3>Fire &amp; Ice</h3>
                <p>Private suite pairing infrared sauna with a cold plunge. Contrast therapy that leaves you clear-headed for hours.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
            <Link className="card" href="#" title="Proposed URL: /services/infrared-sauna-jersey-city/">
              <div className="card-img v2"><span className="ph">Photo · infrared sauna</span></div>
              <div className="card-body">
                <h3>Infrared Sauna</h3>
                <p>Full-spectrum infrared heat in a private room. Sweat out the week, ease sore muscles, sleep better tonight.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
            <Link className="card" href="#" title="Proposed URL: /services/normatec-recovery-jersey-city/">
              <div className="card-img v3"><span className="ph">Photo · NormaTec lounge</span></div>
              <div className="card-body">
                <h3>NormaTec Compression</h3>
                <p>Dynamic compression for legs and hips. A favorite of runners, lifters, and anyone who stands or commutes all day.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
          </div>
        </div>

        <div className={`panel ${activeTab === "p-body" ? "active" : ""}`} id="p-body" role="tabpanel">
          <div className="cards">
            <Link className="card" href="#" title="Proposed URL: /services/massage-therapy-jersey-city/">
              <div className="card-img"><span className="ph">Photo · massage room</span></div>
              <div className="card-body">
                <h3>Massage Therapy</h3>
                <p>Swedish massage with anti-inflammatory oils, tailored to where your body holds its tension.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
            <Link className="card" href="#" title="Proposed URL: /services/fascial-stretch-therapy-jersey-city/">
              <div className="card-img v2"><span className="ph">Photo · stretch table</span></div>
              <div className="card-body">
                <h3>Fascial Stretch Therapy</h3>
                <p>Assisted stretching that restores range of motion you forgot you had. Desk bodies, this one's for you.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
            <Link className="card" href="#" title="Proposed URL: /services/corporate-wellness-jersey-city/">
              <div className="card-img v3"><span className="ph">Photo · group session</span></div>
              <div className="card-body">
                <h3>Corporate Wellness</h3>
                <p>Bring the reset to your team — private bookings and wellness programs for companies across the NYC metro.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
          </div>
        </div>

        <div className={`panel ${activeTab === "p-mind" ? "active" : ""}`} id="p-mind" role="tabpanel">
          <div className="cards">
            <Link className="card" href="#" title="Proposed URL: /services/breathwork-jersey-city/">
              <div className="card-img"><span className="ph">Photo · breathwork studio</span></div>
              <div className="card-body">
                <h3>Guided Breathwork</h3>
                <p>Structured breathing cycles that downshift your stress response in a single session. No experience needed.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
            <Link className="card" href="#" title="Proposed URL: /services/hypno-reiki-jersey-city/">
              <div className="card-img v2"><span className="ph">Photo · therapy room</span></div>
              <div className="card-body">
                <h3>Hypno-Reiki Therapy</h3>
                <p>Clinical hypnotherapy paired with reiki — a deeply restorative session for stress, sleep, and stuck patterns.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
            <Link className="card" href="#" title="Proposed URL: /services/meditation-jersey-city/">
              <div className="card-img v3"><span className="ph">Photo · meditation space</span></div>
              <div className="card-body">
                <h3>Meditation Sessions</h3>
                <p>Guided sits in a space built for silence. The habit you keep meaning to start, made effortless.</p>
                <span className="card-link">Learn more →</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
