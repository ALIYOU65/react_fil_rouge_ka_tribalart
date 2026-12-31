import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/paniers`;

const getStatutBadgeClass = (statut) => {
  switch (statut) {
    case 'VALIDE':
      return 'bg-success';
    case 'EN_COURS':
      return 'bg-warning text-dark';
    case 'ANNULE':
      return 'bg-danger';
    default:
      return 'bg-secondary';
  }
};

export default function ListePaniers({ rafraichir, onEditer }) {
  const [paniers, setPaniers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token, userRole } = useAuth();

  const fetchPaniers = async () => {
    if (!token || userRole !== 'ADMIN') {
      setError("Vous n'avez pas les autorisations nécessaires pour accéder à cette page.");
      setLoading(false);
      return;
    }
    try {
      const response = await axios.get(`${API_URL}/all`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setPaniers(response.data);
    } catch (err) {
      setError("Impossible de charger les paniers. " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaniers();
  }, [rafraichir, token, userRole]);

  const handleDelete = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce panier ?")) {
      return;
    }
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setPaniers(paniers.filter(panier => panier._id !== id));
    } catch (err) {
      setError("Erreur lors de la suppression du panier.");
    }
  };

  if (loading) return <div className="text-center mt-5">Chargement des paniers...</div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>;

  return (
    <div className="w-100">
      {paniers.length === 0 ? (
        <p>Aucun panier trouvé.</p>
      ) : (
        <>
          {/* Tablette / Desktop */}
          <div className="table-responsive d-none d-md-block">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th>ID Panier</th>
                  <th>Utilisateur</th>
                  <th>Statut</th>
                  <th>Montant Total</th>
                  <th>Nombre d'articles</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paniers.map(panier => (
                  <tr key={panier._id}>
                    <td className="text-break">{panier._id}</td>
                    <td>{panier.user?.nom} {panier.user?.prenom}</td>
                    <td>
                      <span className={`badge text-nowrap ${getStatutBadgeClass(panier.statut)}`}>
                        {panier.statut}
                      </span>
                    </td>
                    <td className="text-nowrap">{panier.montantTotal} €</td>
                    <td>{panier.articles.length}</td>
                    <td>
                      <div className="d-flex flex-wrap gap-2">
                        <button
                          onClick={() => onEditer(panier)}
                          className="btn btn-sm btn-info"
                        >
                          Modifier
                        </button>
                        <button
                          onClick={() => handleDelete(panier._id)}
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
          <div className="d-md-none d-flex flex-column gap-3 mb-4">
            {paniers.map(panier => (
              <div key={panier._id} className="card shadow-sm border">
                <div className="card-body p-3">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <strong className="text-break" style={{ fontSize: '0.85rem' }}>
                      #{panier._id}
                    </strong>
                    <span className={`badge text-nowrap ${getStatutBadgeClass(panier.statut)}`}>
                      {panier.statut}
                    </span>
                  </div>

                  <div className="small mb-1">
                    <strong>Utilisateur :</strong> {panier.user?.nom} {panier.user?.prenom}
                  </div>
                  <div className="small mb-1">
                    <strong>Montant Total :</strong>{' '}
                    <span className="text-nowrap">{panier.montantTotal} €</span>
                  </div>
                  <div className="small mb-3">
                    <strong>Articles :</strong> {panier.articles.length}
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      onClick={() => onEditer(panier)}
                      className="btn btn-sm btn-info flex-fill"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(panier._id)}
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
