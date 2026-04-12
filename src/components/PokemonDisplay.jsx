import PokemonCard from "./PokemonCard";
function PokemonDisplay(props) {
    if (props.isLoading) {
        return (
            <div className="bg-green-100 m-4 p-10 rounded-4xl">
                <h2 className="text-2xl font-bold">Loading...</h2>
            </div>
        );
    }

    function filterPokemons(pokemons) {
        const query = (props.searchValue ?? "").toLowerCase();
        return (pokemons || []).filter((pokemon) =>
            pokemon.name.toLowerCase().includes(query)
        );
    }

    const filteredPokemons = filterPokemons(props.pokemons);
    if (filteredPokemons.length === 0) {
        return (
            <div className="bg-green-100 m-4 p-10 rounded-4xl">
                <h2 className="text-2xl font-bold">{props.emptyLabel ?? "No Pokemons Found"}</h2>
            </div>
        );
    }

    return (
        <div className="bg-green-100 m-4 p-4 flex flex-wrap gap-4 justify-evenly rounded-4xl">
            {filteredPokemons.map((pokemon) => (
                <PokemonCard
                    key={pokemon.id}
                    pokemon={pokemon}
                    selectPokemon={props.selectPokemon}
                />
            ))}
        </div>
    );
}

export default PokemonDisplay;
