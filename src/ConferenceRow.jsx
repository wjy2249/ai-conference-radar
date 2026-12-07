import React from 'react';
import {ArrowUpRight, ChevronDown, Link, CalendarClock} from 'lucide-react';
import {formatBeijing, statusOf, cycleStatus, labels, nextCycle} from './deadlines.mjs';
export function Status({value}) { return <span className={`status ${value}`}><i/>{labels[value]}</span>; }
export default function ConferenceRow({conference:c,now,expanded,onToggle,onShare}) {
 const s=statusOf(c,now), next=nextCycle(c,now);
 const date=next?.paper.at ? formatBeijing(next.paper) : next?.paper.dateOnly;
 return <article id={c.id} className={`conference ${expanded?'expanded':''}`}>
  <div className="conference-row">
   <div className="identity"><button className="conference-title" aria-expanded={expanded} aria-controls={`details-${c.id}`} onClick={onToggle}><span>{c.acronym}</span><span className="year">{c.edition}</span><ChevronDown size={15} className={expanded?'rotated':''}/></button><span className="category-label">{c.category}</span><div className="tags">{c.tags.slice(0,2).map(t=><span key={t}>{t}</span>)}</div></div>
   <div className="description"><p>{c.summary}</p><p className="fit">{c.fit}</p></div>
   <div className="deadline-cell"><Status value={s}/>{next?<><strong className="deadline-date">{date}</strong><span className="deadline-zone">{next.paper.at?'北京时间 · 全文':'全文 · 时区待确认'}</span>{c.cycles.length>1&&<span className="track-name">{next.name} · 共 {c.cycles.length} 轮 / 赛道</span>}</>:<><strong className="deadline-date unknown-date">—</strong><span className="deadline-zone">{s==='unverified'?'官网访问受限，待核验':'新届日期尚未确认'}</span></>}</div>
   <div className="links"><a href={c.home} target="_blank" rel="noreferrer">官网 <ArrowUpRight size={14}/></a><a href={c.source} target="_blank" rel="noreferrer">{c.verification==='verified'?'征稿 / 日期':'参考来源'} <ArrowUpRight size={14}/></a><button className="detail-link" onClick={onToggle}>{expanded?'收起详情':'查看详情'} <ChevronDown size={13} className={expanded?'rotated':''}/></button></div>
  </div>
  {expanded&&<div className="details" id={`details-${c.id}`}><div className="detail-heading"><div><span className="small-label">会议全称</span><h3>{c.name}</h3></div><button className="secondary small" onClick={()=>onShare(c.id)}><Link size={14}/>分享此会议</button></div>
   {c.cycles.map((cy,i)=><section className="cycle" key={i}><div className="cycle-heading"><h4><CalendarClock size={16}/>{cy.name}</h4><Status value={cycleStatus(cy,now)}/></div><div className="dates-grid">{[['摘要截止',cy.abstract],['全文截止',cy.paper]].map(([label,d])=><div key={label}><span className="small-label">{label}</span>{d?<><strong>{formatBeijing(d)}{d.at?' 北京时间':''}</strong><span className="original">官方：{d.original}</span></>:<span className="original">来源未单独列出；以 CFP 为准</span>}</div>)}</div>{cycleStatus(cy,now)==='registered'&&<p className="caution">摘要注册已截止，此全文期限仅适用于已完成摘要注册的论文。</p>}</section>)}
   {c.note&&<p className="detail-note">{c.note}</p>}{c.history&&<p className="detail-note">{c.history}</p>}<p className="detail-foot">核验于 {c.checkedOn} · 投稿契合点为编辑归纳 · <a href={c.source} target="_blank" rel="noreferrer">查看官方依据 <ArrowUpRight size={12}/></a></p>
  </div>}
 </article>;
}
