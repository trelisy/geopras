/* =========================================================
   GeoPRAS — Georgian / English switch
   The pages stay written in Georgian. When English is chosen,
   every Georgian text found in EN below is swapped on the fly
   (also text that appears later, like error messages).
   Database content (news, surgeons) is not translated.

   To translate something new: add  'exact Georgian text': 'English',
   ========================================================= */
(function () {
  'use strict';

  const EN = {
    // ---- page titles ----
    'ჩვენს შესახებ - GeoPRAS': 'About Us - GeoPRAS',
    'ქირურგები - GeoPRAS': 'Surgeons - GeoPRAS',
    'ღონისძიებები - GeoPRAS': 'Events - GeoPRAS',
    'სტატიები - GeoPRAS': 'Articles - GeoPRAS',
    'შესვლა / რეგისტრაცია - GeoPRAS': 'Sign in / Register - GeoPRAS',
    'ჩემი პროფილი - GeoPRAS': 'My Profile - GeoPRAS',

    // ---- navigation / footer ----
    'მთავარი': 'Home',
    'ჩვენს შესახებ': 'About Us',
    'ქირურგები': 'Surgeons',
    'განათლება': 'Education',
    'ღონისძიებები': 'Events',
    'სტატიები': 'Articles',
    'პაციენტებისთვის': 'For Patients',
    'კონტაქტი პაციენტებისთვის': 'Contact for Patients',
    'შესვლა': 'Sign in',
    'გახდი წევრი': 'Become a Member',
    'სიახლეები': 'News',
    'კონტაქტი': 'Contact',
    'წესები და პირობები': 'Terms & Conditions',
    'წესები & პირობები': 'Terms & Conditions',
    'კონფიდენციალურობა': 'Privacy',
    'სოციალური მედია': 'Social Media',
    'მეტის ნახვა': 'See more',

    // ---- home ----
    'საქართველოს პლასტიკური, რეკონსტრუქციული და ესთეტიკური ქირურგიის საზოგადოება':
      'Georgian Society of Plastic, Reconstructive and Aesthetic Surgery',
    'შეხვედრები': 'Meetings',
    'პრეზიდენტის მიმართვა': "President's Message",
    'პრეზიდენტი': 'President',
    'ძვირფასო კოლეგებო, პარტნიორებო და მეგობრებო,': 'Dear colleagues, partners and friends,',
    'GEOPRAS (საქართველოს პლასტიკური, რეკონსტრუქციული და ესთეტიკური ქირურგიის საზოგადოება) არის პროფესიული, არაკომერციული ორგანიზაცია, რომელიც აერთიანებს ქართველ პლასტიკურ ქირურგებს და წარმოადგენს სპეციალობის ეროვნულ პლატფორმას.':
      'GEOPRAS (Georgian Society of Plastic, Reconstructive and Aesthetic Surgery) is a professional, non-profit organization that unites Georgian plastic surgeons and serves as the national platform of the specialty.',
    'ჩვენი მიზნებია:': 'Our goals:',
    'პლასტიკური და რეკონსტრუქციული ქირურგიის მაღალ სტანდარტებზე ხელშეწყობა':
      'Promoting high standards in plastic and reconstructive surgery',
    'უწყვეტი სამედიცინო განათლებისა და სამეცნიერო კვლევის მხარდაჭერა':
      'Supporting continuing medical education and scientific research',
    'ეთიკური პრაქტიკისა და პაციენტის უსაფრთხოების პოპულარიზაცია':
      'Promoting ethical practice and patient safety',
    'საერთაშორისო საზოგადოებებთან და ინსტიტუტებთან თანამშრომლობის გაღრმავება':
      'Deepening cooperation with international societies and institutions',
    'GEOPRAS აქტიურად მონაწილეობს გლობალურ პროფესიულ ინიციატივებში, მხარს უჭერს ახალგაზრდა ქირურგების განათლებას და ემსახურება პლასტიკური ქირურგიის განვითარებას საქართველოში.':
      'GEOPRAS actively participates in global professional initiatives, supports the education of young surgeons and serves the development of plastic surgery in Georgia.',
    'GEOPRAS აქტიურად მონაწილეობს გლობალურ პროფესიულ ინიციატივებში, მხარს უჭერს ახალგაზრდა ქირურგების განათლებას და ემსახურება პლასტიკური ქირურგიის განვითარების მხარდაჭერას საქართველოში.':
      'GEOPRAS actively participates in global professional initiatives, supports the education of young surgeons and serves the development of plastic surgery in Georgia.',
    'ერთად ვქმნით პლასტიკური ქირურგიის მომავალს.': 'Together we are shaping the future of plastic surgery.',
    'პროფესორი ივა კუზანოვი': 'Professor Iva Kuzanov',
    'ასოციაციის წევრები': 'Association Members',
    'ყველა ქირურგი': 'All surgeons',
    'ახალი': 'New',

    // ---- surgeons page ----
    'ხართ პლასტიკური ქირურგი?': 'Are you a plastic surgeon?',
    'დარეგისტრირდით და დამტკიცების შემდეგ თქვენი პროფილი გამოჩნდება ამ გვერდზე.':
      'Register, and once approved your profile will appear on this page.',
    'რეგისტრაცია': 'Register',
    'იტვირთება...': 'Loading...',
    'ქირურგები მალე დაემატება.': 'Surgeons will be added soon.',
    'ჩატვირთვა ვერ მოხერხდა. სცადეთ გვერდის განახლება.': 'Could not load. Please refresh the page.',

    // ---- events / articles ----
    'ჯერჯერობით ღონისძიებები არ არის': 'No events yet',
    'ჯერჯერობით სტატიები არ არის': 'No articles yet',
    'ვრცლად': 'Read more',
    'ვრცლად →': 'Read more →',
    'სიახლეები - GeoPRAS': 'News - GeoPRAS',
    '← ყველა სიახლე': '← All news',
    '← ყველა ღონისძიება': '← All events',
    'ღონისძიება ვერ მოიძებნა.': 'Event not found.',
    'საკონტაქტო ელ-ფოსტა': 'Contact email',
    'გამოჩნდება საიტზე. თუ არ გსურთ, დატოვეთ ცარიელი.': 'Shown on the website. Leave empty if you prefer not to.',
    'გამოჩნდება საიტზე, თქვენს პროფილთან ერთად': 'Shown on the website with your profile',
    'მონაცემები შენახულია, მაგრამ ელ-ფოსტა ვერ შეინახა.': 'Saved, but the email could not be saved.',
    'სიახლე ვერ მოიძებნა.': 'News item not found.',
    'სიახლეები ჯერ არ არის.': 'No news yet.',

    // ---- login / register ----
    'ქირურგის რეგისტრაცია': 'Surgeon Registration',
    'ავტორიზაცია': 'Sign in',
    'ქირურგებისა და ადმინისტრატორებისთვის.': 'For surgeons and administrators.',
    'ელ-ფოსტა': 'Email',
    'პაროლი': 'Password',
    'დაგავიწყდათ პაროლი?': 'Forgot password?',
    'განაცხადს განიხილავს GeoPRAS-ის ადმინისტრაცია. დამტკიცების შემდეგ თქვენი პროფილი გამოჩნდება საიტზე, ქირურგების გვერდზე.':
      'Your application will be reviewed by the GeoPRAS administration. Once approved, your profile will appear on the Surgeons page.',
    'სახელი და გვარი': 'Full name',
    'მინიმუმ 6 სიმბოლო': 'At least 6 characters',
    'ტელეფონი': 'Phone',
    'სპეციალობა': 'Specialty',
    'მაგ: პლასტიკური ქირურგი': 'e.g. Plastic surgeon',
    'კლინიკა': 'Clinic',
    'სამუშაო ადგილი': 'Place of work',
    'პროფილის ფოტო': 'Profile photo',
    'JPG / PNG — ავტომატურად დაპატარავდება, გამოჩნდება საიტზე':
      'JPG / PNG — resized automatically, shown on the website',
    'სახელმწიფო სერტიფიკატი': 'State certificate',
    'PDF (მაქს. 4MB) ან ფოტო — ხედავს მხოლოდ ადმინისტრაცია':
      'PDF (max 4MB) or photo — visible to the administration only',
    'განაცხადის გაგზავნა': 'Submit application',
    '← მთავარ გვერდზე დაბრუნება': '← Back to home page',
    'ანგარიში იქმნება...': 'Creating account...',
    'ფოტო მუშავდება...': 'Processing photo...',
    'მონაცემები ინახება...': 'Saving...',
    'შეიყვანეთ ელ-ფოსტა და პაროლი.': 'Enter your email and password.',
    'ჯერ ჩაწერეთ ელ-ფოსტა ზემოთ.': 'Enter your email above first.',
    'გთხოვთ შეავსოთ ყველა სავალდებულო (*) ველი.': 'Please fill in all required (*) fields.',
    'შეავსეთ ყველა სავალდებულო (*) ველი.': 'Please fill in all required (*) fields.',
    'პაროლი უნდა იყოს მინიმუმ 6 სიმბოლო.': 'Password must be at least 6 characters.',
    'გთხოვთ ატვირთოთ ფოტო.': 'Please upload a photo.',
    'გთხოვთ ატვირთოთ სერტიფიკატი.': 'Please upload a certificate.',
    'ელ-ფოსტის ფორმატი არასწორია.': 'Invalid email format.',
    'ელ-ფოსტა ან პაროლი არასწორია.': 'Incorrect email or password.',
    'ეს ელ-ფოსტა უკვე რეგისტრირებულია. სცადეთ შესვლა.': 'This email is already registered. Try signing in.',
    'ძალიან ბევრი მცდელობა. სცადეთ მოგვიანებით.': 'Too many attempts. Please try again later.',
    'ფაილის ატვირთვა ვერ მოხერხდა (ზომა ან ფორმატი).': 'File upload failed (size or format).',
    'წვდომა აკრძალულია.': 'Access denied.',
    'დაფიქსირდა შეცდომა.': 'An error occurred.',
    'განაცხადი გაიგზავნა! ადმინისტრაცია განიხილავს და დამტკიცების შემდეგ თქვენი პროფილი გამოჩნდება საიტზე.':
      'Application sent! The administration will review it, and once approved your profile will appear on the website.',

    // ---- profile ----
    'ჩემი პროფილი': 'My Profile',
    'ადმინ კონსოლი': 'Admin console',
    'ქირურგების გვერდი': 'Surgeons page',
    'გასვლა': 'Sign out',
    'ფოტოს შეცვლა': 'Change photo',
    'ავტომატურად დაპატარავდება': 'Resized automatically',
    'სერტიფიკატის დამატება': 'Add certificate',
    'შენახვა': 'Save',
    'განაცხადი გაიგზავნა ადმინისტრაციასთან.': 'Application sent to the administration.',
    'ცვლილებები შენახულია.': 'Changes saved.',
    '⏳ თქვენი განაცხადი განხილვის პროცესშია. დამტკიცების შემდეგ პროფილი გამოჩნდება საიტზე.':
      '⏳ Your application is under review. Once approved, your profile will appear on the website.',
    '✅ თქვენი პროფილი დამტკიცებულია და ჩანს საიტზე, ქირურგების გვერდზე.':
      '✅ Your profile is approved and visible on the Surgeons page.',
    '❌ განაცხადი არ დამტკიცდა.': '❌ Your application was not approved.',
    'ℹ️ განაცხადი ჯერ არ არის შევსებული. შეავსეთ ქვემოთ მოცემული ფორმა და დააჭირეთ „განაცხადის გაგზავნას“.':
      'ℹ️ Your application is not filled in yet. Complete the form below and press "Submit application".',
    'გადამისამართება...': 'Redirecting...',
    'დააჭირეთ აქ': 'click here'
  };

  // Messages that contain a name, email or error text in the middle
  const PATTERNS = [
    [/^პაროლის აღდგენის ბმული გაიგზავნა (.+)-ზე\.$/, 'A password reset link was sent to $1.'],
    [/^ანგარიში შეიქმნა, მაგრამ განაცხადი ბოლომდე ვერ გაიგზავნა: ([\s\S]*) — დაასრულეთ პროფილის გვერდზე\.$/,
      'Your account was created, but the application did not finish sending: $1 — please complete it on your profile page.'],
    [/^❌ განაცხადი არ დამტკიცდა\. მიზეზი: ([\s\S]*)$/, '❌ Your application was not approved. Reason: $1'],
    [/^სურათი ვერ წაიკითხა \((.+)\)\. გამოიყენეთ JPG ან PNG\.$/, 'Could not read the image ($1). Please use JPG or PNG.'],
    [/^PDF ფაილი 4MB-ზე დიდია: (.+?)(\. ატვირთეთ ფოტოს სახით ან შეამცირეთ\.)?$/, 'PDF file is larger than 4MB: $1'],
    [/^ფაილის ფორმატი არ არის მხარდაჭერილი: (.+)$/, 'File format not supported: $1'],
    [/^სერტიფიკატი იტვირთება: (.+)$/, 'Uploading certificate: $1'],
    [/^შენახვა ვერ მოხერხდა: ([\s\S]+)$/, 'Could not save: $1']
  ];

  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  const SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };
  const norm = s => s.replace(/\s+/g, ' ').trim();

  let lang = 'ka';
  try { lang = localStorage.getItem('geopras-lang') === 'en' ? 'en' : 'ka'; } catch (e) {}

  function lookup(text) {
    const key = norm(text);
    if (!key) return null;
    if (Object.prototype.hasOwnProperty.call(EN, key)) return EN[key];
    for (const [re, rep] of PATTERNS) if (re.test(key)) return key.replace(re, rep);
    return null;
  }

  function translateTextNode(node) {
    const p = node.parentNode;
    if (!p || SKIP[p.nodeName] || (p.closest && p.closest('[translate="no"]'))) return;
    const cur = node.nodeValue;
    if (lang === 'en') {
      if (node.__gpEn === cur) return;               // already translated
      const t = lookup(cur);
      if (t == null) return;
      const m = cur.match(/^(\s*)[\s\S]*?(\s*)$/);
      node.__gpKa = cur;
      node.__gpEn = m[1] + t + m[2];
      node.nodeValue = node.__gpEn;
    } else if (node.__gpKa != null) {
      if (node.nodeValue === node.__gpEn) node.nodeValue = node.__gpKa;
      node.__gpKa = node.__gpEn = null;
    }
  }

  function translateAttrs(el) {
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const store = 'gpKa' + a.replace(/-./g, x => x[1].toUpperCase());
      if (lang === 'en') {
        if (el.dataset[store] != null) continue;
        const t = lookup(el.getAttribute(a));
        if (t != null) { el.dataset[store] = el.getAttribute(a); el.setAttribute(a, t); }
      } else if (el.dataset[store] != null) {
        el.setAttribute(a, el.dataset[store]);
        delete el.dataset[store];
      }
    }
  }

  function walk(root) {
    if (root.nodeType === 3) { translateTextNode(root); return; }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    translateAttrs(root);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) translateTextNode(n);
      else if (!SKIP[n.nodeName]) translateAttrs(n);
    }
  }

  let kaTitle = null;
  function applyAll() {
    document.documentElement.lang = lang;
    if (kaTitle == null) kaTitle = document.title;
    document.title = lang === 'en' ? (lookup(kaTitle) || kaTitle) : kaTitle;
    walk(document.body);
    updateToggle();
  }

  // ---- switch button ----
  let toggle = null;
  function buildToggle() {
    const nav = document.querySelector('.navbar-nav');
    toggle = document.createElement('a');
    toggle.href = '#';
    toggle.setAttribute('translate', 'no');
    toggle.addEventListener('click', e => {
      e.preventDefault();
      lang = lang === 'en' ? 'ka' : 'en';
      try { localStorage.setItem('geopras-lang', lang); } catch (err) {}
      applyAll();
    });
    if (nav) {
      const li = document.createElement('li');
      li.className = 'nav-item';
      toggle.className = 'nav-link';
      toggle.style.fontWeight = '700';
      li.appendChild(toggle);
      nav.appendChild(li);
    } else {
      toggle.style.cssText = 'position:fixed;top:16px;right:16px;z-index:9999;background:#fff;color:#009fd9;' +
        'border:2px solid #009fd9;border-radius:999px;padding:6px 14px;font:700 14px sans-serif;' +
        'text-decoration:none;box-shadow:0 2px 8px rgba(0,0,0,.1)';
      document.body.appendChild(toggle);
    }
  }
  function updateToggle() {
    if (!toggle) return;
    toggle.textContent = lang === 'en' ? 'ქარ' : 'EN';
    toggle.title = lang === 'en' ? 'ქართულად' : 'English';
  }

  // ---- keep translating content added later (cards, messages, buttons) ----
  const observer = new MutationObserver(muts => {
    if (lang !== 'en') return;
    for (const m of muts) {
      if (m.type === 'characterData') translateTextNode(m.target);
      else m.addedNodes.forEach(walk);
    }
  });

  function init() {
    buildToggle();
    applyAll();
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
