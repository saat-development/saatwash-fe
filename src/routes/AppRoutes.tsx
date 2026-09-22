import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Home from '../pages/Landing/Home';
import About from '../pages/Landing/About';
import Contact from '../pages/Landing/Contact';
import ProductList from '../pages/Marketplace/ProductList';
import ProductDetail from '../pages/Marketplace/ProductDetail';
import StaticPage from '../pages/StaticPage';
import PrivacyPolicy from '../pages/Landing/PrivacyPolicy';
import TermsOfService from '../pages/Landing/TermsOfService';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'marketplace',
        element: <ProductList />,
      },
      {
        path: 'marketplace/product/:id',
        element: <ProductDetail />,
      },

      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'privacy-policy',
        element: <PrivacyPolicy />,
      },
      {
        path: 'terms-of-service',
        element: <TermsOfService />,
      },
      {
        path: 'sustainability',
        element: (
          <StaticPage
            title="Sustainability"
            description="Explore SAAT Wash initiatives focused on responsible operations and cleaner solutions."
          />
        ),
      },
    ],
  },
]);

export default router;
