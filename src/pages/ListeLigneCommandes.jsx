import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/ligneCommandes`;

export default function ListeLigneCommandes({ rafraichir, onEditer }) {
  const [lignes, setLignes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLignesCommandes = async () => {
      try {
        const response = await axios.get(`${API_URL}/all`);
        setLignes(response.data);
      } catch (err) {
        setError("Impossible de charger les lignes de commande.");
      } finally {
        setLoading(false);
      }
    };
    fetchLignesCommandes();
  }, [rafraichir]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Êtes-vous sûr de vouloir supprimer cette ligne de commande ?");
    if (confirmDelete) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setLignes(lignes.filter(l => l._id !== id));
      } catch (err) {
        alert("Erreur lors de la suppression de la ligne de commande.");
      }
    }
  };

  if (loading) {
    return <div className="text-center mt-5">Chargement des lignes de commande...</div>;
  }

  if (error) {
    return <div className="alert alert-danger mt-5">Erreur: {error}</div>;
  }

  return (
    <div className="w-100 mt-5 mb-5">
      <h2 className="text-center mb-4">Liste des lignes de commande</h2>
      {lignes.length === 0 ? (
        <p className="text-center">Aucune ligne de commande trouvée.</p>
      ) : (
        <>
          {/* Tablette / Desktop */}
          <div className="table-responsive d-none d-md-block">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th>Quantité</th>
                  <th>Prix Total</th>
                  <th>Article</th>
                  <th>Commande</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {lignes.map(ligne => (
                  <tr key={ligne._id}>
                    <td>{ligne.quantite}</td>
                    <td className="text-nowrap">{ligne.prixTotal} €</td>
                    <td>{ligne.article?.nom || "Non trouvé"}</td>
                    <td className="text-nowrap">{ligne.commande?.numero || "Non trouvé"}</td>
                    <td>
                      <div className="d-flex flex-wrap gap-2">
                        <button
                          onClick={() => onEditer(ligne)}
                          className="btn btn-sm btn-warning"
                        >
                          Modifier
                        </button>
                        <button
                          onClick={() => handleDelete(ligne._id)}
                          className="btn btn-sm btn-danger"
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile (< 768px) */}
          <div className="d-md-none d-flex flex-column gap-3">
            {lignes.map(ligne => (
              <div key={ligne._id} className="card shadow-sm border">
                <div className="card-body p-3">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <strong className="text-break" style={{ fontSize: '0.95rem' }}>
                      {ligne.article?.nom || "Non trouvé"}
                    </strong>
                    <span className="badge bg-secondary text-nowrap">
                      Qté : {ligne.quantite}
                    </span>
                  </div>

                  <div className="small mb-1">
                    <strong>Prix Total :</strong>{' '}
                    <span className="text-nowrap">{ligne.prixTotal} €</span>
                  </div>
                  <div className="small mb-3">
                    <strong>Commande :</strong>{' '}
                    <span className="text-break">
                      {ligne.commande?.numero || "Non trouvé"}
                    </span>
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      onClick={() => onEditer(ligne)}
                      className="btn btn-sm btn-warning flex-fill"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(ligne._id)}
                      className="btn btn-sm btn-danger flex-fill"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
