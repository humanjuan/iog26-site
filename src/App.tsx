import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout.tsx'
import '@/styles/index.css'
import Landing from "./layout/Landing.tsx";

const PrivacyProductRedirect = lazy(() => import('@/pages/privacy/PrivacyProductRedirect.tsx'));
const PrivacyIOG26ES = lazy(() => import('@/pages/privacy/iog26/v1/es/Privacy.tsx'));
const PrivacyIOG26EN = lazy(() => import('@/pages/privacy/iog26/v1/en/Privacy.tsx'));
const PrivacyIOG26IT = lazy(() => import('@/pages/privacy/iog26/v1/it/Privacy.tsx'));
const NotFound = lazy(() => import('@/pages/NotFound.tsx'));

function App() {
    return (
        <Router>
            <Suspense fallback={null}>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Landing />} />
                        <Route path="/privacy/:product" element={<PrivacyProductRedirect />} />
                        <Route path="/privacy/iog26/es/v1" element={<PrivacyIOG26ES />} />
                        <Route path="/privacy/iog26/en/v1" element={<PrivacyIOG26EN />} />
                        <Route path="/privacy/iog26/it/v1" element={<PrivacyIOG26IT />} />
                        <Route path="*" element={<NotFound />} />
                    </Route>
                </Routes>
            </Suspense>
        </Router>
    )
}

export default App
