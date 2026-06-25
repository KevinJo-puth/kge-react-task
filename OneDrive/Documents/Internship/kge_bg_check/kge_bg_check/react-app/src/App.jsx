import { useState, useEffect } from 'react';
import logo from './assets/images/logo.png';
import './index.css';

export default function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    joiningDate: '',
    leavingDate: '',
    lastDesignation: '',
  });
  
  const [isVerifying, setIsVerifying] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const formatDate = (isoString) => {
    if (!isoString) return '—';
    const [year, month, day] = isoString.split('-');
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${parseInt(day, 10)} ${months[parseInt(month, 10) - 1]} ${year}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsModalOpen(true);
      document.body.style.overflow = 'hidden';
    }, 800);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = '';
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isModalOpen) closeModal();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isModalOpen]);

  return (
    <>
      <main className="app-card">
        <div className="ambient-bg" aria-hidden="true">
          <div className="ambient-blob blob-primary"></div>
          <div className="ambient-blob blob-secondary"></div>
          <div className="ambient-blob blob-accent"></div>
        </div>

        <section className="center-panel">
          <div className="logo-wrapper">
            <img src={logo} alt="KGE Technologies Logo" />
          </div>

          <div className="form-wrapper">
            <div className="form-header">
              <h1>Employee Background Check</h1>
            </div>

            <form id="verification-form" onSubmit={handleSubmit} noValidate>
              <div className="input-group">
                <label htmlFor="fullName">Full Name</label>
                <input type="text" id="fullName" placeholder="e.g. Jane Doe" value={formData.fullName} onChange={handleInputChange} required autoComplete="off" />
              </div>

              <div className="input-group">
                <label htmlFor="joiningDate">Joining Date</label>
                <input type="date" id="joiningDate" value={formData.joiningDate} onChange={handleInputChange} required />
              </div>

              <div className="input-group">
                <label htmlFor="leavingDate">Leaving Date</label>
                <input type="date" id="leavingDate" value={formData.leavingDate} onChange={handleInputChange} required />
              </div>

              <div className="input-group">
                <label htmlFor="lastDesignation">Previous Designation</label>
                <input type="text" id="lastDesignation" placeholder="e.g. Software Engineer" value={formData.lastDesignation} onChange={handleInputChange} required autoComplete="off" />
              </div>

              <div className="preview-table-wrapper">
                <table className="preview-table">
                  <thead>
                    <tr>
                      <th scope="col">Field</th>
                      <th scope="col">Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="preview-field">Full Name</td>
                      <td className={`preview-value ${formData.fullName ? 'filled' : ''}`}>{formData.fullName || '—'}</td>
                    </tr>
                    <tr>
                      <td className="preview-field">Joining Date</td>
                      <td className={`preview-value ${formData.joiningDate ? 'filled' : ''}`}>{formatDate(formData.joiningDate)}</td>
                    </tr>
                    <tr>
                      <td className="preview-field">Leaving Date</td>
                      <td className={`preview-value ${formData.leavingDate ? 'filled' : ''}`}>{formatDate(formData.leavingDate)}</td>
                    </tr>
                    <tr>
                      <td className="preview-field">Previous Designation</td>
                      <td className={`preview-value ${formData.lastDesignation ? 'filled' : ''}`}>{formData.lastDesignation || '—'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <button type="submit" className="submit-btn" disabled={isVerifying} style={{ opacity: isVerifying ? 0.8 : 1 }}>
                <span>{isVerifying ? 'Verifying...' : 'View Document'}</span>
              </button>
            </form>
          </div>

          <footer className="card-footer">
            <p>&copy; 2026 KGE Technologies. All rights reserved.</p>
          </footer>
        </section>
      </main>

      <div className={`pdf-modal ${isModalOpen ? 'active' : ''}`} style={{ display: isModalOpen ? 'flex' : 'none' }}>
        <div className="modal-backdrop" onClick={closeModal}></div>
        <div className="pdf-container">
          <header className="pdf-header">
            <h2>Official Document</h2>
            <button className="icon-btn" onClick={closeModal} aria-label="Close document viewer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </header>
          <div className="pdf-content">
            <iframe src="/assets/docs/dummy.pdf" className="pdf-viewer" title="Employee Background Check PDF"></iframe>
          </div>
        </div>
      </div>
    </>
  );
}