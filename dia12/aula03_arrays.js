const frutas = ['maça', 'banana', 'uva'];

console.log(frutas[0]);     // maça
console.log(frutas.length); // 3
frutas.push('pera');        // adiciona no final da lista
console.log(frutas.includes('uva'));  //true

for (const fruta of frutas){
    console.log(fruta);
}

const nomes = ['Alexandre', 'Bruno', 'Carlos'];

nomes.push('Danilo');

console.log(nomes[0]);                 // primeiro
console.log(nomes[nomes.length - 1]);  // último

for (const nome of nomes){
    console.log(nome);
}


/* 

Python	            JavaScript
lista = ["a", "b"]	const lista = ["a", "b"];
lista[0]	        lista[0]
len(lista)	        lista.length (sem parênteses)
lista.append(x)	    lista.push(x)
lista.pop()	        lista.pop() (tira o último)
"uva" in lista	    lista.includes("uva")
for item in lista:	for (const item of lista) { ... }

*/