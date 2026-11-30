/* Keep the full address out of the HTML. This deters basic scrapers only. */
document.querySelectorAll('[data-email-contact]').forEach(function (card) {
  const trigger = card.querySelector('button');
  const result = card.querySelector('.email-link');
  trigger.addEventListener('click', function () {
    const address = ['mcgillmusicunion', 'gmail.com'].join('@');
    const link = document.createElement('a');
    link.href = 'mailto:' + address;
    link.textContent = address;
    result.replaceChildren(link);
    trigger.hidden = true;
    link.focus();
  }, {once: true});
});
