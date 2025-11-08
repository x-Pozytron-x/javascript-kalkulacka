/*
 *  _____ _______         _                      _
 * |_   _|__   __|       | |                    | |
 *   | |    | |_ __   ___| |___      _____  _ __| | __  ___ ____
 *   | |    | | '_ \ / _ \ __\ \ /\ / / _ \| '__| |/ / / __|_  /
 *  _| |_   | | | | |  __/ |_ \ V  V / (_) | |  |   < | (__ / /
 * |_____|  |_|_| |_|\___|\__| \_/\_/ \___/|_|  |_|\_(_)___/___|
 *                   ___
 *                  |  _|___ ___ ___
 *                  |  _|  _| -_| -_|  LICENCE
 *                  |_| |_| |___|___|
 *
 * IT ZPRAVODAJSTVÍ  <>  PROGRAMOVÁNÍ  <>  HW A SW  <>  KOMUNITA
 *
 * Tento zdrojový kód pochází z IT sociální sítě WWW.ITNETWORK.CZ
 *
 * Můžete ho upravovat a používat jak chcete, musíte však zmínit
 * odkaz na http://www.itnetwork.cz
*/


function getValues() {
  const a = parseFloat(document.getElementById('a').value);
  const b = parseFloat(document.getElementById('b').value);
  return { a, b };
}
  
function add() {
  const { a, b } = getValues();
  document.getElementById('result').innerText = 'ADJUSTVýsledek: ' + (a + b);
}
  
function subtract() {
  const { a, b } = getValues();
  document.getElementById('result').innerText = 'ADJUSTVýsledek: ' + (a - b);
}

// Implementujte funkci násobení 

function multiply() {
  const { a, b } = getValues();
  document.getElementById('result').innerText = 'ADJUSTVýsledek: ' + (a * b);
}


// Implementujte funkci dělení

function divide() {
  const { a, b } = getValues();
  if (b === 0) {
    document.getElementById('result').innerText = 'Chyba: Nelze dělit nulou!';
  } else {
    document.getElementById('result').innerText = 'ADJUSTVýsledek: ' + (a / b);
  }
}

