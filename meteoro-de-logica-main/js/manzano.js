function ex001() {
  alert("vamos calcular Fahrenheit")
  let g = prompt("Quantos graus seriam?")
  alert("calculando...")
  const resul = ((g * 1.8) + 32) .toFixed(2)
  alert(`${g} graus em Fahrenheit é ${resul}`)
}

function ex002() {
  alert("vamos calcular Celsius")
  let f = prompt("Quantos Fahrenheit seriam?")
  alert("calculando...")
  const resulG = (((f - 32) * 5) / 9) .toFixed(2)
  alert(`${f} Fahrenheit em graus é ${resulG}`)
}

function ex003() {
  alert("vamos calcular o volume de uma lata")
  alert("Vamos coletar algumas informações ok?")
  let volL = prompt("Qual o Raio da lata?")
  let altL = prompt("Qual a Altura da lata?")
  alert("calculando...")
  const resulV = (((volL * volL) * 3.14) * altL) .toFixed(2)
  alert(`O volume da sua lata é ${resulV}cm³`)
}

function ex004() {
  alert("Quanto de gasolina?")
  alert("Vamos responder umas perguntas primeiro")
  let carG = prompt("Quanto seu carro faz por litro?")
  let km = prompt("Quantos quilômetros até o seu destino?")
  let temp = prompt("Quanto tempo será a viagem? (em minutos)")
  alert("calculando...")
  let litrosN = (km / carG) .toFixed(2)
  let velG = (km / (temp / 60)) .toFixed(2)
  alert(`Você vai precisar de ${litrosN} litros`)
  alert(`Sua velocidade média será ${velG} km/h`)
}

function ex005() {
  alert("vamos calcular sua prestação em atraso")
  let valor = prompt("Qual o valor da prestação?")
  let taxa = prompt("Qual a taxa de juros? (%)")
  let tempo = prompt("Quantos dias de atraso?")
  alert("calculando...")
  let prest = (Number(valor) + (valor * (taxa/100) * tempo)) .toFixed(2)
  alert(`O valor da prestação em atraso é R$ ${prest}`)
}

function ex006() {
  alert("vamos trocar os valores de A e B")
  let A = prompt("Digite o valor de A")
  let B = prompt("Digite o valor de B")
  alert("trocando valores...")
  let temp = A
  A = B
  B = temp
  alert(`Agora A vale ${A} e B vale ${B}`)
}

function ex007() {
  alert("vamos trabalhar com 4 números")
  let A = Number(prompt("Digite o valor de A"))
  let B = Number(prompt("Digite o valor de B"))
  let C = Number(prompt("Digite o valor de C"))
  let D = Number(prompt("Digite o valor de D"))
  alert("calculando...")

  let soma1 = A + B
  let soma2 = A + C
  let soma3 = A + D
  let soma4 = B + C
  let soma5 = B + D
  let soma6 = C + D

  let mult1 = A * B
  let mult2 = A * C
  let mult3 = A * D
  let mult4 = B * C
  let mult5 = B * D
  let mult6 = C * D

  alert(`Somas:
A+B=${soma1}
A+C=${soma2}
A+D=${soma3}
B+C=${soma4}
B+D=${soma5}
C+D=${soma6}

Multiplicações:
A×B=${mult1}
A×C=${mult2}
A×D=${mult3}
B×C=${mult4}
B×D=${mult5}
C×D=${mult6}`)
}

function ex008() {
  alert("vamos calcular o volume de uma caixa")
  let comp = prompt("Qual o comprimento?")
  let larg = prompt("Qual a largura?")
  let alt = prompt("Qual a altura?")
  alert("calculando...")
  let vol = (comp * larg * alt) .toFixed(2)
  alert(`O volume da caixa é ${vol}cm³`)
}

function ex009() {
  alert("vamos calcular (A - B) ao quadrado")
  let A = prompt("Digite A")
  let B = prompt("Digite B")
  alert("calculando...")
  let res = ((A - B) * (A - B)) .toFixed(2)
  alert(`O resultado de (A - B)² é ${res}`)
}

function ex010() {
  alert("vamos converter dólar para real")
  let cot = prompt("Qual a cotação do dólar?")
  let dol = prompt("Quantos dólares deseja converter?")
  alert("calculando...")
  let real = (cot * dol) .toFixed(2)
  alert(`${dol} dólares equivalem a R$ ${real}`)
}

function ex011() {
  alert("vamos converter real para dólar")
  let cot = prompt("Qual a cotação do dólar?")
  let reais = prompt("Quantos reais deseja converter?")
  alert("calculando...")
  let dolar = (reais / cot) .toFixed(2)
  alert(`R$ ${reais} equivalem a ${dolar} dólares`)
}

function ex012() {
  alert("vamos somar os quadrados de A, B e C")
  let A = prompt("Digite A")
  let B = prompt("Digite B")
  let C = prompt("Digite C")
  alert("calculando...")
  let soma = (A*A + B*B + C*C) .toFixed(2)
  alert(`A soma dos quadrados é ${soma}`)
}

function ex013() {
  alert("vamos calcular o quadrado da soma (A + B + C)")
  let A = prompt("Digite A")
  let B = prompt("Digite B")
  let C = prompt("Digite C")
  alert("calculando...")
  let res = ((Number(A) + Number(B) + Number(C)) ** 2) .toFixed(2)
  alert(`O quadrado da soma é ${res}`)
}

function ex014() {
  alert("vamos calcular o produto de A e C e a soma de B e D")
  let A = prompt("Digite A")
  let B = prompt("Digite B")
  let C = prompt("Digite C")
  let D = prompt("Digite D")
  alert("calculando...")
  let P = (A * C) .toFixed(2)
  let S = (Number(B) + Number(D)) .toFixed(2)
  alert(`Produto A×C = ${P}\nSoma B+D = ${S}`)
}

function ex015() {
  alert("vamos calcular seu novo salário")
  let SM = prompt("Qual o salário atual?")
  let PR = prompt("Qual o percentual de reajuste?")
  alert("calculando...")
  let NS = (Number(SM) + (SM * (PR/100))) .toFixed(2)
  alert(`Seu novo salário será R$ ${NS}`)
}

function ex016() {
  alert("vamos calcular percentuais da eleição")
  let A = Number(prompt("Votos do candidato A"))
  let B = Number(prompt("Votos do candidato B"))
  let C = Number(prompt("Votos do candidato C"))
  let N = Number(prompt("Votos nulos"))
  let Br = Number(prompt("Votos brancos"))
  alert("calculando...")
  let total = A + B + C + N + Br
  let pA = ((A / total) * 100).toFixed(2)
  let pB = ((B / total) * 100).toFixed(2)
  let pC = ((C / total) * 100).toFixed(2)
  let pN = ((N / total) * 100).toFixed(2)
  let pBr = ((Br / total) * 100).toFixed(2)
  alert(`Percentuais:
A = ${pA}%
B = ${pB}%
C = ${pC}%
Nulos = ${pN}%
Brancos = ${pBr}%`)
}

function ex017() {
  alert("vamos calcular a diferença do maior pelo menor")
  let A = Number(prompt("Digite o valor de A"))
  let B = Number(prompt("Digite o valor de B"))
  alert("calculando...")
  let maior = A > B ? A : B
  let menor = A < B ? A : B
  let dif = (maior - menor) .toFixed(2)
  alert(`A diferença é ${dif}`)
}

function ex018() {
  alert("vamos calcular o módulo do número")
  let N = Number(prompt("Digite um número"))
  alert("calculando...")
  if (N < 0) N = N * -1
  alert(`O módulo é ${N}`)
}

function ex019() {
  alert("vamos calcular a média de 4 notas")
  let n1 = Number(prompt("Nota 1"))
  let n2 = Number(prompt("Nota 2"))
  let n3 = Number(prompt("Nota 3"))
  let n4 = Number(prompt("Nota 4"))
  alert("calculando...")
  let media = ((n1+n2+n3+n4)/4).toFixed(2)
  if (media >= 5) {
    alert(`A média é ${media}\nAprovado`)
  } else {
    alert(`A média é ${media}\nReprovado`)
  }
}

function ex020() {
  alert("vamos calcular sua média com exame se precisar")
  let n1 = Number(prompt("Nota 1"))
  let n2 = Number(prompt("Nota 2"))
  let n3 = Number(prompt("Nota 3"))
  let n4 = Number(prompt("Nota 4"))
  alert("calculando...")
  let media = ((n1+n2+n3+n4)/4).toFixed(2)

  if (media >= 7) {
    alert(`Média ${media}\nAprovado direto`)
  } else {
    let exame = Number(prompt("Nota do exame"))
    let nova = ((Number(media) + exame) / 2).toFixed(2)
    if (nova >= 5) {
      alert(`Nova média ${nova}\nAprovado no exame`)
    } else {
      alert(`Nova média ${nova}\nReprovado`)
    }
  }
}

function ex021() {
  alert("vamos resolver uma equação do segundo grau")
  let a = Number(prompt("Digite o valor de a"))
  let b = Number(prompt("Digite o valor de b"))
  let c = Number(prompt("Digite o valor de c"))
  alert("calculando...")

  let delta = (b*b - 4*a*c)

  if (delta < 0) {
    alert(`Delta = ${delta}\nNão existem raízes reais`)
  } else {
    let x1 = ((-b + Math.sqrt(delta)) / (2*a)) .toFixed(2)
    let x2 = ((-b - Math.sqrt(delta)) / (2*a)) .toFixed(2)
    alert(`Delta = ${delta}\nX1 = ${x1}\nX2 = ${x2}`)
  }
}

function ex022() {
  alert("vamos ordenar três valores em ordem crescente")
  let A = Number(prompt("Digite o valor A"))
  let B = Number(prompt("Digite o valor B"))
  let C = Number(prompt("Digite o valor C"))

  alert("ordenando...")

  let arr = [A, B, C]
  arr.sort((a,b)=>a-b)

  alert(`Ordem crescente: ${arr[0]}, ${arr[1]}, ${arr[2]}`)
}

function ex023() {
  alert("vamos verificar quais números são divisíveis por 2 e 3")
  let n1 = Number(prompt("Número 1"))
  let n2 = Number(prompt("Número 2"))
  let n3 = Number(prompt("Número 3"))
  let n4 = Number(prompt("Número 4"))

  alert("verificando...")

  let saida = ""

  function teste(n) {
    if (n % 2 === 0 && n % 3 === 0) {
      return `${n} é divisível por 2 e 3\n`
    } else {
      return `${n} NÃO é divisível por 2 e 3\n`
    }
  }

  saida += teste(n1)
  saida += teste(n2)
  saida += teste(n3)
  saida += teste(n4)

  alert(saida)
}

function ex024() {
  alert("vamos descobrir o maior e o menor de 5 números")
  let n1 = Number(prompt("Número 1"))
  let n2 = Number(prompt("Número 2"))
  let n3 = Number(prompt("Número 3"))
  let n4 = Number(prompt("Número 4"))
  let n5 = Number(prompt("Número 5"))

  alert("calculando...")

  let arr = [n1, n2, n3, n4, n5]
  let maior = Math.max(...arr)
  let menor = Math.min(...arr)

  alert(`Maior = ${maior}\nMenor = ${menor}`)
}

function ex025() {
  alert("vamos dizer se o número é par ou ímpar")
  let n = Number(prompt("Digite um número"))
  alert("calculando...")

  if (n % 2 === 0) {
    alert(`${n} é PAR`)
  } else {
    alert(`${n} é ÍMPAR`)
  }
}

function ex026() {
  alert("vamos verificar se o número está entre 1 e 9")
  let n = Number(prompt("Digite um número"))
  alert("verificando...")

  if (n >= 1 && n <= 9) {
    alert("O número está dentro da faixa permitida")
  } else {
    alert("O número está fora da faixa permitida")
  }
}

function ex027() {
  alert("vamos mostrar o valor somente se ele não for maior que 3")
  let n = Number(prompt("Digite um número"))
  alert("verificando...")

  if (n <= 3) {
    alert(`O valor digitado foi ${n}`)
  } else {
    alert("Valor maior que 3 — nada será mostrado")
  }
}

function ex028() {
  alert("vamos gerar uma mensagem formal")
  let sexo = prompt("Digite seu sexo (M/F)").toUpperCase()
  alert("processando...")

  if (sexo === "M") {
    alert("Ilmo Sr.")
  } else if (sexo === "F") {
    alert("Ilma Sra.")
  } else {
    alert("Sexo inválido")
  }
}

function ex029() {
  alert("vamos gerar a tabuada de um número")
  let n = Number(prompt("Digite um número"))
  alert("calculando...")

  let msg = ""

  for (let i = 1; i <= 10; i++) {
    msg += `${n} × ${i} = ${n*i}\n`
  }

  alert(msg)
}

function ex030() {
  alert("vamos somar os números de 1 até 100")
  alert("calculando...")

  let soma = 0
  for (let i = 1; i <= 100; i++) {
    soma += i
  }

  alert(`A soma de 1 até 100 é ${soma}`)
}

function ex31() {
  let soma = 0;
  for (let i = 1; i <= 500; i++) {
    if (i % 2 === 0) soma += i;
  }
  alert("Somatório dos pares de 1 a 500: " + soma);
}

function ex32() {
  let impares = "";
  for (let i = 0; i <= 20; i++) {
    if (i % 2 !== 0) impares += i + " ";
  }
  alert("Ímpares de 0 a 20:\n" + impares);
}

function ex33() {
  let texto = "";
  let resultado = 1;
  for (let i = 0; i <= 15; i++) {
    if (i === 0) resultado = 1;
    else resultado *= 3;
    texto += `3^${i} = ${resultado}\n`;
  }
  alert(texto);
}

function ex34() {
  let base = Number(prompt("Informe a base:"));
  let expo = Number(prompt("Informe o expoente:"));
  let resultado = 1;

  for (let i = 1; i <= expo; i++) {
    resultado *= base;
  }

  alert(`${base} elevado a ${expo} = ${resultado}`);
}

function ex35() {
  let a = 1, b = 1;
  let texto = "1, 1";
  for (let i = 3; i <= 15; i++) {
    let c = a + b;
    texto += ", " + c;
    a = b;
    b = c;
  }
  alert("Fibonacci até o 15º termo:\n" + texto);
}

function ex36() {
  let texto = "";
  for (let c = 10; c <= 100; c += 10) {
    let f = (9 * c + 160) / 5;
    texto += `${c}°C = ${f}°F\n`;
  }
  alert(texto);
}

function ex37() {
  let soma = 0;
  for (let i = 1; i <= 10; i++) {
    soma += Number(prompt(`Digite o ${i}º valor:`));
  }
  let media = soma / 10;
  alert(`Soma = ${soma}\nMédia = ${media}`);
}

function ex38() {
  let soma = 0;
  let qtd = 0;
  for (let i = 50; i <= 70; i++) {
    if (i % 2 === 0) {
      soma += i;
      qtd++;
    }
  }
  let media = soma / qtd;
  alert(`Soma dos pares = ${soma}\nMédia = ${media}`);
}

function ex39() {
  let total = 0;

  while (true) {
    let nome = prompt("Nome do cômodo:");
    let largura = Number(prompt("Largura (m):"));
    let comprimento = Number(prompt("Comprimento (m):"));

    let area = largura * comprimento;
    total += area;

    alert(`Área do ${nome}: ${area} m²`);

    let cont = prompt("Deseja adicionar outro cômodo? (SIM/NAO)").toUpperCase();
    if (cont === "NAO") break;
  }

  alert("Área total da residência: " + total + " m²");
}

function ex40() {
  let maior = null;
  let menor = null;

  while (true) {
    let n = Number(prompt("Digite um número (negativo para parar):"));
    if (n < 0) break;

    if (maior === null || n > maior) maior = n;
    if (menor === null || n < menor) menor = n;
  }

  alert(`Maior valor: ${maior}\nMenor valor: ${menor}`);
}

function ex041() {
  alert("ex041");
}
function ex042() {
  alert("ex042");
}
function ex043() {
  alert("ex043");
}
function ex044() {
  alert("ex044");
}
function ex045() {
  alert("ex045");
}
function ex046() {
  alert("ex046");
}
function ex047() {
  alert("ex047");
}
function ex048() {
  alert("ex048");
}
function ex049() {
  alert("ex049");
}
function ex050() {
  alert("ex050");
}
function ex051() {
  alert("ex051");
}
function ex052() {
  alert("ex052");
}
function ex053() {
  alert("ex053");
}
function ex054() {
  alert("ex054");
}
function ex055() {
  alert("ex055");
}
function ex056() {
  alert("ex056");
}
function ex057() {
  alert("ex057");
}
function ex058() {
  alert("ex058");
}
function ex059() {
  alert("ex059");
}
function ex060() {
  alert("ex060");
}
function ex061() {
  alert("ex061");
}

const btns = document.querySelectorAll(".exercise");

btns.forEach((btn) => {
  const num = btn.querySelector(".letter").textContent.padStart(3, "0");
  btn.addEventListener("click", () => {
    const funcName = `ex${num}`;
    if (typeof window[funcName] === "function") {
      window[funcName]();
    } else {
      console.error(`Função ${funcName} não existe!`);
    }
  });
});
