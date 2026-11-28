const platos = [
  {nombre:"Hamburguesa Royal", categoria:"hamburguesas", grupo:"Hamburguesas", detalle:"Hamburguesa de carne, jamón, queso, huevo, papas y ensalada.", precio:"S/ 10.00", foto:"hamburguesa-royal.jpg"},
  {nombre:"Hamburguesa Crispy Fit Pollo", categoria:"hamburguesas", grupo:"Hamburguesas", detalle:"Filete de pollo crispy, lechuga, tomate, huevo y papas fritas.", precio:"S/ 10.00", foto:"hamburguesa-crispy.jpg"},
  {nombre:"Ronda de Alitas", categoria:"alitas", grupo:"Alitas", detalle:"4 clásicas, 4 BBQ, 4 orientales y 4 acevichadas (16 piezas).", precio:"S/ 30.00", foto:"ronda-alitas.jpg"},
  {nombre:"Alita Oriental", categoria:"alitas", grupo:"Alitas", detalle:"6 piezas de pollo, papas fritas y salsa oriental.", precio:"S/ 18.00", foto:"alitas-orientales.jpg"},
  {nombre:"Alitas BBQ", categoria:"alitas", grupo:"Alitas", detalle:"6 piezas de pollo, papas fritas y salsa BBQ.", precio:"S/ 18.00", foto:"alitas-bbq.jpg"},
  {nombre:"Alitas Acevichadas", categoria:"alitas", grupo:"Alitas", detalle:"6 piezas de pollo, papas, ensalada y crema cevichera.", precio:"S/ 18.00", foto:"alitas-acevichadas.jpg"},
  {nombre:"Mollejita Súper", categoria:"especialidades", grupo:"Especialidades", detalle:"Mollejita, 1 alita broaster, papas y ensalada.", precio:"S/ 15.00", foto:"mollejita.jpg"},
  {nombre:"Alita a lo Pobre", categoria:"especialidades", grupo:"Especialidades", detalle:"6 piezas de pollo, hot dog, ternera, huevo frito, papas y ensalada.", precio:"S/ 20.00", foto:"alita-a-lo-pobre.jpg"},
  {nombre:"Pierna La Golosa", categoria:"especialidades", grupo:"Especialidades", detalle:"Pierna broaster, chorizo parrillero, huevo frito, papas y ensalada.", precio:"S/ 16.00", foto:"pierna-golosa.jpg"},
  {nombre:"Pechuga Fit", categoria:"saludables", grupo:"Saludables", detalle:"Pechuga de pollo, lechuga, tomate, palta, queso fresco y choclo.", precio:"S/ 20.00", foto:"pechuga-fit.jpg"}
];

const bebidas = [
  {nombre:"Jugo de piña",categoria:"jugos-naturales",grupo:"Jugos naturales",detalle:"Preparado con piña natural.",precio:"S/ 8.00",foto:"jugo-pina.jpg"},
  {nombre:"Jugo de papaya",categoria:"jugos-naturales",grupo:"Jugos naturales",detalle:"Preparado con papaya natural.",precio:"S/ 7.00",foto:"jugo-papaya.jpg"},
  {nombre:"Jugo de fresa",categoria:"jugos-naturales",grupo:"Jugos naturales",detalle:"Preparado con fresas naturales.",precio:"S/ 8.00",foto:"jugo-fresa.jpg"},
  {nombre:"Jugo mixto",categoria:"jugos-naturales",grupo:"Jugos naturales",detalle:"A elección: hasta 2 frutas.",precio:"S/ 8.00",foto:"jugo-tropical.jpg"},
  {nombre:"Jugo tropical",categoria:"jugos-naturales",grupo:"Jugos naturales",detalle:"Mango, maracuyá y piña.",precio:"S/ 9.00",foto:"jugo-tropical.jpg"},
  {nombre:"Fresa con leche",categoria:"jugos-especiales",grupo:"Jugos especiales",detalle:"Fresa licuada con leche.",precio:"S/ 10.00",foto:"fresa-leche.jpg"},
  {nombre:"Papaya con leche",categoria:"jugos-especiales",grupo:"Jugos especiales",detalle:"Papaya licuada con leche.",precio:"S/ 10.00",foto:"jugo-papaya.jpg"},
  {nombre:"Especial",categoria:"jugos-especiales",grupo:"Jugos especiales",detalle:"Bebida especial de la casa.",precio:"S/ 10.00",foto:"fresa-leche.jpg"},
  {nombre:"Lúcuma con leche",categoria:"jugos-especiales",grupo:"Jugos especiales",detalle:"Lúcuma licuada con leche.",precio:"S/ 10.00",foto:"jugo-power.jpg"},
  {nombre:"Mango con leche",categoria:"jugos-especiales",grupo:"Jugos especiales",detalle:"Mango licuado con leche.",precio:"S/ 10.00",foto:"jugo-tropical.jpg"},
  {nombre:"Jugo de la casa",categoria:"jugos-especiales",grupo:"Jugos especiales",detalle:"Arándanos, fresa, plátano y leche.",precio:"S/ 12.00",foto:"fresa-leche.jpg"},
  {nombre:"Jugo Power",categoria:"jugos-especiales",grupo:"Jugos especiales",detalle:"Plátano, avena, leche, miel y chía.",precio:"S/ 10.00",foto:"jugo-power.jpg"},
  {nombre:"Inca Kola 1 L",categoria:"gaseosas",grupo:"Gaseosas y bebidas",detalle:"Presentación de 1 litro.",precio:"S/ 9.00",foto:"jugo-pina.jpg"},
  {nombre:"Inca Kola 1 1/2 L",categoria:"gaseosas",grupo:"Gaseosas y bebidas",detalle:"Presentación de litro y medio.",precio:"S/ 11.00",foto:"jugo-pina.jpg"},
  {nombre:"Gaseosa personal",categoria:"gaseosas",grupo:"Gaseosas y bebidas",detalle:"Presentación personal.",precio:"S/ 4.00",foto:"jugo-papaya.jpg"},
  {nombre:"Chicha morada o maracuyá",categoria:"gaseosas",grupo:"Gaseosas y bebidas",detalle:"Botella de chicha morada o maracuyá.",precio:"S/ 2.00",foto:"jugo-tropical.jpg"},
  {nombre:"Agua mineral",categoria:"gaseosas",grupo:"Gaseosas y bebidas",detalle:"Agua mineral.",precio:"S/ 2.00",foto:"jugo-pina.jpg"},
  {nombre:"Maracuyá Frozen",categoria:"frozen",grupo:"Frozen",detalle:"Disponible en litro S/ 18.00 o vaso S/ 10.00.",precio:"Desde S/ 10.00",foto:"jugo-tropical.jpg"},
  {nombre:"Limonada Frozen",categoria:"frozen",grupo:"Frozen",detalle:"Disponible en litro S/ 16.00 o vaso S/ 9.00.",precio:"Desde S/ 9.00",foto:"jugo-pina.jpg"},
  {nombre:"Mikes (variados)",categoria:"tragos",grupo:"Tragos y licores",detalle:"Sabores variados.",precio:"S/ 8.00",foto:"jugo-fresa.jpg"},
  {nombre:"Cerveza",categoria:"tragos",grupo:"Tragos y licores",detalle:"Corona, Cuzqueña trigo, Cuzqueña negra o Pilsen.",precio:"S/ 9.00",foto:"jugo-pina.jpg"},
  {nombre:"Piscano (variados)",categoria:"tragos",grupo:"Tragos y licores",detalle:"Variedades disponibles en el local.",precio:"S/ 8.00",foto:"jugo-tropical.jpg"},
  {nombre:"Smirnoff (variados)",categoria:"tragos",grupo:"Tragos y licores",detalle:"Variedades disponibles en el local.",precio:"S/ 9.00",foto:"jugo-fresa.jpg"},
  {nombre:"Four Loko (variados)",categoria:"tragos",grupo:"Tragos y licores",detalle:"Variedades disponibles en el local.",precio:"S/ 12.00",foto:"jugo-papaya.jpg"}
];

function crearTarjeta(producto){
  return `<article class="product-card">
    <img class="product-image" src="img/${producto.foto}" alt="${producto.nombre}" loading="lazy">
    <div class="product-info">
      <span class="product-category">${producto.grupo}</span>
      <h3>${producto.nombre}</h3>
      <p>${producto.detalle}</p>
      <div class="product-bottom"><span class="price">${producto.precio}</span></div>
    </div>
  </article>`;
}

function renderizar(lista, contenedor, filtro="todos"){
  const filtrados = filtro==="todos" ? lista : lista.filter(p=>p.categoria===filtro);
  contenedor.innerHTML = filtrados.map(crearTarjeta).join("");
}

const dishGrid=document.getElementById("dishGrid");
const drinkGrid=document.getElementById("drinkGrid");
renderizar(platos,dishGrid);
renderizar(bebidas,drinkGrid);

document.querySelectorAll("[data-view]").forEach(boton=>{
  boton.addEventListener("click",()=>{
    const destino=boton.dataset.view;
    document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===destino));
    document.querySelectorAll(".nav-link").forEach(n=>n.classList.toggle("active",n.dataset.view===destino));
    document.querySelector(".main-nav").classList.remove("open");
    window.scrollTo({top:0,behavior:"smooth"});
  });
});

document.querySelectorAll("#dishFilters .filter-chip").forEach(boton=>{
  boton.addEventListener("click",()=>{
    document.querySelectorAll("#dishFilters .filter-chip").forEach(x=>x.classList.remove("selected"));
    boton.classList.add("selected");
    renderizar(platos,dishGrid,boton.dataset.filter);
  });
});

document.querySelectorAll("#drinkFilters .filter-chip").forEach(boton=>{
  boton.addEventListener("click",()=>{
    document.querySelectorAll("#drinkFilters .filter-chip").forEach(x=>x.classList.remove("selected"));
    boton.classList.add("selected");
    renderizar(bebidas,drinkGrid,boton.dataset.filter);
  });
});

document.getElementById("mobileMenu").addEventListener("click",()=>{
  document.querySelector(".main-nav").classList.toggle("open");
});
