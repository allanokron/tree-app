import Image from 'next/image'

export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f0f8f0',
      padding: '2rem',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1 style={{
        fontSize: '2.5rem',
        color: '#2d5016',
        marginBottom: '2rem'
      }}>
        Uma Bela Árvore
      </h1>

      <div style={{
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
      }}>
        <Image
          src="/tree.jpg"
          alt="Uma árvore bonita"
          width={600}
          height={400}
          priority
          style={{
            display: 'block',
            maxWidth: '100%',
            height: 'auto'
          }}
        />
      </div>

      <p style={{
        marginTop: '2rem',
        fontSize: '1.1rem',
        color: '#555'
      }}>
        Natureza em sua forma mais pura
      </p>
    </main>
  )
}
