import { useEffect } from 'react';
import './App.css';
import {Col, Spin} from 'antd';
import Searcher from './components/Searcher';
import PokemonList from './components/PokemonList';
import logo from './static/logo.svg';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';
import { fetchPokemonWithDetails } from './slices/dataSlice';

function App() {
  
  const pokemons = useSelector((state) => state.data.pokemons, shallowEqual);
    //getIn(state,['data','pokemons'], shallowEqual)).toJS();
  const loading = useSelector((state) => state.ui.loading);
 
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(fetchPokemonWithDetails());
  }, []);

  return (
    <div className='App'>
      <Col span={4} offset={10} >
        <img src={logo} alt="Pokedux" />
      </Col>
      <Col span={8} offset={8}>
        <Searcher />
      </Col>
      {
        loading ? 
          (
            <Col offset={12} >
              <Spin spinning size='large'/>
            </Col> 
          ) : 
          (
            <PokemonList pokemons={pokemons} />
          )
      }
      
      
    </div>
  )
}


export default App;
