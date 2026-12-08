import { useState, useEffect } from "react";
import "./AnimalsSection.css";

const API_KEY = import.meta.env.VITE_API_NINJAS_KEY;
const hasApiKey = Boolean(API_KEY && API_KEY !== "PLAK_HIER_JE_API_KEY");

const gardenAnimals = [
  "hedgehog",
  "squirrel",
  "rabbit",
  "robin",
  "frog",
  "butterfly",
  "bee",
  "fox",
];

function AnimalsSection() {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(hasApiKey);
  const [error, setError] = useState(
    hasApiKey ? "" : "Voeg je API-Ninjas key toe in opdracht-3/.env (VITE_API_NINJAS_KEY)."
  );

  useEffect(() => {
    if (!hasApiKey) {
      return;
    }

    async function fetchAnimals() {
      try {
        const requests = gardenAnimals.map((name) =>
          fetch(`https://api.api-ninjas.com/v1/animals?name=${name}`, {
            headers: {
              "X-Api-Key": API_KEY,
            },
          }).then((res) => {
            if (!res.ok) {
              throw new Error("Fout bij ophalen van de dieren API");
            }
            return res.json();
          })
        );

        const results = await Promise.all(requests);
        const list = results
          .map((data) => data[0])
          .filter((animal) => animal !== undefined);

        setAnimals(list);
      } catch (err) {
        console.log(err);
        setError("Kon de dieren niet ophalen van de API.");
      } finally {
        setLoading(false);
      }
    }

    fetchAnimals();
  }, []);

  return (
    <section
      className="animals-section"
      id="animals"
      aria-labelledby="animals-heading"
    >
      <div className="container">
        <h2 id="animals-heading" className="animals-heading">
          Garden Animals
        </h2>
        <p className="animals-subtitle">
          Animals you might encounter in your garden
        </p>

        {loading && (
          <p className="animals-status" role="status" aria-live="polite">
            Dieren laden...
          </p>
        )}
        {error && (
          <div className="alert alert-warning" role="alert">
            {error}
          </div>
        )}

        <div className="row">
          {animals.map((animal) => (
            <div key={animal.name} className="col-12 col-md-6 col-lg-4 mb-4">
              <article className="animal-box">
                <h3 className="animal-title">{animal.name}</h3>
                <p className="animal-desc">
                  {animal.characteristics?.slogan ||
                    animal.characteristics?.habitat ||
                    "Garden wildlife"}
                </p>
                {animal.characteristics?.diet && (
                  <p className="animal-meta">
                    <strong>Diet:</strong> {animal.characteristics.diet}
                  </p>
                )}
                {animal.characteristics?.habitat && (
                  <p className="animal-meta">
                    <strong>Habitat:</strong> {animal.characteristics.habitat}
                  </p>
                )}
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AnimalsSection;
