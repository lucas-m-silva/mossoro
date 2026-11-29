import React, { useState } from 'react';
import { TopicDiagram } from './TopicDiagrams';
import { GlossaryText, TopicGlossary } from './GlossaryText';
import {
  Play,
  PlayCircle,
  Video,
  HelpCircle,
  ExternalLink,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  AlertCircle,
  X,
  Layers,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Lightbulb,
  Check,
  BarChart3,
  AlertTriangle,
  Code2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

/**
 * Helper to generate YouTube embed URL for videos or playlists
 */
export function getYoutubeEmbedUrl(url) {
  if (!url) return '';
  if (url.includes('playlist?list=')) {
    const listId = url.split('playlist?list=')[1]?.split('&')[0];
    return `https://www.youtube-nocookie.com/embed/videoseries?list=${listId}`;
  }
  if (url.includes('watch?v=')) {
    const videoId = url.split('watch?v=')[1]?.split('&')[0];
    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  }
  if (url.includes('youtu.be/')) {
    const videoId = url.split('youtu.be/')[1]?.split('?')[0];
    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  }
  return url;
}

export function TopicMediaPanel({
  topic,
  activeTab,
  onChangeTab,
  onClose,
  quizAnswers = {},
  onAnswer,
  onResetTopicQuiz
}) {
  const [activeEmbedUrl, setActiveEmbedUrl] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizDisplayMode, setQuizDisplayMode] = useState('single'); // 'single' | 'list' | 'summary'
  const [showDeepDive, setShowDeepDive] = useState(true);

  const conteudo = topic?.conteudo || null;
  const videos = topic?.videos || [];
  const questoes = topic?.questoes || [];

  // Quiz statistics for this topic
  const totalQuestions = questoes.length;
  let answeredCount = 0;
  let correctCount = 0;

  questoes.forEach(q => {
    const userAns = quizAnswers[q.id];
    if (userAns) {
      answeredCount++;
      if (userAns.toUpperCase() === q.gabarito.toUpperCase()) {
        correctCount++;
      }
    }
  });

  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const currentQ = questoes[currentQuestionIndex] || questoes[0];

  return (
    <div className="topic-media-panel fade-in">
      {/* Panel Header & Tabs */}
      <div className="media-panel-header">
        <div className="media-panel-tabs">
          {conteudo && (
            <button
              className={`media-tab-btn ${activeTab === 'conteudo' ? 'active' : ''}`}
              onClick={() => onChangeTab('conteudo')}
            >
              <BookOpen size={16} />
              <span>Conteúdo & Diagramas</span>
            </button>
          )}

          {videos.length > 0 && (
            <button
              className={`media-tab-btn ${activeTab === 'videos' ? 'active' : ''}`}
              onClick={() => {
                onChangeTab('videos');
                setActiveEmbedUrl(null);
              }}
            >
              <Video size={16} />
              <span>Videoaulas & Playlists</span>
              <span className="tab-count-badge">{videos.length}</span>
            </button>
          )}

          {questoes.length > 0 && (
            <button
              className={`media-tab-btn ${activeTab === 'questoes' ? 'active' : ''}`}
              onClick={() => onChangeTab('questoes')}
            >
              <HelpCircle size={16} />
              <span>Questões de Treino</span>
              <span className="tab-count-badge">{questoes.length}</span>
              {answeredCount > 0 && (
                <span className={`tab-score-badge ${accuracy >= 70 ? 'high' : 'low'}`}>
                  {correctCount}/{answeredCount}
                </span>
              )}
            </button>
          )}
        </div>

        <button
          className="btn-close-panel"
          onClick={onClose}
          title="Fechar painel"
        >
          <X size={18} />
        </button>
      </div>

      {/* ================= CONTEUDO TAB ================= */}
      {activeTab === 'conteudo' && conteudo && (
        <div className="media-tab-content conteudo-tab-content fade-in">
          <div className="conteudo-intro-card">
            <h4>{conteudo.titulo}</h4>
            <p><GlossaryText text={conteudo.resumo} /></p>
          </div>

          <div className="conteudo-sections-list">
            {conteudo.secoes?.map((sec, idx) => (
              <div key={idx} className="conteudo-section-card">
                <h5>{sec.titulo}</h5>
                {sec.diagrama && <TopicDiagram type={sec.diagrama} />}
                <ul className="conteudo-bullets">
                  {sec.pontos?.map((pt, pIdx) => (
                    <li key={pIdx}><GlossaryText text={pt} /></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {conteudo.aprofundamento && (
            <div className="aprofundamento-wrapper">
              <button
                type="button"
                className="aprofundamento-toggle-header"
                onClick={() => setShowDeepDive(v => !v)}
              >
                <span className="aprofundamento-title-row">
                  <Layers size={16} />
                  <span>{conteudo.aprofundamento.titulo || 'Aprofundamento Completo para Prova'}</span>
                </span>
                <span className="aprofundamento-chevron">
                  {showDeepDive ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </span>
              </button>

              {showDeepDive && (
                <div className="aprofundamento-body fade-in">
                  {conteudo.aprofundamento.blocos?.map((bloco, bIdx) => (
                    <div key={bIdx} className="aprofundamento-block-card">
                      <h6>{bloco.subtitulo}</h6>
                      {bloco.texto && <p className="aprofundamento-text"><GlossaryText text={bloco.texto} /></p>}

                      {bloco.tabela && Array.isArray(bloco.tabela.colunas) && Array.isArray(bloco.tabela.linhas) && (
                        <div className="aprofundamento-table-wrap">
                          <table className="aprofundamento-table">
                            <thead>
                              <tr>
                                {bloco.tabela.colunas.map((col, cIdx) => (
                                  <th key={cIdx}>{col}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {bloco.tabela.linhas.map((linha, rIdx) => (
                                <tr key={rIdx}>
                                  {linha.map((cel, cellIdx) => (
                                    <td key={cellIdx}><GlossaryText text={String(cel)} /></td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {Array.isArray(bloco.exemplos) && bloco.exemplos.length > 0 && (
                        <div className="aprofundamento-exemplos">
                          <div className="aprofundamento-ex-head">
                            <Code2 size={14} />
                            <span>Aplicação / Exemplos Práticos</span>
                          </div>
                          <ul>
                            {bloco.exemplos.map((ex, eIdx) => (
                              <li key={eIdx}><GlossaryText text={ex} /></li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}

                  {Array.isArray(conteudo.aprofundamento.pegadinhas) && conteudo.aprofundamento.pegadinhas.length > 0 && (
                    <div className="aprofundamento-pegadinhas">
                      <div className="aprofundamento-peg-head">
                        <AlertTriangle size={15} />
                        <strong>Pegadinhas Clássicas e Pontos de Atenção</strong>
                      </div>
                      <ul>
                        {conteudo.aprofundamento.pegadinhas.map((peg, pIdx) => (
                          <li key={pIdx}><GlossaryText text={peg} /></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {conteudo.dica_banca && (
            <div className="conteudo-dica-box">
              <div className="conteudo-dica-head">
                <Lightbulb size={16} />
                <strong>Foco na Banca IDECAN</strong>
              </div>
              <p><GlossaryText text={conteudo.dica_banca} /></p>
            </div>
          )}

          <TopicGlossary conteudo={conteudo} />

          {questoes.length > 0 && (
            <div className="conteudo-cta-footer">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onChangeTab('questoes')}
              >
                <HelpCircle size={15} />
                <span>Praticar {questoes.length} Questões deste Assunto</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* ================= VIDEOS TAB ================= */}
      {activeTab === 'videos' && (
        <div className="media-tab-content videos-content">
          {/* Active Embedded Player */}
          {activeEmbedUrl && (
            <div className="embedded-player-container fade-in">
              <div className="player-top-bar">
                <span className="player-title">Reprodução Integrada</span>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setActiveEmbedUrl(null)}
                >
                  <X size={14} />
                  <span>Fechar Player</span>
                </button>
              </div>
              <div className="video-responsive-wrapper">
                <iframe
                  src={activeEmbedUrl}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}

          <div className="videos-list-grid">
            {videos.map((vid, idx) => {
              const embedUrl = getYoutubeEmbedUrl(vid.url);
              const isPlaying = activeEmbedUrl === embedUrl;
              const isPlaylist = vid.tipo === 'playlist';

              return (
                <div key={idx} className={`video-card ${isPlaying ? 'playing' : ''}`}>
                  <div className="video-card-header">
                    <div className="video-type-badges">
                      <span className={`badge ${isPlaylist ? 'badge-primary' : 'badge-info'}`}>
                        {isPlaylist ? 'Playlist no YouTube' : 'Vídeoaula'}
                      </span>
                      {vid.canal && (
                        <span className="badge badge-secondary">{vid.canal}</span>
                      )}
                    </div>
                  </div>

                  <h5 className="video-card-title">{vid.titulo}</h5>
                  {vid.descricao && (
                    <p className="video-card-desc">{vid.descricao}</p>
                  )}

                  <div className="video-card-actions">
                    <button
                      className={`btn btn-sm ${isPlaying ? 'btn-secondary' : 'btn-primary'}`}
                      onClick={() => setActiveEmbedUrl(isPlaying ? null : embedUrl)}
                      title="Assistir aqui no painel sem sair da página"
                    >
                      <PlayCircle size={15} />
                      <span>{isPlaying ? 'Fechar Player' : 'Assistir Aqui'}</span>
                    </button>

                    <a
                      href={vid.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                      title="Abrir no YouTube em nova aba"
                    >
                      <ExternalLink size={14} />
                      <span>Abrir no YouTube</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="videos-tip-footer">
            <BookOpen size={16} className="tip-icon" />
            <span>
              <strong>Dica de Estudo:</strong> Assista aos vídeos e playlists recomendados para consolidar a teoria deste assunto, e em seguida teste sua fixação respondendo às {questoes.length} questões elaboradas para este tópico!
            </span>
          </div>
        </div>
      )}

      {/* ================= QUESTÕES TAB ================= */}
      {activeTab === 'questoes' && (
        <div className="media-tab-content questoes-content">
          {/* Header with Stats & Display Mode */}
          <div className="quiz-top-stats">
            <div className="quiz-stats-group">
              <div className="stat-pill">
                <span className="stat-label">Respondidas:</span>
                <span className="stat-value">{answeredCount} / {totalQuestions}</span>
              </div>
              <div className="stat-pill">
                <span className="stat-label">Acertos:</span>
                <span className={`stat-value ${correctCount > 0 ? 'text-success' : ''}`}>
                  {correctCount} ({accuracy}%)
                </span>
              </div>
            </div>

            <div className="quiz-controls-group">
              <div className="mode-toggle-group">
                <button
                  className={`btn-mode-toggle ${quizDisplayMode === 'single' ? 'active' : ''}`}
                  onClick={() => setQuizDisplayMode('single')}
                  title="Responder uma questão por vez com foco"
                >
                  Passo a Passo
                </button>
                <button
                  className={`btn-mode-toggle ${quizDisplayMode === 'list' ? 'active' : ''}`}
                  onClick={() => setQuizDisplayMode('list')}
                  title={`Ver todas as ${questoes.length} questões em lista contínua`}
                >
                  Ver Todas ({questoes.length})
                </button>
                <button
                  className={`btn-mode-toggle ${quizDisplayMode === 'summary' ? 'active' : ''}`}
                  onClick={() => setQuizDisplayMode('summary')}
                  title="Ver resumo de acertos, erros e questões pendentes"
                >
                  Resumo
                </button>
              </div>

              {answeredCount > 0 && (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    onResetTopicQuiz(topic.id);
                    setCurrentQuestionIndex(0);
                    setQuizDisplayMode('single');
                  }}
                  title="Limpar respostas deste tópico e refazer"
                >
                  <RotateCcw size={13} />
                  <span>Refazer</span>
                </button>
              )}
            </div>
          </div>

          {/* Question Navigator Pills */}
          <div className="question-nav-pills">
            {questoes.map((q, idx) => {
              const userAns = quizAnswers[q.id];
              const isAnswered = !!userAns;
              const isCorrect = isAnswered && userAns.toUpperCase() === q.gabarito.toUpperCase();
              const isCurrent = quizDisplayMode === 'single' && currentQuestionIndex === idx;

              return (
                <button
                  key={q.id}
                  className={`q-nav-pill ${isCurrent ? 'current' : ''} ${isAnswered ? (isCorrect ? 'correct' : 'incorrect') : 'unanswered'}`}
                  onClick={() => {
                    setCurrentQuestionIndex(idx);
                    if (quizDisplayMode === 'summary') {
                      setQuizDisplayMode('single');
                    } else if (quizDisplayMode === 'list') {
                      const el = document.getElementById(`question-card-${q.id}`);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }}
                  title={`Questão ${q.numero}: ${isAnswered ? (isCorrect ? 'Acertou' : 'Errou') : 'Pendente'}`}
                >
                  <span>{q.numero}</span>
                  {isAnswered && (
                    <span className="q-nav-status-icon">
                      {isCorrect ? <Check size={11} /> : <X size={11} />}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* SINGLE QUESTION FOCUS MODE */}
          {quizDisplayMode === 'single' && currentQ && (
            <div className="single-question-view fade-in">
              <QuestionCard
                question={currentQ}
                userAnswer={quizAnswers[currentQ.id]}
                onSelectAnswer={(opt) => onAnswer(currentQ.id, opt)}
              />

              {/* Navigation buttons */}
              <div className="single-q-nav-footer">
                <button
                  className="btn btn-secondary btn-sm"
                  disabled={currentQuestionIndex === 0}
                  onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                >
                  <ChevronLeft size={16} />
                  <span>Anterior</span>
                </button>

                <span className="q-footer-counter">
                  Questão {currentQuestionIndex + 1} de {totalQuestions}
                </span>

                {currentQuestionIndex < totalQuestions - 1 ? (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => setCurrentQuestionIndex(prev => Math.min(totalQuestions - 1, prev + 1))}
                  >
                    <span>Próxima</span>
                    <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => setQuizDisplayMode('summary')}
                  >
                    <BarChart3 size={16} />
                    <span>Finalizar & Ver Resumo</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* SUMMARY VIEW */}
          {quizDisplayMode === 'summary' && (
            <div className="quiz-summary-view fade-in">
              <div className="quiz-summary-hero">
                <div className="quiz-summary-headline">
                  <Award size={20} className="text-brand" />
                  <div>
                    <h5>Resumo do Desempenho — {topic?.titulo || 'Questões de Treino'}</h5>
                    <p>
                      Suas respostas são salvas automaticamente na nuvem (Supabase) e no navegador para você continuar depois.
                    </p>
                  </div>
                </div>

                <div className="quiz-summary-kpis">
                  <div className="summary-kpi">
                    <span className="kpi-num">{answeredCount}/{totalQuestions}</span>
                    <span className="kpi-lbl">Respondidas</span>
                  </div>
                  <div className="summary-kpi success">
                    <span className="kpi-num">{correctCount}</span>
                    <span className="kpi-lbl">Acertos</span>
                  </div>
                  <div className="summary-kpi danger">
                    <span className="kpi-num">{answeredCount - correctCount}</span>
                    <span className="kpi-lbl">Erros</span>
                  </div>
                  <div className="summary-kpi brand">
                    <span className="kpi-num">{accuracy}%</span>
                    <span className="kpi-lbl">Aproveitamento</span>
                  </div>
                </div>
              </div>

              <div className="quiz-summary-grid">
                {questoes.map((q, idx) => {
                  const userAns = quizAnswers[q.id];
                  const isAnswered = !!userAns;
                  const isCorrect = isAnswered && userAns.toUpperCase() === q.gabarito.toUpperCase();
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={`summary-q-chip ${isAnswered ? (isCorrect ? 'correct' : 'incorrect') : 'pending'}`}
                      onClick={() => {
                        setCurrentQuestionIndex(idx);
                        setQuizDisplayMode('single');
                      }}
                      title={`Abrir questão ${q.numero} para revisar`}
                    >
                      <strong>Q{q.numero}</strong>
                      <span>
                        {isAnswered
                          ? (isCorrect ? `Certo (${userAns})` : `Sua: ${userAns} | Gab: ${q.gabarito}`)
                          : 'Pendente'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="quiz-summary-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setCurrentQuestionIndex(0);
                    setQuizDisplayMode('single');
                  }}
                >
                  <ChevronLeft size={15} />
                  <span>Voltar às Questões</span>
                </button>
                {answeredCount > 0 && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      onResetTopicQuiz(topic.id);
                      setCurrentQuestionIndex(0);
                      setQuizDisplayMode('single');
                    }}
                  >
                    <RotateCcw size={14} />
                    <span>Refazer este Tópico</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ALL QUESTIONS LIST MODE */}
          {quizDisplayMode === 'list' && (
            <div className="all-questions-list">
              {questoes.map((q) => (
                <div key={q.id} id={`question-card-${q.id}`} className="q-card-wrapper">
                  <QuestionCard
                    question={q}
                    userAnswer={quizAnswers[q.id]}
                    onSelectAnswer={(opt) => onAnswer(q.id, opt)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Panel Styles */}
      <style>{`
        .topic-media-panel {
          margin-top: 0.75rem;
          background-color: var(--bg-tertiary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
        }

        .media-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.6rem 1rem;
          background-color: var(--bg-secondary);
          border-bottom: 1px solid var(--border-light);
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .media-panel-tabs {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .media-tab-btn {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.45rem 0.85rem;
          border-radius: var(--radius-sm);
          border: 1px solid transparent;
          background: transparent;
          color: var(--text-secondary);
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .media-tab-btn:hover {
          background-color: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .media-tab-btn.active {
          background-color: var(--brand-primary);
          color: var(--text-inverse);
          border-color: var(--brand-primary);
        }

        .tab-count-badge {
          font-size: 0.75rem;
          padding: 0.1rem 0.4rem;
          border-radius: var(--radius-full);
          background-color: rgba(255, 255, 255, 0.2);
          line-height: 1;
        }

        .media-tab-btn:not(.active) .tab-count-badge {
          background-color: var(--border-light);
          color: var(--text-muted);
        }

        .tab-score-badge {
          font-size: 0.75rem;
          padding: 0.1rem 0.4rem;
          border-radius: var(--radius-full);
          font-weight: 600;
        }

        .tab-score-badge.high {
          background-color: #10b981;
          color: #ffffff;
        }

        .tab-score-badge.low {
          background-color: #f59e0b;
          color: #ffffff;
        }

        .btn-close-panel {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-light);
          background: var(--bg-tertiary);
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .btn-close-panel:hover {
          color: var(--danger);
          border-color: var(--danger);
          background-color: var(--danger-bg);
        }

        .media-tab-content {
          padding: 1rem;
        }

        /* Video Styles */
        .embedded-player-container {
          margin-bottom: 1.25rem;
          border-radius: var(--radius-md);
          overflow: hidden;
          background: #000;
          border: 1px solid var(--border-subtle);
        }

        .player-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.5rem 1rem;
          background-color: #1e293b;
          color: #fff;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .video-responsive-wrapper {
          position: relative;
          width: 100%;
          padding-bottom: 56.25%; /* 16:9 Aspect Ratio */
          height: 0;
        }

        .video-responsive-wrapper iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .videos-list-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1rem;
        }

        .video-card {
          display: flex;
          flex-direction: column;
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          padding: 1rem;
          transition: var(--transition-normal);
        }

        .video-card:hover {
          border-color: var(--brand-primary);
          box-shadow: var(--shadow-md);
        }

        .video-card.playing {
          border-color: #ef4444;
          background-color: var(--danger-bg);
        }

        .video-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .video-type-badges {
          display: flex;
          gap: 0.4rem;
          flex-wrap: wrap;
        }

        .video-card-title {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
          line-height: 1.4;
        }

        .video-card-desc {
          font-size: 0.82rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
          flex: 1;
          line-height: 1.5;
        }

        .video-card-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: auto;
          flex-wrap: wrap;
        }

        .videos-tip-footer {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          padding: 0.75rem 1rem;
          margin-top: 1.25rem;
          background-color: var(--info-bg);
          border: 1px solid rgba(2, 132, 199, 0.2);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .tip-icon {
          color: var(--info);
          flex-shrink: 0;
          margin-top: 0.15rem;
        }

        /* Quiz Styles */
        .quiz-top-stats {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          padding-bottom: 0.85rem;
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 0.85rem;
        }

        .quiz-stats-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .stat-pill {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.82rem;
          background-color: var(--bg-secondary);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-light);
        }

        .stat-label {
          color: var(--text-muted);
        }

        .stat-value {
          font-weight: 600;
          color: var(--text-primary);
        }

        .text-success {
          color: #10b981;
        }

        .quiz-controls-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .mode-toggle-group {
          display: flex;
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .btn-mode-toggle {
          padding: 0.3rem 0.65rem;
          font-size: 0.78rem;
          font-weight: 500;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .btn-mode-toggle.active {
          background-color: var(--brand-primary);
          color: var(--text-inverse);
        }

        /* Question Navigation Pills */
        .question-nav-pills {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          overflow-x: auto;
          padding: 0.35rem 0.2rem 0.85rem 0.2rem;
          margin-bottom: 0.85rem;
          scrollbar-width: thin;
        }

        .q-nav-pill {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.2rem;
          min-width: 32px;
          height: 32px;
          padding: 0 0.4rem;
          border-radius: var(--radius-sm);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-fast);
          border: 1px solid var(--border-subtle);
          background-color: var(--bg-secondary);
          color: var(--text-secondary);
          flex-shrink: 0;
        }

        .q-nav-pill:hover {
          border-color: var(--brand-primary);
          color: var(--brand-primary);
        }

        .q-nav-pill.current {
          box-shadow: 0 0 0 2px var(--brand-primary);
          border-color: var(--brand-primary);
        }

        .q-nav-pill.correct {
          background-color: #10b981;
          color: #ffffff;
          border-color: #10b981;
        }

        .q-nav-pill.incorrect {
          background-color: #ef4444;
          color: #ffffff;
          border-color: #ef4444;
        }

        .q-nav-status-icon {
          font-size: 0.75rem;
          font-weight: bold;
        }

        /* Question Card */
        .q-card-wrapper {
          margin-bottom: 1.25rem;
        }

        .question-card-inner {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          padding: 1.25rem;
          box-shadow: var(--shadow-sm);
        }

        .q-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.85rem;
        }

        .q-number-badge {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--brand-primary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .q-status-tag {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.2rem 0.55rem;
          border-radius: var(--radius-full);
        }

        .q-status-tag.correct {
          background-color: #ecfdf5;
          color: #059669;
          border: 1px solid #a7f3d0;
        }

        .q-status-tag.incorrect {
          background-color: #fef2f2;
          color: #dc2626;
          border: 1px solid #fecaca;
        }

        .q-status-tag.unanswered {
          background-color: var(--bg-tertiary);
          color: var(--text-muted);
          border: 1px solid var(--border-light);
        }

        .q-enunciado {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-primary);
          margin-bottom: 1.25rem;
          white-space: pre-line;
        }

        .q-alternativas-list {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .q-alt-btn {
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
          width: 100%;
          text-align: left;
          padding: 0.85rem 1rem;
          background-color: var(--bg-tertiary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: var(--transition-fast);
          font-size: 0.9rem;
          color: var(--text-primary);
          line-height: 1.5;
        }

        .q-alt-btn:hover:not(.locked) {
          border-color: var(--brand-primary);
          background-color: var(--bg-secondary);
        }

        .q-alt-letter {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 26px;
          height: 26px;
          border-radius: var(--radius-sm);
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          font-weight: 700;
          font-size: 0.82rem;
          flex-shrink: 0;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .q-alt-text {
          flex: 1;
        }

        /* Selected & Correct State */
        .q-alt-btn.correct-choice {
          background-color: rgba(16, 185, 129, 0.12);
          border-color: #10b981;
        }

        .q-alt-btn.correct-choice .q-alt-letter {
          background-color: #10b981;
          color: #ffffff;
          border-color: #10b981;
        }

        /* Selected & Incorrect State */
        .q-alt-btn.incorrect-choice {
          background-color: rgba(239, 68, 68, 0.12);
          border-color: #ef4444;
        }

        .q-alt-btn.incorrect-choice .q-alt-letter {
          background-color: #ef4444;
          color: #ffffff;
          border-color: #ef4444;
        }

        /* Highlight Correct Answer When User Picked Wrong */
        .q-alt-btn.reveal-correct {
          border-color: #10b981;
          border-style: dashed;
          background-color: rgba(16, 185, 129, 0.06);
        }

        .q-alt-btn.reveal-correct .q-alt-letter {
          border-color: #10b981;
          color: #10b981;
        }

        /* Feedback / Gabarito Box */
        .q-feedback-box {
          margin-top: 1.25rem;
          padding: 0.85rem 1rem;
          border-radius: var(--radius-sm);
          font-size: 0.88rem;
          line-height: 1.5;
        }

        .q-feedback-box.correct {
          background-color: rgba(16, 185, 129, 0.1);
          border: 1px solid #10b981;
          color: #065f46;
        }

        .q-feedback-box.incorrect {
          background-color: rgba(239, 68, 68, 0.1);
          border: 1px solid #ef4444;
          color: #991b1b;
        }

        .q-feedback-title {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-weight: 700;
          margin-bottom: 0.35rem;
        }

        .q-explicacao {
          margin-top: 0.5rem;
          padding-top: 0.5rem;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        /* Single Question Footer Navigation */
        .single-q-nav-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-light);
        }

        .q-footer-counter {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        /* Quiz Summary View */
        .quiz-summary-view {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }

        .quiz-summary-hero {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .quiz-summary-headline {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .quiz-summary-headline h5 {
          margin: 0 0 0.25rem;
          font-size: 0.98rem;
          color: var(--text-primary);
        }

        .quiz-summary-headline p {
          margin: 0;
          font-size: 0.82rem;
          color: var(--text-secondary);
        }

        .quiz-summary-kpis {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.65rem;
        }

        .summary-kpi {
          background-color: var(--bg-tertiary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          padding: 0.7rem 0.85rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.15rem;
        }

        .summary-kpi .kpi-num {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .summary-kpi .kpi-lbl {
          font-size: 0.74rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }

        .summary-kpi.success .kpi-num { color: #10b981; }
        .summary-kpi.danger .kpi-num { color: #ef4444; }
        .summary-kpi.brand .kpi-num { color: var(--brand-primary); }

        .quiz-summary-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 0.5rem;
        }

        .summary-q-chip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 0.55rem 0.75rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-light);
          background-color: var(--bg-tertiary);
          font-size: 0.8rem;
          color: var(--text-secondary);
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .summary-q-chip:hover {
          border-color: var(--brand-primary);
        }

        .summary-q-chip.correct {
          background-color: rgba(16, 185, 129, 0.12);
          border-color: rgba(16, 185, 129, 0.45);
          color: #10b981;
        }

        .summary-q-chip.incorrect {
          background-color: rgba(239, 68, 68, 0.12);
          border-color: rgba(239, 68, 68, 0.45);
          color: #ef4444;
        }

        .quiz-summary-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        @media (max-width: 640px) {
          .quiz-summary-kpis {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* Conteúdo & Diagramas Styles */
        .conteudo-tab-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .conteudo-intro-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-light);
          border-left: 4px solid var(--brand-primary);
          border-radius: var(--radius-sm);
          padding: 1rem 1.15rem;
        }

        .conteudo-intro-card h4 {
          font-size: 1rem;
          margin: 0 0 0.3rem;
          color: var(--text-primary);
        }

        .conteudo-intro-card p {
          font-size: 0.86rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.5;
        }

        .conteudo-sections-list {
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }

        .conteudo-section-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          padding: 1rem 1.15rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .conteudo-section-card h5 {
          font-size: 0.94rem;
          color: var(--brand-primary);
          margin: 0;
        }

        .conteudo-bullets {
          margin: 0;
          padding-left: 1.15rem;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }

        .conteudo-bullets li {
          font-size: 0.86rem;
          line-height: 1.55;
          color: var(--text-primary);
        }

        .diagram-card {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          padding: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .diagram-title {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
          text-align: center;
        }

        .topic-svg {
          width: 100%;
          height: auto;
          max-width: 760px;
          margin: 0 auto;
          display: block;
        }

        .conteudo-dica-box {
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.35);
          border-radius: var(--radius-sm);
          padding: 0.9rem 1.1rem;
        }

        .conteudo-dica-head {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: #d97706;
          font-size: 0.88rem;
          margin-bottom: 0.3rem;
        }

        .conteudo-dica-box p {
          margin: 0;
          font-size: 0.85rem;
          line-height: 1.5;
          color: var(--text-primary);
        }

        .conteudo-cta-footer {
          display: flex;
          justify-content: flex-end;
        }

        /* Aprofundamento Detalhado */
        .aprofundamento-wrapper {
          background: var(--bg-secondary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .aprofundamento-toggle-header {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.85rem 1.15rem;
          background: rgba(59, 130, 246, 0.08);
          border: none;
          border-bottom: 1px solid var(--border-light);
          color: var(--brand-primary);
          font-size: 0.92rem;
          font-weight: 700;
          cursor: pointer;
          text-align: left;
        }

        .aprofundamento-toggle-header:hover {
          background: rgba(59, 130, 246, 0.14);
        }

        .aprofundamento-title-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .aprofundamento-chevron {
          display: flex;
          align-items: center;
          color: var(--text-secondary);
        }

        .aprofundamento-body {
          padding: 1rem 1.15rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .aprofundamento-block-card {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          padding: 0.95rem 1.05rem;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }

        .aprofundamento-block-card h6 {
          margin: 0;
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .aprofundamento-text {
          margin: 0;
          font-size: 0.85rem;
          line-height: 1.6;
          color: var(--text-primary);
          white-space: pre-line;
        }

        .aprofundamento-table-wrap {
          width: 100%;
          overflow-x: auto;
        }

        .aprofundamento-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.8rem;
          background: var(--bg-secondary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
        }

        .aprofundamento-table th,
        .aprofundamento-table td {
          padding: 0.5rem 0.65rem;
          border: 1px solid var(--border-light);
          text-align: left;
          vertical-align: top;
          line-height: 1.45;
        }

        .aprofundamento-table th {
          background: rgba(59, 130, 246, 0.1);
          color: var(--text-primary);
          font-weight: 700;
        }

        .aprofundamento-table td {
          color: var(--text-secondary);
        }

        .aprofundamento-exemplos {
          background: var(--bg-secondary);
          border-left: 3px solid var(--brand-primary);
          border-radius: var(--radius-sm);
          padding: 0.7rem 0.9rem;
        }

        .aprofundamento-ex-head {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.79rem;
          font-weight: 700;
          color: var(--brand-primary);
          margin-bottom: 0.4rem;
        }

        .aprofundamento-exemplos ul {
          margin: 0;
          padding-left: 1.1rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .aprofundamento-exemplos li {
          font-size: 0.82rem;
          line-height: 1.5;
          color: var(--text-primary);
          white-space: pre-line;
        }

        .aprofundamento-pegadinhas {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: var(--radius-sm);
          padding: 0.85rem 1rem;
        }

        .aprofundamento-peg-head {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: #dc2626;
          font-size: 0.85rem;
          margin-bottom: 0.45rem;
        }

        .aprofundamento-pegadinhas ul {
          margin: 0;
          padding-left: 1.15rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .aprofundamento-pegadinhas li {
          font-size: 0.83rem;
          line-height: 1.5;
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
}

/**
 * Question Card Component
 */
function QuestionCard({ question, userAnswer, onSelectAnswer }) {
  const isAnswered = !!userAnswer;
  const isCorrect = isAnswered && userAnswer.toUpperCase() === question.gabarito.toUpperCase();

  const options = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="question-card-inner">
      <div className="q-header-row">
        <span className="q-number-badge">
          Questão {question.numero}
        </span>
        <span className={`q-status-tag ${isAnswered ? (isCorrect ? 'correct' : 'incorrect') : 'unanswered'}`}>
          {isAnswered ? (
            isCorrect ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <CheckCircle2 size={13} /> Resposta Correta
              </span>
            ) : (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <XCircle size={13} /> Resposta Incorreta
              </span>
            )
          ) : (
            'Pendente'
          )}
        </span>
      </div>

      <div className="q-enunciado">
        {question.enunciado}
      </div>

      <div className="q-alternativas-list">
        {options.map(letter => {
          const text = question.alternativas[letter];
          if (!text) return null;

          const isSelected = userAnswer?.toUpperCase() === letter;
          const isGabarito = question.gabarito?.toUpperCase() === letter;

          let btnClass = 'q-alt-btn';
          if (isAnswered) {
            btnClass += ' locked';
            if (isSelected && isCorrect) {
              btnClass += ' correct-choice';
            } else if (isSelected && !isCorrect) {
              btnClass += ' incorrect-choice';
            } else if (!isSelected && isGabarito && !isCorrect) {
              btnClass += ' reveal-correct';
            }
          }

          return (
            <button
              key={letter}
              className={btnClass}
              onClick={() => onSelectAnswer(letter)}
              type="button"
            >
              <span className="q-alt-letter">{letter}</span>
              <span className="q-alt-text">{text}</span>
            </button>
          );
        })}
      </div>

      {/* Immediate Feedback */}
      {isAnswered && (
        <div className={`q-feedback-box ${isCorrect ? 'correct' : 'incorrect'} fade-in`}>
          <div className="q-feedback-title">
            {isCorrect ? (
              <>
                <CheckCircle2 size={16} />
                <span>Excelente! Você acertou. Gabarito Oficial: Letra {question.gabarito}</span>
              </>
            ) : (
              <>
                <XCircle size={16} />
                <span>Ops! Gabarito Oficial: Letra {question.gabarito}</span>
              </>
            )}
          </div>

          {question.explicacao && (
            <div className="q-explicacao">
              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', marginRight: '0.35rem' }}>
                <Lightbulb size={14} /> Justificativa / Comentário:
              </strong>
              <GlossaryText text={question.explicacao} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
