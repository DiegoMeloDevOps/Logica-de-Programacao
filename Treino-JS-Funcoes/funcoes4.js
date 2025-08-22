numero1 = parseInt(prompt("Digite 1 numero:"));
numero2 = parseInt(prompt("Digite 2 numero:"));
numero3 = parseInt(prompt("Digite 3 numero:"));

function media(n1,n2,n3){
    let resultado = (n1 + n2 + n3) /3  
    console.log(`A média desses numeros é: ${resultado}`)
}

media(numero1,numero2,numero3);

