// 내 광고주 진단 탭: window.DATA(점수) + window.GAP(대표이미지·첫 화면 관찰)
(function () {
  const D = window.DATA, G = window.GAP, root = document.getElementById('gapRoot');
  if (!D || !G || !root) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ours = D.brands.find(b => b.isOurs), comps = D.brands.filter(b => !b.isOurs);
  const gradeCls = { '우수': 'b-yes', '좋음': 'b-yes', '보통': 'b-p2', '약함': 'b-p1' };

  // 1. 항목별 격차
  const rows = D.criteria.map(c => {
    const vals = comps.map(b => ({ n: b.name, v: b.scores[c.key] })).filter(x => typeof x.v === 'number');
    const avg = vals.reduce((s, x) => s + x.v, 0) / vals.length;
    const best = vals.reduce((a, x) => x.v > a.v ? x : a, vals[0]);
    const mine = ours.scores[c.key], gap = mine - best.v;
    const judge = mine >= best.v ? ['우세', 'b-yes'] : gap <= -2 ? ['크게 부족', 'b-p1'] : mine < avg ? ['부족', 'b-p2'] : ['비슷', 'b-p3'];
    return { c, mine, avg, best, gap, judge };
  }).sort((a, b) => a.gap - b.gap);

  root.innerHTML = `
  <div class="sec-title">바르누이가 경쟁사보다 부족한 것</div>
  <p class="sec-desc">경쟁사 ${comps.length}곳의 상세페이지 첫 화면과 점수를 바르누이와 나란히 놓고 비교했어요. (${esc(G.updated)} 확인)</p>
  <ol class="diag">${G.top.map((x, i) => `<li><span class="n">${i + 1}</span><div><b>${esc(x.t)}</b><br>${esc(x.d)}</div></li>`).join('')}</ol>

  <div class="sec-title">항목별 격차</div>
  <p class="sec-desc">5점 만점. 격차가 큰 순서예요. '크게 부족'은 경쟁 최고점보다 2점 이상 낮은 항목이에요.</p>
  <div class="tbl-wrap"><table>
    <thead><tr><th>항목</th><th class="num">바르누이</th><th class="num">경쟁 평균</th><th>경쟁 최고</th><th class="num">최고 대비</th><th>판정</th></tr></thead>
    <tbody>${rows.map(r => `<tr><td><b>${esc(r.c.label)}</b><br><span style="color:var(--ink3);font-size:12.5px">${esc(r.c.desc)}</span></td>
      <td class="num"><b>${r.mine}</b></td><td class="num">${r.avg.toFixed(1)}</td><td>${esc(r.best.n)} ${r.best.v}</td>
      <td class="num ${r.gap < 0 ? 'neg' : 'pos'}">${r.gap > 0 ? '+' : ''}${r.gap}</td><td><span class="badge ${r.judge[1]}">${r.judge[0]}</span></td></tr>`).join('')}</tbody>
  </table></div>

  <div class="sec-title">대표이미지 비교</div>
  <p class="sec-desc">상세페이지에 들어왔을 때 가장 먼저 보이는 이미지예요. 광고 소재가 같은 톤이면 클릭 후 기대와 첫 화면이 이어져야 구매로 넘어가요.</p>
  <div class="grid g4">${G.images.map(x => `
    <div class="card" style="padding:0;overflow:hidden;${x.id === 'ours' ? 'outline:2px solid var(--ours);' : ''}">
      <div style="aspect-ratio:1/1;background:#f1f3f6"><img src="${esc(x.img)}" alt="${esc(x.name)} 대표이미지" loading="lazy" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block"></div>
      <div style="padding:14px 16px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="brand-name">${esc(x.name)}${x.id === 'ours' ? ' <span class="badge b-ours">광고주</span>' : ''}</span><span class="badge ${gradeCls[x.grade] || 'b-p3'}">${esc(x.grade)}</span></div>
        <div style="font-size:12.5px;color:var(--ink3);margin-top:4px">${esc(x.type)} · ${esc(x.msg)}</div>
        <div style="font-size:13px;margin-top:8px"><span class="chip t">좋은 점</span> ${esc(x.good)}</div>
        <div style="font-size:13px;margin-top:6px"><span class="chip x">아쉬운 점</span> ${esc(x.bad)}</div>
      </div>
    </div>`).join('')}</div>

  <div class="sec-title">첫 화면 비교</div>
  <p class="sec-desc">스크롤하기 전, 구매 영역에서 바로 보이는 것들이에요.</p>
  <div class="tbl-wrap"><table>
    <thead><tr><th>브랜드</th>${G.firstView.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${G.firstView.rows.map(r => `<tr class="${r.id === 'ours' ? 'ours' : ''}"><td class="brand-name">${esc(r.name)}</td>${r.v.map(v => {
      const cls = /^✓/.test(v) ? 'pos' : /^✗/.test(v) ? 'neg' : '';
      return `<td class="${cls}">${esc(v)}</td>`; }).join('')}</tr>`).join('')}</tbody>
  </table></div>

  <div class="sec-title">대표이미지 개선안</div>
  <p class="sec-desc">세 안을 메타 광고와 상세 대표이미지에 같이 걸어, 클릭률과 구매 전환을 비교해 보는 걸 권해요.</p>
  <div class="grid g3">${G.thumbIdeas.map(x => `<div class="card"><h3>${esc(x.t)}</h3><p style="color:var(--ink2);font-size:13.5px">${esc(x.d)}</p></div>`).join('')}</div>`;
})();
