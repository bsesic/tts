const examples={
  book:{footnote:'Muster, Maria: „Titel der Monografie. Untertitel“, 2. Aufl., Tübingen 2026, S. 42–44.',bib:'Muster, Maria: „Titel der Monografie. Untertitel“, 2. Aufl., Tübingen 2026.'},
  article:{footnote:'Beispiel, Jonathan: „Titel des Beitrags“, in: Zeitschrift für Theologie 83 (2026), S. 101–124, hier S. 113.',bib:'Beispiel, Jonathan: „Titel des Beitrags“, Zeitschrift für Theologie 83 (2026), S. 101–124.'},
  web:{footnote:'Autorin, Ada: „Titel der Seite“, Version vom 14.12.2026, https://example.org/beitrag (abgerufen am 21.12.2026).',bib:'Autorin, Ada: „Titel der Seite“, Version vom 14.12.2026, https://example.org/beitrag (abgerufen am 21.12.2026).'},
  media:{footnote:'Gast, Gideon / Host, Hannah: „Titel der Folge“, Podcastname, Folge 27, 03.11.2026, 18:42–20:05, https://example.org/folge-27 (abgerufen am 21.12.2026).',bib:'Gast, Gideon / Host, Hannah: „Titel der Folge“, Podcastname, Folge 27, 03.11.2026, https://example.org/folge-27.'}
};
const abbreviations=[
  {abbr:'RGG',title:'Religion in Geschichte und Gegenwart',kind:'Lexikon'},
  {abbr:'ZThK',title:'Zeitschrift für Theologie und Kirche',kind:'Zeitschrift'},
  {abbr:'JBL',title:'Journal of Biblical Literature',kind:'Zeitschrift'},
  {abbr:'BHS',title:'Biblia Hebraica Stuttgartensia',kind:'Kritische Ausgabe'},
  {abbr:'NA28',title:'Novum Testamentum Graece, 28. Auflage',kind:'Kritische Ausgabe'},
  {abbr:'b.',title:'Babylonischer Talmud',kind:'Rabbinische Literatur'}
];
function showExample(type){const e=examples[type];document.querySelector('#footnote-example').textContent=e.footnote;document.querySelector('#bibliography-example').textContent=e.bib}
document.querySelectorAll('[role="tab"]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[role="tab"]').forEach(b=>b.setAttribute('aria-selected','false'));button.setAttribute('aria-selected','true');showExample(button.dataset.type)}));
document.querySelector('.copy').addEventListener('click',async e=>{const target=document.querySelector(`#${e.currentTarget.dataset.copyTarget}`);await navigator.clipboard.writeText(target.textContent);const old=e.currentTarget.textContent;e.currentTarget.textContent='Kopiert';setTimeout(()=>e.currentTarget.textContent=old,1400)});
function renderResults(query=''){const q=query.trim().toLocaleLowerCase('de');const rows=abbreviations.filter(x=>!q||Object.values(x).some(v=>v.toLocaleLowerCase('de').includes(q)));document.querySelector('#abbr-results').innerHTML=rows.length?rows.map(x=>`<article class="result"><small>${x.kind}</small><strong>${x.abbr}</strong><p>${x.title}</p></article>`).join(''):'<p>Kein Testeintrag gefunden. Dieser Fall sollte gemeldet werden.</p>'}
document.querySelector('#abbr-search').addEventListener('input',e=>renderResults(e.target.value));
showExample('book');renderResults();

