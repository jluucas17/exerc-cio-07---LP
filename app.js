let n1 = parseInt(prompt("Digite o valor 1: "));
let n2 = parseInt(prompt("Digite o valor 2: "));
let resposta = n1*n2;

document.getElementById("saida").innerHTML =`
A multiplicacao dos numeros: ${n1} X ${n2} = ${resposta}
`;