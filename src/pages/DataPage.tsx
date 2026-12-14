import { useState } from 'react';
import { useProgress } from '../lib/progress';
import { tr } from '../lib/lang';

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
      setMessage(tr('Données importées.', 'Data imported.'));
    } catch {
      setMessage(tr("Ce fichier n'est pas une sauvegarde valide.", 'This file is not a valid backup.'));
    }
  }

  return (
    <div className="page narrow">
      <h1>{tr('Mes données', 'My data')}</h1>
      <section className="card stack">
        <p className="body">
          {tr('Ta progression, tes notes et tes ressources ajoutées sont enregistrées dans ce navigateur (localStorage). Exporte-les régulièrement pour ne rien perdre, ou pour les transférer sur un autre ordinateur.', 'Your progress, notes and added resources are saved in this browser (localStorage). Export them regularly so you lose nothing, or to move them to another computer.')}
        </p>
        <div className="row wrap">
          <button className="btn btn-primary" onClick={download}>
            {tr('Exporter (JSON)', 'Export (JSON)')}
          </button>
          <label className="btn">
            {tr('Importer une sauvegarde', 'Import a backup')}
            <input type="file" accept="application/json" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />
          </label>
        </div>
        {message && <p role="status">{message}</p>}
      </section>
    </div>
  );
}
