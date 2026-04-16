import { POKEMON_TYPE_COLORS } from "../consts/types"
function PokemonCard(props){
    return <div 
        onClick={() => {
            props.selectPokemon(props.pokemon)
        }}
    className="bg-blue-200 rounded-4xl m-3 
        hover:bg-linear-to-br
        hover:from-blue-300
        hover:to-blue-900
        transition-transform duration-200 ease-out
        hover:scale-102
        p-3
        ">
        <img
        className="w-96 h-96"
        src={props.pokemon.sprites.other?.["official-artwork"]?.front_default}
        alt={props.pokemon.name}
        loading="lazy"
        />
        <p className="text-center capitalize text-3xl font-bold">
            {props.pokemon.name}
        </p>
        <div className="flex justify-center gap-2">
            {props.pokemon.types.map((typeInfo)=>{
                const typeClass = POKEMON_TYPE_COLORS[typeInfo.type.name] || "bg-slate-200 text-black"
                return(
                    <p  
                        className={`px-3 py-1 text-xl font-bold capitalize rounded-full ${typeClass}`}
                    >
                        {typeInfo.type.name}
                    </p>
                )
            })}
        </div>
    </div>
}
export default PokemonCard