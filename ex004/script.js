alert ("vamos la me fale dois numeros e falarei as operações deles")

let num1 = Number(prompt("Me fale o primeiro numero:"))
let num2 = Number(prompt("Me fale o primeiro numero:"))

let resul1 = num1 + num2
let resul2 = num1 - num2
let resul3 = num1 * num2
let resul4 = num1 / num2

let resulA1 = num2 + num1
let resulA2 = num2 - num1
let resulA3 = num2 * num1
let resulA4 = num2 / num1

alert(`Com esses numeros temos as seguintes operaçoes: \n${num1} + ${num2}=${resul1} \n${num1} - ${num2}=${resul2} \n${num1} X ${num2}=${resul3} \n${num1} / ${num2}=${resul4} \n\n${num2} + ${num1}=${resulA1} \n${num2} - ${num1}=${resulA2} \n${num2} X ${num1}=${resulA3} \n${num2} / ${num1}=${resulA4}`)