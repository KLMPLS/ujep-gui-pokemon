import "./App.css";

import { useState, useEffect } from "react";

import Button from "./components/Button";
import PokemonDisplay from "./components/PokemonDisplay";
import PokemonModalCard from "./components/PokemonModalCard";

import { SCREEN_VIEWS, NAV_BUTTONS } from "./consts/screens.js";

const POKEMON_API_URL = "https://pokeapi.co/api/v2/";

function App() {
    const navButtons = NAV_BUTTONS;

    const [currentScreen, setScreen] = useState(SCREEN_VIEWS.GENERATION_I);

    const [selectedPokemon, setSelectedPokemon] = useState(null);
    const [selectedPokemonDetails, setSelectedPokemonDetails] = useState(null);
    const [isLoadingSelectedPokemon, setIsLoadingPokemon] = useState(false);
    const [favortiesPokemons, setFavoritePokemons] = useState([]);
    const [pokemons, setPokemons] = useState([]);

    const fetchAllPokemons = async (
        url = `${POKEMON_API_URL}/pokemon?limit=24`,
    ) => {
        const res = await fetch(url);
        const data = await res.json();

        const detailRequests = data.results.map((pokemon) =>
            fetch(pokemon.url).then((res) => res.json()),
        );
        const details = await Promise.all(detailRequests);

        return details;
    };

    useEffect(() => {
        fetchAllPokemons().then((d) => {
            setPokemons(d);
            console.log(d);
        });
    }, [currentScreen]);

    const fetchSelectedPokemon = async (pokemon) => {
        setSelectedPokemon(pokemon);
        setIsLoadingPokemon(true);

        try {
            const res = await fetch(
                `${POKEMON_API_URL}/pokemon/${pokemon.name}`,
            );

            const data = await res.json();
            // console.log("Fetched Pokemon", data);

            setSelectedPokemonDetails(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoadingPokemon(false);
        }
    };

    const toggleFavorite = (pokemon) => {
        setFavoritePokemons((prev) => {
            const exists = prev.find((p) => p.id === pokemon.id);

            if (exists) {
                return prev.filter((p) => p.id !== pokemon.id);
            }

            return [...prev, pokemon];
        });
    };
    return (
        <>
            <div className="bg-blue-300 min-h-screen h-fit pb-4">
                <div className="grid grid-cols-5 gap-4 p-4">
                    {navButtons.map((button) => {
                        const isSelected = button.screenKey === currentScreen;
                        return (
                            <Button
                                key={button.screenKey}
                                text={button.label}
                                setScreen={setScreen}
                                value={button.screenKey}
                                isSelected={isSelected}
                            ></Button>
                        );
                    })}
                </div>
                {currentScreen === SCREEN_VIEWS.GENERATION_I ? (
                    <PokemonDisplay
                        pokemons={pokemons}
                        fetchSelectedPokemon={fetchSelectedPokemon}
                    ></PokemonDisplay>
                ) : (
                    <PokemonDisplay
                        pokemons={favortiesPokemons}
                        fetchSelectedPokemon={fetchSelectedPokemon}
                    ></PokemonDisplay>
                )}
            </div>

            {selectedPokemon && (
                <PokemonModalCard
                    pokemon={selectedPokemonDetails}
                    isLoading={isLoadingSelectedPokemon}
                    onToggleFavorite={toggleFavorite}
                    isFavorite={favortiesPokemons.some(
                        (p) => p.id === selectedPokemonDetails?.id,
                    )}
                    onClose={() => setSelectedPokemon(null)}
                />
            )}
        </>
    );
}

export default App;
