import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ScrollToTop } from './components/common/ScrollToTop';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Clients } from './pages/Clients';
import { Vision } from './pages/Vision';
import { Contact } from './pages/Contact';
import { Career } from './pages/Career';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';

const NotFoundPage = () => (
  <section className="flex min-h-[65vh] flex-col items-center justify-center bg-brand-surface px-4 py-20 text-center">
    <span className="rounded-full bg-yunify-soft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-purple">
      404
    </span>
    <h1 className="mt-4 font-display text-3xl font-extrabold text-brand-navy sm:text-4xl">
      Page Not Found
    </h1>
    <p className="mt-2 max-w-md text-sm text-brand-navy/70">
      The page you are looking for does not exist or has been moved.
    </p>
    <Link
      to="/"
      className="bg-yunify-gradient mt-6 inline-flex rounded-full px-6 py-3 text-sm font-semibold text-white shadow-glow"
    >
      Return to Home
    </Link>
  </section>
);

export const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white text-brand-navy">
          <Navbar />
          <main id="main-content" className="flex-1" tabIndex={-1}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/clients" element={<Clients />} />
              <Route path="/vision" element={<Vision />} />
              <Route path="/career" element={<Career />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
