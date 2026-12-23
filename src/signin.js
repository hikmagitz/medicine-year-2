// The "Sign in" button and box of UTMS, and the two questions asked once to every new account.
// Returns null when accounts are turned off (see account.js); the site then works as before.
import { openAccount } from './account.js';
import { SYNC } from './sync.js';
import { YEARS, profileError } from './profile.js';
import { T } from './lang.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const day = (d, years) => new Date(Date.UTC(d.getUTCFullYear() - years, d.getUTCMonth(), d.getUTCDate())).toISOString().slice(0, 10);

// get, put, status: as in SYNC.connect. onUser(user | null) is told who is signed in.
export async function startAccounts({ get, put, status, onUser }) {
  let account;
  try { account = await openAccount(); } catch (e) { console.error(e); return null; }
  if (!account) return null;
  const sync = await SYNC.connect({ get, put, status, account });
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sync.flush(); });
  addEventListener('pagehide', () => sync.flush());

  const btn = document.getElementById('account'), dlg = document.getElementById('signin');
  let user = null, mode = '';
  btn.hidden = false;

  function show(m) {
    mode = m;
    dlg.innerHTML = m === 'profile' ? `<form class="own" id="profile">
        <h2>${T('Welcome to UTMS', 'Bienvenue sur UTMS')}</h2>
        <p class="note">${T('Two questions before you start.', 'Deux questions avant de commencer.')}</p>
        <label>${T('Year of study', 'Année d’études')}<select name="year" required><option value="">${T('Choose', 'Choisir')}</option>${YEARS.map(y => `<option value="${y}">${T(`Year ${y}`, `Année ${y}`)}</option>`).join('')}</select></label>
        <label>${T('Date of birth', 'Date de naissance')}<input name="birth" type="date" required max="${day(new Date(), 0)}"></label>
        <p role="alert"></p>
        <button class="wide">${T('Save', 'Enregistrer')}</button></form>`
      : `<form class="own" id="email">
        <button type="button" class="plain close" data-close aria-label="${T('Close', 'Fermer')}">×</button>
        <h2>${T('Sign in to UTMS', 'Se connecter à UTMS')}</h2>
        <p class="note">${T('Your progress on this device will be added to your account and follow you to your other devices.', 'Votre progression sur cet appareil sera ajoutée à votre compte et vous suivra sur vos autres appareils.')}</p>
        <button type="button" class="wide" data-google>${T('Continue with Google', 'Continuer avec Google')}</button>
        <p class="or">${T('or', 'ou')}</p>
        <label>Email<input name="email" type="email" autocomplete="email" required></label>
        <label>${T('Password', 'Mot de passe')}<input name="password" type="password" autocomplete="current-password" minlength="6" required></label>
        <p role="alert"></p>
        <div class="two"><button value="in">${T('Sign in', 'Se connecter')}</button><button value="up">${T('Create account', 'Créer un compte')}</button></div>
        <button type="button" class="quiet" data-forgot>${T('Forgot password?', 'Mot de passe oublié ?')}</button></form>`;
    const form = dlg.querySelector('form'), say = t => { form.querySelector('[role=alert]').textContent = t; };
    // Runs one request with the buttons turned off; a failed request shows why.
    const run = async f => {
      const bs = form.querySelectorAll('button');
      bs.forEach(b => { b.disabled = true; }); say('');
      try { await f(); } catch (e) { say(account.errorText(e)); }
      bs.forEach(b => { b.disabled = false; });
    };
    if (m === 'profile') {
      form.onsubmit = e => {
        e.preventDefault();
        const p = { year: Number(form.year.value), birth: form.birth.value }, bad = profileError(p);
        if (bad) return say(bad === 'year' ? T('Choose your year of study.', 'Choisissez votre année d’études.') : T('Enter your full date of birth: day, month and year.', 'Entrez votre date de naissance complète : jour, mois et année.'));
        run(async () => { await account.saveProfile(user.uid, p); dlg.close(); });
      };
    } else {
      form.querySelector('[data-close]').onclick = () => dlg.close();
      form.querySelector('[data-google]').onclick = () => run(account.google);
      form.querySelector('[data-forgot]').onclick = () => run(async () => {
        await account.resetPassword(form.email.value.trim());
        say(T('Check your email for a link to choose a new password.', 'Regardez vos emails : un lien vous permet de choisir un nouveau mot de passe.'));
      });
      form.onsubmit = e => {
        e.preventDefault();
        const up = e.submitter?.value === 'up', email = form.email.value.trim(), pw = form.password.value;
        run(() => up ? account.signUp(email, pw) : account.signIn(email, pw));
      };
    }
    if (!dlg.open) dlg.showModal();
  }
  // The two questions must be answered: Escape does not close them (they come back on the next visit otherwise).
  dlg.addEventListener('cancel', e => { if (mode === 'profile') e.preventDefault(); });

  account.onUser(async u => {
    user = u;
    btn.querySelector('.lbl').textContent = u ? u.name : T('Sign in', 'Se connecter');
    btn.setAttribute('aria-label', u ? `${u.name} (${u.email})` : T('Sign in', 'Se connecter'));
    btn.title = u ? u.email : '';
    btn.classList.toggle('in', !!u);
    onUser(u);
    if (!u) return;
    let p;
    try { p = await account.getProfile(u.uid); } catch { p = undefined; } // offline: ask next time
    if (user !== u) return;
    if (p === null) show('profile');
    else if (dlg.open) dlg.close();
  });
  btn.onclick = () => {
    if (!user) return show('signin');
    const go = () => document.getElementById('sync')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (/^#?(home)?$/.test(location.hash)) go(); else { location.hash = '#home'; setTimeout(go, 100); }
  };

  return {
    changed: () => sync.changed(),
    open: () => show('signin'),
    // Saves the last changes first (waiting 3 s at most, in case the device is offline); progress stays on this device after signing out.
    signOut: async () => { await Promise.race([sync.flush(), new Promise(r => setTimeout(r, 3000))]); await account.signOut(); }
  };
}
