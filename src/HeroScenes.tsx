import { Link } from 'react-router-dom';
import { articles, modules } from './data';
import { A, Icon } from './ui';

export function PlatformHeroScene({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return <div className="hero-scene platform-scene" aria-label="Interactive platform architecture">
    <div className="scene-index"><span>THE EVIDENCE MODEL</span><span>01 — 05</span></div>
    <div className="platform-scene-grid">
      <div className="platform-scene-inputs" aria-label="Source evidence">
        <span className="scene-overline">SOURCE MATERIAL</span>
        <div><small>01</small><Icon name="layers"/><strong>Execution</strong><span>5 attempts</span></div>
        <div><small>02</small><Icon name="branch"/><strong>Outcome</strong><span>Rubric</span></div>
        <div><small>03</small><Icon name="receipt"/><strong>Invoice</strong><span>Batch</span></div>
      </div>
      <div className="platform-scene-join" aria-hidden="true"><i/><i/><i/><b>→</b></div>
      <div className="platform-scene-record">
        <img src={A+'logos/mark-plum.svg'} alt=""/>
        <span>SHARED DECISION RECORD</span>
        <strong>ticket-318</strong>
        <div className="record-line"><span>Attributed task cost</span><b>$0.42</b></div>
        <div className="record-line"><span>Next question</span><b>Review ↗</b></div>
      </div>
    </div>
    <div className="platform-scene-bottom"><span>SEE THROUGH A LENS</span><div role="group" aria-label="Explore platform responsibility">{modules.map((m,i)=><button key={m.slug} aria-label={m.name} title={m.name} aria-pressed={selected===i} onClick={()=>onSelect(i)}>{String(i+1).padStart(2,'0')}</button>)}</div></div>
    <p className="scene-caption">{modules[selected].name} <span>— {modules[selected].job}</span></p>
  </div>
}

export function SolutionsHeroScene({ role, onRole }: { role: string; onRole: (role: string) => void }) {
  return <div className="hero-scene solutions-scene" aria-label="Platform and finance perspectives on one decision">
    <div className="scene-index"><span>TWO TEAMS / ONE RECORD</span><span>01 + 02</span></div>
    <div className="solutions-scene-views" role="group" aria-label="Choose a review perspective">
      <button className="solutions-view platform-view" aria-pressed={role==='platform'} onClick={()=>onRole('platform')}><span className="scene-overline">01 / PLATFORM TEAM</span><Icon name="layers"/><strong>What happened<br/>inside the task?</strong><span>Trace · retries · quality</span></button>
      <button className="solutions-view finance-view" aria-pressed={role==='finance'} onClick={()=>onRole('finance')}><span className="scene-overline">02 / FINANCE TEAM</span><Icon name="receipt"/><strong>What can the<br/>invoice explain?</strong><span>Batch · allocation · balance</span></button>
    </div>
    <div className="solutions-join"><span>SHARED REVIEW</span><div><b>Execution</b><i/> <b>Outcome</b><i/> <b>Invoice</b></div><strong>One decision, seen together.</strong></div>
  </div>
}

export function PricingHeroScene() {
  return <div className="hero-scene pricing-scene" aria-label="Proposed two-stage engagement">
    <div className="scene-index"><span>ENGAGEMENT PATH</span><span>NOT A LIVE SUBSCRIPTION</span></div>
    <div className="pricing-scene-steps"><div className="pricing-step first"><span className="scene-overline">01 / BEGIN SMALL</span><span className="pricing-step-num">01</span><strong>Reconciliation<br/>study</strong><p>Two workflows. One shared question.</p><span className="pricing-step-note">PROPOSED STUDY</span></div><div className="pricing-connector" aria-hidden="true"><i></i><span>THEN REVIEW</span><i></i></div><div className="pricing-step second"><span className="scene-overline">02 / IF USEFUL</span><span className="pricing-step-num">02</span><strong>Governed<br/>workflow</strong><p>Explore a continuing review scope.</p><span className="pricing-step-note">SCOPE TO AGREE</span></div></div>
    <div className="pricing-scene-footer"><span>START WITH THE EVIDENCE</span><span>COMMIT AFTER THE REVIEW ↗</span></div>
  </div>
}

export function ResourcesHeroScene() {
  return <div className="hero-scene resources-scene" aria-label="Three MeterFall field notes">
    <div className="scene-index"><span>THE DECISION LIBRARY</span><span>FIELD NOTES / 03</span></div>
    <div className="resources-lead"><span>START WITH A QUESTION</span><b>↘</b></div>
    <div className="resources-spine">{articles.map((a,i)=><Link key={a.slug} to={'/resources/'+a.slug} className="resources-spine-row"><span>0{i+1}</span><div><small>{a.tag}</small><strong>{a.title}</strong></div><span aria-hidden="true">↗</span></Link>)}</div>
    <div className="resources-scene-footer"><span>READ · COMPARE · QUESTION</span><span>THREE NOTES, ONE METHOD</span></div>
  </div>
}
