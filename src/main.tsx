import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from './lib/progress';
import { Layout } from './components/Layout';
import { ExplorerPage } from './pages/ExplorerPage';
import { ChapterPage } from './pages/ChapterPage';
import { ConceptPage } from './pages/ConceptPage';
import { LibraryPage } from './pages/LibraryPage';
import { CertsPage } from './pages/CertsPage';
import { CertPage } from './pages/CertPage';
import { InterviewPage } from './pages/InterviewPage';
import { DataPage } from './pages/DataPage';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<ExplorerPage />} />
            <Route path="chapitre/:id" element={<ChapterPage />} />
            <Route path="concept/:slug" element={<ConceptPage />} />
            <Route path="bibliotheque" element={<LibraryPage />} />
            <Route path="certifications" element={<CertsPage />} />
            <Route path="certifications/:id" element={<CertPage />} />
            <Route path="entretien" element={<InterviewPage />} />
            <Route path="donnees" element={<DataPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  </StrictMode>,
);
