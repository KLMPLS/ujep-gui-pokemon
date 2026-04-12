import { POKEMON_TYPE_COLORS } from "../consts/types";

function PokemonCard({ pokemon, selectPokemon }) {
    const artwork = pokemon.sprites.other?.["official-artwork"]?.front_default;

    return (
        <div
            onClick={() => {
                selectPokemon(pokemon);
            }}
            className={`
                flex flex-col justify-between
                w-96 h-96 p-6
                bg-emerald-200 rounded-4xl
                cursor-pointer
                transition-transform duration-200 ease-out
                hover:scale-105
                hover:bg-linear-to-br
                hover:from-red-200
                hover:to-green-400
                active:bg-emerald-100
            `}
        >
            <img
                src={artwork}
                alt={pokemon.name}
                loading="lazy"
                className="h-2/3 w-auto object-contain"
            />

            <p className="text-5xl font-bold text-center capitalize">
                {pokemon.name}
            </p>

            <div className="flex justify-center gap-2">
                {pokemon.types.map((typeInfo) => {
                    const typeClass =
                        POKEMON_TYPE_COLORS[typeInfo.type.name] ||
                        "bg-slate-200 text-black";
                    return (
                        <p
                            key={typeInfo.type.name}
                            className={`px-3 text-xl font-bold capitalize rounded-full ${typeClass}`}
                        >
                            {typeInfo.type.name}
                        </p>
                    );
                })}
            </div>
        </div>
    );
}

export default PokemonCard;
