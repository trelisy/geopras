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

// Same card markup the theme already styles (.card-doctor)
function doctorCardHtml(d, opts) {
  opts = opts || {};
  const tel = telHref(d.phone);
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
      <div class="body">
        <p class="text-xl mb-0">${escapeHtml(d.name)}</p>
        ${d.specialty ? `<span class="text-sm text-grey d-block">${escapeHtml(d.specialty)}</span>` : ''}
        ${d.phone ? `<span class="text-sm text-grey d-block">${escapeHtml(d.phone)}</span>` : ''}
        ${d.clinic ? `<span class="text-sm text-grey d-block">${escapeHtml(d.clinic)}</span>` : ''}
      </div>
    </div>`;
}

/* ---------- doctor self-service (login.html / profile.html) ---------- */

function fileExt(file) {
  const m = /\.([a-z0-9]+)$/i.exec(file.name || '');
  return m ? m[1].toLowerCase() : 'jpg';
}

function uploadFile(path, file, onProgress) {
  return new Promise((resolve, reject) => {
    const ref = storage.ref(path);
    const task = ref.put(file, { contentType: file.type || undefined });
    task.on('state_changed',
      s => { if (onProgress && s.totalBytes) onProgress(s.bytesTransferred / s.totalBytes); },
      reject,
      () => ref.getDownloadURL().then(url => resolve({ url, path }), reject));
  });
}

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
    if (onProgress) onProgress('ფოტო იტვირთება...');
    const up = await uploadFile(`doctors/${uid}/photo_${Date.now()}.${fileExt(photoFile)}`, photoFile);
    data.photoURL = up.url;
    data.photoPath = up.path;
  }

  const newCerts = [];
  for (const f of (certFiles || [])) {
    if (onProgress) onProgress('სერტიფიკატი იტვირთება: ' + f.name);
    const safeName = f.name.replace(/[^\w.\-]+/g, '_');
    const up = await uploadFile(`applications/${uid}/${Date.now()}_${safeName}`, f);
    newCerts.push({ name: f.name, path: up.path });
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

  const privRef = db.ref('doctorPrivate/' + uid);
  const priv = (await privRef.once('value')).val() || {};
  const certificates = (priv.certificates || []).concat(newCerts);
  await privRef.update({ email: user.email, certificates });

  return { isNew };
}