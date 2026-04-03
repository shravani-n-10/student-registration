export default function Profile() {
  return (
    <div className="container">
      <div className="card" style={{ marginTop: '40px', textAlign: 'center' }}>
        <h1>👤 User Profile</h1>
        <p className="subtext">Your secure dashboard</p>
        <div style={{ padding: '20px', background: 'rgba(50, 0, 0, 0.5)', borderRadius: '10px', marginTop: '20px' }}>
          <p style={{ color: '#ffadad' }}>Status: <span style={{ color: '#4dff4d', fontWeight: 'bold' }}>Authenticated & Active</span></p>
          <p style={{ marginTop: '10px', fontSize: '14px', color: '#ffe6e6' }}>
            You have full administrative rights to add, view, and delete students in the registration system.
          </p>
        </div>
      </div>
    </div>
  );
}
