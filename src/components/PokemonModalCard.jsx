const PokemonModalCard = ({
    pokemon,
    onToggleFavorite,
    isFavorite,
    onClose,
}) => {
    if (!pokemon) return null;
    console.log("PokemonModalCard", pokemon);
    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-sm"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative bg-amber-100 rounded-2xl p-6"
            >
                <button
                    onClick={onClose}
                    className="absolute cursor-pointer top-4 right-4 text-2xl text-slate-500 hover:text-slate-800 transition-colors p-1"
                >
                    ✕
                </button>

                <h2 className="text-3xl font-bold capitalize text-slate-900 mb-4">
                    {pokemon.name}
                </h2>

                <div className="flex justify-center mb-6">
                    <img
                        src={
                            pokemon.sprites.other?.["official-artwork"]
                                ?.front_default
                        }
                        alt={pokemon.name}
                        className="h-88 w-88 object-contain"
                    />
                </div>

                <div className="grid grid-cols-3 gap-3 mb-6 p-4">
                    <div className="text-center text-xl font-bold text-slate-700">
                        <p>{pokemon.stats[0].stat.name.toUpperCase()}</p>
                        {pokemon.stats[0].base_stat}
                    </div>
                    <div className="text-center text-xl font-bold text-slate-700">
                        <p>{pokemon.stats[1].stat.name.toUpperCase()}</p>
                        {pokemon.stats[1].base_stat}
                    </div>
                    <div className="text-center text-xl font-bold text-slate-700">
                        <p>{pokemon.stats[2].stat.name.toUpperCase()}</p>
                        {pokemon.stats[2].base_stat}
                    </div>
                </div>

                <button
                    onClick={() => onToggleFavorite(pokemon)}
                    className={`w-full py-3 rounded-lg font-bold text-lg cursor-pointer ${
                        isFavorite
                            ? "bg-red-600 hover:bg-red-700 text-white "
                            : "bg-amber-400 hover:bg-amber-500 text-slate-900"
                    }`}
                >
                    {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                </button>
            </div>
        </div>
    );
};

export default PokemonModalCard;
