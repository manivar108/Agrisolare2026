import { Zap, Sun, Battery, Leaf, TrendingUp, CheckCircle, Calendar, Euro, Factory, Wheat, Award, ArrowRight, Phone, Mail } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sun className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">Agrisolare 2026</span>
          </div>
          <a
            href="mailto:maurizio.galli@lenergy.it?subject=richiesta%20preventivo%20per%20Agrisolare"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg"
          >
            Richiedi Preventivo
          </a>
        </div>
      </header>

      <main className="pt-20">
        <section className="relative bg-gradient-to-br from-green-50 via-white to-blue-50 py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-green-400 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <Zap className="w-4 h-4" />
                  <span>Bando PNRR 2026</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  Facility Parco Agrisolare 2026
                </h1>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Fino all'<span className="font-bold text-green-600">80% a fondo perduto</span> per il tuo impianto fotovoltaico agricolo. Energia pulita senza consumo di suolo, con massimali fino a 2,3 milioni di euro.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="#chi-puo-accedere" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 hover:shadow-xl flex items-center justify-center gap-2 group">
                    Scopri se puoi accedere
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="https://wa.me/393391860201"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-gray-300 hover:border-green-600 text-gray-700 hover:text-green-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200"
                  >
                    Contattaci
                  </a>
                </div>
              </div>

              <div className="relative">
                <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
                  <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-200">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <Euro className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Fino a 2,33 milioni €</h3>
                      <p className="text-gray-600 text-sm">Massimale per beneficiario</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-200">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <TrendingUp className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Fino all'80% a fondo perduto</h3>
                      <p className="text-gray-600 text-sm">Per produzione primaria e trasformazione</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-200">
                    <div className="bg-amber-100 p-3 rounded-lg">
                      <Calendar className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Finestra temporale limitata</h3>
                      <p className="text-gray-600 text-sm">Solo 1 mese per presentare domanda</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Cosa puoi finanziare</h2>
              <p className="text-xl text-gray-600">Non solo pannelli: un pacchetto completo di energia, sicurezza ed efficienza</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border border-green-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="bg-green-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Sun className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Impianto Fotovoltaico</h3>
                <p className="text-gray-600 mb-4">Da 6 kWp a 1.000 kWp su coperture esistenti</p>
                <div className="text-sm font-semibold text-green-600">Fino a 1.500 €/kWp</div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="bg-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Battery className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Sistemi di Accumulo</h3>
                <p className="text-gray-600 mb-4">Batterie per stabilizzare la bolletta energetica</p>
                <div className="text-sm font-semibold text-blue-600">Fino a 1.000 €/kWh</div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-2xl border border-red-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="bg-red-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Leaf className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Rimozione Amianto</h3>
                <p className="text-gray-600 mb-4">Bonifica e sostituzione coperture</p>
                <div className="text-sm font-semibold text-red-600">Fino a 700 €/kWp</div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-white p-8 rounded-2xl border border-amber-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="bg-amber-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Ricarica Elettrica</h3>
                <p className="text-gray-600 mb-4">Colonnine per flotte aziendali</p>
                <div className="text-sm font-semibold text-amber-600">Fino a 30.000 €</div>
              </div>
            </div>
          </div>
        </section>

        <section id="chi-puo-accedere" className="py-20 bg-gradient-to-br from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Chi può accedere al bando</h2>
              <p className="text-xl text-gray-600">Tre profili beneficiari con aliquote differenziate</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-green-600">
                <div className="flex items-center gap-3 mb-6">
                  <Wheat className="w-8 h-8 text-green-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Produzione Primaria</h3>
                </div>
                <div className="mb-6">
                  <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-lg font-bold text-lg mb-4">
                    Fino all'80%
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Coltivazione e raccolto</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Allevamento e mungitura</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Gestori di attività agricole</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Produzioni zootecniche</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-blue-600">
                <div className="flex items-center gap-3 mb-6">
                  <Factory className="w-8 h-8 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Trasformazione</h3>
                </div>
                <div className="mb-6">
                  <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-bold text-lg mb-4">
                    Fino all'80%
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Cantine vinicole</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Caseifici</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Cooperative di lavorazione</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Trasformazione prodotti agricoli</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-amber-600">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="w-8 h-8 text-amber-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Agroindustriale</h3>
                </div>
                <div className="mb-6">
                  <div className="inline-block bg-amber-100 text-amber-800 px-4 py-2 rounded-lg font-bold text-lg mb-4">
                    Fino al 50%
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Trasformazione in non agricoli</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Base fino al 30%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Maggiorazioni per PMI</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Zone assistite</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">L'iter completo</h2>
              <p className="text-xl text-gray-600">Dalla domanda all'erogazione: 8 fasi strategiche verso il tuo incentivo</p>
            </div>

            <div className="mb-16">
              <div className="hidden lg:grid grid-cols-8 gap-2 mb-12">
                {[
                  { title: 'Analisi', weeks: '1-2 sett.', icon: TrendingUp },
                  { title: 'Verifiche', weeks: '1-2 sett.', icon: CheckCircle },
                  { title: 'Progettazione', weeks: '2-3 sett.', icon: Leaf },
                  { title: 'Documentazione', weeks: '1-2 sett.', icon: Calendar },
                  { title: 'Invio domanda', weeks: '1 sett.', icon: ArrowRight },
                  { title: 'Graduatoria', weeks: '4-6 sett.', icon: Award },
                  { title: 'Cantiere', weeks: '8-16 sett.', icon: Factory },
                  { title: 'Erogazione', weeks: '2-4 sett.', icon: Euro },
                ].map((step, index) => {
                  const iconColors = ['bg-green-600', 'bg-blue-600', 'bg-green-600', 'bg-blue-600', 'bg-green-600', 'bg-blue-600', 'bg-green-600', 'bg-blue-600'];
                  const Icon = step.icon;
                  return (
                    <div key={index} className="flex flex-col items-center group">
                      <div className={`${iconColors[index]} w-14 h-14 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 mb-3 relative z-10`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="text-center">
                        <h3 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-green-600 transition-colors">{step.title}</h3>
                        <p className="text-xs text-gray-500 bg-white px-2 py-1 rounded-lg border border-gray-200 group-hover:border-green-300 transition-colors">{step.weeks}</p>
                      </div>
                      {index < 7 && (
                        <div className="absolute top-6 left-[calc(50%+1.75rem)] w-[calc(100%-3.5rem)] h-1 bg-gradient-to-r from-green-300 to-blue-300 group-hover:from-green-500 group-hover:to-blue-500 transition-all duration-300"></div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="bg-white rounded-2xl border-2 border-gray-100 p-8 shadow-lg overflow-hidden">
                <div className="hidden lg:block relative h-24 mb-12">
                  <svg className="w-full h-full" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="timelineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{ stopColor: '#22c55e', stopOpacity: 1 }} />
                        <stop offset="50%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#22c55e', stopOpacity: 1 }} />
                      </linearGradient>
                    </defs>
                    <path d="M 0,50 Q 250,20 500,50 T 1000,50" stroke="url(#timelineGradient)" strokeWidth="3" fill="none" strokeDasharray="10,5" />
                  </svg>
                  <div className="absolute top-0 left-0 w-full h-full flex items-center justify-between px-12">
                    {['Inizio', 'Medio', 'Fine'].map((label, i) => (
                      <div key={i} className={`text-center ${i === 0 ? 'text-left' : i === 2 ? 'text-right' : ''}`}>
                        <p className="text-sm font-bold text-gray-600">{label}</p>
                        <p className="text-xs text-gray-400">{i === 0 ? '0 gg' : i === 1 ? '45 gg' : '120+ gg'}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    { num: 1, title: 'Analisi', desc: 'Pre-dimensionamento su misura delle esigenze energetiche', weeks: '1-2 settimane', status: 'Completamento veloce' },
                    { num: 2, title: 'Verifiche e sopralluoghi', desc: 'Verifica coperture, strutturale, sicurezza, presenza amianto', weeks: '1-2 settimane', status: 'Sopralluogo in sito' },
                    { num: 3, title: 'Progettazione', desc: 'Progetto tecnico + computo economico coerente con massimali', weeks: '2-3 settimane', status: 'Fase cruciale' },
                    { num: 4, title: 'Documentazione', desc: 'Relazione asseverata, cronoprogramma, dossier completo', weeks: '1-2 settimane', status: 'Amministrativa' },
                    { num: 5, title: 'Invio domanda', desc: 'Presentazione su portale GSE durante finestra temporale', weeks: '1 settimana', status: 'Scadenza fissa' },
                    { num: 6, title: 'Graduatoria', desc: 'Istruttoria, ammissibilità formale, eventuali integrazioni richieste', weeks: '4-6 settimane', status: 'Attesa GSE' },
                    { num: 7, title: 'Cantiere', desc: 'Esecuzione lavori, fornitura, posa, collaudi tecnici', weeks: '8-16 settimane', status: 'Fase operativa' },
                    { num: 8, title: 'Erogazione', desc: 'Erogazione contributo con pagamenti tracciati', weeks: '2-4 settimane', status: 'Finale' },
                  ].map((step, index) => {
                    const bgColors = ['bg-green-50', 'bg-blue-50', 'bg-green-50', 'bg-blue-50', 'bg-green-50', 'bg-blue-50', 'bg-green-50', 'bg-blue-50'];
                    const borderColors = ['border-green-200', 'border-blue-200', 'border-green-200', 'border-blue-200', 'border-green-200', 'border-blue-200', 'border-green-200', 'border-blue-200'];
                    const numberColors = ['bg-green-600', 'bg-blue-600', 'bg-green-600', 'bg-blue-600', 'bg-green-600', 'bg-blue-600', 'bg-green-600', 'bg-blue-600'];
                    const textColors = ['text-green-600', 'text-blue-600', 'text-green-600', 'text-blue-600', 'text-green-600', 'text-blue-600', 'text-green-600', 'text-blue-600'];
                    const barColors = ['bg-green-200', 'bg-blue-200', 'bg-green-200', 'bg-blue-200', 'bg-green-200', 'bg-blue-200', 'bg-green-200', 'bg-blue-200'];
                    const barFillColors = ['bg-green-600', 'bg-blue-600', 'bg-green-600', 'bg-blue-600', 'bg-green-600', 'bg-blue-600', 'bg-green-600', 'bg-blue-600'];
                    return (
                      <div key={index} className={`border-l-4 ${borderColors[index]} ${bgColors[index]} p-6 rounded-lg hover:shadow-lg transition-all duration-300 group`}>
                        <div className="flex items-start gap-4">
                          <div className={`${numberColors[index]} w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold shadow-md group-hover:scale-110 transition-transform`}>
                            {step.num}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className={`text-lg font-bold text-gray-900`}>{step.title}</h3>
                              <span className={`${textColors[index]} text-sm font-semibold`}>{step.weeks}</span>
                            </div>
                            <p className="text-gray-600 mb-3">{step.desc}</p>
                            <div className="flex items-center gap-2">
                              <div className={`h-2 flex-1 ${barColors[index]} rounded-full overflow-hidden`}>
                                <div className={`h-full ${barFillColors[index]} rounded-full`} style={{ width: `${(step.num / 8) * 100}%` }}></div>
                              </div>
                              <span className="text-xs font-semibold text-gray-500 bg-white px-2 py-1 rounded border border-gray-200">{step.status}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl p-8">
              <div className="flex items-start gap-4">
                <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Timeline totale stimata</h3>
                  <p className="text-gray-600 mb-3">Dalla domanda alla ricezione del contributo: <span className="font-bold text-green-600">120-180 giorni</span> circa (4-6 mesi)</p>
                  <p className="text-sm text-gray-500">Nota: i tempi possono variare in base alla complessità del progetto e alla velocità di risposta dell'amministrazione. La finestra di presentazione domanda è limitata a 1 solo mese.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Pronto a trasformare la tua azienda agricola?</h2>
            <p className="text-xl mb-8 text-green-100">
              Il 2026 è l'anno in cui la teoria diventa operatività. Non perdere questa opportunità con massimali fino a 2,3 milioni di euro.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/393391860201"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-green-600 hover:bg-gray-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Richiedi Consulenza Gratuita
              </a>
              <a
                href="mailto:maurizio.galli@lenergy.it?subject=richiesta%20preventivo%20per%20Agrisolare"
                className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Invia una Richiesta
              </a>
            </div>
          </div>
        </section>

        <section className="py-12 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sun className="w-8 h-8 text-green-500" />
                  <span className="text-2xl font-bold">Agrisolare 2026</span>
                </div>
                <p className="text-gray-400">Energia pulita senza consumo di suolo</p>
              </div>
              <div className="text-center">
                <p className="text-gray-400">© 2026 Bando Facility Parco Agrisolare</p>
              </div>
              <div className="md:text-right">
                <p className="text-gray-400 mb-2">Finanziato da PNRR - Missione 2</p>
                <p className="text-sm text-gray-500">Maurizio Galli - Consulente Energetico Business</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
