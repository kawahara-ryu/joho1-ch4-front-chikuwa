/**
 * フロントちくわ 〜2次元配列と二重ループ戦術ラボ〜 (main.js)
 * template: front-tactics / char: 虚無ちくわ
 */
const sound = new LegoSoundEngine();
let currentScreen = 'title';
const clearedStages = { 1: false, 2: false, 3: false, 4: false };
const s1ClearedMissions = { 1: false, 2: false, 3: false };
const s2ClearedTasks = { 1: false, 2: false };
let currentMission = 1;

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
    currentScreen = id.replace('screen-', '');
}

function toggleAudio() {
    const btn = document.getElementById('btn-audio');
    if (sound && btn) sound.toggleMute(btn, currentScreen === 'title' ? 'title' : 'main');
}

function startApp() {
    sound.playClick();
    showScreen('screen-play');
    switchStage(1);
}

function startAtStage(num) {
    sound.playClick();
    showScreen('screen-play');
    switchStage(num);
}

function switchStage(num) {
    sound.playClick();
    document.querySelectorAll('.st-tab').forEach(t => t.classList.toggle('active', Number(t.dataset.st) === num));
    document.querySelectorAll('.stage-pane').forEach(p => p.classList.remove('active'));
    const pane = document.getElementById(`stage-${num}`);
    if (pane) pane.classList.add('active');
    if (num === 1) drawIsoCanvas('fm-cv', currentHighlighted, true);
}

function updateProgress() {
    const s1Cnt = Object.values(s1ClearedMissions).filter(Boolean).length;
    const b1 = document.getElementById('badge-s1');
    if (b1) { b1.textContent = `${s1Cnt} / 3 任務`; if (s1Cnt === 3) { b1.classList.add('ok'); clearedStages[1] = true; } }
    if (s2ClearedTasks[1] && s2ClearedTasks[2]) {
        clearedStages[2] = true;
        const b2 = document.getElementById('badge-s2'); if (b2) { b2.textContent = 'クリア済 ✓'; b2.classList.add('ok'); }
    }
    for (let i = 1; i <= 4; i++) {
        document.querySelector(`.st-tab[data-st="${i}"]`)?.classList.toggle('done', clearedStages[i]);
    }
    const cCnt = Object.values(clearedStages).filter(Boolean).length;
    const cs = document.getElementById('clear-stages'); if (cs) cs.textContent = `${cCnt}/4`;
}

function showClear() {
    sound.playFanfare();
    showScreen('screen-clear');
    const qCnt = Object.keys(quizAnswers).filter(k => quizAnswers[k] === quizData[k].ans).length;
    const cq = document.getElementById('clear-quiz'); if (cq) cq.textContent = `${qCnt}/6`;
    const rk = document.getElementById('clear-rank'); if (rk) rk.textContent = qCnt === 6 ? 'S+' : qCnt >= 4 ? 'A' : 'B';
    updateProgress();
    LegoUI.mountPasscodeBox('passcode-slot', '外ループが行y内ループが列xで射程マスを完全制圧ちく', sound, {
        badges: qCnt === 6 ? ['★', '👑'] : qCnt >= 4 ? ['★'] : [],
        badgeDefs: [
            { icon: '★', label: '共テ演習4問以上', earned: qCnt >= 4 },
            { icon: '👑', label: '戦術パーフェクト', earned: qCnt === 6 },
        ]
    });
}

function restartApp() {
    sound.playClick();
    showScreen('screen-title');
}

/* ============================================================
 * 虎の巻モーダル（3タブすべてSVG図解）
 * ============================================================ */
const toraModal = LegoUI.createToraModal({
    modalId: 'modal-tora',
    title: '📘 戦術書：2次元配列と二重ループ',
    soundEngine: sound,
    tabs: [
        {
            label: '1. Map[行y][列x]',
            html: `<p style="font-size:0.85rem;margin-top:0;">共通テストの2次元配列は <strong><code>Map[行y][列x]</code></strong> が基本！数学の <code>(x, y)</code> と順番が逆になりやすいので注意。</p>
<svg viewBox="0 0 380 135" width="100%" style="display:block;max-width:380px;background:#141812;border-radius:8px;border:1px solid #C7C4B4;">
  <text x="190" y="20" fill="#FEF08A" font-size="12" font-weight="bold" text-anchor="middle">行 y が先 / 列 x が後 → Map[y][x]</text>
  ${[0,1,2].map(y => [0,1,2,3].map(x => `
    <rect x="${65 + x * 64}" y="${32 + y * 30}" width="58" height="25" rx="4" fill="${y===1 && x===2 ? '#1D4ED8' : '#2D3225'}" stroke="${y===1 && x===2 ? '#FEF08A' : '#78716C'}"/>
    <text x="${94 + x * 64}" y="${49 + y * 30}" fill="#FFF" font-size="10" font-family="Consolas" text-anchor="middle">[${y}][${x}]</text>
  `).join('')).join('')}
</svg>`
        },
        {
            label: '2. 二重ループ順序',
            html: `<p style="font-size:0.85rem;margin-top:0;">外ループ <code>y</code> が1回進む間に、内ループ <code>x</code> が最後まで回り切ります。総回数は <strong>外回数 × 内回数</strong>。</p>
<svg viewBox="0 0 420 115" width="100%" style="display:block;max-width:420px;background:#141812;border-radius:8px;border:1px solid #60A5FA;">
  <text x="210" y="20" fill="#93C5FD" font-size="12" font-weight="bold" text-anchor="middle">行優先スキャン（外=y, 内=x）</text>
  <line x1="60" y1="45" x2="360" y2="45" stroke="#22D3EE" stroke-width="3"/><text x="372" y="49" fill="#22D3EE" font-size="11">y=0</text>
  <line x1="60" y1="70" x2="360" y2="70" stroke="#FACC15" stroke-width="3"/><text x="372" y="74" fill="#FACC15" font-size="11">y=1</text>
  <line x1="60" y1="95" x2="360" y2="95" stroke="#4ADE80" stroke-width="3"/><text x="372" y="99" fill="#4ADE80" font-size="11">y=2</text>
  <text x="210" y="40" fill="#E2E8F0" font-size="10" text-anchor="middle">① → ② → ③ → ④（まず横一列）</text>
</svg>`
        },
        {
            label: '3. < vs <= の罠',
            html: `<table style="width:100%;border-collapse:collapse;font-size:0.82rem;">
  <tr style="background:#3F4432;color:#FEF08A;"><th style="border:1px solid #78716C;padding:6px;">条件式</th><th style="border:1px solid #78716C;padding:6px;">同着時の挙動</th></tr>
  <tr><td style="border:1px solid #78716C;padding:6px;"><code>Akibi[i] &lt; minVal</code></td><td style="border:1px solid #78716C;padding:6px;">更新しない → <strong>最小の番号</strong>が残る ★</td></tr>
  <tr><td style="border:1px solid #78716C;padding:6px;"><code>Akibi[i] &lt;= minVal</code></td><td style="border:1px solid #78716C;padding:6px;">上書きされる → <strong>最大の番号</strong>になる（罠）</td></tr>
</table>`
        }
    ]
});

/* ============================================================
 * アイソメトリック戦場描画（タイトル＆S1）
 * ============================================================ */
let currentHighlighted = new Map(); // "y,x" -> orderNum
let scanTimer = null;
let hoverCell = null;
let lockedCell = null;

function screenToIsoCell(cv, clientX, clientY) {
    const rect = cv.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const mx = (clientX - rect.left) * (cv.width / rect.width);
    const my = (clientY - rect.top) * (cv.height / rect.height);
    const ox = 260, oy = 46, tw = 44, th = 22;
    const u = (mx - ox) / tw;
    const v = (my - oy) / th;
    const x = Math.floor((u + v) / 2);
    const y = Math.floor((v - u) / 2);
    if (x >= 0 && x < 5 && y >= 0 && y < 5) return { y, x };
    return null;
}

function drawIsoCanvas(canvasId, highlightedMap, showMov = true) {
    const cv = document.getElementById(canvasId);
    if (!cv) return;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#1E2419'; ctx.fillRect(0, 0, cv.width, cv.height);
    const ox = 260, oy = 46, tw = 44, th = 22;
    const focusCell = canvasId === 'fm-cv' ? (hoverCell || lockedCell) : null;
    for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 5; x++) {
            const px = ox + (x - y) * tw;
            const py = oy + (x + y) * th;
            const k = `${y},${x}`;
            const hitOrder = highlightedMap && highlightedMap.get(k);
            const isFocus = focusCell && focusCell.y === y && focusCell.x === x;
            ctx.beginPath();
            ctx.moveTo(px, py); ctx.lineTo(px + tw, py + th);
            ctx.lineTo(px, py + th * 2); ctx.lineTo(px - tw, py + th); ctx.closePath();
            if (isFocus) ctx.fillStyle = 'rgba(250, 204, 21, 0.45)';
            else if (hitOrder) ctx.fillStyle = 'rgba(37, 99, 235, 0.70)';
            else ctx.fillStyle = (x + y) % 2 === 0 ? '#4D5B3C' : '#3F4C31';
            ctx.fill();
            ctx.strokeStyle = isFocus ? '#FACC15' : (hitOrder ? '#93C5FD' : '#242B1D');
            ctx.lineWidth = isFocus ? 3 : (hitOrder ? 2.2 : 1);
            ctx.stroke();

            ctx.fillStyle = hitOrder ? '#FEF08A' : (isFocus ? '#FFFFFF' : 'rgba(255,255,255,0.45)');
            ctx.font = (hitOrder || isFocus) ? 'bold 11px Consolas' : '9px Consolas';
            ctx.textAlign = 'center';
            ctx.fillText(hitOrder ? `#${hitOrder}` : `${y},${x}`, px, py + th + 4);
        }
    }
    if (window.LegoPixelWorld) {
        window.LegoPixelWorld.drawSprite(ctx, 'chikuwa', ox - 16, oy + 4 * th - 26, 2, 0, { mood: 'doya' });
    }
    if (showMov) {
        if (focusCell) {
            const fx = ox + (focusCell.x - focusCell.y) * tw;
            const fy = oy + (focusCell.x + focusCell.y) * th;
            const label = `Mov [${focusCell.y}][${focusCell.x}]`;
            const bw = 90, bh = 20;
            const bx = Math.max(4, Math.min(cv.width - bw - 4, fx - bw / 2));
            const by = Math.max(4, fy - 18);
            ctx.fillStyle = '#F8FAFC'; ctx.fillRect(bx, by, bw, bh);
            ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh);
            ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px Consolas'; ctx.textAlign = 'center';
            ctx.fillText(label, bx + bw / 2, by + 14);
        } else {
            ctx.fillStyle = '#F8FAFC'; ctx.fillRect(ox + 26, oy + 2 * th - 14, 42, 18);
            ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2; ctx.strokeRect(ox + 26, oy + 2 * th - 14, 42, 18);
            ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px Consolas'; ctx.textAlign = 'left';
            ctx.fillText('Mov', ox + 36, oy + 2 * th - 1);
        }
    }
}

(function bindFmCanvas() {
    const cv = document.getElementById('fm-cv');
    if (!cv) return;
    cv.addEventListener('mousemove', e => {
        const cell = screenToIsoCell(cv, e.clientX, e.clientY);
        const changed = (cell?.y !== hoverCell?.y) || (cell?.x !== hoverCell?.x);
        if (!changed) return;
        hoverCell = cell;
        if (cell) {
            const rEl = document.getElementById('fm-row'); if (rEl) rEl.textContent = String(cell.y);
            const cEl = document.getElementById('fm-col'); if (cEl) cEl.textContent = String(cell.x);
        }
        drawIsoCanvas('fm-cv', currentHighlighted, true);
    });
    cv.addEventListener('mouseleave', () => {
        hoverCell = null;
        drawIsoCanvas('fm-cv', currentHighlighted, true);
    });
    cv.addEventListener('click', e => {
        const cell = screenToIsoCell(cv, e.clientX, e.clientY);
        if (!cell) return;
        lockedCell = cell;
        hoverCell = cell;
        const rEl = document.getElementById('fm-row'); if (rEl) rEl.textContent = String(cell.y);
        const cEl = document.getElementById('fm-col'); if (cEl) cEl.textContent = String(cell.x);
        const msg = document.getElementById('s1-msg');
        if (msg) msg.textContent = `🎯 Map[${cell.y}][${cell.x}]（行${cell.y}・列${cell.x}）をターゲットロックちく！`;
        sound.playClick();
        drawIsoCanvas('fm-cv', currentHighlighted, true);
    });
})();

function getS1Config() {
    const y0 = Number(document.getElementById('sel-y0')?.value || 0);
    const y1 = Number(document.getElementById('sel-y1')?.value || 4);
    const x0 = Number(document.getElementById('sel-x0')?.value || 0);
    const x1 = Number(document.getElementById('sel-x1')?.value || 4);
    const cond = document.getElementById('sel-cond')?.value || 'all';
    return { y0, y1, x0, x1, cond };
}

function updateS1Code() {
    const { y0, y1, x0, x1, cond } = getS1Config();
    const cText = {
        all: '（条件なし）',
        diag: 'もし y == x ならば',
        upper: 'もし x >= y ならば',
        diamond: 'もし |y-2| + |x-2| <= 2 ならば',
    }[cond];
    const el = document.getElementById('s1-code-preview');
    if (el) {
        el.textContent = `y を ${y0} から ${y1} まで繰り返す:\n  x を ${x0} から ${x1} まで繰り返す:\n    ${cText} 青タイル(y, x)`;
    }
}

function selectS1Mission(m) {
    currentMission = m;
    document.querySelectorAll('#s1-mission-tabs .m-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.m) === m));
    const msg = document.getElementById('s1-msg');
    if (msg) {
        msg.textContent = m === 1
            ? '任務1：「行2の横一列（y=2〜2, x=0〜4, 条件なし）」を光らせるちく！'
            : m === 2
            ? '任務2：「対角線（y=0〜4, x=0〜4, y == x）」の5マスを光らせるちく！'
            : '任務3：「中央(2,2)から移動力2のひし形（|y-2|+|x-2| <= 2）」を光らせるちく！';
    }
    sound.playClick();
}

function runS1Scan() {
    if (scanTimer) { clearInterval(scanTimer); scanTimer = null; }
    const { y0, y1, x0, x1, cond } = getS1Config();
    const hits = [];
    for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
            const ok = cond === 'all'
                || (cond === 'diag' && y === x)
                || (cond === 'upper' && x >= y)
                || (cond === 'diamond' && Math.abs(y - 2) + Math.abs(x - 2) <= 2);
            if (ok) hits.push([y, x]);
        }
    }
    currentHighlighted = new Map();
    let idx = 0;
    sound.playClick();
    scanTimer = setInterval(() => {
        if (idx < hits.length) {
            const [y, x] = hits[idx];
            currentHighlighted.set(`${y},${x}`, idx + 1);
            const rEl = document.getElementById('fm-row'); if (rEl) rEl.textContent = String(y);
            const cEl = document.getElementById('fm-col'); if (cEl) cEl.textContent = String(x);
            drawIsoCanvas('fm-cv', currentHighlighted, true);
            idx++;
        } else {
            clearInterval(scanTimer); scanTimer = null;
            drawIsoCanvas('fm-cv', currentHighlighted, true);
            const hc = document.getElementById('s1-hit-cnt'); if (hc) hc.textContent = String(hits.length);
            checkS1Mission(hits);
        }
    }, 65);
}

function checkS1Mission(hits) {
    const keys = new Set(hits.map(([y, x]) => `${y},${x}`));
    const eqSet = (arr) => keys.size === arr.length && arr.every(k => keys.has(k));
    const m1 = eqSet(['2,0', '2,1', '2,2', '2,3', '2,4']);
    const m2 = eqSet(['0,0', '1,1', '2,2', '3,3', '4,4']);
    const m3Arr = [];
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) if (Math.abs(y - 2) + Math.abs(x - 2) <= 2) m3Arr.push(`${y},${x}`);
    const m3 = eqSet(m3Arr);

    const msg = document.getElementById('s1-msg');
    if (currentMission === 1 && m1) { s1ClearedMissions[1] = true; sound.playSuccess(); if (msg) msg.textContent = '✅ 任務1クリア！行2の横一列を完全制圧したちく！'; }
    else if (currentMission === 2 && m2) { s1ClearedMissions[2] = true; sound.playSuccess(); if (msg) msg.textContent = '✅ 任務2クリア！対角線 y == x の5マスを制圧したちく！'; }
    else if (currentMission === 3 && m3) { s1ClearedMissions[3] = true; sound.playSuccess(); if (msg) msg.textContent = '✅ 任務3クリア！ひし形射程13マスを完全制圧したちく！'; }
    else { if (msg) msg.textContent = `照射完了（${hits.length}マス）。任務${currentMission}の条件に合わせて調整するちく！`; }

    for (let i = 1; i <= 3; i++) {
        document.querySelector(`#s1-mission-tabs .m-chip[data-m="${i}"]`)?.classList.toggle('ok', s1ClearedMissions[i]);
    }
    updateProgress();
}

['sel-y0', 'sel-y1', 'sel-x0', 'sel-x1', 'sel-cond'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', updateS1Code);
});

/* ============================================================
 * S2: 地形コスト & 添字逆転バグ修理
 * ============================================================ */
const TERRAIN_MAP = [
    [1, 1, 2, 1, 0],
    [1, 2, 2, 1, 1],
    [1, 1, 0, 2, 1],
    [2, 1, 1, 1, 1],
    [0, 1, 2, 1, 1],
];

function renderS2() {
    const mat = document.getElementById('s2-matrix');
    if (mat) {
        mat.innerHTML = TERRAIN_MAP.map((row, y) => row.map((cost, x) => {
            const cls = cost === 0 ? 'base' : cost === 2 ? 'forest' : 'plain';
            const lbl = cost === 0 ? '基地' : cost === 2 ? '森林' : '平地';
            return `<button type="button" class="t-cell ${cls}" data-y="${y}" data-x="${x}" onclick="pickTile(${y},${x},this)">${lbl}<small>[${y}][${x}]</small></button>`;
        }).join('')).join('');
    }
    const tasks = document.getElementById('s2-tasks');
    if (tasks) {
        tasks.innerHTML = `
            <div class="task-card ${s2ClearedTasks[1] ? 'ok' : ''}" id="s2-t1">
                <strong>修理1：</strong>行1・列4の「基地（コスト0）」を参照する正しい書き方は？
                <div class="opts-row">
                    <button type="button" class="opt-btn" onclick="checkS2(1, false, this)">Map[4][1]</button>
                    <button type="button" class="opt-btn" onclick="checkS2(1, true, this)">Map[0][4] / 行0列4</button>
                    <button type="button" class="opt-btn" onclick="checkS2(1, false, this)">Map[1][4]（コスト1）</button>
                </div>
            </div>
            <div class="task-card ${s2ClearedTasks[2] ? 'ok' : ''}" id="s2-t2">
                <strong>修理2：</strong>機体HP配列 <code>HP=[45, 38, 24, 51]</code> の合計は？
                <div class="opts-row">
                    <button type="button" class="opt-btn" onclick="checkS2(2, false, this)">148</button>
                    <button type="button" class="opt-btn" onclick="checkS2(2, true, this)">158</button>
                    <button type="button" class="opt-btn" onclick="checkS2(2, false, this)">168</button>
                </div>
            </div>`;
    }
}

function pickTile(y, x, btn) {
    document.querySelectorAll('.t-cell').forEach(c => c.classList.remove('sel'));
    btn.classList.add('sel');
    const cost = TERRAIN_MAP[y][x];
    const name = cost === 0 ? '補給基地（コスト0）' : cost === 2 ? '森林（コスト2）' : '平地（コスト1）';
    const info = document.getElementById('s2-selected-info');
    if (info) info.innerHTML = `選択中：<code>Map[${y}][${x}]</code> = <strong>${name}</strong>（行 ${y}, 列 ${x}）`;
    sound.playLightOn();
}

function checkS2(id, isOk, btn) {
    if (isOk) {
        sound.playSuccess();
        btn.classList.add('correct');
        s2ClearedTasks[id] = true;
        document.getElementById(`s2-t${id}`)?.classList.add('ok');
        updateProgress();
    } else {
        sound.playAlert();
        btn.classList.add('wrong');
    }
}

/* ============================================================
 * S3: Akibi[] 最小番号検索（< vs <=）
 * ============================================================ */
const AKIBI = [5, 3, 3];
function runS3Sim(op) {
    document.getElementById('btn-op-lt')?.classList.toggle('active', op === '<');
    document.getElementById('btn-op-le')?.classList.toggle('active', op === '<=');
    let minVal = AKIBI[0], tantou = 0;
    const rows = [`<tr><td>初期</td><td>-</td><td>${minVal}</td><td>${tantou}</td><td>機体0を仮置き</td></tr>`];
    for (let i = 1; i < AKIBI.length; i++) {
        const cond = op === '<' ? AKIBI[i] < minVal : AKIBI[i] <= minVal;
        if (cond) { minVal = AKIBI[i]; tantou = i; }
        rows.push(`<tr><td>i=${i}</td><td>${AKIBI[i]}</td><td>${minVal}</td><td>${tantou}</td><td>${cond ? '更新!' : '維持'}</td></tr>`);
    }
    const v = document.getElementById('s3-trace-view');
    if (v) {
        v.innerHTML = `<table class="trace-tbl"><thead><tr><th>段階</th><th>Akibi[i]</th><th>minVal</th><th>tantou</th><th>判定</th></tr></thead><tbody>${rows.join('')}</tbody></table>
        <div style="margin-top:6px;font-size:0.82rem;color:#FEF08A;">最終担当：<strong>機体 ${tantou}</strong>（${op === '<' ? '最小番号を維持 ✓' : '同着で後ろの機体2に上書き！'}）</div>`;
    }
    const q = document.getElementById('s3-quiz');
    if (q) {
        q.innerHTML = `<strong>確認：</strong>同着のときに<strong>最小番号の機体</strong>を選ぶ比較演算子は？
        <div class="opts-row">
            <button type="button" class="opt-btn" onclick="checkS3(true, this)">Akibi[i] &lt; minVal</button>
            <button type="button" class="opt-btn" onclick="checkS3(false, this)">Akibi[i] &lt;= minVal</button>
        </div>`;
    }
}

function checkS3(isOk, btn) {
    if (isOk) {
        sound.playSuccess();
        btn.classList.add('correct');
        clearedStages[3] = true;
        const b3 = document.getElementById('badge-s3'); if (b3) { b3.textContent = 'クリア済 ✓'; b3.classList.add('ok'); }
        updateProgress();
    } else {
        sound.playAlert();
        btn.classList.add('wrong');
    }
}

/* ============================================================
 * S4: 共通テスト実戦演習（全6問・SVG図解・選択肢長バイアス0・消去法）
 * ============================================================ */
const quizDataRaw = [
    {
        title: 'Q1. 2次元配列 Map[y][x] の添字確認',
        text: '図の 5×5 盤面で、青く塗られたマス（行1・列3）を正しく表す参照式はどれか。',
        guideHint: '2次元配列は必ず「Map[行 y][列 x]」の順番！青いマスを左へたどった行と、上へたどった列を読もう。',
        conceptCard: {
            img: './card_2d_array.jpg',
            title: '🏢 1コマ図解：2次元配列は「まず縦(行)→次に横(列)」',
            caption: '黄色の矢印で先に階（行 y）を決め、次にシアンの矢印で部屋（列 x）へ進むのが Map[y][x] の鉄則だよ！'
        },
        svg: `<div class="mock-vis-wrap">
        <div class="mock-vis-cap">📊 図1：5×5 盤面 <code>Map[y][x]</code>（行 y が先・列 x が後）</div>
        <div class="mock-vis-svg-box">
            <svg viewBox="0 0 560 168" role="img" aria-label="5×5の2次元配列Map[y][x]盤面">
                <rect x="0" y="0" width="560" height="168" rx="6" fill="#0B152B"/>
                ${[0,1,2,3,4].map(x => `<text x="${142 + x * 70}" y="19" fill="#93C5FD" font-size="11" font-weight="bold" text-anchor="middle">x=${x}</text>`).join('')}
                ${[0,1,2,3,4].map(y => `<text x="78" y="${43 + y * 24}" fill="#FEF08A" font-size="11" font-weight="bold" text-anchor="end">y=${y}</text>` + [0,1,2,3,4].map(x => `
                    <rect x="${109 + x * 70}" y="${28 + y * 24}" width="66" height="21" rx="4" fill="${y===1 && x===3 ? '#1D4ED8' : '#1E293B'}" stroke="${y===1 && x===3 ? '#FEF08A' : '#475569'}" stroke-width="${y===1 && x===3 ? '2' : '1'}"/>
                    <text x="${142 + x * 70}" y="${43 + y * 24}" fill="${y===1 && x===3 ? '#FEF08A' : '#CBD5E1'}" font-size="10.5" font-family="Consolas" font-weight="bold" text-anchor="middle">${y},${x}</text>
                `).join('')).join('')}
                <text x="280" y="160" fill="#CBD5E1" font-size="10" text-anchor="middle">青いマスの行番号 y と列番号 x を順番どおり Map[行][列] に入れよう！</text>
            </svg>
        </div>
    </div>`,
        opts: ['Map[3][1]', 'Map[1][3]', 'Map[2][3]', 'Map[1][4]'],
        ans: 1,
        exp: '行 y を先、列 x を後に指定するため、行1・列3は Map[1][3] です。',
        elimReasons: {
            'Map[3][1]': '行 y と列 x の添字が逆になっており、別のマスを指します。',
            'Map[2][3]': '行番号が 1 ではなく 2 段目を指してしまっています。',
            'Map[1][4]': '列番号が 3 ではなく右端の列 4 を指しています。'
        }
    },
    {
        title: 'Q2. 外ループ y・内ループ x の走査順',
        miniLab: {"type": "dncl-step", "steps": [{"line": 1, "vars": {"y": "0", "x": "-"}, "note": "まず外側の行 y=0 で固定"}, {"line": 2, "vars": {"y": "0", "x": "0"}, "note": "内側の列 x が 0 から開始"}, {"line": 3, "vars": {"y": "0", "x": "0"}, "note": "Map[0][0] を処理！"}, {"line": 3, "vars": {"y": "0", "x": "1"}, "note": "横へ進んで Map[0][1] を処理！"}, {"line": 3, "vars": {"y": "0", "x": "3"}, "note": "0行目の右端まで処理完了"}, {"line": 1, "vars": {"y": "1", "x": "0"}, "note": "ここでやっと次の行 y=1 へ進む ✓"}]},
        text: '図の二重ループを実行したとき、マスを処理していく順番の説明として正しいものはどれか。',
        guideHint: '表2の座標を見てみよう！y=0 のまま x だけが 0→1→2→3 と右へ増えているよ。',
        svg: `<div class="mock-vis-wrap">
        <div class="mock-vis-cap">📋 プログラム2 ＆ 表2：二重ループの走査座標順</div>
        <div class="mock-vis-dual">
            <div class="mock-dncl">
                <div class="mock-dncl-head">プログラム2（DNCL・走査処理）</div>
                <pre class="mock-dncl-body"><span class="mock-ln">01</span><span class="kw">for</span> y ← <span class="num">0</span> <span class="kw">to</span> <span class="num">2</span>:  <span class="cmt"># 外側=行</span>
<span class="mock-ln">02</span>  <span class="kw">for</span> x ← <span class="num">0</span> <span class="kw">to</span> <span class="num">3</span>: <span class="cmt"># 内側=列</span>
<span class="mock-ln">03</span>    処理(Map[y][x])</pre>
            </div>
            <div class="mock-tbl-box">
                <div class="mock-tbl-head">表2：最初の5マスの処理順</div>
                <table class="mock-tbl">
                    <thead><tr><th>順</th><th>1番</th><th>2番</th><th>3番</th><th>4番</th><th>5番</th></tr></thead>
                    <tbody><tr><th>(y,x)</th><td>(0,0)</td><td>(0,1)</td><td>(0,2)</td><td>(0,3)</td><td>(1,0)</td></tr></tbody>
                </table>
            </div>
        </div>
    </div>`,
        opts: ['縦方向に1列目から下へ走査', '右下のマスから逆順に走査する', '横方向に0行目から右へ走査', '対角線のマスだけを順に走査'],
        ans: 2,
        exp: '外側の y が固定された状態で内側の x が 0→3 と回るため、0行目を横方向に右へ走査します。',
        elimReasons: {
            '縦方向に1列目から下へ走査': 'y が外側ループなので、x が先に0から3まで横へ進みます。',
            '右下のマスから逆順に走査する': 'y も x も 0 から 1 ずつ増やす設定で逆順ではありません。',
            '対角線のマスだけを順に走査': 'if (y == x) などの条件文がないため全マスを走査します。'
        }
    },
    {
        title: 'Q3. 二重ループ条件 x >= y の塗りつぶし数',
        text: '図の 4×4 盤面（y=0..3, x=0..3）で、条件 <code>x >= y</code> を満たすマスの総数はいくつか。',
        guideHint: '表3の「4 + 3 + 2 + 1」を全部足してみよう！対角線(x==y)も含まれるのがポイント。',
        svg: `<div class="mock-vis-wrap">
        <div class="mock-vis-cap">📊 図3：4×4 盤面における条件 <code>x &gt;= y</code> の該当マス</div>
        <div class="mock-vis-dual">
            <div class="mock-vis-svg-box">
                <svg viewBox="0 0 320 132" role="img" aria-label="4×4盤面の上三角塗りつぶし図">
                    <rect x="0" y="0" width="320" height="132" rx="6" fill="#0B152B"/>
                    ${[0,1,2,3].map(y => `<text x="34" y="${30 + y * 26}" fill="#FEF08A" font-size="10.5" font-weight="bold">y=${y}</text>` + [0,1,2,3].map(x => `
                        <rect x="${68 + x * 56}" y="${14 + y * 26}" width="52" height="22" rx="4" fill="${x>=y ? '#1D4ED8' : '#1E293B'}" stroke="${x>=y ? '#7DD3FC' : '#475569'}"/>
                        <text x="${94 + x * 56}" y="${29 + y * 26}" fill="${x>=y ? '#FFFFFF' : '#64748B'}" font-size="10" font-family="Consolas" text-anchor="middle">${y},${x}</text>
                    `).join('')).join('')}
                </svg>
            </div>
            <div class="mock-tbl-box">
                <div class="mock-tbl-head">表3：行ごとの青いマス数</div>
                <table class="mock-tbl">
                    <thead><tr><th>行 y</th><th>0</th><th>1</th><th>2</th><th>3</th><th>計</th></tr></thead>
                    <tbody><tr><th>個数</th><td>4</td><td>3</td><td>2</td><td>1</td><td class="q-blank" data-reveal="10">［ ？ ］</td></tr></tbody>
                </table>
            </div>
        </div>
    </div>`,
        opts: ['合計で6マスが対象になる', '合計で10マスが対象になる', '合計で12マスが対象になる', '合計で16マスが対象になる'],
        ans: 1,
        exp: 'y=0で4マス、y=1で3マス、y=2で2マス、y=3で1マス → 4+3+2+1 = 10マスです。',
        elimReasons: {
            '合計で6マスが対象になる': 'x > y（対角線を含まない場合）の数え間違いです。',
            '合計で12マスが対象になる': '図の青いマスを各行で足すと12マスにはなりません。',
            '合計で16マスが対象になる': '16マスは 4×4 の全マス数であり条件絞り込み前の値です。'
        }
    },
    {
        title: 'Q4. パーツHP配列の最小値探索',
        text: '図の機体パーツHP配列から最小値を探すとき、正しい結果はどれか。',
        guideHint: '棒グラフの中で一番背が低い（数値が小さい）パーツを選ぼう！',
        svg: `<div class="mock-vis-wrap">
        <div class="mock-vis-cap">📊 図4：機体パーツHP配列 <code>HP = [45, 38, 24, 51]</code></div>
        <div class="mock-vis-svg-box">
            <svg viewBox="0 0 560 126" role="img" aria-label="4パーツのHP棒グラフ">
                <rect x="0" y="0" width="560" height="126" rx="6" fill="#0B152B"/>
                <line x1="50" y1="96" x2="520" y2="96" stroke="#475569" stroke-width="2"/>
                ${[['頭 (HP[0])',45,'#38BDF8'],['右腕 (HP[1])',38,'#60A5FA'],['左腕 (HP[2])',24,'#FACC15'],['脚 (HP[3])',51,'#818CF8']].map(([nm,v,c],i) => `
                    <rect x="${86 + i * 112}" y="${96 - v * 1.3}" width="64" height="${v * 1.3}" rx="4" fill="${c}" opacity="0.88"/>
                    <text x="${118 + i * 112}" y="${90 - v * 1.3}" fill="#FEF08A" font-size="12" font-weight="bold" text-anchor="middle">${v}</text>
                    <text x="${118 + i * 112}" y="114" fill="#CBD5E1" font-size="10.5" font-weight="bold" text-anchor="middle">${nm}</text>
                `).join('')}
            </svg>
        </div>
    </div>`,
        opts: ['最小HPは右腕の38である', '最小HPは頭部の45である', '最小HPは左腕の24である', '最小HPは脚部の51である'],
        ans: 2,
        exp: '配列 [45, 38, 24, 51] を先頭から比較すると、最小値は左腕（添字2）の 24 です。',
        elimReasons: {
            '最小HPは右腕の38である': '棒グラフを見ると右腕よりもさらに低い棒が存在します。',
            '最小HPは頭部の45である': '45は2番目に高い値であり、最小値ではありません。',
            '最小HPは脚部の51である': '51は配列の中で最大値であり、最小と逆です。'
        }
    },
    {
        title: 'Q5. 2025本試験型 Akibi[] 同着時の最小番号',
        text: '図の <code>Akibi = [5, 3, 3]</code> から最小空きターンで<strong>最小の番号</strong>を選ぶときの比較演算子の記述として正しいものはどれか。',
        guideHint: 'i=2 で「3 と 3」を比べたとき、偽（更新しない）になる比較演算子を選ぼう！',
        miniLab: {
            type: 'dncl-step',
            steps: [
                { line: 1, vars: { i: '-', m: '-', 'Akibi[i]': '-', 'Akibi[m]': '-' }, note: '配列 [5, 3, 3] を準備' },
                { line: 2, vars: { i: '-', m: '0', 'Akibi[i]': '-', 'Akibi[m]': '5' }, note: '暫定の最小番号を 0番(値5) に設定' },
                { line: 4, vars: { i: '1', m: '0', 'Akibi[i]': '3', 'Akibi[m]': '5' }, note: '3 < 5 は真！→ 更新するよ' },
                { line: 5, vars: { i: '1', m: '1', 'Akibi[i]': '3', 'Akibi[m]': '3' }, note: '最小番号が m=1 に更新！' },
                { line: 4, vars: { i: '2', m: '1', 'Akibi[i]': '3', 'Akibi[m]': '3' }, note: '3 < 3 は偽！だから m=1 のまま残る ✓' }
            ]
        },
        svg: `<div class="mock-vis-wrap">
        <div class="mock-vis-cap">📋 プログラム5 ＆ 表5：<code>Akibi = [5, 3, 3]</code> 同着更新判定</div>
        <div class="mock-vis-dual">
            <div class="mock-dncl">
                <div class="mock-dncl-head">最小空きターン探索（DNCL）</div>
                <pre class="mock-dncl-body"><span class="mock-ln">01</span>Akibi ← [<span class="num">5</span>, <span class="num">3</span>, <span class="num">3</span>]
<span class="mock-ln">02</span>m ← <span class="num">0</span>
<span class="mock-ln">03</span><span class="kw">for</span> i ← <span class="num">1</span> <span class="kw">to</span> <span class="num">2</span>:
<span class="mock-ln">04</span>  <span class="kw">もし</span> Akibi[i] <span class="blank" data-reveal="&lt;">［ ？ ］</span> Akibi[m] <span class="kw">ならば</span>:
<span class="mock-ln">05</span>    m ← i</pre>
            </div>
            <div class="mock-tbl-box">
                <div class="mock-tbl-head">表5：同着時(i=2)の理想動作</div>
                <table class="mock-tbl">
                    <thead><tr><th>i</th><th>比較</th><th>mを残すには？</th></tr></thead>
                    <tbody>
                        <tr><td>1</td><td>3 vs 5</td><td class="ok-mark">更新 → m=1</td></tr>
                        <tr><td>2</td><td>3 vs 3</td><td class="ng-mark">更新しない(1維持)</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>`,
        opts: ['<= にすると最小番号になる', '< にすると最小番号が選ばれる', '== にすると最小番号が選ばれる', '!= にすると最大番号が選ばれる'],
        ans: 1,
        exp: '同着（3 と 3）のとき、厳密に小さい < だけ更新することで最初の最小番号（1番）が残ります。',
        elimReasons: {
            '<= にすると最小番号になる': '同着の値でも上書きされるため、後ろの大きな番号に変わります。',
            '== にすると最小番号が選ばれる': '等しい時だけ更新しても最小値を探す条件にはなりません。',
            '!= にすると最大番号が選ばれる': '異なる値すべてで更新されるため最小も最大も正しく定まりません。'
        }
    },
    {
        title: 'Q6. 2026本試験型 待ち時間タイムライン',
        text: '図の到着・開始時刻配列から、<strong>客3の待ち時間</strong>（Kaishi[2] - Touchaku[2]）はいくらか。',
        guideHint: '客3のピンク帯（到着 40秒 〜 対応開始 60秒）の長さを引き算で求めよう！',
        svg: `<div class="mock-vis-wrap">
        <div class="mock-vis-cap">📊 図6：客1〜客3の到着・待ち・対応ガントチャート</div>
        <div class="mock-vis-svg-box">
            <svg viewBox="0 0 560 128" role="img" aria-label="客1から客3の待ち行列タイムライン">
                <rect x="0" y="0" width="560" height="128" rx="6" fill="#0B152B"/>
                ${[0,10,20,30,40,50,60,70,80,90].map(t => `<line x1="${70 + t * 5}" y1="18" x2="${70 + t * 5}" y2="96" stroke="#1E293B" stroke-width="1"/><text x="${70 + t * 5}" y="112" fill="#94A3B8" font-size="9.5" text-anchor="middle">${t}秒</text>`).join('')}
                <text x="58" y="34" fill="#E2E8F0" font-size="11" font-weight="bold" text-anchor="end">客1</text>
                <rect x="70" y="20" width="150" height="18" rx="3" fill="#22C55E"/>
                <text x="145" y="33" fill="#052E16" font-size="9.5" font-weight="bold" text-anchor="middle">対応 0→30秒</text>
                <text x="58" y="60" fill="#E2E8F0" font-size="11" font-weight="bold" text-anchor="end">客2</text>
                <rect x="95" y="46" width="125" height="18" rx="3" fill="#F59E0B"/>
                <text x="157" y="59" fill="#050B18" font-size="9" font-weight="bold" text-anchor="middle">待 5→30</text>
                <rect x="220" y="46" width="150" height="18" rx="3" fill="#22C55E"/>
                <text x="295" y="59" fill="#052E16" font-size="9.5" font-weight="bold" text-anchor="middle">対応 30→60秒</text>
                <text x="58" y="86" fill="#FEF08A" font-size="11" font-weight="bold" text-anchor="end">客3</text>
                <rect x="270" y="72" width="100" height="18" rx="3" fill="#F472B6" stroke="#FEF08A" stroke-width="1.5"/>
                <text x="320" y="85" fill="#050B18" font-size="9.5" font-weight="bold" text-anchor="middle">待ち [？]秒</text>
                <rect x="370" y="72" width="150" height="18" rx="3" fill="#22C55E"/>
                <text x="445" y="85" fill="#052E16" font-size="9.5" font-weight="bold" text-anchor="middle">対応 60→90秒</text>
            </svg>
        </div>
    </div>`,
        opts: ['客3の待ち時間は0秒である', '客3の待ち時間は10秒である', '客3の待ち時間は20秒である', '客3の待ち時間は30秒である'],
        ans: 2,
        exp: '客2の終了時刻 60秒 が客3の開始時刻。到着 40秒 なので 60 - 40 = 20秒 待ちます。',
        elimReasons: {
            '客3の待ち時間は0秒である': '客3の到着(40秒)時点で客2の対応がまだ終わっていません。',
            '客3の待ち時間は10秒である': '客2の終了時刻は50秒ではなく60秒なので差が合いません。',
            '客3の待ち時間は30秒である': '客3の到着は30秒ではなく40秒と図に記載されています。'
        }
    }
];

let quizData = [];
let quizAnswers = {};

function prepareQuiz() {
    const slots = LegoUI.buildBalancedSlots(quizDataRaw.length, 4);
    quizData = quizDataRaw.map((q, idx) => {
        const ansText = q.opts[q.ans];
        const dist = q.opts.filter((_, i) => i !== q.ans);
        const slot = slots[idx] % 4;
        const newOpts = [];
        let di = 0;
        for (let s = 0; s < 4; s++) newOpts.push(s === slot ? ansText : dist[di++]);
        return { ...q, opts: newOpts, ans: slot };
    });
}

function runQuizGuide(qi) {
    const q = quizData[qi];
    if (!q) return;
    const wrongs = q.opts.map((_, idx) => idx).filter(idx => idx !== q.ans).slice(0, 2);
    const lines = wrongs.map(oi => {
        const row = document.getElementById(`qrow-${qi}-${oi}`);
        if (row) { row.classList.add('elim'); row.querySelector('.quiz-elim-btn')?.classList.add('active'); }
        const optText = q.opts[oi];
        const reason = (q.elimReasons && q.elimReasons[optText]) || '図や定義と矛盾する選択肢です。';
        return `<div>✂️ <strong>${oi + 1}. ${optText}</strong> を除外：${reason}</div>`;
    });
    const box = document.getElementById(`qguide-${qi}`);
    if (box) {
        box.innerHTML = '<strong>💡 絞込ガイド（誤答カット＆理由ちく）：</strong>' + lines.join('');
        box.classList.add('show');
    }
    sound.playClick();
}

function renderQuiz() {
    const wrap = document.getElementById('quiz-list');
    if (!wrap) return;
    wrap.innerHTML = quizData.map((q, qi) => `
        <div class="quiz-card" id="qcard-${qi}">
            <div class="quiz-qtitle">${q.title}</div>
            <div class="quiz-qtext">${q.text}</div>
            <div class="quiz-visual">${q.svg}</div>
            <div class="quiz-guide-row">
                <button type="button" class="quiz-guide-btn" data-qi="${qi}" onclick="runQuizGuide(${qi})">💡 絞込ガイド（誤答カット＆理由）</button>
                <div class="quiz-guide-box" id="qguide-${qi}"></div>
            </div>
            <div class="quiz-opts">
                ${q.opts.map((opt, oi) => `
                    <div class="quiz-opt-row" id="qrow-${qi}-${oi}">
                        <button type="button" class="opt-btn" onclick="answerQuiz(${qi}, ${oi}, this)">${oi + 1}. ${opt}</button>
                        <button type="button" class="quiz-elim-btn" title="消去法" onclick="toggleElim(${qi}, ${oi}, this)">✂️</button>
                    </div>
                `).join('')}
            </div>
            <div class="quiz-exp" id="qexp-${qi}"></div>
        </div>
    `).join('');
}

function toggleElim(qi, oi, btn) {
    document.getElementById(`qrow-${qi}-${oi}`)?.classList.toggle('elim');
    btn.classList.toggle('active');
    sound.playClick();
}

function answerQuiz(qi, oi, btn) {
    const q = quizData[qi];
    const card = document.getElementById(`qcard-${qi}`);
    if (!card) return;
    quizAnswers[qi] = oi;
    card.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('correct', 'wrong'));
    btn.classList.add(oi === q.ans ? 'correct' : 'wrong');
    if (oi === q.ans) sound.playSuccess(); else sound.playAlert();
    const expEl = document.getElementById(`qexp-${qi}`);
    if (expEl) {
        expEl.innerHTML = `${oi === q.ans ? '✅ <strong>正解ちく！</strong>' : '❌ <strong>不正解ちく！</strong>'} ${q.exp}`;
        expEl.classList.add('show');
    }
    const answered = Object.keys(quizAnswers).length;
    const correct = Object.keys(quizAnswers).filter(k => quizAnswers[k] === quizData[k].ans).length;
    const b4 = document.getElementById('badge-s4');
    if (b4) { b4.textContent = `${correct} / 6 問`; if (answered === 6) b4.classList.add('ok'); }
    if (answered === 6) {
        clearedStages[4] = true; updateProgress();
        const sum = document.getElementById('quiz-summary');
        if (sum) sum.textContent = `全6問解答完了！正解 ${correct} / 6 問ちく！`;
    }
}

// 初期描画
if (window.LegoPixelWorld) {
    const subCv = document.getElementById('fm-sub-cv');
    if (subCv) window.LegoPixelWorld.drawSprite(subCv.getContext('2d'), 'tako', 4, 4, 2.2, 0, { mood: 'normal' });
}
const titleInitMap = new Map([['1,2', 1], ['2,1', 2], ['2,2', 3], ['2,3', 4], ['3,2', 5]]);
drawIsoCanvas('fm-title-cv', titleInitMap, true);
drawIsoCanvas('fm-cv', titleInitMap, true);
updateS1Code();
renderS2();
runS3Sim('<');
prepareQuiz();
renderQuiz();
updateProgress();
