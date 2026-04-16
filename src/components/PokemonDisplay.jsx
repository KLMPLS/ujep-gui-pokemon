import PokemonCard from "./PokemonCard"

function PokemonDisplay(props){
    if (props.isLoading) {
        return (
            <div className="bg-green-500 m-4 p-10 rounded-4xl">
                <h2 className="text-2xl font-bold">
                    Loading ...
                </h2>
            </div>
        )
    }

    const filteredPokemons = props.pokemons.filter((pokemon)=>{
        return pokemon.name.toLowerCase().includes(props.search.toLowerCase())
    })
    return <div className="flex flex-wrap gap-4 bg-yellow-200 justify-evenly rounded-4xl m-4">
        {filteredPokemons.map((poke)=>{
            return <PokemonCard pokemon={poke}
                selectPokemon={props.selectPokemon}
            ></PokemonCard>
        })}
    </div>
}
export default PokemonDisplay