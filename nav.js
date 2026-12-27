(() => {
  const css = '#tanosieNav{max-width:1100px;margin:0 auto 18px;padding:0 2px;font-family:inherit}'+
  '#tanosieNav .navshell{position:relative;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:13px 18px;background:rgba(255,255,250,.95);border:1px solid #e7eadf;border-radius:24px;box-shadow:0 10px 28px rgba(71,102,66,.09);backdrop-filter:blur(8px)}'+
  '#tanosieNav .brand{display:flex;align-items:center;gap:11px;min-width:190px;text-decoration:none}'+
  '#tanosieNav .mascot{width:48px;height:48px;flex:0 0 48px}'+
  '#tanosieNav .brandname{font-size:19px;line-height:1.15;font-weight:900;letter-spacing:1.4px;color:#426447}'+
  '#tanosieNav .brandtag{font-size:11px;color:#9b9d82;margin-top:4px;letter-spacing:.3px}'+
  '#tanosieNav .navlinks{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+
  '#tanosieNav .navlink{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:9px 15px;border-radius:16px;text-decoration:none;color:#63715f;font-size:15px;font-weight:800;border:1px solid transparent;transition:.18s ease}'+
  '#tanosieNav .navlink svg{width:21px;height:21px;flex:none}'+
  '#tanosieNav .navlink:hover{background:#f4f6ec;color:#3e6846;transform:translateY(-1px)}'+
  '#tanosieNav .navlink.active{background:#eaf2e4;border-color:#dce9d4;color:#3e6846;box-shadow:inset 0 -2px 0 #b8d0ac}'+
  '#tanosieNav .navright{display:flex;align-items:center;gap:9px}'+
  '#tanosieNav .hello{font-size:13px;color:#8b967f;font-weight:700;white-space:nowrap}'+
  '#tanosieNav .language{border:1px solid #dce8d4;border-radius:13px;padding:10px 12px;background:#f4f8ef;color:#426447;font-size:13px;font-weight:900;cursor:pointer}'+
  '#tanosieNav .logout{border:0;border-radius:13px;padding:11px 14px;background:#fff0e8;color:#a56b4e;font-size:13px;font-weight:800;cursor:pointer}'+
  '#tanosieNav .sparkle{position:absolute;right:18px;top:-8px;color:#e8b66a;font-size:18px}'+
  '@media(max-width:820px){#tanosieNav .navshell{flex-wrap:wrap;gap:10px;padding:12px}#tanosieNav .navlinks{order:3;width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}#tanosieNav .navlink{justify-content:center;background:#fbfcf7;border-color:#edf0e7;padding:10px 8px}#tanosieNav .navright{margin-left:auto}}'+
  '@media(max-width:480px){#tanosieNav .brand{min-width:0}#tanosieNav .mascot{width:42px;height:42px;flex-basis:42px}#tanosieNav .brandname{font-size:17px}#tanosieNav .brandtag{font-size:10px}#tanosieNav .hello{display:none}#tanosieNav .logout{padding:10px 11px}#tanosieNav .navlink{font-size:14px;min-height:48px}}';
  const icons = {
    home:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 10.8 9-7 9 7v9.1a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 19.9z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 21v-6.5h6V21" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    calendar:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M7 3v4M17 3v4M3 10h18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="m8 15 2.2 2L16 12" stroke="#d99a62" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    admin:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 19 6v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" stroke="#d99a62" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    health:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11S3.2 14 3.2 8.8A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" stroke="currentColor" stroke-width="1.8"/><path d="M7.5 12h3l1.5-3 2 6 1.5-3h2" stroke="#d99a62" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    mbti:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3a8 8 0 0 0-4 14.9V21h8v-3.1A8 8 0 0 0 12 3Z" stroke="currentColor" stroke-width="1.8"/><path d="M9 10c1-2 2-2 3 0s2 2 3 0M9 14h6" stroke="#d99a62" stroke-width="1.6" stroke-linecap="round"/></svg>',
    login:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5M10 8l4 4-4 4M14 12H3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const mascot='<svg class="mascot" viewBox="0 0 64 64" role="img" aria-label="탄오시 가족 로고"><path d="M13 27c-2-10 1-19 7-20 7-1 10 8 11 15M51 27c2-10-1-19-7-20-7-1-10 8-11 15" fill="#f5d6b8" stroke="#9d806b" stroke-width="2"/><ellipse cx="32" cy="35" rx="23" ry="22" fill="#fff0cf" stroke="#8aa47c" stroke-width="2.4"/><ellipse cx="24" cy="34" rx="2.2" ry="3" fill="#5d5a4c"/><ellipse cx="40" cy="34" rx="2.2" ry="3" fill="#5d5a4c"/><path d="M29 40q3 3 6 0" fill="none" stroke="#bd8872" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="18" cy="40" rx="4" ry="2.4" fill="#f2b6a4"/><ellipse cx="46" cy="40" rx="4" ry="2.4" fill="#f2b6a4"/><path d="M31 12q1-7 7-7 4 0 5 4-5-2-8 4" fill="#8db17c"/><path d="M47 15q5-5 8 0-3 5-8 0Z" fill="#e7a5a2"/></svg>';
  const root=document.createElement('div');root.id='tanosieNav';
  const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
  const main=document.querySelector('body > main');if(main)document.body.insertBefore(root,main);else document.body.prepend(root);
  let currentRole=location.pathname.split('/').pop()==='admin.html'?'admin':'family';
  function render(){
    const path=location.pathname.split('/').pop()||'index.html';
    const isAdmin=currentRole==='admin';
    const displayName=isAdmin?(window.tanosieI18n?.getLanguage()==='zh'?'管理员':'관리자님'):(window.tanosieI18n?.getLanguage()==='zh'?'家人们':'가족 여러분');
    const zh=window.tanosieI18n?.getLanguage()==='zh';
    const links=[{href:'home.html',label:zh?'首页':'첫 화면',icon:icons.home},{href:'calendar.html',label:zh?'家庭日历':'가족 달력',icon:icons.calendar},{href:'board.html',label:zh?'家庭留言板':'가족 게시판',icon:icons.calendar},{href:'family.html',label:zh?'家庭信息·积分':'가족 정보·포인트',icon:icons.calendar},{href:'health.html',label:zh?'家庭健康':'가족 건강',icon:icons.health},{href:'mbti.html',label:zh?'MBTI 测试':'MBTI 검사',icon:icons.mbti},...(isAdmin?[{href:'admin.html',label:zh?'管理员菜单':'관리자 메뉴',icon:icons.admin}]:[])];
    const languageLabel=zh?'한국어':'中文';
    root.innerHTML='<header class="navshell"><span class="sparkle" aria-hidden="true">✦</span><a class="brand" href="home.html">'+mascot+'<span><span class="brandname">TANOSIE</span><span class="brandtag" style="display:block">'+(zh?'家人之间，温暖每一天':'우리 가족, 오늘도 다정하게')+'</span></span></a><nav class="navlinks" aria-label="주요 메뉴">'+links.map(x=>'<a class="navlink '+(path===x.href?'active':'')+'" href="'+x.href+'" '+(path===x.href?'aria-current="page"':'')+'>'+x.icon+'<span>'+x.label+'</span></a>').join('')+'</nav><div class="navright"><span class="hello">'+displayName+(zh?', 欢迎回来 ♡':', 반가워요 ♡')+'</span><button class="language" type="button" id="tanosieLanguage" aria-label="언어 변경">'+languageLabel+'</button><button class="logout" type="button" id="tanosieNavLogout">'+(zh?'退出登录':'로그아웃')+'</button></div></header>';
    root.querySelector('#tanosieLanguage').addEventListener('click',()=>{const next=window.tanosieI18n?.getLanguage()==='zh'?'ko':'zh';window.tanosieI18n?.setLanguage(next);});
    root.querySelector('#tanosieNavLogout').addEventListener('click',()=>{const existing=document.getElementById('logout');if(existing)existing.click();else location.href='index.html';});
  }
  document.addEventListener('tanosie-language-change',()=>render());
  window.tanosieSetRole=(role)=>{currentRole=role;render();};
  render();

})();