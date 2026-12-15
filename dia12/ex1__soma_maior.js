const numeros = [4, 9, 1, 7];
let soma = 0;
let maior = numeros[0];

for (const n of numeros){
    soma += n;

    if (n > maior){
        maior = n;
    }
}

/* como nao tem nenhuma exp para mexer na ordem geral do
array é necessario criar uma var para definir o maior
com isso ao realizar a soma dentro do for definimos que
caso no numero somado (n) seja > que o maior ([0]) ele
seja o novo maior, ate alguem tomar o seu posto */


console.log('Soma:', soma);
console.log('Maior:', maior);
