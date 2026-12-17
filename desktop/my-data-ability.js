/**
 * 我的数据 · 能力增强模块渲染与交互
 * 依赖：window.MyDataAbilityData（my-data-ability-data.js）
 * 说明：仅在总览侧栏 / 作战数据挂载点内渲染，不修改原版最近对局、战绩筛选与弹窗逻辑。
 */
(function () {
    'use strict';

    const DATA = window.MyDataAbilityData;
    if (!DATA || !DATA.modes) return;

    const MODES = ['fenghuo', 'zhanchang', 'baopo'];
    const MODE_NAMES = { fenghuo: '烽火地带', zhanchang: '全面战场', baopo: '爆破模式' };
    const TAB_PREFIX = { fenghuo: '', zhanchang: 'zc-', baopo: 'baopo-' };

    const state = {
        fenghuo: createState(),
        zhanchang: createState(),
        baopo: createState()
    };

    function createState() {
        return {
            season: 's8',
            mapFilter: '全部',
            selectedMap: null,
            sort: {
                map: { key: null, asc: false },
                op: { key: null, asc: false },
                gun: { key: null, asc: false }
            }
        };
    }

    function esc(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function i18n(key, fallback) {
        try {
            if (window.I18n && typeof window.I18n.t === 'function') {
                const text = window.I18n.t(key);
                if (text && text !== key) return text;
            }
        } catch (err) {
            /* ignore i18n errors */
        }
        return fallback;
    }

    function sortRows(rows, sortState) {
        if (!sortState.key) return rows.slice();
        return rows.slice().sort((a, b) => {
            const av = a[sortState.key];
            const bv = b[sortState.key];
            if (av == null && bv == null) return 0;
            if (av == null) return 1;
            if (bv == null) return -1;
            if (typeof av === 'string' || typeof bv === 'string') {
                return sortState.asc
                    ? String(av).localeCompare(String(bv), 'zh-CN')
                    : String(bv).localeCompare(String(av), 'zh-CN');
            }
            return sortState.asc ? av - bv : bv - av;
        });
    }

    /* ============================================
       总览侧栏：能力雷达 / 爆破命中专项 / 常用配置 Top3
       ============================================ */

    function renderRadarSVG(svg, dims, mode) {
        if (!svg) return;
        const cx = 125;
        const cy = 108;
        const R = 70;
        const n = dims.length;
        const point = (i, r) => {
            const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
            return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
        };

        let grid = '';
        let axes = '';
        let labels = '';
        let hitAreas = '';

        [0.25, 0.5, 0.75, 1].forEach(level => {
            const pts = dims.map((_, i) => point(i, R * level).join(',')).join(' ');
            grid += `<polygon points="${pts}" fill="none" stroke="rgba(84,112,118,0.42)" stroke-width="1"/>`;
        });

        dims.forEach((dim, i) => {
            const [x, y] = point(i, R);
            axes += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(84,112,118,0.35)" stroke-width="1"/>`;

            const [lx, ly] = point(i, R + 22);
            labels += `<text x="${lx}" y="${ly + 3}" text-anchor="middle" fill="rgba(255,255,255,0.84)" font-size="11" font-weight="600" class="mda-radar-hit-target" data-mda-radar-idx="${i}">${esc(dim.name)}</text>`;

            const [rx, ry] = point(i, R * (dim.recent / 100));
            hitAreas += `
                <circle cx="${rx}" cy="${ry}" r="4" fill="#24f4b2"/>
                <circle cx="${rx}" cy="${ry}" r="16" fill="transparent" class="mda-radar-hit-target" data-mda-radar-idx="${i}"/>
            `;
        });

        const avgPoints = dims.map((d, i) => point(i, R * (d.avg / 100)).join(',')).join(' ');
        const recentPoints = dims.map((d, i) => point(i, R * (d.recent / 100)).join(',')).join(' ');

        svg.innerHTML = `
            ${grid}${axes}
            <polygon points="${avgPoints}" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" stroke-dasharray="3,2"/>
            <polygon points="${recentPoints}" fill="rgba(36,244,178,0.20)" stroke="#24f4b2" stroke-width="2"/>
            ${labels}${hitAreas}
        `;

        svg.querySelectorAll('[data-mda-radar-idx]').forEach(node => {
            const idx = Number(node.getAttribute('data-mda-radar-idx'));
            node.addEventListener('mouseenter', () => showRadarTip(mode, idx));
            node.addEventListener('mouseleave', () => hideRadarTip(mode));
            node.addEventListener('click', event => {
                event.stopPropagation();
                showRadarTip(mode, idx);
            });
        });
    }

    function showRadarTip(mode, idx) {
        const dim = DATA.modes[mode] && DATA.modes[mode].radar[idx];
        if (!dim) return;
        const tip = document.getElementById(`mda-radar-tip-${mode}`);
        if (!tip) return;
        const diff = Math.round((dim.recent - dim.avg) * 10) / 10;
        const up = diff >= 0;
        tip.innerHTML = `
            <div class="mda-rt-head">
                <span class="mda-rt-title">${esc(dim.name)}</span>
                <span class="mda-rt-diff ${up ? 'up' : 'dn'}">${up ? '▲' : '▼'} 较赛季 ${up ? '+' : ''}${diff}</span>
            </div>
            <div class="mda-rt-vals">
                <span>${esc(i18n('myDataAbility.recent10', '近10局'))} <b class="hi">${esc(dim.labelR)}</b></span>
                <span>${esc(i18n('myDataAbility.seasonAvg', '赛季平均'))} <b>${esc(dim.labelA)}</b></span>
            </div>
            <div class="mda-rt-desc">${esc(dim.desc)}</div>
        `;
        tip.classList.add('show');
    }

    function hideRadarTip(mode) {
        const tip = document.getElementById(`mda-radar-tip-${mode}`);
        if (tip) tip.classList.remove('show');
    }

    function renderHitBodySVG(hitParts) {
        const byPart = {};
        hitParts.forEach(part => { byPart[part.part] = part; });
        const info = name => byPart[name] || { pct: 0, count: 0 };
        const opacity = name => Math.min(0.55, 0.14 + (info(name).pct / 100) * 0.9).toFixed(2);
        const fill = name => name === '头部'
            ? 'rgba(251, 191, 36, 0.38)'
            : `rgba(36, 244, 178, ${opacity(name)})`;
        const stroke = name => name === '头部' ? '#fbbf24' : 'rgba(84, 112, 118, 0.9)';
        const title = name => `<title>${esc(name)} ${esc(info(name).pct)}% (${esc(info(name).count)})</title>`;

        const zone = (name, shapes) => `
            <g class="mda-body-zone" fill="${fill(name)}" stroke="${stroke(name)}" stroke-width="1.2" stroke-linejoin="round">
                ${title(name)}
                ${shapes}
            </g>
        `;

        return `
            <svg class="mda-hit-figure" viewBox="0 0 100 170" role="img" aria-label="命中部位人体示意">
                ${zone('胸部', '<rect x="45" y="29" width="10" height="7"/><polygon points="33,35 67,35 70,43 67,76 33,76 30,43"/>')}
                ${zone('腹部', '<polygon points="34,77 66,77 62,103 38,103"/>')}
                ${zone('手臂', '<polygon points="30,39 19,45 15,78 16,108 25,108 27,79 31,50"/><polygon points="70,39 81,45 85,78 84,108 75,108 73,79 69,50"/>')}
                ${zone('腿部', '<polygon points="38,104 49,104 48,165 38,165"/><polygon points="51,104 62,104 62,165 52,165"/>')}
                ${zone('头部', '<circle cx="50" cy="17" r="11"/>')}
            </svg>
        `;
    }

    function renderBaopoSummaryStats() {
        const data = DATA.modes.baopo;
        if (!data) return;
        const labelMap = {
            multiKill: '双/三/四杀',
            rating: '场均评分',
            mvp: 'MVP / SVP',
            plant: '安放 / 拆除'
        };
        const values = {};
        (data.baopoExtra || []).forEach(item => { values[item.k] = item.v; });
        document.querySelectorAll('[data-mda-baopo-stat]').forEach(node => {
            const key = node.getAttribute('data-mda-baopo-stat');
            const label = labelMap[key];
            if (label && values[label] != null) node.textContent = values[label];
        });
    }

    function renderSidebar(mode) {
        const root = document.querySelector(`[data-mda-sidebar="${mode}"]`);
        if (!root) return;
        const data = DATA.modes[mode];
        const guns = DATA.assets.guns;

        const topOps = data.opRows.slice(0, 3);
        const topGuns = data.gunRows.slice(0, 3);
        const topMaps = data.mapRows.slice(0, 3);

        const opVal = row => mode === 'fenghuo' ? row.profitText : `${row.winRate}%胜`;
        const mapVal = row => mode === 'fenghuo' ? row.profitText : `${row.winRate}%胜`;
        const gunVal = row => {
            if (mode === 'fenghuo') return `${row.avgKills} <span style="font-size:0.6rem;color:var(--mda-txt3)">杀/局</span>`;
            if (mode === 'zhanchang') return `${row.rate}%胜`;
            return `${row.headshot}%爆头`;
        };

        const hitPanel = mode === 'baopo' ? `
            <div class="mda-panel">
                <div class="mda-card-header">
                    <span class="mda-card-title">${esc(i18n('myDataAbility.hitTitle', '命中分布'))}</span>
                    <span class="mda-card-meta">${esc(i18n('myDataAbility.baopoOnly', '爆破独有'))}</span>
                </div>
                <div class="mda-side-hit-body">
                    <div class="mda-hit-layout">
                        <div class="mda-hit-figure-wrap">
                            ${renderHitBodySVG(data.hitParts)}
                            <span class="mda-hit-figure-caption">部位示意</span>
                        </div>
                        <div class="mda-hit-list">
                            ${data.hitParts.map(part => `
                                <div class="mda-hit-item">
                                    <div class="mda-hit-item-head">
                                        <span class="mda-hit-part">${esc(part.part)}</span>
                                        <span class="mda-hit-num">${esc(part.pct)}% <span>(${esc(part.count)})</span></span>
                                    </div>
                                    <div class="mda-hit-track"><div class="mda-hit-fill${part.head ? ' head' : ''}" style="width:${Math.min(100, part.pct * 2)}%"></div></div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        ` : '';

        root.innerHTML = `
            <div class="mda-panel">
                <div class="mda-card-header">
                    <span class="mda-card-title">${esc(i18n('myDataAbility.ability', '能力评估'))}</span>
                    <span class="mda-card-meta">${esc(i18n('myDataAbility.recentVsSeason', '近10局 vs 赛季'))}</span>
                </div>
                <div class="mda-side-radar-body">
                    <svg id="mda-radar-${mode}" class="mda-radar-svg" width="250" height="214" viewBox="0 0 250 214" role="img" aria-label="能力评估雷达图"></svg>
                    <div class="mda-radar-legend">
                        <span><i class="mda-legend-dot" style="background:#24f4b2"></i>${esc(i18n('myDataAbility.recent10', '近10局'))}</span>
                        <span><i class="mda-legend-dot" style="background:rgba(255,255,255,0.42)"></i>${esc(i18n('myDataAbility.seasonAvg', '赛季平均'))}</span>
                    </div>
                    <div class="mda-radar-hint">${esc(i18n('myDataAbility.radarHint', '悬停各维度顶点查看详细数值'))}</div>
                    <div class="mda-radar-tooltip" id="mda-radar-tip-${mode}"></div>
                </div>
            </div>
            ${hitPanel}
            <div class="mda-panel">
                <div class="mda-card-header">
                    <span class="mda-card-title">${esc(i18n('myDataAbility.top3', '常用配置 Top3'))}</span>
                    <button type="button" class="mda-link-jump" data-mda-jump-tab="operational" data-mda-jump-section="">${esc(i18n('myDataAbility.goOperational', '作战数据'))} ›</button>
                </div>
                <div class="mda-side-top-body">
                    <div>
                        <div class="mda-side-top-group-head">
                            <span>${esc(i18n('myDataAbility.topOps', '常用干员'))}</span>
                            <button type="button" class="mda-link-jump" data-mda-jump-tab="operational" data-mda-jump-section="op">全部 ›</button>
                        </div>
                        <div class="mda-side-top-list">
                            ${topOps.map(op => `
                                <div class="mda-side-top-item">
                                    <div class="mda-side-thumb-op" title="干员头像占位">${esc(op.name.slice(0, 1))}</div>
                                    <div class="mda-side-top-info">
                                        <div class="mda-side-top-name">${esc(op.name)} <span class="mda-role-pill">${esc(op.role)}</span></div>
                                        <div class="mda-side-top-sub">${esc(op.matches)} 场 · KD ${esc(op.kd)}</div>
                                    </div>
                                    <div class="mda-side-top-val${op.neg ? ' neg' : ''}">${esc(opVal(op))}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div>
                        <div class="mda-side-top-group-head">
                            <span>${esc(i18n('myDataAbility.topGuns', '常用枪械'))}</span>
                            <button type="button" class="mda-link-jump" data-mda-jump-tab="operational" data-mda-jump-section="gun">全部 ›</button>
                        </div>
                        <div class="mda-side-top-list">
                            ${topGuns.map(gun => `
                                <div class="mda-side-top-item">
                                    <div class="mda-side-thumb-gun"><img src="${esc(guns[gun.name] || '')}" alt="${esc(gun.name)}" loading="lazy"></div>
                                    <div class="mda-side-top-info">
                                        <div class="mda-side-top-name">${esc(gun.name)}</div>
                                        <div class="mda-side-top-sub">${esc(gun.matches)} 场 · 命中 ${esc(gun.acc)}%</div>
                                    </div>
                                    <div class="mda-side-top-val">${gunVal(gun)}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div>
                        <div class="mda-side-top-group-head">
                            <span>${esc(i18n('myDataAbility.topMaps', '常玩地图'))}</span>
                            <button type="button" class="mda-link-jump" data-mda-jump-tab="operational" data-mda-jump-section="map">全部 ›</button>
                        </div>
                        <div class="mda-side-top-list">
                            ${topMaps.map((map, idx) => `
                                <div class="mda-side-top-item">
                                    <div class="mda-side-thumb-map">0${idx + 1}</div>
                                    <div class="mda-side-top-info">
                                        <div class="mda-side-top-name">${esc(map.name)}</div>
                                        <div class="mda-side-top-sub">${esc(map.matches)} 场 · ${esc(map.diff)}</div>
                                    </div>
                                    <div class="mda-side-top-val${map.neg ? ' neg' : ''}">${esc(mapVal(map))}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;

        const svg = document.getElementById(`mda-radar-${mode}`);
        renderRadarSVG(svg, data.radar, mode);
    }

    /* ============================================
       作战数据：地图 / 干员 / 枪械
       ============================================ */

    function cellHtml(row, col) {
        const raw = row[col.key];
        let text = '';
        let cls = '';

        if (col.key === 'profit') {
            text = row.profitText || String(raw);
            if (row.pos) cls = 'mda-val-pos';
            else if (row.neg) cls = 'mda-val-neg';
        } else if (typeof raw === 'number') {
            if (col.format === 'compact') {
                const abs = Math.abs(raw);
                if (abs >= 1000000) text = `${(raw / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
                else if (abs >= 1000) text = `${Math.round(raw / 1000)}K`;
                else text = String(raw);
            } else if (Number.isInteger(raw) && (col.format === 'number' || col.key === 'matches' || col.key === 'kills')) {
                text = raw.toLocaleString();
            } else {
                text = String(raw);
            }
            if (col.suffix) text += col.suffix;
            if (col.key === 'acc' || col.key === 'winRate') {
                cls = row.neg ? 'mda-val-neg' : 'mda-val-pos';
            }
        } else {
            text = raw == null ? '-' : String(raw);
            if (col.suffix) text += col.suffix;
        }

        return `<td${cls ? ` class="${cls}"` : ''}>${esc(text)}</td>`;
    }

    function tableHead(tableKey, cols, mode) {
        const sort = state[mode].sort[tableKey];
        return `<tr>${cols.map(col => {
            const active = sort.key === col.key;
            const indicator = active ? (sort.asc ? '▲' : '▼') : '⇅';
            return `<th class="${active ? 'sorted' : ''}" data-mda-sort="${tableKey}" data-mda-sort-key="${esc(col.key)}">${esc(col.label)}<span class="mda-sort-ind">${indicator}</span></th>`;
        }).join('')}</tr>`;
    }

    function renderMapBoard(data, modeState) {
        return `
            <div class="mda-map-board">
                <div class="mda-map-hud">${esc(MODE_NAMES.fenghuo)} · 地图数据总览 · 点击标点联动榜单</div>
                ${data.mapRows.map(map => {
                    const selected = modeState.selectedMap === map.name;
                    const popClass = map.y < 38 ? ' align-down' : '';
                    const profitClass = map.neg ? 'neg' : 'pos';
                    return `
                        <button type="button" class="mda-map-marker${map.neg ? ' neg' : ''}${selected ? ' selected' : ''}" style="left:${map.x}%;top:${map.y}%" data-mda-select-map="${esc(map.name)}">
                            <span class="mda-marker-dot"></span>
                            <span class="mda-marker-label">${esc(map.name)}<b>${esc(map.profitText)}</b></span>
                            <span class="mda-map-popover${popClass}">
                                <strong>${esc(map.name)} · ${esc(map.diff)}</strong>
                                <span>对局数<em>${esc(map.matches)}</em></span>
                                <span>净收益<em class="${profitClass}">${esc(map.profitText)}</em></span>
                                <span>撤离率<em>${esc(map.extract)}%</em></span>
                                <span>战损比<em>${esc(map.kd)}</em></span>
                                <span>赚损比<em>${esc(map.pl)}</em></span>
                            </span>
                        </button>
                    `;
                }).join('')}
            </div>
        `;
    }

    function renderMapFirstCell(mode, row, index) {
        const thumb = mode === 'fenghuo'
            ? ''
            : `<span class="mda-tbl-map-thumb" title="地图素材占位">MAP ${String(index + 1).padStart(2, '0')}</span>`;
        return `<td><span class="mda-entity-cell">${thumb}<span>${esc(row.name)} <span class="mda-role-pill">${esc(row.diff)}</span></span></span></td>`;
    }

    function renderOpFirstCell(row) {
        return `<td><span class="mda-entity-cell"><span class="mda-tbl-op-avatar" title="干员头像占位">${esc(row.name.slice(0, 1))}</span><span>${esc(row.name)} <span class="mda-role-pill">${esc(row.role)}</span></span></span></td>`;
    }

    function renderGunFirstCell(row) {
        const src = DATA.assets.guns[row.name] || '';
        return `<td><span class="mda-entity-cell"><span class="mda-tbl-gun-thumb"><img src="${esc(src)}" alt="${esc(row.name)}" loading="lazy"></span><span>${esc(row.name)} <span class="mda-role-pill">${esc(row.type)}</span></span></span></td>`;
    }

    function renderOpHero(mode, op, index) {
        const k1 = mode === 'fenghuo'
            ? { k: '净收益', v: op.profitText }
            : { k: '胜率', v: `${op.winRate}%` };
        const k2 = mode === 'fenghuo'
            ? { k: '撤离率', v: `${op.extract}%` }
            : (mode === 'zhanchang'
                ? { k: '场均得分', v: op.avgScore.toLocaleString() }
                : { k: '回合伤害', v: op.adr });
        const code = DATA.assets.opCodes[op.name] || 'OP';
        return `
            <div class="mda-op-hero-card${index === 0 ? ' top1' : ''}">
                <div class="mda-op-hero-img-wrap">
                    <span class="mda-op-hero-rank">TOP ${index + 1}</span>
                    <span class="mda-op-slot-code">${esc(code)}</span>
                    <span class="mda-op-slot-hint">立绘占位</span>
                </div>
                <div class="mda-op-hero-info">
                    <div>
                        <div class="mda-op-hero-name-row">
                            <span class="mda-op-hero-name">${esc(op.name)}</span>
                            <span class="mda-role-pill">${esc(op.role)}</span>
                        </div>
                        <div class="mda-op-hero-sub">${esc(op.matches)} 场${mode === 'zhanchang' ? '' : ` · KD ${esc(op.kd)}`}</div>
                    </div>
                    <div class="mda-op-hero-stats">
                        <div class="mda-op-hero-stat"><div class="k">${esc(k1.k)}</div><div class="v">${esc(k1.v)}</div></div>
                        <div class="mda-op-hero-stat"><div class="k">${esc(k2.k)}</div><div class="v plain">${esc(k2.v)}</div></div>
                    </div>
                </div>
            </div>
        `;
    }

    function renderGunHero(mode, gun, index) {
        const src = DATA.assets.guns[gun.name] || '';
        const third = mode === 'fenghuo'
            ? { k: '场均击败', v: gun.avgKills }
            : (mode === 'zhanchang'
                ? { k: '胜率', v: `${gun.rate}%` }
                : { k: '爆头率', v: `${gun.headshot}%` });
        return `
            <div class="mda-gun-hero-card${index === 0 ? ' top1' : ''}">
                <div class="mda-gun-hero-top">
                    <span class="mda-gun-hero-name">${esc(gun.name)}</span>
                    <span class="mda-role-pill">TOP ${index + 1} · ${esc(gun.type)}</span>
                </div>
                <div class="mda-gun-stage">
                    <img src="${esc(src)}" alt="${esc(gun.name)}" loading="lazy">
                </div>
                <div class="mda-gun-hero-metrics">
                    <div><div class="k">场次</div><div class="v">${esc(gun.matches)}</div></div>
                    <div><div class="k">命中率</div><div class="v hi">${esc(gun.acc)}%</div></div>
                    <div><div class="k">${esc(third.k)}</div><div class="v">${esc(third.v)}</div></div>
                </div>
            </div>
        `;
    }

    function renderRows(rows, cols, tableKey, mode, firstCellBuilder) {
        if (!rows.length) {
            return `<tr class="mda-empty-row"><td colspan="${cols.length}">当前筛选条件下暂无数据</td></tr>`;
        }
        return rows.map((row, idx) => {
            const firstCell = firstCellBuilder(row, idx);
            const rest = cols.slice(1).map(col => cellHtml(row, col)).join('');
            const hl = tableKey === 'map' && state[mode].selectedMap === row.name ? ' class="mda-hl"' : '';
            const rowAttr = tableKey === 'map' ? ` data-mda-map-row="${esc(row.name)}"` : '';
            return `<tr${hl}${rowAttr}>${firstCell}${rest}</tr>`;
        }).join('');
    }

    /* ============================================
       作战数据筛选栏：位于页签栏与地图区域之间
       烽火：赛季 + 地图难度；战场/爆破：赛季
       ============================================ */

    function renderFilterBar(mode) {
        const root = document.querySelector(`[data-mda-filterbar="${mode}"]`);
        if (!root) return;
        const modeState = state[mode];
        const seasons = [
            { value: 's8', label: 'S8 赛季' },
            { value: 's7', label: 'S7 赛季' },
            { value: 'all', label: '全部赛季' }
        ];
        const seasonOptions = seasons.map(item => (
            `<option value="${item.value}"${modeState.season === item.value ? ' selected' : ''}>${item.label}</option>`
        )).join('');

        let difficultyField = '';
        if (mode === 'fenghuo') {
            const difficulties = ['全部难度', '普通', '机密', '绝密'];
            const difficultyOptions = difficulties.map(label => {
                const value = label === '全部难度' ? '全部' : label;
                return `<option value="${value}"${modeState.mapFilter === value ? ' selected' : ''}>${label}</option>`;
            }).join('');
            difficultyField = `
                <div class="mda-filter-field">
                    <span class="filter-label">地图难度</span>
                    <select class="filter-select" data-mda-difficulty-select="fenghuo">${difficultyOptions}</select>
                </div>
            `;
        }

        root.innerHTML = `
            <div class="filter-left">
                <div class="mda-filter-field">
                    <span class="filter-label">${esc(i18n('myDataAbility.season', '赛季'))}</span>
                    <select class="filter-select" data-mda-season-select="${mode}">${seasonOptions}</select>
                </div>
                ${difficultyField}
            </div>
        `;
    }

    function renderOperational(mode) {
        const root = document.querySelector(`[data-mda-operational="${mode}"]`);
        if (!root) return;
        const data = DATA.modes[mode];
        const modeState = state[mode];

        const mapRows = sortRows(
            data.mapRows.filter(row => mode !== 'fenghuo' || modeState.mapFilter === '全部' || row.diff === modeState.mapFilter),
            modeState.sort.map
        );
        const opRows = sortRows(data.opRows, modeState.sort.op);
        const gunRows = sortRows(data.gunRows, modeState.sort.gun);

        root.innerHTML = `
            <section class="mda-op-section" data-mda-section="map">
                <div class="mda-section-head">
                    <div class="mda-title-wrap">
                        <span class="mda-kicker">MAP DATA</span>
                        <h3>地图数据</h3>
                    </div>
                </div>
                <div class="mda-section-body">
                    ${mode === 'fenghuo' ? renderMapBoard(data, modeState) : ''}
                    <div class="mda-table-wrap">
                        <table class="mda-data-table">
                            <thead>${tableHead('map', data.mapCols, mode)}</thead>
                            <tbody>${renderRows(mapRows, data.mapCols, 'map', mode, (row, idx) => renderMapFirstCell(mode, row, idx))}</tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section class="mda-op-section" data-mda-section="op">
                <div class="mda-section-head">
                    <div class="mda-title-wrap">
                        <span class="mda-kicker">OPERATOR DATA</span>
                        <h3>干员数据</h3>
                    </div>
                </div>
                <div class="mda-section-body">
                    <div class="mda-showcase-grid">
                        ${data.opRows.slice(0, 3).map((op, idx) => renderOpHero(mode, op, idx)).join('')}
                    </div>
                    <div class="mda-table-wrap">
                        <table class="mda-data-table">
                            <thead>${tableHead('op', data.opCols, mode)}</thead>
                            <tbody>${renderRows(opRows, data.opCols, 'op', mode, row => renderOpFirstCell(row))}</tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section class="mda-op-section" data-mda-section="gun">
                <div class="mda-section-head">
                    <div class="mda-title-wrap">
                        <span class="mda-kicker">WEAPON DATA</span>
                        <h3>枪械数据</h3>
                    </div>
                </div>
                <div class="mda-section-body">
                    <div class="mda-showcase-grid">
                        ${data.gunRows.slice(0, 3).map((gun, idx) => renderGunHero(mode, gun, idx)).join('')}
                    </div>
                    <div class="mda-table-wrap">
                        <table class="mda-data-table">
                            <thead>${tableHead('gun', data.gunCols, mode)}</thead>
                            <tbody>${renderRows(gunRows, data.gunCols, 'gun', mode, row => renderGunFirstCell(row))}</tbody>
                        </table>
                    </div>
                </div>
            </section>
        `;
    }

    /* ============================================
       交互与页签联动
       ============================================ */

    function switchModeTab(mode, tab, section) {
        const host = document.getElementById(`${mode}-mode-content`);
        if (!host) return;
        const tabKey = `${TAB_PREFIX[mode]}${tab}`;
        const button = host.querySelector(`.profile-tab[data-tab="${tabKey}"]`);
        if (button) button.click();
        if (section) {
            setTimeout(() => {
                const target = host.querySelector(`[data-mda-section="${section}"]`);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 30);
        }
    }

    function bindEvents() {
        // 侧栏跳转
        document.querySelectorAll('.mda-ability-sidebar').forEach(root => {
            root.addEventListener('click', event => {
                const jump = event.target.closest('[data-mda-jump-tab]');
                if (!jump) return;
                const mode = root.getAttribute('data-mda-sidebar');
                switchModeTab(mode, jump.getAttribute('data-mda-jump-tab'), jump.getAttribute('data-mda-jump-section'));
            });
        });

        // 作战数据筛选 / 排序 / 地图联动
        document.querySelectorAll('.mda-operational-stack').forEach(root => {
            root.addEventListener('click', event => {
                const mode = root.getAttribute('data-mda-operational');
                if (!mode || !state[mode]) return;
                const modeState = state[mode];

                const sortTarget = event.target.closest('[data-mda-sort]');
                if (sortTarget) {
                    const tableKey = sortTarget.getAttribute('data-mda-sort');
                    const colKey = sortTarget.getAttribute('data-mda-sort-key');
                    const sortState = modeState.sort[tableKey];
                    if (!sortState) return;
                    if (sortState.key === colKey) sortState.asc = !sortState.asc;
                    else {
                        sortState.key = colKey;
                        sortState.asc = false;
                    }
                    renderOperational(mode);
                    return;
                }
                const pin = event.target.closest('[data-mda-select-map]');
                if (pin) {
                    const name = pin.getAttribute('data-mda-select-map');
                    modeState.selectedMap = modeState.selectedMap === name ? null : name;
                    renderOperational(mode);
                    return;
                }
                const mapRow = event.target.closest('[data-mda-map-row]');
                if (mapRow) {
                    const name = mapRow.getAttribute('data-mda-map-row');
                    modeState.selectedMap = modeState.selectedMap === name ? null : name;
                    renderOperational(mode);
                }
            });
        });

        // 作战数据筛选栏：赛季 / 地图难度
        document.querySelectorAll('[data-mda-filterbar]').forEach(root => {
            root.addEventListener('change', event => {
                const mode = root.getAttribute('data-mda-filterbar');
                if (!mode || !state[mode]) return;
                const seasonSelect = event.target.closest('[data-mda-season-select]');
                if (seasonSelect) {
                    state[mode].season = seasonSelect.value;
                    const host = document.getElementById(`${mode}-mode-content`);
                    if (host) {
                        const label = seasonSelect.options[seasonSelect.selectedIndex].text;
                        const badge = host.querySelector('.rank-card-badge');
                        if (badge) badge.textContent = label;
                    }
                    return;
                }
                const difficultySelect = event.target.closest('[data-mda-difficulty-select]');
                if (difficultySelect) {
                    state[mode].mapFilter = difficultySelect.value;
                    renderOperational(mode);
                }
            });
        });

        // 原版总览「查看更多 / 查看全部」→ 切到对应模式战绩页签
        document.querySelectorAll('.mda-overview-row-2 .recent-matches-link, .mda-overview-row-2 .view-all-btn').forEach(link => {
            if (link.id === 'baopo-view-all-link') return; // 爆破沿用 demolition-records.js 的绑定
            link.addEventListener('click', event => {
                event.preventDefault();
                const host = link.closest('#fenghuo-mode-content, #zhanchang-mode-content, #baopo-mode-content');
                if (!host) return;
                const mode = host.id.replace('-mode-content', '');
                switchModeTab(mode, 'matches');
            });
        });

        // 点击页面其他区域收起雷达 tooltip
        document.addEventListener('click', event => {
            if (event.target.closest('.mda-radar-hit-target')) return;
            MODES.forEach(hideRadarTip);
        });
    }

    function init() {
        renderBaopoSummaryStats();
        MODES.forEach(mode => {
            if (!DATA.modes[mode]) return;
            try {
                renderFilterBar(mode);
                renderSidebar(mode);
                renderOperational(mode);
            } catch (err) {
                console.error('[my-data-ability] render failed:', mode, err);
            }
        });
        bindEvents();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
