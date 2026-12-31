import React, { useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext'; 
import FormulaireArticle from './FormulaireArticle';
import ListeArticles from './ListeArticles';
import FormulaireModificationArticle from './FormulaireModificationArticle';

export default function PageArticles() {
  const { userRole } = useAuth();
  const isAdmin = userRole === 'ADMIN';

  const [rafraichirListe, setRafraichirListe] = useState(false);
  const [articleAEditer, setArticleAEditer] = useState(null);
  const formRef = useRef(null);

  const gererSoumissionFormulaire = () => {
    setRafraichirListe(prev => !prev);
    setArticleAEditer(null);
  };

  const onEditer = (article) => {
    setArticleAEditer(article);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };
  
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Gestion des articles</h1>
      
      {/* Affichage conditionnel des formulaires pour les administrateurs */}
      <div ref={formRef} style={{ scrollMarginTop: '90px' }}>
        {isAdmin ? (
          <>
            {articleAEditer ? (
              <FormulaireModificationArticle 
                article={articleAEditer} 
                onFormSubmit={gererSoumissionFormulaire} 
              />
            ) : (
              <FormulaireArticle onFormSubmit={gererSoumissionFormulaire} />
            )}
          </>
        ) : (
          <p>Vous n'avez pas les autorisations nécessaires pour gérer les articles.</p>
        )}
      </div>

      <hr className="my-5" />

      {/* La liste peut être affichée pour tous les utilisateurs, mais les boutons seront masqués si le rôle est géré dans ListeArticles */}
      <ListeArticles 
        rafraichirListe={rafraichirListe}
        onEditer={onEditer} 
        onArticleSupprimee={gererSoumissionFormulaire}
      />
    </div>
  );
}
