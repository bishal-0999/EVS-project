import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

export function SearchSelect({ label, value, options, onChange, describedBy, disabled = false }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const trigger = useRef(null);
  const search = useRef(null);
  const id = useId();
  const filtered = options.filter(option => option.toLowerCase().includes(query.toLowerCase()));
  useEffect(() => {
    if (!open) return;
    search.current?.focus();
    const outside = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  useEffect(() => { if (open) document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: 'nearest' }); }, [active, open, id]);
  const choose = option => { onChange(option); setOpen(false); trigger.current?.focus(); };
  return <div className="search-select" ref={root} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button ref={trigger} disabled={disabled} type="button" className="search-select-trigger" aria-label={label} aria-describedby={describedBy} aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`} onClick={() => { setQuery(''); setActive(0); setOpen(!open); }} onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setQuery(''); setActive(0); setOpen(true); } }}>
      <span>{value}</span><ChevronDown size={18} style={{ transform: open ? 'rotate(180deg)' : undefined }} />
    </button>
    {open && !disabled && <div className="search-select-menu" onKeyDown={event => {
      if (event.key === 'Escape') { event.preventDefault(); setOpen(false); trigger.current?.focus(); }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setActive(index => Math.max(0, Math.min(filtered.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1)))); }
      if (event.key === 'Enter') { event.preventDefault(); if (filtered[active]) choose(filtered[active]); }
    }}>
      <div className="search-select-search"><Search size={20} /><input ref={search} role="combobox" aria-label={`Search ${label.toLowerCase()}`} aria-expanded="true" aria-controls={`${id}-list`} aria-autocomplete="list" aria-activedescendant={filtered[active] ? `${id}-${active}` : undefined} placeholder="Search..." value={query} onChange={event => { setQuery(event.target.value); setActive(0); }} /></div>
      <p className="search-select-caption">{label} options</p>
      <div role="listbox" id={`${id}-list`} aria-label={label} className="search-select-options">
        {filtered.map((option, index) => <div key={option} id={`${id}-${index}`} role="option" aria-selected={option === value} className={`search-select-option ${index === active ? 'is-active' : ''}`} onMouseDown={event => event.preventDefault()} onClick={() => choose(option)}><span>{option}</span>{option === value && <Check size={20} />}</div>)}
        {!filtered.length && <p className="search-select-empty">No matching options. Try another search.</p>}
      </div>
    </div>}
  </div>;
}
