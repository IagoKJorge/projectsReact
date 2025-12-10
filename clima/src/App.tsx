import { useState, type FormEvent } from "react";
import "./App.css";

interface ClimaData {
  cidade: string;
  pais: string;
  temperatura: number;
  sensacao: number;
  minima: number;
  maxima: number;
  condicao: string;
  umidade: number;
  vento: number;
  icone: string;
}

function App() {
  const [clima, setClima] = useState<ClimaData | null>(null);
  const [city, setCity] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  async function getClimaDetalhado(cidade: string): Promise<ClimaData | null> {
    const apiKey = "e92e767bfebd38e3257e83c9114b344f";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      cidade
    )}&appid=${apiKey}&units=metric&lang=pt_br`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod === 200) {
        return {
          cidade: data.name,
          pais: data.sys.country,
          temperatura: Math.round(data.main.temp),
          sensacao: Math.round(data.main.feels_like),
          minima: Math.round(data.main.temp_min),
          maxima: Math.round(data.main.temp_max),
          condicao: data.weather[0].description,
          umidade: data.main.humidity,
          vento: data.wind.speed,
          icone: data.weather[0].icon,
        };
      } else {
        throw new Error(`Cidade não encontrada: ${data.message}`);
      }
    } catch (error) {
      console.error("Erro ao buscar clima:", error);
      throw error;
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setClima(null);

    try {
      const climaData = await getClimaDetalhado(city);
      if (climaData) {
        setClima(climaData);
      }
    } catch (error) {
      setError("Cidade não encontrada. Tente novamente.");
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 flex items-center justify-center">
      <div className="w-full max-w-lg">
        {/* Card Principal */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
          
          {/* Header com Logo */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4 4 0 003 15z" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">
              Clima Agora
            </h1>
            <p className="text-white/80 text-lg">
              Descubra o clima em qualquer cidade
            </p>
          </div>

          {/* Formulário de Pesquisa */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label htmlFor="city" className="block text-white font-medium text-sm">
                Nome da cidade
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ex: São Paulo, Rio de Janeiro..."
                  className="w-full px-5 py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 pr-14"
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/70">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Botão de Pesquisa */}
            <button
              type="submit"
              disabled={!city.trim() || loading}
              className="w-full bg-white text-blue-600 hover:bg-blue-50 disabled:bg-white/50 disabled:text-blue-400 disabled:cursor-not-allowed font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-500"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  Buscando...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Ver Clima
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
              )}
            </button>
          </form>

          {/* Mensagem de Erro */}
          {error && (
            <div className="mt-4 p-3 bg-red-500/20 border border-red-400/30 rounded-xl">
              <p className="text-red-100 text-center text-sm">{error}</p>
            </div>
          )}

          {/* Dica */}
          <div className="mt-8 p-4 bg-white/10 rounded-2xl border border-white/20">
            <p className="text-white/90 text-center text-sm flex items-center justify-center gap-2">
              <span className="text-lg">💡</span>
              Digite o nome da cidade e descubra a previsão do tempo
            </p>
          </div>

          {/* Resultado do Clima */}
          {clima && (
            <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 animate-fade-in">
              <div className="text-center text-white">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <h2 className="text-2xl font-bold">{clima.cidade}</h2>
                  <span className="text-white/70">•</span>
                  <span className="text-white/80">{clima.pais}</span>
                </div>
                
                <div className="flex items-center justify-center gap-6 mb-6">
                  <img 
                    src={`https://openweathermap.org/img/wn/${clima.icone}@2x.png`} 
                    alt={clima.condicao}
                    className="w-16 h-16"
                  />
                  <div className="text-5xl font-light">{clima.temperatura}°C</div>
                </div>
                
                <p className="text-xl mb-4 capitalize">{clima.condicao}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div>Sensação: {clima.sensacao}°C</div>
                  <div>Vento: {clima.vento} km/h</div>
                  <div>Mínima: {clima.minima}°C</div>
                  <div>Máxima: {clima.maxima}°C</div>
                </div>
                
                <div className="text-center">
                  <div>Umidade: {clima.umidade}%</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  
}

export default App;