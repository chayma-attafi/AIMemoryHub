import { useState } from 'react';
import { useProgress } from '../lib/progress';

export function DataPage() {
  const { exportJson, importJson } = useProgress();
  const [message, setMessage] = useState('');

  function download() {
    const blob = new Blob([exportJson()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `ai-memory-hub-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function upload(file: File | undefined) {
    if (!file) return;
    try {
      importJson(await file.text());
      setMessage('Données importées.');
    } catch {
      setMessage("Ce fichier n'est pas une sauvegarde valide.");
    }
  }

  return (
    <div className="page narrow">
      <h1>Mes données</h1>
      <section className="card stack">
        <p className="body">
          Ta progression, tes notes et tes ressources ajoutées sont enregistrées dans ce navigateur (localStorage). Exporte-les
          régulièrement pour ne rien perdre, ou pour les transférer sur un autre ordinateur.
        </p>
        <div className="row wrap">
          <button className="btn btn-primary" onClick={download}>
            Exporter (JSON)
          </button>
          <label className="btn">
            Importer une sauvegarde
            <input type="file" accept="application/json" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />
          </label>
        </div>
        {message && <p role="status">{message}</p>}
      </section>
    </div>
  );
}
