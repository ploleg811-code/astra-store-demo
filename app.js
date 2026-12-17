const $=q=>document.querySelector(q),main=$('main'),dialog=$('dialog')
const join=(a,f)=>a.map(f).join(''),mobile=()=>innerWidth<1040
const money=n=>'$ '+n.toLocaleString('es-AR')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pic=(n,alt='')=>`<img  alt="" aria-label="${esc(alt)}">`
const link=(path,label,cls='')=>`<a class="${cls}" href="#${path}">${label}</a>`
const cat=(label,text=label,cls='')=>link('c/'+slug(label),text,cls)
const icons={Buscar:'M17 17L22 22 M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10',Carrito:'M3 8H21V18Q21 21 18 21H6Q3 21 3 18ZM9 9V5A3 3 0 0 1 15 5V9',Menú:'M2 5H22M2 12H22M2 19H22',Cuenta:'M3 22Q3 14 12 14T21 22M17 7A5 5 0 1 1 7 7A5 5 0 1 1 17 7'}
const icon=t=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${icons[t]}"/></svg>`
const logo=link('inicio','<i aria-label="Inicio"></i>','logo')
const closeButton='<button class="close" aria-label="Cerrar" onclick="dialog.close()">×</button>'
let bag=JSON.parse(localStorage.nikeAR17||'[]'),promoIndex=mobile()?1:0
function count(){
 localStorage.nikeAR17=JSON.stringify(bag)
 $('.count').textContent=bag.reduce((a,x)=>a+x.qty,0)||''
}
function header(){
 $('header').innerHTML=`<div class="notice"><span>Regalá Nike <b>en hasta 12 cuotas sin interés a partir de $199.999</b><em>en 12 CSI desde $199.999</em> 🎁</span><button aria-label="Cerrar anuncio" onclick="this.parentNode.remove()">×</button></div>
 <div class="utility">${cat('Jordan','✦')}<div>${link('info/locales','Buscar tienda')}　|　${link('info/run','RUN BUE')}　|　<details><summary>Ayuda</summary><div>${link('info/ayuda','Ayuda')}${link('info/arrepentimiento','Botón de Arrepentimiento')}</div></details>　|　<button onclick="account()">Registrate / Login</button></div></div>
 <div class="bar">${logo}<nav>${join(tabs,(t,i)=>cat(t,t,'tab t'+i))}</nav>
 <div class="tools"><button aria-label="Buscar" onclick="finder()">${icon('Buscar')}<span>Buscar</span></button><button aria-label="Carrito" onclick="cart()">${icon('Carrito')}<small class="count"></small></button><button onclick="account()" class="mob" aria-label="Cuenta">${icon('Cuenta')}</button><button class="mob" aria-label="Menú" onclick="drawer()">${icon('Menú')}</button></div></div><div id="mega"></div>`
 $('nav').querySelectorAll('a').forEach((el,i)=>{
  el.onmouseenter=el.onfocus=()=>mega(i)
  el.onkeydown=e=>{if((e.key=='Tab'&&!e.shiftKey)||e.key=='ArrowDown'){e.preventDefault();$('#mega a')?.focus()}}
 })
 $('.utility details').onmouseenter=e=>{hide();e.currentTarget.open=true}
 $('.utility details').onmouseleave=e=>e.currentTarget.open=false
 $('header').onmouseleave=hide
 $('.tools').onmouseenter=hide
 $('header').onfocusout=e=>{if(!$('header').contains(e.relatedTarget))hide()}
 count();promo(0)
}
function promo(dir){
 promoIndex=(promoIndex+dir+3)%3
 $('#promo').innerHTML='<button aria-label="Anterior" onclick="promo(-1)">‹</button><div>'+[
 'Envío gratis para miembros a partir de $129.999<br>'+cat('Destacados','<u>Comprar</u>'),
 '¡Hasta 12 cuotas sin interés con todos los bancos!<br>'+link('info/promociones','<u>Ver más promociones bancarias</u>'),
 'Pedí antes de las 11 am ¡Te llega hoy!<br>'+link('info/envios','<u>Exclusivo CABA y GBA</u>')][promoIndex]+'</div><button aria-label="Siguiente" onclick="promo(1)">›</button>'
}
function hide(){
 $('#mega').replaceChildren()
 $('.active')?.classList.remove('active')
}
function mega(i){
 hide()
 $('.t'+i).classList.add('active')
 let groups=menus[tabs[i]]
 $('#mega').innerHTML='<div class="columns n'+i+'">'+join(groups,(g,j)=>'<section>'+join(g,([v,u,path],k)=>link(path,v,(k?'':'head ')+(/sale/i.test(v)?'sale':v=='Racing'?'blue':'')))+'</section>')+'</div>'
}
document.onkeydown=e=>{if(e.key=='Escape'){let a=$('nav .active');a?.focus();hide();$('.utility details').open=false}}
function openBox(cls,html){
 hide();dialog.className=cls;dialog.innerHTML=html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
dialog.onclick=e=>{let r=dialog.getBoundingClientRect();if(e.target.closest('a')||e.clientX<r.left||e.clientY>r.bottom||e.clientY<r.top)dialog.close()}
function drawer(i=-1,j=-1){
 let t=tabs[i],g=menus[t]
 let items=i<0?join(tabs,(v,k)=>`<button class="row" onclick="drawer(${k})">${v}<span>›</span></button>`)+
 '<div class="member">'+cat('Jordan','✦　Jordan')+'<p>Hacete miembro de Nike para obtener los mejores productos, inspiración e historias del deporte. '+link('info/miembro','<u>Más información</u>')+'</p><button onclick="account(true)" class="pill">Unite</button> <button onclick="account()" class="pill white">Iniciá sesión</button>'+link('info/ayuda','ⓘ　Ayuda')+link('info/locales','◎　Buscar tiendas')+link('info/run','RUN BUE')+'</div>':
 `<button onclick="drawer(${j<0?-1:i})">‹　${j<0?'Todo':t}</button><h2>${j<0?cat(t):link(g[j][0][2],g[j][0][0])}</h2>`+(j<0?join(g,(a,k)=>`<button class="row" onclick="drawer(${i},${k})">${a[0][0]}<span>›</span></button>`):join(g[j],v=>link(v[2],v[0],'row')))
 openBox('drawer '+(i<0?'root':''),closeButton+items)
}
function finder(){
 openBox('finder',logo+'<button class="cancel" onclick="dialog.close()"><span>Cerrar</span><em>Cancelar</em></button><form><input aria-label="Buscar productos" placeholder="Buscar" maxlength="70" required></form><div id="hits"></div>')
 const input=$('.finder input')
 input.oninput=()=>suggest(input.value)
 $('form').onsubmit=e=>{e.preventDefault();location.hash='buscar/'+encodeURIComponent(input.value.trim());dialog.close()}
 input.focus();suggest('')
}
function suggest(q){
 dialog.classList.toggle('popular',!q)
 if(!q){
  $('#hits').innerHTML='<small>Términos de búsqueda populares</small><div>'+join(['mercurial superfly','mercurial vapor','air 1 force','jordan 1','jordan 4','gorra','barcelona','nike air max'],v=>link('buscar/'+encodeURIComponent(v),v))+'</div>'
  return
 }
 const a=search(q)
 $('#hits').innerHTML='<section><small>Sugerencias</small>'+join(['air max','air jordan','nike air max 90','nike air max moto 2k'],v=>link('buscar/'+encodeURIComponent(v),v))+'</section><div><div class="grid">'+join(a.slice(0,5),card)+'</div>'+(a.length?link('buscar/'+encodeURIComponent(q),'Ver los '+a.length+' productos','pill'):'No encontramos resultados')+'</div>'
}
function card(x){
 return link('p/'+x.id,pic(x.photo,x.name)+'<div>'+(x.new?'<strong>Lo nuevo</strong>':x.sale?'<strong>SALE</strong>':'')+'<h4>'+x.name+'</h4><span>'+x.desc+'</span><p>'+(x.original?'<del>'+x.original+'</del> ':'')+money(x.price)+'</p>'+(!x.observed?'<small> · Demo</small>':'')+(x.discount?'<strong>'+x.discount+' de descuento</strong>':'')+'</div>','card')
}
function rail(body,cls=''){
 return `<div class="wrap"><button aria-label="Anterior" onclick="this.nextElementSibling.scrollBy(-this.nextElementSibling.firstElementChild.offsetWidth-12,0)">‹</button><div class="rail ${cls}" tabindex="0">${body}</div><button aria-label="Siguiente" onclick="this.previousElementSibling.scrollBy(this.previousElementSibling.firstElementChild.offsetWidth+12,0)">›</button></div>`
}
const stories=['El acuerdo que comenzó todo','Bill Bowerman y el gran innovador de Nike','El logotipo Nike Swoosh, de comienzos humildes a ícono global','Steve Prefontaine y los primeros pasos de Nike','La historia definitiva del campus internacional de Nike']
function home(){
 return `<a class="hero" href="#c/destacados">${pic(19)}</a>
 <div class="intro"><h1>CELEBRÁ EN CASA CON LO MEJOR DE NIKE</h1>${cat('Destacados','Comprar regalos','pill')}</div>
 <h3>Comprá por precio</h3>`+rail(join([50,75,100,150,200],n=>link('c/menos-de-'+n+'000','<img alt="" aria-label="Menos de $'+n+'.000">','price')),'prices')+
 '<h3>'+cat('Lo Nuevo','Lo nuevo')+'</h3>'+rail(join(orders.footer17,i=>card(products[i])),'news')+
 '<div class="tiles">'+join([['Nike Fútbol','Nuevos ingresos',11,'Fútbol'],['Nike Running','Sumá kilómetros',22,'Running'],['Jordan','Grandeza y estilo',28,'Jordan'],['Zoom Skylon 11','Nacidas en el atletismo, adaptadas a la calle',9,'Zoom Skylon 11']],([title,desc,n,c])=>cat(c,pic(n)+'<div>'+title+'<p>'+desc+'</p><span class="pill white">Comprar</span></div>'))+'</div>'+
 '<div class="trends"><h2>TENDENCIAS</h2>Diseños clásicos y lo último en tecnología para armar tu estilo.<div>'+join(trends,(t,i)=>cat(t,pic([5,4,3,2,1,13,20,10,15,11,16,0,23,17][i])+t))+'</div></div>'+
 '<div class="people">'+join(['Hombre','Mujer','Niño/a'],(t,i)=>cat(t,pic([16,20,21][i])+'<span class="pill white">'+(i==2?'Niños':t)+'</span>'))+'</div>'+
 rail(join(stories,(t,i)=>link('info/historia'+i,pic([18,10,3,8,19][i])+t)),'stories')+
 link('info/miembro',pic(8)+'<span>Hacete Miembro</span><b>ENVÍO GRATIS Y ACCESO ANTICIPADO A LANZAMIENTOS</b>','membership')
}
const information={locales:'Buscar tiendas',run:'RUN BUE',ayuda:'Ayuda',arrepentimiento:'Botón de Arrepentimiento',miembro:'Hacete miembro',promociones:'Promociones',envios:'Envíos',privacidad:'Política de privacidad y cookies',terminos:'Términos y Condiciones',acerca:'Acerca de Nike',novedades:'Novedades Nike',quejas:'Libro de quejas online',tops:'¿Cómo elegir tu top?',tips:'Tips saludables',noticias:'Noticias',proposito:'Propósito',defensa:'Defensa de las y los consumidores'}
function footer(){
 $('footer').innerHTML=`<div class="newsletter">✉<p>Registrate acá para recibir las últimas novedades de Nike</p><small>Suscribite a nuestro newsletter</small><button disabled>Ingresá tu email　　 ›</button></div>
 <div class="foot">${join([['locales','miembro'],['ayuda','quejas','arrepentimiento'],['acerca','proposito','noticias'],['novedades','tops','tips','promociones']],(a,i)=>'<section>'+join(a,(v,j)=>link('info/'+v,information[v],!i||!j?'upper':'')+((i==3&&!j)?link('info/calzado','Encontrá tu calzado'):''))+'</section>')}<span>Argentina</span><div>ⓧ　ⓕ　◉　◎</div></div>
 <div class="legal">Argentina　　 © 2026 Nike　${link('info/defensa',information.defensa)}　${link('info/terminos',information.terminos)}　${link('info/privacidad',information.privacidad)}</div>`
}
function accordion(){
 document.querySelectorAll('.foot section:not(:first-child)').forEach(col=>{
  const first=col.querySelector('a')
  const btn=document.createElement('button')
  btn.className='collapse'
  btn.textContent=first.textContent
  btn.setAttribute('aria-expanded','false')
  btn.onclick=()=>btn.setAttribute('aria-expanded',String(col.classList.toggle('expanded')))
  col.prepend(btn)
 })
}
function cookies(){
 $('#cookies').innerHTML='<div>Utilizamos cookies para recopilar y analizar información sobre el uso del sitio web, optimizar la funcionalidad de redes sociales, y ofrecerte anuncios personalizados y adaptados a tus intereses. Para obtener más información sobre estas cookies y el tratamiento de tus datos personales, consultá la <br>'+link('info/privacidad','<u>Política de Privacidad y Políticas de Cookies de Nike</u>')+' o haz clic en el botón “Configurar cookies”. ¿Aceptas estas cookies y el tratamiento de los datos personales que implican?</div><div><button onclick="dismiss()">Sí, acepto</button><button onclick="privacy()">☷　Configurar cookies</button></div>'
}
function dismiss(){sessionStorage.notice='1';$('#cookies').replaceChildren();dialog.close()}
function privacy(){openBox('privacy',closeButton+'<h2>Configurar cookies</h2><p>Esta práctica local no utiliza cookies de seguimiento. El carrito se conserva en este navegador.</p><button class="pill" onclick="dismiss()">Solo necesarias</button>')}

const sizes=x=>x.id==197?'7 7.5 8 8.5 9 9.5 10 10.5 11 11.5 12 12.5 13 14 15'.split(' '):type(x)=='Calzado'?(x.g=='Niño/a'?['22','24','26','28','30','32','34','36']:['35','36','37','38','39','40','41','42','43','44']):type(x)=='Ropa'?['XS','S','M','L','XL']:['Gorra','Medias','Gorro','Piluso'].includes(x.cat)?['S/M','L/XL']:['Único']
const colors=['Negro','Blanco','Verde','Azul','Rojo']
let current,chosen=[],sort='',limit=18,selected,variant=0,sizeValue='',activeFilter=''
const filterValues={
 'Género':['Hombre','Mujer','Unisex','Niño/a'],
 'Tipo De Producto':[...new Set(products.map(x=>x.cat))],
 'Talle':[...new Set(products.flatMap(sizes))],
 'Color':colors,
 'Colecciones':[...new Set(products.map(x=>x.sport))],
 'Ícono':trends,'Clubes Y Federaciones':['Racing'],'Tecnología':['Air','React','Dri-FIT','Zoom'],
 'SALE':['En oferta'],'Categorías':['Calzado','Ropa','Accesorios']
}
function options(group){
 return join(filterValues[group],v=>`<label><input type="checkbox" value="${v}" ${chosen.includes(v)?'checked':''} onchange="toggle(this.value)"> ${v}</label>`)
}
function toggle(v){
 chosen=chosen.includes(v)?chosen.filter(t=>t!=v):[...chosen,v]
 limit=18
 if(!dialog.open||v=='retiro')results()
}
function filterSheet(group){
 const old=[...chosen]
 activeFilter=group
 openBox('sheet',closeButton+'<h4>Filtrar por '+(group||'categoría')+'</h4><div>'+(group?options(group):filters())+'</div><button class="pill" onclick="dialog.close();results()">Aplicar</button>')
 dialog.oncancel=()=>{chosen=old}
 dialog.querySelector('.close').onclick=()=>{chosen=old;dialog.close()}
 dialog.onclose=()=>{dialog.oncancel=null;dialog.onclose=null}
}
function filters(){
 return join(Object.keys(filterValues),k=>`<details><summary>${k}</summary>${options(k)}</details>`)
}
function results(){
 let a=[...current.items]
 const order={'c/destacados':'listing17','c/accesorios':'access17','c/sale':'sale17','c/lo-nuevo':'new17'}[current.path]
 if(orders[order])a=ordered(order,a)
 if(current.url?.endsWith('/hombre/destacados'))a=ordered('hombres17',a)
 if(current.path=='c/destacados'&&chosen.includes('Hombre'))a=ordered('filtered',a)
 for(let [k,values] of Object.entries(filterValues)){
  let f=chosen.filter(v=>values.includes(v))
  if(f.length)a=a.filter(x=>f.some(v=>k=='Género'?(x.g==v||v=='Hombre'&&orders.filtered.includes(x.id)):k=='Categorías'?type(x)==v:k=='Talle'?sizes(x).includes(v):k=='Color'?colors[x.id%5]==v:k=='Tipo De Producto'?x.cat==v:k=='SALE'?x.sale:find(x,v)))
 }
 if(chosen.includes('retiro'))a=a.filter(x=>x.id%2==0)
 if(sort=='asc'||sort=='desc')a.sort((x,y)=>(x.price-y.price)*(sort=='asc'?1:-1))
 if(sort=='ventas')a.sort((x,y)=>y.id%13-x.id%13)
 $('#total').textContent='('+a.length+')'
 $('#cards').innerHTML='<div class="grid">'+join(a.slice(0,limit),card)+'</div>'+(a.length>limit?'<button class="pill more" onclick="limit+=18;results()">Mostrar más</button>':a.length?'':'<div class="none">No encontramos productos.<br><button class="pill" onclick="listing(current)">Limpiar filtros</button> '+cat('Destacados','Ver todo')+'</div>')
 $('#selected').innerHTML=join(chosen,v=>`<button onclick="toggle('${v}');document.querySelectorAll('.filters input').forEach(el=>el.checked=chosen.includes(el.value))">${v} ×</button>`)
}
function listing(r){
 current=r;chosen=[];sort='';limit=18
 const label=r.path=='c/destacados'?'Regalos para navidad Nike':r.path=='c/sale'?'Ofertas Nike':r.label
 const title=[r.tab,r.group,label].filter((t,i,a)=>t&&a.indexOf(t)==i)
 const sorting='<select aria-label="Ordenar por" onchange="sort=this.value;results()"><option value="">Fecha de release</option><option value="ventas">Más vendidos</option><option value="asc">Menor precio</option><option value="desc">Mayor precio</option></select>'
 const pickup='<label class="pickup">Retira hoy<input type="checkbox" onchange="toggle(\'retiro\')"></label>'
 main.innerHTML=`<div class="toolbar row"><h1>${title.length>1&&r.group?'<small>'+title.slice(0,-1).join(' / ')+'</small>':''}${label} <span id="total"></span></h1><button onclick="document.querySelector('.listing').classList.toggle('wide');this.textContent=this.textContent.includes('Ocultar')?'Mostrar Filtros ☷':'Ocultar Filtros ☷'">Ocultar Filtros　☷</button><div>Ordenar Por ${sorting}</div></div>
 <div class="mobileFilters">${pickup}<div><button aria-label="Filtrar" onclick="filterSheet('')">☷</button><button onclick="filterSheet('Categorías')">Categorías ﹀</button><button onclick="filterSheet('Género')">Género ﹀</button>${sorting}</div></div><div id="selected"></div>
 <div class="listing"><div class="filters">${pickup+filters()}</div><section id="cards"></section></div>`
 results()
}
function categoryModules(g,group){
 const list=menus[g].flat().map(v=>routes[v[2]])
 const series=(title,labels)=>'<h3>'+title+'</h3>'+rail(join(labels,(label,i)=>{
 const r=list.find(a=>a.label==label)
 return link(r.path,pic(r.items[i%r.items.length].photo)+label)
 }),'topics')
 if(g=='Niño/a')return series('Comprar por Edad',group[4].slice(1).map(v=>v[0]))+series('Comprá por deporte',['Fútbol','Natación','Running y Gym','Nike x LEGO ®'])+'<h3>Comprar por categoría</h3>'
 return (g=='Mujer'?series('Comprá tu look',['Tops Deportivos','Calzas','Pantalones','Buzos']):'')+'<h3>Colores en tendencia</h3>'+rail(join([0,1,2,3,4],i=>card(products.find(x=>x.id%5==i&&x.g==g))),'news')+series(g=='Mujer'?'Elegí como te moves':'Comprar por deporte',['Fútbol','Running','Gym y Entrenamiento','Golf','Natación','Trail'])+'<h3>'+(g=='Mujer'?'Armá tu outfit':'Comprar prendas básicas de Hombre')+'</h3>'
}
function landing(r){
 let g=r.label
 let group=menus[g]
 main.innerHTML='<div class="subnav">'+join(['Ver Todo '+g,'Calzado','Ropa','Accesorios'],(v,i)=>link(i==3?'c/accesorios':group[i][i?0:1][2],v))+'</div>'+
 '<div class="landing">'+pic(g=='Hombre'?8:g=='Mujer'?9:21)+'<div class="intro">'+(g!='Niño/a'?'<p>Aero-FIT</p><h1>DON’T LOSE YOUR COOL</h1><p>Aire acondicionado para atletas.</p>':'<h1>ENERGÍA QUE NO PARA</h1><p>Estilo y comodidad para acompañar cada uno de sus movimientos.</p>')+link(group[0][1][2],'Ver todo','pill')+'</div></div><h3>Lo nuevo</h3>'+rail(join(r.items.filter(x=>x.new).slice(0,10),card))+categoryModules(g,group)+'<div class="tiles">'+join(group.slice(1,3),(a,i)=>link(a[0][2],pic(i?17:2)+'<div>'+a[0][0]+'</div>'))+'</div>'
}
function galleryMove(dir){
 $('.gallery').scrollBy(dir*$('.gallery').clientWidth,0)
}
function product(x){
 selected=x
 let photos=[x.id,...products.filter(y=>y.name==x.name&&y.cat==x.cat&&y.id!=x.id).map(y=>y.id)]
 let variants=(x.id===0||x.id===197)?[x.id]:[...new Set(photos)].slice(0,4)
 let photo=variants[variant]??x.photo
 const gallery=Array(x.id===197?8:x.id===0?6:1).fill(photo)
 main.innerHTML=`<div class="product">
 <div class="info"><strong>${x.new?'Lo nuevo':x.sale?'SALE':''}</strong><h1>${x.name}${x.observed?"":" · Demo"}</h1><span>${x.desc}</span><p>${money(x.price)}</p><div>Hasta ${x.price>=199999?12:6}x ${money(Math.round(x.price/(x.price>=199999?12:6)))} sin interés</div><small>Precio sin impuestos nacionales ${money(Math.round(x.price/1.21))}</small></div>
 <section class="viewer"><div class="thumbs">${join(gallery,(n,i)=>`<button aria-label="Foto ${i+1}" onclick="$('.gallery').scrollLeft=${i}*$('.gallery').clientWidth"><img data-view="${i+1}"  alt=""></button>`)}</div>
 <div class="gallery">${join(gallery,(n,i)=>`<div><img data-view="${i+1}"  alt=""></div>`)}</div><div class="arrows"><button aria-label="Anterior foto" onclick="galleryMove(-1)">‹</button><button aria-label="Siguiente foto" onclick="galleryMove(1)">›</button></div></section>
 <div class="buy"><div class="variants">${join(variants,(n,i)=>`<button class="${variant==i?'chosen':''}" aria-label="Variante ${i+1}" onclick="location.hash='p/${n}'">${pic(n)}</button>`)}</div>
 Seleccioná tu talle ${type(x)=='Calzado'?'<button class="guide" onclick="guide()">⊞ Guía de talles</button>':''}<div class="sizes">${join(sizes(x),s=>`<button class="${sizeValue==s?'chosen':''}" onclick="sizeValue='${s}';$('.sizes .chosen')?.classList.remove('chosen');this.classList.add('chosen');$('#alert').textContent=''">${s}</button>`)}</div>
 <p id="alert" role="alert"></p><button class="pill add" onclick="add(${photo})">Agregar al carrito</button><div class="bank">▱　Hasta 12 cuotas sin interés con todos los bancos a partir de $199.999</div><h4>Seleccioná tu envío</h4><details><summary>Envío a domicilio</summary>Seleccioná tu talle para ver las opciones de envío y retiro.</details><details><summary>Retiro en tienda</summary>${link('info/locales','Ver tiendas')}</details><details><summary>Detalles del producto</summary>${x.desc} · ${x.name} ${x.id===0?'Visera curva, tejido de nylon y hebilla ajustable. Abeto de medianoche · HM5750-378':x.id===197?'Amortiguación Air Zoom · IH1117-400':''}</details><details><summary>Devoluciones y envíos</summary>${link('info/ayuda','Centro de ayuda')}</details><details><summary>Métodos de pago</summary>${link('info/promociones','Promociones bancarias')}</details><button class="like" onclick="favorite(this)">${saved().includes(x.id)?'♥ Guardado':'♡ Guardar'}</button> ${link('info/favoritos','Favoritos')}</div></div>`
}
function add(photo){
 if(!sizeValue){$('#alert').textContent='Seleccioná un talle';return}
 let item=bag.find(r=>r.id==selected.id&&r.size==sizeValue&&r.photo==photo)
 if(item)item.qty++
 else bag.push({id:selected.id,size:sizeValue,qty:1,photo})
 count();cart()
}
function change(i,n){
 if(!n||(bag[i].qty+=n)<=0)bag.splice(i,1)
 count();cart()
}
function cart(){
 const total=bag.reduce((a,r)=>a+products[r.id].price*r.qty,0)
 openBox('cart',closeButton+'<h4>MI COMPRA</h4>'+(bag.length?
 join(bag,({id,size,qty,photo},i)=>`<article>${pic(photo)}<div>${link('p/'+id,products[id].name)}<p>Talle ${size}</p><button aria-label="Restar" onclick="change(${i},-1)">−</button> ${qty} <button aria-label="Sumar" onclick="change(${i},1)">+</button><button onclick="change(${i},0)">Eliminar</button></div>${money(products[id].price*qty)}</article>`)+
 '<div class="summary">Total　'+money(total)+'<button onclick="checkout()" class="pill">Finalizar compra · Demo</button></div>':
 '<div class="empty">'+icon('Carrito')+'<h2>TU CARRITO ESTÁ VACÍO</h2><p>Te ayudamos a encontrar<br>lo que buscas</p>'+join([1,2],j=>join(['Hombre','Mujer'],t=>link(menus[t][j][0][2],(j==1?'Calzado ':'Ropa ')+t,'pill')))+'</div>'))
}
function render(){
 document.body.classList.remove('night');scrollTo(0,0)
 dialog.close();hide()
 let key=location.hash.slice(1),[kind,id]=key.split('/')
 variant=0;sizeValue=''
 if(Object.hasOwn(routes,key)){
  const r=routes[key]
  if(/buscador-de-calzado/.test(r.url))return infoPage('calzado')
  if(!r.group&&tabs.slice(1,4).includes(r.tab))landing(r)
  else listing(r)
 }else if(kind=='p'&&products[Number(id)])product(products[Number(id)])
 else if(kind=='buscar'){
  let q=''
  try{q=decodeURIComponent(id||'')}catch{}
  listing({label:'Resultados para “'+esc(q)+'”',items:search(q)})
 }else if(kind=='info'){
  return infoPage(id)
 }else main.innerHTML=home()
 scrollTo(0,0)
}

if(!sessionStorage.notice)cookies()
onhashchange=render


