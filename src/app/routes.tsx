import { createBrowserRouter, Outlet } from 'react-router';
import { CompareProvider } from './context/CompareContext';
import { GlobalStyles } from './components/GlobalStyles';
import { Navbar } from './components/Navbar';
import { CompareBar } from './components/CompareBar';
import Home from './pages/Home';
import Directory from './pages/Directory';
import SchoolDetail from './pages/SchoolDetail';
import Transport from './pages/Transport';
import Admission from './pages/Admission';
import Compare from './pages/Compare';

function Root() {
  return (
    <CompareProvider>
      <GlobalStyles />
      <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
        <Navbar />
        <Outlet />
        <CompareBar />
      </div>
    </CompareProvider>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'directory', Component: Directory },
      { path: 'school/:id', Component: SchoolDetail },
      { path: 'school/:id/transport', Component: Transport },
      { path: 'admission', Component: Admission },
      { path: 'compare', Component: Compare },
    ],
  },
]);