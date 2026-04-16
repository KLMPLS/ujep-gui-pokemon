const API_URL = "https://pokeapi.co/api/v2/"

export const fetchPokemon = async (pokemonNmae) => {
    try {
        const res = await fetch(`${API_URL}/pokemon/${pokemonNmae}`)
        return await res.json()
    } catch (error) {
        console.log(error)
    }
}

export const fetchGenerationPekoemons = async (id) => {
    let pokemonsNames = []
    try {
        const url = `${API_URL}/generation/${id}`
        const respons = await fetch(url)
        const data = await respons.json()

        pokemonsNames = data.pokemon_species.map((e) => {
            return e.name
        })
    } catch (error) {
        console.log(error)
    }

    const pokemonRes = pokemonsNames.map((name) => fetchPokemon(name))

    return (await Promise.all(pokemonRes)).filter(Boolean)
} 