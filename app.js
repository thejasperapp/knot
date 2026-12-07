/* Knot page — small interactions only. No tracking, nothing sent anywhere. */

(function () {
  'use strict';

  /* ---------- nav shadow ---------- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('is-stuck', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- scroll reveal ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  function show(el) { el.classList.add('in'); }
  function inView(el) {
    var r = el.getBoundingClientRect();
    var h = window.innerHeight || document.documentElement.clientHeight;
    return r.top < h * 0.94 && r.bottom > 0;
  }
  items.forEach(function (el) { if (inView(el)) show(el); });
  var ticking = false;
  function check() {
    ticking = false;
    items = items.filter(function (el) {
      if (el.classList.contains('in')) return false;
      if (inView(el)) { show(el); return false; }
      return true;
    });
  }
  function onScrollReveal() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(check);
  }
  window.addEventListener('scroll', onScrollReveal, { passive: true });
  window.addEventListener('resize', onScrollReveal, { passive: true });
  check();
  window.setTimeout(function () { items.forEach(show); items = []; }, 2000);

  /* ---------- ask knot demo ---------- */
  var ANSWERS = [
    {
      text:
        'Here is the thread so far. You last met Jamie on 14 November — she asked for the Studio brief, and you said a first pass would follow. Nothing has gone out since. ' +
        'I would open with the brief, not the deck: she asked a direct question and the answer is one page. ' +
        'Two things are still open on your side — the publishing date, and whether Recruiters makes the first cut.',
      say: 'Show up with the answer, not the whole story.',
      sources: ['Meet · 14 Nov', 'Notes · Studio brief v2', 'Recruiters · Jamie L.']
    },
    {
      text:
        'Three directions, in the order I would rank them. ' +
        'One — Greenlight. It is the moment before the work starts, and it is what a brief is really asking for. ' +
        'Two — First Pass. Humble and familiar, and it says the work is meant to be seen early. ' +
        'Three — Runway. Pretty, but it fights with the fashion meaning you already own.',
      say: 'I would take Greenlight and test the other two in copy, not in the name.',
      sources: ['Notes · Studio brief v2', 'Creator Studio · content plan']
    },
    {
      text:
        'You decided that sharing is per app and never inherited. ' +
        'Being on a team roster does not open that team\u2019s documents — each person accepts a Notes invitation before they can read anything. ' +
        'Meet recordings follow the permissions of the meeting they came from. ' +
        'The line you wrote down was this one: discovering a document is not permission to read it.',
      say: 'Access stays with the app that owns the work.',
      sources: ['Notes · sharing rules', 'Teams · roster notes']
    },
    {
      text:
        'Try opening on the moment instead of the product: ' +
        '\u201cWe kept the first version small on purpose. Here is what one week on Whisper taught us.\u201d ' +
        'Then two sentences of what actually happened, and one line inviting people in. ' +
        'That structure works because it promises a story, not a feature list.',
      say: 'Say what you learned, then ask them in.',
      sources: ['Notes · launch draft', 'Whisper · last three posts']
    }
  ];

  var answerEl = document.getElementById('answer');
  var sourcesEl = document.getElementById('sources');
  var prompts = Array.prototype.slice.call(document.querySelectorAll('.prompt'));
  var current = -1;
  var timer = null;

  function render(i) {
    if (i === current || !answerEl) return;
    current = i;
    var a = ANSWERS[i];

    answerEl.classList.remove('fade-in');
    sourcesEl.classList.remove('fade-in');
    void answerEl.offsetWidth;

    answerEl.innerHTML = '';
    var p = document.createElement('p');
    answerEl.appendChild(p);

    sourcesEl.innerHTML = '';
    a.sources.forEach(function (s) {
      var tag = document.createElement('span');
      tag.className = 'src';
      tag.textContent = s;
      sourcesEl.appendChild(tag);
    });

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (timer) { clearInterval(timer); timer = null; }

    if (reduced) {
      p.textContent = a.text;
      var sayR = document.createElement('span');
      sayR.className = 'say';
      sayR.textContent = a.say;
      answerEl.appendChild(sayR);
    } else {
      var n = 0;
      var step = Math.max(2, Math.round(a.text.length / 90));
      timer = setInterval(function () {
        n += step;
        p.textContent = a.text.slice(0, n);
        if (n >= a.text.length) {
          clearInterval(timer); timer = null;
          p.textContent = a.text;
          var say = document.createElement('span');
          say.className = 'say';
          say.textContent = a.say;
          answerEl.appendChild(say);
        }
      }, 16);
    }

    answerEl.classList.add('fade-in');
    sourcesEl.classList.add('fade-in');

    prompts.forEach(function (b, bi) {
      var on = bi === i;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  prompts.forEach(function (b) {
    b.addEventListener('click', function () { render(Number(b.dataset.i)); });
  });

  if (answerEl) render(0);

  /* ---------- in every app ---------- */
  var APPS = {
    notes: {
      quote: '\u201cAsk for a tighter opening, or a second pair of eyes.\u201d',
      copy: 'Knot can read the document you are in — and only that one. Ask for a tighter opening, a plainer sentence, or a second pair of eyes before you share it.'
    },
    meet: {
      quote: '\u201cPull the decisions out, then draft the follow-up.\u201d',
      copy: 'Knot can take the transcript of a meeting you choose, pull out what was actually decided, and draft the follow-up. Nothing is sent until you say so.'
    },
    studio: {
      quote: '\u201cShape the plan, then keep the team on it.\u201d',
      copy: 'Knot works the content plan with you — the angles, the order, the gaps — and keeps the creator team\u2019s notes in one place instead of six.'
    },
    recruiters: {
      quote: '\u201cStart the next conversation further along.\u201d',
      copy: 'Knot sums up where a prospect conversation got to, so the next one opens on the real question instead of introductions again.'
    },
    teams: {
      quote: '\u201cBring the update. Leave the private detail.\u201d',
      copy: 'Knot can carry a reviewed prospect update into the team conversation — with the parts that were never meant for the room left behind.'
    },
    whisper: {
      quote: '\u201cFind the words, in your voice.\u201d',
      copy: 'Knot helps you find the words for a message — your phrasing, your tone — so a quick reply still sounds like you wrote it.'
    }
  };

  var appBtns = Array.prototype.slice.call(document.querySelectorAll('.app'));
  var quoteEl = document.getElementById('appQuote');
  var copyEl = document.getElementById('appCopy');

  appBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.dataset.app;
      var d = APPS[key];
      if (!d) return;
      appBtns.forEach(function (o) {
        var on = o === b;
        o.classList.toggle('is-on', on);
        o.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (quoteEl && copyEl) {
        quoteEl.classList.remove('fade-in');
        copyEl.classList.remove('fade-in');
        void quoteEl.offsetWidth;
        quoteEl.textContent = d.quote;
        copyEl.textContent = d.copy;
        quoteEl.classList.add('fade-in');
        copyEl.classList.add('fade-in');
      }
    });
  });
})();
