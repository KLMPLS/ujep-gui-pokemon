import PokemonCard from "./PokemonCard";
function PokemonDisplay({
    pokemons = [],
    selectPokemon,
    isLoading = true,
    emptyLabel = "No Pokemons",
}) {
    if (isLoading) {
        return (
            <div className="bg-green-100 m-4 p-10 rounded-4xl">
                <h2 className="text-2xl font-bold">Loading...</h2>
            </div>
        );
    }

    if (pokemons.length === 0) {
        return (
            <div className="bg-green-100 m-4 p-10 rounded-4xl">
                <h2 className="text-2xl font-bold">{emptyLabel}</h2>
            </div>
        );
    }

    return (
        <div className="bg-green-100 m-4  p-4 flex flex-wrap gap-4 justify-evenly  rounded-4xl">
            {pokemons.map((pokemon) => (
                <PokemonCard
                    key={pokemon.id}
                    pokemon={pokemon}
                    selectPokemon={selectPokemon}
                />
            ))}
        </div>
    );
}

export default PokemonDisplay;
