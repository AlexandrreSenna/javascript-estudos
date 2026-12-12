const peso = 200;
const altura = 1.75;
const imc = peso / (altura*altura);

if ( imc < 18.5) {
    console.log(`Abaixo do peso ${imc.toFixed(2)}`);
} else if ( imc > 18.5 && imc < 25) {
    console.log(`Peso normal ${imc.toFixed(2)}`);
} else if ( imc > 25 && imc < 30) {
    console.log(`Sobrepeso ${imc.toFixed(2)}`);
} else {
    console.log(`Obesidade ${imc.toFixed(2)}`);
}
