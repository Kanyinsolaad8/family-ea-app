/* Family EA app settings. API_URL is the back end; every request needs a private key, so the address alone opens nothing. */
window.FEA_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbyp3wsk4uFIDMmaV1SAuK8C48FMm3CG2JI8cUo0aZTwHKpRAlpeh0gCirFTDFquMFSQ/exec',
  // When the EA picks up app taps and chat (its scheduled runs), with friendly labels.
  EA_RUNS: [['08:47', '9am'], ['12:47', '1pm'], ['17:47', '6pm']],
  // Default game per person, in alphabetical order of their back-end ID. Each person can change it in settings.
  GAMES: ['mix', 'french']
};
