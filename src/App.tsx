/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import { 
  HomePage, 
  AboutPage, 
  ContactPage, 
  PrivacyPage, 
  TermsPage, 
  Layout, 
  ServiceWrapper 
} from './components.tsx';

const ServiceRoute = () => {
  const { slug } = useParams<{ slug: string }>();
  return <ServiceWrapper slug={slug || ''} />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/services/:slug" element={<ServiceRoute />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

