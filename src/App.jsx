import "./App.css";

import { useState, useEffect } from "react";

import Button from "./components/Button";
import PokemonDisplay from "./components/PokemonDisplay";
import PokemonModalCard from "./components/PokemonModalCard";
import SearchBar from "./components/SearchBar.jsx";
import { SCREEN_VIEWS, NAV_BUTTONS } from "./consts/screens.js";

const POKEMON_API_URL = "https://pokeapi.co/api/v2/";

function App() {
    const navButtons = NAV_BUTTONS;
    const [searchValue, setSearchValue] = useState("");

    const [currentScreen, setScreen] = useState(SCREEN_VIEWS.GENERATION_I);

    const [selectedPokemon, setSelectedPokemon] = useState(null);
    const [pokemons, setPokemons] = useState([]);
    const [isLoadingPokemons, setIsLoadingPokemons] = useState(false);
    const [favortiesPokemons, setFavoritePokemons] = useState([]);

    const fetchSelectedPokemon = async (pokemonName) => {
        try {
            const res = await fetch(
                `${POKEMON_API_URL}/pokemon/${pokemonName}`,
            );
            return await res.json();
        } catch (error) {
            console.error(error);
        }
    };

    const fetchGenerationPokemons = async (generationId) => {
        setIsLoadingPokemons(true);
        let genPokemonsNames = [];
        try {
            const generationUrl = `${POKEMON_API_URL}generation/${generationId}`;
            const res = await fetch(generationUrl);
            const data = await res.json();

            genPokemonsNames = data.pokemon_species.map((e) => e.name);
        } catch (error) {
            console.error(error);
        }

        const pokemonsRequests = genPokemonsNames.map((name) =>
            fetchSelectedPokemon(name),
        );
        setPokemons((await Promise.all(pokemonsRequests)).filter(Boolean));
        setIsLoadingPokemons(false);
    };

    const selectPokemon = (pokemon) => {
        setSelectedPokemon(pokemon);
    };

    useEffect(() => {
        fetchGenerationPokemons(currentScreen);
    }, [currentScreen]);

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
        <main>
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
                <SearchBar setSearchValue={setSearchValue} searchValue={searchValue}></SearchBar>
                {currentScreen !== SCREEN_VIEWS.FAVORITE_POKEMONS ? (
                    <PokemonDisplay
                        isLoading={isLoadingPokemons}
                        pokemons={pokemons}
                        selectPokemon={selectPokemon}
                        searchValue={searchValue}
                    ></PokemonDisplay>
                ) : (
                    <PokemonDisplay
                        isLoading={false}
                        emptyLabel="No Favorite Pokemons"
                        pokemons={favortiesPokemons}
                        selectPokemon={selectPokemon}
                        searchValue={searchValue}
                    ></PokemonDisplay>
                )}
            </div>

            {selectedPokemon && (
                <PokemonModalCard
                    pokemon={selectedPokemon}
                    onToggleFavorite={toggleFavorite}
                    isFavorite={favortiesPokemons.some(
                        (p) => p.id === selectedPokemon?.id,
                    )}
                    onClose={() => setSelectedPokemon(null)}
                />
            )}
        </main>
    );
}

export default App;
