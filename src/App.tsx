import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import CandidateList from './components/CandidateList';
import CandidateForm from './components/CandidateForm';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/candidates" element={<CandidateList />} />
          <Route path="/register" element={<CandidateForm />} />
        </Routes>
      </Layout>
    </Router>
  );
}
