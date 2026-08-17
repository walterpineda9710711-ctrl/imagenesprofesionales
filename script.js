const services = [
  {id:1,name:'Rayos X',price:200,img:'assets/rayos-x.png',desc:'Estudio mediante imágenes para evaluar huesos, tórax y diferentes regiones del cuerpo.'},
  {id:2,name:'Ultrasonidos',price:350,img:'assets/ultrasonido.png',desc:'Evaluación médica mediante ondas sonoras, sin utilizar radiación ionizante.'},
  {id:3,name:'Electrocardiogramas',price:150,img:'assets/electrocardiograma.png',desc:'Registro de la actividad eléctrica del corazón para apoyar la evaluación médica.'},
  {id:4,name:'Tomografía Computarizada',price:950,img:'assets/tomografia.png',desc:'Imágenes detalladas y seccionales del cuerpo para apoyar diagnósticos de mayor precisión.'},
  {id:5,name:'Mamografía',price:300,img:'assets/mamografia.png',desc:'Estudio especializado de las mamas utilizado como apoyo para la detección temprana de alteraciones.'},
  {id:6,name:'Densitometría Ósea',price:150,img:'assets/densitometria.png',desc:'Estudio que permite medir la densidad mineral de los huesos.'}
];
let cart = JSON.parse(localStorage.getItem('ip_cart') || '[]');
function money(n){return 'Q'+n.toFixed(2)}
function saveCart(){localStorage.setItem('ip_cart',JSON.stringify(cart));updateCartCount()}
function addToCart(id){const s=services.find(x=>x.id===id);const e=cart.find(x=>x.id===id);if(e)e.qty++;else cart.push({id:s.id,name:s.name,price:s.price,qty:1});saveCart();renderCart();openCart()}
function updateQty(id,d){const x=cart.find(i=>i.id===id);if(!x)return;x.qty+=d;if(x.qty<=0)cart=cart.filter(i=>i.id!==id);saveCart();renderCart()}
function removeItem(id){cart=cart.filter(i=>i.id!==id);saveCart();renderCart()}
function clearCart(){if(cart.length && confirm('¿Desea vaciar el carrito?')){cart=[];saveCart();renderCart()}}
function updateCartCount(){const n=cart.reduce((a,b)=>a+b.qty,0);document.querySelectorAll('.cart-count').forEach(el=>el.textContent=n)}
function openCart(){document.getElementById('cartModal')?.classList.add('show');document.body.classList.add('modal-open')}
function closeCart(){document.getElementById('cartModal')?.classList.remove('show');document.body.classList.remove('modal-open')}
function renderServices(list=services){const el=document.getElementById('servicesGrid');if(!el)return;const count=document.getElementById('resultsCount');if(count)count.textContent=`${list.length} ${list.length===1?'estudio':'estudios'}`;if(!list.length){el.innerHTML='<div class="no-results"><strong>No encontramos estudios con ese criterio.</strong><br>Pruebe con otro nombre o seleccione otra categoría.</div>';return}el.innerHTML=list.map(s=>`<article class="card service-card"><img src="${s.img}" alt="${s.name}"><div class="card-body"><h3>${s.name}</h3><p>${s.desc}</p><div class="service-meta"><div class="price">Desde ${money(s.price)}<small>Precio estimado de referencia</small></div><button onclick="addToCart(${s.id})" aria-label="Agregar ${s.name} al carrito">Agregar</button></div></div></article>`).join('')}
function renderCart(){const body=document.getElementById('cartBody');if(!body)return;if(!cart.length){body.innerHTML='<div class="empty"><strong>Tu carrito está vacío</strong><p>Agrega uno o más estudios para ver el total estimado.</p></div>';return}const total=cart.reduce((a,b)=>a+b.price*b.qty,0);body.innerHTML=cart.map(i=>`<div class="cart-item"><div><strong>${i.name}</strong><br><small>${money(i.price)} estimado c/u</small></div><div class="qty"><button onclick="updateQty(${i.id},-1)" aria-label="Restar una unidad">−</button><strong>${i.qty}</strong><button onclick="updateQty(${i.id},1)" aria-label="Sumar una unidad">+</button></div><button class="remove" onclick="removeItem(${i.id})">Eliminar</button></div>`).join('')+`<div class="cart-total"><span>Total estimado</span><span>${money(total)}</span></div><div class="payment-box"><h3>Métodos de pago</h3><p>Seleccione una opción:</p><div class="payment-options"><label class="payment-option"><input type="radio" name="paymentMethod" value="Tarjeta de crédito"><span><strong>Tarjeta de crédito</strong><small>Opción de cobro disponible.</small></span></label><label class="payment-option"><input type="radio" name="paymentMethod" value="Tarjeta de débito"><span><strong>Tarjeta de débito</strong><small>Opción de cobro disponible.</small></span></label><label class="payment-option"><input type="radio" name="paymentMethod" value="PayPal"><span><strong>PayPal</strong><small>Opción de cobro disponible.</small></span></label></div></div><div class="notice"><strong>Importante:</strong> los precios mostrados son estimados y pueden variar según el tipo específico de estudio. El valor final será confirmado por Imágenes Profesionales antes de realizar el cobro.</div><button class="btn btn-primary checkout-action" onclick="continuePayment()">Continuar al pago</button> <button class="btn btn-soft" onclick="clearCart()">Vaciar carrito</button>`}
function continuePayment(){const selected=document.querySelector('input[name="paymentMethod"]:checked');if(!selected){alert('Seleccione tarjeta de crédito, tarjeta de débito o PayPal.');return}const total=cart.reduce((a,b)=>a+b.price*b.qty,0);alert(`Imágenes Profesionales\n\nMétodo seleccionado: ${selected.value}\nTotal estimado: ${money(total)}\n\nLa clínica confirmará el estudio, disponibilidad y precio final antes de efectuar el cobro. Esta versión no procesa pagos reales.`)}
function injectCart(){document.body.insertAdjacentHTML('beforeend',`<div id="cartModal" class="modal" role="dialog" aria-modal="true" aria-label="Carrito de servicios" onclick="if(event.target===this)closeCart()"><div class="cart"><div class="cart-head"><h2>Servicios seleccionados</h2><button onclick="closeCart()" aria-label="Cerrar carrito">✕</button></div><div id="cartBody" class="cart-body"></div></div></div>`);renderCart()}
function setupMenu(){const btn=document.querySelector('.menu-btn'),nav=document.querySelector('.navlinks');btn?.addEventListener('click',()=>{const open=nav?.classList.toggle('open');btn.setAttribute('aria-expanded',open?'true':'false')});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');btn?.setAttribute('aria-expanded','false')}))}
document.addEventListener('DOMContentLoaded',()=>{renderServices();injectCart();injectSearch();updateCartCount();setupMenu();setupCounters();applyQueryFromUrl()});

function setupCounters(){
  const items=document.querySelectorAll('.stat-number');
  if(!items.length) return;
  const animate=(el)=>{
    const target=parseInt(el.dataset.target||el.textContent,10)||0;
    const suffix=el.dataset.suffix||'';
    let current=0;
    const step=Math.max(1, Math.ceil(target/30));
    const tick=()=>{
      current += step;
      if(current>=target){ el.textContent=target + suffix; return; }
      el.textContent=current + suffix;
      requestAnimationFrame(tick);
    };
    tick();
  };
  const observer=new IntersectionObserver((entries, obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ animate(entry.target); obs.unobserve(entry.target); }
    });
  }, {threshold:0.5});
  items.forEach(el=>{el.textContent='0'+(el.dataset.suffix||''); observer.observe(el)});
}

function injectSearch(){
  document.body.insertAdjacentHTML('beforeend',`<div id="searchModal" class="search-modal" role="dialog" aria-modal="true" aria-label="Buscar estudios" onclick="if(event.target===this)closeSearch()"><div class="search-panel"><div class="search-head"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="M16 16l5 5"></path></svg><input id="globalSearch" type="search" placeholder="Buscar estudios..." onkeydown="if(event.key==='Enter')submitGlobalSearch()"><button class="search-close" onclick="closeSearch()">Esc</button></div><div class="search-body"><p>Busque por tipo de estudio:</p><div class="search-chips">${services.map(s=>`<button onclick="goToService('${encodeURIComponent(s.name)}')">${s.name}</button>`).join('')}</div></div></div></div>`)
}
function openSearch(){document.getElementById('searchModal')?.classList.add('show');setTimeout(()=>document.getElementById('globalSearch')?.focus(),50)}
function closeSearch(){document.getElementById('searchModal')?.classList.remove('show')}
function goToService(name){window.location.href=`servicios.html?q=${name}`}
function submitGlobalSearch(){const q=document.getElementById('globalSearch')?.value.trim();if(q)window.location.href=`servicios.html?q=${encodeURIComponent(q)}`}
function applyFilters(){const q=(document.getElementById('serviceSearch')?.value||'').toLowerCase().trim();const cat=document.querySelector('input[name="serviceCategory"]:checked')?.value||'Todos';const filtered=services.filter(s=>(cat==='Todos'||s.name===cat)&&(!q||s.name.toLowerCase().includes(q)||s.desc.toLowerCase().includes(q)));renderServices(filtered)}
function resetFilters(){const input=document.getElementById('serviceSearch');if(input)input.value='';const all=document.querySelector('input[name="serviceCategory"][value="Todos"]');if(all)all.checked=true;renderServices(services)}
function applyQueryFromUrl(){const params=new URLSearchParams(location.search);const q=params.get('q');if(!q)return;const input=document.getElementById('serviceSearch');if(input){input.value=q;applyFilters()}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSearch()});
