import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useScrollAnimation } from './components/useScrollAnimation';
import { AuthProvider } from './contexts/AuthContext';
import { BlogProvider } from './contexts/BlogContext';
import { NewsProvider } from './contexts/NewsContext';
import ScrollToTop from './components/ScrollToTop';
import RouteSeo from './components/RouteSeo';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

const HomePage = lazy(() => import('./pages/HomePage'));
const PlatformPage = lazy(() => import('./pages/PlatformPage'));
const SolutionsPage = lazy(() => import('./pages/SolutionsPage'));
const SecurityPage = lazy(() => import('./pages/SecurityPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'));
const ProductVideoPage = lazy(() => import('./pages/ProductVideoPage'));
const TracePage = lazy(() => import('./pages/TracePage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const BlogEditor = lazy(() => import('./pages/BlogEditor'));
const NewsEditor = lazy(() => import('./pages/NewsEditor'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const GettingStartedPage = lazy(() => import('./pages/support/GettingStartedPage'));
const VmDatabaseInstallPage = lazy(() => import('./pages/support/VmDatabaseInstallPage'));
const StandAloneInstallPage = lazy(() => import('./pages/support/StandAloneInstallPage'));
const DbTwigReadmePage = lazy(() => import('./pages/support/DbTwigReadmePage'));
const ReactIntegrationDemoPage = lazy(() => import('./pages/support/ReactIntegrationDemoPage'));
const RestApiPage = lazy(() => import('./pages/support/RestApiPage'));
const FaqsPage = lazy(() => import('./pages/support/FaqsPage'));
const TutorialsPage = lazy(() => import('./pages/support/TutorialsPage'));

function AppContent() {
  useScrollAnimation();

  return (
    <>
      <ScrollToTop />
      <RouteSeo />
      <div className="min-h-screen bg-white">
        <Header />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/platform" element={<PlatformPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/videos" element={<ProductVideoPage />} />
            <Route path="/trace" element={<TracePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/support/getting-started" element={<GettingStartedPage />} />
            <Route path="/support/vm-database-install" element={<VmDatabaseInstallPage />} />
            <Route path="/support/stand-alone-install" element={<StandAloneInstallPage />} />
            <Route path="/support/dbtwig-readme" element={<DbTwigReadmePage />} />
            <Route path="/support/react-integration-demo" element={<ReactIntegrationDemoPage />} />
            <Route path="/support/restapi" element={<RestApiPage />} />
            <Route path="/support/faqs" element={<FaqsPage />} />
            <Route path="/support/tutorials" element={<TutorialsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/blog/new" element={<ProtectedRoute><BlogEditor /></ProtectedRoute>} />
            <Route path="/admin/blog/edit/:id" element={<ProtectedRoute><BlogEditor /></ProtectedRoute>} />
            <Route path="/admin/news/new" element={<ProtectedRoute><NewsEditor /></ProtectedRoute>} />
            <Route path="/admin/news/edit/:id" element={<ProtectedRoute><NewsEditor /></ProtectedRoute>} />
          </Routes>
        </Suspense>
        <Footer />
      </div>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <BlogProvider>
        <NewsProvider>
          <Router>
            <AppContent />
          </Router>
        </NewsProvider>
      </BlogProvider>
    </AuthProvider>
  );
}

export default App;
