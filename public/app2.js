function shimmer(){return '<div class="shimmer-wrap">'+'<div class="shimmer-card"></div>'.repeat(4)+'<div class="shimmer-row"></div>'.repeat(5)+'</div>'}
const $=s=>document.querySelector(s),esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let queue=[],idx=-1,yt=null,ytReady=false,pending=null,playing=false,firstSong=null;
const ICO_PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',ICO_PAUSE='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
window.onYouTubeIframeAPIReady=()=>{yt=new YT.Player('yt',{width:'720',height:'720',host:'https://www.youtube.com',playerVars:{playsinline:1,rel:0,controls:0,disablekb:1,origin:location.origin},events:{onReady(){ytReady=true;try{yt.getIframe().setAttribute('allow','accelerometer; autoplay; encrypted-media; picture-in-picture')}catch{} try{yt.unMute();yt.setVolume(80)}catch{} if(pending){const id=pending;pending=null;yt.loadVideoById({videoId:id});yt.playVideo()}},onStateChange:e=>{playing=e.data===1;$('#play').innerHTML=playing?ICO_PAUSE:ICO_PLAY;if(e.data===0)step(1)},onError(){setTimeout(()=>step(1),600)}}})};
const artist=i=>(i.artists&&i.artists[0]&&i.artists[0].name)||String(i.subtitle||'').split('•')[0].trim();
function card(i){return `<button class="card ${i.type==='artist'?'artist':''}" data-vid="${esc(i.videoId||'')}" data-title="${esc(i.title)}" data-artist="${esc(artist(i))}" data-thumb="${esc(i.thumbnail||'')}" data-browse="${esc(i.browseId||'')}" data-kind="${esc(i.browseType||i.type||'')}"><img src="${esc(i.thumbnail||'')}" alt=""><b>${esc(i.title)}</b><span>${esc(i.subtitle||artist(i))}</span></button>`}
function row(i,n){return `<button class="row" data-vid="${esc(i.videoId||'')}" data-title="${esc(i.title)}" data-artist="${esc(artist(i))}" data-thumb="${esc(i.thumbnail||'')}"><span class="num">${n+1}</span><img src="${esc(i.thumbnail||'')}" alt=""><span><b>${esc(i.title)}</b><span class="artist-link" data-artist-id="${esc((i.artists&&i.artists[0]&&i.artists[0].browseId)||'')}">${esc(artist(i))}</span></span><span class="dots">•••</span></button>`}
function renderSections(sections){
 queue=[];sections.forEach(s=>(s.items||[]).forEach(i=>{if(i.videoId)queue.push(i)}));firstSong=queue[0]||null;
 $('#content').innerHTML=sections.map(s=>{const items=(s.items||[]).filter(i=>i.thumbnail);if(!items.length)return'';
  const list=s.list||items.every(i=>i.videoId);
  return `<section class="section"><div class="head"><h2>${esc(s.title)}</h2><span>Lihat semua</span></div>${list?`<div class="rows">${items.slice(0,8).map(row).join('')}</div>`:`<div class="rail">${items.map(card).join('')}</div>`}</section>`}).join('')||'<p class="muted">Belum ada konten.</p>';
 bindSongs();
 const f=queue[0];
 if(f)$('#featured').innerHTML=`<section class="section"><div class="head"><h2>Artis favoritmu</h2><span>Lihat semua</span></div><div class="featured-card"><img src="${esc(f.thumbnail)}" alt=""><div><b>${esc(artist(f))}</b><span>${esc(f.title)}</span><button id="featPlay">▶ Lanjut dengarkan</button></div></div></section>`;
 const fb=$('#featPlay');if(fb)fb.onclick=()=>{idx=0;play(queue[0])};
}
function bindSongs(){document.querySelectorAll('[data-vid]').forEach(el=>el.onclick=()=>{if(el.dataset.browse&&!el.dataset.vid)return openBrowse(el.dataset.browse,el.dataset.kind);if(!el.dataset.vid)return;idx=queue.findIndex(i=>i.videoId===el.dataset.vid);play({videoId:el.dataset.vid,title:el.dataset.title,artist:el.dataset.artist,thumbnail:el.dataset.thumb})})}
function play(t){$('#player').hidden=false;$('#cover').src=t.thumbnail||'';$('#nowTitle').textContent=t.title;$('#nowArtist').textContent=t.artist||artist(t);
 document.querySelectorAll('.row').forEach(r=>r.classList.toggle('on',r.dataset.vid===t.videoId));
 if(ytReady&&yt){yt.loadVideoById({videoId:t.videoId});try{yt.unMute();yt.setVolume(80);yt.playVideo()}catch{}}else pending=t.videoId;}
function step(d){if(!queue.length)return;idx=(idx+d+queue.length)%queue.length;play(queue[idx])}
$('#play').onclick=()=>{if(!yt)return;playing?yt.pauseVideo():yt.playVideo()};
$('#next').onclick=()=>step(1);$('#prev').onclick=()=>step(-1);
$('#heroPlay').onclick=()=>{if(firstSong){idx=0;play(firstSong)}};
async function load(view){
 document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('on',b.dataset.view===view));
 $('#searchBox').hidden=view!=='search';document.querySelector('.hero').hidden=view!=='home';$('#featured').hidden=view!=='home';
 $('#title').textContent={home:'Beranda',charts:'Tangga Lagu',search:'Cari',moods:'Mood & Genre',settings:'Pengaturan'}[view];
 if(view==='settings'){$('#content').innerHTML='<section class="section"><div class="settings-card"><b>Akun</b><p>Masuk untuk menyinkronkan playlist dan favorit.</p><a class="settings-btn" href="/index2/login">Masuk</a></div><div class="settings-card"><b>Tentang Muzrix</b><p>Muzrix — Your Music, Your Moment.</p></div></section>';return}
 if(view==='search'){$('#content').innerHTML='<p class="muted">Ketik judul lagu, album, atau artis.</p>';$('#q').focus();return}
 $('#content').innerHTML=shimmer();
 try{
  if(view==='moods'){const d=await(await fetch('/api/moods')).json();
   $('#content').innerHTML=`<div class="moods">${(d.categories||[]).map(c=>`<button class="mood" style="background:${/^#[0-9a-f]{3,8}$/i.test(c.color||'')?c.color:'#333'}" data-q="${esc(c.title)}">${esc(c.title)}</button>`).join('')}</div>`;
   document.querySelectorAll('.mood').forEach(b=>b.onclick=()=>search(b.dataset.q));return}
  const d=await(await fetch(view==='charts'?'/api/charts':'/api/home')).json();renderSections(d.sections||[]);
 }catch{$('#content').innerHTML='<p class="muted">Gagal memuat. Coba lagi.</p>'}
}
async function search(q){if(!q.trim())return;$('#content').innerHTML='<p class="muted">Mencari…</p>';
 try{const d=await(await fetch('/api/search?q='+encodeURIComponent(q))).json();
  const items=d.items||d.results||(d.sections||[]).flatMap(s=>s.items||[]);
  renderSections([{title:'Hasil untuk “'+q+'”',items,list:true}]);
 }catch{$('#content').innerHTML='<p class="muted">Pencarian gagal.</p>'}}
let timer;$('#q').oninput=e=>{clearTimeout(timer);timer=setTimeout(()=>search(e.target.value),450)};
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>load(b.dataset.view));
load('home');
if(window.YT&&YT.Player)window.onYouTubeIframeAPIReady();
else{const sc=document.createElement('script');sc.src='https://www.youtube.com/iframe_api';document.head.appendChild(sc)}

async function openBrowse(id,kind){
 $('#content').innerHTML=shimmer();window.scrollTo(0,0);
 try{
  const d=await(await fetch('/api/browse?id='+encodeURIComponent(id)+'&kind='+encodeURIComponent(kind||''))).json();
  const h=d.header||{};const tracks=(d.tracks||[]).filter(t=>t.videoId);
  queue=tracks;firstSong=tracks[0]||null;
  $('#title').textContent=h.title||'Detail';
  $('#content').innerHTML=`
   <section class="detail-hero"><img src="${esc(h.thumbnail||'')}" alt=""><div class="detail-shade"></div>
    <button class="back" onclick="load('home')">‹</button>
    <div class="detail-meta"><h2>${esc(h.title||'')}</h2><p>${esc(h.subtitle||h.strapline||'')}</p>
    <div class="detail-btns"><button class="round" id="shuffleBtn">⇄</button><button class="play-big" id="playAll">▶ Putar</button></div></div>
   </section>
   ${h.description?`<p class="desc">${esc(h.description.slice(0,280))}…</p>`:''}
   <section class="section"><div class="head"><h2>${tracks.length} lagu</h2></div>
   <div class="rows">${tracks.map(row).join('')}</div></section>
   ${(d.sections||[]).map(sec=>`<section class="section"><div class="head"><h2>${esc(sec.title)}</h2><span>Lihat semua</span></div><div class="rail">${(sec.items||[]).filter(i=>i.thumbnail).map(card).join('')}</div></section>`).join('')}`;
  bindSongs();
  const pa=$('#playAll');if(pa)pa.onclick=()=>{if(tracks[0]){idx=0;play(tracks[0])}};
  const sh=$('#shuffleBtn');if(sh)sh.onclick=()=>{if(tracks.length){idx=Math.floor(Math.random()*tracks.length);play(tracks[idx])}};
 }catch{$('#content').innerHTML='<p class="muted">Gagal memuat detail.</p>'}
}

$('#player').addEventListener('click',e=>{if(e.target.closest('button'))return;$('#fullPlayer').hidden=false;$('#fpCover').src=$('#cover').src;$('#fpTitle').textContent=$('#nowTitle').textContent;$('#fpArtist').textContent=$('#nowArtist').textContent});
$('#fpClose').onclick=()=>$('#fullPlayer').hidden=true;
$('#fpPlay').onclick=()=>$('#play').click();
$('#fpNext').onclick=()=>step(1);$('#fpPrev').onclick=()=>step(-1);

async function loadLyrics(){
 const el=$('#fpLyrics');if(!el)return;el.textContent='Memuat lirik…';
 try{
  const d=await(await fetch('/api/lyrics?title='+encodeURIComponent($('#nowTitle').textContent)+'&artist='+encodeURIComponent($('#nowArtist').textContent))).json();
  let txt=d.plain||'';
  if(!txt&&d.synced)txt=d.synced.replace(/\[[^\]]+\]/g,'');
  el.textContent=txt||'Lirik tidak tersedia untuk lagu ini.';
 }catch{el.textContent='Lirik tidak tersedia untuk lagu ini.'}
}
$('#player').addEventListener('click',()=>loadLyrics());

function paintPanel(){
 const img=new Image();img.crossOrigin='anonymous';
 img.onload=()=>{try{
  const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');x.drawImage(img,0,0,16,16);
  const d=x.getImageData(0,0,16,16).data;let r=0,g=0,b=0,n=0;
  for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2];n++}
  r=Math.round(r/n*.55);g=Math.round(g/n*.55);b=Math.round(b/n*.55);
  $('#fullPlayer').style.background=`linear-gradient(180deg,#000 25%,rgb(${r},${g},${b}) 78%,rgb(${Math.round(r*.6)},${Math.round(g*.6)},${Math.round(b*.6)}))`;
 }catch{}};
 img.src=$('#cover').src;
}
$('#player').addEventListener('click',()=>paintPanel());

setInterval(()=>{
 $('#fpPlay').innerHTML=playing
  ?'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>'
  :'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
},500);

let lyricLines=[];
const _loadLyrics=loadLyrics;
loadLyrics=async function(){
 const el=$('#fpLyrics');if(!el)return;el.textContent='Memuat lirik…';lyricLines=[];
 try{
  const d=await(await fetch('/api/lyrics?title='+encodeURIComponent($('#nowTitle').textContent)+'&artist='+encodeURIComponent($('#nowArtist').textContent))).json();
  if(d.synced){
   lyricLines=d.synced.split('\n').map(l=>{const m=l.match(/\[(\d+):([\d.]+)\](.*)/);return m?{t:+m[1]*60+parseFloat(m[2]),text:m[3].trim()}:null}).filter(x=>x&&x.text);
  }
  if(lyricLines.length){el.innerHTML=lyricLines.map((l,i)=>`<div class="lyric-line" data-i="${i}">${esc(l.text)}</div>`).join('')}
  else el.textContent=d.plain||'Lirik tidak tersedia untuk lagu ini.';
 }catch{el.textContent='Lirik tidak tersedia untuk lagu ini.'}
};
setInterval(()=>{
 if(!yt||!yt.getCurrentTime)return;
 let cur=0,dur=0;try{cur=yt.getCurrentTime()||0;dur=yt.getDuration()||0}catch{}
 const bar=document.querySelector('.fp-bar i');
 if(bar&&dur)bar.style.width=Math.min(100,cur/dur*100)+'%';
 if(lyricLines.length){
  let ai=-1;lyricLines.forEach((l,i)=>{if(cur>=l.t)ai=i});
  document.querySelectorAll('.lyric-line').forEach((el,i)=>{
   const on=i===ai;el.classList.toggle('on',on);
   if(on&&el.dataset.scrolled!=='1'){document.querySelectorAll('.lyric-line').forEach(x=>delete x.dataset.scrolled);el.dataset.scrolled='1';if($('#fpLyrics').classList.contains('expanded'))el.scrollIntoView({block:'center',behavior:'smooth'})}
  });
 }
},400);

let lyricsExpanded=false;
$('#lyricsMore').onclick=()=>{lyricsExpanded=!lyricsExpanded;$('#fpLyrics').classList.toggle('expanded',lyricsExpanded);$('#lyricsMore').textContent=lyricsExpanded?'Lihat lebih sedikit':'Lihat lebih banyak'};
function renderQueue(){
 const el=$('#fpQueue');if(!el)return;
 const next=queue.slice(idx+1,idx+11);
 el.innerHTML=next.map((t,i)=>`<button class="qrow" data-q="${idx+1+i}"><img src="${esc(t.thumbnail||'')}" alt=""><span><b>${esc(t.title)}</b><small>${esc(artist(t))}</small></span></button>`).join('')||'<p class="muted">Tidak ada lagu selanjutnya.</p>';
 el.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{idx=+b.dataset.q;play(queue[idx]);renderQueue();loadLyrics();paintPanel()});
}
$('#player').addEventListener('click',()=>renderQueue());

let shuffleOn=false,repeatOn=false;
$('#fpShuffle').onclick=()=>{shuffleOn=!shuffleOn;$('#fpShuffle').classList.toggle('on',shuffleOn)};
$('#fpRepeat').onclick=()=>{repeatOn=!repeatOn;$('#fpRepeat').classList.toggle('on',repeatOn)};
const fmt=t=>{t=Math.max(0,Math.floor(t||0));return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
setInterval(()=>{if(!yt||!yt.getCurrentTime)return;let cur=0,dur=0;try{cur=yt.getCurrentTime()||0;dur=yt.getDuration()||0}catch{}
 $('#fpCur').textContent=fmt(cur);$('#fpRem').textContent='-'+fmt(dur-cur);
 if(repeatOn&&dur&&cur>=dur-1){yt.seekTo(0);yt.playVideo()}
},500);

document.addEventListener('click',e=>{
 const a=e.target.closest('.artist-link');
 if(a&&a.dataset.artistId){e.stopPropagation();e.preventDefault();$('#fullPlayer').hidden=true;openBrowse(a.dataset.artistId,'artist')}
},true);
