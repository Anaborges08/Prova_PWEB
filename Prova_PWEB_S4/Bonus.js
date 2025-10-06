
let vendas = [
    { produto: "Notebook", preco: 2500, quantidade: 1 },
    { produto: "Mouse", preco: 80, quantidade: 10 },
    { produto: "Teclado", preco: 150, quantidade: 4 },
    { produto: "Cadeira Gamer", preco: 900, quantidade: 1 }
];

let totalGeral = 0; 

for (let item of vendas) {
    let valorTotal = item.preco * item.quantidade;
    let valorFinal = valorTotal;

    console.log("Produto: " + item.produto);
    console.log("Valor total: R$ " + valorTotal);

    if (valorTotal > 500) {
        let desconto = valorTotal * 0.10;
        valorFinal = valorTotal - desconto;
        console.log("Com desconto: R$ " + valorFinal);
    }

    console.log("----------------");

    totalGeral += valorFinal;
}

console.log("Total de vendas: R$ " + totalGeral);
