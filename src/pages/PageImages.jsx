import React, { useState, useRef } from 'react';
import FormulaireImage from './FormulaireImage';
import ListeImages from './ListeImages';
import FormulaireModification from './FormulaireModification';

export default function PageImages() {
  const [rafraichirListe, setRafraichirListe] = useState(false);
  const [imageAEditer, setImageAEditer] = useState(null);
  const [scrollApresAjout, setScrollApresAjout] = useState(false);
  const formRef = useRef(null);
  const listeRef = useRef(null);

  const gererSoumissionFormulaire = ({ scrollVersBas = false } = {}) => {
    setRafraichirListe((prev) => !prev);
    setImageAEditer(null);
    if (scrollVersBas) {
      setScrollApresAjout(true);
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
            onFormSubmit={() => gererSoumissionFormulaire({ scrollVersBas: false })}
          />
        ) : (
          <FormulaireImage
            onFormSubmit={() => gererSoumissionFormulaire({ scrollVersBas: true })}
          />
        )}
      </div>

      <hr className="my-5" />

      <div ref={listeRef} style={{ scrollMarginTop: '90px' }}>
        <ListeImages
          rafraichirListe={rafraichirListe}
          onEditer={onEditer}
          onImageSupprimee={() => gererSoumissionFormulaire({ scrollVersBas: false })}
          scrollApresAjout={scrollApresAjout}
          onScrollApresAjoutDone={() => setScrollApresAjout(false)}
        />
      </div>
    </div>
  );
}












