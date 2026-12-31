import React, { useState, useRef } from 'react';
import ListePaniers from './ListePaniers';
import FormulairePanier from './FormulairePanier';
import FormulaireModificationPanier from './FormulaireModificationPanier';

export default function PagePaniers() {
  const [rafraichir, setRafraichir] = useState(false);
  const [panierAEditer, setPanierAEditer] = useState(null);
  const formRef = useRef(null);

  const gererSoumissionFormulaire = () => {
    setRafraichir(prev => !prev);
    setPanierAEditer(null);
  };

  const onEditer = (panier) => {
    setPanierAEditer(panier);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };
  
  const onAnnulerModification = () => {
    setPanierAEditer(null);
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Gestion des Paniers</h1>
      
      <div ref={formRef} style={{ scrollMarginTop: '90px' }}>
        {panierAEditer ? (
          <FormulaireModificationPanier 
            panier={panierAEditer} 
            onFormSubmit={gererSoumissionFormulaire} 
            onCancel={onAnnulerModification}
          />
        ) : (
          <FormulairePanier onFormSubmit={gererSoumissionFormulaire} />
        )}
      </div>
      
      <hr className="my-5" />
      <ListePaniers 
        rafraichir={rafraichir}
        onEditer={onEditer} 
      />
    </div>
  );
}



















