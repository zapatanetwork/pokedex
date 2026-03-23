import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchPokedex } from "../api/fetchPokedex";
import Footer from "../components/footer";
import Header from "../components/header";
import { Pokemon } from "../types/types";
import styles from "./pokemons.module.css";
import pokeballIcon from "../assets/pokeball.png";
import { waitFor } from "../utils/utils";
void React;

const TerceraGen = () => {
  const [query, setQuery] = useState("");
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(false);
  const filteredPokemons = pokemons?.slice(251, 386).filter((pokemon) => {
    return pokemon.name.toLowerCase().match(query.toLowerCase());
  });

  useEffect(() => {
    const fetchAllPokemons = async () => {
      setLoading(true);
      await waitFor(800);
      const allPokemons = await fetchPokedex();
      setPokemons(allPokemons);
      setLoading(false);
    };

    fetchAllPokemons();
  }, []);

  return (
    <>
      <Header query={query} setQuery={setQuery} />

      {loading ? (
        <div className={styles.loading}></div>
      ) : (
        <main className={styles.main}>
          <nav className={styles.nav}>
            {filteredPokemons?.slice(0, 386).map((pokemon) => (
              <Link
                to={`/pokemons/${pokemon.name.toLowerCase()}`}
                className={styles.listItem}
                key={pokemon.id}
              >
                <img
                  src={pokeballIcon}
                  alt="pokeball"
                  className={styles.pokeballIcon}
                />
                <img
                  src={pokemon.imgSrc}
                  alt="bulbasaur"
                  className={styles.listItemIcon}
                />
                <div className={styles.listItemtext}>
                  <span>{pokemon.name}</span>
                  <span>{pokemon.id}</span>
                </div>
              </Link>
            ))}
          </nav>
        </main>
      )}

      <Footer />
    </>
  );
};

export default TerceraGen;
