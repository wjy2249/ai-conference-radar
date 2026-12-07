export const categories = ['全部会议', 'AI 系统', '系统与并行计算', '编译器与体系结构', '机器学习'];
export function formatBeijing(d) {
  if (!d?.at) return d?.dateOnly ? '时区未明确，不换算' : '—';
  return new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(d.at));
}
export function cycleStatus(c, now = new Date()) {
  // Date-only deadlines have no exact instant. After two full UTC days they are certainly past.
  if (!c.paper.at) return new Date(c.paper.dateOnly+'T00:00:00Z').getTime()+172800000 < +now ? 'closed' : 'unknown';
  if (+new Date(c.paper.at) < +now) return 'closed';
  if (c.abstract?.at && +new Date(c.abstract.at) < +now) return 'registered';
  return 'upcoming';
}
export function statusOf(c, now = new Date()) {
  if (!c.cycles.length) return c.verification === 'unverified' ? 'unverified' : 'pending';
  const statuses=c.cycles.map(x=>cycleStatus(x,now));
  return ['upcoming','registered','unknown','closed'].find(s=>statuses.includes(s));
}
export const labels = {upcoming:'尚未截止',registered:'仅限已注册摘要',closed:'已截止',pending:'待公布 / 待确认',unverified:'待核验',unknown:'时刻待确认'};
export function nextCycle(c,now=new Date()) {
  const active=c.cycles.filter(x=>cycleStatus(x,now)!=='closed');
  return active.sort((a,b)=>new Date(a.paper.at||a.paper.dateOnly)-new Date(b.paper.at||b.paper.dateOnly))[0] || c.cycles.at(-1);
}
export function sortConferences(list, sort='deadline', now=new Date()) {
 const priority={upcoming:0,registered:0,pending:1,unverified:1,unknown:1,closed:2};
 return [...list].sort((a,b)=> sort==='name'? a.acronym.localeCompare(b.acronym) : sort==='category'?categories.indexOf(a.category)-categories.indexOf(b.category)||a.acronym.localeCompare(b.acronym):priority[statusOf(a,now)]-priority[statusOf(b,now)] || (priority[statusOf(a,now)]===0 ? new Date(nextCycle(a,now)?.paper.at)-new Date(nextCycle(b,now)?.paper.at) : priority[statusOf(a,now)]===2 ? new Date(nextCycle(b,now)?.paper.at||nextCycle(b,now)?.paper.dateOnly)-new Date(nextCycle(a,now)?.paper.at||nextCycle(a,now)?.paper.dateOnly):0));
}
