import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8fafc',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, sans-serif',
      color: '#1e293b',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '880px',
        margin: '0 auto',
        background: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 4px 24px rgba(15, 23, 42, 0.08)',
        overflow: 'hidden'
      }}>
        {/* Header Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
          color: '#ffffff',
          padding: '36px 40px'
        }}>
          <div style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1.2px', opacity: 0.9, marginBottom: '8px' }}>
            GMS • Official Legal Documentation
          </div>
          <h1 style={{ margin: '0 0 10px 0', fontSize: '30px', fontWeight: '700' }}>
            Privacy Policy & Data Safety Disclosure
          </h1>
          <p style={{ margin: 0, fontSize: '15px', opacity: 0.92 }}>
            Application: <strong>BTL Manager</strong> (Android Package: <code>in.btlmanager.mobile</code> & Web Portal: <code>btlmanager.in</code>)
          </p>
          <p style={{ margin: '6px 0 0 0', fontSize: '13px', opacity: 0.8 }}>
            Effective Date: November 1, 2024 • Last Updated: March 2025
          </p>
        </div>

        {/* Content Body */}
        <div style={{ padding: '36px 40px', lineHeight: '1.7', fontSize: '15px' }}>
          <section style={{ marginBottom: '28px' }}>
            <h2 style={{ color: '#0f172a', fontSize: '20px', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>
              1. Introduction
            </h2>
            <p>
              Welcome to <strong>BTL Manager</strong>, a BTL (Below-The-Line) field campaign management, live GPS proof-of-execution, and real-time reporting application developed and operated by <strong>GMS</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). This Privacy Policy explains how we collect, use, store, and protect information when field executives, supervisors, administrators, and clients use the BTL Manager mobile application and web platform.
            </p>
          </section>

          <section style={{ marginBottom: '28px' }}>
            <h2 style={{ color: '#0f172a', fontSize: '20px', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>
              2. Information We Collect & Device Permissions
            </h2>
            <p>To enable verified field campaign execution and reporting, BTL Manager requests only the permissions strictly necessary for its core functionality:</p>
            <ul style={{ paddingLeft: '22px' }}>
              <li style={{ marginBottom: '10px' }}>
                <strong>Camera Permission (<code>android.permission.CAMERA</code>):</strong> Used exclusively when an authorized user captures live field activity photos as proof of service execution. We do not access your camera in the background.
              </li>
              <li style={{ marginBottom: '10px' }}>
                <strong>Location Permission (<code>ACCESS_FINE_LOCATION</code> &amp; <code>ACCESS_COARSE_LOCATION</code>):</strong> Used strictly in the foreground while capturing or uploading campaign proof photos and tracking active field service check-ins. GPS coordinates (latitude, longitude, and reverse-geocoded street address) are stamped onto campaign proof photos to verify authentic on-site execution.
              </li>
              <li style={{ marginBottom: '10px' }}>
                <strong>Photo &amp; Media Storage:</strong> Used to temporarily store captured campaign images, watermarks, and exported PDF/PowerPoint (PPTX) campaign reports on your device.
              </li>
              <li style={{ marginBottom: '10px' }}>
                <strong>Account &amp; Profile Information:</strong> Name, phone number, email address, user role (Admin, Owner, Executive/Worker, or Client), and login credentials issued or registered within the organization.
              </li>
            </ul>
          </section>

          <section style={{ marginBottom: '28px' }}>
            <h2 style={{ color: '#0f172a', fontSize: '20px', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>
              3. How We Use Your Information
            </h2>
            <ul style={{ paddingLeft: '22px' }}>
              <li>Authenticating users and enforcing role-based access control across campaigns and sub-services.</li>
              <li>Embedding verified live GPS coordinates, timestamps, and physical addresses onto field execution photographs.</li>
              <li>Generating client-ready PDF and PowerPoint (PPTX) audit reports for assigned BTL marketing campaigns.</li>
              <li>Monitoring task progress, worker assignments, and service completion status in real time.</li>
            </ul>
            <p style={{ background: '#eff6ff', borderLeft: '4px solid #2563eb', padding: '12px 16px', borderRadius: '6px', marginTop: '14px' }}>
              <strong>No Third-Party Advertising or Data Selling:</strong> We do <strong>not</strong> sell, rent, or trade your personal data, location history, or photos to any third-party advertisers or data brokers.
            </p>
          </section>

          <section style={{ marginBottom: '28px' }}>
            <h2 style={{ color: '#0f172a', fontSize: '20px', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>
              4. Data Security & Encryption
            </h2>
            <p>
              All communication between the BTL Manager mobile app and our backend servers (`https://btlmanager.in`) is encrypted in transit using industry-standard HTTPS/TLS encryption. Passwords are stored using cryptographic hashing (`bcrypt`), and API endpoints are protected via JSON Web Tokens (JWT).
            </p>
          </section>

          <section id="delete-account" style={{ marginBottom: '28px', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '10px', padding: '20px 24px' }}>
            <h2 style={{ color: '#92400e', fontSize: '20px', marginTop: 0, marginBottom: '10px' }}>
              5. Account & Data Deletion Policy (Google Play Data Safety)
            </h2>
            <p style={{ margin: '0 0 10px 0' }}>
              Users have the right to request deletion of their user account and associated personal data at any time.
            </p>
            <ol style={{ paddingLeft: '20px', margin: '0 0 12px 0' }}>
              <li>Send an email to <strong><a href="mailto:adinfo.gms@gmail.com" style={{ color: '#b45309' }}>adinfo.gms@gmail.com</a></strong> with the subject line <code>&quot;Account Deletion Request - BTL Manager&quot;</code>, or contact your organization Administrator inside the app.</li>
              <li>Include your registered <strong>Phone Number / Email ID</strong> and <strong>Full Name</strong>.</li>
              <li>Upon verification, your user profile, login credentials, and personal identifiers will be permanently deleted within <strong>7 business days</strong>. Campaign audit records required by enterprise clients for contractual proof of execution may be retained in anonymized form as required by law or business contract.</li>
            </ol>
          </section>

          <section style={{ marginBottom: '28px' }}>
            <h2 style={{ color: '#0f172a', fontSize: '20px', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>
              6. Children&apos;s Privacy
            </h2>
            <p>
              BTL Manager is a B2B workforce and enterprise campaign management tool intended strictly for authorized adult personnel (18+ years of age). We do not knowingly collect personal information from children under 18.
            </p>
          </section>

          <section style={{ marginBottom: '12px' }}>
            <h2 style={{ color: '#0f172a', fontSize: '20px', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>
              7. Contact Us
            </h2>
            <p>If you have any questions about this Privacy Policy, permissions, or data deletion requests, please contact us:</p>
            <div style={{ background: '#f1f5f9', padding: '16px 20px', borderRadius: '8px' }}>
              <div><strong>Organization / Developer:</strong> GMS (BTL Manager)</div>
              <div><strong>Email:</strong> <a href="mailto:adinfo.gms@gmail.com" style={{ color: '#2563eb' }}>adinfo.gms@gmail.com</a></div>
              <div><strong>Website:</strong> <a href="https://btlmanager.in" style={{ color: '#2563eb' }}>https://btlmanager.in</a></div>
            </div>
          </section>

          <div style={{ marginTop: '32px', paddingTop: '20px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <span style={{ fontSize: '13px', color: '#64748b' }}>
              © {new Date().getFullYear()} GMS • BTL Manager. All rights reserved.
            </span>
            <a
              href="/login"
              style={{
                background: '#1e3a8a',
                color: '#ffffff',
                textDecoration: 'none',
                padding: '10px 20px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600'
              }}
            >
              ← Back to BTL Manager Portal
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
