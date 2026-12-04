/* Interface text and publication names for the archive scripts (English / Malayalam). */
(function () {
  const L = document.documentElement.lang === 'ml' ? 'ml' : 'en';
  const T = {
    en: {
      issuesScanned: 'issues scanned', coversOnline: 'covers online', pagesScanned: 'pages scanned',
      readable: 'readable online', publications: 'publications', yearsCovered: 'years covered',
      allYears: 'All years', undated: 'Undated', decade: d => `${d}s`, all: 'All',
      issue: n => n === 1 ? 'issue' : 'issues', of: p => ` of ${p}`, withCovers: ' with covers', inCatalogue: ' in the catalogue',
      count: (n, pub, scope) => `${n} ${n === 1 ? 'issue' : 'issues'}${pub ? ' of ' + pub : ''}${scope === 'digitised' ? ' with covers' : ' in the catalogue'}`,
      none: 'Nothing matches.', tryAll: ' Try “Full catalogue” to include issues whose covers are not online yet.',
      coverToCome: 'Cover to come', coverOnline: 'Cover online', listed: 'Listed',
      noImg: 'Cover image to be added', pages: 'pp', pagesWord: 'pages', pdf: 'PDF', scans: 'Scans',
      f: { title: 'Title', publisher: 'Publisher', date: 'Date', me: 'Malayalam Era', pages: 'Pages', scanned: 'Scanned', id: 'Archive ID' },
      readPdf: 'Read the PDF ↗', viewScans: 'View the scanned pages ↗', pdfSoon: 'The full PDF will be linked here soon.',
      cover: 'Cover', coverOf: t => `Cover of ${t}`, numLocale: 'en-IN'
    },
    ml: {
      issuesScanned: 'ലക്കങ്ങൾ സ്കാൻ ചെയ്തു', coversOnline: 'കവറുകൾ ലഭ്യം', pagesScanned: 'പേജുകൾ',
      readable: 'ഓൺലൈനായി വായിക്കാം', publications: 'പ്രസിദ്ധീകരണങ്ങൾ', yearsCovered: 'കാലയളവ്',
      allYears: 'എല്ലാ വർഷവും', undated: 'തീയതിയില്ലാത്തവ', decade: d => `${d}-കൾ`, all: 'എല്ലാം',
      count: (n, pub, scope) => `${pub ? pub + ': ' : ''}${n} ലക്കങ്ങൾ${scope === 'digitised' ? ' (കവറുള്ളവ)' : ' (മുഴുവൻ പട്ടിക)'}`,
      none: 'ഒന്നും കണ്ടെത്തിയില്ല.', tryAll: ' കവർ ഇനിയും ചേർക്കാത്തവ കാണാൻ “മുഴുവൻ പട്ടിക” തിരഞ്ഞെടുക്കുക.',
      coverToCome: 'കവർ വരാനുണ്ട്', coverOnline: 'കവർ ലഭ്യം', listed: 'പട്ടികയിൽ',
      noImg: 'കവർ ചിത്രം ചേർക്കാനുണ്ട്', pages: 'പേജ്', pagesWord: 'പേജുകൾ', pdf: 'PDF', scans: 'സ്കാൻ',
      f: { title: 'തലക്കെട്ട്', publisher: 'പ്രസാധകർ', date: 'തീയതി', me: 'കൊല്ലവർഷം', pages: 'പേജുകൾ', scanned: 'സ്കാൻ ചെയ്തത്', id: 'ആർക്കൈവ് നമ്പർ' },
      readPdf: 'PDF വായിക്കുക ↗', viewScans: 'സ്കാൻ ചെയ്ത പേജുകൾ കാണുക ↗', pdfSoon: 'പൂർണ്ണ PDF ഉടൻ ലഭ്യമാക്കും.',
      cover: 'കവർ', coverOf: t => `${t}: കവർ`, numLocale: 'en-IN'
    }
  }[L];

  const PUB_ML = {
    'Ayurveda Ratnam': 'ആയുർവേദരത്നം', 'Ayurveda Chandrika': 'ആയുർവേദ ചന്ദ്രിക', 'Physician Ayurveda Masika': 'ഫിസിഷ്യൻ ആയുർവേദ മാസിക',
    'Arogya Bandhu': 'ആരോഗ്യബന്ധു', 'Theenalam': 'തീനാളം', 'Sarvodayam': 'സർവോദയം', 'Dharmakahalam': 'ധർമ്മകാഹളം',
    'Dhanwanthari': 'ധന്വന്തരി', 'Thunjathezhuthachan': 'തുഞ്ചത്തെഴുത്തച്ഛൻ', 'Oushadham': 'ഔഷധം',
    'Aaptha Ayurveda Masika': 'ആപ്ത ആയുർവേദ മാസിക', 'Sri Guruvayurappan': 'ശ്രീ ഗുരുവായൂരപ്പൻ',
    'Prakriti Chikitsa Thraimasikam': 'പ്രകൃതിചികിത്സ ത്രൈമാസികം', 'Samskara Keralam Thraimasikam': 'സംസ്കാരകേരളം ത്രൈമാസികം',
    'Sasthragathi': 'ശാസ്ത്രഗതി', 'Kerala Ayurveda Varshika Pathippu': 'കേരള ആയുർവേദ വാർഷികപ്പതിപ്പ്', 'Ayurvedam Masika': 'ആയുർവേദം മാസിക',
    'The Malayalarajyam Weekly': 'മലയാളരാജ്യം വാരിക', 'Jeevaniya Health Care Magazine': 'ജീവനീയ ഹെൽത്ത് കെയർ മാഗസിൻ',
    'Vaidya Masika': 'വൈദ്യമാസിക', 'Janayugom': 'ജനയുഗം', 'Gurudevan': 'ഗുരുദേവൻ', 'Saparya': 'സപര്യ', 'Nattu Vythian': 'നാട്ടുവൈദ്യൻ',
    'Sree Ayappan': 'ശ്രീ അയ്യപ്പൻ', 'Vaidya Sastram': 'വൈദ്യശാസ്ത്രം', 'Arogya Veddhi': 'ആരോഗ്യവേദി', 'Medical Observer': 'മെഡിക്കൽ ഒബ്സർവർ',
    'Aroghyam Health Magazine': 'ആരോഗ്യം മാസിക', 'Vaidya Bharatham': 'വൈദ്യഭാരതം', 'Thirukural': 'തിരുക്കുറൾ', 'Sarani': 'സരണി',
    'Griha Vythiyam': 'ഗൃഹവൈദ്യം', 'Notice': 'നോട്ടീസ്'
  };
  const MONTH_ML = ['', 'ജനുവരി', 'ഫെബ്രുവരി', 'മാർച്ച്', 'ഏപ്രിൽ', 'മേയ്', 'ജൂൺ', 'ജൂലൈ', 'ഓഗസ്റ്റ്', 'സെപ്റ്റംബർ', 'ഒക്ടോബർ', 'നവംബർ', 'ഡിസംബർ'];
  const MONTH_EN = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const MON3 = MONTH_EN.map(m => m.slice(0, 3));
  const ME_ML = { Chingam: 'ചിങ്ങം', Kanni: 'കന്നി', Thulam: 'തുലാം', Vrichikam: 'വൃശ്ചികം', Dhanu: 'ധനു', Makaram: 'മകരം', Kumbam: 'കുംഭം', Meenam: 'മീനം', Medam: 'മേടം', Edavam: 'ഇടവം', Midhunam: 'മിഥുനം', Karkidakam: 'കർക്കടകം' };

  function trMonths(s) {
    if (L !== 'ml' || !s) return s;
    let out = s;
    Object.keys(ME_ML).forEach(k => { out = out.replace(new RegExp(k, 'g'), ME_ML[k]); });
    MONTH_EN.forEach((m, i) => { if (i) out = out.replace(new RegExp('\\b' + m + '\\b', 'g'), MONTH_ML[i]); });
    MON3.forEach((m, i) => { if (i) out = out.replace(new RegExp('\\b' + m + '\\b', 'g'), MONTH_ML[i]); });
    return out;
  }
  window.I18N = {
    lang: L, t: T,
    pub: p => (L === 'ml' && PUB_ML[p]) || p,
    month: trMonths
  };
})();
