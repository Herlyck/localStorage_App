// Referencias a elementos del DOM
const formulario = document.getElementById('formulario');
const inputId = document.getElementById('nota-id');
const inputTitulo = document.getElementById('titulo');
const inputContenido = document.getElementById('contenido');
const btnGuardar = document.getElementById('btn-guardar');
const btnCancelar = document.getElementById('btn-cancelar');
const listaNotas = document.getElementById('lista-notas');

// Obtener notas desde LocalStorage (O un array vacío si no existe nada)
function obtenerNotas() {
  const notas = localStorage.getItem('notas');
  return notas ? JSON.parse(notas) : [];
}

// Guardar array de notas en LocalStorage
function guardarNotasEnStorage(notas) {
  localStorage.setItem('notas', JSON.stringify(notas));
}

// LEER y Renderizar notas en la interfaz
function mostrarNotas() {
  const notas = obtenerNotas();
  listaNotas.innerHTML = '';

  if (notas.length === 0) {
    listaNotas.innerHTML = '<p style="color: #888;">No hay notas guardadas.</p>';
    return;
  }

  notas.forEach(nota => {
    const div = document.createElement('div');
    div.className = 'tarjeta-nota';
    div.innerHTML = `
      <h3>${nota.titulo}</h3>
      <p>${nota.contenido}</p>
      <div class="acciones">
        <button class="btn-editar" onclick="prepararEdicion(${nota.id})">Editar</button>
        <button class="btn-eliminar" onclick="eliminarNota(${nota.id})">Eliminar</button>
      </div>
    `;
    listaNotas.appendChild(div);
  });
}

// GUARDAR / ACTUALIZAR información
formulario.addEventListener('submit', (e) => {
  e.preventDefault();

  const id = inputId.value;
  const titulo = inputTitulo.value.trim();
  const contenido = inputContenido.value.trim();

  if (!titulo || !contenido) return;

  let notas = obtenerNotas();

  if (id) {
    // ACTUALIZAR
    notas = notas.map(nota => {
      if (nota.id === Number(id)) {
        return { ...nota, titulo, contenido };
      }
      return nota;
    });
  } else {
    // GUARDAR (CREAR NUEVA)
    const nuevaNota = {
      id: Date.now(),
      titulo,
      contenido
    };
    notas.push(nuevaNota);
  }

  guardarNotasEnStorage(notas);
  resetearFormulario();
  mostrarNotas();
});

// Cargar los datos en el formulario para ACTUALIZAR
window.prepararEdicion = function(id) {
  const notas = obtenerNotas();
  const nota = notas.find(n => n.id === id);

  if (nota) {
    inputId.value = nota.id;
    inputTitulo.value = nota.titulo;
    inputContenido.value = nota.contenido;

    btnGuardar.textContent = 'Actualizar Nota';
    btnCancelar.classList.remove('oculto');
  }
};

// ELIMINAR información
window.eliminarNota = function(id) {
  let notas = obtenerNotas();
  notas = notas.filter(nota => nota.id !== id);
  
  guardarNotasEnStorage(notas);
  mostrarNotas();

  // Si se estaba editando la nota eliminada, reseteamos el formulario
  if (inputId.value == id) {
    resetearFormulario();
  }
};

// Cancelar edición
btnCancelar.addEventListener('click', resetearFormulario);

function resetearFormulario() {
  formulario.reset();
  inputId.value = '';
  btnGuardar.textContent = 'Guardar Nota';
  btnCancelar.classList.add('oculto');
}

// Carga inicial
mostrarNotas();