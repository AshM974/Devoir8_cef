import { useState } from "react";
import "../styles/formartisan.css";

export default function FormArtisan({ artisanNom }) {
  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    objet: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setOpen(false); // ferme le popup après envoi (tu peux enlever si tu veux)
  };

  const close = () => setOpen(false);

  return (
    <>
      {/* ✅ Bouton qui ouvre le formulaire */}
      <button type="button" className="btn_open_form" onClick={() => setOpen(true)}>
        Contacter l’artisan
      </button>

      {/* ✅ Popup */}
      {open && (
        <div className="modal_overlay" onClick={close} role="presentation">
          <div
            className="modal_content"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Contacter ${artisanNom}`}
          >
            <div className="modal_header">
              <h2>Contacter {artisanNom}</h2>
              <button type="button" className="modal_close" onClick={close} aria-label="Fermer">
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form_group">
                <label htmlFor="nom">Nom</label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  placeholder="Votre nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form_group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Votre Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form_group">
                <label htmlFor="objet">Objet</label>
                <input
                  type="text"
                  id="objet"
                  name="objet"
                  placeholder="Votre Demande"
                  value={formData.objet}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form_group">
                <label htmlFor="message">Message</label>
                <textarea
                  name="message"
                  id="message"
                  rows="5"
                  placeholder="Explique ta demande..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn_submit">
                Envoyer la demande
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}