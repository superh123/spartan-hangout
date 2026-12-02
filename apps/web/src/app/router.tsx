import { createBrowserRouter } from 'react-router';
import { EmptyState } from '../components/EmptyState.js';
import { NotFoundPage } from './NotFoundPage.js';

/** Reconstructed scaffold: the original feature router is restored at integration. */
export const router = createBrowserRouter([
  { path: '/', element: <EmptyState title="Spartan Hangout" description="Shared project scaffold. Feature integration pending." /> },
  { path: '*', element: <NotFoundPage /> },
]);
