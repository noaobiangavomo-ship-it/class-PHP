
let courses = [];

const euros = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
const search = document.querySelector('#search');
const grid = document.querySelector('#courses');
const summary = document.querySelector('#summary');
const form = document.querySelector('#course-form');
const confirmation = document.querySelector('#confirmation');

const topics = document.querySelector('#topics');
function renderCourses() {
  const query = search.value.trim().toLocaleLowerCase('es');
  for (const button of topics.children) {
    const selected = query ? button.textContent.toLocaleLowerCase('es') === query : button === topics.firstElementChild;
    button.setAttribute('aria-pressed', String(selected));
  }
  const matches = courses.filter(course => course.name.toLocaleLowerCase('es').includes(query));
  grid.replaceChildren(...matches.map(course => {
    const card = document.createElement('article');
    card.className = 'course';
    const icon = document.createElement('span');
    icon.className = 'icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = course.icon;
    const title = document.createElement('h3');
    title.textContent = course.name;
    const description = document.createElement('p');
    description.textContent = course.description;
    const price = document.createElement('strong');
    price.className = 'price';
    price.textContent = euros.format(course.price);
    const cover = document.createElement('div');
    cover.className = 'course-image';
    const photo = document.createElement('img');
    photo.src = course.image;
    photo.alt = '';
    photo.loading = 'lazy';
    photo.addEventListener('error', () => photo.remove());
    cover.append(photo);
    if (!course.image) cover.append(icon);
    const content = document.createElement('div');
    content.className = 'course-content';
    content.append(title, description, price);
    card.append(cover, content);
    return card;
  }));
  summary.textContent = matches.length ? (matches.length === 1 ? '1 curso' : matches.length + ' cursos') : 'No se encontraron cursos con ese nombre.';
}

async function loadCourses() {
  summary.textContent = 'Cargando cursos…';
  try {
    const response = await fetch('/cursos');
    if (!response.ok) throw new Error('Error al cargar el catálogo');
    courses = await response.json();
  } catch {
    summary.textContent = 'No se pudo cargar el catálogo. Recarga la página para volver a intentarlo.';
    return;
  }

  for (const name of ['', ...courses.map(course => course.name)]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name || 'Todos los cursos';
    button.addEventListener('click', () => {
      search.value = name;
      renderCourses();
      document.querySelector('#catalogo').scrollIntoView();
      search.focus({ preventScroll: true });
    });
    topics.append(button);
  }
  search.addEventListener('input', renderCourses);
  renderCourses();
}

loadCourses();

const textFields = [form.elements.name, form.elements.description];
for (const field of textFields) {
  field.addEventListener('input', () => field.setCustomValidity(''));
}
form.addEventListener('submit', event => {
  event.preventDefault();
  for (const field of textFields) {
    field.setCustomValidity(field.value.trim() ? '' : 'Completa este campo.');
  }
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  confirmation.textContent = [
    'Datos del curso recibidos',
    'Nombre: ' + data.get('name').trim(),
    'Descripción: ' + data.get('description').trim(),
    'Precio: ' + euros.format(Number(data.get('price')))
  ].join('\n');
});
