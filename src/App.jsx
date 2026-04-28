import { useState, useEffect } from 'react';

// --- COMPONENTE DETTAGLIO ---
const CharacterDetail = ({ char, onBack }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Alive': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'Dead': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/50';
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-500">
      <button 
        onClick={onBack}
        className="group mb-8 flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-all font-medium"
      >
        <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
        Back to Multiverse
      </button>

      <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl border border-slate-700 p-4 md:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="w-full md:w-1/3">
            <div className="relative">
              <img 
                src={char.image} 
                alt={char.name} 
                className="w-full rounded-2xl shadow-2xl border-2 border-slate-700" 
              />
              <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full border backdrop-blur-md font-bold uppercase text-xs tracking-widest ${getStatusColor(char.status)}`}>
                {char.status}
              </div>
            </div>
          </div>

          <div className="w-full md:w-2/3">
            <h2 className="text-5xl font-black text-white mb-2 leading-tight">{char.name}</h2>
            <p className="text-cyan-400 text-lg mb-8 font-medium">{char.species} • {char.gender}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 border-y border-slate-700/50">
              <div className="space-y-1">
                <p className="text-slate-500 text-xs uppercase font-bold tracking-wider">Origin Location</p>
                <p className="text-white text-xl">{char.origin.name}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-500 text-xs uppercase font-bold tracking-wider">Current Location</p>
                <p className="text-white text-xl">{char.location.name}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-500 text-xs uppercase font-bold tracking-wider">Appearance Count</p>
                <p className="text-white text-xl">{char.episode.length} episodes</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-500 text-xs uppercase font-bold tracking-wider">Character ID</p>
                <p className="text-white text-xl">#{char.id}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- COMPONENTE CARD ---
const CharacterCard = ({ char, onClick }) => (
  <div 
    onClick={() => onClick(char)}
    className="bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 hover:border-cyan-400 transition-all duration-300 group cursor-pointer"
  >
    <div className="relative overflow-hidden">
      <img 
        src={char.image} 
        alt={char.name} 
        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" 
      />
    </div>
    <div className="p-5">
      <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
        {char.name}
      </h3>
      <p className="text-slate-400 text-sm italic">{char.species}</p>
    </div>
  </div>
);

// --- COMPONENTE PRINCIPALE ---
function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [selectedChar, setSelectedChar] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`);
        const data = await res.json();
        setCharacters(data.results);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page]);

  // Se un personaggio è selezionato, mostriamo solo il dettaglio
  if (selectedChar) {
    return (
      <div className="min-h-screen p-6 md:p-12">
        <CharacterDetail char={selectedChar} onBack={() => setSelectedChar(null)} />
      </div>
    );
  }

  // Altrimenti mostriamo la galleria principale
  return (
    <div className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto">
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-black mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent uppercase tracking-tighter">
          Rick & Morty Portal
        </h1>
        
        <div className="flex justify-center items-center gap-6 mb-8">
          <button 
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="px-6 py-2 bg-slate-800 border border-slate-700 rounded-full disabled:opacity-30 hover:bg-slate-700 hover:border-cyan-400 transition-all text-sm font-bold uppercase tracking-widest"
          >
            Prev
          </button>
          <span className="text-xl font-mono text-cyan-400">PAGE {page}</span>
          <button 
            onClick={() => setPage(p => p + 1)}
            className="px-6 py-2 bg-slate-800 border border-slate-700 rounded-full hover:bg-slate-700 hover:border-cyan-400 transition-all text-sm font-bold uppercase tracking-widest"
          >
            Next
          </button>
        </div>
      </header>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {characters.map(char => (
            <CharacterCard key={char.id} char={char} onClick={setSelectedChar} />
          ))}
        </div>
      )}

      <footer className="mt-20 py-8 border-t border-slate-800 text-center text-slate-500 text-xs tracking-widest uppercase">
        Built with React & Tailwind v4 • Multiverse Data API
      </footer>
    </div>
  );
}

export default App;