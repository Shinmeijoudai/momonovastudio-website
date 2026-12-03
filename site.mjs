const node=(tag,text,cls)=>{
 const element=document.createElement(tag);
 if(text!==undefined)element.textContent=text;
 if(cls)element.className=cls;
 return element;
};
const menu=document.querySelector('.menu');
menu?.addEventListener('click',()=>{
 const open=document.querySelector('.nav').classList.toggle('open');
 menu.setAttribute('aria-expanded',String(open));
});
function initPage(){
const welcome=document.querySelector('#welcome');
let dismissed=false;
try{dismissed=Boolean(localStorage.getItem('momonova-welcome'))}catch{}
if(welcome){
 const mark=()=>{dismissed=true;try{localStorage.setItem('momonova-welcome','1')}catch{}};
 welcome.addEventListener('close',mark);
 welcome.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>welcome.close()));
 welcome.querySelectorAll('a').forEach(a=>a.addEventListener('click',mark));
 document.querySelector('#open-welcome')?.addEventListener('click',()=>welcome.showModal());
 if(location.pathname==='/'&&!dismissed){
  setTimeout(()=>{
   if(welcome.isConnected&&!dismissed&&!welcome.open&&scrollY<120&&[document.body,document.documentElement].includes(document.activeElement)&&!matchMedia('(prefers-reduced-motion: reduce)').matches)welcome.showModal();
  },6500);
 }
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('reveal');observer.unobserve(entry.target);}
 }),{threshold:.15});
 document.querySelectorAll('.panel .section-head,.panel .card,.endcap .split').forEach(el=>observer.observe(el));
}
let token;
async function api(route,data){
 const headers={accept:'application/json'};
 if(data!==undefined)headers['content-type']='application/json';
 if(route==='admin'&&token)headers.authorization='Bearer '+token;
 const response=await fetch('/api/'+route,{method:data===undefined?'GET':'POST',headers,body:data===undefined?undefined:JSON.stringify(data)});
 if(!response.headers.get('content-type')?.includes('application/json'))throw Error('This preview is read-only. The service is unavailable here.');
 const parsed=await response.json();
 if(!response.ok)throw Error(parsed.message??'The request could not be completed.');
 return parsed;
}
function status(form,message,ok=false){
 const output=form.querySelector('output');
 output.textContent=message;
 output.classList.toggle('ok',ok);
}
function fields(form){
 const data=Object.fromEntries(new FormData(form));
 for(const el of form.querySelectorAll('[type=checkbox]'))data[el.name]=el.checked;
 return data;
}
for(const form of document.querySelectorAll('[data-api]')){
 const action=form.dataset.api;
 const submit=form.querySelector('button');
 const age=form.elements.age;
 form.dataset.unavailable='true';
 const applyAge=()=>{
  if(!age)return;
  const eligible=age.value==='adult';
  for(const control of form.querySelectorAll('input,select,textarea')){
   if(control!==age)control.disabled=!eligible;
  }
  submit.disabled=!eligible||form.dataset.unavailable==='true';
  if(age.value==='underage')status(form,'This registration and contact preview is available to adults 18 and older.');
  else if(form.dataset.unavailable!=='true')status(form,'');
 };
 age?.addEventListener('change',applyAge);
 applyAge();
 api('status').then(result=>{
  if(!result.formsEnabled)throw Error();
  form.dataset.unavailable='false';
  if(age)applyAge();
  else submit.disabled=false;
  if(result.localEmailPreview&&action==='register') status(form,'Local test mode. Verification mail is written to the local mail preview.');
 }).catch(()=>{
  form.dataset.unavailable='true';
  submit.disabled=true;
  status(form,'Read-only preview. Submissions are currently closed.');
 });
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(submit.disabled)return;
  submit.disabled=true;
  const data=action==='verify'?{token:location.hash.slice(1)}:fields(form);
  try{
   const result=await api(action,data);
   if(action==='verify'){
    history.replaceState(null,'',location.pathname);
    submit.hidden=true;
   }else{form.reset();applyAge();}
   status(form,result.message,true);
  }catch(err){status(form,err.message);}
  finally{submit.disabled=form.dataset.unavailable==='true'||Boolean(age&&age.value!=='adult');}
 });
}
const deck=document.querySelector('#packages');
if(deck) api('packages').then(result=>{
 if(!Array.isArray(result))return;
 result.forEach((item,i)=>{
  const card=deck.children[i];
  if(!card)return;
  const price=card.querySelector('.price');
  const usd=cents=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
  if(!item.sale){price.textContent=usd(item.cents);return;}
  price.replaceChildren(node('del',usd(item.cents)),document.createTextNode(usd(item.sale)));
  const discount=100*(item.cents-item.sale)/item.cents;
  const pct=new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(discount);
  card.insertBefore(node('p',pct+'% off'+(item.bonus?' · '+item.bonus+' bonus NG':'')),card.lastElementChild);
  for(const line of [item.eligibility,item.terms,'Ends '+new Date(item.endsAt*1000).toLocaleDateString()])card.insertBefore(node('p',line),card.lastElementChild);
 });
}).catch(()=>{});
const news=document.querySelector('#news');
if(news) api('news').then(articles=>{
 if(!Array.isArray(articles)||!articles.length){news.append(node('p','No announcements have been posted yet.'));return;}
 for(const article of articles){
  const entry=node('article',undefined,'steps');
  const body=node('p',article.body);
  body.style.whiteSpace='pre-wrap';
  entry.append(node('span',article.category,'label'),node('h3',article.title),body);
  news.append(entry);
 }
}).catch(()=>news.append(node('p','No announcements have been published in this preview.')));
const login=document.querySelector('[data-admin]');
const dashboard=document.querySelector('#dashboard');
function elements(data){
 const result=[];
 for(const [key,label,type='text',value=''] of data){
  const wrapper=node('label',label);
  const input=node(type==='textarea'?'textarea':'input');
  if(type!=='textarea')input.type=type;
  input.name=key;
  if(type==='checkbox')input.checked=Boolean(value);
  else{input.value=value;input.required=true;}
  wrapper.append(input);
  result.push(wrapper);
 }
 return result;
}
function adminForm(action, title, specs, id){
 const form=node('form',undefined,'form');
 const save=node('button','Save','btn');
 form.append(node('h3',title),...elements(specs),save,node('output'));
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  save.disabled=true;
  try{await api('admin',{...fields(form),action,id});await loadDashboard();}
  catch(err){status(form,err.message);}
  finally{save.disabled=false;}
 });
 return form;
}
function addAction(parent,label,action,id,requiresConfirm=false){
 const b=node('button',label,'btn secondary');
 b.type='button';
 b.addEventListener('click',async()=>{
  if(requiresConfirm&&!confirm(label+'?'))return;
  b.disabled=true;
  try{await api('admin',{action,id});await loadDashboard();}
  catch(err){dashboard.querySelector('[role=status]').textContent=err.message;}
  finally{b.disabled=false;}
 });
 parent.append(b);
}
function listing(parent,title,rows,make){
 parent.append(node('h2',title));
 if(!rows.length)parent.append(node('p','No entries yet.'));
 for(const row of rows){
  const entry=node('article',undefined,'steps admin-row');
  make(entry,row);
  parent.append(entry);
 }
}
const newsFields=(item={})=>[['title','Title','text',item.title??''],['category','Category','text',item.category??''],['body','Article body','textarea',item.body??''],['published','Publish on News','checkbox',item.published]];
async function loadDashboard(){
 const data=await api('admin',{action:'dashboard'});
 login.hidden=true;
 login.classList.add('hidden');
 dashboard.classList.remove('hidden');
 dashboard.replaceChildren();
 const signout=node('button','Sign out','btn secondary');
 signout.addEventListener('click',()=>{token=undefined;dashboard.replaceChildren();dashboard.classList.add('hidden');login.hidden=false;login.classList.remove('hidden');status(login,'Signed out.');});
 const message=node('p');message.setAttribute('role','status');
 dashboard.append(signout,message,node('p','Role · '+data.role));
 if(data.counts){
  const {total,verified,approved}=data.counts;
  dashboard.append(node('p',total+' registrations · '+verified+' verified · '+(total-verified)+' pending · '+approved+' approved'));
  const countries=new Map();
  for(const row of data.registrations)if(row.country)countries.set(row.country,(countries.get(row.country)??0)+1);
  if(countries.size)dashboard.append(node('p','Countries in the latest registrations · '+[...countries].map(([country,count])=>country+' '+count).join(', ')));
  listing(dashboard,'Beta registrations',data.registrations,(entry,row)=>{
   entry.append(node('h3',row.email),node('p',[row.nickname,row.country,row.created_at,row.verified_at?'Verified':'Pending',row.marketing?'Marketing opt-in':''].filter(Boolean).join(' · ')));
   const actions=node('div',undefined,'actions');
   if(row.verified_at&&!row.approved_at)addAction(actions,'Approve invitation','approve',row.id);
   if(row.approved_at&&!row.sent_at)addAction(actions,'Send invitation','invite',row.id,true);
   if(row.sent_at)actions.append(node('span','Invitation sent'));
   addAction(actions,'Delete registration','deleteRegistration',row.id,true);
   entry.append(actions);
  });
 }
 if(data.role!=='editor')listing(dashboard,'Contact and support inbox',data.inbox,(entry,row)=>{
  entry.append(node('h3',row.category),node('p',row.kind+' · '+row.name+' · '+row.email+' · '+row.created_at),node('p',row.message));
  if(!row.resolved_at)addAction(entry,'Mark resolved','resolve',row.id);
  else entry.append(node('p','Resolved'));
  if(data.role==='owner')addAction(entry,'Delete message','deleteMessage',row.id,true);
 });
 if(data.role!=='support'){
  dashboard.append(node('h2','News management'),adminForm('news','New article',newsFields()));
  listing(dashboard,'Existing articles',data.news,(entry,row)=>{
   const disclosure=node('details');
   disclosure.append(node('summary',row.title+(row.published?' · Published':' · Draft')),adminForm('news','Edit article',newsFields(row),row.id));
   entry.append(disclosure);
  });
 }
 if(data.role==='owner'){
  dashboard.append(node('h2','NovaBank promotions'),adminForm('promotion','Configure a package offer',[
   ['ng','Package amount in NG','number','500'],['regular','Regular price in cents','number','499'],['sale','Sale price in cents','number'],['bonus','Bonus gems','number','0'],['starts','Start in UTC (ISO 8601)'],['ends','End in UTC (ISO 8601)'],['eligibility','Offer eligibility'],['terms','Offer terms','textarea'],['active','Approve and show when within dates','checkbox']]));
  listing(dashboard,'Audit history',data.audit,(entry,row)=>entry.append(node('p',row.created_at+' · '+row.action+' · '+row.actor)));
 }
}
if(login){
 api('status').then(result=>{
  if(!result.adminEnabled)throw Error();
  login.querySelector('button').disabled=false;
 }).catch(()=>{login.querySelectorAll('input,button').forEach(el=>el.disabled=true);status(login,'Administrator sign-in is unavailable in the read-only staging preview.');});
 login.addEventListener('submit',async event=>{
  event.preventDefault();
  const button=login.querySelector('button');
  button.disabled=true;
  try{
   const data=fields(login);
   login.elements.password.value='';
   login.elements.otp.value='';
   token=(await api('admin-login',data)).token;
   await loadDashboard();
  }catch(err){token=undefined;status(login,err.message);}
  finally{button.disabled=false;}
 });
}

}
initPage();
document.addEventListener('momonova:page',initPage);
