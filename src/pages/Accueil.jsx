import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router'; 
import { API_URL } from '../constants';
import EtatRequete from '../components/EtatRequete';
import ArticleCard from '../components/ArticleCard';

export default function Accueil() {

  const { favoris = [], basculerFavori = () => {} } = useOutletContext() ?? {};


  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
   
    fetch(`${API_URL}/posts?_limit=3`)
      .then(res => res.json())
      .then(data => {
        setArticles(data);
        setChargement(false);
      })
      .catch(err => {
        setErreur(err.message);
        setChargement(false);
      });
  }, []);

  return (
    <section className="page-accueil">
      <h1>Bienvenue sur le Blog</h1>
      
      {/* 3. Afficher le compteur de favoris */}
      <p className="compteur-favoris">
        Vous avez <strong>{favoris.length}</strong> article(s) en favori.
      </p>

      <EtatRequete chargement={chargement} erreur={erreur}>
        <div className="liste-articles">
          {articles.map((article) => {
            
            // 3. DÉTERMINER estFavori pour chaque article
            const estFavori = favoris.some((fav) => fav.id === article.id);

            return (
              <ArticleCard
                key={article.id}
                article={article}
                estFavori={estFavori} // On passe le booléen calculé
                basculerFavori={basculerFavori} // On transmet la fonction du contexte
              />
            );
          })}
        </div>
      </EtatRequete>
    </section>
  );
}