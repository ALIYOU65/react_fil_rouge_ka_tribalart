import React, { useState, useRef } from 'react';
import ListeCommandes from './ListeCommandes';
import FormulaireCommande from './FormulaireCommande';
import FormulaireModificationCommande from './FormulaireModificationCommande';

export default function PageCommandes() {
  const [rafraichir, setRafraichir] = useState(false);
  const [commandeAEditer, setCommandeAEditer] = useState(null);
  const formRef = useRef(null);

  const gererSoumissionFormulaire = () => {
    setRafraichir(prev => !prev);
    setCommandeAEditer(null); // Cache le formulaire de modification
  };

  const onEditer = (commande) => {
    setCommandeAEditer(commande);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };
  
  const onAnnulerModification = () => {
    setCommandeAEditer(null);
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Gestion des Commandes</h1>
      
      <div ref={formRef} style={{ scrollMarginTop: '90px' }}>
        {commandeAEditer ? (
          <FormulaireModificationCommande 
            commande={commandeAEditer} 
            onFormSubmit={gererSoumissionFormulaire} 
            onCancel={onAnnulerModification}
          />
        ) : (
          <FormulaireCommande onFormSubmit={gererSoumissionFormulaire} />
        )}
      </div>
      
      <hr className="my-5" />
      <ListeCommandes 
        rafraichir={rafraichir}
        onEditer={onEditer} 
      />
    </div>
  );
}
