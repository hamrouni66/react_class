// Importer React et Component depuis la bibliothèque React
import React, { Component } from 'react';

// Définir des styles inline agréables pour l'application
const styles = {
  // Style principal du conteneur
  app: {
    fontFamily: 'Helvetica, Arial, sans-serif', // police lisible
    display: 'flex', // utiliser flex pour centrer
    flexDirection: 'column', // empiler verticalement
    alignItems: 'center', // centrer horizontalement
    justifyContent: 'flex-start', // positionner vers le haut
    minHeight: '100vh', // hauteur minimale
    padding: '40px', // espacement interne
    background: 'linear-gradient(135deg, #f7f8fc 0%, #e8eefc 100%)' // dégradé doux
  },
  // Style pour le bouton
  button: {
    backgroundColor: '#0066ff', // fond bleu
    color: '#fff', // texte blanc
    padding: '10px 18px', // rembourrage
    border: 'none', // pas de bordure
    borderRadius: '8px', // arrondir
    boxShadow: '0 4px 12px rgba(0, 102, 255, 0.2)', // ombre
    cursor: 'pointer', // curseur pointeur
    fontSize: '16px', // taille du texte
    margin: '8px 0' // marge
  },
  // Style du conteneur profil
  profile: {
    background: '#fff', // fond blanc
    borderRadius: '12px', // angles arrondis
    padding: '20px', // espacement interne
    marginTop: '16px', // espacement en haut
    maxWidth: '420px', // largeur max
    width: '100%', // pleine largeur disponible
    boxShadow: '0 8px 24px rgba(23, 43, 77, 0.08)', // ombre douce
    textAlign: 'center' // centrer le texte
  },
  // Style pour l'image du profil
  img: {
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    objectFit: 'cover',
    display: 'block',
    margin: '12px auto'
  },
  // Style pour les paragraphes
  p: {
    color: '#34495e',
    fontSize: '16px',
    lineHeight: '1.4'
  },
  // Style pour le titre
  h2: {
    color: '#0f1724',
    margin: '6px 0'
  }
};

// Exporter la classe App par défaut qui étend Component
export default class App extends Component {
  // Constructeur : initialise le composant et son état
  constructor(props) {
    super(props); // appeler le constructeur parent avec les props
    // état initial contenant un objet person, le booléen watch et elapsedTime
    this.state = {
      person: {
        fullName: 'hamrouni nabil', // nom complet affiché
        bio: "Ingénieur logiciel", // courte biographie
        imgSrc: 'https://img.freepik.com/vecteurs-libre/resume-silhouette-humaine_1025-385.jpg?semt=ais_hybrid&w=740&q=80', // URL de l'image
        profession: 'Développeur' // profession
      },
      watch: false, // contrôle l'affichage du profil
      elapsedTime: 0 // temps écoulé depuis le montage (en ms)
    };
  }

  // Méthode pour basculer l'état `watch`
  toggleWatch = () => {
    // inverser la valeur actuelle de `watch`
    this.setState({ watch: !this.state.watch });
  };

  // Méthode du cycle de vie : appelée après que le composant soit monté
  componentDidMount() {
    // mémoriser le temps de montage
    this.mountTime = Date.now();
    // mettre en place un intervalle pour mettre à jour elapsedTime chaque seconde
    this.interval = setInterval(() => {
      this.setState({ elapsedTime: Date.now() - this.mountTime });
    }, 1000);
  }

  // Méthode du cycle de vie : appelée avant le démontage du composant
  componentWillUnmount() {
    // nettoyer l'intervalle pour éviter les fuites mémoire
    clearInterval(this.interval);
  }

  // Méthode render : construit et renvoie le JSX
  render() {
    return (
      // Conteneur principal de l'application
      <div className="App" style={styles.app}>
        {/* Bouton pour basculer l'affichage du profil */}
        <button style={styles.button} onClick={this.toggleWatch}>Basculer profil</button>

        {/* Affichage du temps écoulé en secondes */}
        <p style={styles.p}>Temps écoulé : {Math.floor(this.state.elapsedTime / 1000)} secondes</p>

        {/* Rendu conditionnel du profil si `watch` est vrai */}
        {this.state.watch && (
          <div className="profile" style={styles.profile}>
            {/* Nom complet */}
            <h2 style={styles.h2}>{this.state.person.fullName}</h2>

            {/* Biographie */}
            <p style={styles.p}>{this.state.person.bio}</p>

            {/* Image de profil */}
            <img style={styles.img} src={this.state.person.imgSrc} alt={this.state.person.fullName} />

            {/* Profession */}
            <p style={styles.p}>{this.state.person.profession}</p>
          </div>
        )}
      </div>
    );
  }
}
