const POKEMON_API_URL = "https://pokeapi.co/api/v2";

const fetchSelectedPokemon = async (pokemonName) => {
    try {
        const res = await fetch(`${POKEMON_API_URL}/pokemon/${pokemonName}`);
        return await res.json();
    } catch (error) {
        console.error(error);
    }
};

const fetchGenerationPokemons = async (generationId) => {
    let genPokemonsNames = [];
    try {
        const generationUrl = `${POKEMON_API_URL}/generation/${generationId}`;
        const res = await fetch(generationUrl);
        const data = await res.json();

        genPokemonsNames = data.pokemon_species.map((e) => e.name);
    } catch (error) {
        console.error(error);
    }

    const pokemonsRequests = genPokemonsNames.map((name) =>
        fetchSelectedPokemon(name),
    );
    return (await Promise.all(pokemonsRequests)).filter(Boolean);
};

export { fetchGenerationPokemons };
