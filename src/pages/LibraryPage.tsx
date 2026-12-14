import { useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CONCEPTS } from '../data/concepts';
import { ALL_CONCEPT_REFS, MODULES } from '../data/modules';
import type { Level, Resource, ResourceSource, ResourceType } from '../data/types';
import { ResourceRow } from '../components/ui';
import { RESOURCE_STATUS_LABEL, useProgress, type ResourceStatus } from '../lib/progress';
import { allResources, moduleLabel } from '../lib/selectors';
import { levelName, term, tr } from '../lib/lang';

const SOURCES: ResourceSource[] = ['Hugging Face', 'Kaggle', 'GitHub', 'Anthropic', 'DeepLearning.AI', 'Google', 'Université', 'YouTube', 'Blog', 'Paper', 'Autre'];
const TYPES: ResourceType[] = ['Cours', 'Article', 'Paper', 'Vidéo', 'Repo', 'Docs', 'Livre', 'Outil'];
const LEVELS: Level[] = ['Beginner', 'Intermediate', 'Advanced'];

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function LibraryPage() {
  const { state, setResourceStatus, addResource, removeResource } = useProgress();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const [mod, setMod] = useState('');
  const [source, setSource] = useState('');
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');

  const all = allResources(state.customResources);
  const filtered = useMemo(
    () =>
      all.filter(
        (r) =>
          (!q || norm(`${r.title} ${r.description} ${r.source}`).includes(norm(q))) &&
          (!mod || r.modules.includes(mod)) &&
          (!source || r.source === source) &&
          (!type || r.type === type) &&
          (!status || (status === 'aucun' ? !state.resources[r.id] : state.resources[r.id] === status)),
      ),
    [all, q, mod, source, type, status, state.resources],
  );

  const conceptHits = q
    ? ALL_CONCEPT_REFS.filter((c) => norm(c.title).includes(norm(q)) || norm(CONCEPTS.find((f) => f.slug === c.slug)?.tldr ?? '').includes(norm(q)))
    : [];

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>{tr('Bibliothèque', 'Library')}</h1>
          <p className="muted">
            {all.length} {tr('ressources sélectionnées : Hugging Face, Kaggle, GitHub, Anthropic, cours universitaires, papers…', 'curated resources: Hugging Face, Kaggle, GitHub, Anthropic, university courses, papers…')}
          </p>
        </div>
      </header>

      <AddResourceForm onAdd={addResource} />

      <section className="card">
        <div className="filters">
          <div className="field">
            <label htmlFor="f-q">{tr('Recherche', 'Search')}</label>
            <input id="f-q" className="input" value={q} placeholder={tr('Titre, sujet, source…', 'Title, topic, source…')} onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {})} />
          </div>
          <Select id="f-mod" label="Module" value={mod} onChange={setMod} options={MODULES.map((m) => [m.id, `${m.num} · ${m.name}`])} />
          <Select id="f-src" label="Source" value={source} onChange={setSource} options={SOURCES.map((s) => [s, term(s)])} />
          <Select id="f-type" label="Type" value={type} onChange={setType} options={TYPES.map((t) => [t, term(t)])} />
          <Select
            id="f-status"
            label={tr('Mon statut', 'My status')}
            value={status}
            onChange={setStatus}
            options={[['aucun', tr('Pas commencé', 'Not started')], ...Object.entries(RESOURCE_STATUS_LABEL)]}
          />
        </div>

        {conceptHits.length > 0 && (
          <div className="chip-group">
            <div className="muted small">{tr('Concepts correspondants', 'Matching concepts')}</div>
            <div className="chips">
              {conceptHits.map((c) => (
                <Link key={c.slug} to={`/concept/${c.slug}`} className="chip chip-accent">
                  {c.title}
                </Link>
              ))}
            </div>
          </div>
        )}

        <p className="muted small">{filtered.length} {tr('résultat(s)', 'result(s)')}</p>
        {filtered.map((r) => (
          <ResourceRow key={r.id} r={r}>
            <div className="row-actions">
              <span className="muted small">{r.modules.map(moduleLabel).join(', ')}</span>
              <label className="sr-only" htmlFor={`st-${r.id}`}>
                {tr('Statut de', 'Status of')} {r.title}
              </label>
              <select
                id={`st-${r.id}`}
                className="select small-select"
                value={state.resources[r.id] ?? ''}
                onChange={(e) => setResourceStatus(r.id, (e.target.value || undefined) as ResourceStatus | undefined)}
              >
                <option value="">—</option>
                {Object.entries(RESOURCE_STATUS_LABEL).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              {r.custom && (
                <button className="btn btn-ghost" onClick={() => removeResource(r.id)}>
                  {tr('Supprimer', 'Delete')}
                </button>
              )}
            </div>
          </ResourceRow>
        ))}
      </section>
    </div>
  );
}

function Select({ id, label, value, onChange, options }: { id: string; label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} className="select" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{tr('Tous', 'All')}</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </div>
  );
}

function AddResourceForm({ onAdd }: { onAdd: (r: Resource) => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', url: '', source: 'Autre' as ResourceSource, type: 'Cours' as ResourceType, module: 'llm', level: 'Beginner' as Level, description: '' });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  function submit(e: FormEvent) {
    e.preventDefault();
    onAdd({
      id: `custom-${Date.now()}`,
      title: form.title,
      url: form.url,
      source: form.source,
      type: form.type,
      modules: [form.module],
      level: form.level,
      description: form.description,
      custom: true,
    });
    setForm({ ...form, title: '', url: '', description: '' });
    setOpen(false);
  }

  if (!open) {
    return (
      <div>
        <button className="btn btn-primary" onClick={() => setOpen(true)}>
          {tr('+ Ajouter une ressource', '+ Add a resource')}
        </button>
      </div>
    );
  }

  return (
    <form className="card add-form" onSubmit={submit}>
      <h2>{tr('Nouvelle ressource', 'New resource')}</h2>
      <div className="filters">
        <div className="field wide">
          <label htmlFor="a-url">URL</label>
          <input id="a-url" className="input" type="url" required value={form.url} onChange={set('url')} placeholder="https://…" />
        </div>
        <div className="field wide">
          <label htmlFor="a-title">{tr('Titre', 'Title')}</label>
          <input id="a-title" className="input" required value={form.title} onChange={set('title')} />
        </div>
        <div className="field">
          <label htmlFor="a-src">Source</label>
          <select id="a-src" className="select" value={form.source} onChange={set('source')}>
            {SOURCES.map((s) => (
              <option key={s} value={s}>{term(s)}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="a-type">Type</label>
          <select id="a-type" className="select" value={form.type} onChange={set('type')}>
            {TYPES.map((t) => (
              <option key={t} value={t}>{term(t)}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="a-mod">Module</label>
          <select id="a-mod" className="select" value={form.module} onChange={set('module')}>
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.num} · {m.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="a-level">{tr('Niveau', 'Level')}</label>
          <select id="a-level" className="select" value={form.level} onChange={set('level')}>
            {LEVELS.map((l) => (
              <option key={l} value={l}>{levelName(l)}</option>
            ))}
          </select>
        </div>
        <div className="field wide">
          <label htmlFor="a-desc">{tr('Pourquoi cette ressource ?', 'Why this resource?')}</label>
          <input id="a-desc" className="input" value={form.description} onChange={set('description')} />
        </div>
      </div>
      <div className="row">
        <button className="btn btn-primary" type="submit">
          {tr('Enregistrer', 'Save')}
        </button>
        <button className="btn" type="button" onClick={() => setOpen(false)}>
          {tr('Annuler', 'Cancel')}
        </button>
      </div>
    </form>
  );
}
