import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { usePanier } from '../contexts/PanierContext';

export default function Header() {
  const { token, userRole } = useAuth();
  const { nombreArticles } = usePanier();
  const navigate = useNavigate();

  const isLoggedIn = !!token;
  const isAdmin = userRole === 'ADMIN';

  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const closeMenus = () => {
    setIsNavOpen(false);
    setIsProfileMenuOpen(false);
  };

  const toggleProfileMenu = (e) => {
    e.preventDefault();
    setIsProfileMenuOpen((prev) => !prev);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    closeMenus();
    if (trimmed) {
      navigate(`/catalogue?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/catalogue');
    }
  };

  return (
    <header style={{ width: "100%", margin: 0, padding: 0 }}>
      <style>{`
        .profile-dropdown-menu {
          position: static;
          width: 100%;
          margin-top: 8px;
          box-shadow: none;
        }
        @media (min-width: 768px) {
          .profile-dropdown-menu {
            position: absolute;
            top: 100%;
            right: 0;
            left: auto;
            width: auto;
            min-width: 180px;
            margin-top: 6px;
            box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
            z-index: 1050;
          }
        }
      `}</style>

      <nav
        className="navbar navbar-expand-md"
        style={{
          backgroundColor: "#87CEEB",
          width: "100%",
          margin: 0,
          padding: "0 10px",
        }}
      >
        <div
          className="container-fluid"
          style={{
            maxWidth: "100%",
            width: "100%",
            margin: 0,
            padding: "0 10px",
          }}
        >
          <Link to="/" onClick={closeMenus}>
            <img
              src="/images/Logo1.png"
              alt="Logo"
              width="72"
              style={{ margin: "10px 0" }}
            />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarSupportedContent"
            aria-expanded={isNavOpen}
            aria-label="Toggle navigation"
            onClick={() => setIsNavOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className={`collapse navbar-collapse ${isNavOpen ? "show" : ""}`}
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav me-auto mb-2 mb-md-0">
              <li className="nav-item">
                <Link
                  className="nav-link active"
                  aria-current="page"
                  to="/"
                  style={{ fontWeight: "bold" }}
                  onClick={closeMenus}
                >
                  Accueil
                </Link>
              </li>

              {/* Menu selon le rôle */}
              {isAdmin ? (
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ fontWeight: "bold" }}
                  >
                    Pages de gestion
                  </a>
                  <ul className="dropdown-menu">
                    <li>
                      <Link className="dropdown-item" to="/catalogue" onClick={closeMenus}>
                        Catalogue
                      </Link>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/pageCategories" onClick={closeMenus}>
                        Gestion de catégorie
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/pageImages" onClick={closeMenus}>
                        Gestion des images
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/pageArticles" onClick={closeMenus}>
                        Gestion des articles
                      </Link>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/pagePaniers" onClick={closeMenus}>
                        Gestion des paniers
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/pageCommandes" onClick={closeMenus}>
                        Gestion des commandes
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/pageLigneCommandes" onClick={closeMenus}>
                        Gestion des lignes de commande
                      </Link>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/users" onClick={closeMenus}>
                        Gestion des utilisateurs
                      </Link>
                    </li>
                  </ul>
                </li>
              ) : (
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/catalogue"
                    style={{ fontWeight: "bold" }}
                    onClick={closeMenus}
                  >
                    Catalogue
                  </Link>
                </li>
              )}
            </ul>

            <form className="d-flex my-2 my-md-0" role="recherche" onSubmit={handleSearchSubmit}>
              <input
                className="form-control me-2"
                type="text"
                placeholder="Recherche"
                aria-label="recherche"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  backgroundColor: "#F5F5F5",
                  borderRadius: "10px",
                  minWidth: "120px",
                }}
              />

              <button
                className="btn btn-outline-success"
                type="submit"
                style={{
                  backgroundColor: "#2563EB",
                  borderColor: "#2563EB",
                  color: "#F5F5F5",
                  borderRadius: "10px",
                }}
              >
                Recherche
              </button>
            </form>

            <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center ms-md-3 mt-2 mt-md-0 flex-shrink-0">
              <div className="d-flex align-items-center gap-3">
                <div className="icone_panier position-relative">
                  <Link to="/panier" style={{ textDecoration: "none" }} onClick={closeMenus}>
                    <img
                      src="/images/icone_panier.png"
                      alt="logo_panier"
                      width="44"
                    />
                    {nombreArticles > 0 && (
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                        {nombreArticles}
                        <span className="visually-hidden">
                          articles dans le panier
                        </span>
                      </span>
                    )}
                  </Link>
                </div>

                <div className="dropdown position-relative flex-grow-1 flex-md-grow-0">
                  <a
                    className="nav-link text-nowrap d-inline-flex align-items-center"
                    href="#"
                    role="button"
                    onClick={toggleProfileMenu}
                    aria-expanded={isProfileMenuOpen}
                    style={{ cursor: "pointer" }}
                  >
                    {isLoggedIn ? (
                      <img
                        src="/images/icons8-avatar-30.png"
                        alt="Avatar"
                        width="30"
                        height="30"
                        className="rounded-circle me-1"
                      />
                    ) : (
                      "Mon Compte"
                    )}
                  </a>

                  {isProfileMenuOpen && (
                    <ul className="dropdown-menu show profile-dropdown-menu">
                      {!isLoggedIn ? (
                        <>
                          <li>
                            <Link className="dropdown-item" to="/login" onClick={closeMenus}>
                              Connexion
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/signup" onClick={closeMenus}>
                              Inscription
                            </Link>
                          </li>
                        </>
                      ) : (
                        <>
                          <li>
                            <Link className="dropdown-item" to="/profile" onClick={closeMenus}>
                              Mon Profil
                            </Link>
                          </li>
                          <li>
                            <hr className="dropdown-divider" />
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/logout" onClick={closeMenus}>
                              Déconnexion
                            </Link>
                          </li>
                        </>
                      )}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}














// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { usePanier } from '../contexts/PanierContext';

// export default function Header() {
//   const { token, userRole, userPrenom } = useAuth();
//   const { nombreArticles } = usePanier();
//   const navigate = useNavigate();

//   const isLoggedIn = !!token;
//   const isAdmin = userRole === 'ADMIN';

//   const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');

//   const toggleProfileMenu = (e) => {
//     e.preventDefault();
//     setIsProfileMenuOpen(!isProfileMenuOpen);
//   };

//   const handleSearchSubmit = (e) => {
//     e.preventDefault();
//     const trimmed = searchTerm.trim();
//     if (trimmed) {
//       navigate(`/catalogue?search=${encodeURIComponent(trimmed)}`);
//     } else {
//       navigate('/catalogue');
//     }
//   };

//   return (
//     <header
//       style={{
//         width: "100vw",
//         margin: 0,
//         padding: 0,
//       }}
//     >
//       <nav
//         className="navbar navbar-expand-lg"
//         style={{
//           backgroundColor: "#87CEEB",
//           width: "100%",
//           margin: 0,
//           padding: "0 10px",
//         }}
//       >
//         <div
//           className="container-fluid"
//           style={{
//             maxWidth: "100%",
//             width: "100%",
//             margin: 0,
//             padding: "0 10px",
//           }}
//         >
//           <img
//             src="/images/Logo1.png"
//             alt="Logo"
//             width="80"
//             style={{ margin: "10px 0" }}
//           />

//           <button
//             className="navbar-toggler"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#navbarSupportedContent"
//             aria-controls="navbarSupportedContent"
//             aria-expanded="false"
//             aria-label="Toggle navigation"
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           <div className="collapse navbar-collapse" id="navbarSupportedContent">
//             <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//               <li className="nav-item">
//                 <Link
//                   className="nav-link active"
//                   aria-current="page"
//                   to="/"
//                   style={{ fontWeight: "bold" }}
//                 >
//                   Accueil
//                 </Link>
//               </li>

//               {/* Menu selon le rôle */}
//               {isAdmin ? (
//                 <li className="nav-item dropdown">
//                   <a
//                     className="nav-link dropdown-toggle"
//                     href="#"
//                     role="button"
//                     data-bs-toggle="dropdown"
//                     aria-expanded="false"
//                     style={{ fontWeight: "bold" }}
//                   >
//                     Pages de gestion
//                   </a>
//                   <ul className="dropdown-menu">
//                     <li>
//                       <Link className="dropdown-item" to="/catalogue">
//                         Catalogue
//                       </Link>
//                     </li>
//                     <li>
//                       <hr className="dropdown-divider" />
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pageCategories">
//                         Gestion de catégorie
//                       </Link>
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pageImages">
//                         Gestion des images
//                       </Link>
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pageArticles">
//                         Gestion des articles
//                       </Link>
//                     </li>
//                     <li>
//                       <hr className="dropdown-divider" />
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pagePaniers">
//                         Gestion des paniers
//                       </Link>
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pageCommandes">
//                         Gestion des commandes
//                       </Link>
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pageLigneCommandes">
//                         Gestion des lignes de commande
//                       </Link>
//                     </li>
//                     <li>
//                       <hr className="dropdown-divider" />
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/users">
//                         Gestion des utilisateurs
//                       </Link>
//                     </li>
//                   </ul>
//                 </li>
//               ) : (
//                 <li className="nav-item">
//                   <Link
//                     className="nav-link"
//                     to="/catalogue"
//                     style={{ fontWeight: "bold" }}
//                   >
//                     Catalogue
//                   </Link>
//                 </li>
//               )}
//             </ul>

//             <form className="d-flex" role="recherche" onSubmit={handleSearchSubmit}>
//               <input
//                 className="form-control me-2"
//                 type="text"
//                 placeholder="Recherche"
//                 aria-label="recherche"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 style={{
//                   backgroundColor: "#F5F5F5",
//                   borderRadius: "10px",
//                 }}
//               />

//               <button
//                 className="btn btn-outline-success"
//                 type="submit"
//                 style={{
//                   backgroundColor: "#2563EB",
//                   borderColor: "#2563EB",
//                   color: "#F5F5F5",
//                   borderRadius: "10px",
//                 }}
//               >
//                 Recherche
//               </button>
//             </form>

//             <div className="d-flex align-items-center ms-3">
//               <div className="icone_panier position-relative me-3">
//                 <Link to="/panier" style={{ textDecoration: "none" }}>
//                   <img
//                     src="/images/icone_panier.png"
//                     alt="logo_panier"
//                     width="50"
//                   />
//                   {nombreArticles > 0 && (
//                     <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
//                       {nombreArticles}
//                       <span className="visually-hidden">
//                         articles dans le panier
//                       </span>
//                     </span>
//                   )}
//                 </Link>
//               </div>

//               <li className="nav-item dropdown list-unstyled">
//                 <a
//                   className="nav-link"
//                   href="#"
//                   role="button"
//                   onClick={toggleProfileMenu}
//                   aria-expanded={isProfileMenuOpen}
//                   style={{ cursor: "pointer" }}
//                 >
//                   {isLoggedIn ? (
//                     <>
//                       <img
//                         src="/images/icons8-avatar-30.png"
//                         alt="Avatar"
//                         width="30"
//                         height="30"
//                         className="rounded-circle me-1"
//                       />
//                     </>
//                   ) : (
//                     "Mon Compte"
//                   )}
//                 </a>

//                 {isProfileMenuOpen && (
//                   <ul
//                     className="dropdown-menu dropdown-menu-end show"
//                     style={{
//                       position: "absolute",
//                       inset: "auto 0px 0px auto",
//                       margin: "0px",
//                       transform: "translate3d(0px, 40px, 0px)",
//                     }}
//                   >
//                     {!isLoggedIn ? (
//                       <>
//                         <li>
//                           <Link
//                             className="dropdown-item"
//                             to="/login"
//                             onClick={() => setIsProfileMenuOpen(false)}
//                           >
//                             Connexion
//                           </Link>
//                         </li>
//                         <li>
//                           <Link
//                             className="dropdown-item"
//                             to="/signup"
//                             onClick={() => setIsProfileMenuOpen(false)}
//                           >
//                             Inscription
//                           </Link>
//                         </li>
//                       </>
//                     ) : (
//                       <>
//                         <li>
//                           <Link
//                             className="dropdown-item"
//                             to="/profile"
//                             onClick={() => setIsProfileMenuOpen(false)}
//                           >
//                             Mon Profil
//                           </Link>
//                         </li>
//                         <li>
//                           <hr className="dropdown-divider" />
//                         </li>
//                         <li>
//                           <Link
//                             className="dropdown-item"
//                             to="/logout"
//                             onClick={() => setIsProfileMenuOpen(false)}
//                           >
//                             Déconnexion
//                           </Link>
//                         </li>
//                       </>
//                     )}
//                   </ul>
//                 )}
//               </li>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// }









// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { usePanier } from '../contexts/PanierContext';

// export default function Header() {
//   const { token, userRole, userPrenom } = useAuth();
//   const { nombreArticles } = usePanier();
//   const isLoggedIn = !!token;
//   const isAdmin = userRole === 'ADMIN';

//   const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

//   const toggleProfileMenu = (e) => {
//     e.preventDefault();
//     setIsProfileMenuOpen(!isProfileMenuOpen);
//   };

//   return (
//     <header
//       style={{
//         width: "100vw",
//         margin: 0,
//         padding: 0,
//       }}
//     >
//       <nav
//         className="navbar navbar-expand-lg"
//         style={{
//           backgroundColor: "#87CEEB",
//           width: "100%",
//           margin: 0,
//           padding: "0 10px",
//         }}
//       >
//         <div
//           className="container-fluid"
//           style={{
//             maxWidth: "100%",
//             width: "100%",
//             margin: 0,
//             padding: "0 10px",
//           }}
//         >
//           <img
//             src="/images/Logo1.png"
//             alt="Logo"
//             width="80"
//             style={{ margin: "10px 0" }}
//           />

//           <button
//             className="navbar-toggler"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#navbarSupportedContent"
//             aria-controls="navbarSupportedContent"
//             aria-expanded="false"
//             aria-label="Toggle navigation"
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           <div className="collapse navbar-collapse" id="navbarSupportedContent">
//             <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//               <li className="nav-item">
//                 <Link
//                   className="nav-link active"
//                   aria-current="page"
//                   to="/"
//                   style={{ fontWeight: "bold" }}
//                 >
//                   Accueil
//                 </Link>
//               </li>

//               {/* Menu selon le rôle */}
//               {isAdmin ? (
//                 <li className="nav-item dropdown">
//                   <a
//                     className="nav-link dropdown-toggle"
//                     href="#"
//                     role="button"
//                     data-bs-toggle="dropdown"
//                     aria-expanded="false"
//                     style={{ fontWeight: "bold" }}
//                   >
//                     Pages de gestion
//                   </a>
//                   <ul className="dropdown-menu">
//                     <li>
//                       <Link className="dropdown-item" to="/catalogue">
//                         Catalogue
//                       </Link>
//                     </li>
//                     <li>
//                       <hr className="dropdown-divider" />
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pageCategories">
//                         Gestion de catégorie
//                       </Link>
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pageImages">
//                         Gestion des images
//                       </Link>
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pageArticles">
//                         Gestion des articles
//                       </Link>
//                     </li>
//                     <li>
//                       <hr className="dropdown-divider" />
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pagePaniers">
//                         Gestion des paniers
//                       </Link>
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pageCommandes">
//                         Gestion des commandes
//                       </Link>
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/pageLigneCommandes">
//                         Gestion des lignes de commande
//                       </Link>
//                     </li>
//                     <li>
//                       <hr className="dropdown-divider" />
//                     </li>
//                     <li>
//                       <Link className="dropdown-item" to="/users">
//                         Gestion des utilisateurs
//                       </Link>
//                     </li>
//                   </ul>
//                 </li>
//               ) : (
//                 <li className="nav-item">
//                   <Link
//                     className="nav-link"
//                     to="/catalogue"
//                     style={{ fontWeight: "bold" }}
//                   >
//                     Catalogue
//                   </Link>
//                 </li>
//               )}
//             </ul>

//             <form className="d-flex" role="recherche">
//               <input
//                 className="form-control me-2"
//                 type="text"
//                 placeholder="Recherche"
//                 aria-label="recherche"
//                 style={{
//                   backgroundColor: "#F5F5F5",
//                   borderRadius: "10px",
//                 }}
//               />

//               <button
//                 className="btn btn-outline-success"
//                 type="submit"
//                 style={{
//                   backgroundColor: "#2563EB",
//                   borderColor: "#2563EB",
//                   color: "#F5F5F5",
//                   borderRadius: "10px",
//                 }}
//               >
//                 Recherche
//               </button>
//             </form>

//             <div className="d-flex align-items-center ms-3">
//               <div className="icone_panier position-relative me-3">
//                 <Link to="/panier" style={{ textDecoration: "none" }}>
//                   <img
//                     src="/images/icone_panier.png"
//                     alt="logo_panier"
//                     width="50"
//                   />
//                   {nombreArticles > 0 && (
//                     <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
//                       {nombreArticles}
//                       <span className="visually-hidden">
//                         articles dans le panier
//                       </span>
//                     </span>
//                   )}
//                 </Link>
//               </div>

//               <li className="nav-item dropdown list-unstyled">
//                 <a
//                   className="nav-link"
//                   href="#"
//                   role="button"
//                   onClick={toggleProfileMenu}
//                   aria-expanded={isProfileMenuOpen}
//                   style={{ cursor: "pointer" }}
//                 >
//                   {isLoggedIn ? (
//                     <>
//                       <img
//                         src="/images/icons8-avatar-30.png"
//                         alt="Avatar"
//                         width="30"
//                         height="30"
//                         className="rounded-circle me-1"
//                       />
//                     </>
//                   ) : (
//                     "Mon Compte"
//                   )}
//                 </a>

//                 {isProfileMenuOpen && (
//                   <ul
//                     className="dropdown-menu dropdown-menu-end show"
//                     style={{
//                       position: "absolute",
//                       inset: "auto 0px 0px auto",
//                       margin: "0px",
//                       transform: "translate3d(0px, 40px, 0px)",
//                     }}
//                   >
//                     {!isLoggedIn ? (
//                       <>
//                         <li>
//                           <Link
//                             className="dropdown-item"
//                             to="/login"
//                             onClick={() => setIsProfileMenuOpen(false)}
//                           >
//                             Connexion
//                           </Link>
//                         </li>
//                         <li>
//                           <Link
//                             className="dropdown-item"
//                             to="/signup"
//                             onClick={() => setIsProfileMenuOpen(false)}
//                           >
//                             Inscription
//                           </Link>
//                         </li>
//                       </>
//                     ) : (
//                       <>
//                         <li>
//                           <Link
//                             className="dropdown-item"
//                             to="/profile"
//                             onClick={() => setIsProfileMenuOpen(false)}
//                           >
//                             Mon Profil
//                           </Link>
//                         </li>
//                         <li>
//                           <hr className="dropdown-divider" />
//                         </li>
//                         <li>
//                           <Link
//                             className="dropdown-item"
//                             to="/logout"
//                             onClick={() => setIsProfileMenuOpen(false)}
//                           >
//                             Déconnexion
//                           </Link>
//                         </li>
//                       </>
//                     )}
//                   </ul>
//                 )}
//               </li>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// }

