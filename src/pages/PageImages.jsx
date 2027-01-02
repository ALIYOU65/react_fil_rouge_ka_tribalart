import React, { useState, useRef } from 'react';
import FormulaireImage from './FormulaireImage';
import ListeImages from './ListeImages';
import FormulaireModification from './FormulaireModification';

export default function PageImages() {
  const [rafraichirListe, setRafraichirListe] = useState(false);
  const [imageAEditer, setImageAEditer] = useState(null);
  const formRef = useRef(null);

  const gererSoumissionFormulaire = (options = {}) => {
    const { scrollEnBas = false } = options;
    setRafraichirListe(prev => !prev);
    setImageAEditer(null); // Réinitialiser l'état pour revenir au formulaire de création

    if (scrollEnBas) {
      setTimeout(() => {
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: 'smooth',
        });
      }, 150);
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
            onFormSubmit={() => gererSoumissionFormulaire({ scrollEnBas: false })} 
          />
        ) : (
          <FormulaireImage 
            onFormSubmit={() => gererSoumissionFormulaire({ scrollEnBas: true })} 
          />
        )}
      </div>
      
      <hr className="my-5" />
      <ListeImages 
        rafraichirListe={rafraichirListe}
        onEditer={onEditer} 
        onImageSupprimee={() => gererSoumissionFormulaire({ scrollEnBas: false })}
      />
    </div>
  );
}











