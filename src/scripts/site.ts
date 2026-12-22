document.documentElement.classList.add('js');
const lang = document.body.dataset.lang === 'en' ? 'en' : 'de';
// Only user-selected preferences, no identifier. Legacy values receive one bounded lifetime.
const preferenceLifetime = 30 * 24 * 60 * 60 * 1000;
const storage = {
  get(key: string) {
    try {
      const value=localStorage.getItem(key);if(value===null)return null;
      const expiry=localStorage.getItem(`${key}.expiresAt`);
      if(expiry===null){this.set(key,value);return value;}
      if(!Number.isFinite(Number(expiry))||Number(expiry)<=Date.now()){
        localStorage.removeItem(key);localStorage.removeItem(`${key}.expiresAt`);return null;
      }
      return value;
    }catch{return null;}
  },
  set(key: string,value: string) {
    try{localStorage.setItem(`${key}.expiresAt`,String(Date.now()+preferenceLifetime));localStorage.setItem(key,value);}
    catch{try{localStorage.removeItem(key);localStorage.removeItem(`${key}.expiresAt`);}catch{}}
  },
};
storage.get('hz.lang'); // Expire/migrate a saved choice without overriding an explicit language URL.
document.querySelectorAll<HTMLAnchorElement>('[data-language]').forEach(a=>a.addEventListener('click',()=>storage.set('hz.lang',a.dataset.language!)));

const menu = document.querySelector<HTMLElement>('#main-nav');
const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
function closeMenu(restore = false) {
  menu?.classList.remove('is-open'); menuToggle?.setAttribute('aria-expanded','false');
  menuToggle?.setAttribute('aria-label',lang==='de'?'Menü öffnen':'Open menu');
  if(restore)menuToggle?.focus();
}
menuToggle?.addEventListener('click',()=>{
  const open = !menu?.classList.contains('is-open');
  menu?.classList.toggle('is-open',open);menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.setAttribute('aria-label',lang==='de'?(open?'Menü schließen':'Menü öffnen'):(open?'Close menu':'Open menu'));
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.classList.contains('is-open'))closeMenu(true)});
document.addEventListener('click',e=>{if(menu?.classList.contains('is-open')&&!(e.target as Element).closest('.site-header'))closeMenu()});
menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>closeMenu()));
window.matchMedia('(min-width: 1051px)').addEventListener('change',e=>{if(e.matches)closeMenu()});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const effectButton = document.querySelector<HTMLButtonElement>('.effects-toggle');
let requestedEffects = storage.get('hz.effects') !== 'off';
function syncEffects() {
  const on = requestedEffects && !reducedMotion.matches;
  document.documentElement.dataset.effects = on ? 'on' : 'off';
  effectButton?.setAttribute('aria-pressed',String(on));
  const label=effectButton?.querySelector('span');if(label)label.textContent=(on?effectButton?.dataset.on:effectButton?.dataset.off)||'';
}
syncEffects();
effectButton?.addEventListener('click',()=>{requestedEffects=!requestedEffects;storage.set('hz.effects',requestedEffects?'on':'off');syncEffects()});
reducedMotion.addEventListener('change',syncEffects);
const syncVisibility=()=>document.documentElement.classList.toggle('effects-paused',document.hidden);
document.addEventListener('visibilitychange',syncVisibility);syncVisibility();
const effectObserver = new IntersectionObserver(entries=>entries.forEach(entry=>(entry.target as HTMLElement).dataset.active=String(entry.isIntersecting)),{threshold:0});
document.querySelectorAll('.atmosphere').forEach(el=>effectObserver.observe(el));

const normalise=(s:string)=>s.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss');
const wiki=document.querySelector<HTMLElement>('[data-wiki]');
if(wiki){
  const input=wiki.querySelector<HTMLInputElement>('input[type=search]')!;
  const cards=[...wiki.querySelectorAll<HTMLElement>('[data-search]')];
  const searchData=new Map(cards.map(card=>[card,normalise(card.dataset.search||'')]));
  const buttons=[...wiki.querySelectorAll<HTMLButtonElement>('[data-category]')];
  const count=wiki.querySelector<HTMLElement>('[data-result-count]')!;
  const empty=wiki.querySelector<HTMLElement>('[data-empty]')!;
  let category='all';
  function filterWiki(){
    const words=normalise(input.value.trim()).split(/\s+/).filter(Boolean);let visible=0;
    cards.forEach(card=>{const show=(category==='all'||category===card.dataset.topic)&&words.every(word=>searchData.get(card)!.includes(word));card.hidden=!show;if(show)visible++});
    count.textContent=`${visible} ${visible===1?count.dataset.singular:count.dataset.plural}`;empty.hidden=visible!==0;
    const url=new URL(location.href);input.value.trim()?url.searchParams.set('q',input.value.trim()):url.searchParams.delete('q');
    category!=='all'?url.searchParams.set('category',category):url.searchParams.delete('category');history.replaceState(null,'',url);
  }
  function selectCategory(value:string){category=buttons.some(b=>b.dataset.category===value)?value:'all';buttons.forEach(b=>{const active=b.dataset.category===category;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))})}
  input.value=new URL(location.href).searchParams.get('q')||'';selectCategory(new URL(location.href).searchParams.get('category')||'all');filterWiki();
  input.addEventListener('input',filterWiki);
  wiki.querySelector('form')?.addEventListener('submit',e=>{e.preventDefault();filterWiki()});
  wiki.querySelector('form')?.addEventListener('reset',()=>{input.value='';selectCategory('all');filterWiki();input.focus()});
  buttons.forEach(button=>button.addEventListener('click',()=>{selectCategory(button.dataset.category!);filterWiki()}));
}

document.querySelectorAll<HTMLElement>('[data-filter-scope]').forEach(scope=>{
  const buttons=[...scope.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const items=[...scope.querySelectorAll<HTMLElement>('[data-filter-item]')];
  buttons.forEach(button=>button.addEventListener('click',()=>{
    buttons.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
    let visible=0;items.forEach(item=>{const show=button.dataset.filter==='all'||button.dataset.filter===item.dataset.filterItem;item.hidden=!show;if(show)visible++});
    const count=scope.querySelector('.filter-count');if(count)count.textContent=lang==='de'?`${visible} Einträge angezeigt`:`${visible} entries shown`;
  }));
});

const dialog=document.querySelector<HTMLDialogElement>('.lightbox');
if(dialog){
  const links=[...document.querySelectorAll<HTMLAnchorElement>('[data-gallery]')];
  const image=dialog.querySelector<HTMLImageElement>('[data-gallery-image]')!;
  const title=dialog.querySelector<HTMLElement>('[data-gallery-title]')!;
  const caption=dialog.querySelector<HTMLElement>('[data-gallery-caption]')!;
  const counter=dialog.querySelector<HTMLElement>('[data-gallery-counter]')!;
  let current=0;let lastTrigger:HTMLElement|null=null;
  const visibleLinks=()=>links.filter(link=>!link.closest<HTMLElement>('[data-filter-item]')?.hidden);
  function show(link:HTMLAnchorElement){current=links.indexOf(link);image.src=link.dataset.src!;image.alt=link.dataset.title!;title.textContent=link.dataset.title!;caption.textContent=link.dataset.caption!;const visible=visibleLinks();counter.textContent=`${String(visible.indexOf(link)+1).padStart(2,'0')} / ${String(visible.length).padStart(2,'0')}`}
  function open(link:HTMLAnchorElement){lastTrigger=link;show(link);dialog!.showModal();document.body.classList.add('modal-open');dialog!.querySelector<HTMLButtonElement>('.lightbox-close')?.focus()}
  function step(direction:number){const visible=visibleLinks();const index=visible.indexOf(links[current]);show(visible[(index+direction+visible.length)%visible.length])}
  links.forEach(link=>link.addEventListener('click',e=>{e.preventDefault();open(link)}));
  dialog.querySelector('.lightbox-close')?.addEventListener('click',()=>dialog.close());
  dialog.querySelector('.lightbox-next')?.addEventListener('click',()=>step(1));
  dialog.querySelector('.lightbox-prev')?.addEventListener('click',()=>step(-1));
  dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastTrigger?.focus()});
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});
  let startX=0;let startY=0;
  image.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY},{passive:true});
  image.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;const dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))step(dx<0?1:-1)},{passive:true});
  if(location.hash){const target=links.find(link=>link.closest('figure')?.id===decodeURIComponent(location.hash.slice(1)));if(target)open(target)}
}
