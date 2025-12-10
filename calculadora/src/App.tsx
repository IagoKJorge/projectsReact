import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [calc, setCalc] = useState({
    a: "",
    b: "",
    operator: "",
  });

  const handleResult = () => {
    if (!calc.a || !calc.b || !calc.operator) return;

    if (calc.a && calc.b && calc.operator) {
      const a = parseFloat(calc.a);
      const b = parseFloat(calc.b);
      let result = 0;

      switch (calc.operator) {
        case "+":
          result = a + b;
          break;
        case "-":
          result = a - b;
          break;
        case "×":
          result = a * b;
          break;
        case "÷":
          if (b === 0) {
            alert("Erro: Divisão por zero");
            setDisplay("0");
            setCalc({ a: "", b: "", operator: "" });
            return;
          }
          result = a / b;
          break;
        default:
          break;
      }

      setDisplay(result.toString());
      setCalc({ a: result.toString(), b: "", operator: "" });
    } else {
      alert("Erro na operação");
      setDisplay("0");
    }
  };

  const handleDisplay = (e: React.MouseEvent<HTMLButtonElement>) => {
    const value = e.currentTarget.textContent;
    if (!value) return;

    if (value === "0") {
      if (!calc.a) {
        alert("Número não pode começar com 0");
        return;
      }
    }

    if (["+", "-", "×", "÷"].includes(value)) {
      if (calc.operator) {
        alert("Operador já selecionado");
        return;
      }

      if (!calc.a) {
        setCalc({ a: "0", b: "", operator: value });
        setDisplay("0" + value);
        return;
      }

      setCalc((prev) => ({ ...prev, operator: value }));
      setDisplay((prev) => prev + value);
      return;
    }

    if (value === ".") {
      if (!calc.a) {
        alert("Digite um número antes do ponto flutuante!");
        return;
      }

      if (calc.a && calc.a.includes(".")) {
        alert("Número já possui ponto flutuante!");
        return;
      }

      if (calc.a && !calc.operator && !calc.a.includes(".")) {
        setCalc((prev) => ({ ...prev, a: prev.a + value }));
        setDisplay((prev) => prev + value);
        return;
      }

      if (calc.a && calc.operator && !calc.b) {
        alert("Digite um número antes do ponto flutuante!");
        return;
      }

      if (calc.b && calc.b.includes(".")) {
        alert("Número já possui ponto flutuante!");
        return;
      }
      if (calc.b && !calc.b.includes(".")) {
        setCalc((prev) => ({ ...prev, b: prev.b + value }));
        setDisplay((prev) => prev + value);
        return;
      }
    }

    if (!calc.operator) {
      if (calc.a.length >= 10) {
        alert("Número máximo de dígitos atingido (10)");
        return;
      }
      setCalc((prev) => ({ ...prev, a: prev.a + value }));
      setDisplay((prev) => (prev === "0" ? value : prev + value));
    }

    if (calc.operator) {
      if (calc.b.length >= 10) {
        alert("Número máximo de dígitos atingido (10)");
        return;
      }
      setCalc((prev) => ({ ...prev, b: prev.b + value }));
      setDisplay((prev) => prev + value);
    }

  };

  const handleDelete = () => {
    if (display.length === 1) return;
    const lastChar = display.slice(-1);
    setDisplay(display.slice(0, -1));
    console.log(calc);
    console.log(lastChar);
    console.log(display);

    if (["+", "-", "×", "÷"].includes(lastChar)) {
      setCalc((prev) => ({ ...prev, operator: "" }));
      return;
    }

    if (calc.operator) {
      setCalc((prev) => ({ ...prev, b: prev.b.slice(0, -1) }));
    }

    if (!calc.operator) {
      setCalc((prev) => ({ ...prev, a: prev.a.slice(0, -1) }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center p-4">
      <div className="max-w-sm w-full">
        {/* Display da calculadora */}

        <div className="bg-gray-900 rounded-t-2xl p-6 mb-1 shadow-2xl">
          <div className="text-white text-right text-4xl font-light mt-2">
            {display}
          </div>
        </div>

        {/* Teclado da calculadora */}
        <div className="bg-gray-800 rounded-2xl p-4 shadow-2xl">
          <div className="grid grid-cols-4 gap-3">
            {/* Primeira linha */}
            <button
              className="col-span-2 bg-red-500 hover:bg-red-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg"
              onClick={() => {
                setDisplay("0");
                setCalc({ a: "", b: "", operator: "" });
              }}
            >
              AC
            </button>
            <button
              className="bg-gray-700 hover:bg-gray-600 text-gray-300 font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg"
              onClick={handleDelete}
            >
              ⌫
            </button>
            <button
              onClick={handleDisplay}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg"
            >
              ÷
            </button>

            {/* Segunda linha */}
            <button
              onClick={handleDisplay}
              className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg text-xl"
            >
              7
            </button>
            <button
              onClick={handleDisplay}
              className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg text-xl"
            >
              8
            </button>
            <button
              onClick={handleDisplay}
              className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg text-xl"
            >
              9
            </button>
            <button
              onClick={handleDisplay}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg"
            >
              ×
            </button>

            {/* Terceira linha */}
            <button
              onClick={handleDisplay}
              className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg text-xl"
            >
              4
            </button>
            <button
              onClick={handleDisplay}
              className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg text-xl"
            >
              5
            </button>
            <button
              onClick={handleDisplay}
              className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg text-xl"
            >
              6
            </button>
            <button
              onClick={handleDisplay}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg"
            >
              -
            </button>

            {/* Quarta linha */}
            <button
              onClick={handleDisplay}
              className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg text-xl"
            >
              1
            </button>
            <button
              onClick={handleDisplay}
              className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg text-xl"
            >
              2
            </button>
            <button
              onClick={handleDisplay}
              className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg text-xl"
            >
              3
            </button>
            <button
              onClick={handleDisplay}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg"
            >
              +
            </button>

            {/* Quinta linha */}
            <button
              onClick={handleDisplay}
              className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg text-xl"
            >
              0
            </button>
            <button
              onClick={handleDisplay}
              className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg"
            >
              .
            </button>
            <button
              className="col-span-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg"
              onClick={handleResult}
            >
              =
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
