const libros = [
    { id: 1, titulo: 'The Women', autor: 'Kristin Hannah', anio: 2024, color: 'pink', desc: 'Retrato íntimo de mujeres en tiempos de guerra.' },
    { id: 2, titulo: 'Hábitos Atómicos', autor: 'James Clear', anio: 2018, color: 'green', desc: 'Pequeños hábitos, grandes cambios.' },
    { id: 3, titulo: 'Alas de Sangre', autor: 'Rebecca Yarros', anio: 2023, color: 'purple', desc: 'Fantasía, romance y dragones.' }
];

let prestamos = [];
let filtro = '';

function actualizarStats() {
    document.getElementById('total').textContent = libros.length;
    document.getElementById('prest').textContent = prestamos.length;
    document.getElementById('disp').textContent = libros.length - prestamos.length;
}

function renderCatalogo() {
    const cont = document.getElementById('listaCatalogo');
    cont.innerHTML = '';

    libros
        .filter(l => !prestamos.includes(l.id))
        .filter(l => l.titulo.toLowerCase().includes(filtro) || l.autor.toLowerCase().includes(filtro) || l.anio.toString().includes(filtro))
        .forEach(libro => {
            cont.innerHTML += `
          <div class="book">
            <div class="cover ${libro.color}">📖</div>
            <h3>${libro.titulo}</h3>
            <small>${libro.autor}</small>
            <p>${libro.desc}</p>
            <div class="book-footer">
              <small>${libro.anio}</small>
              <button onclick="prestar(${libro.id})">Prestar</button>
            </div>
          </div>`;
        });

    actualizarStats();
}

function renderPrestamos() {
    const cont = document.getElementById('listaPrestamos');
    cont.innerHTML = '';

    prestamos.forEach(id => {
        const libro = libros.find(l => l.id === id);
        cont.innerHTML += `
        <div class="book">
          <div class="cover ${libro.color}">📕</div>
          <h3>${libro.titulo}</h3>
          <small>${libro.autor}</small>
          <p>${libro.desc}</p>
          <div class="book-footer">
            <button onclick="devolver(${libro.id})">Devolver</button>
          </div>
        </div>`;
    });

    actualizarStats();
}

function prestar(id) {
    prestamos.push(id);
    renderCatalogo();
    renderPrestamos();
    mostrarPrestamos();
}

function devolver(id) {
    prestamos = prestamos.filter(p => p !== id);
    renderCatalogo();
    renderPrestamos();
    mostrarCatalogo();
}

function buscar() {
    filtro = document.getElementById('buscador').value.toLowerCase();
    renderCatalogo();
}

function mostrarCatalogo() {
    document.getElementById('catalogo').classList.remove('hidden');
    document.getElementById('prestamos').classList.add('hidden');
}

function mostrarPrestamos() {
    document.getElementById('catalogo').classList.add('hidden');
    document.getElementById('prestamos').classList.remove('hidden');
}

renderCatalogo();