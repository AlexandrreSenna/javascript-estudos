const pessoa = { nome: 'Alexandre', idade: 19, cidade: 'Brasília'};

pessoa.idade = pessoa.idade + 1;
pessoa.email = 'teste@gmail.com';

console.log(`${pessoa.nome} tem ${pessoa.idade} anos, vive em ${pessoa.cidade} e o seu email é ${pessoa.email}`);
