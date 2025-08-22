let n1 = parseInt(prompt("Digite um Numero: "));
let n2 = parseInt(prompt("Digite um outro Numero: "));

function maiorNumero(){
    let numero1 = n1
    let numero2 = n2

    if (numero1 > numero2){
        alert(`${numero1} é maior`);
    }else if (numero2 > numero1){
        alert(`${numero2} é maior`);
    }else{
        alert(`Numeros iguais`);
    }
}


maiorNumero(n1,n2);

