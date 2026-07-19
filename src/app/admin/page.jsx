import React from 'react';
import Link from 'next/link';
import LogoutButton from './LogoutButton';
import { sql } from '@/lib/db';
import './admin.scss';

export const metadata = {
  title: 'Admin Dashboard | Guiding Light Trust',
};

async function getSubmissions(formName) {
  let rows;
  if (formName) {
    rows = await sql`SELECT * FROM form_submissions WHERE form_name = ${formName} ORDER BY submitted_at DESC`;
  } else {
    rows = await sql`SELECT * FROM form_submissions ORDER BY submitted_at DESC`;
  }
  return rows.map(r => ({
    ...r,
    formName: r.form_name,
    submittedAt: r.submitted_at
  }));
}

async function getFormNames() {
  const result = await sql`SELECT DISTINCT form_name FROM form_submissions ORDER BY form_name ASC`;
  return result.map((r) => r.form_name);
}

export default async function AdminDashboard({ searchParams }) {
  const activeFilter = (await searchParams)?.form || '';
  const [submissions, formNames] = await Promise.all([
    getSubmissions(activeFilter),
    getFormNames(),
  ]);

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">⚙ Admin</div>
        <nav className="admin-sidebar__nav">
          <Link
            href="/admin"
            className={`admin-sidebar__link ${!activeFilter ? 'active' : ''}`}
          >
            All Submissions
          </Link>
          {formNames.map((name) => (
            <Link
              key={name}
              href={`/admin?form=${name}`}
              className={`admin-sidebar__link ${activeFilter === name ? 'active' : ''}`}
            >
              {name.charAt(0).toUpperCase() + name.slice(1)}
            </Link>
          ))}
        </nav>
        <LogoutButton />
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-header__title">
              {activeFilter
                ? `${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Submissions`
                : 'All Form Submissions'}
            </h1>
            <p className="admin-header__subtitle">
              Total: <strong>{submissions.length}</strong> submission{submissions.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        <div className="admin-table-wrap">
          {submissions.length === 0 ? (
            <div className="admin-empty">
              <p>No submissions yet.</p>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Form</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Message</th>
                  <th>Submitted At</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub, index) => (
                  <tr key={sub.id}>
                    <td>{index + 1}</td>
                    <td>
                      <span className="admin-form-tag">{sub.formName}</span>
                    </td>
                    <td>{sub.name || '—'}</td>
                    <td>{sub.email}</td>
                    <td>{sub.phone || '—'}</td>
                    <td className="admin-table__message">{sub.message || '—'}</td>
                    <td>
                      {new Date(sub.submittedAt).toLocaleString('en-IN', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </td>
                    <td>
                      <span className={`admin-badge admin-badge--${sub.status}`}>
                        {sub.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <footer className="admin-footer" style={{ marginTop: '40px', textAlign: 'center', color: '#888', fontSize: '0.85rem' }}>
          &copy; {new Date().getFullYear()} Guiding Light Trust Admin. All rights reserved.
        </footer>
      </main>
    </div>
  );
}
