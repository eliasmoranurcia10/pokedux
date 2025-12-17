import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import { thunk } from 'redux-thunk';
import { Provider } from 'react-redux'
import { applyMiddleware, compose, legacy_createStore as createStore } from 'redux'
import { logger } from './middlewares/index.jsx'
import App from './App.jsx'
import rootReducer from './reducers/rootReducer.jsx';


const composeAlt = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const composedEnhancers = composeAlt(
  applyMiddleware(thunk, logger)
);

const store = createStore(
  rootReducer, 
  composedEnhancers
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
)
