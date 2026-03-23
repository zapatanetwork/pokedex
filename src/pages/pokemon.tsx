import { useNavigate, useParams } from "react-router-dom";
import goBack from "../assets/goback.png";
import Footer from "../components/footer";
import styles from "./pokemon.module.css";
import { JSX, useEffect, useState } from "react";
import { PokemonDetails } from "../types/types";
import { fetchPokemon } from "../api/fetchPokemon";
import normal from "../img/normal.png";
import fuego from "../img/fuego.png";
import agua from "../img/agua.png";
import planta from "../img/planta.png";
import electrico from "../img/electrico.png";
import hielo from "../img/hielo.png";
import lucha from "../img/lucha.png";
import veneno from "../img/veneno.png";
import tierra from "../img/tierra.png";
import vuelo from "../img/volador.png";
import psiquico from "../img/psiquico.png";
import bicho from "../img/bicho.png";
import roca from "../img/roca.png";
import fantasma from "../img/fantasma.png";
import dragon from "../img/dragon.png";
import siniestro from "../img/siniestro.png";
import acero from "../img/acero.png";
import hada from "../img/hada.png";

const Pokemon = () => {
  const [pokemon, setPokemon] = useState<PokemonDetails>();
  const { name } = useParams();
  const navigate = useNavigate();

  const capitalize = (s: string = ""): string =>
    s ? s[0].toUpperCase() + s.slice(1).toLowerCase() : "";

  const pokemonType = (type: any): JSX.Element | null => {
    switch (type) {
      case "normal":
        return (
          <img className={styles.pokemonInfoImg} src={normal} alt="tipo" />
        );
      case "fire":
        return <img className={styles.pokemonInfoImg} src={fuego} alt="tipo" />;
      case "water":
        return <img className={styles.pokemonInfoImg} src={agua} alt="tipo" />;
      case "grass":
        return (
          <img className={styles.pokemonInfoImg} src={planta} alt="tipo" />
        );
      case "electric":
        return (
          <img className={styles.pokemonInfoImg} src={electrico} alt="tipo" />
        );
      case "ice":
        return <img className={styles.pokemonInfoImg} src={hielo} alt="tipo" />;
      case "fighting":
        return <img className={styles.pokemonInfoImg} src={lucha} alt="tipo" />;
      case "poison":
        return (
          <img className={styles.pokemonInfoImg} src={veneno} alt="tipo" />
        );
      case "ground":
        return (
          <img className={styles.pokemonInfoImg} src={tierra} alt="tipo" />
        );
      case "flying":
        return <img className={styles.pokemonInfoImg} src={vuelo} alt="tipo" />;
      case "psychic":
        return (
          <img className={styles.pokemonInfoImg} src={psiquico} alt="tipo" />
        );
      case "bug":
        return <img className={styles.pokemonInfoImg} src={bicho} alt="tipo" />;
      case "rock":
        return <img className={styles.pokemonInfoImg} src={roca} alt="tipo" />;
      case "ghost":
        return (
          <img className={styles.pokemonInfoImg} src={fantasma} alt="tipo" />
        );
      case "dragon":
        return (
          <img className={styles.pokemonInfoImg} src={dragon} alt="tipo" />
        );
      case "dark":
        return (
          <img className={styles.pokemonInfoImg} src={siniestro} alt="tipo" />
        );
      case "steel":
        return <img className={styles.pokemonInfoImg} src={acero} alt="tipo" />;
      case "fairy":
        return <img className={styles.pokemonInfoImg} src={hada} alt="tipo" />;
      default:
        return type;
    }
  };

  function padTwoDigits(num: any): string {
    return num?.toString().padStart(3, "0");
  }

  function pulgadasACm(valor: any): string {
    if (valor < 10) {
      return `${valor * 10} cm`;
    } else {
      const metros = valor / 10;
      return `${metros} m`;
    }
  }

  function convertirAPeso(valor: any): string {
    const kilos = valor / 10;
    return `${kilos} kg`;
  }

  useEffect(() => {
    async function getPokemon() {
      const fetchedPokemon = await fetchPokemon(name as string);
      setPokemon(fetchedPokemon);
    }
    getPokemon();
  }, []);

  return (
    <>
      <header className={styles.header}>
        <button className={styles.pokeballButton} onClick={() => navigate(-1)}>
          <img className={styles.pokeballImg} src={goBack} alt="pokeball" />
        </button>
      </header>

      <div className={styles.pokemon}>
        <main className={styles.pokemonInfo}>
          <div className={styles.pokemonTitle}>
            <div className={styles.pokeHeader}>
              <div className={styles.pokeInner}>
                <span className={styles.pokeText}>
                  {padTwoDigits(pokemon?.id)} {capitalize(name)}
                </span>
              </div>
            </div>
          </div>

          <div>
            <img
              className={styles.pokemonInfoImgPrin}
              src={pokemon?.imgSrc}
              alt="pokeball"
            />
          </div>

          <div className={styles.pokemonType}>
            {pokemonType(pokemon?.tipe)}
            {pokemonType(pokemon?.tipe2)}
          </div>

          <div className={styles.pokeStats}>
            <div className={styles.statsHeader}>
              <div className={styles.statsInner}>
                <div className={styles.statsText}>
                  <strong>Tamaño:</strong> {pulgadasACm(pokemon?.height)}
                </div>

                <div className={styles.statsText}>
                  <strong>Peso:</strong> {convertirAPeso(pokemon?.weight)}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
};

export default Pokemon;
