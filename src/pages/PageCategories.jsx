import { useState, useRef } from 'react';
import FormulaireCategorie from './FormulaireCategorie'; 
import ListeCategories from './ListeCategories';

export default function PageCategories() {
  const [categorieAEditer, setCategorieAEditer] = useState(null);
  const [rafraichirListe, setRafraichirListe] = useState(false);
  const formRef = useRef(null);

  // Gère le clic sur le bouton "Modifier" pour passer la catégorie au formulaire
  const gererClicEdition = (categorie) => {
    setCategorieAEditer(categorie);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  // Gère la soumission du formulaire ou la suppression pour rafraîchir la liste
  const gererSoumissionFormulaire = (options = {}) => {
    const { scrollEnBas = false } = options;
    setCategorieAEditer(null); // Cache le formulaire de modification
    setRafraichirListe((prev) => !prev); // Déclenche un rafraîchissement de la liste

    if (scrollEnBas) {
      setTimeout(() => {
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: 'smooth',
        });
      }, 250);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Gestion des catégories</h1>
      <div ref={formRef} style={{ scrollMarginTop: '90px' }}>
        <FormulaireCategorie
          categorieAEditer={categorieAEditer}
          onFormSubmit={() => gererSoumissionFormulaire({ scrollEnBas: true })}
        />
      </div>
      <hr className="my-5" />
      <ListeCategories
        onEditer={gererClicEdition}
        onCategorieSupprimee={() => gererSoumissionFormulaire({ scrollEnBas: false })}
        rafraichirListe={rafraichirListe}
      />
    </div>
  );
}
