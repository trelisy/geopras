/* =========================================================
   GeoPRAS — shared Firebase setup + helpers
   Loaded by every page that talks to Firebase.
   ========================================================= */

const firebaseConfig = {
  apiKey: "AIzaSyBpfkkOznjSvyyaEWNsG00huwlA8ObY6j8",
  authDomain: "chat-80d74.firebaseapp.com",
  databaseURL: "https://chat-80d74-default-rtdb.firebaseio.com",
  projectId: "chat-80d74",
  storageBucket: "chat-80d74.appspot.com",
  messagingSenderId: "1085559718603",
  appId: "1:1085559718603:web:c7a9a7f26b1535d080514e"
};

if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);

const db = firebase.database();
const auth = typeof firebase.auth === 'function' ? firebase.auth() : null;
const storage = typeof firebase.storage === 'function' ? firebase.storage() : null;

/* ---------- small helpers ---------- */

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// Local asset paths like "assets/img/doctors/01 a.jpg" contain spaces
function safeSrc(url) {
  return escapeHtml(String(url || '').replace(/ /g, '%20'));
}

function telHref(phone) {
  const digits = String(phone || '').replace(/[^\d+]/g, '');
  return digits ? 'tel:' + digits : '';
}

// Returns a clean address, or '' if it isn't one
function cleanEmail(email) {
  const e = String(email || '').trim();
  return /^[^\s@<>"',;:?&]+@[^\s@<>"',;:?&]+\.[^\s@<>"',;:?&]+$/.test(e) ? e : '';
}

function whatsappHref(phone) {
  let d = String(phone || '').replace(/\D/g, '');
  if (!d) return '';
  if (d.length === 9) d = '995' + d;        // 5XX XX XX XX → 9955XXXXXXXX
  if (d.length < 11) return '';             // landlines etc.
  return 'https://wa.me/' + d;
}

const DOCTOR_PLACEHOLDER =
  'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#e8eef3"/>' +
    '<circle cx="150" cy="115" r="55" fill="#c3cfd9"/><path d="M50 290c0-60 45-100 100-100s100 40 100 100z" fill="#c3cfd9"/></svg>'
  );

/* ---------- auth / roles ---------- */

// The admin account(s). Must match the e-mail in firebase/database.rules.json and storage.rules
const ADMIN_EMAILS = ['tengo_chikvaidze@yahoo.com'];

function isAdminEmail(user) {
  return !!(user && user.email && ADMIN_EMAILS.includes(user.email.toLowerCase()));
}

/**
 * Returns 'admin' or null.
 * Keep the admin account in Firebase Authentication: as long as it exists,
 * nobody else can register with the same e-mail.
 */
async function getAdminState(user) {
  return isAdminEmail(user) ? 'admin' : null;
}

async function checkIsAdmin(user) {
  try { return (await getAdminState(user)) === 'admin'; } catch (e) { return false; }
}

/* ---------- doctors ---------- */

function sortDoctors(list) {
  return list.sort((a, b) => {
    const oa = typeof a.order === 'number' ? a.order : 1e12;
    const ob = typeof b.order === 'number' ? b.order : 1e12;
    return oa - ob || String(a.name || '').localeCompare(String(b.name || ''), 'ka');
  });
}

// Public: only approved doctors (the database rules allow exactly this query)
function loadApprovedDoctors() {
  return db.ref('doctors').orderByChild('status').equalTo('approved').once('value')
    .then(snap => {
      const list = [];
      snap.forEach(c => { list.push(Object.assign({ id: c.key }, c.val())); });
      return sortDoctors(list);
    });
}

/* ---------- doctor card ---------- */

// Card styles live here so every page that shows doctors gets them automatically
(function injectDoctorCardStyles() {
  if (document.getElementById('gp-doc-styles')) return;
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;500;600&display=swap');
    /* Every card the same size: same photo shape, same text area height */
    .card-doctor .header img {
      width: 100% !important; height: auto !important; aspect-ratio: 1 / 1.05;
      object-fit: cover; object-position: center top; display: block;
    }
    .card-doctor .body.gp-doc-body {
      padding: 18px 20px 20px !important; text-align: left !important;
      height: 258px; overflow: hidden; box-sizing: border-box;
    }
    .card-doctor .gp-clamp-2 {
      display: -webkit-box !important; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    }
    .card-doctor .gp-doc-row span { min-width: 0; }
    .card-doctor .gp-doc-row span.gp-one-line { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .card-doctor .body.gp-doc-body p.gp-doc-name { margin: 0 0 6px !important; font-size: 1.15rem !important;
      line-height: 1.3 !important; letter-spacing: .3px;
    }
    .card-doctor .body.gp-doc-body p.gp-doc-spec { margin: 0 0 14px !important;
      font-family: 'Noto Sans Georgian', sans-serif !important; font-size: .85rem !important;
      font-weight: 600 !important; line-height: 1.4 !important; color: #00b4f0 !important;
      text-transform: none !important; letter-spacing: 0 !important;
    }
    .card-doctor .body.gp-doc-body .gp-doc-info {
      border-top: 1px solid rgba(128,128,128,.25); padding-top: 12px; margin: 0;
      display: flex !important; flex-direction: column; gap: 8px;
    }
    .card-doctor .body.gp-doc-body .gp-doc-row,
    .card-doctor .body.gp-doc-body .gp-doc-row span {
      font-family: 'Noto Sans Georgian', sans-serif !important; font-size: .85rem !important;
      font-weight: 400 !important; line-height: 1.45 !important; text-transform: none !important;
      letter-spacing: 0 !important; text-decoration: none !important;
    }
    .card-doctor .body.gp-doc-body .gp-doc-row {
      display: flex !important; align-items: flex-start; gap: 10px; color: inherit; opacity: .8;
    }
    .card-doctor .body.gp-doc-body a.gp-doc-row:hover { opacity: 1; color: #00b4f0; }
    .card-doctor .body.gp-doc-body .gp-doc-row svg {
      flex-shrink: 0; width: 15px !important; height: 15px !important; margin-top: 2px; color: #00b4f0;
    }
  `;
  const style = document.createElement('style');
  style.id = 'gp-doc-styles';
  style.textContent = css;
  document.head.appendChild(style);
})();

const ICON_PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';
const ICON_MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>';
const ICON_PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

function doctorCardHtml(d, opts) {
  opts = opts || {};
  const tel = telHref(d.phone);
  const email = cleanEmail(d.email);
  const wa = opts.whatsapp ? whatsappHref(d.phone) : '';
  return `
    <div class="card-doctor">
      <div class="header">
        <img src="${d.photoURL ? safeSrc(d.photoURL) : DOCTOR_PLACEHOLDER}" alt="${escapeHtml(d.name)}" loading="lazy">
        <div class="meta">
          ${tel ? `<a href="${tel}" title="დარეკვა"><span class="mai-call"></span></a>` : ''}
          ${wa ? `<a href="${wa}" target="_blank" rel="noopener" title="WhatsApp"><span class="mai-logo-whatsapp"></span></a>` : ''}
        </div>
      </div>
      <div class="body gp-doc-body">
        <p class="gp-doc-name gp-clamp-2">${escapeHtml(d.name)}</p>
        ${d.specialty ? `<p class="gp-doc-spec gp-clamp-2">${escapeHtml(d.specialty)}</p>` : ''}
        ${(d.phone || email || d.clinic) ? `
        <div class="gp-doc-info">
          ${d.phone ? (tel
              ? `<a class="gp-doc-row" href="${tel}">${ICON_PHONE}<span>${escapeHtml(d.phone)}</span></a>`
              : `<div class="gp-doc-row">${ICON_PHONE}<span>${escapeHtml(d.phone)}</span></div>`) : ''}
          ${email ? `<a class="gp-doc-row" href="mailto:${escapeHtml(email)}" title="${escapeHtml(email)}" translate="no">${ICON_MAIL}<span class="gp-one-line">${escapeHtml(email)}</span></a>` : ''}
          ${d.clinic ? `<div class="gp-doc-row" title="${escapeHtml(d.clinic)}">${ICON_PIN}<span class="gp-clamp-2">${escapeHtml(d.clinic)}</span></div>` : ''}
        </div>` : ''}
      </div>
    </div>`;
}

/* ---------- images & files (stored in the database, no Firebase Storage) ----------
   Firebase Storage needs the paid Blaze plan since Feb 2026, so every upload is
   shrunk in the browser and saved directly in the Realtime Database instead. */

const IMG = {
  doctorPhoto: { maxSide: 600,  quality: 0.85 },   // cards are ~350px wide
  content:     { maxSide: 1600, quality: 0.82 },   // news / events / articles
  certificate: { maxSide: 2000, quality: 0.85 }    // must stay readable
};
const MAX_PDF_BYTES = 4 * 1024 * 1024;

function readAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

// Downscales any image to a JPEG data URL (white background for transparent PNGs)
async function compressImage(file, opts) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error('სურათი ვერ წაიკითხა (' + file.name + '). გამოიყენეთ JPG ან PNG.'));
      i.src = url;
    });
    const scale = Math.min(1, opts.maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL('image/jpeg', opts.quality);
  } finally {
    URL.revokeObjectURL(url);
  }
}

// Certificate: images are downscaled, PDFs kept as-is (max 4MB)
async function certificateToDataURL(file) {
  if ((file.type || '').startsWith('image/')) return compressImage(file, IMG.certificate);
  if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) {
    if (file.size > MAX_PDF_BYTES) throw new Error('PDF ფაილი 4MB-ზე დიდია: ' + file.name);
    return readAsDataURL(file);
  }
  throw new Error('ფაილის ფორმატი არ არის მხარდაჭერილი: ' + file.name);
}

// Opens a stored data URL (e.g. a PDF) in a new tab
function openDataURL(dataURL, win) {
  const [head, b64] = dataURL.split(',');
  const type = (head.match(/data:([^;]+)/) || [])[1] || 'application/octet-stream';
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([bytes], { type }));
  if (win) win.location = url; else window.open(url, '_blank');
}

/* ---------- doctor self-service (login.html / profile.html) ---------- */

/**
 * Creates or updates the doctor's own profile.
 * New profiles always start as status "pending" — only an admin can approve.
 */
async function saveOwnDoctorProfile(user, fields, photoFile, certFiles, onProgress) {
  const uid = user.uid;
  const ref = db.ref('doctors/' + uid);
  const existing = (await ref.once('value')).val();
  const isNew = !existing;

  const data = {
    name: fields.name.trim(),
    phone: (fields.phone || '').trim(),
    clinic: (fields.clinic || '').trim(),
    specialty: (fields.specialty || '').trim()
  };

  if (photoFile) {
    if (onProgress) onProgress('ფოტო მუშავდება...');
    data.photoURL = await compressImage(photoFile, IMG.doctorPhoto);
    if (!isNew) data.photoPath = null;
  }

  const newCerts = [];
  for (const f of (certFiles || [])) {
    if (onProgress) onProgress('სერტიფიკატი იტვირთება: ' + f.name);
    const fileData = await certificateToDataURL(f);
    const fileRef = db.ref('doctorFiles/' + uid).push();
    await fileRef.set({ name: f.name.slice(0, 200), data: fileData });
    newCerts.push({ name: f.name, fileKey: fileRef.key });
  }

  if (onProgress) onProgress('მონაცემები ინახება...');
  if (isNew) {
    data.status = 'pending';
    data.source = 'self';
    data.createdAt = firebase.database.ServerValue.TIMESTAMP;
    await ref.set(data);
  } else {
    await ref.update(data);
  }

  // Public contact e-mail (shown on the surgeon's card). Saved separately, so an
  // application is never lost if the database rules don't know this field yet.
  let emailSaved = true;
  if (fields.email !== undefined) {
    try { await ref.child('email').set(cleanEmail(fields.email) || null); }
    catch (err) { emailSaved = false; console.error('email not saved:', err); }
  }

  const privRef = db.ref('doctorPrivate/' + uid);
  const priv = (await privRef.once('value')).val() || {};
  const certificates = (priv.certificates || []).concat(newCerts);
  await privRef.update({ email: user.email, certificates });

  return { isNew, emailSaved };
}
