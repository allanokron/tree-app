import Image from 'next/image'
import Link from 'next/link'

const materials = [
  {
    name: 'Papel e Papelão',
    icon: '📄',
    color: '#4A90D9',
    items: ['Jornais e revistas', 'Caixas de papelão', 'Sacos de papel', 'Folhas de escritório'],
    tip: 'Limpе e seco, sem gordura'
  },
  {
    name: 'Plástico',
    icon: '♻️',
    color: '#F5A623',
    items: ['Garrafas PET', 'Embalagens de produtos', 'Sacos plásticos', 'Tampinhas'],
    tip: 'Lavar antes de descartar'
  },
  {
    name: 'Vidro',
    icon: '🍶',
    color: '#7ED321',
    items: ['Garrafas', 'Potes e frascos', 'Cacos de vidro (embalados)'],
    tip: 'Remover tampa e rótulo'
  },
  {
    name: 'Metal',
    icon: '🥫',
    color: '#BD10E0',
    items: ['Latas de alumínio', 'Tampinhas metálicas', 'Papel alumínio', 'Trozos de metal'],
    tip: 'Lavar e amassar para economizar espaço'
  },
  {
    name: 'Orgânico',
    icon: '🍌',
    color: '#50E3C2',
    items: ['Restos de comida', 'Cascas de frutas', 'Folhas secas', 'Borrachas naturais'],
    tip: 'Pode ser compostado em casa'
  },
  {
    name: 'Eletrônicos',
    icon: '📱',
    color: '#9013FE',
    items: ['Celulares antigos', 'Pilhas e baterias', 'Cabos e carregadores', 'Eletrodomésticos pequenos'],
    tip: 'Levar a pontos de coleta especiais'
  }
]

const faqItems = [
  {
    question: 'O que NÃO pode ser reciclado no lixo comum?',
    answer: 'Fraldas, absorventes, papel higiênico sujo, copos de papel com revestimento plastificado, espelhos, vidros temperados, cerâmica, barbantes, fitas adesivas, papel carbônico e fotografias.'
  },
  {
    question: 'Preciso lavar as embalagens antes de reciclar?',
    answer: 'Sim! Embalagens com resíduos de comida ou líquidos contaminam todo o lote de recicláveis. Lave brevemente e deixe secar antes de descartar.'
  },
  {
    question: 'Pilhas e baterias vão na lixeira de recicláveis?',
    answer: 'NÃO! Pilhas e baterias são altamente tóxicas e devem ser descartadas em pontos de coleta especiais em supermercados, farmácias ou postos de saúde.'
  },
  {
    question: 'Sacolas plásticas são recicláveis?',
    answer: 'As sacolas plásticas finas NÃO devem ir na lixeira de recicláveis, pois entopem as esteiras das fábricas. Leve-as para pontos de coleta específicos em supermercados.'
  },
  {
    question: 'Como descartar remédios vencidos?',
    answer: 'Remédios devem ser descartados em farmácias ou postos de saúde que possuem caixas de coleta de medicamentos. Nunca jogue no lixo comum ou na descarga.'
  },
  {
    question: 'O que é compostagem caseira?',
    answer: 'Compostagem é o processo de transformar resíduos orgânicos em adubo natural. Você pode fazer em casa usando uma composteira ou canteiro, transformando restos de comida em nutrientes para plantas.'
  }
]

const recyclingTips = [
  { title: 'Reduza', description: 'Compre apenas o que precisa e prefira produtos com menos embalagem', icon: '🚫' },
  { title: 'Reutilize', description: 'Dê nova vida a objetos: potes viram vasos, sacolas servem para organizar', icon: '🔄' },
  { title: 'Recicle', description: 'Separe corretamente os materiais e leve aos pontos de coleta', icon: '♻️' },
  { title: 'Composte', description: 'Transforme resíduos orgânicos em adubo para suas plantas', icon: '🌱' }
]

const collectionPoints = [
  { name: 'Supermercados', items: 'Sacolas plásticas, pilhas, baterias, medicamentos', icon: '🛒' },
  { name: 'Postos de Saúde', items: 'Medicamentos, seringas, material hospitalar', icon: '🏥' },
  { name: 'Ecopontos', items: 'Todo tipo de reciclável, eletrodomésticos, móveis', icon: '📍' },
  { name: 'Escolas e Sescs', items: 'Papel, papelão, plástico, vidro, metal', icon: '🏫' },
  { name: 'Cooperativas', items: 'Materiais recicláveis diversos', icon: '🤝' }
]

export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1a5f2a 0%, #2d8a4e 100%)',
        color: 'white',
        padding: '4rem 2rem',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          ♻️ EcoRecicla
        </h1>
        <p style={{ fontSize: '1.3rem', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
          Saiba como e onde reciclar cada tipo de material. Juntos podemos fazer a diferença pelo meio ambiente!
        </p>
      </section>

      {/* Quick Tips */}
      <section style={{ padding: '3rem 2rem', backgroundColor: '#f8fdf8' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', color: '#1a5f2a', marginBottom: '2rem' }}>
            Os 4 R&apos;s da Sustentabilidade
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem'
          }}>
            {recyclingTips.map((tip, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                textAlign: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                border: '2px solid #e8f5e9'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{tip.icon}</div>
                <h3 style={{ color: '#1a5f2a', margin: '0.5rem 0' }}>{tip.title}</h3>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section style={{ padding: '3rem 2rem', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', color: '#1a5f2a', marginBottom: '2rem' }}>
            O que Pode Reciclar?
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            {materials.map((material, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                border: `2px solid ${material.color}`,
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
              }}>
                <div style={{
                  backgroundColor: material.color,
                  color: 'white',
                  padding: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <span style={{ fontSize: '1.5rem' }}>{material.icon}</span>
                  <h3 style={{ margin: 0 }}>{material.name}</h3>
                </div>
                <div style={{ padding: '1rem' }}>
                  <ul style={{ margin: '0 0 1rem 0', paddingLeft: '1.2rem' }}>
                    {material.items.map((item, i) => (
                      <li key={i} style={{ marginBottom: '0.3rem', color: '#333' }}>{item}</li>
                    ))}
                  </ul>
                  <p style={{
                    backgroundColor: '#f0f8f0',
                    padding: '0.5rem',
                    borderRadius: '6px',
                    margin: 0,
                    fontSize: '0.85rem',
                    color: '#1a5f2a'
                  }}>
                    💡 {material.tip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Points */}
      <section style={{ padding: '3rem 2rem', backgroundColor: '#f0f8f0' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', color: '#1a5f2a', marginBottom: '2rem' }}>
            Onde Descartar?
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            {collectionPoints.map((point, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                textAlign: 'center',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{point.icon}</div>
                <h3 style={{ color: '#1a5f2a', margin: '0.5rem 0', fontSize: '1rem' }}>{point.name}</h3>
                <p style={{ color: '#666', fontSize: '0.8rem', margin: 0 }}>{point.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: '3rem 2rem', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', color: '#1a5f2a', marginBottom: '2rem' }}>
            Dúvidas Frequentes
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqItems.map((item, index) => (
              <div key={index} style={{
                backgroundColor: '#f8fdf8',
                border: '1px solid #e8f5e9',
                borderRadius: '12px',
                padding: '1.5rem',
                borderLeft: '4px solid #1a5f2a'
              }}>
                <h3 style={{ color: '#1a5f2a', margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>
                  ❓ {item.question}
                </h3>
                <p style={{ color: '#555', margin: 0, lineHeight: '1.6' }}>
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        background: 'linear-gradient(135deg, #2d8a4e 0%, #1a5f2a 100%)',
        color: 'white',
        padding: '3rem 2rem',
        textAlign: 'center'
      }}>
        <h2 style={{ marginBottom: '1rem' }}>Faça Parte desta Mudança!</h2>
        <p style={{ maxWidth: '500px', margin: '0 auto 1.5rem', opacity: 0.9 }}>
          Cada pequena ação conta. Comece hoje a separar seus resíduos corretamente e inspire outras pessoas a fazerem o mesmo.
        </p>
        <div style={{
          display: 'inline-block',
          backgroundColor: 'white',
          color: '#1a5f2a',
          padding: '0.8rem 2rem',
          borderRadius: '30px',
          fontWeight: 'bold',
          fontSize: '1.1rem'
        }}>
          🌍 Cada um reciclando, todos ganhando!
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#1a3a1a',
        color: 'white',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <p style={{ margin: '0 0 0.5rem 0' }}>
          🌱 EcoRecicla - Transformando o futuro, uma reciclagem por vez
        </p>
        <p style={{ margin: 0, opacity: 0.7, fontSize: '0.85rem' }}>
          © 2026 EcoRecicla. Cuidando do nosso planeta.
        </p>
      </footer>
    </main>
  )
}
