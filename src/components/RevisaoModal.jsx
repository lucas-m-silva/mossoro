import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { GlossaryText } from './GlossaryText';
import { loadRevisaoStats, saveRevisaoStats } from '../services/db';
import {
  X,
  Shuffle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  BarChart3,
  AlertTriangle,
  CheckSquare,
  Square,
  Lightbulb,
  Layers,
  Award,
  Sparkles,
  Check
} from 'lucide-react';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function RevisaoModal({
  disciplinasList,
  completedTopics = [],
  userLogin,
  onOpenTopic,
  onClose
}) {
  // Themes that actually have topics with questions
  const themes = useMemo(() => {
    return (disciplinasList || [])
      .map((disc) => ({
        id: disc.id,
        nome: disc.name || disc.nome || disc.titulo || 'Tema',
        items: (disc.items || []).filter((it) => Array.isArray(it.questoes) && it.questoes.length > 0)
      }))
      .filter((disc) => disc.items.length > 0);
  }, [disciplinasList]);

  const studiedTopicIds = useMemo(() => {
    const validIds = new Set();
    themes.forEach((th) => th.items.forEach((it) => validIds.add(it.id)));
    return completedTopics.filter((id) => validIds.has(id));
  }, [themes, completedTopics]);

  // Pre-select all topics the user already marked as studied
  const [selectedIds, setSelectedIds] = useState(() => new Set(studiedTopicIds));
  const [questionLimit, setQuestionLimit] = useState(20); // 10 | 20 | 30 | 50 | 'all'
  const [openThemes, setOpenThemes] = useState(() => {
    const initial = {};
    themes.forEach((th) => {
      const hasStudied = th.items.some((it) => studiedTopicIds.includes(it.id));
      if (hasStudied) initial[th.id] = true;
    });
    if (Object.keys(initial).length === 0 && themes[0]) {
      initial[themes[0].id] = true;
    }
    return initial;
  });

  const [step, setStep] = useState('select'); // 'select' | 'quiz' | 'result'
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [resultFilter, setResultFilter] = useState('all'); // 'all' | 'wrong' | 'correct'
  const [savedHistory, setSavedHistory] = useState([]);

  useEffect(() => {
    let mounted = true;
    if (userLogin) {
      loadRevisaoStats(userLogin).then((st) => {
        if (mounted && Array.isArray(st?.history)) {
          setSavedHistory(st.history);
        }
      });
    }
    return () => { mounted = false; };
  }, [userLogin]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const availablePool = useMemo(() => {
    const pool = [];
    themes.forEach((th) => {
      th.items.forEach((it) => {
        if (selectedIds.has(it.id)) {
          it.questoes.forEach((q) => {
            pool.push({
              ...q,
              revId: `${it.id}__${q.id}`,
              topicId: it.id,
              assuntoTitulo: it.titulo,
              temaId: th.id,
              temaNome: th.nome
            });
          });
        }
      });
    });
    return pool;
  }, [themes, selectedIds]);

  const toggleTopicSelection = (topicId) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(topicId)) next.delete(topicId);
      else next.add(topicId);
      return next;
    });
  };

  const toggleThemeAll = (theme, selectAll) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      theme.items.forEach((it) => {
        if (selectAll) next.add(it.id);
        else next.delete(it.id);
      });
      return next;
    });
  };

  const selectOnlyStudied = () => {
    setSelectedIds(new Set(studiedTopicIds));
  };

  const selectAllTopics = () => {
    const all = new Set();
    themes.forEach((th) => th.items.forEach((it) => all.add(it.id)));
    setSelectedIds(all);
  };

  const clearSelection = () => {
    setSelectedIds(new Set());
  };

  const startShuffledReview = () => {
    if (availablePool.length === 0) return;
    // Double Fisher-Yates shuffle with fresh random draw every time
    const mixed = shuffleArray(shuffleArray(availablePool));
    const count = questionLimit === 'all' ? mixed.length : Math.min(questionLimit, mixed.length);
    const picked = mixed.slice(0, count).map((q, idx) => ({
      ...q,
      revNumero: idx + 1
    }));
    setShuffledQuestions(picked);
    setAnswers({});
    setCurrentIdx(0);
    setResultFilter('all');
    setStep('quiz');
  };

  const handleSelectOption = (revId, letter) => {
    if (answers[revId]) return;
    setAnswers((prev) => ({ ...prev, [revId]: letter }));
  };

  // Compute live & final statistics + Restudy diagnostics
  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    const byTopicMap = new Map();
    const correctList = [];
    const wrongList = [];

    shuffledQuestions.forEach((q) => {
      if (!byTopicMap.has(q.topicId)) {
        byTopicMap.set(q.topicId, {
          topicId: q.topicId,
          assuntoTitulo: q.assuntoTitulo,
          temaNome: q.temaNome,
          totalInQuiz: 0,
          answered: 0,
          correct: 0,
          wrong: 0
        });
      }
      const entry = byTopicMap.get(q.topicId);
      entry.totalInQuiz += 1;

      const userAns = answers[q.revId];
      if (userAns) {
        answered += 1;
        entry.answered += 1;
        const isRight = userAns.toUpperCase() === q.gabarito.toUpperCase();
        if (isRight) {
          correct += 1;
          entry.correct += 1;
          correctList.push({ ...q, userAnswer: userAns });
        } else {
          wrong += 1;
          entry.wrong += 1;
          wrongList.push({ ...q, userAnswer: userAns });
        }
      }
    });

    const topicBreakdown = [...byTopicMap.values()]
      .filter((t) => t.answered > 0)
      .map((t) => {
        const acc = Math.round((t.correct / t.answered) * 100);
        const status = acc < 60 ? 'priority' : acc < 80 ? 'reinforce' : 'good';
        return { ...t, accuracy: acc, status };
      })
      .sort((a, b) => a.accuracy - b.accuracy || b.wrong - a.wrong);

    const restudyTopics = topicBreakdown.filter((t) => t.accuracy < 80);

    return {
      total: shuffledQuestions.length,
      answered,
      correct,
      wrong,
      accuracy: answered > 0 ? Math.round((correct / answered) * 100) : 0,
      topicBreakdown,
      restudyTopics,
      correctList,
      wrongList
    };
  }, [shuffledQuestions, answers]);

  const finishReview = () => {
    setStep('result');
    if (userLogin && stats.answered > 0) {
      const summaryEntry = {
        date: new Date().toISOString(),
        total: stats.total,
        answered: stats.answered,
        correct: stats.correct,
        wrong: stats.wrong,
        accuracy: stats.accuracy,
        restudy: stats.restudyTopics.map((t) => ({
          topicId: t.topicId,
          titulo: t.assuntoTitulo,
          accuracy: t.accuracy
        }))
      };
      const nextHistory = [summaryEntry, ...savedHistory].slice(0, 15);
      setSavedHistory(nextHistory);
      saveRevisaoStats(userLogin, { history: nextHistory });
    }
  };

  const currentQ = shuffledQuestions[currentIdx] || shuffledQuestions[0];

  const reportItems = useMemo(() => {
    const answeredAll = shuffledQuestions
      .filter((q) => !!answers[q.revId])
      .map((q) => ({
        ...q,
        userAnswer: answers[q.revId],
        isRight: answers[q.revId].toUpperCase() === q.gabarito.toUpperCase()
      }));
    if (resultFilter === 'wrong') return answeredAll.filter((q) => !q.isRight);
    if (resultFilter === 'correct') return answeredAll.filter((q) => q.isRight);
    return answeredAll;
  }, [shuffledQuestions, answers, resultFilter]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="rev-modal-backdrop fade-in" onClick={onClose}>
      <div className="rev-modal-shell" onClick={(e) => e.stopPropagation()}>
        {/* HEADER */}
        <header className="rev-header">
          <div className="rev-header-left">
            <Shuffle size={20} className="text-brand" />
            <div>
              <h3>Revisão Inteligente (Questões Embaralhadas)</h3>
              <p>
                Assuntos estudados agrupados por tema, embaralhados de forma diferente a cada rodada com diagnóstico de reestudo.
              </p>
            </div>
          </div>
          <div className="rev-header-actions">
            {step !== 'select' && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setStep('select')}
              >
                <Layers size={14} />
                <span>Escolher Assuntos</span>
              </button>
            )}
            {step === 'quiz' && (
              <>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={startShuffledReview}
                  title="Sortear uma nova ordem embaralhada"
                >
                  <Shuffle size={14} />
                  <span>Embaralhar Novamente</span>
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={finishReview}
                >
                  <BarChart3 size={14} />
                  <span>Ver Diagnóstico ({stats.answered}/{stats.total})</span>
                </button>
              </>
            )}
            <button type="button" className="rev-close-btn" onClick={onClose} title="Fechar (Esc)">
              <X size={20} />
            </button>
          </div>
        </header>

        <div className="rev-body">
          {/* ================= STEP 1: SELECT TOPICS BY THEME ================= */}
          {step === 'select' && (
            <div className="rev-select-view fade-in">
              <div className="rev-select-top card">
                <div className="rev-select-summary">
                  <div>
                    <span className="badge badge-primary">
                      {studiedTopicIds.length} assunto(s) marcados como estudados
                    </span>
                    <h4>Selecione os temas e assuntos para revisar</h4>
                    <p>
                      Os assuntos que você já concluiu vêm marcados automaticamente. Desmarque ou adicione qualquer tema abaixo.
                    </p>
                  </div>

                  <div className="rev-quick-btns">
                    <button type="button" className="btn btn-outline btn-sm" onClick={selectOnlyStudied}>
                      <CheckSquare size={14} />
                      <span>Somente Estudados ({studiedTopicIds.length})</span>
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={selectAllTopics}>
                      <span>Marcar Todos</span>
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={clearSelection}>
                      <span>Limpar</span>
                    </button>
                  </div>
                </div>

                <div className="rev-launch-bar">
                  <div className="rev-limit-group">
                    <span className="rev-limit-label">Qtd. de questões:</span>
                    {[10, 20, 30, 50, 'all'].map((opt) => (
                      <button
                        key={String(opt)}
                        type="button"
                        className={`rev-limit-btn ${questionLimit === opt ? 'active' : ''}`}
                        onClick={() => setQuestionLimit(opt)}
                      >
                        {opt === 'all' ? 'Todas' : opt}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={availablePool.length === 0}
                    onClick={startShuffledReview}
                  >
                    <Shuffle size={16} />
                    <span>
                      Iniciar Revisão Embaralhada (
                      {questionLimit === 'all'
                        ? availablePool.length
                        : Math.min(questionLimit, availablePool.length)}{' '}
                      de {availablePool.length} disponíveis)
                    </span>
                  </button>
                </div>

                {studiedTopicIds.length === 0 && (
                  <div className="rev-empty-alert">
                    <AlertTriangle size={16} />
                    <span>
                      Você ainda não marcou nenhum assunto como estudado na lista principal, mas já pode marcar manualmente os temas abaixo para começar a revisar.
                    </span>
                  </div>
                )}
              </div>

              {/* Themes Accordion List */}
              <div className="rev-themes-list">
                {themes.map((th) => {
                  const selectedInTheme = th.items.filter((it) => selectedIds.has(it.id)).length;
                  const isOpen = !!openThemes[th.id];
                  const allChecked = selectedInTheme === th.items.length;

                  return (
                    <div key={th.id} className="rev-theme-card">
                      <div
                        className="rev-theme-header"
                        onClick={() => setOpenThemes((prev) => ({ ...prev, [th.id]: !prev[th.id] }))}
                      >
                        <div className="rev-theme-title-group">
                          {isOpen ? <ChevronDown size={17} /> : <ChevronRight size={17} />}
                          <span className="rev-theme-name">{th.nome}</span>
                          <span className={`rev-theme-count ${selectedInTheme > 0 ? 'has-selected' : ''}`}>
                            {selectedInTheme}/{th.items.length} marcados
                          </span>
                        </div>

                        <div className="rev-theme-actions" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            className="btn btn-outline btn-xs"
                            onClick={() => toggleThemeAll(th, !allChecked)}
                          >
                            {allChecked ? 'Desmarcar tema' : 'Marcar tema'}
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="rev-theme-items">
                          {th.items.map((it) => {
                            const checked = selectedIds.has(it.id);
                            const isStudied = studiedTopicIds.includes(it.id);
                            return (
                              <label
                                key={it.id}
                                className={`rev-topic-row ${checked ? 'checked' : ''}`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleTopicSelection(it.id)}
                                />
                                <span className="rev-checkbox-icon">
                                  {checked ? <CheckSquare size={17} className="text-brand" /> : <Square size={17} />}
                                </span>
                                <span className="rev-topic-title">{it.titulo}</span>
                                <div className="rev-topic-badges">
                                  {isStudied && (
                                    <span className="badge badge-success">Estudado</span>
                                  )}
                                  <span className="badge badge-secondary">
                                    {it.questoes.length} questões
                                  </span>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {savedHistory.length > 0 && (
                <div className="rev-history-box card">
                  <h5>
                    <BarChart3 size={16} />
                    <span>Últimas Revisões Salvas na Nuvem ({savedHistory.length})</span>
                  </h5>
                  <div className="rev-history-chips">
                    {savedHistory.slice(0, 5).map((h, i) => (
                      <div key={i} className="rev-history-chip">
                        <span>{new Date(h.date).toLocaleDateString('pt-BR')}</span>
                        <strong>{h.correct}/{h.answered} ({h.accuracy}%)</strong>
                        {h.restudy?.length > 0 && (
                          <small>{h.restudy.length} p/ reestudar</small>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= STEP 2: SHUFFLED QUIZ ================= */}
          {step === 'quiz' && currentQ && (
            <div className="rev-quiz-view fade-in">
              <div className="rev-quiz-stats-bar">
                <div className="rev-stat-pill">
                  <span>Respondidas:</span>
                  <strong>{stats.answered} / {stats.total}</strong>
                </div>
                <div className="rev-stat-pill success">
                  <span>Acertos:</span>
                  <strong>{stats.correct}</strong>
                </div>
                <div className="rev-stat-pill danger">
                  <span>Erros:</span>
                  <strong>{stats.wrong}</strong>
                </div>
                <div className="rev-stat-pill brand">
                  <span>Aproveitamento:</span>
                  <strong>{stats.accuracy}%</strong>
                </div>
              </div>

              <div className="rev-nav-pills">
                {shuffledQuestions.map((q, idx) => {
                  const ans = answers[q.revId];
                  const isRight = ans && ans.toUpperCase() === q.gabarito.toUpperCase();
                  return (
                    <button
                      key={q.revId}
                      type="button"
                      className={`rev-pill-num ${idx === currentIdx ? 'current' : ''} ${ans ? (isRight ? 'correct' : 'incorrect') : ''}`}
                      onClick={() => setCurrentIdx(idx)}
                      title={`Questão ${q.revNumero} — ${q.assuntoTitulo}`}
                    >
                      {q.revNumero}
                    </button>
                  );
                })}
              </div>

              <div className="rev-q-card card">
                <div className="rev-q-meta">
                  <div className="rev-q-origin">
                    <span className="badge badge-primary">Questão {currentQ.revNumero} de {stats.total}</span>
                    <span className="badge badge-secondary">{currentQ.temaNome}</span>
                    <span className="rev-q-subject">{currentQ.assuntoTitulo}</span>
                  </div>
                  {answers[currentQ.revId] && (
                    <span
                      className={`rev-q-status ${
                        answers[currentQ.revId].toUpperCase() === currentQ.gabarito.toUpperCase()
                          ? 'correct'
                          : 'incorrect'
                      }`}
                    >
                      {answers[currentQ.revId].toUpperCase() === currentQ.gabarito.toUpperCase()
                        ? 'Acertou'
                        : 'Errou'}
                    </span>
                  )}
                </div>

                <div className="rev-q-enunciado">{currentQ.enunciado}</div>

                <div className="rev-q-alts">
                  {['A', 'B', 'C', 'D', 'E'].map((letter) => {
                    const txt = currentQ.alternativas?.[letter];
                    if (!txt) return null;
                    const userAns = answers[currentQ.revId];
                    const isAnswered = !!userAns;
                    const isSelected = userAns?.toUpperCase() === letter;
                    const isGab = currentQ.gabarito?.toUpperCase() === letter;
                    const isRight = isAnswered && userAns.toUpperCase() === currentQ.gabarito.toUpperCase();

                    let cls = 'rev-alt-btn';
                    if (isAnswered) {
                      cls += ' locked';
                      if (isSelected && isRight) cls += ' correct-choice';
                      else if (isSelected && !isRight) cls += ' incorrect-choice';
                      else if (!isSelected && isGab && !isRight) cls += ' reveal-correct';
                    }

                    return (
                      <button
                        key={letter}
                        type="button"
                        className={cls}
                        onClick={() => handleSelectOption(currentQ.revId, letter)}
                      >
                        <span className="rev-alt-letter">{letter}</span>
                        <span className="rev-alt-text">{txt}</span>
                      </button>
                    );
                  })}
                </div>

                {answers[currentQ.revId] && (
                  <div
                    className={`rev-feedback ${
                      answers[currentQ.revId].toUpperCase() === currentQ.gabarito.toUpperCase()
                        ? 'correct'
                        : 'incorrect'
                    } fade-in`}
                  >
                    <div className="rev-feedback-title">
                      {answers[currentQ.revId].toUpperCase() === currentQ.gabarito.toUpperCase() ? (
                        <>
                          <CheckCircle2 size={16} />
                          <span>Correto! Gabarito: Letra {currentQ.gabarito}</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={16} />
                          <span>Incorreto. Gabarito Oficial: Letra {currentQ.gabarito}</span>
                        </>
                      )}
                    </div>
                    {currentQ.explicacao && (
                      <div className="rev-feedback-exp">
                        <strong>
                          <Lightbulb size={14} /> Justificativa:
                        </strong>{' '}
                        <GlossaryText text={currentQ.explicacao} />
                      </div>
                    )}
                  </div>
                )}

                <div className="rev-q-footer">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  >
                    <ChevronLeft size={16} />
                    <span>Anterior</span>
                  </button>

                  <span className="rev-footer-count">
                    {currentIdx + 1} / {stats.total}
                  </span>

                  {currentIdx < stats.total - 1 ? (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setCurrentIdx((i) => Math.min(stats.total - 1, i + 1))}
                    >
                      <span>Próxima</span>
                      <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={finishReview}
                    >
                      <BarChart3 size={16} />
                      <span>Finalizar & Ver O Que Reestudar</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ================= STEP 3: DIAGNOSTICS & RESTUDY PLAN ================= */}
          {step === 'result' && (
            <div className="rev-result-view fade-in">
              <div className="rev-result-hero card">
                <div className="rev-result-headline">
                  <Award size={22} className="text-brand" />
                  <div>
                    <h4>Resultado da Revisão Embaralhada</h4>
                    <p>
                      Você respondeu <strong>{stats.answered}</strong> de <strong>{stats.total}</strong> questões:
                      {' '}<strong>{stats.correct} acertos</strong> e <strong>{stats.wrong} erros</strong>.
                    </p>
                  </div>
                </div>

                <div className="rev-result-score">
                  <span className="big-pct">{stats.accuracy}%</span>
                  <span className="lbl-pct">Aproveitamento</span>
                </div>
              </div>

              {/* O QUE REESTUDAR */}
              <div className="rev-restudy-section card">
                <div className="rev-restudy-header">
                  <AlertTriangle size={18} className="text-warning" />
                  <div>
                    <h5>O que você deveria reestudar (Diagnóstico por Assunto)</h5>
                    <p>
                      Assuntos ordenados do menor para o maior aproveitamento nesta revisão.
                    </p>
                  </div>
                </div>

                {stats.topicBreakdown.length === 0 ? (
                  <p className="rev-muted">Nenhuma questão foi respondida nesta rodada.</p>
                ) : (
                  <>
                    {stats.restudyTopics.length === 0 && (
                      <div className="rev-all-good-banner">
                        <Sparkles size={16} />
                        <span>
                          Excelente! Você atingiu 80% ou mais em todos os assuntos revisados nesta rodada.
                        </span>
                      </div>
                    )}

                    <div className="rev-restudy-list">
                      {stats.topicBreakdown.map((t) => (
                        <div key={t.topicId} className={`rev-restudy-item ${t.status}`}>
                          <div className="rev-restudy-info">
                            <div className="rev-restudy-badges">
                              <span
                                className={`badge ${
                                  t.status === 'priority'
                                    ? 'badge-danger'
                                    : t.status === 'reinforce'
                                      ? 'badge-warning'
                                      : 'badge-success'
                                }`}
                              >
                                {t.status === 'priority'
                                  ? 'Reestudar (Prioridade)'
                                  : t.status === 'reinforce'
                                    ? 'Reforçar'
                                    : 'Consolidado'}
                              </span>
                              <span className="badge badge-secondary">{t.temaNome}</span>
                            </div>
                            <h6>{t.assuntoTitulo}</h6>
                            <p>
                              Acertos: <strong>{t.correct}/{t.answered}</strong> ({t.accuracy}%) • Erros: <strong>{t.wrong}</strong>
                            </p>
                          </div>

                          {onOpenTopic && (
                            <div className="rev-restudy-btns">
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => {
                                  onClose();
                                  onOpenTopic(t.topicId, 'conteudo');
                                }}
                              >
                                <BookOpen size={14} />
                                <span>Reestudar Conteúdo</span>
                              </button>
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() => {
                                  onClose();
                                  onOpenTopic(t.topicId, 'questoes');
                                }}
                              >
                                <HelpCircle size={14} />
                                <span>Praticar Assunto</span>
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* LISTA DE ACERTOS E ERROS */}
              <div className="rev-report-list-card card">
                <div className="rev-report-head">
                  <h5>Detalhamento das Questões ({reportItems.length})</h5>
                  <div className="rev-filter-pills">
                    <button
                      type="button"
                      className={`rev-filter-btn ${resultFilter === 'all' ? 'active' : ''}`}
                      onClick={() => setResultFilter('all')}
                    >
                      Todas ({stats.answered})
                    </button>
                    <button
                      type="button"
                      className={`rev-filter-btn ${resultFilter === 'wrong' ? 'active' : ''}`}
                      onClick={() => setResultFilter('wrong')}
                    >
                      Erros ({stats.wrong})
                    </button>
                    <button
                      type="button"
                      className={`rev-filter-btn ${resultFilter === 'correct' ? 'active' : ''}`}
                      onClick={() => setResultFilter('correct')}
                    >
                      Acertos ({stats.correct})
                    </button>
                  </div>
                </div>

                <div className="rev-report-items">
                  {reportItems.map((q) => (
                    <div key={q.revId} className={`rev-report-row ${q.isRight ? 'correct' : 'wrong'}`}>
                      <div className="rev-report-row-top">
                        <span className={`rev-row-status ${q.isRight ? 'correct' : 'wrong'}`}>
                          {q.isRight ? <Check size={14} /> : <X size={14} />}
                          <strong>Q{q.revNumero}</strong> — {q.isRight ? 'Acertou' : 'Errou'}
                        </span>
                        <span className="rev-row-topic">
                          {q.temaNome} • {q.assuntoTitulo}
                        </span>
                      </div>
                      <p className="rev-row-enun">{q.enunciado}</p>
                      <div className="rev-row-choices">
                        <span>
                          Sua resposta: <strong>{q.userAnswer}</strong> — {q.alternativas[q.userAnswer]}
                        </span>
                        {!q.isRight && (
                          <span className="rev-row-gab">
                            Gabarito: <strong>{q.gabarito}</strong> — {q.alternativas[q.gabarito]}
                          </span>
                        )}
                      </div>
                      {q.explicacao && (
                        <div className="rev-row-exp">
                          <strong>Justificativa:</strong> <GlossaryText text={q.explicacao} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="rev-result-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => setStep('select')}>
                    <Layers size={15} />
                    <span>Mudar Assuntos</span>
                  </button>
                  <button type="button" className="btn btn-primary" onClick={startShuffledReview}>
                    <Shuffle size={15} />
                    <span>Nova Rodada Embaralhada</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .rev-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9500;
          background: rgba(15, 23, 42, 0.72);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }

        .rev-modal-shell {
          width: 100%;
          max-width: 1040px;
          max-height: 92vh;
          background: var(--bg-primary);
          color: var(--text-primary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .rev-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1rem 1.25rem;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border-light);
          flex-wrap: wrap;
        }

        .rev-header-left {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .rev-header-left h3 {
          margin: 0 0 0.15rem;
          font-size: 1.05rem;
        }

        .rev-header-left p {
          margin: 0;
          font-size: 0.82rem;
          color: var(--text-secondary);
        }

        .rev-header-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .rev-close-btn {
          background: transparent;
          border: 1px solid var(--border-light);
          color: var(--text-secondary);
          border-radius: var(--radius-sm);
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .rev-close-btn:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .rev-body {
          padding: 1.15rem 1.25rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .rev-select-top {
          padding: 1rem 1.15rem;
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }

        .rev-select-summary {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .rev-select-summary h4 {
          margin: 0.45rem 0 0.2rem;
          font-size: 1rem;
        }

        .rev-select-summary p {
          margin: 0;
          font-size: 0.84rem;
          color: var(--text-secondary);
        }

        .rev-quick-btns {
          display: flex;
          gap: 0.45rem;
          flex-wrap: wrap;
        }

        .rev-launch-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-light);
          flex-wrap: wrap;
        }

        .rev-limit-group {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          flex-wrap: wrap;
        }

        .rev-limit-label {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-right: 0.25rem;
        }

        .rev-limit-btn {
          padding: 0.3rem 0.65rem;
          font-size: 0.8rem;
          font-weight: 600;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-light);
          background: var(--bg-tertiary);
          color: var(--text-secondary);
          cursor: pointer;
        }

        .rev-limit-btn.active {
          background: var(--brand-primary);
          border-color: var(--brand-primary);
          color: #ffffff;
        }

        .rev-empty-alert {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.7rem 0.9rem;
          border-radius: var(--radius-sm);
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.35);
          color: #d97706;
          font-size: 0.83rem;
        }

        .rev-themes-list {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .rev-theme-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          overflow: hidden;
        }

        .rev-theme-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          cursor: pointer;
          background: var(--bg-secondary);
        }

        .rev-theme-header:hover {
          background: var(--bg-tertiary);
        }

        .rev-theme-title-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .rev-theme-name {
          font-weight: 700;
          font-size: 0.92rem;
        }

        .rev-theme-count {
          font-size: 0.76rem;
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-full);
          background: var(--bg-tertiary);
          color: var(--text-muted);
          border: 1px solid var(--border-light);
        }

        .rev-theme-count.has-selected {
          background: rgba(37, 99, 235, 0.12);
          color: var(--brand-primary);
          border-color: rgba(37, 99, 235, 0.35);
          font-weight: 600;
        }

        .btn-xs {
          padding: 0.25rem 0.55rem;
          font-size: 0.75rem;
        }

        .rev-theme-items {
          border-top: 1px solid var(--border-light);
          padding: 0.45rem 0.65rem;
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          background: var(--bg-tertiary);
        }

        .rev-topic-row {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.5rem 0.65rem;
          border-radius: var(--radius-sm);
          border: 1px solid transparent;
          cursor: pointer;
          font-size: 0.84rem;
        }

        .rev-topic-row:hover {
          background: var(--bg-secondary);
        }

        .rev-topic-row.checked {
          background: var(--bg-secondary);
          border-color: rgba(37, 99, 235, 0.3);
        }

        .rev-topic-row input[type="checkbox"] {
          display: none;
        }

        .rev-checkbox-icon {
          display: flex;
          align-items: center;
          color: var(--text-muted);
          flex-shrink: 0;
        }

        .rev-topic-title {
          flex: 1;
          color: var(--text-primary);
          line-height: 1.35;
        }

        .rev-topic-badges {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          flex-shrink: 0;
        }

        .rev-history-box {
          padding: 0.9rem 1.05rem;
        }

        .rev-history-box h5 {
          margin: 0 0 0.6rem;
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.88rem;
        }

        .rev-history-chips {
          display: flex;
          gap: 0.55rem;
          flex-wrap: wrap;
        }

        .rev-history-chip {
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
          padding: 0.45rem 0.7rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          font-size: 0.78rem;
        }

        /* QUIZ */
        .rev-quiz-stats-bar {
          display: flex;
          gap: 0.6rem;
          flex-wrap: wrap;
        }

        .rev-stat-pill {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.75rem;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          border: 1px solid var(--border-light);
          font-size: 0.82rem;
        }

        .rev-stat-pill.success strong { color: #10b981; }
        .rev-stat-pill.danger strong { color: #ef4444; }
        .rev-stat-pill.brand strong { color: var(--brand-primary); }

        .rev-nav-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          margin: 0.8rem 0;
        }

        .rev-pill-num {
          min-width: 32px;
          height: 30px;
          padding: 0 0.45rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-light);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
        }

        .rev-pill-num.current {
          box-shadow: 0 0 0 2px var(--brand-primary);
          border-color: var(--brand-primary);
        }

        .rev-pill-num.correct {
          background: #10b981;
          border-color: #10b981;
          color: #ffffff;
        }

        .rev-pill-num.incorrect {
          background: #ef4444;
          border-color: #ef4444;
          color: #ffffff;
        }

        .rev-q-card {
          padding: 1.2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .rev-q-meta {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .rev-q-origin {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          flex-wrap: wrap;
        }

        .rev-q-subject {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .rev-q-status {
          font-size: 0.78rem;
          font-weight: 700;
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-full);
        }

        .rev-q-status.correct {
          background: rgba(16, 185, 129, 0.14);
          color: #10b981;
        }

        .rev-q-status.incorrect {
          background: rgba(239, 68, 68, 0.14);
          color: #ef4444;
        }

        .rev-q-enunciado {
          font-size: 0.95rem;
          line-height: 1.6;
          white-space: pre-line;
        }

        .rev-q-alts {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }

        .rev-alt-btn {
          display: flex;
          align-items: flex-start;
          gap: 0.8rem;
          width: 100%;
          text-align: left;
          padding: 0.8rem 0.95rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-light);
          background: var(--bg-tertiary);
          color: var(--text-primary);
          font-size: 0.89rem;
          line-height: 1.5;
          cursor: pointer;
        }

        .rev-alt-btn:hover:not(.locked) {
          border-color: var(--brand-primary);
          background: var(--bg-secondary);
        }

        .rev-alt-letter {
          width: 26px;
          height: 26px;
          border-radius: var(--radius-sm);
          background: var(--bg-secondary);
          border: 1px solid var(--border-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.82rem;
          flex-shrink: 0;
        }

        .rev-alt-btn.correct-choice {
          background: rgba(16, 185, 129, 0.12);
          border-color: #10b981;
        }
        .rev-alt-btn.correct-choice .rev-alt-letter {
          background: #10b981;
          border-color: #10b981;
          color: #ffffff;
        }

        .rev-alt-btn.incorrect-choice {
          background: rgba(239, 68, 68, 0.12);
          border-color: #ef4444;
        }
        .rev-alt-btn.incorrect-choice .rev-alt-letter {
          background: #ef4444;
          border-color: #ef4444;
          color: #ffffff;
        }

        .rev-alt-btn.reveal-correct {
          border-color: #10b981;
          border-style: dashed;
          background: rgba(16, 185, 129, 0.06);
        }

        .rev-feedback {
          padding: 0.85rem 1rem;
          border-radius: var(--radius-sm);
          font-size: 0.86rem;
          line-height: 1.55;
        }

        .rev-feedback.correct {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid #10b981;
        }

        .rev-feedback.incorrect {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid #ef4444;
        }

        .rev-feedback-title {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-weight: 700;
          margin-bottom: 0.35rem;
        }

        .rev-feedback-exp strong {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
        }

        .rev-q-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 0.65rem;
          border-top: 1px solid var(--border-light);
        }

        .rev-footer-count {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        /* RESULT */
        .rev-result-view {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .rev-result-hero {
          padding: 1.1rem 1.25rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .rev-result-headline {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .rev-result-headline h4 {
          margin: 0 0 0.2rem;
          font-size: 1.02rem;
        }

        .rev-result-headline p {
          margin: 0;
          font-size: 0.86rem;
          color: var(--text-secondary);
        }

        .rev-result-score {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0.6rem 1.1rem;
          border-radius: var(--radius-md);
          background: rgba(37, 99, 235, 0.1);
          border: 1px solid rgba(37, 99, 235, 0.3);
        }

        .big-pct {
          font-size: 1.65rem;
          font-weight: 800;
          color: var(--brand-primary);
          line-height: 1.1;
        }

        .lbl-pct {
          font-size: 0.72rem;
          text-transform: uppercase;
          color: var(--text-secondary);
        }

        .rev-restudy-section {
          padding: 1.1rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .rev-restudy-header {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
        }

        .rev-restudy-header h5 {
          margin: 0 0 0.15rem;
          font-size: 0.96rem;
        }

        .rev-restudy-header p {
          margin: 0;
          font-size: 0.82rem;
          color: var(--text-secondary);
        }

        .rev-all-good-banner {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.7rem 0.9rem;
          border-radius: var(--radius-sm);
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.35);
          color: #10b981;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .rev-restudy-list {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .rev-restudy-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1rem;
          border-radius: var(--radius-sm);
          background: var(--bg-tertiary);
          border: 1px solid var(--border-light);
          border-left: 4px solid #10b981;
          flex-wrap: wrap;
        }

        .rev-restudy-item.priority {
          border-left-color: #ef4444;
          background: rgba(239, 68, 68, 0.06);
        }

        .rev-restudy-item.reinforce {
          border-left-color: #f59e0b;
          background: rgba(245, 158, 11, 0.06);
        }

        .rev-restudy-badges {
          display: flex;
          gap: 0.4rem;
          flex-wrap: wrap;
          margin-bottom: 0.3rem;
        }

        .badge-danger {
          background: rgba(239, 68, 68, 0.15);
          color: #ef4444;
        }

        .rev-restudy-info h6 {
          margin: 0 0 0.2rem;
          font-size: 0.9rem;
        }

        .rev-restudy-info p {
          margin: 0;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .rev-restudy-btns {
          display: flex;
          gap: 0.45rem;
          flex-wrap: wrap;
        }

        .rev-report-list-card {
          padding: 1.1rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .rev-report-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .rev-report-head h5 {
          margin: 0;
          font-size: 0.95rem;
        }

        .rev-filter-pills {
          display: flex;
          gap: 0.35rem;
        }

        .rev-filter-btn {
          padding: 0.3rem 0.65rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-light);
          background: var(--bg-tertiary);
          color: var(--text-secondary);
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
        }

        .rev-filter-btn.active {
          background: var(--brand-primary);
          border-color: var(--brand-primary);
          color: #ffffff;
        }

        .rev-report-items {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .rev-report-row {
          padding: 0.85rem 1rem;
          border-radius: var(--radius-sm);
          background: var(--bg-tertiary);
          border: 1px solid var(--border-light);
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          font-size: 0.83rem;
        }

        .rev-report-row.wrong {
          border-left: 3px solid #ef4444;
        }

        .rev-report-row.correct {
          border-left: 3px solid #10b981;
        }

        .rev-report-row-top {
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .rev-row-status {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        .rev-row-status.correct { color: #10b981; }
        .rev-row-status.wrong { color: #ef4444; }

        .rev-row-topic {
          font-size: 0.78rem;
          color: var(--text-muted);
        }

        .rev-row-enun {
          margin: 0;
          color: var(--text-primary);
          line-height: 1.5;
        }

        .rev-row-choices {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          color: var(--text-secondary);
        }

        .rev-row-gab {
          color: #10b981;
        }

        .rev-row-exp {
          font-size: 0.81rem;
          color: var(--text-secondary);
          padding-top: 0.25rem;
          border-top: 1px dashed var(--border-light);
        }

        .rev-result-actions {
          display: flex;
          justify-content: space-between;
          gap: 0.75rem;
          padding-top: 0.5rem;
          flex-wrap: wrap;
        }
      `}</style>
    </div>,
    document.body
  );
}
