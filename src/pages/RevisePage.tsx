import { useSearchParams } from 'react-router-dom';
import { CertsPage } from './CertsPage';
import { InterviewPage } from './InterviewPage';
import { tr } from '../lib/lang';

/** Réviser : les questions d'entretien et les certifications Claude, en deux onglets. */
export function RevisePage() {
  const [params, setParams] = useSearchParams();
  const certs = params.get('vue') === 'certifications';

  return (
    <div className="revise">
      <div className="rev-tabs" role="tablist" aria-label={tr('Réviser', 'Review')}>
        <button role="tab" aria-selected={!certs} className={!certs ? 'on' : ''} onClick={() => setParams({})}>
          {tr("Questions d'entretien", 'Interview questions')}
        </button>
        <button role="tab" aria-selected={certs} className={certs ? 'on' : ''} onClick={() => setParams({ vue: 'certifications' })}>
          {tr('Certifications Claude', 'Claude certifications')}
        </button>
      </div>
      {certs ? <CertsPage /> : <InterviewPage />}
    </div>
  );
}
