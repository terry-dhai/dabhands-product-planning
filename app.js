(() => {
  'use strict';
  const plan = window.DH_PLAN;
  const products = Object.fromEntries(plan.products.map(p => [p.id, p]));
  const main = document.getElementById('main');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const productUrl = id => '#/products/' + id;
  const productLink = id => `<a href="${productUrl(id)}">${esc(products[id].name)}</a>`;
  const section = (title, body, intro='') => `<section class="section"><h2>${esc(title)}</h2>${intro ? `<p class="section-intro">${esc(intro)}</p>` : ''}${body}</section>`;
  function breadcrumbs(items) {
    return `<nav class="breadcrumbs" aria-label="当前位置"><a href="#/">总览</a>${items.map(([label, url]) => `<span aria-hidden="true">/</span>${url ? `<a href="${url}">${esc(label)}</a>` : `<span aria-current="page">${esc(label)}</span>`}`).join('')}</nav>`;
  }
  function pageHead(kicker, title, text, subtitle='') {
    return `<header class="page-head"><p class="eyebrow">${esc(kicker)}</p><h1>${esc(title)}</h1>${subtitle ? `<p class="subtitle">${esc(subtitle)}</p>` : ''}<p class="lede">${esc(text)}</p></header>`;
  }
  function architecture() {
    return `<div class="architecture" aria-label="Business四个业务产品与People人员产品线共用Agent平台，OCS为共享消息客服模块">
      <p class="arch-label">业务产品线 · Business</p><div class="arch-products">${plan.products.filter(p=>p.family==='Business').map(p=>`<a class="arch-product" href="${productUrl(p.id)}"><strong>${esc(p.name)}</strong><span>${esc(p.cn)}</span></a>`).join('')}</div>
      <div class="arch-band"><div class="arch-core"><a href="${productUrl('people')}"><strong>People · 人员产品线</strong></a><small>人岗承接 · 履职评价 · 能力发展</small></div></div>
      <div class="arch-line" aria-hidden="true"></div><a class="arch-base" href="${productUrl('agent')}"><strong>Agent · 共享智能体平台</strong><small>可信连接 · 分析建议 · 授权执行</small></a>
      <p class="arch-note">${productLink('ocs')}：消息连接与业务客服协同</p></div>`;
  }
  function home() {
    return `<div class="wrap"><section class="hero"><div><p class="eyebrow">DabHands / 产品发展规划</p><h1>从设备服务，<br>走向行业智能。</h1><p class="lede">业务发展决定产品能力。Business连接经营过程与结果，People连接承担工作的人，两条产品线共用Agent平台。</p><div class="actions"><a class="button" href="#/stages">从业务发展开始</a><a class="button secondary" href="#/products">查看产品矩阵</a></div></div>${architecture()}</section>
      <div class="scope-note">${esc(plan.boundary)}</div>
      ${section('四阶段业务，逐步形成产品能力。',`<div class="roadmap">${plan.stages.map(st=>`<a class="roadmap-step" href="${productUrl(st.product)}"><span class="eyebrow">阶段${st.id}</span><h3>${esc(st.short)}</h3><strong>${esc(products[st.product].name)}</strong><p>${esc(st.question)}</p><span class="phase-status">${st.id==='1'?'当前优先：维修贯通':st.id==='2'?'下一重点：增长验证':'按阶段条件推进'}</span></a>`).join('')}</div><p class="section-intro">前一阶段的资产、服务与责任持续保留。People与Agent贯穿全程，随着业务成熟扩展。</p><div class="actions"><a class="text-link" href="#/stages">理解发展条件</a><a class="text-link" href="#/relationships">理解两条产品线如何协作</a></div>`)}
    </div>`;
  }
  function productRow(p) {
    return `<a class="product-row" href="${productUrl(p.id)}"><div><h3>${esc(p.name)}</h3><p class="cn">${esc(p.cn)}</p></div><p>${esc(p.tagline)}</p><span class="stage">${esc(p.stage)}</span></a>`;
  }
  function productIndex() {
    const families=[['Business','业务产品线','把业务服务与经营结果连成完整闭环。'],['People','人员产品线','同一组织内人员事实同源，按业务属性理解履职与人效。'],['Agent','共享平台','连接两侧产品的事实、规则与授权行动。'],['Shared','共享模块','承接消息和客服协作，服务规则由责任产品维护。']];
    return `<div class="wrap">${breadcrumbs([['产品体系']])}${pageHead('Product landscape','产品能力，各有位置。','先看每个产品的服务对象和位置，再展开它的能力、特点及协作依赖。')}${families.map(([family,label,text])=>`<section class="family-block"><div class="family-head"><h2>${esc(label)}</h2><p>${esc(text)}</p></div><div class="product-list">${plan.products.filter(p=>p.family===family).map(productRow).join('')}</div></section>`).join('')}<p class="source-note">三种对客合作模式沿有效合同维护；产品名称和能力规划不自动新增收费、系统或权限。</p></div>`;
  }
  function relationRows(p) {
    return `<div class="relation-grid">${p.relations.map(r=>`<div class="relation-row">${productLink(r.id)}<p>${esc(r.text)}</p></div>`).join('')}</div>`;
  }
  function peopleDomains() {
    const pp=plan.peopleProposal;
    return section('跟随业务，分别理解人效',`<div class="proposed"><p class="eyebrow">${esc(pp.status)}</p><h3>${esc(pp.title)}</h3><p class="proposal-copy">${esc(pp.principle)}</p></div><div class="people-domains">${pp.domains.map(d=>`<a class="people-domain" href="#/products/people/domains/${d.id}"><h3>${esc(d.title)}</h3><p>${esc(d.focus)}</p><span class="text-link">查看人员与评价差异</span></a>`).join('')}</div><p class="section-intro">${esc(pp.separation)}</p>`);
  }
  function productPage(p) {
    return `<div class="wrap">${breadcrumbs([['产品矩阵','#/products'],[p.name]])}${pageHead(p.family+' / '+p.stage,p.name,p.tagline,p.cn)}<div class="tags">${p.traits.map(t=>`<span>${esc(t)}</span>`).join('')}</div><div class="facts"><div><p class="fact-label">服务对象</p><p>${esc(p.audience)}</p></div><div><p class="fact-label">解决的问题</p><p>${esc(p.problem)}</p></div></div>
      ${section('核心能力',`<div class="capability-list">${p.capabilities.map(c=>`<details class="capability-detail" id="cap-${c.id}"><summary><span><strong>${esc(c.title)}</strong><span class="cap-question">${esc(c.question)}</span></span><span class="disclosure" aria-hidden="true"></span></summary><div class="cap-body"><div><h3>能力范围</h3><ul>${c.scope.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div><div><h3>预期价值</h3><p>${esc(c.value)}</p><h3 class="validation-title">验证重点</h3><p>${esc(c.evidence)}</p></div></div></details>`).join('')}</div>`,'点击能力名称，展开范围、价值与验证重点。')}
      ${p.id==='people'?`<div class="matrix-entry"><span class="confirmed-label">${esc(plan.cooperation.status)}</span><p>围绕业务需要、履职证据和组织成长形成13类协同场景。</p><a class="text-link" href="#/relationships/matrix">查看业务与People的场景分工</a></div>${peopleDomains()}`:''}
      ${section('与其他产品的关系',relationRows(p))}
      ${section('推进位置与条件',`<p class="body-copy">${esc(p.gate)}</p><div class="actions"><a class="text-link" href="#/stages">理解业务发展条件</a><a class="text-link" href="#/relationships">进入跨产品协作场景</a></div>`)}
    </div>`;
  }
  function domainPage(d) {
    return `<div class="wrap">${breadcrumbs([['产品矩阵','#/products'],['People',productUrl('people')],[d.title]])}${pageHead('People / 业务人效建议',d.title,d.focus)}<div class="body-copy">${section('服务哪些人员',`<p>${esc(d.people)}</p>`)}${section('用什么证据理解人效',`<p>${esc(d.evidence)}</p>`)}${section('本业务的评价差异',`<p>${esc(d.difference)}</p>`)}</div><div class="bottom-nav"><a class="text-link" href="${productUrl(d.id)}">了解${esc(products[d.id].name)}业务产品</a><a class="text-link" href="${productUrl('people')}">返回People共享能力与组织边界</a></div></div>`;
  }
  function stagePage() {
    return `<div class="wrap">${breadcrumbs([['阶段路径']])}${pageHead('业务发展 / 产品形成','业务先行，产品逐步成熟。','从设备网络出发，经玩家增长、门店经营，再向供给协同延伸。每个阶段以业务结果决定下一步投入。')}<div class="stage-list">${plan.stages.map(s=>`<section class="stage-item"><span class="stage-number" aria-label="阶段${s.id}">${s.id}</span><h2>${esc(s.title)}</h2><a class="product-stage-link" href="${productUrl(s.product)}">${esc(products[s.product].name)} · ${esc(products[s.product].cn)}</a><p>${esc(s.question)}</p><div class="stage-detail"><div><h4>形成的业务价值</h4><p>${esc(s.value)}</p></div><div><h4>进入或扩大条件</h4><p>${esc(s.condition)}</p></div></div><p><a class="text-link" href="#/products/people/domains/${s.product}">${esc(s.people)}</a></p></section>`).join('')}</div><section class="section"><h2>设计与业务验证的推进顺序</h2><ol class="numbered-actions">${plan.nextActions.map(a=>`<li>${esc(a)}</li>`).join('')}</ol><p class="source-note">阶段表示业务重点与准入条件；具体推进取决于验证结果。</p></section></div>`;
  }
  function relationshipsPage() {
    return `<div class="wrap">${breadcrumbs([['关联关系']])}${pageHead('Connected capabilities','业务与人员，共用事实和能力。',plan.cooperation.intro)}
      <div class="connection-system"><div class="connection-group"><h3>Business · 业务产品线</h3><div class="connection-products">${['device','arena','manager','supply'].map(productLink).join('')}</div><p class="minor" style="margin-top:16px">${esc(plan.cooperation.business)}</p></div><div class="connection-caption"><svg class="connection-arrow" viewBox="0 0 90 16" aria-hidden="true"><path d="M5 8H85M10 3L5 8L10 13M80 3L85 8L80 13"/></svg><span>任务与<br>成果证据</span></div><div class="connection-group"><h3>${productLink('people')} · 人员产品线</h3><p class="minor">${esc(plan.cooperation.people)}</p></div></div>
      <div class="platform-link"><h3>${productLink('agent')} · 两侧共用平台</h3><p>取得依据、引用规则、辅助分析、授权执行、结果评测</p></div><div class="facts"><div><h3>${productLink('ocs')} · 共享模块</h3></div><div><p>通道适配与送达回执归Agent连接能力；咨询受理、服务规则和办结标准归责任业务产品。</p></div></div><div class="scope-note">既有OKEY/ERP、有效合同和组织记录保留原事实责任。跨产品引用同一来源，不因展示分区重复建账或重复计算成果。</div>
      ${section('共同运营，从责任承接到组织成长',`<span class="confirmed-label">${esc(plan.cooperation.status)}</span><div class="matrix-groups">${plan.cooperation.groups.map(g=>`<a href="#/relationships/matrix/${String(g.scenes[0]).padStart(2,'0')}" class="matrix-group-link"><h3>${esc(g.title)}</h3><p>${esc(g.summary)}</p><span class="minor">${g.scenes.length}类场景</span></a>`).join('')}</div><a class="text-link" href="#/relationships/matrix">查看全部13类场景分工</a>`)}
      ${section('用业务场景理解关系',`<div class="two-col">${plan.scenarios.map(s=>`<article class="scenario-preview"><p class="eyebrow">${esc(s.stage)}</p><h3>${esc(s.title)}</h3><p>${esc(s.question)}</p><a class="text-link" href="#/relationships/${s.id}">展开场景关系</a></article>`).join('')}</div>`)}
      <p class="source-note">People共享底座与分业务结构仍为架构建议。<a class="text-link" href="#/products/people">了解People组织边界与分业务人效</a></p>
    </div>`;
  }
  function matrixPage() {
    const co=plan.cooperation;
    return `<div class="wrap">${breadcrumbs([['协作关系','#/relationships'],['13类场景分工']])}${pageHead('Business × People','让业务与人的成长相互连接。',co.detailIntro)}<div class="matrix-status"><span class="confirmed-label">${esc(co.status)}</span><p>${esc(co.audience)}</p></div>
      ${co.groups.map(g=>section(g.title,`<div class="capability-list matrix-list">${co.scenes.filter(s=>g.scenes.includes(Number(s.id))).map(s=>`<details class="capability-detail matrix-scene" id="scene-${s.id}"><summary><span><strong><span class="scene-number">${s.id}</span>${esc(s.title)}</strong><span class="cap-question">${esc(s.connection)}</span></span><span class="disclosure" aria-hidden="true"></span></summary><div class="matrix-body"><div class="cap-body"><div><h3>业务侧</h3><p>${esc(s.business)}</p></div><div><h3>People侧</h3><p>${esc(s.people)}</p></div></div><dl class="scene-context"><div><dt>阶段侧重</dt><dd>${esc(s.phase)}</dd></div><div><dt>结果责任</dt><dd>${esc(s.responsibility)}</dd></div><div><dt>数据关联</dt><dd>${esc(s.data)}</dd></div></dl><a class="scene-link text-link" href="#/relationships/matrix/${s.id}" aria-label="定位场景${s.id} ${esc(s.title)}">定位此场景</a></div></details>`).join('')}</div>`,g.summary)).join('')}
      ${section('参与者如何配合',`<div class="relation-grid">${co.participants.map(p=>`<div class="relation-row"><h3>${esc(p.role)}</h3><p>${esc(p.text)}</p></div>`).join('')}</div>`)}
      ${section('共同使用原则',`<div class="matrix-rules">${co.rules.map(r=>`<div><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></div>`).join('')}</div>`)}
      <p class="source-note">设计依据：${esc(co.sourceVersion)}。具体任职、指标、激励参数和授权仍按专业有效来源。People共享底座、分业务能力域及独立平台方案待确认，实际能力与接口待验证。</p>
      <div class="bottom-nav"><a class="text-link" href="#/relationships">返回协作总览</a><a class="text-link" href="#/products/people">查看People能力与架构建议</a></div></div>`;
  }
  function scenarioPage(s) {
    return `<div class="wrap">${breadcrumbs([['关联关系','#/relationships'],[s.title]])}${pageHead('协作场景 / '+s.stage,s.title,s.question)}<div class="flow" aria-label="场景中的业务过程">${s.flow.map(f=>`<span>${esc(f)}</span>`).join('')}</div>${section('产品如何协作',`<div class="relation-grid">${s.roles.map(r=>`<div class="relation-row"><h3>${productLink(r.id)}</h3><p>${esc(r.text)}</p></div>`).join('')}</div>`)}${section('共同验证什么',`<p class="body-copy">${esc(s.validation)}</p>`)}${section('关联哪些协同场景',`<div class="scenario-links">${s.matrixScenes.map(id=>{const scene=plan.cooperation.scenes.find(c=>c.id===id);return `<a href="#/relationships/matrix/${id}">${esc(scene.title)}</a>`;}).join('')}</div>`)}<div class="bottom-nav"><a class="text-link" href="#/relationships">返回整体关系</a><a class="text-link" href="#/products/people/domains/${s.id==='repair'?'device':'arena'}">理解对应业务人效</a></div></div>`;
  }
  function render() {
    const parts=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
    let html, openCapability, openScene, title='产品矩阵规划';
    if(!parts.length)html=home();
    else if(parts[0]==='products'&&parts.length===1)html=productIndex();
    else if(parts[0]==='products'&&products[parts[1]]){
      const p=products[parts[1]];title=p.name+' · '+p.cn;
      if(parts.length===2)html=productPage(p);
      else if(parts[2]==='capabilities'&&parts.length===4){const c=p.capabilities.find(c=>c.id===parts[3]);if(c){html=productPage(p);openCapability=c.id;title=c.title;}}
      else if(p.id==='people'&&parts[2]==='domains'&&parts.length===4){const d=plan.peopleProposal.domains.find(d=>d.id===parts[3]);if(d){html=domainPage(d);title=d.title;}}
    }else if(parts[0]==='stages'&&parts.length===1){html=stagePage();title='四阶段路径';}
    else if(parts[0]==='relationships'){
      if(parts.length===1){html=relationshipsPage();title='产品关联关系';}
      else if(parts[1]==='matrix'&&parts.length<=3){const id=parts[2];if(!id||plan.cooperation.scenes.some(s=>s.id===id)){html=matrixPage();title='13类协同场景';openScene=id;}}
      else if(parts.length===2){const s=plan.scenarios.find(s=>s.id===parts[1]);if(s){html=scenarioPage(s);title=s.title;}}
    }
    main.innerHTML=html||`<div class="wrap not-found"><h1>未找到这项规划</h1><p class="lede">请从产品体系选择要阅读的内容。</p><a class="text-link" href="#/products">返回产品体系</a></div>`;
    document.title=title+' · DabHands';
    document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===parts[0])a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    document.getElementById('version').textContent=plan.version;
    window.scrollTo({top:0,behavior:'instant'});
    if(openScene){const detail=document.getElementById('scene-'+openScene);detail.open=true;detail.scrollIntoView({block:'start'});detail.querySelector('summary').focus({preventScroll:true});}
    if(openCapability){const detail=document.getElementById('cap-'+openCapability);detail.open=true;detail.scrollIntoView({block:'start'});}
    return Boolean(openScene);
  }
  document.querySelector('.skip-link').addEventListener('click',event=>{event.preventDefault();main.focus();});
  window.addEventListener('hashchange',()=>{if(!render())main.focus({preventScroll:true});});
  render();
})();
