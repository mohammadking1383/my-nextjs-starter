export default function HomePage() {
  return (
    <main style={{
      display: 'flex',
      minHeight: '100vh',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      textAlign: 'center',
      backgroundColor: '#020617',
      color: '#f8fafc',
      fontFamily: 'sans-serif'
    }}>
      <div>
        <h1 style={{
          fontSize: '36px',
          fontWeight: '900',
          background: 'linear-gradient(to right, #60a5fa, #34d399)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '8px'
        }}>
          تم استارتر با موفقیت اجرا شد! 🚀
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '14px' }}>
          آماده برای شروع یک پروژه تجاری بزرگ دیگر.
        </p>
      </div>
    </main>
  );
}