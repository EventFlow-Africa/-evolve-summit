"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, CalendarDays, CircleDollarSign, ClipboardList, LockKeyhole, Settings2, Ticket, Users } from "lucide-react";
import { eventConfig, registrationConfig } from "../../lib/event-config";

const sections = [
  { id: "overview", label: "Overview", icon: ClipboardList },
  { id: "event", label: "Event settings", icon: CalendarDays },
  { id: "tickets", label: "Ticket setup", icon: Ticket },
  { id: "attendees", label: "Attendees", icon: Users },
  { id: "payments", label: "Payments", icon: CircleDollarSign }
] as const;

export default function OrganiserWorkspace() {
  const [active, setActive] = useState<(typeof sections)[number]["id"]>("overview");
  const [notice, setNotice] = useState("This workspace is a structural preview. Admin sign-in and server-side permissions must be configured before private organiser data or editing tools are enabled.");

  return (
    <main className="organiser-shell">
      <aside className="organiser-sidebar">
        <Link href="/" className="organiser-brand">EVOLVE<span>®</span><small>ORGANISER WORKSPACE</small></Link>
        <div className="organiser-workspace-label">WORKSPACE</div>
        <nav aria-label="Organiser sections">
          {sections.map(({ id, label, icon: Icon }) => <button key={id} className={active === id ? "organiser-nav active" : "organiser-nav"} onClick={() => { setActive(id); setNotice("Admin authentication is not configured. This section is shown as a structural preview only."); }}><Icon size={16}/>{label}{id !== "overview" && <LockKeyhole size={12} className="nav-lock"/>}</button>)}
        </nav>
        <div className="organiser-sidebar-bottom"><span className="organiser-status-dot"/> SETUP MODE <p>Private tools locked</p></div>
      </aside>
      <section className="organiser-main">
        <header className="organiser-topbar"><div><span>BLUE HORIZON ORGANIZATION</span><strong>EVOLVE / 2027</strong></div><Link href="/" className="organiser-view-site">View public site <ArrowUpRight size={14}/></Link></header>
        <div className="organiser-content">
          <div className="organiser-page-heading"><div><p className="kicker">ORGANISER CONTROL ROOM</p><h1>{active === "overview" ? "Good to see you." : sections.find((item) => item.id === active)?.label}<br/><em>{active === "overview" ? "Let’s get ready." : "Setup preview."}</em></h1><p>Manage the event setup and prepare for launch. Private controls are not active yet.</p></div><span className="organiser-edition">INAUGURAL EDITION<br/>MARCH 2027 · NIGERIA</span></div>

          <div className="organiser-alert"><LockKeyhole size={17}/><div><strong>Admin access is not configured</strong><p>{notice}</p></div></div>

          {active === "overview" && <>
            <div className="organiser-metrics">
              <article><span>EVENT STATUS</span><strong>In preparation</strong><small><i className="organiser-dot"/> Awaiting organiser confirmation</small></article>
              <article><span>REGISTRATION</span><strong>Not open</strong><small>Attendee collection disabled</small></article>
              <article><span>PAYMENTS</span><strong>Not connected</strong><small>Checkout disabled</small></article>
            </div>
            <div className="organiser-columns">
              <section className="organiser-card"><div className="organiser-card-head"><div><p className="kicker">EVENT PROFILE</p><h2>Summit details</h2></div><Settings2 size={17}/></div><dl className="organiser-details"><div><dt>Event name</dt><dd>{eventConfig.name}</dd></div><div><dt>Theme</dt><dd>{eventConfig.theme}</dd></div><div><dt>Organiser</dt><dd>{eventConfig.organiser}</dd></div><div><dt>Date</dt><dd>{eventConfig.dateLabel} <small>UNCONFIRMED</small></dd></div><div><dt>Venue</dt><dd>Awaiting confirmation</dd></div></dl><button className="organiser-disabled-action" disabled>Edit event profile <LockKeyhole size={13}/></button></section>
              <section className="organiser-card"><div className="organiser-card-head"><div><p className="kicker">LAUNCH READINESS</p><h2>What remains</h2></div><span className="organiser-count">05</span></div><ul className="organiser-checklist"><li><span/>Confirm event date and venue</li><li><span/>Approve ticket prices and benefits</li><li><span/>Configure secure admin access</li><li><span/>Select and connect payment provider</li><li><span/>Approve attendee data and privacy policy</li></ul><a href="https://github.com/EventFlow-Africa/-evolve-summit/blob/main/docs/organiser-launch-checklist.md" target="_blank" rel="noreferrer" className="organiser-doc-link">Launch requirements <ArrowUpRight size={14}/></a></section>
            </div>
          </>}

          {active === "event" && <section className="organiser-card organiser-wide"><p className="kicker">EVENT CONFIGURATION</p><h2>One source of truth.</h2><p>Event facts currently live in the central configuration file. Editing from this workspace will be enabled only after server-side authentication and an approved persistence layer are in place.</p><dl className="organiser-details"><div><dt>Event date confirmed</dt><dd>{eventConfig.dateConfirmed ? "Yes" : "No"}</dd></div><div><dt>Venue</dt><dd>{eventConfig.venue ?? "Not supplied"}</dd></div><div><dt>Registration open</dt><dd>{eventConfig.registrationOpen ? "Yes" : "No"}</dd></div></dl></section>}

          {active === "tickets" && <section className="organiser-card organiser-wide"><p className="kicker">TICKET INVENTORY / DRAFT</p><h2>Ticket setup.</h2><div className="organiser-ticket-list">{eventConfig.tickets.map((ticket) => <article key={ticket.id}><div><strong>{ticket.name}</strong><small>{ticket.description}</small></div><b>{ticket.displayPrice}</b><span>DRAFT</span></article>)}</div><p className="organiser-muted">No inventory, capacities, sales or early-bird windows have been configured. Draft prices are not approved for sale.</p></section>}

          {active === "attendees" && <section className="organiser-card organiser-wide"><p className="kicker">ATTENDEE RECORDS</p><h2>No records yet.</h2><p>Attendee collection is disabled. No personal information is being collected by the public registration preview, and no attendee records are available in this workspace.</p><div className="organiser-empty"><Users size={25}/><strong>Attendee management is locked</strong><span>Configure authentication, data permissions and the approved registration flow first.</span></div></section>}

          {active === "payments" && <section className="organiser-card organiser-wide"><p className="kicker">PAYMENT OPERATIONS</p><h2>Checkout is offline.</h2><p>There is no payment provider connected and no live payment endpoint. Do not accept transfers against the draft ticket prices.</p><div className="organiser-payment-state"><CircleDollarSign size={24}/><div><strong>Payment integration pending</strong><span>Provider: Not selected · Webhooks: Not configured · Verification: Not active</span></div></div><p className="organiser-muted">The eventual implementation must verify every transaction server-side, use unique order references and handle duplicate webhooks safely.</p></section>}
        </div>
        <footer className="organiser-footer"><span>EVOLVE BUSINESS SUMMIT · INTERNAL SETUP PREVIEW</span><span>VERSION 0.1 · NOT FOR LIVE OPERATIONS</span></footer>
      </section>
    </main>
  );
}
