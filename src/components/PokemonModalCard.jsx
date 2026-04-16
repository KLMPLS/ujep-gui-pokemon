const PokemonModalCard = ({
    pokemon,
    onClose,
    isFavorite,
    onToggleFavorite,
}) => {
    if (!pokemon) return null

    return (
        <div onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm"
        >
            <div onClick={(e) => e.stopPropagation()}
                className="relative bg-amber-50 p-4 rounded-4xl"
                >
                    <h2 className="text-3xl font-bold capitalize text-slate-900 mb-4  ">
                        {pokemon.name}
                    </h2>

                    <div className="flex justify-center mb-6">
                        <img src={
                            pokemon.sprites.other?.["official-artwork"]?.front_default
                        } 
                        className="h-88 w-88"
                        alt="" />
                        
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-6 p-4">
                        <div className="text-center text-xl font-bold text-slate-700">
                            <p>
                                {pokemon.stats[0].stat.name.toUpperCase()}
                            </p>
                            {pokemon.stats[0].base_stat}
                        </div>
                        <div className="text-center text-xl font-bold text-slate-700">
                            <p>
                                {pokemon.stats[1].stat.name.toUpperCase()}
                            </p>
                            {pokemon.stats[1].base_stat}
                        </div>
                        <div className="text-center text-xl font-bold text-slate-700">
                            <p>
                                {pokemon.stats[2].stat.name.toUpperCase()}
                            </p>
                            {pokemon.stats[2].base_stat}
                        </div>
                    </div>

                    <button
                        onClick={() => onToggleFavorite(pokemon)}
                        className={`w-full py-3
                            ${isFavorite
                                ? "bg-red-600"
                                : "bg-amber-100"
                            }`
                        }
                        >
                        {isFavorite ? "Remove" : "Add to favorite"}
                    </button>

            </div>
        </div>
    )
}

export default PokemonModalCard