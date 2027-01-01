// What the page needs from outside itself: our server, and this device's own storage.
{
  const KEY = window.PMTEST ? 'proofmark-test' : 'proofmark-cases', /* a test never touches the history of the phone's owner */ load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const post = async (path, data, signal) => {
    let r; try { r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal }); } catch { throw { code: signal?.aborted ? 'cancelled' : 'offline' }; }
    const d = await r.json().catch(() => ({})); if (!r.ok) throw { code: d.code || 'upstream_error' }; return d;
  };
  const sample = (data, signal) => post('/api/ask', data, signal);
  sample.limits = async () => ({ webSearch: {}, images: { mediaTypes: ['image/jpeg', 'image/png', 'image/webp'] } });
  const parts = {
    sample, user: { id: async () => 'local' },
    db: {
      doc: path => { const id = path.split('/').pop(), put = f => { const all = load(); f(all); localStorage.setItem(KEY, JSON.stringify(all)); }; return { set: async v => put(a => { a[id] = v; }), delete: async () => put(a => { delete a[id]; }) }; },
      collection: () => ({ onSnapshot: cb => { const docs = Object.entries(load()).map(([id, v]) => ({ id, data: () => v })); cb({ docs, metadata: {} }); } })
    },
    downloads: { save: async ({ filename, data }) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'text/markdown' })); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); } }
  };
  window.host = {
    use: async n => parts[n] || null,
    page: async (url, signal) => { try { return await post('/api/page', { url }, signal); } catch { return { ok: false }; } },
    image: async file => {
      let b; try { b = await createImageBitmap(file); } catch { throw { message: 'Η εικόνα δεν διαβάζεται. Δοκίμασε JPG ή PNG.' }; }
      const k = Math.min(1, 1400 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
      return { mimeType: 'image/jpeg', data: c.toDataURL('image/jpeg', .85).split(',')[1] };
    }
  };
}
