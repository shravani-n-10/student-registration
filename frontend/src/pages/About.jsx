export default function About() {
  return (
    <div className="container">
      <div className="card" style={{ marginTop: '40px', textAlign: 'center' }}>
        <h1>ℹ️ About Us</h1>
        <p className="subtext">A modern platform for tracking student data.</p>
        <p style={{ lineHeight: '1.6', color: '#ffe6e6' }}>
          This Student Registration application is built on the robust MERN stack
          (MongoDB, Express, React, Node.js). It features responsive glassmorphic interfaces,
          secure JWT authentication, and real-time database syncing, providing school 
          administrators with a simple yet powerful tool.
        </p>
      </div>
    </div>
  );
}
