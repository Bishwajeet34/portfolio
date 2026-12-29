const $ = id => document.getElementById(id)
function scrollStatus(){
 $('up').hidden = scrollY < 500
 $('scrollbar').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'
}
addEventListener('scroll',scrollStatus,{passive:true})
scrollStatus()
if($('copy')) $('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText('bishwajeetdutta34@gmail.com');$('copy').textContent='Email copied ✓'}
 catch{$('copy').textContent='Select to copy · bishwajeetdutta34@gmail.com';getSelection().selectAllChildren($('copy'))}
}
const icons=['M4 5h16v14H4z M4 10h16M10 10v9','M3 17l6-7 5 4 7-10M15 4h6v6','M4 20V9m8 11V4m8 16v-7','M12 3l9 5v9l-9 5-9-5V8zM3 8l9 5 9-5m-9 5v9','M12 2Q11 11 2 12q9 1 10 10 1-9 10-10Q13 11 12 2Z','M3 3h7v7H3zM14 14h7v7h-7zM6 10v7h8M10 6h7v8']
function decorate(){
 document.querySelectorAll('.deck small').forEach((n,i)=>{if(!n.firstElementChild)n.insertAdjacentHTML('afterbegin','<svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6" aria-hidden="true"><path d="'+icons[i%6]+'"/></svg>')})
}
if($('projects')){
 let category='All',expanded=false
 function render(){
  let rows=roadmap.filter(r=>category==='All'||category===r.category)
  $('projects').replaceChildren()
  for(const r of rows.slice(0,expanded?rows.length:6)){
   const item=document.createElement('article')
   item.className='tile'
   for(const [tag,txt] of [['small',r.category+' / '+r.status],['h3',r.name],['p',r.description],['div',r.tools]]){
    let el=document.createElement(tag);el.textContent=txt;item.append(el)
   }
   if(r.url && /^https:\/\//.test(r.url)){let a=document.createElement('a');a.href=r.url;a.textContent='View project ↗';item.append(a)}
   $('projects').append(item)
  }
  $('count').textContent='Showing '+$('projects').childElementCount+' of '+rows.length+' projects'
  $('more').hidden=rows.length<=6
  $('more').textContent=expanded?'Show fewer ↑':'Show more ↓'
  for(let btn of $('filters').children)btn.setAttribute('aria-pressed',category===btn.textContent)
  decorate()
 }
 for(let label of ['All','Data Analytics','Data Science','Machine Learning','Generative AI','AI Agents','Automation']){
  let b=document.createElement('button');b.textContent=label;b.onclick=()=>{category=label;expanded=false;render()};$('filters').append(b)
 }
 $('more').onclick=()=>{expanded=!expanded;render();if(!expanded)$('filters').scrollIntoView()}
 render()
}
decorate()
if($('task')){
 const stages=['Receive request','Understand the objective','Make a plan','Choose tools','Perform the task','Verify the output','Present the result']
 const examples=[
 ['Which month had the strongest sales?','Compare total sales across months.','Check dates, group by month and sum each group.','Choose a table reader and a calculator.','January has 30 + 40 units. February has 55.','The monthly totals add up to all 125 units.','January leads with 70 units, 15 more than February.'],
 ['Summarize a two-page course guide.','Find the deadline and submission format.','Read the requirements and keep page references.','Choose a PDF text reader.','Page 1 lists Friday. Page 2 requests a PDF.','Confirm both details against the sample pages.','Submit a PDF by Friday (pages 1–2).'],
 ['Fit 90 minutes of study around a 10 AM class.','Keep the class time free.','Split study into two sessions.','Choose a calendar and duration calculator.','Reserve 8–9 AM and 9:15–9:45 AM.','60 + 30 minutes, with 15 minutes before class.','Proposed plan: Python at 8 AM and SQL at 9:15 AM.'],
 ['Sort receipts and lecture notes.','Keep original documents intact.','Group by topic and flag uncertain files.','Choose a filename reader and preview tool.','Map receipt.pdf to Finance and sql.pdf to Study.','Check for duplicates and leave scan.pdf unassigned.','Two proposed moves and one file for review. Nothing was moved.']]
 let step=0
 function show(){
  $('stage').textContent=(step+1)+' / 7 · '+stages[step]
  $('explain').textContent=examples[$('task').selectedIndex][step]
  $('prev').disabled=!step;$('next').textContent=step===6?'Restart ↺':'Next step →'
  Array.from($('steps').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===step))
 }
 stages.forEach((label,i)=>{let b=document.createElement('button');b.textContent=i+1;b.setAttribute('aria-label',label);b.onclick=()=>{step=i;show()};$('steps').append(b)})
 $('task').onchange=()=>{step=0;show()}
 $('prev').onclick=()=>{step--;show()}
 $('next').onclick=()=>{step=(step+1)%7;show()}
 show()
 const net=document.querySelector('.net')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 net.onpointermove=e=>{let r=net.getBoundingClientRect();net.style.transform='translateX('+((e.clientX-r.left)/r.width-.5)*12+'px)'}
 net.onpointerleave=()=>net.style.transform=''
 }
}
