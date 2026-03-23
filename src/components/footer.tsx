import { Link } from "react-router-dom";
import Pikachu from "../assets/pikachu.png";
import Totodile from "../assets/totodile.png";
import Torchic from "../assets/torchic.png";
import styles from "./footer.module.css";

const Footer = () => {
  return (
    <>
      <footer className={styles.footer}>
        <Link to="/pokemons" className={styles.footerLink}>
          <img src={Pikachu} alt="Pokeball" className={styles.footerIcon} />
          Primera Gen
        </Link>

        <Link to="/segundaGen" className={styles.footerLink}>
          <img src={Totodile} alt="Pokeball" className={styles.footerIcon} />
          Segunda Gen
        </Link>

        <Link to="/terceraGen" className={styles.footerLink}>
          <img src={Torchic} alt="Pokeball" className={styles.footerIcon} />
          Tercera Gen
        </Link>
      </footer>
    </>
  );
};

export default Footer;
