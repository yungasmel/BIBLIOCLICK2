const categories = [
  {id:"matematicas", name:"Matemáticas", quote:"Las matemáticas son el lenguaje con el que el universo cuenta sus secretos.", books:[
    {title:"Los elementos",author:"Euclides",isbn:"9780486600888",gutenberg:"21076",description:"Una obra clásica que reúne principios de geometría y razonamiento matemático."},
    {title:"Euclid’s Book on Divisions of Figures",author:"Euclides y otros",isbn:"9780486600888",gutenberg:"38640",description:"Un recorrido por las bases del cálculo aritmético."}
  ]},
  {id:"lengua",name:"Lengua",quote:"Las palabras nos permiten ordenar el pensamiento y compartirlo.",books:[
    {title:"Gramática de la lengua castellana",author:"Andrés Bello",isbn:"9788498164325",gutenberg:"",description:"Una obra fundamental para estudiar la estructura del español."},
    {title:"Ortografía de la lengua española",author:"Real Academia Española",isbn:"9788467047882",gutenberg:"",description:"Una guía de consulta sobre la escritura correcta del español."}
  ]},
  {id:"literatura",name:"Literatura",quote:"Un libro puede llevarnos a lugares que todavía no existen.",books:[
    {title:"Don Quijote de la Mancha",author:"Miguel de Cervantes",isbn:"9788491050297",gutenberg:"2000",description:"La aventura de un hidalgo que decide convertirse en caballero andante."},
    {title:"Platero y yo",author:"Juan Ramón Jiménez",isbn:"9788426136173",gutenberg:"9980",description:"Una narración poética sobre la vida en un pueblo y la amistad con Platero."}
  ]},
  {id:"ciencias",name:"Ciencias",quote:"La curiosidad es el comienzo de todo descubrimiento.",books:[
    {title:"El origen de las especies",author:"Charles Darwin",isbn:"9788483106819",gutenberg:"1228",description:"La obra en la que Darwin expone su teoría de la evolución por selección natural."},
    {title:"The Expression of the Emotions",author:"Charles Darwin",isbn:"9780486217416",gutenberg:"1227",description:"Una investigación pionera sobre la expresión emocional en humanos y animales."}
  ]},
  {id:"historia",name:"Historia",quote:"Conocer el pasado nos ayuda a comprender el presente.",books:[
    {title:"Historia de la Guerra del Peloponeso",author:"Tucídides",isbn:"9788437601494",gutenberg:"7142",description:"Un relato histórico sobre el conflicto entre Atenas y Esparta."},
    {title:"La conquista de México",author:"William H. Prescott",isbn:"9788490014315",gutenberg:"",description:"Una narración histórica sobre la caída del Imperio mexica."}
  ]},
  {id:"idiomas",name:"Idiomas",quote:"Cada idioma es una nueva manera de mirar el mundo.",books:[
    {title:"The Adventures of Sherlock Holmes",author:"Arthur Conan Doyle",isbn:"9780140437713",gutenberg:"1661",description:"Relatos en inglés para acercarse al idioma a través de la literatura."},
    {title:"Alice's Adventures in Wonderland",author:"Lewis Carroll",isbn:"9780141439761",gutenberg:"11",description:"Un clásico en inglés lleno de imaginación y juegos con el lenguaje."}
  ]}
];

const featured = [
  {title:"Orgullo y prejuicio",author:"Jane Austen",isbn:"9780141439518",gutenberg:"1342",category:"Literatura",description:"Una novela sobre primeras impresiones, carácter y decisiones."},
  {title:"Frankenstein",author:"Mary Shelley",isbn:"9780141439471",gutenberg:"84",category:"Literatura",description:"Una historia clásica que plantea preguntas sobre ciencia y responsabilidad."},
  {title:"La isla del tesoro",author:"Robert Louis Stevenson",isbn:"9780141321005",gutenberg:"120",category:"Literatura",description:"Una aventura de viajes, mapas y misterios."},
  {title:"Cuentos de los hermanos Grimm",author:"Jacob y Wilhelm Grimm",isbn:"9780486228536",gutenberg:"2591",category:"Literatura",description:"Relatos tradicionales que han pasado de generación en generación."},
  {title:"El príncipe",author:"Nicolás Maquiavelo",isbn:"9780140449150",gutenberg:"1232",category:"Historia",description:"Un texto clásico sobre política, poder y gobierno."}
];

const allBooks = [...categories.flatMap(c => c.books.map(b => ({...b, category:c.name, categoryId:c.id}))), ...featured.map(b => ({...b, categoryId:"destacados"}))];
const sections = document.getElementById("catalogSections");
const featuredGrid = document.getElementById("featuredGrid");
const searchInput = document.getElementById("searchInput");
const searchHint = document.getElementById("searchHint");

function coverUrl(isbn){ return isbn ? `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false` : ""; }

function createBookCard(book){
  const card = document.createElement("article");
  card.className = "book-card";
  card.tabIndex = 0;
  card.setAttribute("role","button");
  card.setAttribute("aria-label",`Abrir ${book.title}`);
  const cover = document.createElement("div");
  cover.className = "cover-wrap";
  const img = document.createElement("img");
  img.className = "book-cover";
  img.alt = `Portada de ${book.title}`;
  img.loading = "lazy";
  img.src = coverUrl(book.isbn);
  img.onerror = () => { cover.innerHTML = `<div class="cover-fallback">${book.title}</div>`; };
  cover.appendChild(img);
  const category = document.createElement("p"); category.className="book-category"; category.textContent=book.category;
  const title = document.createElement("h3"); title.className="book-title"; title.textContent=book.title;
  const author = document.createElement("p"); author.className="book-author"; author.textContent=book.author;
  const read = document.createElement("div"); read.className="read-label"; read.innerHTML="<span>↗</span> Abrir libro";
  card.append(cover,category,title,author,read);
  card.addEventListener("click",()=>openBook(book));
  card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openBook(book);}});
  return card;
}

function renderCatalog(query=""){
  sections.innerHTML="";
  const q=query.trim().toLocaleLowerCase("es");
  let matches=0;
  categories.forEach(cat=>{
    const books=cat.books.filter(b=>`${b.title} ${b.author} ${cat.name}`.toLocaleLowerCase("es").includes(q));
    if(q && !books.length) return;
    matches+=books.length;
    const section=document.createElement("section");
    section.className="category-section";
    section.dataset.category=cat.id;
    section.id=cat.id;
    const head=document.createElement("div"); head.className="category-head";
    const left=document.createElement("div");
    left.innerHTML=`<p class="eyebrow dark">EXPLORA Y APRENDE</p><h2>${cat.name}</h2><p class="category-quote">“${cat.quote}”</p>`;
    const count=document.createElement("span"); count.className="category-count"; count.textContent=`${books.length} LIBROS`;
    head.append(left,count);
    const grid=document.createElement("div"); grid.className="book-grid";
    books.forEach(b=>grid.appendChild(createBookCard({...b,category:cat.name,categoryId:cat.id})));
    section.append(head,grid); sections.appendChild(section);
  });
  if(q && !matches){sections.innerHTML='<div class="empty-state">No encontramos libros con esa búsqueda. Prueba con otro título o autor.</div>';}
  searchHint.textContent=q?`${matches} resultado(s) en las categorías.`:"Explora las seis áreas del conocimiento.";
  const featuredFiltered=featured.filter(b=>`${b.title} ${b.author} ${b.category}`.toLocaleLowerCase("es").includes(q));
  featuredGrid.innerHTML="";
  featuredFiltered.forEach(b=>featuredGrid.appendChild(createBookCard({...b,category:b.category||"Destacado"})));
}
function openBook(book){
  const overlay=document.getElementById("readerOverlay");
  const frame=document.getElementById("bookFrame");
  const loading=document.getElementById("readerLoading");
  document.getElementById("readerTitle").textContent=book.title;
  document.getElementById("readerAuthor").textContent=book.author;
  document.getElementById("readerCategory").textContent=(book.category||"LECTURA").toUpperCase();
  const id=book.gutenberg;
  const source=id?`https://www.gutenberg.org/ebooks/${id}`:"#";
  document.getElementById("sourceLink").href=source;
  document.getElementById("sourceLink").style.visibility=id?"visible":"hidden";
  loading.classList.remove("hidden");
  frame.onload=()=>loading.classList.add("hidden");
  frame.src=id?`https://www.gutenberg.org/cache/epub/${id}/pg${id}-images.html`:"about:blank";
  if(!id){
    loading.innerHTML="<p>Esta ficha está preparada, pero todavía falta incorporar una edición digital de lectura legal para este título.</p>";
  } else {
    loading.innerHTML='<div class="spinner"></div><p>Cargando la edición digital...</p>';
    // Gutenberg puede impedir que algunas páginas se muestren dentro de un marco.
    // Si sucede, el enlace "Fuente original" permite consultar la edición oficial.
    setTimeout(()=>loading.classList.add("hidden"),9000);
  }
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}
function closeBook(){
  const overlay=document.getElementById("readerOverlay");
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden","true");
  document.getElementById("bookFrame").src="about:blank";
  document.body.style.overflow="";
}
document.getElementById("closeReader").addEventListener("click",closeBook);
document.getElementById("readerOverlay").addEventListener("click",e=>{if(e.target.id==="readerOverlay")closeBook();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeBook();});
searchInput.addEventListener("input",e=>renderCatalog(e.target.value));
featured.forEach(b=>featuredGrid.appendChild(createBookCard({...b,category:b.category})));
renderCatalog();
