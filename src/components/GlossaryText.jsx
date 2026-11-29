import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { BookMarked, ChevronDown, ChevronUp } from 'lucide-react';
import glossario from '../data/glossario_termos.json';

/* ------------------------------------------------------------------
 * Indexação do glossário (executada uma única vez no carregamento)
 * ------------------------------------------------------------------ */
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const LOOKUP = new Map(); // token em minúsculas -> { entry, originals:Set }
const ALL_TOKENS = [];

glossario.forEach((entry) => {
  [entry.termo, ...(entry.aliases || [])].forEach((tok) => {
    const t = (tok || '').trim();
    if (t.length < 2) return;
    const key = t.toLowerCase();
    if (!LOOKUP.has(key)) {
      LOOKUP.set(key, { entry, originals: new Set([t]) });
      ALL_TOKENS.push(t);
    } else {
      LOOKUP.get(key).originals.add(t);
    }
  });
});

// Termos mais longos primeiro (ex.: "Protective MBR" antes de "MBR")
ALL_TOKENS.sort((a, b) => b.length - a.length);

const TERM_RE = ALL_TOKENS.length
  ? new RegExp(
      `(?<![\\p{L}\\p{N}_])(${ALL_TOKENS.map(escapeRe).join('|')})(?![\\p{L}\\p{N}_])`,
      'giu'
    )
  : null;

function resolveEntry(match) {
  const rec = LOOKUP.get(match.toLowerCase());
  if (!rec) return null;
  // Siglas curtas/ambíguas só valem com a grafia exata (ex.: "SO" e não "so")
  if (rec.entry.caseSensitive && !rec.originals.has(match)) return null;
  return rec.entry;
}

function splitText(text) {
  if (typeof text !== 'string' || !TERM_RE || !text) return [text];
  const parts = [];
  let last = 0;
  TERM_RE.lastIndex = 0;
  let m;
  while ((m = TERM_RE.exec(text)) !== null) {
    const entry = resolveEntry(m[0]);
    if (!entry) continue;
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push({ label: m[0], entry });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** Retorna as entradas do glossário encontradas em uma lista de textos. */
export function findGlossaryEntries(texts) {
  const found = new Map();
  texts.forEach((text) => {
    splitText(text).forEach((p) => {
      if (p && typeof p === 'object' && !found.has(p.entry.termo)) {
        found.set(p.entry.termo, p.entry);
      }
    });
  });
  return [...found.values()].sort((a, b) => a.termo.localeCompare(b.termo, 'pt-BR'));
}

/** Coleta recursivamente todas as strings de um objeto de conteúdo. */
export function collectStrings(node, acc = []) {
  if (typeof node === 'string') acc.push(node);
  else if (Array.isArray(node)) node.forEach((n) => collectStrings(n, acc));
  else if (node && typeof node === 'object') {
    Object.entries(node).forEach(([k, v]) => {
      if (k !== 'diagrama') collectStrings(v, acc);
    });
  }
  return acc;
}

/* ------------------------------------------------------------------
 * Termo destacado com balão explicativo
 * ------------------------------------------------------------------ */
function GlossaryTerm({ label, entry }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, above: false });
  const ref = useRef(null);
  const closeTimer = useRef(null);

  const computePos = useCallback(() => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const width = Math.min(340, window.innerWidth - 16);
    const left = Math.max(8, Math.min(r.left, window.innerWidth - width - 8));
    const above = r.bottom + 200 > window.innerHeight && r.top > 220;
    setPos({ top: above ? r.top - 6 : r.bottom + 6, left, above, width });
  }, []);

  const show = () => {
    clearTimeout(closeTimer.current);
    computePos();
    setOpen(true);
  };

  const hide = () => {
    if (pinned) return;
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  const toggle = (e) => {
    e.stopPropagation();
    if (pinned) {
      setPinned(false);
      setOpen(false);
    } else {
      computePos();
      setPinned(true);
      setOpen(true);
    }
  };

  useEffect(() => {
    if (!open) return undefined;
    const close = () => {
      setOpen(false);
      setPinned(false);
    };
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    if (pinned) document.addEventListener('click', close);
    return () => {
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
      document.removeEventListener('click', close);
    };
  }, [open, pinned]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <>
      <span
        ref={ref}
        className="glossary-term"
        tabIndex={0}
        role="button"
        aria-label={`${label}: ver explicação`}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle(e);
          }
          if (e.key === 'Escape') {
            setPinned(false);
            setOpen(false);
          }
        }}
      >
        {label}
      </span>
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`glossary-popover ${pos.above ? 'above' : ''}`}
            style={{ top: pos.top, left: pos.left, width: pos.width }}
            onMouseEnter={() => clearTimeout(closeTimer.current)}
            onMouseLeave={hide}
            onClick={(e) => e.stopPropagation()}
            role="tooltip"
          >
            <div className="glossary-popover-head">
              <BookMarked size={14} />
              <strong>{entry.termo}</strong>
            </div>
            {entry.extenso && entry.extenso.toLowerCase() !== entry.termo.toLowerCase() && (
              <div className="glossary-popover-extenso">{entry.extenso}</div>
            )}
            <p className="glossary-popover-def">{entry.definicao}</p>
          </div>,
          document.body
        )}
    </>
  );
}

/** Renderiza um texto destacando automaticamente os termos do glossário. */
export function GlossaryText({ text }) {
  const parts = useMemo(() => splitText(text), [text]);
  return (
    <>
      {parts.map((p, i) =>
        p && typeof p === 'object' ? (
          <GlossaryTerm key={i} label={p.label} entry={p.entry} />
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </>
  );
}

/** Lista completa dos termos usados no tópico (glossário do assunto). */
export function TopicGlossary({ conteudo }) {
  const [expanded, setExpanded] = useState(false);
  const entries = useMemo(() => findGlossaryEntries(collectStrings(conteudo)), [conteudo]);

  if (!entries.length) return null;

  return (
    <div className="topic-glossary">
      <button
        type="button"
        className="topic-glossary-header"
        onClick={() => setExpanded((v) => !v)}
      >
        <span className="topic-glossary-title">
          <BookMarked size={16} />
          <span>Glossário deste Assunto ({entries.length} termos)</span>
        </span>
        {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {expanded && (
        <dl className="topic-glossary-list fade-in">
          {entries.map((e) => (
            <div key={e.termo} className="topic-glossary-item">
              <dt>
                <strong>{e.termo}</strong>
                {e.extenso && e.extenso.toLowerCase() !== e.termo.toLowerCase() && (
                  <span className="topic-glossary-extenso"> — {e.extenso}</span>
                )}
              </dt>
              <dd>{e.definicao}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
