// 소재분석 탭: window.ADLIB(adlib.js)를 그려요
(function () {
  const A = window.ADLIB;
  const box = document.getElementById('adlibBrands');
  if (!A || !box) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const today = new Date(A.updated.slice(0, 10) + 'T00:00:00+09:00');
  const daysAgo = s => Math.round((today - new Date(s + 'T00:00:00+09:00')) / 86400000);
  const STOP = new Set(['매트리스', '매트리스와', '침대', '함께', '설계된', '만든', '위한', '좋은', 'cm', 'S', 'SS', 'Q', 'K', 'LK']);

  function keywords(ads) {
    const cnt = {};
    ads.forEach(a => a.titles.forEach(t => {
      t.replace(/\[[^\]]*\]/g, ' ').split(/[\s,()/|]+/).forEach(w => {
        w = w.trim();
        if (w.length < 2 || STOP.has(w) || /^\d+$/.test(w)) return;
        cnt[w] = (cnt[w] || 0) + 1;
      });
    }));
    return Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 8);
  }

  const all = A.brands.flatMap(b => b.ads);
  const fresh = all.filter(a => daysAgo(a.start) <= 7).length;
  const newest = all.map(a => a.start).sort().pop();
  document.getElementById('adlibDesc').textContent =
    `메타 광고 라이브러리에서 한국에 게재 중인 광고를 모았어요. 마지막 수집 ${A.updated} · 매주 자동 갱신. 소재 이미지와 본문은 각 광고의 '보기' 링크에서 확인할 수 있어요.`;
  document.getElementById('adlibKpis').innerHTML = [
    ['게재 중 광고', all.length + '개', A.brands.length + '개 브랜드 합계'],
    ['최근 7일 새 광고', fresh + '개', '게재 시작일 기준'],
    ['가장 최근 게재 시작', newest || '-', '전체 브랜드 중']
  ].map(k => `<div class="card kpi"><div class="lbl">${k[0]}</div><div class="val">${k[1]}</div><div class="lbl" style="margin-top:4px">${k[2]}</div></div>`).join('');

  box.innerHTML = A.brands.map(b => {
    if (b.note && !b.ads.length) {
      return `<div class="card" style="margin-top:16px"><h3>${esc(b.name)}</h3><p class="sec-desc" style="margin:0">${esc(b.note)}</p></div>`;
    }
    const kw = keywords(b.ads);
    const newN = b.ads.filter(a => daysAgo(a.start) <= 7).length;
    const rows = b.ads.slice().sort((x, y) => y.start.localeCompare(x.start)).map(a => {
      const main = a.titles[0] || '(제목 없음 · 이미지/영상 위주 소재)';
      const more = a.titles.length > 1 ? ` <span style="color:var(--ink3)">외 ${a.titles.length - 1}개</span>` : '';
      const isNew = daysAgo(a.start) <= 7 ? ' <span class="badge" style="background:var(--oursBg);color:var(--ours)">NEW</span>' : '';
      return `<tr><td class="num">${a.start}${isNew}</td><td>${esc(main)}${more}</td><td>${esc(a.via || a.page || '')}</td><td><a class="u" href="${a.url}" target="_blank" rel="noopener">보기</a></td></tr>`;
    }).join('');
    return `<div class="card" style="margin-top:16px">
      <h3>${esc(b.name)} <span style="font-weight:500;color:var(--ink2);font-size:13px">· 게재 중 ${b.ads.length}개${newN ? ` · 최근 7일 ${newN}개` : ''}</span></h3>
      ${kw.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${kw.map(k => `<span class="badge" style="background:var(--line2);color:var(--ink2)">${esc(k[0])} ${k[1]}</span>`).join('')}</div>` : ''}
      <div class="tbl-wrap"><table><thead><tr><th>게재 시작</th><th>광고 제목 (상품)</th><th>집행 페이지</th><th>소재</th></tr></thead><tbody>${rows}</tbody></table></div>
    </div>`;
  }).join('');
})();
