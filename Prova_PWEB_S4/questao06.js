
let salarioBruto = 4200;
let aliquota = 0;
let imposto = 0;

if (salarioBruto <= 2000){
    aliquota = 0;

} else if (salarioBruto <= 3500 && salarioBruto >= 2001) {
    aliquota = 7.5;

} else if (salarioBruto <= 5000 && salarioBruto >= 3501){
    aliquota = 15;
} 
else {
    aliquota = 22.5;
}

imposto = (salarioBruto * aliquota)/100;

console.log("Salario bruto: R$ " + salarioBruto);
console.log("Aliquota: " + aliquota + "%");
console.log("Imposto: R$ " + imposto);