import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import { pokemonReducer } from './reducers/pokemons.jsx'
import { Provider } from 'react-redux'
import { legacy_createStore as createStore } from 'redux'
import App from './App.jsx'

const store = createStore(pokemonReducer);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
)
