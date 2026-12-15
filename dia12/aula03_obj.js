const pessoa = { nome: "Ana", idade: 20 };

console.log(pessoa.nome);        // Ana  (com ponto)
console.log(pessoa["idade"]);    // 20   (com colchetes)

pessoa.idade = 21;               // altera
pessoa.cidade = "Natal";         // cria um campo novo

const tarefas = [{ titulo: 'estudar', concluida: false }];
tarefas.push({titulo: 'treinar', concluida: false });

tarefas[0].concluida = true; // na posição 0 do array, vá ao campo concluida e coloque true

const aluno = { nome: 'Bia', nota: 7};

console.log(aluno.nota);

aluno.nota = 9;
aluno.turma = 'A';

console.log(aluno.nota);


const locais = { onde: 'Brasilia', data: 14, clima: 'nublado'};

console.log(locais.data);

locais.data = 15;  //alterar
locais.tempo = 'bom'; // adiocionar

console.log(locais.data, locais.tempo);
