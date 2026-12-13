const categoryButtons = document.querySelectorAll('[data-category]');
for (const button of categoryButtons) {
  button.addEventListener('click', () => {
    const category = button.dataset.category;
    for (const option of categoryButtons) option.setAttribute('aria-pressed', String(option === button));
    for (const look of document.querySelectorAll('.look-shop')) {
      let visible = 0;
      for (const card of look.querySelectorAll('[data-product-category]')) {
        card.hidden = category !== 'All' && !card.dataset.productCategory.split('|').includes(category);
        if (!card.hidden) visible += 1;
      }
      look.hidden = visible === 0;
    }
  });
}

const voteButtons = document.querySelectorAll('[data-vote]');
const voteResult = document.querySelector('#vote-result');
const battleKey = 'wapwit.fit-battle.dinner-in-karakoy';
let vote;
try { vote = localStorage.getItem(battleKey); } catch { vote = null; }
function showVote() {
  if (!voteResult) return;
  voteResult.textContent = '';
  for (const button of voteButtons) {
    const picked = button.dataset.vote === vote;
    button.setAttribute('aria-pressed', String(picked));
    button.querySelector('.battle-card-action').textContent = picked ? 'Your pick' : 'Vote for this look';
    if (picked) {
      const title = button.querySelector('.battle-card-title').textContent;
      voteResult.textContent = `You picked ${title}.`;
    }
  }
}
for (const button of voteButtons) {
  button.addEventListener('click', () => {
    vote = button.dataset.vote;
    showVote();
    try { localStorage.setItem(battleKey,vote); }
    catch { voteResult.textContent += ' This browser did not save your vote.'; }
  });
}
showVote();

function draftEmail(subject,body,status) {
  if (status) status.textContent = 'Your email app will open with a draft. Send it there when you’re ready.';
  window.location.href = 'mailto:info@wapwit.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
}
const fit = document.querySelector('#fit-form');
fit?.addEventListener('submit',event => {
  event.preventDefault();
  const data = new FormData(fit);
  const input = fit.elements.url;
  let outfit;
  try { outfit = new URL(input.value); } catch {}
  if (!outfit || !['https:', 'http:'].includes(outfit.protocol)) {
    input.setCustomValidity('Enter a web link that begins with https:// or http://.');
    input.reportValidity();
    return;
  }
  draftEmail('WAPWIT Fit Battle submission',data.get('name')+'\n'+outfit.href+'\n\n'+data.get('note'),document.querySelector('#fit-form-status'));
});
fit?.elements.url.addEventListener('input',event=>event.target.setCustomValidity(''));

const contact = document.querySelector('#contact-form');
if (contact) {
  const search = new URLSearchParams(location.search);
  const eventInvite = search.get('service') === 'Event Coverage' ? 'Event invite' : '';
  contact.elements.topic.value = (search.get('topic') ?? eventInvite).slice(0,80);
  contact.addEventListener('submit',event=>{
    event.preventDefault();
    const data = new FormData(contact);
    const topic = data.get('topic').trim();
    const subject = topic ? 'WAPWIT — ' + topic : 'WAPWIT enquiry';
    const body = data.get('name') + '\n' + data.get('email') + '\n\n' + data.get('message');
    draftEmail(subject,body,document.querySelector('#contact-form-status'));
  });
}

const affiliateStatus = document.querySelector('#link-status');
let hasAffiliate = false;
for (const link of document.querySelectorAll('[data-affiliate-id]')) {
  const configured = typeof approvedAffiliateLinks === 'undefined' ? null : approvedAffiliateLinks[link.dataset.affiliateId];
  if (!configured) continue;
  try {
    const target = new URL(configured);
    if (target.protocol !== 'https:') continue;
    link.href = target.href;
    link.relList.add('sponsored');
    hasAffiliate = true;
  } catch {}
}
if (hasAffiliate && affiliateStatus) affiliateStatus.textContent = 'Some links are affiliate links.';
