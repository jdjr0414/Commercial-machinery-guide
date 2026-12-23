(function () {
  function init() {
    var header = document.querySelector('.site-header');
    var btn = document.querySelector('.menu-btn');
    var nav = document.querySelector('#site-nav');
    if (!header || !btn || !nav) return;

    var backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    backdrop.hidden = true;
    document.body.appendChild(backdrop);

    function setOpen(open) {
      header.classList.toggle('nav-open', open);
      document.body.classList.toggle('mobile-nav-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      backdrop.hidden = !open;
    }

    function close() {
      setOpen(false);
    }

    btn.addEventListener('click', function () {
      setOpen(!header.classList.contains('nav-open'));
    });

    backdrop.addEventListener('click', close);

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });

    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 769px)').matches) close();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* Lead-form consent: the ONE place this site's consent wording lives.
   Wording mirrors axiantpartners.com match.html (Terms/Privacy + calls consent, required;
   separate optional SMS box), adapted to this site's name. Inserted above the submit button of
   every lead form (#axiantMidForm, #exitForm, or any form with a phone field). The terms box is
   required, so native validation blocks submit until it is checked. */
(function () {
  var LEAD_CONSENT_TERMS = "I agree to the Equipment Finance Hub <a href=\"/privacy-policy.html\" target=\"_blank\">Privacy Policy</a> and <a href=\"/terms-and-conditions.html\" target=\"_blank\">Terms and Conditions</a>, and I consent to receive calls from Axiant Partners at the phone number I provided, including through automated technology, about my inquiry and financing options. Consent is not a condition of any purchase.";
  var LEAD_CONSENT_SMS = "(Optional) I agree to receive SMS text messages from Axiant Partners at the phone number provided about my financing request, application status and next steps. Consent is not a condition of any purchase. Msg &amp; data rates may apply. Msg frequency varies. Reply STOP to opt out, HELP for help. See our <a href=\"/privacy-policy.html\" target=\"_blank\">Privacy Policy</a> and <a href=\"/terms-and-conditions.html\" target=\"_blank\">Terms</a>.";
  var LEAD_CONSENT_PARTNER = "(Optional) I agree that Axiant Partners' lending partners and marketing partners, including lead buyers, may call and text me at the phone number I provided about financing and other products and services, including with autodialed calls, automated text messages, and prerecorded or artificial voice messages. Consent is not a condition of any purchase. Msg &amp; data rates may apply. Msg frequency varies. Reply STOP to a partner's text to opt out. See our <a href=\"/privacy-policy.html\" target=\"_blank\">Privacy Policy</a> and <a href=\"/terms-and-conditions.html\" target=\"_blank\">Terms</a>.";
  function addConsent(form) {
    if (form.querySelector('.lead-consent')) return;
    var btn = form.querySelector('button[type="submit"], input[type="submit"]');
    if (!btn) return;
    var box = document.createElement('div');
    box.className = 'lead-consent';
    box.innerHTML =
      '<label class="lead-consent__item"><input type="checkbox" name="agreeToTerms" value="yes" required><span>' + LEAD_CONSENT_TERMS + '</span></label>' +
      '<label class="lead-consent__item"><input type="checkbox" name="smsConsent" value="yes"><span>' + LEAD_CONSENT_SMS + '</span></label>' +
      '<label class="lead-consent__item"><input type="checkbox" name="partnerConsent" value="yes"><span>' + LEAD_CONSENT_PARTNER + '</span></label>';
    btn.parentNode.insertBefore(box, btn);
  }
  function run() {
    var forms = document.querySelectorAll('#axiantMidForm, #exitForm, form');
    for (var i = 0; i < forms.length; i++) {
      var f = forms[i];
      if (f.id === 'axiantMidForm' || f.id === 'exitForm' || f.querySelector('input[type="tel"], input[name="phone"]')) addConsent(f);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
