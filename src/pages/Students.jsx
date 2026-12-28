import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { defaultStudents } from '../data/students';

export default function Students() {
  const { isAdmin } = useAuth();
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('lms_students');
    if (saved) {
      try {
        setStudents(JSON.parse(saved));
      } catch {
        setStudents(defaultStudents);
        localStorage.setItem('lms_students', JSON.stringify(defaultStudents));
      }
    } else {
      setStudents(defaultStudents);
      localStorage.setItem('lms_students', JSON.stringify(defaultStudents));
    }
  }, []);

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <>
      <div className="page-header">
        <h1>Students</h1>
        <span className="students-count">{filtered.length} siswa</span>
      </div>

      <div className="students-toolbar">
        <input
          type="text"
          className="students-search"
          placeholder="Cari nama atau email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="students-table-wrap">
        <table className="students-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Courses</th>
              <th>Completed</th>
              <th>Status</th>
              <th>Bergabung</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="7" className="students-empty">
                  Tidak ada siswa ditemukan.
                </td>
              </tr>
            ) : (
              filtered.map((s, i) => (
                <tr key={s.id}>
                  <td>{i + 1}</td>
                  <td>
                    <div className="student-name-cell">
                      <div className="student-avatar">
                        {s.name.charAt(0).toUpperCase()}
                      </div>
                      <span>{s.name}</span>
                    </div>
                  </td>
                  <td className="student-email">{s.email}</td>
                  <td>{s.courses}</td>
                  <td>{s.completed}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        s.status === 'Aktif' ? 'status-active' : 'status-inactive'
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td>{formatDate(s.joined)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {!isAdmin && (
        <p className="students-note">
          Hanya admin yang dapat mengelola data siswa.
        </p>
      )}
    </>
  );
}
