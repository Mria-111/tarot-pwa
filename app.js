const spreads = {
  daily: [
    { id: 'one', name: '一张牌指引', positions: ['今日能量'], hint: '适合快速看清当下最需要留意的主题。' },
    { id: 'three', name: '晨午晚三牌', positions: ['早晨', '白天', '夜晚'], hint: '适合观察一天中能量的流动。' }
  ],
  love: [
    { id: 'three', name: '关系三牌', positions: ['你的状态', '对方状态', '关系走向'], hint: '适合观察双方位置和短期发展。' },
    { id: 'cross', name: '关系十字', positions: ['现状', '阻碍', '内在需求', '外在行动', '建议'], hint: '适合拆解关系里的卡点和可行动方向。' }
  ],
  career: [
    { id: 'three', name: '事业三牌', positions: ['现状', '挑战', '建议'], hint: '适合工作、项目、求职的快速判断。' },
    { id: 'path', name: '路径牌阵', positions: ['资源', '风险', '短期行动', '长期趋势'], hint: '适合看职业路径和下一步策略。' }
  ],
  choice: [
    { id: 'choice', name: '二择一', positions: ['选择 A 的机会', '选择 A 的代价', '选择 B 的机会', '选择 B 的代价', '核心建议'], hint: '适合两个选项之间的权衡。' },
    { id: 'three', name: '决策三牌', positions: ['真正问题', '隐藏因素', '行动建议'], hint: '适合还没完全看清问题结构的时候。' }
  ],
  self: [
    { id: 'mirror', name: '自我镜像', positions: ['表层状态', '深层需求', '正在学习的课题'], hint: '适合整理情绪、能量和内在动机。' },
    { id: 'cross', name: '自我十字', positions: ['当下', '阻碍', '优势', '盲点', '建议'], hint: '适合做一次更完整的自我扫描。' }
  ]
};

const deck = [
  ['愚者', '开始、冒险、信任直觉', '鲁莽、准备不足、逃避责任'], ['魔术师', '资源整合、行动力、表达', '空有想法、操控、能量分散'], ['女祭司', '直觉、隐秘、等待', '信息不明、压抑感受、误读信号'], ['皇后', '滋养、丰盛、关系温度', '过度付出、依赖舒适区、边界模糊'], ['皇帝', '秩序、掌控、建立规则', '僵硬、控制欲、缺乏弹性'], ['教皇', '传统、承诺、学习系统', '被规则困住、从众、信念松动'], ['恋人', '选择、吸引、价值一致', '摇摆、诱惑、价值冲突'], ['战车', '推进、胜利、意志统一', '失控、急躁、方向分裂'], ['力量', '温柔的控制、耐心、韧性', '压抑、内耗、信心不足'], ['隐士', '独处、洞察、深度思考', '孤立、过度退缩、拒绝交流'], ['命运之轮', '转机、周期、外部变化', '停滞、抗拒变化、运气波动'], ['正义', '公平、因果、清晰判断', '偏见、失衡、逃避后果'], ['倒吊人', '暂停、换角度、牺牲', '卡住、无谓等待、受害者心态'], ['死神', '结束、转化、清场', '不愿放手、拖延改变、旧模式复燃'], ['节制', '调和、修复、长期主义', '失衡、急于求成、能量混乱'], ['恶魔', '欲望、执念、现实束缚', '松绑、看见成瘾模式、摆脱控制'], ['塔', '突变、真相爆破、结构重建', '害怕崩塌、延迟危机、强撑旧秩序'], ['星星', '希望、疗愈、远景', '失望、理想感下降、需要重新校准'], ['月亮', '潜意识、暧昧、不确定', '迷雾散去、恐惧显形、直觉恢复'], ['太阳', '明朗、成功、生命力', '快乐受阻、过度乐观、表达不畅'], ['审判', '召唤、复盘、重要决定', '迟疑、自我否定、不愿面对结论'], ['世界', '完成、整合、阶段圆满', '临门一脚、未收尾、格局受限'],
  ['权杖一','新热情、启动','热情不足、启动受阻'], ['权杖二','规划、观望','犹豫、眼高手低'], ['权杖三','扩展、等待成果','延迟、视野受限'], ['权杖四','稳定、庆祝、归属','基础不稳、表面和谐'], ['权杖五','竞争、摩擦','内耗、冲突升级'], ['权杖六','认可、胜利','虚荣、认可不足'], ['权杖七','防守、坚持','疲惫、立场动摇'], ['权杖八','快速推进、消息','延误、节奏过快'], ['权杖九','戒备、韧性','过度防御、心累'], ['权杖十','负担、压力','卸责、过载'], ['权杖侍从','探索、好奇','三分钟热度'], ['权杖骑士','冲劲、冒险','冲动、不稳定'], ['权杖王后','魅力、自信','嫉妒、情绪化'], ['权杖国王','领导、愿景','独断、控制欲'],
  ['圣杯一','情感开启、喜欢','情感堵塞、错过'], ['圣杯二','互相吸引、连接','失衡、误会'], ['圣杯三','朋友、庆祝','暧昧混乱、过度社交'], ['圣杯四','冷淡、审视','重新看见机会'], ['圣杯五','失落、遗憾','放下、接受'], ['圣杯六','旧情、回忆、温柔','沉溺过去'], ['圣杯七','幻想、选择多','看清现实'], ['圣杯八','离开、寻找意义','舍不得、反复'], ['圣杯九','满足、愿望','贪心、空虚'], ['圣杯十','幸福、圆满关系','家庭/关系失衡'], ['圣杯侍从','暧昧、示好','不成熟的情绪'], ['圣杯骑士','浪漫、邀约','逃避现实、情绪承诺'], ['圣杯王后','共情、照顾','情绪淹没'], ['圣杯国王','成熟情感、包容','压抑、不表达'],
  ['宝剑一','真相、决断','混乱、沟通不清'], ['宝剑二','僵持、回避选择','打破僵局'], ['宝剑三','心痛、事实刺穿','疗伤、释放'], ['宝剑四','休息、暂停','恢复不足、焦虑'], ['宝剑五','争执、输赢心','停止消耗'], ['宝剑六','过渡、离开乱局','难以前进'], ['宝剑七','策略、隐瞒','暴露、坦白'], ['宝剑八','自限、困住','解除限制'], ['宝剑九','焦虑、失眠','缓解、面对恐惧'], ['宝剑十','结束、最低点','复苏、痛苦尾声'], ['宝剑侍从','观察、消息、警觉','多疑、嘴快'], ['宝剑骑士','快速行动、争辩','鲁莽、攻击性'], ['宝剑王后','清醒、边界','冷硬、苛刻'], ['宝剑国王','理性、规则、判断','专断、无情'],
  ['星币一','机会、现实资源','机会流失、投入不足'], ['星币二','平衡、多任务','混乱、顾此失彼'], ['星币三','合作、技术、建设','配合差、标准不一'], ['星币四','守住、安全感','吝啬、控制'], ['星币五','匮乏、被排除','获得援助'], ['星币六','给予、交换、公平','不平等、依赖'], ['星币七','等待回报、评估','急躁、收益慢'], ['星币八','练习、专注、技能','敷衍、重复无效'], ['星币九','独立、成果、享受','依赖、表面富足'], ['星币十','长期稳定、家族资源','结构问题、利益纠缠'], ['星币侍从','学习、现实计划','懒散、缺乏计划'], ['星币骑士','稳步推进、负责','拖慢、固执'], ['星币王后','照料、实用、稳定','过度操心'], ['星币国王','掌控资源、成熟可靠','物质控制、保守']
];

const topicEl = document.querySelector('#topic');
const spreadEl = document.querySelector('#spread');
const recommendationEl = document.querySelector('#recommendation');
const drawBtn = document.querySelector('#drawBtn');
const resetBtn = document.querySelector('#resetBtn');
const copyBtn = document.querySelector('#copyBtn');
const favoriteBtn = document.querySelector('#favoriteBtn');
const deepBtn = document.querySelector('#deepBtn');
const promptBtn = document.querySelector('#promptBtn');
const clearHistoryBtn = document.querySelector('#clearHistoryBtn');
const historyTab = document.querySelector('#historyTab');
const favoritesTab = document.querySelector('#favoritesTab');
const resultEl = document.querySelector('#result');
const shuffleStageEl = document.querySelector('#shuffleStage');
const cardsEl = document.querySelector('#cards');
const readingEl = document.querySelector('#reading');
const deepReadingEl = document.querySelector('#deepReading');
const historyListEl = document.querySelector('#historyList');
const questionEl = document.querySelector('#question');

const STORE_KEY = 'tarot-readings-v2';
let currentReading = null;
let libraryMode = 'history';

function currentSpread() {
  return spreads[topicEl.value].find(item => item.id === spreadEl.value) || spreads[topicEl.value][0];
}

function renderSpreadOptions() {
  spreadEl.innerHTML = spreads[topicEl.value]
    .map(item => `<option value="${item.id}">${item.name}</option>`)
    .join('');
  renderRecommendation();
}

function renderRecommendation() {
  const spread = currentSpread();
  recommendationEl.textContent = `推荐：${spread.name}。${spread.hint}`;
}

function drawCards(count) {
  const pool = [...deck];
  return Array.from({ length: count }, () => {
    const index = Math.floor(Math.random() * pool.length);
    const [name, upright, reversed] = pool.splice(index, 1)[0];
    const reversedCard = Math.random() < 0.38;
    return { name, orientation: reversedCard ? '逆位' : '正位', meaning: reversedCard ? reversed : upright };
  });
}

function makeReading(question, spread, cards) {
  const q = question.trim() || '未填写具体问题';
  const lines = cards.map((card, index) => `<p><strong>${spread.positions[index]}：</strong>${card.name}${card.orientation}，提示是「${card.meaning}」。</p>`).join('');
  const advice = cards[cards.length - 1];
  const reversedCount = cards.filter(card => card.orientation === '逆位').length;
  const tone = reversedCount >= Math.ceil(cards.length / 2)
    ? '逆位较多，牌面更像在提示阻力、延迟或内部失衡。现在适合先校准状态。'
    : '正位较多，牌面能量比较顺，适合把想法落到具体行动。';
  return `
    <h3>问题</h3><p>${escapeHtml(q)}</p>
    <h3>牌面结构</h3>${lines}
    <h3>综合判断</h3>
    <p>${tone}</p>
    <p>可以把「${advice.name}${advice.orientation}」当作本次行动锚点：${advice.meaning}。接下来最值得做的是选择一个可验证的小动作，而不是一次性要求命运给出完整答案。</p>
  `;
}

function makeDeepReading(data) {
  const cardsText = data.cards.map((card, index) => `${data.spread.positions[index]}是${card.name}${card.orientation}，含义为${card.meaning}`).join('；');
  const reversed = data.cards.filter(card => card.orientation === '逆位').length;
  const majors = data.cards.filter(card => !/^权杖|圣杯|宝剑|星币/.test(card.name)).length;
  const element = inferElement(data.cards);
  return `
    <h3>深度解读</h3>
    <p>这次牌阵的核心不是单张牌的吉凶，而是它们构成的路径：${escapeHtml(cardsText)}。</p>
    <p><strong>底层结构：</strong>${majors ? `大阿尔卡纳出现 ${majors} 张，说明这件事带有阶段性课题，不只是一个短期情绪。` : '小阿尔卡纳占主导，说明问题更偏现实层面的操作、沟通和节奏。'}${element}</p>
    <p><strong>阻力位置：</strong>${reversed ? `共有 ${reversed} 张逆位，阻力主要来自节奏不顺、期待过重或信息不完整。` : '逆位很少，主要阻力不在外部，更可能在于你是否愿意行动。'}</p>
    <p><strong>行动建议：</strong>先不要追求一次性定论。把问题缩小成一个 24 小时内能完成的验证动作，比如发出一次明确沟通、整理一个选项清单、暂停一次冲动回应，或者观察对方/环境是否给出稳定反馈。</p>
    <p><strong>一句话：</strong>${makeOneLine(data.cards)}</p>
  `;
}

function inferElement(cards) {
  const names = cards.map(card => card.name).join('');
  if (names.includes('圣杯')) return '圣杯出现，情绪、关系、期待和安全感是重点。';
  if (names.includes('宝剑')) return '宝剑出现，信息、沟通、边界和判断是重点。';
  if (names.includes('星币')) return '星币出现，现实资源、时间成本和稳定性是重点。';
  if (names.includes('权杖')) return '权杖出现，行动、欲望、冲劲和方向感是重点。';
  return '牌面集中在大阿尔卡纳，说明主题较深，适合从长期模式看。';
}

function makeOneLine(cards) {
  const last = cards[cards.length - 1];
  if (last.orientation === '逆位') return `别急着推进，先处理「${last.name}」指出的失衡。`;
  return `可以推进，但要用「${last.name}」的方式推进：${last.meaning}。`;
}

function makePrompt(data) {
  return `请作为一位理性、克制、重视结构的塔罗解读者，帮我深度解读以下牌阵。\n问题：${data.question}\n问题方向：${topicEl.options[topicEl.selectedIndex].text}\n牌阵：${data.spread.name}\n牌面：\n${data.cards.map((card, index) => `${index + 1}. ${data.spread.positions[index]}：${card.name}${card.orientation}，关键词：${card.meaning}`).join('\n')}\n请输出：逐张解释、牌面之间的关系、潜在阻力、下一步行动建议。不要说得玄，尽量落地。`;
}

function escapeHtml(text) {
  return text.replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

async function draw() {
  shuffleStageEl.classList.remove('hidden');
  resultEl.classList.add('hidden');
  await new Promise(resolve => setTimeout(resolve, 850));
  const spread = currentSpread();
  const cards = drawCards(spread.positions.length);
  const question = questionEl.value.trim() || '未填写具体问题';
  currentReading = { id: cryptoId(), createdAt: Date.now(), question, spread, cards, favorite: false };
  cardsEl.innerHTML = cards.map((card, index) => `
    <section class="card" style="animation-delay:${index * 80}ms">
      <div class="pos">${spread.positions[index]}</div>
      <h3>${card.name}</h3>
      <div class="orientation">${card.orientation}</div>
      <p class="meaning">${card.meaning}</p>
    </section>
  `).join('');
  readingEl.innerHTML = makeReading(question, spread, cards);
  deepReadingEl.classList.add('hidden');
  deepReadingEl.innerHTML = '';
  favoriteBtn.textContent = '收藏';
  saveReading(currentReading);
  renderLibrary();
  shuffleStageEl.classList.add('hidden');
  resultEl.classList.remove('hidden');
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function saveReading(reading) {
  const items = loadReadings().filter(item => item.id !== reading.id);
  items.unshift(reading);
  localStorage.setItem(STORE_KEY, JSON.stringify(items.slice(0, 80)));
}

function loadReadings() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); } catch { return []; }
}

function renderLibrary() {
  const items = loadReadings().filter(item => libraryMode === 'favorites' ? item.favorite : true);
  historyListEl.innerHTML = items.length ? items.map(item => `
    <section class="history-item">
      <h3>${escapeHtml(item.question)}</h3>
      <p>${new Date(item.createdAt).toLocaleString()}｜${item.spread.name}</p>
      <p>${item.cards.map(card => `${card.name}${card.orientation}`).join('、')}</p>
      <div class="history-actions">
        <button data-load="${item.id}" class="ghost">查看</button>
        <button data-fav="${item.id}" class="ghost">${item.favorite ? '取消收藏' : '收藏'}</button>
        <button data-del="${item.id}" class="ghost">删除</button>
      </div>
    </section>
  `).join('') : '<div class="empty">暂无记录</div>';
}

function loadReading(id) {
  const item = loadReadings().find(x => x.id === id);
  if (!item) return;
  currentReading = item;
  questionEl.value = item.question === '未填写具体问题' ? '' : item.question;
  cardsEl.innerHTML = item.cards.map((card, index) => `
    <section class="card" style="animation-delay:${index * 60}ms">
      <div class="pos">${item.spread.positions[index]}</div>
      <h3>${card.name}</h3>
      <div class="orientation">${card.orientation}</div>
      <p class="meaning">${card.meaning}</p>
    </section>
  `).join('');
  readingEl.innerHTML = makeReading(item.question, item.spread, item.cards);
  deepReadingEl.classList.add('hidden');
  favoriteBtn.textContent = item.favorite ? '已收藏' : '收藏';
  resultEl.classList.remove('hidden');
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function toggleFavorite(id = currentReading?.id) {
  if (!id) return;
  const items = loadReadings();
  const item = items.find(x => x.id === id);
  if (!item) return;
  item.favorite = !item.favorite;
  if (currentReading && currentReading.id === id) currentReading.favorite = item.favorite;
  localStorage.setItem(STORE_KEY, JSON.stringify(items));
  favoriteBtn.textContent = item.favorite ? '已收藏' : '收藏';
  renderLibrary();
}

function deleteReading(id) {
  localStorage.setItem(STORE_KEY, JSON.stringify(loadReadings().filter(item => item.id !== id)));
  renderLibrary();
}

async function copyText(text, btn, label = '复制') {
  if (!text) return;
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
    else fallbackCopy(text);
    btn.textContent = '已复制';
  } catch {
    fallbackCopy(text);
    btn.textContent = '已复制';
  }
  setTimeout(() => btn.textContent = label, 1200);
}

function fallbackCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  area.select();
  document.execCommand('copy');
  area.remove();
}

function cryptoId() {
  return (globalThis.crypto && globalThis.crypto.randomUUID) ? globalThis.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function reset() {
  questionEl.value = '';
  topicEl.value = 'love';
  renderSpreadOptions();
  resultEl.classList.add('hidden');
  shuffleStageEl.classList.add('hidden');
  cardsEl.innerHTML = '';
  readingEl.innerHTML = '';
  deepReadingEl.innerHTML = '';
  deepReadingEl.classList.add('hidden');
  currentReading = null;
}

topicEl.addEventListener('change', renderSpreadOptions);
spreadEl.addEventListener('change', renderRecommendation);
drawBtn.addEventListener('click', draw);
resetBtn.addEventListener('click', reset);
copyBtn.addEventListener('click', () => copyText(`${readingEl.innerText}\n\n${deepReadingEl.innerText}`.trim(), copyBtn));
favoriteBtn.addEventListener('click', () => toggleFavorite());
deepBtn.addEventListener('click', () => {
  if (!currentReading) return;
  deepReadingEl.innerHTML = makeDeepReading(currentReading);
  deepReadingEl.classList.remove('hidden');
});
promptBtn.addEventListener('click', () => currentReading && copyText(makePrompt(currentReading), promptBtn, '复制 AI 提示词'));
historyTab.addEventListener('click', () => { libraryMode = 'history'; historyTab.classList.add('active'); favoritesTab.classList.remove('active'); renderLibrary(); });
favoritesTab.addEventListener('click', () => { libraryMode = 'favorites'; favoritesTab.classList.add('active'); historyTab.classList.remove('active'); renderLibrary(); });
clearHistoryBtn.addEventListener('click', () => { if (confirm('确定清空全部历史记录？')) { localStorage.removeItem(STORE_KEY); renderLibrary(); } });
historyListEl.addEventListener('click', event => {
  const load = event.target.dataset.load;
  const fav = event.target.dataset.fav;
  const del = event.target.dataset.del;
  if (load) loadReading(load);
  if (fav) toggleFavorite(fav);
  if (del) deleteReading(del);
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

renderSpreadOptions();
renderLibrary();
