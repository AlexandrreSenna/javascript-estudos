const tarefas = [
  { titulo: 'Estudar', concluida: false },
  { titulo: 'Treinar', concluida: false }
];

tarefas.push({titulo: 'Correr', concluida: false });

tarefas[1].concluida = true;

for (let i = 0; i < tarefas.length; i++) {
  let marca;

  if (tarefas[i].concluida === true) {
    marca = '[x]';
  } else {
    marca = '[ ]';
  }

  console.log(`${i + 1} - ${marca} ${tarefas[i].titulo}`);
}



