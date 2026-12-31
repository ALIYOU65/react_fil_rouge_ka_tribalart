import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/commandes`;

const getStatutBadgeClass = (statut) => {
  switch (statut) {
    case 'PAYEE':
    case 'LIVREE':
      return 'bg-success';
    case 'EN_ATTENTE':
    case 'EN_COURS':
      return 'bg-warning text-dark';
    case 'EXPEDIEE':
      return 'bg-info text-dark';
    case 'ANNULEE':
      return 'bg-danger';
    default:
      return 'bg-secondary';
  }
};

export default function ListeCommandes({ rafraichir, onEditer }) {
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCommandes = async () => {
      try {
        const response = await axios.get(`${API_URL}/all`);
        setCommandes(response.data);
      } catch (err) {
        setError("Impossible de charger les commandes.");
      } finally {
        setLoading(false);
      }
    };
    fetchCommandes();
  }, [rafraichir]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Êtes-vous sûr de vouloir supprimer cette commande ?");
    if (confirmDelete) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setCommandes(commandes.filter(cmd => cmd._id !== id));
      } catch (err) {
        alert("Erreur lors de la suppression de la commande.");
      }
    }
  };

  if (loading) {
    return <div className="text-center mt-5">Chargement des commandes...</div>;
  }

  if (error) {
    return <div className="alert alert-danger mt-5">Erreur: {error}</div>;
  }

  return (
    <div className="w-100 mt-5 mb-5">
      <h2 className="text-center mb-4">Liste des commandes</h2>
      {commandes.length === 0 ? (
        <p className="text-center">Aucune commande trouvée.</p>
      ) : (
        <>
          {/* Tablette / Desktop */}
          <div className="table-responsive d-none d-md-block">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th>Numéro</th>
                  <th>Prix Total</th>
                  <th>Statut</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {commandes.map(commande => (
                  <tr key={commande._id}>
                    <td className="text-break">{commande.numero}</td>
                    <td className="text-nowrap">{commande.prixTotal} €</td>
                    <td>
                      <span className={`badge text-nowrap ${getStatutBadgeClass(commande.statut)}`}>
                        {commande.statut}
                      </span>
                    </td>
                    <td className="text-nowrap">{new Date(commande.date).toLocaleDateString()}</td>
                    <td>
                      <div className="d-flex flex-wrap gap-2">
                        <button
                          onClick={() => onEditer(commande)}
                          className="btn btn-sm btn-warning"
                        >
                          Modifier
                        </button>
                        <button
                          onClick={() => handleDelete(commande._id)}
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
            {commandes.map(commande => (
              <div key={commande._id} className="card shadow-sm border">
                <div className="card-body p-3">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <strong className="text-break" style={{ fontSize: '0.85rem' }}>
                      {commande.numero}
                    </strong>
                    <span className={`badge text-nowrap ${getStatutBadgeClass(commande.statut)}`}>
                      {commande.statut}
                    </span>
                  </div>

                  <div className="small mb-1">
                    <strong>Prix Total :</strong>{' '}
                    <span className="text-nowrap">{commande.prixTotal} €</span>
                  </div>
                  <div className="small mb-3">
                    <strong>Date :</strong>{' '}
                    <span className="text-nowrap">
                      {new Date(commande.date).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      onClick={() => onEditer(commande)}
                      className="btn btn-sm btn-warning flex-fill"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(commande._id)}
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
