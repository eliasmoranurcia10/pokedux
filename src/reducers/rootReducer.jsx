import { combineReducers } from "redux";
import { pokemonReducer } from "./pokemons";
import { uiReducer } from "./ui";

const rootReducer = combineReducers({
    data: pokemonReducer,
    ui: uiReducer,
});

export default rootReducer;