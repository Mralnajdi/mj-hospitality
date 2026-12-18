(() => {
  const KEY = 'mj-staging22-notes'; let notes = []; try { notes = JSON.parse(localStorage.getItem(KEY)) || [] } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(notes)) } catch {} };
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'mjNotesBtn';
  btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>ملاحظات';
  const bar = document.createElement('div'); bar.className = 'mjNotesBar';
  bar.innerHTML = '<span>اضغط على أي مكان واكتب ملاحظتك</span><button type="button" data-copy>نسخ الكل</button><button type="button" data-off>إنهاء</button>';
  document.body.append(btn, bar);
  const pin = n => {
    const el = document.createElement('div'); el.className = 'mjPin'; el.style.top = n.y + 'px'; el.style.left = Math.min(n.x, innerWidth - 250) + 'px';
    el.innerHTML = `<span class="dot">${notes.indexOf(n) + 1}</span><textarea id="mjnote-${n.t}" aria-label="ملاحظة" placeholder="اكتب ملاحظتك هنا"></textarea><div class="row"><button type="button" data-del>حذف</button><button type="button" data-ok>حفظ</button></div>`;
    const ta = el.querySelector('textarea'); ta.value = n.text || ''; ta.oninput = () => { n.text = ta.value; save(); };
    el.onclick = e => { e.stopPropagation(); if (e.target.dataset.del !== undefined) { notes = notes.filter(x => x !== n); save(); el.remove(); } if (e.target.dataset.ok !== undefined) ta.blur(); };
    document.body.appendChild(el); return ta;
  };
  notes.forEach(pin);
  const on = v => { document.documentElement.classList.toggle('mjNotesOn', v); btn.classList.toggle('on', v); };
  btn.onclick = e => { e.stopPropagation(); on(!btn.classList.contains('on')); };
  bar.onclick = async e => { e.stopPropagation(); if (e.target.dataset.off !== undefined) on(false); if (e.target.dataset.copy !== undefined) { const t = notes.filter(n => n.text).map((n, i) => `${i + 1}. [${n.where}] ${n.text}`).join('\n') || 'لا توجد ملاحظات'; try { await navigator.clipboard.writeText(t); e.target.textContent = 'تم النسخ'; } catch {} } };
  document.addEventListener('click', e => {
    if (!document.documentElement.classList.contains('mjNotesOn') || e.target.closest('.mjPin,.mjNotesBar,.mjNotesBtn')) return;
    e.preventDefault(); e.stopPropagation();
    const t = e.target.closest('h1,h2,h3,button,a,li,p,label,section') || e.target;
    const n = { x: e.pageX, y: e.pageY, text: '', where: (location.hash + ' · ' + (t.textContent || '').trim()).slice(0, 60), t: Date.now() };
    notes.push(n); save(); pin(n).focus();
  }, true);
})();
