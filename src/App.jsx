import { useState } from "react";
import "./App.css";

import PokemonModalCard from "./components/PokemonModalCard";

function App() {
    const [selectedPokemon, setSelectedPokemon] = useState(null);
    const [selectedPokemonDetails, setSelectedPokemonDetails] = useState(null);
    const [isLoadingSelectedPokemon, setIsLoadingPokemon] = useState(false);

    let pokemons = [];

    const fetchAllPokemons = async (
        url = "https://pokeapi.co/api/v2/pokemon?limit=20",
    ) => {
        const res = await fetch(url);
        const data = await res.json();

        const detailRequests = data.results.map((pokemon) =>
            fetch(pokemon.url).then((res) => res.json()),
        );
        const details = await Promise.all(detailRequests);

        return details;
    };

    fetchAllPokemons().then((d) => {
        pokemons = d;
    });

    const fetchSelectedPokemon = async (pokemon) => {
        setSelectedPokemon(pokemon);
        setIsLoadingPokemon(true);

        try {
            const res = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${pokemon.name}`,
            );

            const data = await res.json();
            console.log("Fetched Pokemon", data);

            setSelectedPokemonDetails(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoadingPokemon(false);
        }
    };

    return (
        <>
            <button onClick={() => fetchSelectedPokemon(pokemons[5])}>
                Set Selected Pokemon
            </button>
            {selectedPokemon && (
                <PokemonModalCard
                    pokemon={selectedPokemonDetails}
                    isLoading={isLoadingSelectedPokemon}
                    onClose={() => setSelectedPokemon(null)}
                />
            )}
        </>
    );
}

export default App;
