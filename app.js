const publishedImages=new Set([])
const $=s=>document.querySelector(s),main=$('main'),pad=n=>String(n).padStart(2,'0')
function save(k,v){try{localStorage.setItem('rr-'+k,v)}catch{}}
function read(k){try{return localStorage.getItem('rr-'+k)}catch{}}
if(read('theme')==='light')document.body.classList.add('light')
$('#theme').onclick=()=>save('theme',document.body.classList.toggle('light')?'light':'dark')
const icon=p=>'<svg width="24" height="24" viewBox="0 0 24 24"><path d="'+p+'"/></svg>'
const down=icon('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5'),pic=icon('M2 4h20v16H2ZM2 17l6-6 5 5 3-3 6 6M16 8h.2v.2H16Z')
const groups=[['เริ่มต้นใช้งาน',0,5,'M4 4h7l1 2 1-2h7v15h-7l-1 2-1-2H4ZM12 6v15'],['ปรับแสงและสี',5,10,'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M8 4v4h4V4ZM14 10v4h4v-4ZM6 16v4h4v-4Z'],['เครื่องมือและส่งออก',10,14,'M4 14v6h16v-6M12 16V3m-5 5 5-5 5 5']]
function links(side=false){return groups.map(([label,a,b,path])=>`<section><h3>${icon(path)}${label}</h3>${chapters.slice(a,b).map(([slug,title],i)=>`<a class="row ${location.hash==='#'+slug?'active':''}" href="#${slug}"><small>${pad(i+a+1)}</small>${title}${side?'':'<i><span class="out">→</span></i>'}</a>`).join('')}</section>`).join('')}
const assets=[...shots,...photos].map((name,i)=>{
 const p=i>=shots.length,id=p?'P'+pad(i-shots.length+1):'S'+pad(i+1),c=chapters.find(a=>a.includes(id)),num=i+1
 const size=p?(id==='P05'?'1000 × 750':'1920 × 1080'):[1,4,5,7,8,17,18].includes(num)?'1920 × 1080':[2,3,6,9,10,19].includes(num)?'1000 × 750':'600 × 800'
 return {id,name,size,file:id+(p?'.jpg':'.png'),slug:c?.[0]||'home',title:c?.[1]||'หน้าแรก'}
})
function figure(id){
 const {name,size,file}=assets.find(a=>a.id===id)
 return `<figure id="${id}" style="--ratio:${size.replace('×','/')};max-width:${size.startsWith('600')?420:800}px"><div class="slot">${pic}<b>${file}</b><span>${size} px</span><img hidden alt="${name}" data-file="${file}"></div><figcaption>${id} · ${name}</figcaption></figure>`
}
function landscape(){
 let ridge='',seed=34;const rand=()=> (seed=seed*16807%2147483647)/2147483647
 for(let i=0;i<6;i++){
 let d='M0 500',y=0
 for(let x=0;x<=800;x+=3){
 y=y*.81+rand()*10-5
 const h=242+i*39+Math.sin(x/91+i*4)*29+Math.sin(x/37+i*5)*10-Math.max(0,1-Math.abs(x-(i%2?120:550))/190)*(85-i*11)+y
 d+='L'+x+' '+h.toFixed(1)}
 ridge+='<path d="'+d+'L800 500Z" fill="'+['#df8963','#bf624d','#924444','#623442','#382536','#191927'][i]+'"/>'}
 return `<svg class="land" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#814358"/><stop offset=".36" stop-color="#ff975e"/><stop offset=".6" stop-color="#ffda92"/></linearGradient><filter id="grain"><feTurbulence baseFrequency=".6" numOctaves="3" stitchTiles="stitch"/></filter></defs><rect width="800" height="500" fill="url(#sky)"/><circle cx="492" cy="143" r="65" fill="#ffedb5"/>${ridge}<rect width="800" height="500" filter="url(#grain)" opacity=".2"/></svg>`
}
function home(){
 main.innerHTML=`<div class="hero"><div><div class="tag">คู่มือชุมชน &nbsp; / &nbsp; WINDOWS x64 · 1.7.3 TH.2</div><h1>RapidRAW<br><em>ภาษาไทย</em></h1><p>เรียนรู้การแต่งภาพ RAW ทีละขั้น ตั้งแต่เปิดภาพแรก<br class="wide"> ปรับแสงและสี จนถึงส่งออกภาพพร้อมแชร์</p><div class="actions"><a class="primary" href="#start">เริ่มใช้งาน <span>→</span></a><a class="secondary" href="#install">${down} ดาวน์โหลด</a></div></div>
 <div><div class="frame" id="P01"><div class="scene">${landscape()}</div><div class="scene before"></div><div class="line"><b>‹　›</b></div><input type="range" min="0" max="100" value="46" aria-label="เลื่อนเปรียบเทียบก่อนและหลังแต่ง"><label>ก่อนแต่ง</label><label>หลังแต่ง</label></div><div class="caption">ภาพจำลอง · เลื่อนเพื่อเปรียบเทียบก่อนและหลังแต่ง</div></div></div>
 <div class="heading" id="guide"><h2>คู่มือการใช้งาน</h2><span>14 บท</span></div><div class="grid">${links()}</div>
 <div class="more"><h3>อ่านต่อที่คู่มือต้นฉบับ <small>EN</small></h3><div class="links">${[['กล้องที่รองรับ','https://getrapidraw.com/cameras'],['ชนิดไฟล์','file-formats'],['สีและ HDR','getting-started/color-management'],['คีย์ลัด','productivity/keyboard-shortcuts'],['แต่งหลายภาพ','productivity/batch-processing'],['วิดีโอ','video/getting-started'],['แก้ปัญหา Windows','troubleshooting/windows'],['ทุกหัวข้อ','']].map(([t,h])=>'<a href="'+(h.startsWith('https')?h:docs+h)+'">'+t+' <span class="out">→</span></a>').join('')}</div></div>`
 const f=$('.frame');$('.before').innerHTML=$('.scene').innerHTML
 f.querySelector('input').oninput=e=>f.style.setProperty('--cut',e.target.value+'%')
 if(!['P01','P02'].every(id=>publishedImages.has(id)))return
 const imgs=['P01','P02'].map(id=>{let img=new Image();img.alt=id==='P01'?'ก่อนแต่ง':'หลังแต่ง';img.src='images/'+id+'.jpg';return img})
 Promise.all(imgs.map(i=>i.decode())).then(()=>{if(f.isConnected){$('.before').replaceChildren(imgs[0]);$('.scene').replaceChildren(imgs[1]);$('.before').style.filter='none';$('.caption').textContent='เลื่อนแถบกลางเพื่อเปรียบเทียบภาพ'}}).catch(()=>{})
}
function article(i){
 const [slug,title,en,url,desc,...body]=chapters[i]
 const jump=(j,p)=>chapters[j]?`<a href="#${chapters[j][0]}">${p} ${chapters[j][1]}</a>`:'<a href="#guide">สารบัญ</a>'
 main.innerHTML=`<div class="layout"><aside><a href="#guide">← คู่มือทั้งหมด</a>${links(true)}</aside><article><a href="#guide">คู่มือ</a>　/　บทที่ ${pad(i+1)}<h1>${title}</h1><div class="tag">${en}</div><p class="intro">${desc}</p>${body.map(s=>{
 if(s.startsWith('!'))return '<div class="tip">'+s.slice(1)+'</div>'
 if(!s.includes('|'))return publishedImages.has(s)?figure(s):''
 const [h,p]=s.split('|');return '<h2>'+h+'</h2><p>'+p+'</p>'}).join('')}
 <a href="${docs+url}">อ่านคู่มือต้นฉบับ (EN) <span class="out">→</span></a><div class="pager">${jump(i-1,'←')}${jump(i+1,'ถัดไป ·')}</div></article></div>`
 main.querySelectorAll('[data-file]').forEach(img=>{img.onload=()=>{img.hidden=false;img.tabIndex=0;img.onclick=()=>{$('#zoom img').src=img.src;$('#zoom img').alt=img.alt;$('#zoom').showModal()};img.onkeydown=e=>{if(e.key==='Enter')img.click()}};img.src='images/'+img.dataset.file})
}
function checklist(){
 main.innerHTML=`<article class="check"><div class="tag">RapidRAW / 1.7.3</div><h1>รายการภาพประกอบ</h1><p>บันทึกภาพหน้าจอเป็น PNG ที่ขนาดจริง ใช้เมนูภาษาไทยและซ่อนข้อมูลส่วนตัว ภาพถ่ายใช้ JPEG สี sRGB ที่มีสิทธิ์เผยแพร่ ลบพิกัด GPS ออก ขนาดด้านล่างเป็นขนาดแนะนำ</p><p>ใช้ภาพเดียวกันสำหรับ P01 และ P02 ให้ขนาดและกรอบตรงกันทุกพิกเซล วางไฟล์ตามชื่อในโฟลเดอร์ images ข้าง index.html แล้วรีเฟรชหน้าเว็บ</p><b id="count"></b> · ติ๊กเก็บไว้ในเบราว์เซอร์นี้ <button onclick="print()">พิมพ์รายการ</button>${assets.map(({id,file,title,slug,name,size},i)=>`${i===0?'<h2>ภาพหน้าจอ · 21 ภาพ</h2>':i===21?'<h2>ภาพถ่าย · 6 ภาพ</h2>':''}<div class="item"><input aria-label="${file}" type="checkbox" ${read(id)==='1'?'checked':''} value="${id}"><div><b>${file}</b> · ${size} px<br>${name}</div><a href="#${slug}/${id}">${title} <span class="out">→</span></a></div>`).join('')}</article>`
 const update=()=>$('#count').textContent='เตรียมแล้ว '+main.querySelectorAll(':checked').length+' / 27 ภาพ'
 main.querySelectorAll('input').forEach(c=>c.onchange=()=>{save(c.value,+c.checked);update()});update()
}
function render(){
 const [page,id]=location.hash.slice(1).split('/'),i=chapters.findIndex(c=>c[0]===page)
 document.title=(chapters[i]?.[1]||(page==='assets'?'รายการภาพ':'คู่มือภาษาไทย'))+' • RapidRAW'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(i>0?'guide':page||'home')))
 if(i>=0)article(i);else home()
 window.scrollTo(0,0)
 if(page==='guide')$('#guide').scrollIntoView()
 if(id)document.getElementById(id==='P02'?'P01':id)?.scrollIntoView({block:'center'})
}
const input=$('#finder input')
input.oninput=()=>{$('#results').innerHTML=chapters.filter(c=>c.join(' ').toLowerCase().includes(input.value.trim().toLowerCase())).map(c=>'<a class="row" href="#'+c[0]+'">'+c[1]+' · '+c[2]+'</a>').join('')||'ไม่พบหัวข้อ ลองค้นคำสั้นลง'}
$('#search').onclick=()=>{input.value='';input.oninput();$('#finder').showModal();input.focus()}
$('#results').onclick=()=>$('#finder').close()
onkeydown=e=>{if(e.key==='/'&&!$('dialog[open]')){e.preventDefault();$('#search').click()}}
onhashchange=render;render()
