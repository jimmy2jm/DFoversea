/**
 * 我的数据 · 能力增强模块静态数据（演示 / mock）
 * 说明：数值均为模拟数据；新增维度由本文件提供，后续接口就绪后按同结构替换。
 */
(function () {
    'use strict';

    window.MyDataAbilityData = {
        assets: {
            opCodes: {
                '威龙': 'D-WOLF',
                '骇爪': 'HACK',
                '露娜': 'LUNA',
                '蜂医': 'STINGER',
                '牧羊人': 'SHEP',
                '红狼': 'WOLF',
                '暗刃': 'BLADE'
            },
            guns: {
                'K416': './images/weapons/k416.webp',
                'M4A1': './images/weapons/m4a1.webp',
                'Vector': './images/weapons/vector.webp',
                'AS Val': './images/weapons/as-val.webp',
                'PKM': './images/weapons/pkm.png',
                'M700': './images/weapons/m700.webp',
                'SR-25': './images/weapons/sr-25.webp',
                'AKM': './images/weapons/akm.webp',
                'MP5': './images/weapons/mp5.webp',
                'AWM': './images/weapons/awm.webp'
            }
        },

        modes: {
            fenghuo: {
                radar: [
                    { name: '战斗', recent: 78, avg: 72, labelR: '78', labelA: '72', desc: '综合场均击败、伤害与正面交战效率' },
                    { name: '财富', recent: 96, avg: 88, labelR: '96', labelA: '88', desc: '综合带出总价值、净收益与赚损比表现' },
                    { name: '生存', recent: 74, avg: 79, labelR: '74', labelA: '79', desc: '综合撤离率、存活时长与承伤控制' },
                    { name: '合作', recent: 70, avg: 66, labelR: '70', labelA: '66', desc: '综合救助、复活队友与带出队友装备价值' },
                    { name: '探索', recent: 81, avg: 72, labelR: '81', labelA: '72', desc: '综合高价值点位搜索、破译与任务完成度' }
                ],
                mapCols: [
                    { key: 'name', label: '地图' },
                    { key: 'matches', label: '对局数' },
                    { key: 'profit', label: '净收益', format: 'profit' },
                    { key: 'extract', label: '撤离率', suffix: '%' },
                    { key: 'kd', label: '战损比' },
                    { key: 'pl', label: '赚损比' }
                ],
                mapRows: [
                    { name: '长弓溪谷', diff: '普通', x: 23, y: 28, matches: 86, profit: 8400, profitText: '+8.4M', pos: true, extract: 48.8, kd: 1.48, pl: 1.48 },
                    { name: '零号大坝', diff: '机密', x: 73, y: 26, matches: 212, profit: 37200, profitText: '+37.2M', pos: true, extract: 51.6, kd: 1.92, pl: 1.92 },
                    { name: '巴克什', diff: '普通', x: 18, y: 69, matches: 31, profit: 1600, profitText: '+1.6M', pos: true, extract: 41.9, kd: 1.21, pl: 1.05 },
                    { name: '潮汐监狱', diff: '绝密', x: 49, y: 73, matches: 17, profit: -786, profitText: '-786K', neg: true, extract: 11.8, kd: 0.72, pl: 0.12 },
                    { name: '航天基地', diff: '绝密', x: 84, y: 66, matches: 42, profit: -2100, profitText: '-2.1M', neg: true, extract: 18.2, kd: 0.85, pl: 0.58 }
                ],
                opCols: [
                    { key: 'name', label: '干员' },
                    { key: 'matches', label: '战局数' },
                    { key: 'extract', label: '撤离率', suffix: '%' },
                    { key: 'profit', label: '净收益', format: 'profit' },
                    { key: 'kd', label: '战损比' }
                ],
                opRows: [
                    { name: '威龙', role: '突击', matches: 526, extract: 42.6, profit: 18600, profitText: '+18.6M', pos: true, kd: 2.48 },
                    { name: '骇爪', role: '侦查', matches: 344, extract: 39.1, profit: 9800, profitText: '+9.8M', pos: true, kd: 2.15 },
                    { name: '露娜', role: '侦查', matches: 218, extract: 46.3, profit: 7200, profitText: '+7.2M', pos: true, kd: 2.62 },
                    { name: '蜂医', role: '支援', matches: 156, extract: 52.8, profit: 4100, profitText: '+4.1M', pos: true, kd: 1.72 },
                    { name: '牧羊人', role: '工程', matches: 92, extract: 36.9, profit: -640, profitText: '-640K', neg: true, kd: 1.54 }
                ],
                gunCols: [
                    { key: 'name', label: '枪械' },
                    { key: 'matches', label: '场次' },
                    { key: 'kills', label: '击杀数' },
                    { key: 'acc', label: '命中率', suffix: '%' },
                    { key: 'avgKills', label: '场均击败' },
                    { key: 'rate', label: '撤离率', suffix: '%' },
                    { key: 'avgLoot', label: '场均带出', format: 'compact' }
                ],
                gunRows: [
                    { name: 'K416', type: '突击步枪', matches: 286, kills: 1284, acc: 34.2, avgKills: 4.49, rate: 43.8, avgLoot: 512000 },
                    { name: 'M4A1', type: '突击步枪', matches: 212, kills: 936, acc: 31.8, avgKills: 4.42, rate: 47.2, avgLoot: 468000 },
                    { name: 'Vector', type: '冲锋枪', matches: 164, kills: 692, acc: 29.5, avgKills: 4.22, rate: 40.2, avgLoot: 386000 },
                    { name: 'AS Val', type: '突击步枪', matches: 108, kills: 498, acc: 36.1, avgKills: 4.61, rate: 41.7, avgLoot: 402000 },
                    { name: 'M700', type: '狙击枪', matches: 74, kills: 268, acc: 48.6, avgKills: 3.62, rate: 44.6, avgLoot: 264000 }
                ]
            },

            zhanchang: {
                radar: [
                    { name: '进攻', recent: 84, avg: 78, labelR: '84', labelA: '78', desc: '综合每分钟击败、突破与压制能力' },
                    { name: '得分', recent: 88, avg: 80, labelR: '88', labelA: '80', desc: '综合分均得分（SPM）与场均贡献分' },
                    { name: '生存', recent: 69, avg: 72, labelR: '69', labelA: '72', desc: '综合战损比（KD）与连续存活表现' },
                    { name: '占点', recent: 76, avg: 71, labelR: '76', labelA: '71', desc: '综合据点占领、防守与目标推进贡献' },
                    { name: '支援', recent: 74, avg: 68, labelR: '74', labelA: '68', desc: '综合救援、补给、侦查与载具协同' }
                ],
                mapCols: [
                    { key: 'name', label: '战场地图' },
                    { key: 'matches', label: '场次' },
                    { key: 'winRate', label: '胜率', suffix: '%' },
                    { key: 'avgScore', label: '场均得分', format: 'number' }
                ],
                mapRows: [
                    { name: '攀升', diff: '攻防', x: 24, y: 28, matches: 138, winRate: 71.7, avgScore: 19840 },
                    { name: '临界点', diff: '攻防', x: 72, y: 28, matches: 112, winRate: 67.9, avgScore: 18620 },
                    { name: '风暴眼', diff: '占领', x: 22, y: 70, matches: 98, winRate: 69.4, avgScore: 19100 },
                    { name: '贯穿', diff: '占领', x: 52, y: 72, matches: 94, winRate: 63.8, avgScore: 17240 },
                    { name: '堑壕战', diff: '闪击', x: 82, y: 66, matches: 84, winRate: 46.5, avgScore: 15980, neg: true }
                ],
                opCols: [
                    { key: 'name', label: '干员' },
                    { key: 'matches', label: '场次' },
                    { key: 'winRate', label: '胜率', suffix: '%' },
                    { key: 'avgScore', label: '场均得分', format: 'number' }
                ],
                opRows: [
                    { name: '红狼', role: '突击', matches: 188, avgScore: 19650, winRate: 72.3 },
                    { name: '威龙', role: '突击', matches: 144, avgScore: 18420, winRate: 66.7 },
                    { name: '蜂医', role: '支援', matches: 96, avgScore: 21340, winRate: 70.8 },
                    { name: '露娜', role: '侦查', matches: 62, avgScore: 17120, winRate: 64.5 },
                    { name: '牧羊人', role: '工程', matches: 36, avgScore: 16480, winRate: 61.1 }
                ],
                gunCols: [
                    { key: 'name', label: '枪械' },
                    { key: 'matches', label: '场次' },
                    { key: 'kills', label: '击杀数', format: 'number' },
                    { key: 'acc', label: '命中率', suffix: '%' },
                    { key: 'rate', label: '胜率', suffix: '%' }
                ],
                gunRows: [
                    { name: 'M4A1', type: '突击步枪', matches: 176, kills: 4328, acc: 31.4, rate: 70.5 },
                    { name: 'K416', type: '突击步枪', matches: 132, kills: 3010, acc: 33.1, rate: 68.2 },
                    { name: 'PKM', type: '机枪', matches: 86, kills: 1840, acc: 26.8, rate: 66.3 },
                    { name: 'SR-25', type: '射手步枪', matches: 74, kills: 1420, acc: 41.2, rate: 67.6 }
                ]
            },

            baopo: {
                radar: [
                    { name: '回合击杀', recent: 78, avg: 68, labelR: '0.88', labelA: '0.76', desc: '平均每回合击败敌方干员数（KPR）' },
                    { name: '有效贡献', recent: 82, avg: 74, labelR: '78.4%', labelA: '74.2%', desc: '击杀、助攻、存活或换人回合占比（KAST）' },
                    { name: '场均首杀', recent: 74, avg: 62, labelR: '2.1', labelA: '1.86', desc: '每场对局拿到回合首个击败的平均次数' },
                    { name: '回合伤害', recent: 86, avg: 79, labelR: '172', labelA: '158', desc: '平均每回合对敌方造成的总伤害（ADR）' },
                    { name: '多杀率', recent: 72, avg: 66, labelR: '24.6%', labelA: '21.8%', desc: '单回合完成双杀及以上的回合占比' }
                ],
                hitParts: [
                    { part: '头部', pct: 34.6, count: 428, head: true },
                    { part: '胸部', pct: 41.2, count: 510 },
                    { part: '腹部', pct: 12.8, count: 158 },
                    { part: '手臂', pct: 7.4, count: 92 },
                    { part: '腿部', pct: 4.0, count: 50 }
                ],
                baopoExtra: [
                    { k: '场均评分', v: '187' },
                    { k: 'MVP / SVP', v: '19 / 11' },
                    { k: '安放 / 拆除', v: '94 / 38' },
                    { k: '双/三/四杀', v: '62 / 14 / 3' }
                ],
                mapCols: [
                    { key: 'name', label: '爆破地图' },
                    { key: 'matches', label: '场次' },
                    { key: 'winRate', label: '总胜率', suffix: '%' },
                    { key: 'atkRate', label: '进攻胜率', suffix: '%' },
                    { key: 'defRate', label: '防守胜率', suffix: '%' }
                ],
                mapRows: [
                    { name: '零号大坝·爆破', diff: '防守优势', x: 26, y: 30, matches: 48, winRate: 60.4, atkRate: 56.2, defRate: 64.5 },
                    { name: '巴克什·古城', diff: '防守优势', x: 74, y: 30, matches: 42, winRate: 54.8, atkRate: 52.1, defRate: 57.4 },
                    { name: '航天发射场', diff: '进攻优势', x: 30, y: 70, matches: 34, winRate: 48.2, atkRate: 54.0, defRate: 42.4, neg: true },
                    { name: '黑潮港口', diff: '防守优势', x: 72, y: 68, matches: 24, winRate: 58.3, atkRate: 55.5, defRate: 61.1 }
                ],
                opCols: [
                    { key: 'name', label: '干员' },
                    { key: 'matches', label: '场次' },
                    { key: 'winRate', label: '胜率', suffix: '%' },
                    { key: 'kd', label: 'KD' },
                    { key: 'adr', label: '回合伤害' }
                ],
                opRows: [
                    { name: '骇爪', role: '侦查', matches: 58, winRate: 60.3, kd: 1.52, adr: 166.2 },
                    { name: '威龙', role: '突击', matches: 46, winRate: 54.3, kd: 1.38, adr: 158.4 },
                    { name: '露娜', role: '侦查', matches: 28, winRate: 57.1, kd: 1.41, adr: 151.0 },
                    { name: '蜂医', role: '支援', matches: 16, winRate: 50.0, kd: 1.18, adr: 136.5 }
                ],
                gunCols: [
                    { key: 'name', label: '枪械' },
                    { key: 'matches', label: '场次' },
                    { key: 'kills', label: '击杀数' },
                    { key: 'acc', label: '命中率', suffix: '%' },
                    { key: 'headshot', label: '爆头率', suffix: '%' },
                    { key: 'rate', label: '胜率', suffix: '%' }
                ],
                gunRows: [
                    { name: 'AKM', type: '突击步枪', matches: 64, kills: 742, acc: 38.4, headshot: 32.5, rate: 59.4 },
                    { name: 'K416', type: '突击步枪', matches: 52, kills: 584, acc: 33.1, headshot: 28.4, rate: 55.8 },
                    { name: 'MP5', type: '冲锋枪', matches: 30, kills: 298, acc: 30.2, headshot: 24.8, rate: 53.3 },
                    { name: 'AWM', type: '狙击枪', matches: 22, kills: 246, acc: 52.0, headshot: 46.2, rate: 63.6 }
                ]
            }
        }
    };
})();
