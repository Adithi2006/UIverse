import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const CategoryDetailPage = lazy(() => import('./pages/CategoryDetailPage').then((m) => ({ default: m.CategoryDetailPage })));
const ComponentsPage = lazy(() => import('./pages/ComponentsPage').then((m) => ({ default: m.ComponentsPage })));
const ExplorePage = lazy(() => import('./pages/ExplorePage').then((m) => ({ default: m.ExplorePage })));
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const LearnPage = lazy(() => import('./pages/LearnPage').then((m) => ({ default: m.LearnPage })));
const PlaceholderPage = lazy(() => import('./pages/PlaceholderPage').then((m) => ({ default: m.PlaceholderPage })));
const PlaygroundPage = lazy(() => import('./pages/PlaygroundPage').then((m) => ({ default: m.PlaygroundPage })));
const PlaygroundToolPage = lazy(() => import('./pages/PlaygroundToolPage').then((m) => ({ default: m.PlaygroundToolPage })));
const TutorialDetailPage = lazy(() => import('./pages/TutorialDetailPage').then((m) => ({ default: m.TutorialDetailPage })));
const ThreeDLabPage = lazy(() =>
  import('./pages/ThreeDLabPage').then((m) => ({ default: m.ThreeDLabPage }))
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center text-sm text-(--color-text-secondary)">
            Loading UIverse…
          </div>
        }
      >
        <Routes>
          <Route element={<RootLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/explore/:slug" element={<CategoryDetailPage />} />
          <Route
            path="/3d-lab"
            element={
              <Suspense
                fallback={
                  <div className="flex min-h-96 w-full items-center justify-center text-sm text-(--color-text-secondary)">
                    Loading 3D Lab…
                  </div>
                }
              >
                <ThreeDLabPage />
              </Suspense>
            }
          />
          <Route path="/playground" element={<PlaygroundPage />} />
          <Route path="/playground/:toolId" element={<PlaygroundToolPage />} />
          <Route path="/components" element={<ComponentsPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:slug" element={<TutorialDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="*"
            element={
              <PlaceholderPage
                route={{
                  path: '*',
                  label: 'Page Not Found',
                  description: 'No route matches this address yet.',
                  phaseHint: 'Routing Fallback',
                }}
                isNotFound
              />
            }
          />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
