import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';

// Layouts
import WebsiteLayout from './components/layout/WebsiteLayout';
import AdminLayout from './components/layout/AdminLayout';
import AgentLayout from './components/layout/AgentLayout';

// Loading
const Loading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
  </div>
);

// Website Pages
const Home = lazy(() => import('./pages/website/Home'));
const About = lazy(() => import('./pages/website/About'));
const Services = lazy(() => import('./pages/website/Services'));
const StudyCyprus = lazy(() => import('./pages/website/StudyCyprus'));
const Universities = lazy(() => import('./pages/website/Universities'));
const UniversityDetail = lazy(() => import('./pages/website/UniversityDetail'));
const AdmissionProcess = lazy(() => import('./pages/website/AdmissionProcess'));
const Testimonials = lazy(() => import('./pages/website/Testimonials'));
const FAQs = lazy(() => import('./pages/website/FAQs'));
const Blog = lazy(() => import('./pages/website/Blog'));
const BlogDetail = lazy(() => import('./pages/website/BlogDetail'));
const Contact = lazy(() => import('./pages/website/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/website/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/website/Terms'));
const NotFound = lazy(() => import('./pages/website/NotFound'));

// Admin Pages
const AdminLogin = lazy(() => import('./pages/admin/Login'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminLeads = lazy(() => import('./pages/admin/Leads'));
const AdminLeadDetail = lazy(() => import('./pages/admin/LeadDetail'));
const AdminAgents = lazy(() => import('./pages/admin/Agents'));
const AdminBlogs = lazy(() => import('./pages/admin/Blogs'));
const AdminBlogEdit = lazy(() => import('./pages/admin/BlogEdit'));
const AdminUniversities = lazy(() => import('./pages/admin/Universities'));
const AdminTestimonials = lazy(() => import('./pages/admin/Testimonials'));
const AdminContacts = lazy(() => import('./pages/admin/Contacts'));
const AdminSettings = lazy(() => import('./pages/admin/Settings'));

// Agent Pages
const AgentLogin = lazy(() => import('./pages/agent/Login'));
const AgentDashboard = lazy(() => import('./pages/agent/Dashboard'));
const AgentLeads = lazy(() => import('./pages/agent/Leads'));

const ProtectedRoute = ({ children, role }) => {
  const { isAuthenticated, user, loading } = useAuth();
  if (loading) return <Loading />;
  if (!isAuthenticated) return <Navigate to={role === 'agent' ? '/agent/login' : '/admin/login'} />;
  if (role && user?.role !== role && user?.role !== 'super_admin') return <Navigate to="/" />;
  return children;
};

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        {/* Website Routes */}
        <Route element={<WebsiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/study-in-cyprus" element={<StudyCyprus />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/universities/:slug" element={<UniversityDetail />} />
          <Route path="/admission-process" element={<AdmissionProcess />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<AdminDashboard />} />
          <Route path="leads" element={<AdminLeads />} />
          <Route path="leads/:id" element={<AdminLeadDetail />} />
          <Route path="agents" element={<AdminAgents />} />
          <Route path="blogs" element={<AdminBlogs />} />
          <Route path="blogs/:id" element={<AdminBlogEdit />} />
          <Route path="universities" element={<AdminUniversities />} />
          <Route path="testimonials" element={<AdminTestimonials />} />
          <Route path="contacts" element={<AdminContacts />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* Agent Routes */}
        <Route path="/agent/login" element={<AgentLogin />} />
        <Route path="/agent" element={
          <ProtectedRoute role="agent">
            <AgentLayout />
          </ProtectedRoute>
        }>
          <Route index element={<AgentDashboard />} />
          <Route path="leads" element={<AgentLeads />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
