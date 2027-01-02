import React, { useState, useRef } from 'react';
import FormulaireImage from './FormulaireImage';
import ListeImages from './ListeImages';
import FormulaireModification from './FormulaireModification';

export default function PageImages() {
  const [rafraichirListe, setRafraichirListe] = useState(false);
  const [imageAEditer, setImageAEditer] = useState(null);
  const formRef = useRef(null);
  const listeRef = useRef(null);

  const gererSoumissionFormulaire = (options = {}) => {
    const { scrollVersListe = false } = options;
    setRafraichirListe(prev => !prev);
    setImageAEditer(null); // Réinitialiser l'état pour revenir au formulaire de création

    if (scrollVersListe) {
      requestAnimationFrame(() => {
        listeRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    }
  };

  const onEditer = (image) => {
    setImageAEditer(image);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };
  
  return (
    <div className="container mt-5 mb-5">
      <h1 className="text-center mb-4">Gestion des images</h1>
      
      <div ref={formRef} style={{ scrollMarginTop: '90px' }}>
        {imageAEditer ? (
          <FormulaireModification 
            image={imageAEditer} 
            onFormSubmit={() => gererSoumissionFormulaire({ scrollVersListe: false })} 
          />
        ) : (
          <FormulaireImage 
            onFormSubmit={() => gererSoumissionFormulaire({ scrollVersListe: true })} 
          />
        )}
      </div>
      
      <hr className="my-5" />
      <div ref={listeRef} style={{ scrollMarginTop: '90px' }}>
        <ListeImages 
          rafraichirListe={rafraichirListe}
          onEditer={onEditer} 
          onImageSupprimee={() => gererSoumissionFormulaire({ scrollVersListe: false })}
        />
      </div>
    </div>
  );
}











