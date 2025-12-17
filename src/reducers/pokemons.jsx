import { SET_FAVORITE, SET_LOADING, SET_POKEMONS } from "../actions/types";

const initialState = {
    pokemons: [],
    loading: false,
};

export const pokemonReducer = (state = initialState, action) => {
    switch(action.type) {
        case SET_POKEMONS: 
            return {...state, pokemons: action.payload};
        case SET_FAVORITE:
            const newPokemonsList = [...state.pokemons];
            const currentPokemonIndex = newPokemonsList.findIndex(
                (pokemon) => {
                    return pokemon.id === action.payload.pokemonId
                }
            )

            if(currentPokemonIndex < 0) {
                return state;
            }
            // Negar el favorito del actual index del pokemon
            newPokemonsList[currentPokemonIndex].favorite = 
            !newPokemonsList[currentPokemonIndex].favorite;
            // Retornar el stado con la lista modificada
            return {...state, pokemons: newPokemonsList}

        case SET_LOADING:
            return {...state, loading: action.payload};
        default:
            return state;
    }
}