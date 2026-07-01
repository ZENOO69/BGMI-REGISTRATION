import React, { useState } from 'react';
import './RegistrationForm.css';
import bgVideo from './assets/bgmi.mp4.mp4'; 

const RegistrationForm = () => {
  const [activeTab, setActiveTab] = useState('home');

  const [formData, setFormData] = useState({
    teamName: '',
    captainName: '',
    email: '',
    bgmiId: '',
    inGameName: '',
    preferredMap: '',
    tacticalRole: '', // Tracks selected role state
    acceptTerms: false,
  });

  const [checklist, setChecklist] = useState({
    minTier: false,
    noEmulators: false,
    deviceClean: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const handleRoleSelect = (roleName) => {
    setFormData({ ...formData, tacticalRole: roleName });
    if (errors.tacticalRole) setErrors({ ...errors, tacticalRole: '' });
  };

  const handleChecklistChange = (e) => {
    const { name, checked } = e.target;
    setChecklist({ ...checklist, [name]: checked });
    if (errors.checklist) setErrors({ ...errors, checklist: '' });
  };

  const validate = () => {
    let tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const numericRegex = /^\d+$/;

    if (!formData.teamName.trim()) tempErrors.teamName = 'Team Name is required';
    if (!formData.captainName.trim()) tempErrors.captainName = 'Captain Name is required';
    if (!formData.inGameName.trim()) tempErrors.inGameName = 'In-Game Name is required';
    
    if (!formData.email) {
      tempErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Invalid email format';
    }

    if (!formData.bgmiId) {
      tempErrors.bgmiId = 'BGMI Character ID is required';
    } else if (!numericRegex.test(formData.bgmiId)) {
      tempErrors.bgmiId = 'UID must be digits only';
    }

    if (!formData.preferredMap) tempErrors.preferredMap = 'Map selection required';
    if (!formData.tacticalRole) tempErrors.tacticalRole = 'Tactical battle role selection required';

    if (!checklist.minTier || !checklist.noEmulators || !checklist.deviceClean) {
      tempErrors.checklist = 'Verify all eligibility blocks';
    }

    if (!formData.acceptTerms) tempErrors.acceptTerms = 'Accept terms declaration';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setIsSubmitted(true);
  };

  return (
    <div className="tournament-container">
      <video className="bg-video" autoPlay loop muted playsInline>
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Navigation Top Bar */}
      <nav className="navbar">
        <div className="nav-brand-container">
          <div className="gaming-logo-box">
            <svg viewBox="0 0 100 100" className="corner-logo-svg">
              <polygon points="50,5 95,25 95,75 50,95 5,75 5,25" fill="none" stroke="#ff9f00" strokeWidth="6" />
              <path d="M35,35 L50,20 L65,35 L50,75 Z" fill="#ff9f00" />
            </svg>
          </div>
          <div className="nav-logo">SENSIFY<span className="logo-tag">ESPORTS</span></div>
        </div>
        <div className="nav-links">
          <button className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>Home</button>
          <button className={`nav-btn ${activeTab === 'register' ? 'active' : ''}`} onClick={() => setActiveTab('register')}>Register</button>
          <button className={`nav-btn ${activeTab === 'about' ? 'active' : ''}`} onClick={() => setActiveTab('about')}>About Us</button>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="content-wrapper">
        
        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <div className="display-card">
            <h1 className="page-title">INDIA SERIES 2026</h1>
            <p className="page-subtitle">
              Welcome to the premier gaming hub. Gear up and register your squad now for the upcoming competitive season.
            </p>
            
            <h2 style={{color: '#ff9f00', fontSize: '16px', textTransform: 'uppercase', marginBottom: '15px'}}>Tournament Rules</h2>
            <ul className="rules-list">
              <li><strong>Fair Play Only:</strong> Modification of game files or using custom graphics tools will result in instant DQ.</li>
              <li><strong>Roster Locked:</strong> Subbed players must be added before qualifiers start.</li>
              <li><strong>Match Time:</strong> Teams must check into the custom lobby 15 minutes before the match start time.</li>
            </ul>

            <button className="neon-btn" style={{marginTop: '30px'}} onClick={() => setActiveTab('register')}>
              PROCEED TO REGISTRATION
            </button>
          </div>
        )}

        {/* TAB 2: ABOUT US */}
        {activeTab === 'about' && (
          <div className="display-card">
            <h1 className="page-title">KNOW ABOUT US</h1>
            <p className="page-subtitle" style={{textAlign: 'left', lineHeight: '1.8', fontFamily: 'system-ui, sans-serif'}}>
              Sensify Esports is a premier grassroots competitive organization dedicated to elevating talent across India. Founded with a vision to build transparent, professional infrastructure for aspiring mobile players, we organize high-stakes tournament tournaments and open brackets. 
              <br/><br/>
              Our platform offers comprehensive anti-cheat monitoring, dedicated production values, and smooth bracket management to make sure every match is perfectly competitive.
            </p>
          </div>
        )}

        {/* TAB 3: REGISTRATION DESK */}
        {activeTab === 'register' && (
          <div className="display-card">
            {/* Live Registration Countdown Component */}
            <div className="live-ticker">
              <span className="live-pulse"></span>
              LIVE REGISTRATION CLOSING SOON: <strong>ONLY 14 SLOTS REMAINING</strong>
            </div>

            {isSubmitted ? (
              <div className="success-card">
                <h2 style={{ color: '#ff9f00' }}>REGISTRATION COMPLETED</h2>
                <p>Prepare for battle, Captain. Your squad ticket configuration details have been logged.</p>
                <span className="ticket-id">SLOT TICKET: #BGMI-{Math.floor(10000 + Math.random() * 90000)}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-header">
                  <h1>SQUAD ENTRY</h1>
                  <p>OPEN QUALIFIER DESK</p>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Squad Team Name</label>
                    <input type="text" name="teamName" placeholder="e.g., Team Soul" value={formData.teamName} onChange={handleChange} />
                    {errors.teamName && <span className="error-text">{errors.teamName}</span>}
                  </div>
                  <div className="form-group">
                    <label>Captain Real Name</label>
                    <input type="text" name="captainName" placeholder="First/Last Name" value={formData.captainName} onChange={handleChange} />
                    {errors.captainName && <span className="error-text">{errors.captainName}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Contact Email Address</label>
                    <input type="email" name="email" placeholder="captain@esports.com" value={formData.email} onChange={handleChange} />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label>Preferred Drop Map</label>
                    <select name="preferredMap" value={formData.preferredMap} onChange={handleChange} className="gaming-dropdown">
                      <option value="" disabled hidden>Choose Qualifying Map</option>
                      <option value="erangel">Erangel (Classic Match)</option>
                      <option value="miramar">Miramar (Desert Warfare)</option>
                      <option value="sanhok">Sanhok (Jungle Combat)</option>
                    </select>
                    {errors.preferredMap && <span className="error-text">{errors.preferredMap}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>In-Game Name (IGN)</label>
                    <input type="text" name="inGameName" placeholder="e.g., Mamba★Player" value={formData.inGameName} onChange={handleChange} />
                    {errors.inGameName && <span className="error-text">{errors.inGameName}</span>}
                  </div>
                  <div className="form-group">
                    <label>BGMI Character ID (UID)</label>
                    <input type="text" name="bgmiId" placeholder="Numeric ID string" value={formData.bgmiId} onChange={handleChange} />
                    {errors.bgmiId && <span className="error-text">{errors.bgmiId}</span>}
                  </div>
                </div>

                {/* FEATURE: INTERACTIVE CAPTAIN STRATEGIC ROLE SELECTOR */}
                <div className="form-group" style={{marginBottom: '25px'}}>
                  <label>Captain Tactical Role</label>
                  <div className="role-grid">
                    {['igl', 'assaulter', 'sniper', 'support'].map((role) => (
                      <button
                        key={role}
                        type="button"
                        className={`role-btn ${formData.tacticalRole === role ? 'selected' : ''}`}
                        onClick={() => handleRoleSelect(role)}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                  {errors.tacticalRole && <span className="error-text" style={{marginTop: '6px'}}>{errors.tacticalRole}</span>}
                </div>

                <div className="checklist-container">
                  <h3 className="checklist-title">SQUAD ELIGIBILITY CHECKLIST</h3>
                  <label className="checklist-item">
                    <input type="checkbox" name="minTier" checked={checklist.minTier} onChange={handleChecklistChange} />
                    <span className="checkmark-label">All players are Diamond V tier or higher.</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" name="noEmulators" checked={checklist.noEmulators} onChange={handleChecklistChange} />
                    <span className="checkmark-label">All players are on Mobile devices (No Emulators).</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" name="deviceClean" checked={checklist.deviceClean} onChange={handleChecklistChange} />
                    <span className="checkmark-label">Devices are clear of hacks or macro layout tools.</span>
                  </label>
                  {errors.checklist && <div className="error-text" style={{marginTop:'8px'}}>{errors.checklist}</div>}
                </div>

                <div className="terms-group">
                  <label className="checkbox-container">
                    <input type="checkbox" name="acceptTerms" checked={formData.acceptTerms} onChange={handleChange} />
                    <span>I explicitly accept the <strong>Sensify Esports Rules</strong>.</span>
                  </label>
                  {errors.acceptTerms && <span className="error-text">{errors.acceptTerms}</span>}
                </div>

                <button type="submit" className="neon-btn">CONFIRM SQUAD REGISTRATION</button>
              </form>
            )}
          </div>
        )}
      </div>

     {/* Persistent Media Social Footer */}
      <footer className="gaming-footer">
        <div className="footer-text">© 2026 SENSIFY ESPORTS. ALL RIGHTS RESERVED.</div>
        <div className="footer-socials">
          {/* Updated link with your exact Instagram handle from image_fc7f99.png */}
          <a href="https://instagram.com/hi_prajwalit" target="_blank" rel="noreferrer" className="social-handle">
            <svg className="social-icon" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            @hi_prajwalit
          </a>
          <a href="https://discord.com" target="_blank" rel="noreferrer" className="social-handle">
            <svg className="social-icon" viewBox="0 0 24 24">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.094 13.094 0 0 1-1.873-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 0 1 .078.009c.12.099.246.195.373.289a.077.077 0 0 1-.006.127 12.298 12.298 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z"/>
            </svg>
            Discord
          </a>
        </div>
      </footer>
    </div>
  );
};

export default RegistrationForm;