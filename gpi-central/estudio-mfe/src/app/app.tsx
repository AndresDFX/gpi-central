import React from 'react';
import { Routes, Route } from 'react-router-dom';
import StudyKanbanPage from '../ui/pages/StudyKanbanPage';
import IntegrationsPage from '../ui/pages/IntegrationsPage';
import NotificationsPage from '../ui/pages/NotificationsPage';
import StudiesListPage from '../ui/pages/StudiesListPage';
import AdminLayout from '../ui/layouts/AdminLayout';

export function App() {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<StudyKanbanPage />} />
        <Route path="/studies" element={<StudiesListPage />} />
        <Route path="/integrations" element={<IntegrationsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
      </Routes>
    </AdminLayout>
  );
}

export default App;


