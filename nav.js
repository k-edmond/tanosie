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
  '#tanosieNav .hello{display:flex;align-items:center;gap:8px;font-size:13px;color:#8b967f;font-weight:700;white-space:nowrap}'+ '#tanosieNav .navavatar{width:34px;height:34px;border-radius:50%;object-fit:cover;border:2px solid #e5eddf;background:#f4f6ec}#tanosieNav .navavatar.placeholder{display:grid;place-items:center;font-size:19px}'+
  '#tanosieNav .language{border:1px solid #dce8d4;border-radius:13px;padding:10px 12px;background:#f4f8ef;color:#426447;font-size:13px;font-weight:900;cursor:pointer}'+
  '#tanosieNav .logout{border:0;border-radius:13px;padding:11px 14px;background:#fff0e8;color:#a56b4e;font-size:13px;font-weight:800;cursor:pointer}'+
  '#tanosieNav .sparkle{position:absolute;right:18px;top:-8px;color:#e8b66a;font-size:18px}'+
  '@media(max-width:820px){#tanosieNav .navshell{flex-wrap:wrap;gap:10px;padding:12px}#tanosieNav .navlinks{order:3;width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}#tanosieNav .navlink{justify-content:center;background:#fbfcf7;border-color:#edf0e7;padding:10px 8px}#tanosieNav .navright{margin-left:auto}}'+
  '@media(max-width:480px){#tanosieNav .brand{min-width:0}#tanosieNav .mascot{width:42px;height:42px;flex-basis:42px}#tanosieNav .brandname{font-size:17px}#tanosieNav .brandtag{font-size:10px}#tanosieNav .hello{display:flex;font-size:0;gap:0}#tanosieNav .hello>span:not(.navavatar){display:none}#tanosieNav .navavatar{width:32px;height:32px}#tanosieNav .logout{padding:10px 11px}#tanosieNav .navlink{font-size:14px;min-height:48px}}'+
  '#tanosieNav .password{border:1px solid #dce8d4;border-radius:13px;padding:11px 13px;background:#edf4e8;color:#426447;font-size:13px;font-weight:850;cursor:pointer}'+
  '#tanosiePasswordDialog{border:0;border-radius:22px;padding:0;width:min(92vw,440px);box-shadow:0 24px 70px #253c2d38}#tanosiePasswordDialog::backdrop{background:#20342666}#tanosiePasswordDialog form{padding:24px;background:#fffefa;color:#334438}#tanosiePasswordDialog h2{margin:0 0 8px;color:#31563d}#tanosiePasswordDialog p{color:#788579;font-size:13px;line-height:1.6}#tanosiePasswordDialog label{display:block;margin:13px 0 6px;font-weight:750;font-size:13px}#tanosiePasswordDialog input{width:100%;height:46px;border:1px solid #dfe5d8;border-radius:11px;padding:10px;font:inherit}#tanosiePasswordDialog .actions{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}#tanosiePasswordDialog button{border:0;border-radius:11px;padding:11px 15px;background:#557b59;color:white;font-weight:800;cursor:pointer}#tanosiePasswordDialog button.secondary{background:#e8eee3;color:#31563d}#tanosiePasswordDialog .message{min-height:22px;margin-top:10px;font-size:13px;color:#9b5142}'+
  '#tanosieNav .navshell{display:grid;grid-template-columns:minmax(180px,1fr) auto;gap:10px 18px;padding:12px 18px}'+
  '#tanosieNav .navlinks{grid-column:1/-1;order:initial;width:100%;display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:7px;flex-wrap:initial}'+
  '#tanosieNav .navlink{justify-content:center;min-width:0;min-height:44px;padding:8px 10px;border:1px solid #edf0e7;background:#fbfcf7;border-radius:14px;font-size:14px;white-space:nowrap}'+
  '#tanosieNav .navlink.active{background:#eaf3e5;border-color:#cfe0c6;box-shadow:inset 0 -2px 0 #b8d0ac}'+
  '#tanosieNav .navlink svg{width:19px;height:19px}'+
  '#tanosieNav .navright{justify-self:end;flex-wrap:wrap;justify-content:flex-end}'+
  '#tanosieNav .brand{min-width:0}'+
  '@media(max-width:820px){#tanosieNav .navshell{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;padding:11px}#tanosieNav .navlinks{grid-column:1/-1;order:initial;width:100%;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}#tanosieNav .navlink{justify-content:center;padding:9px 5px;white-space:normal;text-align:center}#tanosieNav .navright{margin-left:0}}'+
  '@media(max-width:480px){#tanosieNav .navshell{grid-template-columns:1fr;gap:9px}#tanosieNav .navright{grid-row:2;justify-self:stretch;justify-content:flex-end}#tanosieNav .navlinks{grid-row:3;grid-template-columns:repeat(3,minmax(0,1fr))}#tanosieNav .navlink{min-height:48px;font-size:12px;gap:5px;flex-direction:column}#tanosieNav .navlink svg{width:20px;height:20px}#tanosieNav .password,#tanosieNav .language,#tanosieNav .logout{padding:9px 10px;font-size:12px}}';
  const icons = {
    home:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 10.8 9-7 9 7v9.1a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 19.9z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 21v-6.5h6V21" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    calendar:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M7 3v4M17 3v4M3 10h18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="m8 15 2.2 2L16 12" stroke="#d99a62" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    admin:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 19 6v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" stroke="#d99a62" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    health:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11S3.2 14 3.2 8.8A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" stroke="currentColor" stroke-width="1.8"/><path d="M7.5 12h3l1.5-3 2 6 1.5-3h2" stroke="#d99a62" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    mbti:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3a8 8 0 0 0-4 14.9V21h8v-3.1A8 8 0 0 0 12 3Z" stroke="currentColor" stroke-width="1.8"/><path d="M9 10c1-2 2-2 3 0s2 2 3 0M9 14h6" stroke="#d99a62" stroke-width="1.6" stroke-linecap="round"/></svg>',
    wish:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9h16v11H4zM3 6h18v4H3zM12 6v14M12 6c-5 0-7-1-6-3 1-2 5-1 6 3Zm0 0c5 0 7-1 6-3-1-2-5-1-6 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    location:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.5" stroke="#d99a62" stroke-width="1.7"/></svg>',
    login:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5M10 8l4 4-4 4M14 12H3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const mascot='<svg class="mascot" viewBox="0 0 64 64" role="img" aria-label="탄오시 꼬마 캐릭터"><path d="M14 24C5 13 9 5 17 7c7 2 9 9 8 17M50 24c9-11 5-19-3-17-7 2-9 9-8 17" fill="#f3c5a8" stroke="#9d806b" stroke-width="2"/><path d="M13 32c0-15 8-24 19-24s19 9 19 24v8c0 12-8 19-19 19S13 52 13 40z" fill="#ffe8c9" stroke="#8aa47c" stroke-width="2.3"/><path d="M13 27q19-13 38 0v-5Q47 7 32 7 17 7 13 22z" fill="#704d3d"/><circle cx="25" cy="34" r="2.3" fill="#51483f"/><circle cx="39" cy="34" r="2.3" fill="#51483f"/><path d="M28 41q4 4 8 0" fill="none" stroke="#bf8277" stroke-width="2" stroke-linecap="round"/><ellipse cx="19" cy="40" rx="4" ry="2.5" fill="#f2b1a7"/><ellipse cx="45" cy="40" rx="4" ry="2.5" fill="#f2b1a7"/><path d="M16 17q-8-7-11 1 5 7 11-1M48 17q8-7 11 1-5 7-11-1" fill="#e7a1a0"/><path d="M25 55q7 5 14 0" fill="none" stroke="#8eb27e" stroke-width="3" stroke-linecap="round"/></svg>';
  const root=document.createElement('div');root.id='tanosieNav';
  const style=document.createElement('style');style.textContent=css+'#tanosieNav .navlink{position:relative}#tanosieNav .navbadge{position:absolute;top:-4px;right:-4px;min-width:19px;height:19px;padding:0 5px;border-radius:20px;background:#dc6c66;color:#fff;font-size:11px;line-height:19px;text-align:center;font-weight:900;box-shadow:0 2px 5px #0002}';document.head.appendChild(style);
  const main=document.querySelector('body > main');if(main)document.body.insertBefore(root,main);else document.body.prepend(root);
  let currentRole=location.pathname.split('/').pop()==='admin.html'?'admin':'family';
  let navNotificationClient=null,navNotificationChannel=null;
  async function refreshFamilyNotificationBadge(){try{if(!navNotificationClient||!root.isConnected)return;const {data}=await navNotificationClient.auth.getSession();const session=data?.session;if(!session)return;const {count,error}=await navNotificationClient.from('family_notifications').select('id',{count:'exact',head:true}).eq('recipient_user_id',session.user.id).eq('is_read',false);if(error)return;const link=root.querySelector('#tanosieNotifications');if(!link)return;let badge=link.querySelector('.navbadge');if(count>0){if(!badge){badge=document.createElement('span');badge.className='navbadge';link.appendChild(badge)}badge.hidden=false;badge.textContent=count>99?'99+':String(count);badge.setAttribute('aria-label',count+' unread notifications')}else if(badge)badge.remove()}catch(e){}}
  function initFamilyNotificationBadge(){try{if(!window.supabase?.createClient)return;if(!navNotificationClient)navNotificationClient=window.tanosieSb||window.supabase.createClient('https://twqpipegqnznhmngzmqn.supabase.co','sb_publishable_nvXeCsaRvQqmNy_IcgJ4vw_6vsZuLyi');refreshFamilyNotificationBadge();if(!navNotificationChannel){navNotificationChannel=navNotificationClient.channel('tanosie-nav-notifications').on('postgres_changes',{event:'INSERT',schema:'public',table:'family_notifications'},payload=>{refreshFamilyNotificationBadge();if('Notification' in window&&Notification.permission==='granted'){const n=payload.new||{},title=n.notification_type==='board_comment'?'게시글에 댓글이 달렸어요':n.notification_type==='board_like'?'게시글에 좋아요가 달렸어요':n.notification_type==='gift'?'가족이 꾸미기 선물을 보냈어요':'새 가족 메시지가 도착했어요.';const notice=new Notification('TANOSIE · '+title,{body:n.body||'가족 소식이 도착했어요.'});notice.onclick=()=>{window.focus();location.href='social.html'+(n.notification_type==='direct_message'?'#messages':'')}}}).subscribe()}}catch(e){}}

  const quickStyle=document.createElement('style');
  quickStyle.textContent='#tanosieNav .nav-alert{position:relative;border:1px solid #e3eadb;border-radius:13px;padding:9px 12px;background:#f6f8f1;color:#426447;font-size:19px;cursor:pointer}#tanosieNav .nav-alert .navbadge{top:-6px;right:-6px}#tanosieQuickOverlay{position:fixed;inset:0;z-index:100000;background:#1e2a2180;display:none;place-items:center;padding:16px}#tanosieQuickOverlay.open{display:grid}#tanosieQuickCard{width:min(92vw,360px);background:#fffefa;border:1px solid #e4eadc;border-radius:23px;padding:20px;box-shadow:0 24px 70px #1e2a2140;color:#435746}#tanosieQuickCard .qhead{display:flex;align-items:center;gap:13px}#tanosieQuickCard .qavatar{width:68px;height:68px;flex:none;border-radius:50%;object-fit:cover;background:#edf3e7;border:3px solid #e6eedf;cursor:zoom-in}#tanosieQuickCard .qname{font-size:19px;font-weight:900;color:#426447}#tanosieQuickCard .qsub{font-size:12px;color:#879384;margin-top:4px}#tanosieQuickCard .qintro{font-size:13px;line-height:1.6;color:#738171;margin:13px 0}#tanosieQuickCard .qactions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#tanosieQuickCard .qactions a{display:flex;align-items:center;justify-content:center;gap:7px;text-decoration:none;border:1px solid #e8eddf;background:#f8faf4;border-radius:13px;padding:12px 7px;color:#4c6d4c;font-size:13px;font-weight:850}#tanosieQuickCard .qactions a.primary{background:#eaf3e5;border-color:#dce9d4}#tanosieQuickCard .qclose{float:right;border:0;background:transparent;font-size:21px;color:#879384;cursor:pointer}#tanosiePhotoZoom{position:fixed;inset:0;z-index:100001;background:#101a16e8;display:none;place-items:center;padding:18px}#tanosiePhotoZoom.open{display:grid}#tanosiePhotoZoom img{max-width:94vw;max-height:90vh;object-fit:contain;border-radius:18px}';
  document.head.appendChild(quickStyle);
  const quickOverlay=document.createElement('div');quickOverlay.id='tanosieQuickOverlay';quickOverlay.innerHTML='<section id="tanosieQuickCard" role="dialog" aria-modal="true" aria-label="가족 빠른 메뉴"></section>';document.body.appendChild(quickOverlay);
  const photoZoom=document.createElement('div');photoZoom.id='tanosiePhotoZoom';photoZoom.innerHTML='<img alt="가족 프로필 사진 확대">';document.body.appendChild(photoZoom);
  quickOverlay.addEventListener('click',e=>{if(e.target===quickOverlay)quickOverlay.classList.remove('open')});
  photoZoom.addEventListener('click',()=>photoZoom.classList.remove('open'));

  // Relationship labels are calculated from the live family tree, never stored as per-person text.
  function kinBirthKey(p){
    if(p.birthday_calendar_type==='lunar'&&p.birthday_year&&p.birthday_lunar_month&&p.birthday_lunar_day){
      try{if(window.Lunar){const s=window.Lunar.fromYmd(Number(p.birthday_year),p.birthday_is_leap_month?-Number(p.birthday_lunar_month):Number(p.birthday_lunar_month),Number(p.birthday_lunar_day)).getSolar();return s.getYear()*10000+s.getMonth()*100+s.getDay()}return Number(String(p.birthday_year).padStart(4,'0')+String(p.birthday_lunar_month).padStart(2,'0')+String(p.birthday_lunar_day).padStart(2,'0'))}catch(e){}
    }
    if(p.birthday){const d=String(p.birthday).slice(0,10).replace(/-/g,'');return Number(d)||null}
    return null;
  }
  function kinGender(p){return p?.gender||((/아들|손자|외손자|사위|남편/.test(p?.relationship||''))?'male':(/딸|손녀|외손녀|며느리|아내/.test(p?.relationship||''))?'female':null)}
  function kinshipLabel(viewerId,targetId,people){
    if(!viewerId||!targetId||viewerId===targetId)return viewerId===targetId?'나':'가족';
    const byId=new Map(people.map(p=>[p.id,p])),v=byId.get(viewerId),t=byId.get(targetId);if(!v||!t)return '가족';
    const parents=p=>{if(!p)return [];const direct=people.filter(x=>x.id===p.parent_profile_id);const other=direct.flatMap(x=>people.filter(y=>y.id===x.spouse_profile_id||y.spouse_profile_id===x.id));return [...new Map([...direct,...other].map(x=>[x.id,x])).values()]};
    const ancestorDistance=(desc,anc)=>{let frontier=[desc],seen=new Set([desc.id]);for(let depth=1;depth<=12;depth++){frontier=frontier.flatMap(x=>parents(x)).filter(x=>{if(seen.has(x.id))return false;seen.add(x.id);return true});if(frontier.some(x=>x.id===anc.id))return depth;if(!frontier.length)break}return 0};
    const spouses=p=>people.filter(x=>x.id===p.spouse_profile_id||x.spouse_profile_id===p.id);
    const vg=kinGender(v),tg=kinGender(t);
    const isOlder=(a,b)=>{const x=kinBirthKey(a),y=kinBirthKey(b);return x&&y?x<y:null};
    const siblings=(a,b)=>{if(!a||!b)return false;const ap=parents(a).map(x=>x.id);return parents(b).some(x=>ap.includes(x.id))};
    const parentOf=(a,b)=>!!a&&!!b&&parents(b).some(x=>x.id===a.id);
    const spouseOf=(a,b)=>a.spouse_profile_id===b.id||b.spouse_profile_id===a.id;
    const sex=(g,m,f,n)=>g==='male'?m:g==='female'?f:n;
    const siblingWord=(viewer,target)=>{const older=isOlder(target,viewer);if(older===true)return vg==='male'?sex(tg,'형','누나','손위 형제자매') : sex(tg,'오빠','언니','손위 형제자매');if(older===false)return sex(tg,'남동생','여동생','동생');return '형제자매'};
    if(spouseOf(v,t))return vg==='male'?'아내':'남편';
    if(parentOf(t,v))return sex(tg,'아버지','어머니','부모님');
    if(parentOf(v,t))return sex(tg,'아들','딸','자녀');
    const up=ancestorDistance(v,t),down=ancestorDistance(t,v);
    if(up===2){const pathParent=parents(v).find(x=>ancestorDistance(x,t)===1);const side=kinGender(pathParent)==='female'?'외':'친';return tg==='male'?side+'할아버지':tg==='female'?side+'할머니':'조부모'}
    if(down===2)return sex(tg,'손자','손녀','손주');
    if(up>2)return sex(tg,'조상','조상','조상');
    if(down>2)return sex(tg,'후손','후손','후손');
    if(siblings(v,t))return siblingWord(v,t);
    const vp=parents(v)[0],tp=parents(t)[0];
    // A parent's sibling is an aunt/uncle; a sibling's child is a niece/nephew.
    if(vp&&siblings(vp,t))return kinGender(vp)==='female'?sex(tg,'외삼촌','이모','외가 친족'):sex(tg,'삼촌','고모','친가 친족');
    const targetParent=t.parent_profile_id?byId.get(t.parent_profile_id):null;if(targetParent&&siblings(v,targetParent))return '조카';
    if(vp&&tp&&siblings(vp,tp)){const older=isOlder(t,v),vgp=kinGender(vp),tgp=kinGender(tp),base=vgp==='female'?(tgp==='male'?'외사촌':'이종사촌'):(tgp==='female'?'고종사촌':'친사촌');if(older===true)return base+(vg==='male'?(tg==='male'?' 형':' 누나'):(tg==='male'?' 오빠':' 언니'));if(older===false)return base+' 동생';return base}
    // In-law relationships are derived by traversing the spouse edge.
    const vs=spouses(v)[0],ts=spouses(t)[0];
    if(vs&&parentOf(t,vs))return vg==='male'?(tg==='female'?'장모님':'장인어른'):(tg==='female'?'시어머니':'시아버지');
    const targetSpouse=spouses(t)[0];if(targetSpouse&&parentOf(v,targetSpouse))return tg==='female'?'며느리':'사위';
    if(vs&&siblings(vs,t)){if(vg==='male')return sex(tg,'처남','처제','처가 형제자매');const older=isOlder(t,vs);if(tg==='female')return older===true?'손위 시누이':older===false?'손아래 시누이':'시누이';return older===true?'아주버님':'도련님'}
    if(vs&&ts&&siblings(vs,ts)&&spouseOf(t,ts))return vg==='male'?'처남댁':'시매부';
    if(ts&&siblings(v,ts))return vg==='male'?(sex(tg,'매형','형수','형제자매의 배우자')):(sex(tg,'제부','올케','형제자매의 배우자'));
    if(vs&&siblings(vs,ts)&&spouseOf(t,ts))return vg==='male'?'처남댁':'시매부';
    if(vp&&parentOf(vp,ts||{}))return tg==='female'?'며느리':'사위';
    if(vs&&targetParent&&siblings(vs,targetParent))return vg==='male'?'처조카':'시조카';
    if(vp&&ts&&siblings(vp,ts)&&spouseOf(t,ts))return kinGender(vp)==='female'?'외숙모':'큰어머니·작은어머니';
    if(vp&&ts&&siblings(vp,ts))return kinGender(vp)==='female'?'이모부':'고모부';
    if(vs&&tp&&siblings(vs,tp))return '장인·장모 또는 시부모';
    if(vs&&targetParent&&siblings(vs,targetParent))return '시조카';
    if(ts&&parentOf(ts,v))return '장인·장모 또는 시부모';
    if(vp&&parentOf(t,vp))return sex(tg,'사촌','사촌','사촌');
    return t.relationship||'가족';
  }
  window.tanosieKinshipLabel=(viewerId,targetId,people)=>{
    const ko=kinshipLabel(viewerId,targetId,people);if(window.tanosieI18n?.getLanguage?.()!=='zh')return ko;
    const z={'나':'我','가족':'家人','아내':'妻子','남편':'丈夫','아버지':'父亲','어머니':'母亲','아들':'儿子','딸':'女儿','자녀':'子女','형':'哥哥','누나':'姐姐','오빠':'哥哥','언니':'姐姐','남동생':'弟弟','여동생':'妹妹','형제자매':'兄弟姐妹','할아버지':'祖父','할머니':'祖母','조부모':'祖父母','손자':'孙子','손녀':'孙女','손주':'孙辈','삼촌':'叔叔','외삼촌':'舅舅','고모':'姑姑','이모':'姨妈','조카':'侄子/侄女','사촌':'表/堂兄弟姐妹','매형':'姐夫','형수':'嫂子','올케':'弟媳','제부':'妹夫','처남':'妻弟','처제':'妻妹','시누이':'大姑子/小姑子','손위 시누이':'大姑姐','손아래 시누이':'小姑子','시숙':'大伯子/小叔子','아주버님':'大伯哥','도련님':'小叔子','시매부':'姑姐夫','시조카':'配偶的侄子/侄女','처조카':'妻侄/妻甥','외숙모':'舅妈','장모님':'岳母','장인어른':'岳父','고종사촌':'姑表兄弟姐妹','고종사촌 형':'姑表哥','고종사촌 누나':'姑表姐','고종사촌 오빠':'姑表哥','고종사촌 언니':'姑表姐','고종사촌 동생':'姑表弟妹','외사촌':'舅表兄弟姐妹','외사촌 형':'舅表哥','외사촌 누나':'舅表姐','외사촌 오빠':'舅表哥','외사촌 언니':'舅表姐','외사촌 동생':'舅表弟妹','이종사촌':'姨表兄弟姐妹','친사촌':'堂兄弟姐妹','친사촌 형':'堂兄','친사촌 누나':'堂姐','친사촌 동생':'堂弟妹','처남댁':'弟媳','며느리':'儿媳','사위':'女婿','시어머니':'婆婆','시아버지':'公公','조카며느리':'侄媳','조카사위':'侄女婿'};
    return z[ko]||ko;
  };
  function quickInitial(v){const s=String(v||'').trim();return s?Array.from(s).slice(-1)[0]:'?'}
  function quickInitial(v){const s=String(v||'').trim();return s?Array.from(s).slice(-1)[0]:'?'}
  function quickEsc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  async function openFamilyQuickMenu(profileId,contextText=''){
    try{
      const client=window.tanosieSb||window.supabase?.createClient?.('https://twqpipegqnznhmngzmqn.supabase.co','sb_publishable_nvXeCsaRvQqmNy_IcgJ4vw_6vsZuLyi');
      if(!client)throw new Error('가족 정보를 불러올 수 없습니다.');
      const {data:sessionData}=await client.auth.getSession(),session=sessionData?.session;
      if(!session){location.href='index.html';return}
      const [{data:p,error},{data:me},{data:kinPeople}]=await Promise.all([
        client.from('family_profiles').select('id,family_id,display_name,gender,relationship,avatar_path,profile_intro,profile_visibility,parent_profile_id,spouse_profile_id,birthday,birthday_calendar_type,birthday_is_leap_month,birthday_lunar_month,birthday_lunar_day,birthday_year').eq('id',profileId).maybeSingle(),
        client.from('app_users').select('profile_id,family_id').eq('user_id',session.user.id).maybeSingle(),
        client.from('family_profiles').select('id,gender,relationship,parent_profile_id,spouse_profile_id,birthday,birthday_calendar_type,birthday_is_leap_month,birthday_lunar_month,birthday_lunar_day,birthday_year')
      ]);
      if(error)throw error;if(!p)throw new Error('가족 프로필을 찾을 수 없습니다.');
      let avatar='';if(p.avatar_path){const {data:v}=await client.storage.from('family-board').createSignedUrl(p.avatar_path,3600);avatar=v?.signedUrl||''}
      const visibility=p.profile_visibility||{},self=me?.profile_id===p.id,zh=window.tanosieI18n?.getLanguage()==='zh';
      const relation=visibility.relationship===false?'가족 구성원':(me?.profile_id&&window.tanosieKinshipLabel?window.tanosieKinshipLabel(me.profile_id,p.id,kinPeople||[]):(p.relationship||'가족 구성원'));
      const intro=p.profile_intro||'우리 가족의 소중한 구성원이에요.';const contextLine=contextText?' · '+quickEsc(contextText):'';
      const card=document.getElementById('tanosieQuickCard');
      card.innerHTML='<button class="qclose" type="button" aria-label="닫기">×</button><div class="qhead">'+(avatar?'<img class="qavatar" id="tanosieQuickAvatar" src="'+quickEsc(avatar)+'" alt="">':'<div class="qavatar" style="display:grid;place-items:center;font-size:30px;font-weight:900;color:#54734f">'+quickEsc(quickInitial(p.display_name))+'</div>')+'<div><div class="qname">'+quickEsc(p.display_name)+'</div><div class="qsub">'+quickEsc(relation)+contextLine+'</div></div></div><div class="qintro">'+quickEsc(intro)+'</div><div class="qactions"><a class="primary" href="profile.html?id='+encodeURIComponent(p.id)+'">👤 '+(zh?'查看资料':'정보 보기')+'</a><a href="social.html?to='+encodeURIComponent(p.id)+'#messages" '+(self?'aria-disabled="true" style="opacity:.4;pointer-events:none"':'')+'>💬 '+(zh?'发送消息':'메시지 보내기')+'</a><a href="fashion.html?gift='+encodeURIComponent(p.id)+'" '+(self?'aria-disabled="true" style="opacity:.4;pointer-events:none"':'')+'>🎁 '+(zh?'赠送礼物':'선물하기')+'</a><a href="fashion.html?profile='+encodeURIComponent(p.id)+'">👗 '+(self?(zh?'装扮我的形象':'내 아바타 꾸미기'):(zh?'查看穿搭':'아바타 구경하기'))+'</a><a href="#" id="tanosieQuickZoom" '+(!avatar?'aria-disabled="true" style="opacity:.4;pointer-events:none"':'')+'>🔍 '+(zh?'放大照片':'사진 크게 보기')+'</a></div>';
      card.querySelector('.qclose').onclick=()=>quickOverlay.classList.remove('open');
      const zoom=card.querySelector('#tanosieQuickZoom');if(avatar)zoom.onclick=e=>{e.preventDefault();photoZoom.querySelector('img').src=avatar;photoZoom.classList.add('open')};
      quickOverlay.classList.add('open');
    }catch(e){alert('가족 메뉴를 열지 못했습니다: '+(e.message||e))}
  }
  window.tanosieOpenFamilyQuickMenu=(profileId,contextText)=>openFamilyQuickMenu(profileId,contextText);
  document.addEventListener('click',e=>{
    const avatar=e.target.closest('[data-family-profile-id]');
    if(avatar){const id=avatar.getAttribute('data-family-profile-id');if(id){e.preventDefault();openFamilyQuickMenu(id);return}}
    const link=e.target.closest('a[href*="profile.html?id="]');if(!link)return;
    const url=new URL(link.href,location.href),profileId=url.searchParams.get('id');if(!profileId)return;
    e.preventDefault();openFamilyQuickMenu(profileId);
  });
  function render(){
    const path=location.pathname.split('/').pop()||'index.html';
    const isAdmin=currentRole==='admin';
    const identity=window.tanosieAccountIdentity,profile=window.tanosieProfileContext,zh=window.tanosieI18n?.getLanguage()==='zh';const identityName=identity?.display_name?(zh?(window.tanosieI18n?.t(identity.display_name)||identity.display_name):identity.display_name):'';const displayName=isAdmin?(zh?'管理员':'관리자님'):(identityName||profile?.displayName|| (zh?'家人们':'가족 여러분'));
    const links=[{href:'home.html',label:zh?'首页':'첫 화면',icon:icons.home},{href:'calendar.html',label:zh?'家庭日历':'가족 달력',icon:icons.calendar},{href:'location.html',label:zh?'家庭位置':'가족 위치',icon:icons.location},{href:'wishes.html',label:zh?'心愿商店':'소원상점',icon:icons.wish},{href:'board.html',label:zh?'家庭留言板':'가족 게시판',icon:icons.calendar},{href:'family.html',label:zh?'家庭信息·积分':'가족 정보·포인트',icon:icons.calendar},{href:'health.html',label:zh?'家庭健康':'가족 건강',icon:icons.health},{href:'mbti.html',label:zh?'MBTI 测试':'MBTI 검사',icon:icons.mbti},...(isAdmin?[{href:'admin.html',label:zh?'管理员菜单':'관리자 메뉴',icon:icons.admin}]:[])];
    const languageLabel=zh?'한국어':'中文';
    root.innerHTML='<header class="navshell"><span class="sparkle" aria-hidden="true">✦</span><a class="brand" href="home.html">'+mascot+'<span><span class="brandname">TANOSIE</span><span class="brandtag" style="display:block">'+(zh?'家人之间，温暖每一天':'우리 가족, 오늘도 다정하게')+'</span></span></a><nav class="navlinks" aria-label="주요 메뉴">'+links.map(x=>'<a class="navlink '+(path===x.href?'active':'')+'" href="'+x.href+'" '+(path===x.href?'aria-current="page"':'')+'>'+x.icon+'<span>'+x.label+'</span></a>').join('')+'</nav><div class="navright"><span class="hello">'+displayName+(zh?', 欢迎回来 ♡':', 반가워요 ♡')+'</span><button class="nav-alert" type="button" id="tanosieNotifications" aria-label="알림함" title="알림함">🔔<span class="navbadge" hidden></span></button><button class="password" type="button" id="tanosieChangePassword">'+(zh?'修改密码':'비밀번호 변경')+'</button><button class="language" type="button" id="tanosieLanguage" aria-label="언어 변경">'+languageLabel+'</button><button class="logout" type="button" id="tanosieNavLogout">'+(zh?'退出登录':'로그아웃')+'</button></div></header>';
    initFamilyNotificationBadge();
    root.querySelector('#tanosieNotifications').addEventListener('click',()=>{location.href='social.html#notifications'});
    root.querySelector('#tanosieLanguage').addEventListener('click',()=>{const next=window.tanosieI18n?.getLanguage()==='zh'?'ko':'zh';window.tanosieI18n?.setLanguage(next);});
    root.querySelector('#tanosieChangePassword').addEventListener('click',()=>openPasswordDialog());

    root.querySelector('#tanosieNavLogout').addEventListener('click',()=>{const existing=document.getElementById('logout');if(existing)existing.click();else location.href='index.html';});
  }

  function openPasswordDialog(){
    let dialog=document.getElementById('tanosiePasswordDialog');
    if(!dialog){
      dialog=document.createElement('dialog');dialog.id='tanosiePasswordDialog';
      document.body.appendChild(dialog);
      dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
      dialog.addEventListener('submit',async e=>{
        if(e.target.id!=='tanosiePasswordForm')return;e.preventDefault();
        const zh=window.tanosieI18n?.getLanguage()==='zh',current=dialog.querySelector('#currentPassword').value,next=dialog.querySelector('#newPassword').value,confirmNext=dialog.querySelector('#confirmPassword').value,msg=dialog.querySelector('#passwordMessage'),btn=dialog.querySelector('#passwordSubmit');
        msg.textContent='';
        if(next.length<8){msg.textContent=zh?'新密码至少需要 8 个字符。':'새 비밀번호는 8자 이상이어야 합니다.';return}
        if(next!==confirmNext){msg.textContent=zh?'两次输入的新密码不一致。':'새 비밀번호가 서로 일치하지 않습니다.';return}
        if(current===next){msg.textContent=zh?'新密码不能与当前密码相同。':'새 비밀번호는 현재 비밀번호와 달라야 합니다.';return}
        btn.disabled=true;btn.textContent=zh?'正在保存…':'변경 중…';
        try{
          const client=window.tanosieSb||window.supabase.createClient('https://twqpipegqnznhmngzmqn.supabase.co','sb_publishable_nvXeCsaRvQqmNy_IcgJ4vw_6vsZuLyi');
          const {data,error}=await client.auth.getUser();if(error||!data.user?.email)throw error||new Error('로그인 계정을 확인하지 못했습니다.');
          const verified=await client.auth.signInWithPassword({email:data.user.email,password:current});
          if(verified.error)throw new Error(zh?'当前密码不正确。':'현재 비밀번호가 올바르지 않습니다.');
          const changed=await client.auth.updateUser({password:next});if(changed.error)throw changed.error;
          msg.style.color='#3e7a4b';msg.textContent=zh?'密码修改成功。':'비밀번호가 변경되었습니다.';
          dialog.querySelector('#tanosiePasswordForm').reset();setTimeout(()=>dialog.close(),900);
        }catch(err){msg.style.color='#9b5142';msg.textContent=(zh?'修改失败：':'변경 실패: ')+(err.message||'Unknown error')}
        finally{btn.disabled=false;btn.textContent=zh?'保存新密码':'새 비밀번호 저장'}
      });
    }
    const zh=window.tanosieI18n?.getLanguage()==='zh';
    dialog.innerHTML='<form id="tanosiePasswordForm"><h2>'+(zh?'修改个人密码':'내 비밀번호 변경')+'</h2><p>'+(zh?'请先输入当前密码，再设置新的密码。新密码至少 8 个字符。':'현재 비밀번호를 확인한 뒤 새 비밀번호를 설정합니다. 새 비밀번호는 8자 이상으로 입력해 주세요.')+'</p><label for="currentPassword">'+(zh?'当前密码':'현재 비밀번호')+'</label><input id="currentPassword" type="password" autocomplete="current-password" required><label for="newPassword">'+(zh?'新密码':'새 비밀번호')+'</label><input id="newPassword" type="password" autocomplete="new-password" minlength="8" required><label for="confirmPassword">'+(zh?'确认新密码':'새 비밀번호 확인')+'</label><input id="confirmPassword" type="password" autocomplete="new-password" minlength="8" required><div class="message" id="passwordMessage" role="status"></div><div class="actions"><button type="button" class="secondary" id="passwordCancel">'+(zh?'取消':'취소')+'</button><button type="submit" id="passwordSubmit">'+(zh?'保存新密码':'새 비밀번호 저장')+'</button></div></form>';
    dialog.querySelector('#passwordCancel').onclick=()=>dialog.close();dialog.showModal();dialog.querySelector('#currentPassword').focus();
  }

  document.addEventListener('tanosie-language-change',()=>render());
  window.tanosieSetRole=(role)=>{currentRole=role;render();};window.tanosieSetAccountIdentity=(identity)=>{window.tanosieAccountIdentity=identity||null;render();if(identity&&window.tanosieSb){(async()=>{try{const {data:a}=await window.tanosieSb.from('app_users').select('profile_id').eq('user_id',(await window.tanosieSb.auth.getUser()).data.user.id).maybeSingle();if(!a?.profile_id)return;const {data:p}=await window.tanosieSb.from('family_profiles').select('display_name,avatar_path').eq('id',a.profile_id).maybeSingle();if(!p)return;let avatarUrl='';if(p.avatar_path){const {data:signed}=await window.tanosieSb.storage.from('family-board').createSignedUrl(p.avatar_path,3600);avatarUrl=signed?.signedUrl||'';}window.tanosieSetProfileContext({displayName:p.display_name,avatarUrl});}catch(e){}})()}};window.tanosieSetProfileContext=(profile)=>{window.tanosieProfileContext=profile||null;render();};
  render();

})();