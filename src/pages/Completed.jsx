import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { defaultCompleted } from '../data/completed';

export default function Completed() {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // all | lulus | tidak

  useEffect(() => {
    const saved = localStorage.getItem('lms_completed');
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch {
        setItems(defaultCompleted);
        localStorage.setItem('lms_completed', JSON.stringify(defaultCompleted));
      }
    } else {
      setItems(defaultCompleted);
      localStorage.setItem('lms_completed', JSON.stringify(defaultCompleted));
    }
  }, []);

  const filtered = items.filter((item) => {
    const matchSearch =
      item.student.toLowerCase().includes(search.toLowerCase()) ||
      item.course.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === 'all' ||
      (filter === 'lulus' && item.status === 'Lulus') ||
      (filter === 'tidak' && item.status === 'Tidak Lulus');
    return matchSearch && matchFilter;
  });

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
        <h1>Completed</h1>
        <span className="students-count">{filtered.length} hasil</span>
      </div>

      <div className="students-toolbar completed-toolbar">
        <input
          type="text"
          className="students-search"
          placeholder="Cari siswa atau course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filter-tabs">
          <button
            type="button"
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Semua
          </button>
          <button
            type="button"
            className={`filter-tab ${filter === 'lulus' ? 'active' : ''}`}
            onClick={() => setFilter('lulus')}
          >
            Lulus
          </button>
          <button
            type="button"
            className={`filter-tab ${filter === 'tidak' ? 'active' : ''}`}
            onClick={() => setFilter('tidak')}
          >
            Tidak Lulus
          </button>
        </div>
      </div>

      <div className="students-table-wrap">
        <table className="students-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Siswa</th>
              <th>Course</th>
              <th>Skor</th>
              <th>Status</th>
              <th>Tanggal</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="6" className="students-empty">
                  Tidak ada data ditemukan.
                </td>
              </tr>
            ) : (
              filtered.map((item, i) => (
                <tr key={item.id}>
                  <td>{i + 1}</td>
                  <td>
                    <div className="student-name-cell">
                      <div className="student-avatar">
                        {item.student.charAt(0).toUpperCase()}
                      </div>
                      <span>{item.student}</span>
                    </div>
                  </td>
                  <td>
                    <span className="course-tag">{item.course}</span>
                  </td>
                  <td>
                    <span
                      className={`score-value ${
                        item.score >= 70 ? 'score-pass' : 'score-fail'
                      }`}
                    >
                      {item.score}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`status-badge ${
                        item.status === 'Lulus'
                          ? 'status-active'
                          : 'status-inactive'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>{formatDate(item.date)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {!isAdmin && (
        <p className="students-note">
          Hanya admin yang dapat melihat detail riwayat completed.
        </p>
      )}
    </>
  );
}
