
import React, {useState} from 'react'
import Logo from './logo.svg'

export default function App(){
  const [q,setQ] = useState('')
  const [answer,setAnswer] = useState(null)
  const [isPremium,setIsPremium] = useState(false)

  function handleAsk(e){
    e.preventDefault()
    if(!q.trim()) return
    // mock answer - replace with real API later
    setAnswer({
      direct: 'Resposta direta (exemplo): 42',
      explanation: `Passo a passo (exemplo) para: ${q}\n\n1) Leia o enunciado.\n2) Identifique o que é pedido.\n3) Aplique fórmulas/definições.\n4) Resolva passo a passo.`
    })
  }

  return (
    <div className="app-root">
      <header className="topbar">
        <div className="brand">
          <img src={Logo} alt="logo" className="logo" />
          <div>
            <h1>AjudaLições</h1>
            <small>Aprenda — entenda — resolva</small>
          </div>
        </div>
        <div className="actions">
          <button onClick={() => alert('Login simulado: integrar Firebase para real auth')}>Entrar</button>
          <button className="premium" onClick={() => { if(!isPremium){ setIsPremium(true); alert('Simulação: Premium ativado') } else { alert('Você já é premium!') }}}>Tornar-se Premium</button>
        </div>
      </header>

      <main className="container">
        <section className="left">
          <form onSubmit={handleAsk}>
            <label>Cole o enunciado ou escreva sua dúvida</label>
            <textarea value={q} onChange={e=>setQ(e.target.value)} rows={6} />
            <div className="row">
              <button type="submit">Obter resposta</button>
              <button type="button" onClick={()=>{ setQ(''); setAnswer(null) }}>Limpar</button>
            </div>
            <small className="hint">Versão grátis: respostas resumidas. Premium desbloqueia passo-a-passo completo e export.</small>
          </form>

          <div className="tools">
            <h3>Ferramentas</h3>
            <ul>
              <li>Resumo automático</li>
              <li>Lista de fórmulas</li>
              <li>Gerador de exercícios (Premium)</li>
            </ul>
          </div>
        </section>

        <section className="right">
          {!answer && <div className="placeholder">Faça uma pergunta para receber a resposta e a explicação.</div>}
          {answer && (
            <article className="card">
              <h3>Resposta direta</h3>
              <p>{answer.direct}</p>
              <h4>Explicação</h4>
              <pre>{answer.explanation}</pre>
              <div className="card-actions">
                <button onClick={() => { navigator.clipboard.writeText(answer.direct + '\n\n' + answer.explanation); alert('Copiado!') }}>Copiar</button>
                <button onClick={() => { if(!isPremium){ alert('Recurso Premium. Clique em Tornar-se Premium.'); return } alert('Export simulado: gerando PDF... (integre backend para real)') }}>Exportar PDF</button>
              </div>
            </article>
          )}
        </section>
      </main>

      <footer className="footer">© AjudaLições — Protótipo | Paleta: Azul + Cinza + Amarelo</footer>
    </div>
  )
}
