import PokemonCard from "./PokemonCard";
function PokemonDisplay({ pokemons, selectPokemon }) {
    return (
        <div
            className={`
    bg-green-100
    w-fit
    h-fit
    m-4
    p-10
    flex
    flex-wrap
    gap-6
    rounded-4xl
    grid-cols-4
    ${pokemons.length === 0 ? "justify-center" : ""}
    `}
        >
            {pokemons.length !== 0 ? (
                pokemons.map((pokemon) => {
                    return (
                        <PokemonCard
                            pokemon={pokemon}
                            selectPokemon={selectPokemon}
                        ></PokemonCard>
                    );
                })
            ) : (
                <h2
                    className="
        text-5xl
        font-bold
        "
                >
                    No Favorites
                </h2>
            )}
        </div>
    );
}

export default PokemonDisplay;
