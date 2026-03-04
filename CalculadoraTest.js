
document.body.insertAdjacentHTML("beforeend", `
  <div>
    <div id="operation"></div>
    <div id="displayValue">0</div>

    <div class="buttons">
      <button class="btn" data-action="number" data-num="5"></button>
      <button class="btn" data-action="number" data-num="3"></button>
      <button class="btn" data-action="number" data-num="9"></button>
      <button class="btn" data-action="number" data-num="4"></button>
      <button class="btn" data-action="number" data-num="6"></button>
      <button class="btn" data-action="number" data-num="7"></button>
      <button class="btn" data-action="number" data-num="8"></button>
      <button class="btn" data-action="number" data-num="2"></button>
      <button class="btn" data-action="number" data-num="0"></button>

      <button class="btn btn-operator" data-action="operator" data-op="+"></button>
      <button class="btn btn-operator" data-action="operator" data-op="-"></button>
      <button class="btn btn-operator" data-action="operator" data-op="*"></button>
      <button class="btn btn-operator" data-action="operator" data-op="/"></button>

      <button class="btn" data-action="equals"></button>
      <button class="btn" data-action="clear"></button>
      <button class="btn" data-action="percent"></button>
      <button class="btn" data-action="toggle-sign"></button>
    </div>
  </div>
`);



QUnit.module("Calculadora - Testes de Integração");

function clickButton(selector) {
  document.querySelector(selector).click();
}

function getDisplay() {
  return document.getElementById("displayValue").textContent;
}

function resetCalculator() {
  clickButton('[data-action="clear"]');
}



QUnit.test("Soma 5 + 3 = 8", function(assert) {
  resetCalculator();
  clickButton('[data-num="5"]');
  clickButton('[data-op="+"]');
  clickButton('[data-num="3"]');
  clickButton('[data-action="equals"]');
  assert.equal(getDisplay(), "8");
});

QUnit.test("Subtração 9 - 4 = 5", function(assert) {
  resetCalculator();
  clickButton('[data-num="9"]');
  clickButton('[data-op="-"]');
  clickButton('[data-num="4"]');
  clickButton('[data-action="equals"]');
  assert.equal(getDisplay(), "5");
});

QUnit.test("Multiplicação 6 * 7 = 42", function(assert) {
  resetCalculator();
  clickButton('[data-num="6"]');
  clickButton('[data-op="*"]');
  clickButton('[data-num="7"]');
  clickButton('[data-action="equals"]');
  assert.equal(getDisplay(), "42");
});

QUnit.test("Divisão por zero mostra Erro", function(assert) {
  resetCalculator();
  clickButton('[data-num="8"]');
  clickButton('[data-op="/"]');
  clickButton('[data-num="0"]');
  clickButton('[data-action="equals"]');
  assert.equal(getDisplay(), "Não é possível dividir por zero");
});