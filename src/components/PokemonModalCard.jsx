const PokemonModalCard = ({
    pokemon,
    onToggleFavorite,
    isFavorite,
    isLoading,
    onClose,
}) => {
    if (!pokemon) return null;

    console.log("Pokemon", pokemon);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-md">
            <div className="absolute " onClick={onClose}>
                <div
                    className="relative bg-amber-100 p-4 rounded-lg"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button onClick={onClose}>✕</button>

                    <button
                        onClick={() => onToggleFavorite(pokemon)}
                        className={`mt-4 px-4 py-2 rounded ${
                            isFavorite ? "bg-red-400" : "bg-yellow-400"
                        }`}
                    >
                        {isFavorite
                            ? "Remove from favorites"
                            : "Add to favorites"}
                    </button>

                    {isLoading && <p>Loading...</p>}
                    {pokemon && !isLoading && (
                        <div>
                            <h2>{pokemon.name}</h2>
                            <img
                                src={
                                    pokemon.sprites.other?.["official-artwork"]
                                        ?.front_default
                                }
                                alt={pokemon.name}
                            />
                            <div>
                                <p>HP: {pokemon.stats[0].base_stat}</p>
                                <p>Attack: {pokemon.stats[1].base_stat}</p>
                                <p>Defense: {pokemon.stats[2].base_stat}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PokemonModalCard;
