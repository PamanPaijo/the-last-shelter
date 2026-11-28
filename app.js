'use strict';

(function () {
  const Engine = window.LastShelterEngine;
  const Narrative = window.LastShelterNarrative;

  const STORAGE_KEY = 'last_shelter_unlocked_endings_v2_2';

  let gameState = null;
  let lastOutcomeRecap = null;
  let dialogueSegment = 0;
  let dialogueIndex = 0;
  let unlockedEndings = loadUnlockedEndings();

  const els = {
    btnRestart: document.getElementById('btn-restart'),
    btnCloseCodex: document.getElementById('btn-close-codex'),
    codexBackdrop: document.getElementById('codex-backdrop'),
    codexModal: document.getElementById('codex-modal'),
    codexGrid: document.getElementById('codex-grid'),
    codexCount: document.getElementById('codex-count'),
    segmentSteps: document.getElementById('segment-steps'),
    sceneHeader: document.getElementById('scene-header'),
    storyFeed: document.getElementById('story-feed'),
    choicesContainer: document.getElementById('choices-container'),
    endingContainer: document.getElementById('ending-container')
  };

  function loadUnlockedEndings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveUnlockedEnding(endingId) {
    if (!unlockedEndings.includes(endingId)) {
      unlockedEndings.push(endingId);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(unlockedEndings));
      } catch {
        // Ignore storage quota errors
      }
    }
    updateCodexCount();
  }

  function updateCodexCount() {
    if (els.codexCount) els.codexCount.textContent = `${unlockedEndings.length}/16`;
  }

  function startNewGame() {
    const seed = Date.now() % 999999999 || 20261128;
    gameState = Engine.createInitialState({ seed });
    lastOutcomeRecap = null;
    render();
  }

  function handleChoice(choiceKey) {
    if (!gameState || gameState.currentSegment > 10) return;
    const segNum = gameState.currentSegment;
    const segData = Narrative.SEGMENTS[segNum];
    const choiceData = segData.choices[choiceKey];

    Engine.processChoice(gameState, segNum, choiceKey);
    dialogueSegment = 0;
    dialogueIndex = 0;

    // Dihitung setelah engine, agar teks mengikuti hasil keputusan (mis. S5-D).
    const outcomeText = typeof choiceData.getOutcome === 'function'
      ? choiceData.getOutcome(gameState)
      : choiceData.outcome;

    lastOutcomeRecap = {
      segment: segNum,
      choice: choiceKey,
      label: choiceData.label,
      text: outcomeText
    };

    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderProgressStrip() {
    els.segmentSteps.innerHTML = Narrative.SEGMENT_META.map(meta => {
      const chosen = gameState.choices[meta.id];
      const isActive = gameState.currentSegment === meta.id;
      const cls = chosen ? 'seg-step done' : (isActive ? 'seg-step active' : 'seg-step');
      return `
        <div class="${cls}" title="Segment ${meta.id}: ${meta.title}">
          <div>${meta.code}</div>
          <span class="seg-choice">${chosen ? `[${chosen}]` : (isActive ? 'AKTIF' : '—')}</span>
        </div>
      `;
    }).join('');
  }

  function renderNarrative() {
    const finished = gameState.currentSegment > 10;

    if (finished) {
      els.sceneHeader.innerHTML = `
        <h2>AKHIR PERJALANAN — RESOLUSI KONSEKUENSI</h2>
        <p>Seluruh 10 segmen telah selesai. Sistem menghitung keadaan akhir berdasarkan fakta yang terjadi.</p>
      `;
      els.storyFeed.innerHTML = lastOutcomeRecap ? `
        <div class="story-recap">
          <strong>Keputusan Terakhir (S${lastOutcomeRecap.segment}-${lastOutcomeRecap.choice}):</strong> ${lastOutcomeRecap.text}
        </div>
      ` : '';
      els.choicesContainer.classList.add('hidden');
      els.endingContainer.classList.remove('hidden');
      renderEnding();
      return;
    }

    els.choicesContainer.classList.remove('hidden');
    els.endingContainer.classList.add('hidden');

    const seg = Narrative.SEGMENTS[gameState.currentSegment];
    const sceneNumber = gameState.currentSegment;
    const imageNumber = Math.min(sceneNumber, 10);
    document.body.style.setProperty('--scene-image', `url("desain/segmen ${imageNumber}.png")`);
    els.sceneHeader.dataset.segment = String(sceneNumber).padStart(2, '0');
    els.sceneHeader.innerHTML = `
      <h2>${seg.title}</h2>
      <p>${seg.subtitle}</p>
    `;

    const sceneBlocks = seg.getScene(gameState);
    if (dialogueSegment !== sceneNumber) { dialogueSegment = sceneNumber; dialogueIndex = 0; }
    const recapHtml = lastOutcomeRecap
      ? `<div class="story-recap"><strong>Hasil S${lastOutcomeRecap.segment}-${lastOutcomeRecap.choice} (${lastOutcomeRecap.label}):</strong> ${lastOutcomeRecap.text}</div>`
      : '';
    const currentBlock = sceneBlocks[dialogueIndex];
    if (currentBlock) {
      const speaker = currentBlock.speaker || 'Narasi';
      const portraitKey = ({ 'Dr. Elena':'elena', 'Victor (Interkom)':'victor', 'Operator Radio':'maya' })[speaker] || speaker.toLowerCase();
      const portraitPath = `desain/karakter/${portraitKey}.png`;
      const side = dialogueIndex % 2 === 0 ? 'left' : 'right';
      const isDialogue = currentBlock.type === 'dialogue';
      els.storyFeed.innerHTML = recapHtml + `
        <div class="conversation-stage ${side} ${isDialogue ? 'has-portrait' : 'is-narration'}">
          ${isDialogue ? `<img class="conversation-portrait" src="${portraitPath}" alt="${speaker}" onerror="this.hidden=true">` : ''}
          <div class="conversation-bubble">
            <div class="conversation-speaker">${speaker}</div>
            <div class="conversation-text">${currentBlock.text}</div>
          </div>
        </div>
        <div class="conversation-controls"><span>${dialogueIndex + 1} / ${sceneBlocks.length}</span><div class="conversation-nav"><button type="button" class="btn btn-secondary" id="btn-dialogue-back" ${dialogueIndex === 0 ? 'disabled' : ''}>← Back</button><button type="button" class="btn btn-primary" id="btn-dialogue-next">${dialogueIndex + 1 < sceneBlocks.length ? 'Next →' : 'Lanjut ke Keputusan'}</button></div></div>
      `;
      document.getElementById('btn-dialogue-back').addEventListener('click', () => {
        if (dialogueIndex > 0) { dialogueIndex -= 1; renderNarrative(); }
      });
      document.getElementById('btn-dialogue-next').addEventListener('click', () => {
        if (dialogueIndex + 1 < sceneBlocks.length) { dialogueIndex += 1; renderNarrative(); }
        else { dialogueIndex = sceneBlocks.length; renderNarrative(); }
      });
    } else {
      els.storyFeed.innerHTML = recapHtml + '<div class="decision-intro">Percakapan selesai. Tentukan langkah berikutnya.</div>';
    }
    if (dialogueIndex < sceneBlocks.length) { els.choicesContainer.classList.add('hidden'); } else { els.choicesContainer.classList.remove('hidden'); }

    els.choicesContainer.innerHTML = ['A', 'B', 'C', 'D'].map(key => {
      const c = seg.choices[key];
      return `
        <button type="button" class="choice-btn" data-choice="${key}">
          <span class="choice-key">${key}</span>
          <div>
            <div class="choice-title">${c.label}</div>
            <div class="choice-desc">${c.summary}</div>
          </div>
        </button>
      `;
    }).join('');

    els.choicesContainer.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => handleChoice(btn.dataset.choice));
    });
  }

  function renderEnding() {
    const actual = Engine.deriveFinalState(gameState);
    const ending = Engine.resolveEnding(actual);
    const info = Narrative.ENDING_NARRATIVES[ending.id];
    saveUnlockedEnding(ending.id);

    const facts = [];
    facts.push(`Jalur pilihan: <code>${Object.values(gameState.choices).join(' ')}</code>`);
    facts.push(`Total populasi dalam catatan: <strong>${gameState.initialPopulation} orang</strong> (${gameState.victorAccepted ? 'Victor diterima masuk' : 'Victor ditolak di luar'}).`);
    facts.push(`Kendaraan Pertama: <strong>${gameState.firstVehicleManifest.length}/20</strong> penumpang — status: <strong>${gameState.transport.firstVehicleSafe ? 'Terkonfirmasi Selamat (Evacuated)' : 'Dalam Perjalanan / Keselamatan Belum Terkonfirmasi (In Transit)'}</strong>.`);
    facts.push(`Kendaraan Kedua: <strong>${gameState.secondVehicleManifest.length}/9</strong> penumpang — status: <strong>Terkonfirmasi Selamat (Evacuated)</strong>.`);

    if (gameState.leftBehind.length > 0) {
      const names = gameState.leftBehind.map(Narrative.getPersonDisplayName).join(', ');
      if (actual.bunker === 'Uninhabitable' && gameState.refuge.available) {
        facts.push(`Orang yang tertinggal (${gameState.leftBehind.length} orang: ${names}) dipindahkan ke <strong>Ruang Perlindungan Pemeliharaan</strong> yang aman.`);
      } else if (actual.bunker === 'Uninhabitable') {
        facts.push(`Orang yang tertinggal (${gameState.leftBehind.length} orang: ${names}) berada di bunker yang <strong>Uninhabitable</strong> tanpa fasilitas perlindungan alternatif.`);
      } else {
        facts.push(`Orang yang tertinggal (${gameState.leftBehind.length} orang: ${names}) bertahan di bunker dengan status <strong>${actual.bunker}</strong>.`);
      }
    }

    if (!gameState.victorAccepted) {
      const victorLoc = gameState.people.victor.location;
      facts.push(
        victorLoc === 'safe_refuge'
          ? 'Victor (di luar bunker) berhasil ditemukan dan dikonfirmasi <strong>aman</strong> melalui koordinat Segment 8-C.'
          : 'Nasib Victor di luar bunker tetap <strong>tidak diketahui</strong> (tidak dihitung aman).'
      );
    }

    els.endingContainer.innerHTML = `
      <div class="ending-banner">
        <div class="ending-tier">${info.tierLabel} · ${ending.id}</div>
        <h2 class="ending-title">${ending.title} — "${info.idTitle}"</h2>
        <p class="ending-subtitle">${ending.exact ? 'Kecocokan Matriks: Tepat (Exact Match)' : 'Judul ending terdekat. Ringkasan di bawah mengikuti fakta permainan Anda.'}</p>
      </div>

      <div class="ending-axes">
        <div class="axis-box">
          <div class="axis-label">Kepemimpinan</div>
          <div class="axis-val">${actual.leadership}</div>
        </div>
        <div class="axis-box">
          <div class="axis-label">Persatuan</div>
          <div class="axis-val">${actual.unity}</div>
        </div>
        <div class="axis-box">
          <div class="axis-label">Evakuasi</div>
          <div class="axis-val">${actual.evacuation}</div>
        </div>
        <div class="axis-box">
          <div class="axis-label">Bunker</div>
          <div class="axis-val">${actual.bunker}</div>
        </div>
      </div>

      <p class="ending-epilogue">${Narrative.getEpilogue(ending, actual)}</p>

      <div class="ending-facts">
        <h3>Ringkasan Fakta Kontinuitas</h3>
        <ul>${facts.map(f => `<li>${f}</li>`).join('')}</ul>
      </div>

      <div class="ending-actions">
        <button type="button" id="btn-replay-end" class="btn btn-primary">Main Ulang dari Awal</button>
        <button type="button" id="btn-open-codex-end" class="btn btn-secondary">Lihat Kodeks 16 Ending</button>
      </div>
    `;

    document.getElementById('btn-replay-end').addEventListener('click', startNewGame);
    document.getElementById('btn-open-codex-end').addEventListener('click', openCodex);
  }

  function openCodex() {
    els.codexGrid.innerHTML = Engine.ENDINGS.map(e => {
      const unlocked = unlockedEndings.includes(e.id);
      const info = Narrative.ENDING_NARRATIVES[e.id];
      return `
        <div class="codex-card ${unlocked ? 'unlocked' : 'locked'}">
          <div class="codex-top">
            <span>${e.id} · ${e.tier}</span>
            <span>${unlocked ? 'TERBUKA' : 'TERKUNCI'}</span>
          </div>
          <h3>${e.title}</h3>
          <div class="codex-meta">${info.idTitle}</div>
          <div class="codex-meta" style="margin-top:6px;">
            ${e.leadership} · ${e.unity} · ${e.evacuation} · ${e.bunker}
          </div>
        </div>
      `;
    }).join('');
    els.codexModal.classList.remove('hidden');
  }

  function closeCodex() {
    els.codexModal.classList.add('hidden');
  }

  function render() {
    renderProgressStrip();
    renderNarrative();
    updateCodexCount();
  }

  // Event Listeners
  els.btnRestart.addEventListener('click', startNewGame);
  els.btnCloseCodex.addEventListener('click', closeCodex);
  els.codexBackdrop.addEventListener('click', closeCodex);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !els.codexModal.classList.contains('hidden')) {
      closeCodex();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (!els.codexModal.classList.contains('hidden')) return;
    const keyMap = { a: 'A', b: 'B', c: 'C', d: 'D', '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
    const mapped = keyMap[e.key.toLowerCase()];
    const activeScene = gameState && gameState.currentSegment <= 10 ? Narrative.SEGMENTS[gameState.currentSegment].getScene(gameState) : [];
    if (mapped && gameState && gameState.currentSegment <= 10 && dialogueIndex >= activeScene.length) {
      handleChoice(mapped);
    }
  });

  startNewGame();
})();
