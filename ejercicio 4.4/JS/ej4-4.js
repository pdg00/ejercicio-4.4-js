function calc(valor) {
  let result;

  let x = document.getElementById("num1").value;
  let y = document.getElementById("num2").value;

  switch (valor) {
    case 0:
      result = Number(x) + Number(y);
      break;

    case 1:
      result = Number(x) - Number(y);
      break;

    case 2:
      result = Number(x) * Number(y);
      break;

    case 3:
      result = Number(x) / Number(y);
      break;
  }

  document.getElementById("output").innerHTML = result;
}
