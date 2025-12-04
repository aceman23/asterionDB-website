import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useScrollAnimation } from './components/useScrollAnimation';
import { BlogProvider } from './contexts/BlogContext';
import { NewsProvider } from './contexts/NewsContext';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PlatformPage from './pages/PlatformPage';
import SolutionsPage from './pages/SolutionsPage';
import SecurityPage from './pages/SecurityPage';
import PricingPage from './pages/PricingPage';
import ResourcesPage from './pages/ResourcesPage';
import ProductVideoPage from './pages/ProductVideoPage';
import TracePage from './pages/TracePage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import NewsPage from './pages/NewsPage';
import AdminDashboard from './pages/AdminDashboard';
import BlogEditor from './pages/BlogEditor';
import NewsEditor from './pages/NewsEditor';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';

function AppContent() {
  useScrollAnimation();

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen bg-white">
        <Header />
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
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/blog/new" element={<BlogEditor />} />
          <Route path="/admin/blog/edit/:id" element={<BlogEditor />} />
          <Route path="/admin/news/new" element={<NewsEditor />} />
          <Route path="/admin/news/edit/:id" element={<NewsEditor />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}

function App() {
  return (
    <BlogProvider>
      <NewsProvider>
        <Router>
          <AppContent />
        </Router>
      </NewsProvider>
    </BlogProvider>
  );
}

export default App;