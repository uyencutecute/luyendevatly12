(function(){
var ORDER=['e101','e201','e3','e4','e5','e6','e7','e12'];
var BY={};EXAMS.forEach(function(e){BY[e.id]=e});
var $=function(s,r){return (r||document).querySelector(s)};
var app=$('#app');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function fmt(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n\n/g,'<br><br>').replace(/\n/g,'<br>')}
function mj(el){try{if(window.MathJax&&MathJax.typesetPromise){MathJax.typesetPromise([el||document.body]).catch(function(){})}}catch(e){}}
window.addEventListener('load',function(){mj(app)});
var LS={get:function(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
var L='ABCD';
var SP='<path d="M0-9C1-3 3-1 9 0 3 1 1 3 0 9-1 3-3 1-9 0-3-1-1-3 0-9Z"/>';
var ART={
hero:'<svg viewBox="0 0 300 250" role="img" aria-label="Minh họa xi lanh chứa khí và nhiệt kế"><ellipse cx="150" cy="232" rx="120" ry="10" fill="var(--line)"/><rect x="40" y="96" width="150" height="124" rx="22" fill="var(--surf)" stroke="var(--acc)" stroke-width="5"/><rect x="40" y="96" width="150" height="34" rx="14" fill="var(--acc-soft)"/><rect x="104" y="40" width="14" height="66" rx="7" fill="var(--acc)"/><rect x="84" y="28" width="54" height="16" rx="8" fill="var(--acc)"/><g class="bob"><circle cx="70" cy="165" r="11" fill="var(--acc)"/><circle cx="66" cy="161" r="3.5" fill="#fff" opacity=".7"/></g><g class="bob2"><circle cx="118" cy="190" r="11" fill="var(--acc2)"/><circle cx="114" cy="186" r="3.5" fill="#fff" opacity=".7"/></g><g class="bob3"><circle cx="152" cy="153" r="11" fill="var(--sun)"/><circle cx="148" cy="149" r="3.5" fill="#fff" opacity=".7"/></g><g class="bob2"><circle cx="100" cy="146" r="8" fill="var(--sun)"/></g><g class="bob"><circle cx="160" cy="198" r="8" fill="var(--acc)"/></g><path d="M44 165h-14M44 190h-8" stroke="var(--acc)" stroke-width="3" stroke-linecap="round" opacity=".5"/><rect x="214" y="48" width="26" height="150" rx="13" fill="var(--surf)" stroke="var(--acc2)" stroke-width="5"/><circle cx="227" cy="206" r="24" fill="var(--acc2)"/><circle cx="219" cy="198" r="6" fill="#fff" opacity=".6"/><rect x="222" y="104" width="10" height="100" rx="5" fill="var(--acc2)"/><path d="M248 74h14M248 100h10M248 126h14M248 152h10" stroke="var(--acc2)" stroke-width="3" stroke-linecap="round"/><g fill="var(--sun)"><g class="tw" transform="translate(268 36) scale(1.3)">'+SP+'</g><g class="tw" transform="translate(22 60) scale(1)">'+SP+'</g></g><g fill="var(--acc)"><g class="tw" transform="translate(200 20) scale(.8)">'+SP+'</g></g></svg>',
gas:'<svg viewBox="0 0 48 48"><rect x="6" y="14" width="30" height="28" rx="7" fill="var(--surf)" stroke="var(--acc)" stroke-width="3"/><rect x="19" y="4" width="4" height="12" rx="2" fill="var(--acc)"/><rect x="13" y="3" width="16" height="5" rx="2.5" fill="var(--acc)"/><circle cx="16" cy="30" r="4" fill="var(--acc)"/><circle cx="27" cy="35" r="4" fill="var(--acc2)"/><circle cx="26" cy="24" r="3" fill="var(--sun)"/><circle cx="42" cy="26" r="3" fill="var(--acc2)"/></svg>',
therm:'<svg viewBox="0 0 48 48"><rect x="17" y="4" width="14" height="30" rx="7" fill="var(--surf)" stroke="var(--acc)" stroke-width="3"/><circle cx="24" cy="37" r="8" fill="var(--acc)"/><rect x="21.5" y="16" width="5" height="22" rx="2.5" fill="var(--acc)"/><path d="M36 10h6M36 18h4M36 26h6" stroke="var(--acc)" stroke-width="2.5" stroke-linecap="round"/></svg>',
ice:'<svg viewBox="0 0 48 48"><rect x="8" y="10" width="26" height="26" rx="6" fill="var(--acc-soft)" stroke="var(--acc2)" stroke-width="3"/><path d="M14 17l6-3" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M30 44c-3 0-5-2-5-5 0-3 5-8 5-8s5 5 5 8c0 3-2 5-5 5Z" fill="var(--acc)"/><g fill="var(--sun)"><g transform="translate(40 12) scale(.7)">'+SP+'</g></g></svg>',
flask:'<svg viewBox="0 0 48 48"><path d="M19 5h10M21 5v14L9 40a4 4 0 0 0 3.5 6h23a4 4 0 0 0 3.5-6L27 19V5" fill="var(--surf)" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round"/><path d="M14 33h20l4 8a2 2 0 0 1-1.8 3H11.8A2 2 0 0 1 10 41Z" fill="var(--acc)" opacity=".85"/><circle cx="21" cy="38" r="2" fill="#fff"/><circle cx="28" cy="35" r="1.6" fill="#fff"/></svg>',
star:'<svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="40" fill="var(--acc-soft)"/><path d="M45 12l9 20 22 3-16 15 4 22-19-11-19 11 4-22L14 35l22-3Z" fill="var(--sun)" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round"/><circle cx="38" cy="45" r="2.4" fill="var(--acc)"/><circle cx="52" cy="45" r="2.4" fill="var(--acc)"/><path d="M40 52q5 5 10 0" stroke="var(--acc)" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
heart:'<svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="40" fill="var(--acc-soft)"/><path d="M45 71C20 54 18 34 30 28c7-3 13 0 15 6 2-6 8-9 15-6 12 6 10 26-15 43Z" fill="var(--acc)"/><circle cx="37" cy="44" r="2.4" fill="#fff"/><circle cx="53" cy="44" r="2.4" fill="#fff"/><path d="M41 51q4 4 8 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
book:'<svg viewBox="0 0 120 90"><ellipse cx="60" cy="82" rx="46" ry="6" fill="var(--line)"/><path d="M60 20C46 12 26 12 12 18v52c14-6 34-6 48 2 14-8 34-8 48-2V18C94 12 74 12 60 20Z" fill="var(--surf)" stroke="var(--acc)" stroke-width="4" stroke-linejoin="round"/><path d="M60 20v52" stroke="var(--acc)" stroke-width="4"/><path d="M24 32h26M24 44h22M72 32h24M72 44h18" stroke="var(--acc-soft)" stroke-width="5" stroke-linecap="round"/><g fill="var(--sun)"><g class="tw" transform="translate(98 12) scale(.9)">'+SP+'</g></g><text x="76" y="64" font-size="14" font-family="Baloo 2,sans-serif" fill="var(--acc2)" font-weight="700">pV=nRT</text></svg>',
clock:'<svg viewBox="0 0 120 90"><ellipse cx="60" cy="82" rx="46" ry="6" fill="var(--line)"/><rect x="18" y="30" width="84" height="46" rx="14" fill="var(--surf)" stroke="var(--acc)" stroke-width="4"/><path d="M30 44h22M30 56h36M30 66h18" stroke="var(--acc-soft)" stroke-width="5" stroke-linecap="round"/><circle cx="84" cy="52" r="12" fill="var(--sun)" stroke="var(--acc)" stroke-width="3"/><path d="M84 45v7l5 3" stroke="var(--acc)" stroke-width="3" stroke-linecap="round" fill="none"/><g fill="var(--acc)"><g class="tw" transform="translate(100 20) scale(.8)">'+SP+'</g></g></svg>'
};
var CARDICO=['gas','therm','ice','flask'];

function scoreTF(n){return [0,0.1,0.25,0.5,1][n]}
function parseNum(s){var v=parseFloat(String(s).replace(',','.').replace(/[^0-9.\-]/g,''));return isNaN(v)?null:v}
function saOK(q,s){var v=parseNum(s);if(v===null)return false;var tol=q.tol!=null?q.tol:Math.max(Math.abs(q.a)*0.01,0.006);return Math.abs(v-q.a)<=tol+1e-9}
function fmtNum(x){return String(x).replace('.',',')}

/* ---------- state ---------- */
var S=null; // running exam
function newRun(ex,opts){
  var perm=ex.q.map(function(q){if(q.t!=='mc')return null;var p=[0,1,2,3];if(ex.shuffle){for(var i=3;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=p[i];p[i]=p[j];p[j]=t}}return p});
  return {ex:ex,perm:perm,ans:ex.q.map(function(q){return q.t==='tf'?[null,null,null,null]:null}),checked:{},hints:{},mode:opts.mode,limit:opts.limit,start:Date.now(),done:false,cur:0};
}
function qScore(run,i){
  var q=run.ex.q[i],a=run.ans[i];
  if(q.t==='mc'){if(a===null)return {s:0,ok:false,blank:true};var ok=run.perm[i][a]===q.a;return {s:ok?0.25:0,ok:ok}}
  if(q.t==='sa'){if(!a||!String(a).trim())return {s:0,ok:false,blank:true};var ok2=saOK(q,a);return {s:ok2?0.25:0,ok:ok2}}
  var n=0,blank=true;q.it.forEach(function(it,k){if(a[k]!==null)blank=false;if(a[k]!==null&&a[k]===!!it[1])n++});
  return {s:scoreTF(n),ok:n===4,n:n,blank:blank};
}
function totals(run){var P=[0,0,0],cnt=[0,0,0],blank=0;run.ex.q.forEach(function(q,i){var r=qScore(run,i);var p=q.t==='mc'?0:q.t==='tf'?1:2;P[p]+=r.s;if(r.ok)cnt[p]++;if(r.blank)blank++});return {P:P,cnt:cnt,blank:blank,sum:P[0]+P[1]+P[2]}}
function isAnswered(run,i){var q=run.ex.q[i],a=run.ans[i];if(q.t==='tf')return a.some(function(x){return x!==null});if(q.t==='sa')return !!(a&&String(a).trim());return a!==null}

/* ---------- views ---------- */
function nav(){var h=location.hash.replace('#','')||'de-thi';document.querySelectorAll('.tabs a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+h||(h==='lam-bai'&&a.getAttribute('href')==='#de-thi'))})}
function route(){
  var h=location.hash.replace('#','')||'de-thi';
  if(h!=='lam-bai'&&S&&!S.done&&!S.leaving){/* keep running but show list */}
  nav();stopTimer();
  if(h==='cong-thuc')viewFormulas();else if(h==='lich-su')viewHistory();else if(h==='lam-bai'&&S)viewExam();else viewHome();
  window.scrollTo(0,0);
}
function viewHome(){
  var hist=LS.get('vl12.hist',[]);var best={};hist.forEach(function(r){if(!(r.id in best)||r.score>best[r.id])best[r.id]=r.score});
  var h='<section class="hero"><div class="wrap heroGrid"><div class="heroTxt"><p class="eyebrow">Vật lí 12 · Khí lí tưởng · Nhiệt học</p><h1>Luyện đề Vật lí 12</h1><p class="lead">8 đề, 224 câu, đủ 3 phần như đề thi. Làm bài, nộp bài, xem điểm và lời giải từng bước. Bật nhạc lofi ở góc dưới để học cho dễ vào.</p>';
  h+='<div class="heroStats"><div><b>8</b><span>đề thi</span></div><div><b>224</b><span>câu có lời giải</span></div><div><b>10</b><span>thang điểm</span></div></div></div><div class="heroArt">'+ART.hero+'</div></div></section>';
  h+='<div class="wrap"><div class="note">Các file đề không kèm đáp án nên toàn bộ đáp án và lời giải do Claude tự giải. Nếu thấy chỗ nào lệch với đáp án của thầy cô, hãy tin đáp án của thầy cô và đối chiếu lại bước giải.</div>';
  h+='<h2 class="sec">Chọn đề</h2><div class="grid">';
  ORDER.forEach(function(id,ci){var e=BY[id];if(!e)return;var b=best[id];
    h+='<button class="card exam" data-id="'+id+'"><span class="ico">'+ART[CARDICO[ci%4]]+'</span><span class="tag">'+(e.q.length)+' câu</span><h3>'+esc(e.name)+'</h3><p>'+esc(e.sub)+'</p><div class="meta"><span>'+(b!=null?'Điểm cao nhất: <b>'+fmtNum(b.toFixed(2).replace(/\.?0+$/,''))+'</b>':'Chưa làm')+'</span><span class="go">Bắt đầu →</span></div></button>'});
  h+='</div></div>';
  app.innerHTML=h;
  app.querySelectorAll('.exam').forEach(function(b){b.onclick=function(){setup(b.dataset.id)}});
}
function setup(id){
  var e=BY[id];
  var h='<div class="wrap narrow"><a class="back" href="#de-thi">← Danh sách đề</a><h1>'+esc(e.name)+'</h1><p class="muted">'+esc(e.sub)+'</p>';
  h+='<div class="panel"><h3>Chế độ</h3><label class="opt"><input type="radio" name="mode" value="test" checked><span><b>Thi thử</b><small>Làm hết rồi nộp. Đáp án và lời giải hiện sau khi nộp.</small></span></label><label class="opt"><input type="radio" name="mode" value="practice"><span><b>Luyện tập</b><small>Có nút "Kiểm tra" ở từng câu để xem đúng sai và lời giải ngay.</small></span></label>';
  h+='<h3>Thời gian</h3><label class="opt"><input type="radio" name="tm" value="'+(e.id==='e12'?45:50)+'" checked><span><b>'+(e.id==='e12'?45:50)+' phút</b><small>Hết giờ sẽ tự nộp bài.</small></span></label><label class="opt"><input type="radio" name="tm" value="0"><span><b>Không giới hạn</b><small>Đồng hồ chỉ đếm giờ đã làm.</small></span></label>';
  if(e.shuffle)h+='<p class="muted small">Đề này đảo thứ tự đáp án A, B, C, D mỗi lần làm.</p>';
  h+='<p class="muted small">Hằng số cho đề: '+esc(e.consts||'')+'</p>';
  h+='<button class="btn primary" id="go">Vào làm bài</button></div></div>';
  app.innerHTML=h;
  $('#go').onclick=function(){var mode=$('input[name=mode]:checked').value;var tm=parseInt($('input[name=tm]:checked').value,10);S=newRun(e,{mode:mode,limit:tm*60});location.hash='#lam-bai';if(location.hash==='#lam-bai')route()};
}
var tmr=null;function stopTimer(){if(tmr){clearInterval(tmr);tmr=null}}
function clock(){if(!S||S.done)return;var el=$('#clock');if(!el)return;var sec=Math.floor((Date.now()-S.start)/1000);var show=S.limit?Math.max(0,S.limit-sec):sec;var m=Math.floor(show/60),s=show%60;el.textContent=(m<10?'0':'')+m+':'+(s<10?'0':'')+s;el.classList.toggle('warn',S.limit&&S.limit-sec<300);if(S.limit&&sec>=S.limit){finish(true)}}
function partOf(q){return q.t==='mc'?0:q.t==='tf'?1:2}
var PART=['PHẦN I. Trắc nghiệm nhiều phương án lựa chọn · 18 câu · 0,25 điểm/câu','PHẦN II. Trắc nghiệm đúng sai · 4 câu · tối đa 1 điểm/câu','PHẦN III. Trắc nghiệm trả lời ngắn · 6 câu · 0,25 điểm/câu'];
function groupHTML(q){if(!q.g)return '';return '<div class="shared"><p class="slab">'+esc(q.g.label)+'</p><div>'+fmt(q.g.q)+'</div>'+(q.g.fig?'<figure class="fig"><img src="img/'+q.g.fig+'.png" alt="Hình dùng chung cho nhóm câu hỏi"></figure>':'')+'</div>'}
function figHTML(q){var h='';if(q.tbl){h+='<div class="tbl"><table>'+q.tbl.map(function(r,ri){return '<tr>'+r.map(function(c){return (ri===0?'<th>':'<td>')+esc(c)+(ri===0?'</th>':'</td>')}).join('')+'</tr>'}).join('')+'</table></div>'}
  if(q.fig)h+='<figure class="fig"><img src="img/'+q.fig+'.png" alt="Hình minh họa" loading="lazy"></figure>';if(q.note)h+='<p class="qnote">'+fmt(q.note)+'</p>';return h}
function qNo(q,i){var ex=S?S.ex:null;var idx=0;for(var k=0;k<i;k++)if(ex.q[k].t===q.t)idx++;return idx+1}

var BULB='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M9 21h6M10 17h4M12 3a6 6 0 0 0-3.6 10.8c.4.4.6.9.6 1.4V17h6v-1.8c0-.5.2-1 .6-1.4A6 6 0 0 0 12 3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function hintHTML(run,i){
  var codes=(HINTMAP[run.ex.id]||[])[i];if(!codes)return '<p class="muted">Chưa có gợi ý cho câu này.</p>';
  var lvl=run.hints[i]||1;var h='';
  codes.split('+').forEach(function(c){var t=HINTS[c];if(!t)return;
    h+='<section class="hsec"><h4>'+esc(t.n)+'</h4>';
    h+='<p class="hlab">Cần nhớ</p><ul>'+t.th.map(function(x){return '<li>'+fmt(x)+'</li>'}).join('')+'</ul>';
    if(t.f.length)h+='<p class="hlab">Công thức</p><ul class="hf">'+t.f.map(function(x){return '<li>'+fmt(x)+'</li>'}).join('')+'</ul>';
    if(lvl>1){h+='<p class="hlab">Cách làm</p><ol>'+t.st.map(function(x){return '<li>'+fmt(x)+'</li>'}).join('')+'</ol>';
      if(t.tip.length)h+='<p class="hlab">Dễ nhầm</p><ul>'+t.tip.map(function(x){return '<li>'+fmt(x)+'</li>'}).join('')+'</ul>'}
    h+='</section>'});
  if(lvl<2)h+='<button class="btn small ghost hmore" type="button">Xem cách làm chi tiết</button>';
  return h;
}
function qHTML(run,i,review){
  var q=run.ex.q[i],a=run.ans[i],no=qNo(q,i);var checked=review||run.checked[i];
  var h='<article class="q" id="q'+i+'" data-i="'+i+'"><header><span class="no">Câu '+no+'</span>';
  if(checked){var r=qScore(run,i);h+='<span class="badge '+(r.ok?'good':r.blank?'blank':'bad')+'">'+(r.ok?'Đúng':r.blank?'Bỏ trống':q.t==='tf'&&r.n>0?'Đúng '+r.n+'/4 ý':'Sai')+' · '+fmtNum(+r.s.toFixed(2))+' đ</span>'}
  if(!checked)h+='<button class="hintbtn" type="button" aria-expanded="'+(run.hints[i]?'true':'false')+'">'+BULB+'<span>Gợi ý</span></button>';
  h+='</header>';if(!checked)h+='<div class="hint"'+(run.hints[i]?'':' hidden')+'>'+(run.hints[i]?hintHTML(run,i):'')+'</div>';
  h+=groupHTML(q)+'<div class="stem">'+fmt(q.q)+'</div>'+figHTML(q);
  if(q.t==='mc'){h+='<div class="opts">';run.perm[i].forEach(function(oi,k){var cls='o';if(checked){if(oi===q.a)cls+=' right';else if(a===k)cls+=' wrong'}else if(a===k)cls+=' sel';
      h+='<label class="'+cls+'"><input type="radio" name="r'+i+'" value="'+k+'"'+(a===k?' checked':'')+(checked?' disabled':'')+'><b>'+L[k]+'</b><span>'+fmt(q.o[oi])+'</span></label>'});h+='</div>'}
  else if(q.t==='tf'){h+='<div class="tf">';q.it.forEach(function(it,k){var u=a[k];var cls='row';if(checked){cls+=(u===null?' blank':(u===!!it[1]?' good':' bad'))}
      h+='<div class="'+cls+'"><div class="st"><b>'+'abcd'[k]+')</b> <span>'+fmt(it[0])+'</span></div><div class="yn"><label class="'+(u===true?'sel':'')+'"><input type="radio" name="t'+i+'_'+k+'" value="1"'+(u===true?' checked':'')+(checked?' disabled':'')+'>Đúng</label><label class="'+(u===false?'sel':'')+'"><input type="radio" name="t'+i+'_'+k+'" value="0"'+(u===false?' checked':'')+(checked?' disabled':'')+'>Sai</label></div>';
      if(checked)h+='<div class="why"><span class="verdict">Đáp án: '+(it[1]?'Đúng':'Sai')+'</span> '+fmt(it[2])+'</div>';h+='</div>'});h+='</div>'}
  else{h+='<div class="sa"><label for="s'+i+'">Đáp số'+(q.u?' ('+esc(q.u)+')':'')+'</label><input id="s'+i+'" type="text" inputmode="decimal" autocomplete="off" value="'+esc(a||'')+'"'+(checked?' disabled':'')+' placeholder="Nhập số, ví dụ 12,5">';if(checked)h+='<p class="ansline">Đáp án đúng: <b>'+fmtNum(q.a)+(q.u?' '+esc(q.u):'')+'</b></p>';h+='</div>'}
  if(checked){h+='<details class="sol"'+((qScore(run,i).ok)?'':' open')+'><summary>Lời giải chi tiết</summary><div class="solbody">';
    if(q.t==='mc'){var pos=run.perm[i].indexOf(q.a);h+='<p class="ansline">Đáp án đúng: <b>'+L[pos]+'</b>. '+fmt(q.o[q.a])+'</p>'}
    if(q.s)h+='<div>'+fmt(q.s)+'</div>';else h+='<div class="muted">Xem giải thích từng ý ở trên.</div>';h+='</div></details>'}
  else if(run.mode==='practice'){h+='<button class="btn ghost chk" data-i="'+i+'">Kiểm tra câu này</button>'}
  return h+'</article>';
}
function viewExam(){
  var run=S,ex=run.ex;
  var h='<div class="examBar"><div class="wrap bar"><div class="ttl"><b>'+esc(ex.name)+'</b><span class="muted">'+(run.mode==='practice'?'Luyện tập':'Thi thử')+'</span></div><div class="prog"><span id="prog">0/'+ex.q.length+' câu</span></div><div class="clock" id="clock">00:00</div><button class="btn small ghost" id="toggleK" aria-controls="kbar">Hằng số</button><button class="btn small ghost" id="togglePal">Danh sách câu</button><button class="btn small primary" id="submit">Nộp bài</button></div><div class="wrap kwrap" id="kbar"><ul class="kbar" tabindex="0" aria-label="Hằng số dùng cho đề này">'+String(ex.consts||'').split(';').map(function(c){return '<li>'+esc(c.trim())+'</li>'}).join('')+'</ul></div><div class="wrap pal" id="pal" hidden></div></div>';
  h+='<div class="wrap exam">';var lastP=-1;
  ex.q.forEach(function(q,i){var p=partOf(q);if(p!==lastP){h+='<h2 class="part">'+PART[p]+'</h2>';lastP=p}h+=qHTML(run,i,false)});
  h+='<div class="endbar"><button class="btn primary big" id="submit2">Nộp bài và xem kết quả</button></div></div>';
  app.innerHTML=h;mj(app);bindExam();clock();tmr=setInterval(clock,1000);palette();
}
function palette(){var run=S;if(!run)return;var el=$('#pal');if(!el)return;var h='';run.ex.q.forEach(function(q,i){var p=partOf(q);var no=qNo(q,i);h+='<a href="#q'+i+'" data-i="'+i+'" class="pc p'+p+(isAnswered(run,i)?' on':'')+'">'+no+'</a>'});el.innerHTML='<div class="pgrid">'+h+'</div><p class="muted small">Ô tô màu là câu đã trả lời. Hàng đầu: phần I, tiếp theo: phần II, phần III.</p>';
  el.querySelectorAll('a').forEach(function(a){a.onclick=function(ev){ev.preventDefault();var t=document.getElementById('q'+a.dataset.i);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}});
  var n=0;run.ex.q.forEach(function(q,i){if(isAnswered(run,i))n++});var pr=$('#prog');if(pr)pr.textContent=n+'/'+run.ex.q.length+' câu'}
function bindExam(){
  var run=S;
  var kb=$('#kbar'),kt=$('#toggleK');
  function showK(on){kb.hidden=!on;kt.setAttribute('aria-expanded',on?'true':'false')}
  showK(LS.get('vl12.consts',true));
  kt.onclick=function(){var on=kb.hidden;showK(on);LS.set('vl12.consts',on)};
  $('#togglePal').onclick=function(){var p=$('#pal');p.hidden=!p.hidden};
  $('#submit').onclick=$('#submit2').onclick=function(){askSubmit()};
  app.querySelectorAll('.q').forEach(function(art){bindQ(art)});
}
function bindQ(art){
  var run=S,i=+art.dataset.i,q=run.ex.q[i];
  if(q.t==='mc')art.querySelectorAll('input[type=radio]').forEach(function(r){r.onchange=function(){run.ans[i]=+r.value;art.querySelectorAll('.o').forEach(function(o){o.classList.remove('sel')});r.closest('.o').classList.add('sel');palette()}});
  else if(q.t==='tf')q.it.forEach(function(it,k){art.querySelectorAll('input[name=t'+i+'_'+k+']').forEach(function(r){r.onchange=function(){run.ans[i][k]=r.value==='1';r.closest('.yn').querySelectorAll('label').forEach(function(l){l.classList.remove('sel')});r.closest('label').classList.add('sel');palette()}})});
  else{var inp=art.querySelector('input[type=text]');if(inp)inp.oninput=function(){run.ans[i]=inp.value;palette()}}
  var hb=art.querySelector('.hintbtn'),hd=art.querySelector('.hint');
  if(hb&&hd){hb.onclick=function(){if(hd.hidden){hd.hidden=false;run.hints[i]=run.hints[i]||1;hd.innerHTML=hintHTML(run,i);mj(hd);hb.setAttribute('aria-expanded','true')}else{hd.hidden=true;hb.setAttribute('aria-expanded','false')}};
    hd.onclick=function(ev){if(ev.target.closest('.hmore')){run.hints[i]=2;hd.innerHTML=hintHTML(run,i);mj(hd)}}}
  var c=art.querySelector('.chk');if(c)c.onclick=function(){run.checked[i]=true;var d=document.createElement('div');d.innerHTML=qHTML(run,i,false);var n=d.firstChild;art.replaceWith(n);mj(n);bindQ(n)}
}
function askSubmit(){
  var run=S;var blank=0;run.ex.q.forEach(function(q,i){if(!isAnswered(run,i))blank++});
  var d=document.createElement('div');d.className='modal';d.innerHTML='<div class="mbox"><h3>Nộp bài?</h3><p>'+(blank?'Bạn còn <b>'+blank+'</b> câu chưa trả lời.':'Bạn đã trả lời tất cả các câu.')+' Sau khi nộp sẽ không sửa được đáp án.</p><div class="mrow"><button class="btn ghost" id="mc">Làm tiếp</button><button class="btn primary" id="mo">Nộp bài</button></div></div>';
  document.body.appendChild(d);$('#mc').onclick=function(){d.remove()};$('#mo').onclick=function(){d.remove();finish(false)};
}
function finish(auto){
  var run=S;if(!run||run.done)return;run.done=true;run.timeUsed=Math.floor((Date.now()-run.start)/1000);stopTimer();
  var t=totals(run);run.total=t;
  var hist=LS.get('vl12.hist',[]);hist.unshift({id:run.ex.id,name:run.ex.name,score:Math.round(t.sum*100)/100,time:run.timeUsed,at:Date.now(),p:t.P.map(function(x){return Math.round(x*100)/100})});LS.set('vl12.hist',hist.slice(0,60));
  viewResult(auto);window.scrollTo(0,0);
}
function viewResult(auto){
  var run=S,t=run.total,ex=run.ex;var mm=Math.floor(run.timeUsed/60),ss=run.timeUsed%60;
  var cnt=[18,4,6];var max=[4.5,4,1.5];
  var verdict=t.sum>=8?'Rất tốt':t.sum>=6.5?'Khá ổn':t.sum>=5?'Đạt, còn chỗ cải thiện':'Cần ôn lại';
  var h='<div class="wrap result"><div class="scoreCard"><div class="sticker">'+(t.sum>=6.5?ART.star:ART.heart)+'</div><div class="big"><span class="num">'+fmtNum((Math.round(t.sum*100)/100).toString())+'</span><span class="of">/ 10</span></div><div><h1>'+esc(ex.name)+'</h1><p class="verdict">'+verdict+(auto?' · hết giờ nên bài được tự nộp':'')+'</p><p class="muted">Thời gian làm: '+mm+' phút '+ss+' giây · '+t.blank+' câu bỏ trống'+(Object.keys(run.hints).length?' · xem gợi ý ở '+Object.keys(run.hints).length+' câu':'')+'</p></div></div>';
  h+='<div class="parts">';for(var p=0;p<3;p++){h+='<div class="pcard"><span>Phần '+['I','II','III'][p]+'</span><b>'+fmtNum((Math.round(t.P[p]*100)/100).toString())+' / '+fmtNum(String(max[p]))+'</b><i><u style="width:'+Math.min(100,t.P[p]/max[p]*100)+'%"></u></i><small>'+t.cnt[p]+'/'+cnt[p]+' câu đúng hoàn toàn</small></div>'}h+='</div>';
  h+='<div class="rbar"><div class="seg"><button class="on" data-f="all">Tất cả câu</button><button data-f="wrong">Chỉ câu sai và bỏ trống</button></div><div><button class="btn ghost" id="again">Làm lại đề này</button> <a class="btn primary" href="#de-thi" id="home">Chọn đề khác</a></div></div>';
  h+='<div id="review">';var lastP=-1;ex.q.forEach(function(q,i){var p=partOf(q);if(p!==lastP){h+='<h2 class="part" data-part="1">'+PART[p]+'</h2>';lastP=p}h+=qHTML(run,i,true)});h+='</div></div>';
  app.innerHTML=h;mj(app);
  app.querySelectorAll('.seg button').forEach(function(b){b.onclick=function(){app.querySelectorAll('.seg button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');var f=b.dataset.f;app.querySelectorAll('#review .q').forEach(function(a){var i=+a.dataset.i;var r=qScore(run,i);a.hidden=(f==='wrong'&&r.ok)});}});
  $('#again').onclick=function(){setup(ex.id);history.replaceState(null,'','#de-thi')};
}
function viewHistory(){
  var hist=LS.get('vl12.hist',[]);
  var h='<div class="wrap narrow"><div class="pageArt">'+ART.clock+'</div><h1>Lịch sử làm bài</h1>';
  if(!hist.length)h+='<p class="muted">Chưa có bài nào. Làm một đề rồi nộp bài, kết quả sẽ hiện ở đây (lưu trong trình duyệt này).</p>';
  else{h+='<div class="tbl"><table class="hist"><tr><th>Đề</th><th>Điểm</th><th>I</th><th>II</th><th>III</th><th>Thời gian</th><th>Ngày</th></tr>';
    hist.forEach(function(r){var d=new Date(r.at);h+='<tr><td>'+esc(r.name)+'</td><td><b>'+fmtNum(String(r.score))+'</b></td><td>'+fmtNum(String(r.p[0]))+'</td><td>'+fmtNum(String(r.p[1]))+'</td><td>'+fmtNum(String(r.p[2]))+'</td><td>'+Math.floor(r.time/60)+"'"+('0'+(r.time%60)).slice(-2)+'</td><td>'+d.toLocaleDateString('vi-VN')+' '+d.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})+'</td></tr>'});
    h+='</table></div><button class="btn ghost" id="clr">Xóa lịch sử</button>'}
  app.innerHTML=h+'</div>';var c=$('#clr');if(c)c.onclick=function(){LS.set('vl12.hist',[]);viewHistory()};
}

/* ---------- formulas ---------- */
var F=[
{t:'Thang nhiệt độ và hằng số',r:[
['Đổi độ C sang K','T(K)=t(^\\circ C)+273','Độ chia K bằng độ chia C. Độ không tuyệt đối: 0 K = −273 °C.'],
['Hằng số Boltzmann','k=1{,}38\\cdot10^{-23}\\ \\mathrm{J/K}','k = R / N_A'],
['Hằng số khí lí tưởng','R=8{,}31\\ \\mathrm{J/(mol\\cdot K)}','Hệ SI. Dùng p (Pa), V (m³).'],
['Số Avogadro','N_A=6{,}02\\cdot10^{23}\\ \\mathrm{mol^{-1}}',''],
['Điều kiện tiêu chuẩn','p_0=1\\,\\mathrm{atm}=1{,}013\\cdot10^5\\,\\mathrm{Pa},\\ T_0=273\\,\\mathrm{K}','1 mol khí chiếm 22,4 lít.'],
['Đổi đơn vị','1\\,\\mathrm{L}=10^{-3}\\,\\mathrm{m^3}=1\\,\\mathrm{dm^3},\\ 1\\,\\mathrm{cm^3}=10^{-6}\\,\\mathrm{m^3}','1 bar = 10⁵ Pa; 1 eV = 1,6·10⁻¹⁹ J.']]},
{t:'Các định luật chất khí (lượng khí không đổi)',r:[
['Boyle (đẳng nhiệt, T không đổi)','p_1V_1=p_2V_2','Đồ thị p–V là hyperbol; V–T là đoạn thẳng đứng; p–T là đoạn song song trục p.'],
['Charles (đẳng áp, p không đổi)','\\dfrac{V_1}{T_1}=\\dfrac{V_2}{T_2}','Đồ thị V–T là đường thẳng có đường kéo dài qua gốc O.'],
['Đẳng tích (V không đổi)','\\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}','Đồ thị p–T là đường thẳng có đường kéo dài qua gốc O.'],
['Phương trình trạng thái','\\dfrac{p_1V_1}{T_1}=\\dfrac{p_2V_2}{T_2}','Dùng khi cả ba thông số cùng đổi. T phải là Kelvin.'],
['Clapeyron','pV=nRT=\\dfrac{m}{M}RT','n = số mol; m, M tính cùng đơn vị (g và g/mol).'],
['Theo số phân tử','p=\\mu kT,\\quad \\mu=\\dfrac NV','μ là mật độ phân tử (phân tử/m³).'],
['Khối lượng riêng khí','\\rho=\\dfrac{pM}{RT}\\ \\Rightarrow\\ \\rho\\propto\\dfrac pT','Dùng để so sánh khối lượng riêng ở hai điều kiện.'],
['Hai bình nối thông (cùng V)','\\dfrac{2p}{T}=\\dfrac{p_1}{T_1}+\\dfrac{p_2}{T_2}','Tổng số mol bảo toàn.']]},
{t:'Thuyết động học phân tử',r:[
['Áp suất chất khí','p=\\dfrac13\\mu m\\overline{v^2}','m là khối lượng một phân tử.'],
['Động năng tịnh tiến trung bình','\\overline{E_d}=\\dfrac12m\\overline{v^2}=\\dfrac32kT','Chỉ phụ thuộc nhiệt độ. T tăng k lần thì Ē tăng k lần.'],
['Liên hệ p và động năng','p=\\dfrac23\\mu\\overline{E_d}',''],
['Tốc độ căn quân phương','v_{rms}=\\sqrt{\\overline{v^2}}=\\sqrt{\\dfrac{3kT}{m}}=\\sqrt{\\dfrac{3RT}{M}}','M tính bằng kg/mol. Khí nhẹ hơn thì nhanh hơn.'],
['Độ biến thiên động lượng khi va chạm thành','|\\Delta p|=2mv','Va chạm đàn hồi, vuông góc thành bình.'],
['Chuyển động Brown','—','Hạt phấn hoa chuyển động hỗn loạn vì bị phân tử nước va chạm không cân bằng.']]},
{t:'Nhiệt lượng và chuyển thể',r:[
['Nhiệt lượng khi đổi nhiệt độ','Q=mc\\Delta t=mc(t_2-t_1)','c: nhiệt dung riêng (J/kg·K). Nước 4200, nước đá 2100–1800 (theo đề).'],
['Nóng chảy / đông đặc','Q=m\\lambda','λ: nhiệt nóng chảy riêng. Nước đá 3,34·10⁵ J/kg. Nhiệt độ không đổi.'],
['Hóa hơi / ngưng tụ','Q=mL','L: nhiệt hóa hơi riêng. Nước 2,3·10⁶ J/kg. Nhiệt độ sôi không đổi.'],
['Phương trình cân bằng nhiệt','\\sum Q_{toả}=\\sum Q_{thu}','Kiểm tra đá có tan hết không trước khi giải.'],
['Đun bằng điện','Q=Pt\\cdot H','P: công suất, H: hiệu suất. Có hao phí thì Q thu < Pt.'],
['Đổi năng lượng ra nhiệt','\\Delta W_d\\cdot H=mc\\Delta t','H là tỉ lệ cơ năng chuyển thành nhiệt.'],
['Đốt nhiên liệu','Q=mq\\cdot H','q: năng suất toả nhiệt.']]},
{t:'Nhiệt động lực học',r:[
['Nguyên lí I','\\Delta U=A+Q','Q>0 hệ nhận nhiệt; A>0 hệ nhận công. Hệ sinh công thì A<0.'],
['Công của khí (áp suất không đổi)','|A|=p\\,|\\Delta V|','Giãn nở: khí sinh công (A<0). Nén: khí nhận công (A>0).'],
['Nội năng khí lí tưởng đơn nguyên tử','\\Delta U=\\dfrac32nR\\Delta T=\\dfrac32\\Delta(pV)','Chỉ phụ thuộc nhiệt độ.'],
['Đẳng tích','A=0\\Rightarrow\\Delta U=Q',''],
['Đẳng nhiệt (khí lí tưởng)','\\Delta U=0\\Rightarrow Q=-A','']]},
{t:'Áp suất chất lỏng và pít-tông',r:[
['Áp suất tại độ sâu h','p=p_0+\\rho gh','Dùng cho thợ lặn, ống nghiệm úp trong nước.'],
['Pít-tông thẳng đứng cân bằng','p=p_0+\\dfrac{mg}{S}','Thêm vật nặng thì cộng thêm khối lượng vật.'],
['Lực mở nắp bình','F=(p_0-p)S+mg','Với nắp nằm trên miệng bình, p là áp suất khí trong bình.']]}
];
function viewFormulas(){
  var h='<div class="wrap"><div class="pageArt">'+ART.book+'</div><h1>Bảng công thức cần nhớ</h1><p class="muted">Gom từ các đề trong trang. Gõ vào ô tìm kiếm để lọc nhanh.</p><div class="search"><input id="fq" type="search" placeholder="Tìm công thức, ví dụ: Boyle, nhiệt nóng chảy, v căn quân phương"></div><div id="fl">';
  F.forEach(function(g,gi){h+='<section class="fg" data-g="'+gi+'"><h2>'+esc(g.t)+'</h2><div class="tbl"><table class="ft"><tr><th>Nội dung</th><th>Công thức</th><th>Ghi chú</th></tr>';
    g.r.forEach(function(r){h+='<tr data-s="'+esc((r[0]+' '+r[2]+' '+g.t).toLowerCase())+'"><td>'+esc(r[0])+'</td><td class="fx">\\('+(r[1])+'\\)</td><td class="fn">'+fmt(r[2])+'</td></tr>'});h+='</table></div></section>'});
  h+='</div><section class="fg"><h2>Mẹo nhận dạng nhanh</h2><ul class="tips"><li>Đồ thị có đường thẳng kéo dài qua gốc O: p–T là đẳng tích, V–T là đẳng áp.</li><li>Mọi nhiệt độ phải đổi sang Kelvin trước khi thay vào định luật chất khí.</li><li>Đang nóng chảy hoặc sôi: nhiệt độ không đổi, nhiệt nhận vào làm tăng thế năng phân tử.</li><li>Bài đá tan vào nước: tính nhiệt cần để tan hết trước, rồi so với nhiệt nước toả ra.</li><li>Khí sinh công thì A < 0 trong ΔU = A + Q.</li><li>Cùng nhiệt độ thì động năng trung bình bằng nhau, nhưng khí nhẹ hơn có tốc độ lớn hơn.</li></ul></section></div>';
  app.innerHTML=h;
  $('#fq').oninput=function(){var q=this.value.trim().toLowerCase();app.querySelectorAll('.ft tr[data-s]').forEach(function(tr){tr.hidden=q&&tr.dataset.s.indexOf(q)<0});app.querySelectorAll('.fg[data-g]').forEach(function(s){s.hidden=!s.querySelector('tr[data-s]:not([hidden])')})};
  window.MathJax&&MathJax.typesetPromise?mj(app):0;
}

/* ---------- lofi ---------- */
var Lofi=(function(){
  var ctx,master,lp,nz,on=false,timer=null,nextT=0,step=0,vol=0.55,crackle=true,mood=0,gC;
  var MOODS=[
   {n:'Đêm mưa',bpm:68,ch:[[57,60,64,67,71],[50,57,60,65,69],[43,59,62,65,69],[48,55,59,62,67]]},
   {n:'Quán cà phê',bpm:74,ch:[[53,57,60,64,67],[52,55,59,62,66],[50,57,60,64,67],[43,53,57,60,64]]},
   {n:'Buổi sáng',bpm:78,ch:[[48,55,59,62,67],[45,52,55,59,64],[53,57,60,64,67],[43,55,59,62,64]]}];
  function mtof(m){return 440*Math.pow(2,(m-69)/12)}
  function noiseBuf(len,crk){var b=ctx.createBuffer(1,ctx.sampleRate*len,ctx.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++){d[i]=crk?(Math.random()<0.0009?(Math.random()*2-1)*0.9:(Math.random()*2-1)*0.02):(Math.random()*2-1)}return b}
  var wn,cr;
  function init(){if(ctx)return;ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=vol*0.5;lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;lp.Q.value=0.4;
    var comp=ctx.createDynamicsCompressor();lp.connect(comp);comp.connect(master);master.connect(ctx.destination);
    wn=noiseBuf(1.5,false);cr=noiseBuf(4,true);
    gC=ctx.createGain();gC.gain.value=crackle?0.5:0;var s=ctx.createBufferSource();s.buffer=cr;s.loop=true;var bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2200;s.connect(bp);bp.connect(gC);gC.connect(master);s.start();}
  function tone(f,t,dur,g,type){var o=ctx.createOscillator(),o2=ctx.createOscillator(),e=ctx.createGain();o.type=type||'sine';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*1.004;o.detune.value=(Math.random()-0.5)*8;var g2=ctx.createGain();g2.gain.value=0.35;o.connect(e);o2.connect(g2);g2.connect(e);e.connect(lp);e.gain.setValueAtTime(0.0001,t);e.gain.linearRampToValueAtTime(g,t+0.03);e.gain.exponentialRampToValueAtTime(g*0.35,t+0.35);e.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.start(t);o2.start(t);o.stop(t+dur+0.05);o2.stop(t+dur+0.05)}
  function kick(t){var o=ctx.createOscillator(),e=ctx.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+0.14);e.gain.setValueAtTime(0.5,t);e.gain.exponentialRampToValueAtTime(0.001,t+0.28);o.connect(e);e.connect(master);o.start(t);o.stop(t+0.3)}
  function nz1(t,len,g,fr,type){var s=ctx.createBufferSource();s.buffer=wn;var f=ctx.createBiquadFilter();f.type=type;f.frequency.value=fr;var e=ctx.createGain();e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(0.001,t+len);s.connect(f);f.connect(e);e.connect(master);s.start(t,Math.random());s.stop(t+len+0.02)}
  function sched(){var M=MOODS[mood];var spb=60/M.bpm;var eighth=spb/2;
    while(nextT<ctx.currentTime+0.25){var bar=Math.floor(step/8)%4,pos=step%8;var sw=(pos%2===1)?eighth*0.18:0;var t=nextT+sw;var ch=M.ch[bar];
      if(pos===0){ch.forEach(function(n,k){tone(mtof(n),t+k*0.012,spb*3.6,0.07,'sine')});tone(mtof(ch[0]-12),t,spb*1.8,0.16,'sine')}
      if(pos===4&&Math.random()<0.8){tone(mtof(ch[0]-12),t,spb*1.2,0.12,'sine')}
      if(pos===0||pos===5)kick(t);
      if(pos===2||pos===6)nz1(t,0.16,0.18,1800,'bandpass');
      nz1(t,0.04,pos%2===0?0.05:0.025,7000,'highpass');
      if(Math.random()<0.28){var sc=[0,3,5,7,10];var n=ch[ch.length-1]+12+sc[Math.floor(Math.random()*5)]-(Math.random()<0.4?12:0);tone(mtof(n),t,spb*1.5,0.05,'triangle')}
      nextT+=eighth;step++}}
  function start(){init();if(ctx.state==='suspended')ctx.resume();if(on)return;on=true;nextT=ctx.currentTime+0.1;step=0;timer=setInterval(sched,40)}
  function stop(){on=false;clearInterval(timer);if(ctx&&ctx.state==='running')ctx.suspend()}
  return {toggle:function(){on?stop():start();return on},isOn:function(){return on},setVol:function(v){vol=v;if(master)master.gain.value=v*0.5},setMood:function(m){mood=m;step=0},crackle:function(b){crackle=b;if(gC)gC.gain.value=b?0.5:0},moods:MOODS};
})();
function lofiUI(){
  var el=$('#lofi');
  el.innerHTML='<button id="lp" class="lpbtn" aria-label="Bật nhạc lofi">▶</button><div class="lbody"><b>Lofi để học</b><select id="lm" aria-label="Chọn nhạc">'+Lofi.moods.map(function(m,i){return '<option value="'+i+'">'+m.n+'</option>'}).join('')+'</select></div><input id="lv" type="range" min="0" max="1" step="0.05" value="0.55" aria-label="Âm lượng"><label class="lc"><input type="checkbox" id="lc" checked>Tiếng đĩa than</label>';
  $('#lp').onclick=function(){var on=Lofi.toggle();this.textContent=on?'❚❚':'▶';el.classList.toggle('playing',on)};
  $('#lm').onchange=function(){Lofi.setMood(+this.value)};$('#lv').oninput=function(){Lofi.setVol(+this.value)};$('#lc').onchange=function(){Lofi.crackle(this.checked)};
}
/* theme */
function themeUI(){var b=$('#theme');var cur=LS.get('vl12.theme',null);function apply(t){if(t)document.documentElement.setAttribute('data-theme',t);else document.documentElement.removeAttribute('data-theme')}apply(cur);
  b.onclick=function(){var dark=document.documentElement.getAttribute('data-theme')==='dark'||(!document.documentElement.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);var n=dark?'light':'dark';apply(n);LS.set('vl12.theme',n)}}
window.addEventListener('hashchange',route);
lofiUI();themeUI();route();
})();
