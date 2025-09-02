const columnRanges = {
  B: [1, 15],
  I: [16, 30],
  N: [31, 45],
  G: [46, 60],
  O: [61, 75]
};

function generarNumerosUnicos(min, max, cantidad) {
  const numeros = new Set();
  while (numeros.size < cantidad) {
    const num = Math.floor(Math.random() * (max - min + 1)) + min;
    numeros.add(num);
  }
  return Array.from(numeros);
}

function crearCartonBingo() {
  const container = document.getElementById('bingo-container');
  const tabla = document.createElement('table');
  const letras = ['B', 'I', 'N', 'G', 'O'];

  // Encabezado BINGO
  const thead = document.createElement('thead');
  const encabezado = document.createElement('tr');
  letras.forEach(letra => {
    const th = document.createElement('th');
    th.textContent = letra;
    encabezado.appendChild(th);
  });
  thead.appendChild(encabezado);
  tabla.appendChild(thead);

  // Generar columnas
  const columnas = letras.map(letra => {
    const [min, max] = columnRanges[letra];
    return generarNumerosUnicos(min, max, 5);
  });

  // Crear cuerpo
  const tbody = document.createElement('tbody');
  for (let fila = 0; fila < 5; fila++) {
    const tr = document.createElement('tr');
    for (let col = 0; col < 5; col++) {
      const td = document.createElement('td');

      if (fila === 2 && col === 2) {
        td.textContent = '★';
        td.classList.add('free', 'selected');
      } else {
        td.textContent = columnas[col][fila];
        td.addEventListener('click', () => {
          td.classList.toggle('selected');
          verificarBingo();
        });
      }

      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }

  tabla.appendChild(tbody);
  container.appendChild(tabla);
}

function verificarBingo() {
  const tabla = document.querySelector('table');
  const filas = tabla.querySelectorAll('tbody tr');
  const bingoMessage = document.getElementById('bingo-message');

  // Verificar filas
  for (let fila of filas) {
    const celdas = Array.from(fila.children);
    const completa = celdas.every(td => td.classList.contains('selected') || td.classList.contains('free'));
    if (completa) {
      mostrarBingo();
      return;
    }
  }

  // Verificar columnas
  for (let col = 0; col < 5; col++) {
    let completa = true;
    for (let fila = 0; fila < 5; fila++) {
      const td = filas[fila].children[col];
      if (!td.classList.contains('selected') && !td.classList.contains('free')) {
        completa = false;
        break;
      }
    }
    if (completa) {
      mostrarBingo();
      return;
    }
  }

  // Verificar diagonal principal (↘)
  let diagonal1 = true;
  for (let i = 0; i < 5; i++) {
    const td = filas[i].children[i];
    if (!td.classList.contains('selected') && !td.classList.contains('free')) {
      diagonal1 = false;
      break;
    }
  }
  if (diagonal1) {
    mostrarBingo();
    return;
  }

  // Verificar diagonal secundaria (↙)
  let diagonal2 = true;
  for (let i = 0; i < 5; i++) {
    const td = filas[i].children[4 - i];
    if (!td.classList.contains('selected') && !td.classList.contains('free')) {
      diagonal2 = false;
      break;
    }
  }
  if (diagonal2) {
    mostrarBingo();
    return;
  }

  // Si no hay BINGO
  bingoMessage.textContent = '';
  bingoMessage.style.display = 'none';
}

function mostrarBingo() {
  const mensaje = document.getElementById('bingo-message');
  mensaje.textContent = '🎉 BINGO 🎉';
  mensaje.style.display = 'block';
}

window.onload = crearCartonBingo;
