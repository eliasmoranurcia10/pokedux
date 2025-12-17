import { fromJS } from "immutable";
import { SET_FAVORITE, SET_LOADING, SET_POKEMONS } from "../actions/types";

const initialState = fromJS({
    pokemons: [],
    loading: false,
});

export const pokemonReducer = (state = initialState, action) => {
    console.log(state.toJS());
    
    switch(action.type) {
        case SET_POKEMONS: 
            /* return {...state, pokemons: action.payload}; */
            return state.setIn(['pokemons'], fromJS(action.payload))
        case SET_FAVORITE:
            const currentPokemonIndex = state.get('pokemons').findIndex(
                (pokemon) => {
                    return pokemon.get('id') === action.payload.pokemonId
                }
            );

            if(currentPokemonIndex < 0) {
                return state;
            }

            //const isFavorite = state.get('pokemons').get(currentPokemonIndex).get('favorite');
            const isFavorite = state.getIn(['pokemons', currentPokemonIndex, 'favorite']);

            return state.setIn(['pokemons', currentPokemonIndex, 'favorite'], !isFavorite);

            /* 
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
            */

        case SET_LOADING:
            return state.setIn(['loading'], action.payload);
        default:
            return state;
    }
}