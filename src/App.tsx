import React from "react";
import "./App.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { Items, Pokemon, Pokemons } from "./pages";
import SegundaGen from "./pages/pokemonsSegundaGen";
import TerceraGen from "./pages/pokemonsTerceraGen";

void React;

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/pokemons/:name" element={<Pokemon />} />
          <Route path="/terceraGen" element={<TerceraGen />} />
          <Route path="/segundaGen" element={<SegundaGen />} />
          <Route path="/pokemons" element={<Pokemons />} />
          <Route path="/items" element={<Items />} />
          <Route path="/" element={<Pokemons />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
