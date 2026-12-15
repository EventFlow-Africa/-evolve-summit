"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, LockKeyhole } from "lucide-react";
import { eventConfig, registrationConfig } from "../../lib/event-config";

const tiers = eventConfig.tickets.map((tier) => ({ id: tier.id, name: tier.name, price: tier.displayPrice, regular: "regularDisplayPrice" in tier ? tier.regularDisplayPrice : undefined, detail: tier.description, featured: "featured" in tier && tier.featured }));

const stages = ["Ticket", "Attendee", "Payment"];

export default function RegistrationPreview() {
  const [selected, setSelected] = useState("creator");
  const [stage, setStage] = useState(0);
  const ticket = tiers.find((tier) => tier.id === selected) ?? tiers[1];

  return (
    <main className="registration-page">
      <header className="registration-header">
        <Link className="wordmark" href="/">EVOLVE<span>®</span><small>BUSINESS SUMMIT</small></Link>
        <span>REGISTRATION EXPERIENCE · PREVIEW</span>
      </header>
      <div className="registration-wrap">
        <Link href="/" className="registration-back"><ArrowLeft size={15}/> BACK TO SUMMIT</Link>
        <div className="registration-heading">
          <p className="kicker">YOUR PLACE IN THE ROOM</p>
          <h1>Registration<br/><em>preview.</em></h1>
          <p>This is a working preview of the planned registration journey. Official registration has not opened.</p>
        </div>
        <div className="registration-status"><span className="status-dot"/> PREVIEW ONLY <span>·</span> NO PERSONAL DETAILS OR PAYMENTS ARE BEING COLLECTED</div>
        <div className="registration-steps" aria-label="Registration stages">
          {stages.map((label, index) => <div className={stage === index ? "registration-step active" : "registration-step"} key={label}><span>{index + 1}</span>{label}</div>)}
        </div>

        {stage === 0 && <section className="registration-panel">
          <div className="registration-panel-heading"><div><p className="kicker">STEP 01 / SELECT A TICKET</p><h2>Choose your<br/><em>experience.</em></h2></div><span>PROPOSED PRICING</span></div>
          <div className="registration-tier-list">
            {tiers.map((tier) => <button type="button" key={tier.id} onClick={() => setSelected(tier.id)} className={selected === tier.id ? "registration-tier selected" : "registration-tier"} aria-pressed={selected === tier.id}>
              <span className="tier-radio">{selected === tier.id && <Check size={13}/>}</span>
              <span className="tier-copy"><strong>{tier.name}</strong><small>{tier.detail}</small></span>
              <span className="tier-price"><strong>{tier.price}</strong>{tier.regular && <del>{tier.regular} regular</del>}</span>
            </button>)}
          </div>
          <div className="registration-summary"><span>SELECTED TIER</span><strong>{ticket.name}</strong><b>{ticket.price}</b></div>
          <button className="registration-primary" onClick={() => setStage(1)}>Continue to attendee details <ArrowRight size={16}/></button>
          <p className="registration-disclaimer">Prices and benefits are provisional and subject to organiser confirmation. Selecting a tier here does not reserve a ticket.</p>
        </section>}

        {stage === 1 && <section className="registration-panel">
          <p className="kicker">STEP 02 / ATTENDEE DETAILS</p><h2>Who’s joining<br/><em>the room?</em></h2>
          <div className="preview-lock"><LockKeyhole size={19}/><div><strong>Attendee form is not active</strong><p>{registrationConfig.attendeeDetailsEnabled ? "Attendee details will be collected in the live registration flow." : "We’ll enable name, email and attendee details once the organiser confirms the registration policy and event information. This preview does not accept or store personal data."}</p></div></div>
          <div className="registration-disabled-fields"><label>FULL NAME<input disabled placeholder="Available when registration opens"/></label><label>EMAIL ADDRESS<input disabled placeholder="Available when registration opens"/></label></div>
          <div className="registration-actions"><button className="registration-secondary" onClick={() => setStage(0)}><ArrowLeft size={15}/> Back</button><button className="registration-primary" onClick={() => setStage(2)}>Preview payment stage <ArrowRight size={16}/></button></div>
        </section>}

        {stage === 2 && <section className="registration-panel">
          <p className="kicker">STEP 03 / PAYMENT</p><h2>Secure your<br/><em>place.</em></h2>
          <div className="preview-lock"><LockKeyhole size={19}/><div><strong>Checkout is not connected</strong><p>{registrationConfig.checkoutEnabled ? "Checkout will be available once the approved payment integration is configured." : "Payment provider, final ticket prices, refund terms and order confirmation will be configured after the organiser approves the event setup. No payment can be made in this preview."}</p></div></div>
          <div className="registration-summary"><span>PROVISIONAL SELECTION</span><strong>{ticket.name} ticket</strong><b>{ticket.price}</b></div>
          <button className="registration-secondary" onClick={() => setStage(1)}><ArrowLeft size={15}/> Back to attendee step</button>
        </section>}
        <footer className="registration-footer"><span>{eventConfig.name.toUpperCase()} · {eventConfig.dateLabel.toUpperCase()} · {eventConfig.locationLabel.toUpperCase()}</span><span>ORGANISED BY {eventConfig.organiser.toUpperCase()}</span></footer>
      </div>
    </main>
  );
}
