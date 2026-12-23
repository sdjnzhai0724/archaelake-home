/* 相册：读 photos.json，按清单里的先后排成几列。加照片只要放图片、在清单里加一行，这里不用改。 */
for(const box of document.querySelectorAll('.photos')){
const root=box.dataset.root;
const figure=(p,i)=>{
  const f=document.createElement('figure'),im=new Image(p.w,p.h),c=document.createElement('figcaption'),s=document.createElement('span');
  im.loading=i<3?'eager':'lazy';im.decoding='async';im.alt=`${p.zh} / ${p.en}`;im.src=`${root}photos/${p.file}`;
  s.textContent=`${p.city_zh} / ${p.city_en}，${p.year}`;
  c.append(`${p.zh} / ${p.en}`,s);f.append(im,c);return f;
};
const draw=(figs,list)=>{
  const n=innerWidth>820?3:innerWidth>560?2:1;
  if(+box.dataset.n===n)return;
  box.dataset.n=n;
  const cols=Array.from({length:n},()=>({el:Object.assign(document.createElement('div'),{className:'col'}),h:0}));
  list.forEach((p,i)=>{const c=cols.reduce((a,b)=>b.h<a.h-.01?b:a);c.el.append(figs[i]);c.h+=p.h/p.w+.22});
  box.replaceChildren(...cols.map(c=>c.el));
};
fetch(root+'photos.json').then(r=>r.json()).then(all=>{
  const list=all.filter(p=>p.album===box.dataset.album),figs=list.map(figure);
  draw(figs,list);addEventListener('resize',()=>draw(figs,list));
}).catch(()=>{box.textContent='Photos could not be loaded. Please refresh. 照片没有加载出来，请刷新。'});
}
