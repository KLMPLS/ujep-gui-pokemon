import "./App.css";

import { useState, useEffect } from "react";

import Button from "./components/Button";
import PokemonDisplay from "./components/PokemonDisplay";
import PokemonModalCard from "./components/PokemonModalCard";
import SearchBar from "./components/SearchBar.jsx";
import { SCREEN_VIEWS, NAV_BUTTONS } from "./consts/screens.js";
import { fetchGenerationPokemons } from "./services/API.js";

function App() {
    const [searchValue, setSearchValue] = useState("");
    const [currentScreen, setScreen] = useState(SCREEN_VIEWS.GENERATION_I);
    const [selectedPokemon, setSelectedPokemon] = useState(null);
    const [pokemons, setPokemons] = useState([]);
    const [isLoadingPokemons, setIsLoadingPokemons] = useState(false);
    const [favortiesPokemons, setFavoritePokemons] = useState([]);

    const selectPokemon = (pokemon) => {
        setSelectedPokemon(pokemon);
    };

    useEffect(() => {
        if (currentScreen === SCREEN_VIEWS.FAVORITE_POKEMONS) return;
        (async () => {
            setIsLoadingPokemons(true);
            const loadedPokemons = await fetchGenerationPokemons(currentScreen);
            setPokemons(loadedPokemons);
            setIsLoadingPokemons(false);
        })();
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

    const renderMainContent = () => {
        switch (currentScreen) {
            case SCREEN_VIEWS.FAVORITE_POKEMONS:
                return (
                    <PokemonDisplay
                        isLoading={false}
                        emptyLabel="Your collection of favorite pokemons is empty"
                        pokemons={favortiesPokemons}
                        selectPokemon={selectPokemon}
                        searchValue={searchValue}
                    ></PokemonDisplay>
                );
            default:
                return (
                    <PokemonDisplay
                        isLoading={isLoadingPokemons}
                        pokemons={pokemons}
                        selectPokemon={selectPokemon}
                        searchValue={searchValue}
                    ></PokemonDisplay>
                );
        }
    };

    return (
        <main>
            <div className="bg-blue-300 min-h-screen h-fit pb-4">
                <div className="grid grid-cols-5 gap-4 p-4">
                    {NAV_BUTTONS.map((button) => {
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
                <SearchBar
                    setSearchValue={setSearchValue}
                    searchValue={searchValue}
                ></SearchBar>

                {renderMainContent()}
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
