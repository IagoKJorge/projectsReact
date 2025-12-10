import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const currencies = [
    { code: "USD", name: "Dólar Americano" },
    { code: "BRL", name: "Real Brasileiro" },
    { code: "EUR", name: "Euro" },
    { code: "JPY", name: "Iene Japonês" },
    { code: "GBP", name: "Libra Esterlina" },
    { code: "ARS", name: "Peso Argentino" },
    { code: "CAD", name: "Dólar Canadense" },
    { code: "AUD", name: "Dólar Australiano" },
    { code: "CHF", name: "Franco Suíço" },
    { code: "CLP", name: "Peso Chileno" },
    { code: "CNY", name: "Yuan Chinês" },
    { code: "BTC", name: "Bitcoin" },
    { code: "LTC", name: "Litecoin" },
    { code: "ETH", name: "Ethereum" },
    { code: "DOGE", name: "Dogecoin" },
    { code: "USDT", name: "Tether" },
  ];

  const [base, setBase] = useState("");
  const [quote, setQuote] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function convertCoins() {
    try {
      if (!base || !quote) return;
      if (base === quote) {
        setError("As moedas não podem ser iguais.");
        setResult(null);
        return;
      }

      const response = await fetch(
        `https://economia.awesomeapi.com.br/json/last/${base}-${quote}`
      );

      if (!response.ok) {
        throw new Error(
          `Erro ao buscar dados: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();
      const key = `${base}${quote}`;

      if (!data[key]) throw new Error(`Par de moedas ${base}-${quote} não encontrado.`);

      setResult(`1 ${base} = ${data[key].high} ${quote}`);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro desconhecido");
      setResult(null);
    }
  }

  
  useEffect(() => {
    if (base && quote && base !== quote) {
      convertCoins();
    }
  }, [base, quote]);

  return (
    <div>
      <h1>Conversor de Moedas</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          convertCoins();
        }}
      >
        <label>
          Base:
          <select value={base} onChange={(e) => setBase(e.target.value)}>
            <option value="">Selecione</option>
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Quote:
          <select value={quote} onChange={(e) => setQuote(e.target.value)}>
            <option value="">Selecione</option>
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      </form>

      {/* Mostra automaticamente o resultado */}
      {result && <output>{result}</output>}
      {error && <output style={{ color: "red" }}>{error}</output>}
    </div>
  );
}

export default App;
