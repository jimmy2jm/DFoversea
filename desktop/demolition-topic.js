(function () {
    'use strict';

    /* ============================================
       演示数据
       ============================================ */

    const ROLE_META = {
        assault: { name: '突破', color: '#ef5b63', soft: 'rgba(239, 91, 99, 0.16)', border: 'rgba(239, 91, 99, 0.45)' },
        recon: { name: '侦察', color: '#5dade2', soft: 'rgba(93, 173, 226, 0.16)', border: 'rgba(93, 173, 226, 0.45)' },
        support: { name: '支援', color: '#f2b84b', soft: 'rgba(242, 184, 75, 0.16)', border: 'rgba(242, 184, 75, 0.45)' },
        engineer: { name: '工程', color: '#9fb3b8', soft: 'rgba(159, 179, 184, 0.16)', border: 'rgba(159, 179, 184, 0.45)' }
    };

    const ROLE_ORDER = ['assault', 'recon', 'support', 'engineer'];

    const ROLE_ICONS = {
        all: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="2" y="2" width="5" height="5"/><rect x="9" y="2" width="5" height="5"/><rect x="2" y="9" width="5" height="5"/><rect x="9" y="9" width="5" height="5"/></svg>',
        assault: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="miter" aria-hidden="true"><path d="M8 2l5 6H9.5v6h-3V8H3z"/></svg>',
        recon: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="8" cy="8" r="4.2"/><path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3"/></svg>',
        support: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M6.3 2.3h3.4v4h4v3.4h-4v4H6.3v-4h-4V6.3h4z"/></svg>',
        engineer: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M8 2l5 2v4c0 3-2.2 5-5 6-2.8-1-5-3-5-6V4z"/><path d="M5.6 8l1.7 1.7L10.6 6.3"/></svg>'
    };

    function genericSkills() {
        return [
            { icon: '一', name: '战术技能一', desc: '演示占位：技能名称、消耗与效果待接入正式数据。' },
            { icon: '二', name: '战术技能二', desc: '演示占位：技能名称、消耗与效果待接入正式数据。' },
            { icon: '三', name: '战术技能三', desc: '演示占位：技能名称、消耗与效果待接入正式数据。' },
            { icon: '四', name: '战术技能四', desc: '演示占位：技能名称、消耗与效果待接入正式数据。' }
        ];
    }

    function genericPhases() {
        return [
            { key: 'open', label: '开局', text: '演示占位：开局购买与站位思路待补全。' },
            { key: 'atk', label: '进攻', text: '演示占位：进攻阶段打法待补全。' },
            { key: 'def', label: '防守', text: '演示占位：防守阶段打法待补全。' }
        ];
    }

    function genericOperator(role, id, name, en, diff, tagline) {
        return {
            id: id,
            role: role,
            name: name,
            en: en,
            diff: diff,
            tagline: tagline,
            skills: genericSkills(),
            core: '演示占位：该干员的核心打法待补全。',
            phases: genericPhases()
        };
    }

    const OPERATORS = [
        {
            id: 'redwolf',
            role: 'assault',
            name: '红狼',
            en: 'KAI',
            diff: 3,
            tagline: '具备高机动性，适合游击战术灵活转移。',
            skills: [
                { icon: '炮', name: '三联装手炮', cost: 250, desc: '用于排点和压制敌人，利用墙面反弹可覆盖更多点位。' },
                { icon: '烟', name: '突破型烟雾弹', cost: 150, desc: '双烟雾在减少队内烟位压力的同时，还能拥有更高的容错。' },
                { icon: '铲', name: '战术滑铲', desc: '滑铲使红狼有更强机动性，抢点时有着显著优势。' },
                { icon: '骨', name: '动力外骨骼', desc: '开启动能外骨骼后有强势的冲刺移速加成和恢复能力。' }
            ],
            core: '战斗中衔接手炮与烟雾，攻防一体。',
            phases: [
                { key: 'open', label: '开局', text: '优先购买烟雾弹，无论是进攻还是防守都有不错的效果。' },
                { key: 'atk', label: '进攻', text: '动力外骨骼配合滑铲有很强的抢点能力。' },
                { key: 'def', label: '防守', text: '手炮既能探查点位，也可压制敌方掩体位置。' }
            ]
        },
        genericOperator('assault', 'wang', '威龙', 'WANG', 4, '高机动突击干员，适合快速接战与抢占要点。'),
        genericOperator('assault', 'helie', '无名', 'HELIE', 2, '潜行渗透型干员，适合绕后与信息干扰。'),
        genericOperator('assault', 'claire', '疾风', 'CLAIRE', 3, '灵活游走型干员，擅长侧翼支援与快速转移。'),
        genericOperator('assault', 'veronica', '野火', 'VERONICA', 3, '范围压制型干员，擅长用火力封锁关键通道。'),
        genericOperator('recon', 'luna', '露娜', 'LUNA', 2, '侦察型干员，擅长远程情报获取与标记。'),
        genericOperator('recon', 'hackclaw', '骇爪', 'HACKCLAW', 3, '侦察型干员，擅长信息干扰与近身侦察。'),
        genericOperator('recon', 'silverwing', '银翼', 'SILVERWING', 2, '侦察型干员，提供战场信息与路径支援。'),
        genericOperator('recon', 'nightingale', '夜莺', 'NIGHTINGALE', 3, '侦察型干员，适合观察战场动向与预警。'),
        genericOperator('support', 'roy', '蜂医', 'ROY', 1, '战场医疗支援，为小队提供续航与救援。'),
        genericOperator('support', 'zoya', '蛊', 'ZOYA', 2, '支援型干员，擅长道具辅助与区域控制。'),
        genericOperator('support', 'lina', '蝶', 'LINA', 1, '轻型支援干员，适合跟随推进与补位。'),
        genericOperator('support', 'ying', '影', 'YING', 2, '支援型干员，提供道具辅助与团队增益。'),
        genericOperator('engineer', 'shepherd', '牧羊人', 'SHEPHERD', 2, '工程型干员，擅长布置装置与区域封锁。'),
        genericOperator('engineer', 'sineva', '深蓝', 'SINEVA', 3, '工程型干员，擅长构筑掩体与稳固防线。'),
        genericOperator('engineer', 'uluru', '乌鲁鲁', 'ULURU', 2, '工程型干员，擅长范围封锁与爆破压制。'),
        genericOperator('engineer', 'bit', '比特', 'BIT', 2, '工程型干员，擅长部署装置与信息支援。'),
        genericOperator('engineer', 'fortress', '堡垒', 'FORTRESS', 3, '工程型干员，擅长阵地防守与通道控制。')
    ];

    const LOADOUT_FILTERS = [
        { id: 'all', label: '全部' },
        { id: 'melee', label: '近战突破' },
        { id: 'mid', label: '中近猛攻' }
    ];

    const LOADOUTS = [
        {
            id: 'jin-shen-tu-po',
            name: '近身突破',
            author: 'bbFps',
            applied: '436.2w',
            desc: '急停腰射适配巷战，体验最传统的爆破。',
            tags: ['近战突破', '16 把枪'],
            filter: 'melee',
            packIndex: 5
        },
        {
            id: 'meng-gong-guai-shou',
            name: '猛攻怪兽',
            author: '陈小刀',
            applied: '358.5w',
            desc: '猛攻怪兽，攻防一体的移动炮台。',
            tags: ['中近猛攻', '16 把枪'],
            filter: 'mid',
            packIndex: 0
        },
        {
            id: 'jin-shen-bao-fa',
            name: '近身爆发',
            author: '三角洲老猫',
            applied: '1379.7w',
            desc: '整体以腰射为主，主打近点作战，利用突击干员快速贴脸。',
            tags: ['近战突破', '16 把枪'],
            filter: 'melee',
            packIndex: 3
        }
    ];

    const MAPS = [
        {
            id: 'hangtian',
            name: '航天中转站',
            art: 'art-hangtian',
            callout: '室内包点，中路桥',
            summary: '经典田字形结构地图',
            rec: '推荐中近距离武器',
            points: [
                '中路桥是攻防转换的关键过点，优先争夺视野。',
                '室内包点适合近距离架枪与道具推进。',
                '进攻方需要同时照顾连接与包点入口，避免被交叉火力夹击。'
            ]
        },
        {
            id: 'lanshui',
            name: '蓝水屋电站',
            art: 'art-lanshui',
            callout: '滑索，无中路结构',
            summary: '活用滑索，多观察对岸',
            rec: '推荐中远距离武器',
            points: [
                '滑索提供快速转点路线，使用前先确认对岸枪线。',
                '对岸窗口与高点是常见架枪位，过点前提前预瞄。',
                '包点入口相对狭窄，适合用道具开路后再推进。'
            ]
        },
        {
            id: 'samier',
            name: '萨米尔山庄',
            art: 'art-samier',
            callout: '部分破损，控制中路',
            summary: '室内战斗 + 控制中路 + 炸墙',
            rec: '推荐中远距离武器',
            points: [
                '可破坏墙体能打开新的枪线与进攻路线。',
                '控制中路可以同时牵制两侧包点，减少被逐个击破。',
                '室内交战距离偏近，注意转角、楼梯与高低差。'
            ]
        }
    ];

    const TOPICS = ['guide', 'rules', 'loadouts', 'maps', 'operators'];
    const RULE_SUBS = ['baopo', 'time', 'economy', 'prices', 'keys'];

    const state = {
        wikiTopic: 'demolition',
        topic: 'guide',
        ruleSub: 'baopo',
        homeLoadoutIndex: 0,
        loadoutFilter: 'all',
        operatorRole: 'all',
        currentOpId: null,
        opSwitchOpen: false,
        backStack: []
    };

    let lastFocusedBeforeModal = null;
    let toastTimer = null;

    /* ============================================
       基础工具
       ============================================ */

    const $ = (sel, root) => (root || document).querySelector(sel);
    const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

    function esc(value) {
        return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function starsMarkup(n) {
        let html = '<span class="op-stars" aria-label="难度 ' + n + ' / 5">';
        for (let i = 1; i <= 5; i++) {
            html += '<span class="' + (i <= n ? 'star-on' : 'star-off') + '">★</span>';
        }
        return html + '</span>';
    }

    function showToast(message) {
        const toast = $('#topic-toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('is-visible');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove('is-visible');
        }, 2300);
    }

    function scrollToTopics() {
        const anchor = $('.wiki-topic-bar') || $('#topic-tabs');
        if (!anchor) return;
        const top = anchor.getBoundingClientRect().top + window.pageYOffset - 68;
        window.scrollTo(0, Math.max(0, top));
    }

    function syncHash() {
        let hash;
        if (state.wikiTopic === 'wiki') {
            hash = '#wiki';
        } else if (state.wikiTopic === 'maps') {
            hash = '#wiki/map';
        } else {
            hash = '#' + state.topic;
            if (state.topic === 'rules') hash = '#rules/' + state.ruleSub;
            if (state.topic === 'operators' && state.currentOpId) hash = '#operators/' + state.currentOpId;
        }
        if (window.location.hash !== hash) {
            try {
                window.history.replaceState(null, '', hash);
            } catch (err) {
                window.location.hash = hash;
            }
        }
    }

    function parseHash() {
        const raw = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
        if (!raw) return;
        if (raw === 'wiki') {
            state.wikiTopic = 'wiki';
            return;
        }
        if (raw === 'wiki/map') {
            state.wikiTopic = 'maps';
            return;
        }
        state.wikiTopic = 'demolition';
        const parts = raw.split('/');
        const topic = parts[0];
        const arg = parts[1];
        if (topic === 'rules') {
            state.topic = 'rules';
            if (RULE_SUBS.indexOf(arg) !== -1) state.ruleSub = arg;
        } else if (topic === 'operators') {
            state.topic = 'operators';
            const exists = arg && OPERATORS.some(function (op) { return op.id === arg; });
            state.currentOpId = exists ? arg : null;
        } else if (TOPICS.indexOf(topic) !== -1) {
            state.topic = topic;
        }
    }

    /* ============================================
       L2 游戏百科入口 / L3 内容页签 / 规则子页签
       ============================================ */

    const WIKI_TOPIC_KEYS = ['demolition', 'wiki', 'maps'];

    const TOPIC_LABELS = {
        guide: '新手速通',
        rules: '规则与机制',
        loadouts: '改枪攻略',
        maps: '地图熟图',
        operators: '干员攻略'
    };

    function applyRuleSubUI() {
        $$('.sub-tab').forEach(function (btn) {
            const on = btn.dataset.ruleSub === state.ruleSub;
            btn.classList.toggle('is-active', on);
            btn.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        $$('[data-rule-panel]').forEach(function (panel) {
            const on = panel.dataset.rulePanel === state.ruleSub;
            panel.hidden = !on;
            panel.classList.toggle('is-active', on);
        });
    }

    function applyTopicTabsUI() {
        $$('.topic-tab').forEach(function (btn) {
            const on = btn.dataset.topic === state.topic;
            btn.classList.toggle('is-active', on);
            btn.setAttribute('aria-selected', on ? 'true' : 'false');
        });
    }

    function applyTopicViewsUI() {
        $$('.topic-view[data-view]').forEach(function (view) {
            const on = view.dataset.view === state.topic;
            view.hidden = !on;
            view.classList.toggle('is-active', on);
        });
        if (state.topic === 'rules') applyRuleSubUI();
        if (state.topic === 'operators') renderOperators();
    }

    function renderWikiPlaceholder() {
        const isMaps = state.wikiTopic === 'maps';
        const title = isMaps ? '地图' : 'Wiki';
        const sub = isMaps ? 'MAPS / COMING SOON' : 'WIKI / COMING SOON';
        const kicker = isMaps ? 'MAPS' : 'WIKI';
        const heading = isMaps ? '地图内容筹备中' : 'Wiki 内容筹备中';
        const desc = isMaps
            ? '后续上线的地图资料会收纳在「游戏百科」下，与爆破专区、Wiki 并列。'
            : '后续 Wiki 资料会收纳在「游戏百科」下，与爆破专区、地图并列。';
        const tags = isMaps ? ['点位与路线', '地图机制', '后续上线'] : ['基础资料', '机制说明', '后续上线'];
        const setText = function (id, text) {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };
        setText('wiki-placeholder-title', title);
        setText('wiki-placeholder-sub', sub);
        setText('wiki-placeholder-kicker', kicker);
        setText('wiki-placeholder-heading', heading);
        setText('wiki-placeholder-desc', desc);
        const tagsEl = $('#wiki-placeholder-tags');
        if (tagsEl) {
            tagsEl.innerHTML = tags.map(function (tag) { return '<span class="tp-tag">' + esc(tag) + '</span>'; }).join('');
        }
    }

    function updateTopicBackLink() {
        const backBtn = $('#wiki-topic-back');
        if (!backBtn) return;
        const prev = state.backStack[state.backStack.length - 1];
        const inOperatorDetail = state.topic === 'operators' && !!state.currentOpId;
        if (state.wikiTopic !== 'demolition' || !prev || inOperatorDetail) {
            backBtn.hidden = true;
            return;
        }
        const label = TOPIC_LABELS[prev.topic] || '';
        backBtn.hidden = false;
        backBtn.textContent = '← 返回' + label;
        backBtn.setAttribute('aria-label', '返回' + label);
    }

    function applyMainViewUI() {
        const isDemolition = state.wikiTopic === 'demolition';
        $$('.wiki-topic-tab').forEach(function (btn) {
            const on = btn.dataset.wikiTopic === state.wikiTopic;
            btn.classList.toggle('is-active', on);
            btn.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        const topicTabs = $('#topic-tabs');
        if (topicTabs) topicTabs.hidden = !isDemolition;
        const placeholder = $('#wiki-placeholder');
        if (placeholder) placeholder.hidden = isDemolition;
        if (isDemolition) {
            applyTopicViewsUI();
        } else {
            $$('.topic-view[data-view]').forEach(function (view) {
                view.hidden = true;
                view.classList.remove('is-active');
            });
            renderWikiPlaceholder();
        }
        updateTopicBackLink();
    }

    function setWikiTopic(key) {
        if (WIKI_TOPIC_KEYS.indexOf(key) === -1) return;
        if (state.wikiTopic === key) {
            scrollToTopics();
            return;
        }
        state.wikiTopic = key;
        state.opSwitchOpen = false;
        applyMainViewUI();
        syncHash();
        scrollToTopics();
    }

    function pushViewHistory() {
        const prev = state.backStack[state.backStack.length - 1];
        if (prev && prev.topic === state.topic && prev.ruleSub === state.ruleSub && prev.currentOpId === state.currentOpId) return;
        state.backStack.push({
            topic: state.topic,
            ruleSub: state.ruleSub,
            currentOpId: state.currentOpId
        });
        if (state.backStack.length > 20) state.backStack.shift();
    }

    function goBack() {
        if (state.wikiTopic !== 'demolition' || !state.backStack.length) return;
        const prev = state.backStack.pop();
        state.topic = prev.topic;
        state.ruleSub = prev.ruleSub;
        state.currentOpId = prev.topic === 'operators' ? (prev.currentOpId || null) : null;
        state.opSwitchOpen = false;
        setTopic(state.topic);
        scrollToTopics();
    }

    function setRuleSub(sub, silent) {
        if (RULE_SUBS.indexOf(sub) === -1) return;
        state.ruleSub = sub;
        applyRuleSubUI();
        updateTopicBackLink();
        if (!silent) syncHash();
    }

    function setTopic(topic, opts) {
        if (TOPICS.indexOf(topic) === -1) return;
        state.topic = topic;
        applyTopicTabsUI();
        applyMainViewUI();
        syncHash();
        if (opts && opts.scroll) scrollToTopics();
    }

    function goRules(sub) {
        const targetSub = RULE_SUBS.indexOf(sub) !== -1 ? sub : state.ruleSub;
        if (state.topic !== 'rules') {
            pushViewHistory();
            state.ruleSub = targetSub;
            applyRuleSubUI();
            setTopic('rules');
        } else {
            state.ruleSub = targetSub;
            applyRuleSubUI();
            syncHash();
        }
        scrollToTopics();
    }

    function goTopic(topic) {
        if (TOPICS.indexOf(topic) === -1) return;
        if (topic === state.topic) {
            scrollToTopics();
            return;
        }
        pushViewHistory();
        if (topic === 'operators') {
            state.currentOpId = null;
            state.opSwitchOpen = false;
        }
        setTopic(topic, { scroll: true });
    }

    /* ============================================
       首页 - 背包码速查
       ============================================ */

    function currentHomeLoadout() {
        return LOADOUTS[state.homeLoadoutIndex] || LOADOUTS[0];
    }

    function renderHomeBackpacks() {
        const tabsEl = $('#home-bp-packs');
        if (!tabsEl) return;

        if (!LOADOUTS[state.homeLoadoutIndex]) state.homeLoadoutIndex = 0;

        tabsEl.innerHTML = LOADOUTS.map(function (item, idx) {
            const on = state.homeLoadoutIndex === idx;
            return '<button class="home-bp-pack' + (on ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-home-pack="' + idx + '">' + esc(item.name) + '</button>';
        }).join('');

        const item = currentHomeLoadout();
        const pack = (window.demolitionBackpacks || [])[item.packIndex];

        $('#home-bp-name').textContent = item.name;
        $('#home-bp-desc').textContent = item.desc;
        $('#home-bp-author').textContent = item.author;
        $('#home-bp-avatar').textContent = item.author.charAt(0);
        $('#home-bp-applied').textContent = item.applied;

        const copyBtn = $('#home-bp-copy');
        const previewBtn = $('#home-bp-preview');
        if (copyBtn) copyBtn.setAttribute('data-copy-loadout', String(state.homeLoadoutIndex));
        if (previewBtn) previewBtn.setAttribute('data-preview-loadout', String(state.homeLoadoutIndex));

        const codeEl = $('#home-bp-code');
        if (!pack) {
            codeEl.textContent = '示例数据未加载';
            codeEl.title = '';
            return;
        }

        codeEl.textContent = pack.code;
        codeEl.title = pack.code;
    }

    /* ============================================
       改枪攻略
       ============================================ */

    function renderLoadouts() {
        const chipsEl = $('#loadout-chips');
        const gridEl = $('#loadout-grid');
        if (!chipsEl || !gridEl) return;

        chipsEl.innerHTML = LOADOUT_FILTERS.map(function (f) {
            const count = f.id === 'all' ? LOADOUTS.length : LOADOUTS.filter(function (item) { return item.filter === f.id; }).length;
            return '<button class="chip-btn' + (state.loadoutFilter === f.id ? ' is-active' : '') + '" type="button" data-loadout-filter="' + f.id + '">' + esc(f.label) + ' ' + count + '</button>';
        }).join('');

        const packs = window.demolitionBackpacks || [];
        const rows = LOADOUTS.map(function (item, idx) { return { item: item, idx: idx }; }).filter(function (row) {
            return state.loadoutFilter === 'all' || row.item.filter === state.loadoutFilter;
        });

        if (!rows.length) {
            gridEl.innerHTML = '<div class="tp-empty">该分类暂无流派方案。</div>';
            return;
        }

        gridEl.innerHTML = rows.map(function (row) {
            const item = row.item;
            const pack = packs[item.packIndex];
            return '<article class="loadout-card">' +
                '<div class="loadout-head">' +
                    '<div class="loadout-author"><span class="loadout-avatar" aria-hidden="true">' + esc(item.author.charAt(0)) + '</span><span>' + esc(item.author) + '</span></div>' +
                    '<div class="loadout-applied"><b>' + esc(item.applied) + '</b><i>人已应用</i></div>' +
                '</div>' +
                '<div class="loadout-main">' +
                    '<div class="loadout-thumb" aria-hidden="true"><i></i><span>16</span></div>' +
                    '<div class="loadout-info">' +
                        '<h3>' + esc(item.name) + '</h3>' +
                        '<p class="loadout-desc">' + esc(item.desc) + '</p>' +
                        '<div class="loadout-tags">' + item.tags.map(function (tag) { return '<span class="tp-tag">' + esc(tag) + '</span>'; }).join('') + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="loadout-foot">' +
                    '<button class="tp-btn tp-btn-quiet" type="button" data-preview-loadout="' + row.idx + '">预览</button>' +
                    '<button class="tp-btn tp-btn-primary" type="button" data-copy-loadout="' + row.idx + '"' + (pack ? '' : ' disabled') + '>复制背包码</button>' +
                '</div>' +
            '</article>';
        }).join('');
    }

    function openLoadoutModal(index) {
        const item = LOADOUTS[index];
        const pack = item && (window.demolitionBackpacks || [])[item.packIndex];
        if (!item || !pack) {
            showToast('示例数据未加载');
            return;
        }

        const tiers = [
            { id: 'pistol', label: '手枪', color: 'rgba(255,255,255,.45)' },
            { id: 'standard', label: '标准', color: '#5dade2' },
            { id: 'elite', label: '精锐', color: '#a78bfa' },
            { id: 'special', label: '特种', color: '#f39c12' }
        ];

        const cols = tiers.map(function (tier) {
            const slots = pack.slots.filter(function (slot) { return slot.tier === tier.id; });
            return '<div class="preview-tier-col">' +
                '<div class="preview-tier-head" style="--tier-color:' + tier.color + '"><i></i>' + tier.label +
                    '<span style="margin-left:auto;font-family:Orbitron,monospace;font-size:.56rem;opacity:.4">' + slots.length + '</span>' +
                '</div>' +
                slots.map(function (slot) {
                    return '<div class="preview-tier-row" title="' + esc(slot.name) + '">' +
                        '<span class="preview-tier-name">' + esc(slot.name) + '</span>' +
                        '<span class="preview-tier-points">' + slot.points + '</span>' +
                    '</div>';
                }).join('') +
            '</div>';
        }).join('');

        openModal(
            '<div class="tp-modal-head">' +
                '<div class="tp-modal-kicker">LOADOUT PREVIEW · 16 把枪</div>' +
                '<h3 id="topic-modal-title">' + esc(item.name) + '<span class="tp-modal-author">' + esc(item.author) + '</span></h3>' +
                '<p>' + esc(item.desc) + '</p>' +
            '</div>' +
            '<div class="tp-modal-body"><div class="preview-tier-grid">' + cols + '</div></div>' +
            '<div class="tp-modal-foot">' +
                '<div class="tp-pack-code"><span>背包码</span><code>' + esc(pack.code) + '</code></div>' +
                '<button class="tp-btn tp-btn-primary" type="button" data-copy-code="' + esc(pack.code) + '">复制背包码</button>' +
            '</div>'
        );
    }

    /* ============================================
       地图熟图
       ============================================ */

    function mapArtMarkup(map) {
        return '<span class="map-pin pin-a">A</span>' +
            '<span class="map-pin pin-b">B</span>' +
            '<span class="map-route"></span>' +
            '<span class="map-tag">' + esc(map.name) + '</span>';
    }

    function renderMaps() {
        const grid = $('#map-grid');
        if (!grid) return;
        grid.innerHTML = MAPS.map(function (map) {
            return '<button class="map-card" type="button" data-map-id="' + map.id + '">' +
                '<span class="map-media map-art ' + map.art + '" aria-hidden="true">' + mapArtMarkup(map) + '</span>' +
                '<span class="map-card-body">' +
                    '<span class="map-callout"><span class="map-callout-tag">' + esc(map.callout) + '</span><span class="map-callout-title">' + esc(map.summary) + '</span></span>' +
                    '<span class="map-rec">' + esc(map.rec) + '</span>' +
                    '<span class="map-card-foot"><span>点位要点 · ' + map.points.length + ' 条</span><em>查看详情 →</em></span>' +
                '</span>' +
            '</button>';
        }).join('');
    }

    function openMapModal(mapId) {
        const map = MAPS.filter(function (item) { return item.id === mapId; })[0];
        if (!map) return;
        openModal(
            '<div class="tp-modal-head">' +
                '<div class="tp-modal-kicker">MAP INTEL</div>' +
                '<h3 id="topic-modal-title">' + esc(map.name) + '</h3>' +
                '<p>' + esc(map.callout) + ' · ' + esc(map.summary) + '</p>' +
            '</div>' +
            '<div class="tp-modal-body">' +
                '<div class="map-modal-art map-art ' + map.art + '">' + mapArtMarkup(map) + '</div>' +
                '<div class="map-point-list">' + map.points.map(function (point) { return '<div class="map-point">' + esc(point) + '</div>'; }).join('') + '</div>' +
                '<div class="map-modal-recs"><span class="tp-tag">' + esc(map.rec) + '</span><span>演示要点，正式点位以游戏内地图为准。</span></div>' +
            '</div>'
        );
    }

    /* ============================================
       干员攻略
       ============================================ */

    function roleStyle(meta) {
        return '--role:' + meta.color + ';--role-soft:' + meta.soft + ';--role-border:' + meta.border;
    }

    function opCardMarkup(op, index) {
        const meta = ROLE_META[op.role];
        return '<button class="op-card" type="button" data-op-id="' + op.id + '" style="' + roleStyle(meta) + '" aria-label="' + esc(op.name) + '，' + meta.name + '，难度 ' + op.diff + ' / 5">' +
            '<span class="op-portrait">' +
                '<span class="op-index">' + String(index + 1).padStart(2, '0') + '</span>' +
                '<span class="op-monogram" aria-hidden="true">' + esc(op.en.charAt(0)) + '</span>' +
                '<span class="op-card-bottom">' +
                    '<span><span class="op-name-cn">' + esc(op.name) + '</span><span class="op-name-en">' + esc(op.en) + '</span></span>' +
                    '<span class="op-role-glyph">' + ROLE_ICONS[op.role] + '</span>' +
                '</span>' +
            '</span>' +
            '<span class="op-meta"><span>难度</span>' + starsMarkup(op.diff) + '</span>' +
        '</button>';
    }

    function renderOperatorList() {
        const tabsEl = $('#op-role-tabs');
        const groupsEl = $('#op-groups');
        if (!tabsEl || !groupsEl) return;

        const tabs = [{ id: 'all', name: '全部', count: OPERATORS.length, icon: ROLE_ICONS.all }].concat(ROLE_ORDER.map(function (role) {
            const meta = ROLE_META[role];
            return { id: role, name: meta.name, count: OPERATORS.filter(function (op) { return op.role === role; }).length, icon: ROLE_ICONS[role] };
        }));

        tabsEl.innerHTML = tabs.map(function (tab) {
            return '<button class="role-tab' + (state.operatorRole === tab.id ? ' is-active' : '') + '" type="button" data-role-filter="' + tab.id + '">' +
                tab.icon + '<span>' + tab.name + '</span><span class="role-count">' + tab.count + '</span>' +
            '</button>';
        }).join('');

        const roles = ROLE_ORDER.filter(function (role) {
            return state.operatorRole === 'all' || role === state.operatorRole;
        });

        groupsEl.innerHTML = roles.map(function (role) {
            const meta = ROLE_META[role];
            const ops = OPERATORS.map(function (op, idx) { return { op: op, idx: idx }; }).filter(function (row) { return row.op.role === role; });
            if (!ops.length) return '';
            return '<section class="op-group" style="--role:' + meta.color + ';--role-soft:' + meta.soft + '">' +
                '<div class="op-group-head">' +
                    '<span class="op-group-icon">' + ROLE_ICONS[role] + '</span>' +
                    '<h3>' + meta.name + '</h3>' +
                    '<span class="op-group-count">' + String(ops.length).padStart(2, '0') + '</span>' +
                    '<span class="op-group-line"></span>' +
                '</div>' +
                '<div class="op-grid">' + ops.map(function (row) { return opCardMarkup(row.op, row.idx); }).join('') + '</div>' +
            '</section>';
        }).join('');
    }

    function skillMarkup(skill) {
        const cost = skill.cost !== null && skill.cost !== undefined
            ? '<span class="op-skill-cost"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><circle cx="6" cy="6" r="4.6"/><path d="M6 3.4v5.2M4.2 4.7h3.6M4.2 6.4h3.6"/></svg>' + esc(skill.cost) + '</span>'
            : '';
        return '<div class="op-skill">' +
            '<span class="op-skill-icon" aria-hidden="true">' + esc(skill.icon) + '</span>' +
            '<div class="op-skill-main">' +
                '<div class="op-skill-title-row"><span class="op-skill-name">' + esc(skill.name) + '</span>' + cost + '</div>' +
                '<p class="op-skill-desc">' + esc(skill.desc) + '</p>' +
            '</div>' +
        '</div>';
    }

    function opSwitchMenuMarkup(current) {
        return '<div class="op-switch-menu" id="op-switch-menu" role="menu"' + (state.opSwitchOpen ? '' : ' hidden') + '>' +
            ROLE_ORDER.map(function (role) {
                const meta = ROLE_META[role];
                const ops = OPERATORS.filter(function (op) { return op.role === role; });
                return '<div class="op-switch-group" style="--role:' + meta.color + '">' +
                    '<div class="op-switch-group-title"><i></i>' + meta.name + ' · ' + ops.length + '</div>' +
                    '<div class="op-switch-items">' + ops.map(function (op) {
                        return '<button class="op-switch-item' + (op.id === current.id ? ' is-current' : '') + '" type="button" role="menuitem" data-op-pick="' + op.id + '"><i></i>' + esc(op.name) + '</button>';
                    }).join('') + '</div>' +
                '</div>';
            }).join('') +
        '</div>';
    }

    function renderOperatorDetail() {
        const detailEl = $('#op-detail-state');
        if (!detailEl) return;
        const op = OPERATORS.filter(function (item) { return item.id === state.currentOpId; })[0];
        if (!op) {
            state.currentOpId = null;
            renderOperators();
            return;
        }
        const meta = ROLE_META[op.role];
        detailEl.setAttribute('style', roleStyle(meta));

        detailEl.innerHTML =
            '<div class="op-detail-nav">' +
                '<button class="tp-back-btn" type="button" data-op-back>← 返回干员列表</button>' +
                '<div class="op-switch-wrap">' +
                    '<button class="tp-btn tp-btn-ghost op-switch-btn" id="op-switch-btn" type="button" data-op-switch aria-haspopup="menu" aria-expanded="' + (state.opSwitchOpen ? 'true' : 'false') + '" aria-controls="op-switch-menu">切换干员 ▾</button>' +
                    opSwitchMenuMarkup(op) +
                '</div>' +
            '</div>' +
            '<div class="op-detail-hero">' +
                '<div class="op-detail-portrait" aria-hidden="true">' +
                    '<span class="op-detail-monogram">' + esc(op.en.charAt(0)) + '</span>' +
                    '<span class="op-detail-portrait-label"><b>' + esc(op.en) + '</b><span>' + esc(meta.name) + '</span></span>' +
                '</div>' +
                '<div class="op-detail-info">' +
                    '<div class="op-detail-title-row">' +
                        '<h2>' + esc(op.name) + '</h2>' +
                        '<span class="role-tag">' + meta.name + '</span>' +
                        '<span class="op-detail-en">' + esc(op.en) + '</span>' +
                    '</div>' +
                    '<p class="op-detail-tagline">' + esc(op.tagline) + '</p>' +
                    '<div class="op-detail-meta">' +
                        '<span>难度' + starsMarkup(op.diff) + '</span>' +
                        '<span>定位<b>' + meta.name + '</b></span>' +
                        '<span>版本<b>演示数据</b></span>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            '<div class="op-detail-grid">' +
                '<section class="tp-block">' +
                    '<div class="tp-block-head"><span class="tp-block-title">技能解析</span><small>SKILLS</small></div>' +
                    '<div class="tp-block-body"><div class="op-skill-list">' + op.skills.map(skillMarkup).join('') + '</div></div>' +
                '</section>' +
                '<div class="op-side-col">' +
                    '<section class="tp-block">' +
                        '<div class="tp-block-head"><span class="tp-block-title">核心打法</span><small>CORE</small></div>' +
                        '<div class="tp-block-body"><p class="op-core-text">' + esc(op.core) + '</p></div>' +
                    '</section>' +
                    '<section class="tp-block">' +
                        '<div class="tp-block-head"><span class="tp-block-title">分阶段爆破打法</span><small>PHASES</small></div>' +
                        '<div class="tp-block-body"><div class="phase-list">' +
                            op.phases.map(function (phase) {
                                return '<div class="phase-row">' +
                                    '<span class="phase-tag is-' + phase.key + '">' + esc(phase.label) + '</span>' +
                                    '<span class="phase-text">' + esc(phase.text) + '</span>' +
                                '</div>';
                            }).join('') +
                        '</div></div>' +
                    '</section>' +
                '</div>' +
            '</div>' +
            '<div class="tp-footnote">' + (op.id === 'redwolf'
                ? '红狼的技能与打法内容来自参考截图；技能消耗与版本口径以正式数据为准。'
                : '演示占位内容：该干员的技能、核心打法与分阶段思路待接入正式数据。') + '</div>';
    }

    function renderOperators() {
        const listEl = $('#op-list-state');
        const detailEl = $('#op-detail-state');
        if (!listEl || !detailEl) return;
        if (state.currentOpId) {
            listEl.hidden = true;
            detailEl.hidden = false;
            renderOperatorDetail();
        } else {
            listEl.hidden = false;
            detailEl.hidden = true;
            renderOperatorList();
        }
    }

    function openOperatorDetail(id) {
        const exists = OPERATORS.some(function (op) { return op.id === id; });
        if (!exists) return;
        state.currentOpId = id;
        state.opSwitchOpen = false;
        renderOperators();
        updateTopicBackLink();
        syncHash();
        scrollToTopics();
    }

    function closeOperatorDetail() {
        state.currentOpId = null;
        state.opSwitchOpen = false;
        renderOperators();
        updateTopicBackLink();
        syncHash();
        scrollToTopics();
    }

    function toggleSwitchMenu() {
        state.opSwitchOpen = !state.opSwitchOpen;
        const menu = $('#op-switch-menu');
        const btn = $('#op-switch-btn');
        if (menu) menu.hidden = !state.opSwitchOpen;
        if (btn) btn.setAttribute('aria-expanded', state.opSwitchOpen ? 'true' : 'false');
    }

    function closeSwitchMenu() {
        if (!state.opSwitchOpen) return;
        state.opSwitchOpen = false;
        const menu = $('#op-switch-menu');
        const btn = $('#op-switch-btn');
        if (menu) menu.hidden = true;
        if (btn) btn.setAttribute('aria-expanded', 'false');
    }

    /* ============================================
       弹窗 / 复制 / Toast
       ============================================ */

    function openModal(html) {
        const overlay = $('#topic-modal-overlay');
        const content = $('#topic-modal-content');
        const closeBtn = $('#topic-modal-close');
        if (!overlay || !content) return;
        lastFocusedBeforeModal = document.activeElement;
        content.innerHTML = html;
        overlay.hidden = false;
        document.body.classList.add('modal-open');
        if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
        const overlay = $('#topic-modal-overlay');
        const content = $('#topic-modal-content');
        if (!overlay || overlay.hidden) return;
        overlay.hidden = true;
        if (content) content.innerHTML = '';
        document.body.classList.remove('modal-open');
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
            lastFocusedBeforeModal.focus();
        }
        lastFocusedBeforeModal = null;
    }

    function fallbackCopy(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '-1000px';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        } catch (err) {
            ok = false;
        }
        document.body.removeChild(textarea);
        return ok;
    }

    function copyText(text, okMessage) {
        const done = function () { showToast(okMessage); };
        const fail = function () { showToast('复制失败，请手动复制背包码'); };
        if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(done).catch(function () {
                if (fallbackCopy(text)) done(); else fail();
            });
        } else if (fallbackCopy(text)) {
            done();
        } else {
            fail();
        }
    }

    /* ============================================
       事件绑定
       ============================================ */

    function bindEvents() {
        $$('.wiki-topic-tab').forEach(function (btn) {
            btn.addEventListener('click', function () {
                setWikiTopic(btn.dataset.wikiTopic);
            });
        });

        $$('.topic-tab').forEach(function (btn) {
            btn.addEventListener('click', function () {
                goTopic(btn.dataset.topic);
            });
        });

        $$('.sub-tab').forEach(function (btn) {
            btn.addEventListener('click', function () {
                setRuleSub(btn.dataset.ruleSub);
            });
        });

        const topicBack = $('#wiki-topic-back');
        if (topicBack) {
            topicBack.addEventListener('click', goBack);
        }

        const roleTabs = $('#op-role-tabs');
        if (roleTabs) {
            roleTabs.addEventListener('click', function (e) {
                const btn = e.target.closest('[data-role-filter]');
                if (!btn) return;
                state.operatorRole = btn.dataset.roleFilter;
                renderOperatorList();
            });
        }

        const opGroups = $('#op-groups');
        if (opGroups) {
            opGroups.addEventListener('click', function (e) {
                const card = e.target.closest('[data-op-id]');
                if (!card) return;
                openOperatorDetail(card.dataset.opId);
            });
        }

        const opDetail = $('#op-detail-state');
        if (opDetail) {
            opDetail.addEventListener('click', function (e) {
                if (e.target.closest('[data-op-back]')) {
                    closeOperatorDetail();
                    return;
                }
                if (e.target.closest('[data-op-switch]')) {
                    toggleSwitchMenu();
                    return;
                }
                const pick = e.target.closest('[data-op-pick]');
                if (pick) openOperatorDetail(pick.dataset.opPick);
            });
        }

        const modalClose = $('#topic-modal-close');
        if (modalClose) modalClose.addEventListener('click', closeModal);
        const modalOverlay = $('#topic-modal-overlay');
        if (modalOverlay) {
            modalOverlay.addEventListener('click', function (e) {
                if (e.target === modalOverlay) closeModal();
            });
        }

        document.addEventListener('click', function (e) {
            const gotoSub = e.target.closest('[data-goto-subtab]');
            if (gotoSub) {
                goRules(gotoSub.dataset.gotoSubtab);
                return;
            }
            const gotoTopic = e.target.closest('[data-goto-topic]');
            if (gotoTopic) {
                goTopic(gotoTopic.dataset.gotoTopic);
                return;
            }
            const videoPlay = e.target.closest('[data-video-play]');
            if (videoPlay) {
                showToast('视频素材待接入，接入后在此播放');
                return;
            }
            const loadoutFilter = e.target.closest('[data-loadout-filter]');
            if (loadoutFilter) {
                state.loadoutFilter = loadoutFilter.dataset.loadoutFilter;
                renderLoadouts();
                return;
            }
            const homePack = e.target.closest('[data-home-pack]');
            if (homePack) {
                state.homeLoadoutIndex = Number(homePack.dataset.homePack);
                renderHomeBackpacks();
                return;
            }
            const previewLoadout = e.target.closest('[data-preview-loadout]');
            if (previewLoadout) {
                openLoadoutModal(Number(previewLoadout.dataset.previewLoadout));
                return;
            }
            const copyLoadout = e.target.closest('[data-copy-loadout]');
            if (copyLoadout) {
                const item = LOADOUTS[Number(copyLoadout.dataset.copyLoadout)];
                const pack = item && (window.demolitionBackpacks || [])[item.packIndex];
                if (pack) copyText(pack.code, '已复制背包码：' + pack.code);
                else showToast('示例数据未加载');
                return;
            }
            const copyCode = e.target.closest('[data-copy-code]');
            if (copyCode) {
                const copyLabel = copyCode.dataset.copyLabel || '背包码';
                copyText(copyCode.dataset.copyCode, '已复制' + copyLabel + '：' + copyCode.dataset.copyCode);
                return;
            }
            const mapCard = e.target.closest('[data-map-id]');
            if (mapCard) {
                openMapModal(mapCard.dataset.mapId);
                return;
            }
            const priceCat = e.target.closest('[data-price-cat]');
            if (priceCat) {
                const cat = priceCat.dataset.priceCat;
                $$('[data-price-cat]').forEach(function (btn) {
                    btn.classList.toggle('is-active', btn === priceCat);
                });
                $$('.price-table .price-row[data-cat]').forEach(function (row) {
                    row.hidden = !(cat === 'all' || row.dataset.cat === cat);
                });
                return;
            }
            const keyCat = e.target.closest('[data-key-cat]');
            if (keyCat) {
                const cat = keyCat.dataset.keyCat;
                $$('[data-key-cat]').forEach(function (btn) {
                    btn.classList.toggle('is-active', btn === keyCat);
                });
                $$('.keys-grid .key-item').forEach(function (item) {
                    item.hidden = !(cat === 'all' || item.dataset.cat === cat);
                });
                return;
            }
            if (e.target.closest('#desktop-login-btn')) {
                showToast('登录流程沿用原网页，本原型未接入');
                return;
            }
            if (state.opSwitchOpen && !e.target.closest('.op-switch-wrap')) {
                closeSwitchMenu();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape') return;
            const overlay = $('#topic-modal-overlay');
            if (overlay && !overlay.hidden) {
                closeModal();
                return;
            }
            closeSwitchMenu();
        });

        window.addEventListener('hashchange', function () {
            state.currentOpId = null;
            state.opSwitchOpen = false;
            state.backStack = [];
            parseHash();
            setTopic(state.topic);
        });
    }

    function init() {
        renderHomeBackpacks();
        renderLoadouts();
        renderMaps();
        renderOperators();
        parseHash();
        bindEvents();
        setTopic(state.topic);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
