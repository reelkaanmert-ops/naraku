const Hesap = (() => {
  const { url, publishableKey } = window.NarakuAuth || {};
  const enabled = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) &&
    /^sb_publishable_[\w-]+$/.test(publishableKey);
  const byId = id => document.getElementById(id);
  const panel = byId('hesap'), form = byId('oturum'), status = byId('bildirim');
  const email = byId('eposta'), password = byId('sifre'), confirm = byId('tekrar');
  let gm = false, userId = '', token = '', busy = false;

  async function request(path, body, bearer) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), bearer ? 3000 : 12000);
    try {
      const headers = { apikey: publishableKey, 'Content-Type': 'application/json' };
      if (bearer) headers.Authorization = 'Bearer ' + bearer;
      const res = await fetch(url + '/auth/v1/' + path, {
        method: 'POST', redirect: 'error', credentials: 'omit', headers,
        body: JSON.stringify(body), signal: controller.signal
      });
      if (res.ok) return res.status === 204 ? {} : await res.json();
      const data = await res.json().catch(() => ({}));
      const errors = {
        email_not_confirmed: 'Önce e-postandaki bağlantıyla hesabını doğrula.',
        user_already_exists: 'Bu adresle kayıt yapılamadı. Hesabın varsa giriş yap.',
        email_exists: 'Bu adresle kayıt yapılamadı. Hesabın varsa giriş yap.',
        weak_password: 'Daha güçlü bir şifre seç.',
        email_address_invalid: 'E-posta adresini kontrol et.',
        invalid_credentials: 'E-posta veya şifre hatalı.'
      };
      throw { hint: res.status === 429 ? 'Çok fazla deneme yaptın. Biraz bekle.' : errors[data.code] };
    } finally { clearTimeout(timer); }
  }

  function enter() {
    return new Promise(resolve => {
      let signup = false;
      const submit = byId('devam'), toggle = byId('degistir');
      const hash = new URLSearchParams(location.hash.slice(1));
      if (hash.has('access_token') || hash.has('error')) {
        history.replaceState(null, '', location.pathname + location.search);
        status.textContent = hash.has('error') ? 'Doğrulama bağlantısı geçersiz veya süresi doldu.' :
          'Devam etmek için giriş yap.';
      }
      panel.hidden = false;
      if (!enabled) {
        form.hidden = true;
        status.textContent = 'Hesap girişi henüz etkin değil.';
      }
      function finish() {
        form.reset();
        panel.remove();
        resolve();
      }
      byId('misafir').onclick = () => { if (!busy) finish(); };
      // Yerel test profili. Kod yalnızca arayüz içindir, sunucu yetkisi vermez.
      const gmForm = byId('gm-form'), gmButton = byId('gm-sec'), pin = byId('gm-kod');
      gmButton.onclick = () => {
        if (busy) return;
        const opening = gmForm.hidden;
        form.hidden = opening || !enabled;
        gmForm.hidden = !opening;
        gmButton.textContent = opening ? 'Geri dön' : 'GM girişi';
        gmButton.setAttribute('aria-expanded', String(opening));
        password.value = confirm.value = pin.value = '';
        status.textContent = '';
        if (opening) pin.focus();
        else if (enabled) email.focus();
      };
      gmForm.onsubmit = event => {
        event.preventDefault();
        if (busy || gmForm.hidden) return;
        const valid = pin.value === '0000';
        pin.value = '';
        if (!valid) {
          status.textContent = 'GM kodu hatalı.';
          pin.focus();
          return;
        }
        gm = true;
        finish();
      };
      toggle.onclick = () => {
        signup = !signup;
        status.textContent = '';
        password.value = confirm.value = '';
        password.autocomplete = signup ? 'new-password' : 'current-password';
        password.minLength = signup ? 8 : 1;
        confirm.disabled = !signup;
        confirm.parentElement.hidden = !signup;
        submit.textContent = signup ? 'Hesap oluştur' : 'Giriş yap';
        toggle.textContent = signup ? 'Zaten hesabım var' : 'Yeni hesap oluştur';
      };
      form.onsubmit = async event => {
        event.preventDefault();
        if (busy || !enabled) return;
        if (signup && password.value !== confirm.value) {
          status.textContent = 'Şifreler eşleşmiyor.';
          return;
        }
        busy = true;
        const controls = panel.querySelectorAll('button');
        controls.forEach(b => b.disabled = true);
        status.textContent = 'Bağlanıyor…';
        try {
          const route = signup ? 'signup?redirect_to=' + encodeURIComponent(location.origin + location.pathname) :
            'token?grant_type=password';
          const data = await request(route, { email: email.value.trim(), password: password.value });
          if (signup && !data.access_token) {
            toggle.onclick();
            status.textContent = 'Doğrulama bağlantısı için e-postanı kontrol et. Zaten hesabın varsa giriş yap.';
            return;
          }
          if (!data.access_token || !data.user?.id) throw new Error();
          userId = data.user.id;
          token = data.access_token;
          finish();
        } catch (err) {
          status.textContent = err.hint || 'İşlem tamamlanamadı. Bağlantını kontrol edip tekrar dene.';
        } finally {
          busy = false;
          controls.forEach(b => b.disabled = false);
        }
      };
    });
  }

  async function leave() {
    if (busy) return;
    busy = true;
    if (token) {
      try { await request('logout?scope=local', {}, token); } catch { /* Yerel oturum yine kapanır. */ }
      token = '';
    }
    location.reload();
  }
  return { enter, leave, get gm() { return gm; }, get signedIn() { return !!userId; },
    key: name => gm ? name + ':gm-local' : userId ? name + ':' + userId : name };
})();
