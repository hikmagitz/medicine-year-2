// UTMS accounts: sign-in (Google, or email and password) and saved progress, through Firebase.
// Firebase is downloaded only when accounts are turned on (src/firebase-config.js) and the site is served online.
import { FIREBASE } from './firebase-config.js';
import { T } from './lang.js';

const ERRORS = {
  'auth/invalid-credential': () => T('Wrong email or password.', 'Email ou mot de passe incorrect.'),
  'auth/wrong-password': () => T('Wrong email or password.', 'Email ou mot de passe incorrect.'),
  'auth/user-not-found': () => T('Wrong email or password.', 'Email ou mot de passe incorrect.'),
  'auth/email-already-in-use': () => T('An account already uses this email. Sign in instead.', 'Un compte utilise déjà cet email. Connectez-vous plutôt.'),
  'auth/weak-password': () => T('Choose a password of at least 6 characters.', 'Choisissez un mot de passe d’au moins 6 caractères.'),
  'auth/invalid-email': () => T('This email address is not valid.', 'Cette adresse email n’est pas valide.'),
  'auth/missing-email': () => T('Type your email address first.', 'Tapez d’abord votre adresse email.'),
  'auth/too-many-requests': () => T('Too many tries. Wait a few minutes and try again.', 'Trop d’essais. Attendez quelques minutes puis réessayez.'),
  'auth/network-request-failed': () => T('No connection. Check your internet and try again.', 'Pas de connexion. Vérifiez votre internet et réessayez.'),
  'auth/popup-blocked': () => T('Your browser blocked the Google window. Allow pop-ups for this site and try again.', 'Votre navigateur a bloqué la fenêtre Google. Autorisez les fenêtres pop-up pour ce site et réessayez.'),
  'auth/popup-closed-by-user': () => '',
  'auth/cancelled-popup-request': () => ''
};

export async function openAccount() {
  if (!FIREBASE.apiKey || !/^https?:$/.test(location.protocol)) return null;
  const [app, auth, store] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')]);
  const fb = app.initializeApp(FIREBASE);
  const a = auth.getAuth(fb), db = store.getFirestore(fb);
  auth.useDeviceLanguage(a); // Google and reset emails in the reader's language
  await auth.setPersistence(a, auth.browserLocalPersistence); // stay signed in
  const progress = uid => store.doc(db, 'progress', uid), profile = uid => store.doc(db, 'profiles', uid);
  const who = u => u && { uid: u.uid, email: u.email || '', name: u.displayName || (u.email || '').split('@')[0] };
  return {
    onUser: cb => auth.onAuthStateChanged(a, u => cb(who(u))),
    google: () => auth.signInWithPopup(a, new auth.GoogleAuthProvider()).then(() => {}),
    signIn: (email, password) => auth.signInWithEmailAndPassword(a, email, password).then(() => {}),
    signUp: (email, password) => auth.createUserWithEmailAndPassword(a, email, password).then(() => {}),
    resetPassword: email => auth.sendPasswordResetEmail(a, email),
    signOut: () => auth.signOut(a),
    watch: (uid, onData, onError) => store.onSnapshot(progress(uid), s => onData(s.exists() ? s.data() : null, s.metadata.fromCache), onError),
    save: (uid, data) => store.setDoc(progress(uid), data),
    getProfile: async uid => { const s = await store.getDoc(profile(uid)); return s.exists() ? s.data() : null; },
    saveProfile: (uid, p) => store.setDoc(profile(uid), { year: p.year, birth: p.birth }),
    errorText: e => (ERRORS[e?.code] || (() => T('Something went wrong. Try again.', 'Un problème est survenu. Réessayez.')))()
  };
}
