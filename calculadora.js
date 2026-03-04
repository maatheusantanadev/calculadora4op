(function () {
    
      let display = "0";
      let previousValue = null;
      let operation = null;
      let resetNext = false;

   
      const displayEl = document.getElementById("displayValue");
      const operationEl = document.getElementById("operation");

      function updateDisplay() {
        displayEl.textContent = display;

        if (previousValue !== null && operation !== null) {
          const opSymbol =
            operation === "*" ? "\u00D7" :
            operation === "/" ? "\u00F7" :
            operation === "-" ? "\u2212" :
            operation;
          operationEl.textContent = previousValue + " " + opSymbol;
        } else {
          operationEl.textContent = "";
        }

        document.querySelectorAll(".btn-operator").forEach(function (btn) {
          const op = btn.getAttribute("data-op");
          if (operation === op && resetNext) {
            btn.classList.add("active");
          } else {
            btn.classList.remove("active");
          }
        });
      }

      function handleNumber(num) {
        if (resetNext) {
          display = num;
          resetNext = false;
        } else {
          display = display === "0" ? num : display + num;
        }
        updateDisplay();
      }

      function handleDecimal() {
        if (resetNext) {
          display = "0.";
          resetNext = false;
          updateDisplay();
          return;
        }
        if (!display.includes(".")) {
          display = display + ".";
        }
        updateDisplay();
      }

      function calculate() {
        var prev = parseFloat(previousValue || "0");
        var current = parseFloat(display);
        var result;

        switch (operation) {
          case "+":
            result = prev + current;
            break;
          case "-":
            result = prev - current;
            break;
          case "*":
            result = prev * current;
            break;
          case "/":
            if (current === 0) return "Não é possível dividir por zero";
            result = prev / current;
            break;
          default:
            return display;
        }

        return parseFloat(result.toFixed(10)).toString();
      }

      function handleOperation(op) {
        if (previousValue !== null && operation !== null && !resetNext) {
          var result = calculate();
          display = result;
          previousValue = result;
        } else {
          previousValue = display;
        }
        operation = op;
        resetNext = true;
        updateDisplay();
      }

      function handleEquals() {
        if (previousValue === null || operation === null) return;
        var result = calculate();
        display = result;
        previousValue = null;
        operation = null;
        resetNext = true;
        updateDisplay();
      }

      function handleClear() {
        display = "0";
        previousValue = null;
        operation = null;
        resetNext = false;
        updateDisplay();
      }

      function handleToggleSign() {
        if (display === "0" || display === "Erro") return;
        display = display.charAt(0) === "-" ? display.slice(1) : "-" + display;
        updateDisplay();
      }

      function handlePercent() {
        var value = parseFloat(display);
        if (isNaN(value)) return;
        display = (value / 100).toString();
        updateDisplay();
      }


      document.querySelector(".buttons").addEventListener("click", function (e) {
        var btn = e.target.closest(".btn");
        if (!btn) return;

        var action = btn.getAttribute("data-action");

        switch (action) {
          case "number":
            handleNumber(btn.getAttribute("data-num"));
            break;
          case "decimal":
            handleDecimal();
            break;
          case "operator":
            handleOperation(btn.getAttribute("data-op"));
            break;
          case "equals":
            handleEquals();
            break;
          case "clear":
            handleClear();
            break;
          case "toggle-sign":
            handleToggleSign();
            break;
          case "percent":
            handlePercent();
            break;
        }
      });

      document.addEventListener("keydown", function (e) {
        if (e.key >= "0" && e.key <= "9") {
          handleNumber(e.key);
        } else if (e.key === ".") {
          handleDecimal();
        } else if (e.key === "+") {
          handleOperation("+");
        } else if (e.key === "-") {
          handleOperation("-");
        } else if (e.key === "*") {
          handleOperation("*");
        } else if (e.key === "/") {
          e.preventDefault();
          handleOperation("/");
        } else if (e.key === "Enter" || e.key === "=") {
          handleEquals();
        } else if (e.key === "Escape" || e.key === "c" || e.key === "C") {
          handleClear();
        } else if (e.key === "%") {
          handlePercent();
        } else if (e.key === "Backspace") {
          if (display.length > 1) {
            display = display.slice(0, -1);
          } else {
            display = "0";
          }
          updateDisplay();
        }
      });
    })();