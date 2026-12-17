const saved=()=>JSON.parse(localStorage.favsAR||'[]')
function favorite(btn){
 const ids=new Set(saved()),id=selected.id
 if(ids.has(id))ids.delete(id);else ids.add(id)
 localStorage.favsAR=JSON.stringify([...ids])
 btn.textContent=ids.has(id)?'♥ Guardado':'♡ Guardar'
}
function account(register=false){
 openBox('privacy',closeButton+'<small>DEMO LOCAL</small><h2>'+(register?'Registrate':'Iniciá sesión')+'</h2><p>El acceso a la cuenta no está disponible en esta práctica. No ingreses datos personales.</p><button class="pill" onclick="account('+!register+')">'+(register?'Iniciá sesión':'Registrate')+'</button><p>'+link('info/favoritos','Ver favoritos locales')+'</p>')
}
function checkout(){
 openBox('cart',closeButton+'<h4>MI COMPRA · DEMO LOCAL</h4>'+join(bag,r=>'<article>'+products[r.id].name+' · '+r.size+' × '+r.qty+'　'+money(products[r.id].price*r.qty)+'</article>')+'<div class="summary">Total '+money(bag.reduce((a,r)=>a+products[r.id].price*r.qty,0))+'<p>El envío, el pago y la confirmación de pedidos están deshabilitados.</p><button onclick="cart()">Volver al carrito</button></div>')
}
function guide(){
 openBox('sizeguide',closeButton+'<h2>Calzado hombre</h2><p>Encontrá tu talle en la tabla.</p><div class="table"><table>'+join([['Talle Argentina','35','35.5','36','37'],['Talle US Hombre','4.5','5','5.5','6'],['Talle US Mujer','6','6.5','7','7.5'],['Talle UE','36.5','37.5','38','38.5']],row=>'<tr>'+join(row,t=>'<td>'+t+'</td>')+'</tr>')+'</table></div><h3>¿Cómo saber mi talle?</h3><div class="slot"></div><p>Tabla parcial de demostración. No la uses para elegir un talle real.</p>')
}
const regions=['Capital Federal','Gran Buenos Aires','Interior del Pais']
function stores(i=0){
 main.innerHTML='<section class="stores"><h1>Buscar un Nike Store</h1><div>'+join(regions,(r,j)=>link('info/locales/'+j,r,'pill '+(i==j?'':'white')))+'</div><section>'+join(zones[i],row=>'<div><h2>'+row[0]+'</h2>'+join(row.slice(1),v=>'<p>▫　'+v+'</p>')+'</div>')+'</section></section>'
}
const faqNotes=['En esta demo no hay pedidos reales. Podés revisar tu carrito en este dispositivo.','Los cambios y devoluciones requieren una compra en la tienda oficial.','No se realizan cobros ni se procesan reembolsos en esta práctica.','La práctica local no emite facturas.','La disponibilidad de entrega depende del producto. Consultá también los locales con retiro.','Una devolución se gestiona desde el pedido original.','Para cambios en tienda, consultá los servicios de cada local.','Consultá los bancos y las condiciones de la campaña.','No hay métodos de pago habilitados en esta demo.','En cada ficha podés consultar los talles y el tipo de producto.','Información institucional de Nike Argentina.','Conocé las ventajas del programa para miembros.','La tabla de calzado está disponible en las fichas de zapatillas.']
function helpResults(q=''){
 $('#answers').innerHTML=join(helpLabels,(t,i)=>norm(t).includes(norm(q))?link('info/faq'+i,t):'')||'No encontramos resultados.'
}
const pages={
 terminos:['Términos y condiciones de Uso','Uso de la plataforma|Las condiciones originales describen el acceso a los servicios de Nike Argentina. Esta práctica funciona sin conexión comercial.','Propiedad intelectual|Las marcas y los contenidos pertenecen a sus titulares. Esta demostración no concede derechos sobre ellos.','Código de conducta|No compartas información de cuenta ni datos privados.'],
 privacidad:['Política de Privacidad y Política de Cookies de Nike','Última actualización del documento de referencia: 04/09/2024|El documento de referencia describe los datos personales tratados en la plataforma.','Datos locales|Esta práctica conserva únicamente el carrito, los favoritos y las preferencias de la pestaña.','Cookies|No usamos cookies publicitarias ni de seguimiento.'],
 promociones:['PROMOCIONES BANCARIAS','Visa y Mastercard|2, 3 y 6 cuotas sin interés. ICBC Visa hasta 9 cuotas.','Go Cuotas|2, 3 y 4 cuotas con tarjeta de débito.','TÉRMINOS Y CONDICIONES CUPÓN ACADEMIA20|Campaña del 14 al 18 de diciembre de 2026. Sin validez en esta demo.','BLACK FRIDAY 2026|Promoción histórica.'],
 envios:['Envío y entrega','Envío a domicilio|Envío gratis para miembros a partir de $129.999.','Retiro en tienda|Consultá los horarios del local antes de acercarte.'],
 arrepentimiento:['Botón de Arrepentimiento','Devoluciones|Requiere un pedido de la tienda oficial. No se reciben solicitudes en esta práctica.']
}
function infoPage(id){
 const section=location.hash.split('/')[2]
 if(/^nota[0-6]$/.test(id))return note(Number(id.slice(-1)))
 if(id=='locales')return stores(Number(section)||0)
 if(id=='favoritos'){
 main.innerHTML='<section class="none"><h1>Favoritos</h1><div class="grid">'+join(saved(),i=>card(products[i]))+'</div>'+(!saved().length?'Todavía no guardaste productos. '+cat('Destacados','Explorar'):'')+'</section>';return
 }
 if(id=='ayuda'){
 main.innerHTML='<div class="helpBanner"><h1>CENTRO DE AYUDA</h1><input aria-label="Buscar ayuda" placeholder="¿En qué podemos ayudarte?" oninput="helpResults(this.value)"></div><div class="support"><h4>SERVICIO DE AUTOGESTIÓN PERMANENTE</h4><p>Respuestas inmediatas sobre tu pedido, disponibles las 24 horas.</p><div id="answers"></div><h4>CANALES DE ATENCIÓN</h4><p>Lunes a domingo de 09:00 a 21:00.</p><button disabled>FORMULARIO　　 WHATSAPP</button></div>'
 helpResults();return
 }
 if(/^faq\d+$/.test(id)){
 const i=Number(id.slice(3))
 main.innerHTML='<div class="document">'+link('info/ayuda','‹ Centro de ayuda')+'<h1>'+helpLabels[i]+'</h1><p>'+faqNotes[i]+'</p>'+(i==12?'<button onclick="guide()">Guía de talles</button>':link('info/'+({4:'envios',7:'promociones',11:'miembro'}[i]||'locales'),'Ver más'))+'</div>';return
 }
 if(id=='miembro'){
 main.innerHTML='<div class="club"><h1>ES MEJOR SI SOS MIEMBRO</h1><p>Entrená, comprá y celebrá con lo mejor de Nike</p><button class="pill white" onclick="account(true)">Registrate gratis</button></div><div class="clubTiles">'+join(['Conectate a través de la membresía','Nike Run Club','Nike Training Club'],v=>'<section>'+v+'</section>')+'</div><div class="document"><h2>Preguntas frecuentes</h2>'+join([['¿Qué es la membresía de Nike?','Un programa para acceder a beneficios y experiencias de Nike.'],['¿Cómo hago para hacerme miembro de Nike?','El registro se realiza en el sitio oficial.'],['¿La membresía de Nike es gratis?','Sí.']],pair=>'<details><summary>'+pair[0]+'</summary>'+pair[1]+'</details>')+'</div>';return
 }
 if(id=='run'||id=='calzado'){
 document.body.classList.add('night')
 const run=id=='run'
 main.innerHTML='<div class="subnav">'+(run?'Entrená　 Eventos':'Caminata　　 Trotes diarios　　 Carreras')+'</div><div class="darkLead"><h1>'+(run?'HOLA, RUNNER':'ENCONTRÁ TU MATCH PERFECTO')+'</h1><p>'+(run?'Desafiá el límite.':'Compará estilos por terreno y sensación.')+'</p></div><div class="features">'+join(run?['Hacete miembro','Finalizado','Hacete miembro']:['Correr en calle','Competencia','Volvé a la acción'],(v,i)=>link(run?'info/miembro':['c/pavimento','c/competencia','c/montana'][i],'<div class="slot"></div>'+v))+'</div>';return
 }
 if(id=='tops'||id=='tips'){
 const tops=id=='tops'
 main.innerHTML=(tops?'<div class="bra"></div><div class="intro"><h1>SENTITE CÓMODA GANANDO</h1>Encontrá el bra que mejor se adapte a vos.</div>':'')+'<div class="features">'+join(tops?['Alate Bra','Indy Bra','Swoosh Bra']:['Cómo escuchar a tu cuerpo','Calentamiento','Qué comer','Evitar la procastinación','Mantener nuevos hábitos','Energía mental'],(v,i)=>tops?link(['c/alate','c/indy','c/swoosh'][i],'<div class="slot"></div>'+v):link('info/nota'+i,'<div class="slot"></div>'+v))+'</div>'+(tops?link('info/nota6','Encontrá tu talle perfecto','pill'):'');return
 }
 const a=pages[id]
 if(a){main.innerHTML='<div class="document"><h1>'+a[0]+'</h1><small>Resumen de práctica · Sin validez legal</small>'+join(a.slice(1),v=>'<h2>'+v.split('|')[0]+'</h2><p>'+v.split('|')[1]+'</p>')+'</div>';return}
 main.innerHTML='<div class="document"><h1>'+esc(information[id]||stories[Number(id.slice(8))]||'Nike')+'</h1><p>Contenido externo no incluido en la práctica local.</p>'+link('inicio','Volver al inicio')+'</div>'
}

for(const [id,url,title,test] of [
 ['pavimento','correr-en-pavimento','Correr en calle',x=>x.sport=='Running'&&x.cat=='Zapatillas'],
 ['competencia','carreras-de-competencia','Competencia',x=>x.sport=='Running'&&/pegasus|vomero|aero/i.test(x.name)],
 ['montana','carreras-de-monta%C3%B1a','Carreras de montaña',x=>x.sport=='Trail'],
 ['indy','indy','Indy Bra',x=>find(x,'indy')],
 ['alate','alate','Alate Bra',x=>find(x,'alate')],
 ['swoosh','swoosh','Swoosh Bra',x=>x.cat=='Top'&&find(x,'swoosh')]
]){
 const r=register(id,'','',title,'/'+url)
 r.items=products.filter(test)
}
const notes=[
 ['El verdadero significado de “escuchar a tu cuerpo”','30 de junio de 2022','El artículo trata de cómo adaptar el entrenamiento a la energía y al estado físico de cada día.','La autora plantea tres posibilidades: mantener el plan, bajar la intensidad o hacer una pausa.'],
 ['Activá el cuerpo para entrenar mejor','29 de enero de 2021','El calentamiento es la etapa previa al esfuerzo principal.','El texto explica cómo cambia la circulación durante los primeros minutos de actividad.'],
 ['Lo fundamental: qué comer para mejorar el rendimiento','27 de octubre de 2021','Una mirada a la alimentación deportiva más allá del aporte de energía.','El artículo organiza la información en cinco componentes.'],
 ['Dejá de postergar la hora de ir a dormir','29 de junio de 2022','El tiempo libre al final del día puede competir con las horas de descanso.','El artículo aborda cómo organizar las actividades nocturnas.'],
 ['Cómo mantener los buenos hábitos','','Tres ideas sobre la motivación y la continuidad de una rutina.','El foco está en pasar de la intención a una acción cotidiana.'],
 ['Energía mental','','Una lectura sobre la relación entre el esfuerzo mental y el entrenamiento.',''],
 ['Guía de talles de tops deportivos','','Consultá las opciones de ajuste de los tops deportivos.','']
]
function note(i){
 const [title,date,lead,body]=notes[i]
 main.innerHTML='<div class="document story"><h1>'+title+'</h1><p><b>'+lead+'</b></p><small>Resumen local　'+date+'</small><p>'+body+'</p>'+(i===0?'<div class="slot"></div>':'')+link(i===6?'info/tops':'info/tips','‹ Volver')+'</div>'
}
header();footer();accordion();render()
