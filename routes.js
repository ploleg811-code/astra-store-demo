const tabs=Object.keys(menus), routes={}, links=[]
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
const type=x=>['Zapatillas','Ojotas','Botines'].includes(x.cat)?'Calzado':['Top','Buzo','Pantalón','Short','Remera','Camiseta','Calza','Campera'].includes(x.cat)?'Ropa':'Accesorios'
const field=x=>norm([x.name,x.desc,x.tags,x.sport,x.cat].join(' '))
const find=(x,s)=>field(x).includes(norm(s))
const ordered=(key,items)=>[...new Set([...orders[key].map(i=>products[i]).filter(x=>items.includes(x)),...items])]
function select(tab,group,label){
 let a=[...products].sort((a,b)=>Number(b.observed)-Number(a.observed))
 const keep=f=>a=a.filter(f)
 const match=s=>keep(x=>find(x,s))
 const kind=s=>keep(x=>type(x)==s)
 const gender=[tab,group,label].find(s=>tabs.slice(1,4).includes(s))||({'Novedades para Él':'Hombre','Novedades para Ella':'Mujer','Novedades para Niños':'Niño/a'})[label]
 if(gender)keep(x=>x.g==gender||x.g=='Unisex'&&type(x)=='Accesorios')
 if(tab=='Accesorios')kind(tab)
 if(tab=='SALE'||/sale/i.test(label))keep(x=>x.sale)
 if(tab=='Deportes'&&!group)keep(x=>!['Moda','Nike Sportswear'].includes(x.sport))
 if(tab=='Deportes'&&group&&group!='Más Deportes')match({'Gym y Entrenamiento':'Entrenamiento','All Conditions Gear':'ACG','Tenis y Pádel':'Tenis'}[group]||group)
 if(group=='Calzado')kind('Calzado')
 if(group=='Ropa'&&!['Medias','Gorras'].includes(label))kind('Ropa')
 if(/Calzado|calzado/.test(label))kind('Calzado')
 if(label.includes('Ropa'))kind('Ropa')
 if(label.includes('Accesorios'))kind('Accesorios')
 if(label.includes('150.000'))keep(x=>x.price<=150000)
 if(label.includes('Nuevo')||label.includes('Novedades')||label=='Lanzamientos')keep(x=>x.new)
 if(label=='Comprar por Edad')keep(x=>x.g=='Niño/a')
 if(label.includes('Fútbol'))match('Fútbol')
 if(label=='Íconos')keep(x=>/air |dunk|pegasus|tech|jordan|retro/.test(field(x)))
 if(label=='Comprar por Deporte')keep(x=>x.sport!='Moda')
 if(label=='Más Deportes')keep(x=>['Básquet','Natación','Rugby','Hockey','Skate'].includes(x.sport))
 if(label.includes('años'))match(label.slice(3,-5))
 const patterns={'Tops Deportivos':'top','Camisetas':'camiseta','Remeras':'remera','Shorts':'short','Pantalones y Calzas':'pantalon|calza','Buzos':'buzo','Camperas':'campera','Medias':'medias','Gorras':'gorra','Calzas':'calza','Pantalones':'pantalon','Shorts y Polleras':'short|pollera','Remeras y Camisetas':'remera|camiseta','Buzos y Camperas':'buzo|campera','Running y Gym':'running|entrenamiento','Gorras y Vinchas':'gorra|vincha|visera|piluso','Bolsos y Mochilas':'bolso|mochila|valija','Riñoneras':'rinonera','Pelotas':'pelota','Canilleras y Guantes':'canillera|guantes','Botellas':'botella','Soporte y Protección':'soporte','Yoga y Pilates':'yoga|pilates','Gym y Entrenamiento':'entrenamiento','Entrenamiento de Fuerza':'fuerza','Tenis y Pádel':'tenis','Tenis y Padel':'tenis','Nike SB (Skate)':'skate|nike sb','Nike x LEGO ®':'lego','All Conditions Gear':'acg'}
 if(patterns[label])keep(x=>new RegExp(patterns[label]).test(field(x)))
 else if('Jordan|Air Max|Air Force 1|Air Jordan 1|Dunk|Pegasus|Retro Running|Tech Fleece|Nike Pro|Nike Sportswear|Racing|Ojotas|Moda|Botines|Running|Básquet|Trail|Golf|Natación|Rugby|Hockey|Hibrido|Vomero|ACG|Retro|Metcon|Zoom Skylon 11'.split('|').includes(label))match(label)
 if(/vendidos/i.test(label))a=a.filter(x=>x.id%2).reverse()
 if(tab=='SALE')a=ordered('sale',a)
 if(tab=='Accesorios')a=ordered('accessories',a)
 return a
}
function register(id,tab,group,label,url=''){
 const path='c/'+id
 const r=routes[path]={path,tab,group,label,url,items:select(tab,group,label)}
 links.push(r)
 return r
}
tabs.forEach((tab,i)=>{
 register(slug(tab),tab,'',tab,['/nike','/hombre','/mujer','/ninos','/accesorios','/nike/basquet/entrenamiento/futbol/running','/oportunidades'][i])
 menus[tab].forEach((g,j)=>g.forEach((v,k)=>{
  v[2]=register([slug(tab),j,slug(v[0])].join('/'),tab,g[0][0],v[0],v[1]).path
 }))
})
const trends=['Air Jordan 1','Dunk','Air Force 1','Air Max','Retro','Golf','Nike Pro','Ojotas','ACG','Botines','Racing','Vomero','Metcon','Camisetas']
for(const t of [...trends,'Fútbol','Running','Jordan','Zoom Skylon 11','Lo Nuevo','Calzado','Ropa','Nike Sportswear'])register(slug(t),'','',t)
for(let n of [50,75,100,150,200]){
 let r=register('menos-de-'+n+'000','','','Menos de $'+n+'.000')
 r.items=products.filter(x=>x.price<n*1000)
}
function search(q){
 return products.filter(x=>norm(q).trim().split(/\s+/).every(s=>field(x).includes(s)))
}

