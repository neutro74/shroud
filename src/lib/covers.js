// Cover pages for the cloak: what shows over Veil while you look away. Each is a small page drawn live at the
// window's size (so it never looks stretched or zoomed) in the site's signed-in look, with its real icon.
import { asset } from './engines.js';

const icon = (id) => asset(`cloak/${id}.png`);
const G = `font-family:'Google Sans',Roboto,Arial,sans-serif;`;
const base = `*{box-sizing:border-box;margin:0}html,body{height:100%;overflow:hidden}body{${G}color:#1f1f1f;background:#fff;font-size:14px}
.row{display:flex;align-items:center}.grow{flex:1}.av{width:32px;height:32px;border-radius:50%;background:#5f6368;color:#fff;display:grid;place-items:center;font-size:14px}
.dots{width:22px;height:22px;display:grid;grid-template-columns:repeat(3,4px);gap:3px;place-content:center}.dots i{width:4px;height:4px;border-radius:50%;background:#5f6368}
.burger{width:18px;height:12px;border-top:2px solid #5f6368;border-bottom:2px solid #5f6368;position:relative}.burger:after{content:'';position:absolute;left:0;right:0;top:3px;border-top:2px solid #5f6368}
.bar{height:9px;border-radius:5px;background:#e8eaed}`;
const dots = '<span class="dots">' + '<i></i>'.repeat(9) + '</span>';
const page = (css, body) => `<!doctype html><html><head><meta charset="utf-8"><style>${base}${css}</style></head><body>${body}</body></html>`;
const gHeader = (id, name, { search = '', extra = '' } = {}) =>
  `<header class="row" style="height:64px;padding:0 16px;gap:16px;border-bottom:1px solid #e0e0e0">
    <span class="burger"></span><img src="${icon(id)}" width="32" height="32"><span style="font-size:22px;color:#444746">${name}</span>
    ${search ? `<div class="row" style="margin-left:70px;flex:0 1 720px;height:48px;border-radius:24px;background:#e9eef6;padding:0 18px;color:#444746;gap:14px"><span style="width:16px;height:16px;border:2px solid #444746;border-radius:50%"></span>${search}</div>` : ''}
    <span class="grow"></span>${extra}${dots}<span class="av">S</span></header>`;

const COVERS = {
  google: () =>
    page(
      `.top{justify-content:flex-end;gap:16px;padding:14px 20px;font-size:13px}.top a{color:#1f1f1f}main{display:flex;flex-direction:column;align-items:center;margin-top:22vh}
      .logo{font-size:92px;font-weight:500;letter-spacing:-4px;font-family:'Product Sans',Arial,sans-serif}.box{margin-top:28px;width:min(584px,90vw);height:48px;border:1px solid #dfe1e5;border-radius:24px;box-shadow:0 1px 6px rgba(32,33,36,.18)}
      .btns{margin-top:30px;display:flex;gap:12px}.btns span{background:#f8f9fa;border-radius:4px;padding:10px 16px;font-size:14px;color:#3c4043}footer{position:fixed;bottom:0;left:0;right:0;background:#f2f2f2;color:#70757a;padding:15px 30px;font-size:14px}`,
      `<div class="row top"><a>Gmail</a><a>Images</a>${dots}<span class="av">S</span></div>
      <main><div class="logo"><span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">l</span><span style="color:#ea4335">e</span></div>
      <div class="box"></div><div class="btns"><span>Google Search</span><span>I'm Feeling Lucky</span></div></main><footer>United States</footer>`,
    ),

  classroom: () => {
    const classes = [
      ['AP Biology', 'Period 2', '#1e8e3e'],
      ['English 11', 'Period 3', '#1967d2'],
      ['Algebra II', 'Period 1', '#e8710a'],
      ['US History', 'Period 5', '#9334e6'],
      ['Chemistry', 'Period 4', '#129eaf'],
      ['Spanish II', 'Period 6', '#d93025'],
    ];
    return page(
      `.side{width:300px;padding:12px 12px 0 0;border-right:1px solid #e0e0e0}.side div{height:48px;border-radius:0 24px 24px 0;display:flex;align-items:center;gap:20px;padding-left:26px;color:#1f1f1f}
      .side .on{background:#e8f0fe;color:#1967d2;font-weight:500}.side i{width:20px;height:20px;border-radius:4px;border:2px solid currentColor;opacity:.7}
      .grid{flex:1;padding:24px;display:grid;grid-template-columns:repeat(auto-fill,302px);gap:24px;align-content:start;overflow:hidden}
      .card{border:1px solid #dadce0;border-radius:8px;overflow:hidden;height:296px;display:flex;flex-direction:column}.head{height:100px;padding:16px;color:#fff;position:relative}
      .head b{font-size:22px;font-weight:400;display:block}.head span{font-size:14px;opacity:.95}.head .t{position:absolute;left:16px;bottom:12px;font-size:13px}
      .card .body{flex:1}.card .foot{height:52px;border-top:1px solid #dadce0}`,
      gHeader('classroom', 'Classroom', { extra: '<span style="font-size:26px;color:#5f6368">+</span>' }) +
        `<div class="row" style="align-items:stretch;height:calc(100% - 64px)"><nav class="side"><div class="on"><i></i>Home</div><div><i></i>Calendar</div><div><i></i>Teaching</div><div><i></i>Enrolled</div><div><i></i>To-do</div><div><i></i>Archived classes</div><div><i></i>Settings</div></nav>
        <div class="grid">${classes.map(([n, p, c]) => `<div class="card"><div class="head" style="background:${c}"><b>${n}</b><span>${p}</span><span class="t">Mr. Anderson</span></div><div class="body"></div><div class="foot"></div></div>`).join('')}</div></div>`,
    );
  },

  gmail: () => {
    const mail = [
      ['Google Classroom', 'Due tomorrow: Lab report 4', 'AP Biology - Your teacher posted a reminder for the assignment', '9:41 AM'],
      ['Ms. Patel', 'Essay feedback', 'I left comments on your draft. Overall a strong argument, but the second paragraph', '8:02 AM'],
      ['Canvas Notifications', 'New announcement: Unit 5 review', 'Review packet is now posted under Modules. Quiz moved to Friday', 'Dec 1'],
      ['Google Classroom', 'New material: Chapter 12 notes', 'US History - Read pages 340 to 362 before class', 'Nov 30'],
      ['Counseling Office', 'Course selection for next year', 'Please meet with your counselor before the deadline to choose', 'Nov 30'],
      ['Mr. Anderson', 'Re: Group project', 'Sounds good. Make sure everyone in the group submits the peer review', 'Nov 29'],
      ['Khan Academy', 'Your weekly progress', 'You completed 4 skills this week. Keep going with Algebra II', 'Nov 29'],
      ['School Library', 'Book due soon', 'The book you borrowed is due back on Friday', 'Nov 28'],
      ['Google Classroom', 'Graded: Quiz 3', 'Algebra II - Your quiz has been returned', 'Nov 27'],
      ['Athletics', 'Practice schedule update', 'Practice is moved to the main gym this week', 'Nov 26'],
      ['Ms. Patel', 'Reading for Monday', 'Please finish chapters 6 and 7 and bring your annotations', 'Nov 25'],
      ['Student Council', 'Spirit week ideas', 'Vote on the themes for next month by filling out the form', 'Nov 24'],
    ];
    return page(
      `body{background:#f6f8fc}.side{width:256px;padding:8px 12px 0 8px}.compose{width:142px;height:56px;border-radius:16px;background:#c2e7ff;display:flex;align-items:center;justify-content:center;margin:8px 0 16px;font-weight:500}
      .side div.f{height:32px;border-radius:0 16px 16px 0;display:flex;align-items:center;padding-left:26px;justify-content:space-between;padding-right:16px}.side .on{background:#d3e3fd;font-weight:700}
      .list{flex:1;background:#fff;border-radius:16px;margin:0 16px 16px 0;overflow:hidden}.tools{height:48px;border-bottom:1px solid #f1f1f1}
      .m{height:40px;display:flex;align-items:center;gap:12px;padding:0 16px;border-bottom:1px solid #f1f1f1;white-space:nowrap}.m.u{font-weight:700}.m.r{background:#f2f6fc}
      .m .s{width:200px;overflow:hidden;text-overflow:ellipsis}.m .p{flex:1;overflow:hidden;text-overflow:ellipsis}.m .p em{font-style:normal;color:#5f6368;font-weight:400}.m .d{font-size:12px}
      .ck{width:18px;height:18px;border:2px solid #9aa0a6;border-radius:2px}`,
      gHeader('gmail', 'Gmail', { search: 'Search mail' }).replace('border-bottom:1px solid #e0e0e0', '') +
        `<div class="row" style="align-items:stretch;height:calc(100% - 64px)"><nav class="side"><div class="compose">Compose</div><div class="f on">Inbox<span>3</span></div><div class="f">Starred</div><div class="f">Snoozed</div><div class="f">Sent</div><div class="f">Drafts<span>1</span></div><div class="f">More</div></nav>
        <div class="list"><div class="tools"></div>${mail.map(([s, t, p, d], i) => `<div class="m ${i < 3 ? 'u' : 'r'}"><span class="ck"></span><span class="s">${s}</span><span class="p">${t} <em>- ${p}</em></span><span class="d">${d}</span></div>`).join('')}</div></div>`,
    );
  },

  drive: () => {
    const files = [
      ['Lab report 4', 'doc', 'me', 'Dec 1'],
      ['English essay draft', 'doc', 'me', 'Nov 30'],
      ['US History notes', 'doc', 'me', 'Nov 29'],
      ['Group project slides', 'slide', 'Mr. Anderson', 'Nov 28'],
      ['Chemistry data', 'sheet', 'me', 'Nov 27'],
      ['Spanish vocab', 'doc', 'me', 'Nov 25'],
      ['Algebra II practice', 'doc', 'me', 'Nov 22'],
      ['College essay ideas', 'doc', 'me', 'Nov 20'],
      ['Science fair', 'slide', 'me', 'Nov 18'],
      ['Reading log', 'sheet', 'me', 'Nov 15'],
    ];
    const col = { doc: '#4285f4', slide: '#fbbc04', sheet: '#34a853' };
    return page(
      `body{background:#f8fafd}.side{width:256px;padding:8px 12px 0 8px}.new{width:104px;height:56px;border-radius:16px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;margin:8px 0 16px;font-weight:500}
      .side div.f{height:32px;border-radius:16px;display:flex;align-items:center;padding-left:18px}.side .on{background:#c2e7ff;font-weight:500}
      .main{flex:1;background:#fff;border-radius:16px;margin:0 16px 16px 0;padding:16px 24px;overflow:hidden}h2{font-size:24px;font-weight:400;margin:4px 0 20px}
      .r{display:flex;align-items:center;height:48px;border-bottom:1px solid #e0e0e0;gap:16px}.r .n{flex:1;display:flex;align-items:center;gap:14px}.r .k{width:18px;height:20px;border-radius:2px}.r span{color:#444746;width:160px}.hd{color:#444746;font-weight:500;height:40px}`,
      gHeader('drive', 'Drive', { search: 'Search in Drive' }).replace('border-bottom:1px solid #e0e0e0', '') +
        `<div class="row" style="align-items:stretch;height:calc(100% - 64px)"><nav class="side"><div class="new">+ New</div><div class="f">Home</div><div class="f on">My Drive</div><div class="f">Computers</div><div class="f">Shared with me</div><div class="f">Recent</div><div class="f">Starred</div><div class="f">Trash</div></nav>
        <div class="main"><h2>My Drive</h2><div class="r hd"><div class="n">Name</div><span>Owner</span><span>Last modified</span></div>
        ${files.map(([n, k, o, d]) => `<div class="r"><div class="n"><i class="k" style="background:${col[k]}"></i>${n}</div><span>${o}</span><span>${d}</span></div>`).join('')}</div></div>`,
    );
  },

  docs: () =>
    page(
      `body{background:#f9fbfd}.tb{height:40px;margin:0 16px;border-radius:24px;background:#edf2fa}.menu{gap:16px;font-size:14px;color:#444746}
      .paper{width:min(816px,92vw);margin:16px auto 0;background:#fff;box-shadow:0 1px 3px rgba(60,64,67,.15);height:calc(100% - 140px);padding:96px 96px 0;font-family:Arial,sans-serif;font-size:15px;line-height:2;color:#000;overflow:hidden}
      .paper p{text-indent:48px}.share{background:#c2e7ff;border-radius:20px;padding:10px 22px;font-weight:500}`,
      `<header class="row" style="height:64px;padding:0 16px;gap:12px"><img src="${icon('docs')}" width="28" height="36" style="object-fit:contain"><div><div style="font-size:18px">English essay draft</div>
      <div class="row menu"><span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span><span>Tools</span><span>Extensions</span><span>Help</span></div></div><span class="grow"></span><span class="share">Share</span><span class="av">S</span></header>
      <div class="tb"></div><div class="paper"><p style="text-align:center;text-indent:0">The Role of Setting in <i>Of Mice and Men</i></p>
      <p>In John Steinbeck's novella, the setting does far more than provide a backdrop for the story. The Salinas Valley, the bunkhouse and the clearing by the river each shape how the characters act and what they hope for.</p>
      <p>The novella opens and closes in the same place, a quiet pool along the Salinas River. At the start, it is a place of safety where George and Lennie can talk about their dream of owning a farm. By the end, the same clearing becomes the place where that dream ends, which shows how fragile it always was.</p>
      <p>The bunkhouse, by contrast, is bare and temporary. Its few belongings and plain walls reflect the lonely lives of the ranch workers, who move from job to job without</p></div>`,
    ),

  slides: () =>
    page(
      `body{background:#f9fbfd}.tb{height:40px;margin:0 16px;border-radius:24px;background:#edf2fa}.menu{gap:16px;font-size:14px;color:#444746}
      .wrap{display:flex;height:calc(100% - 120px);padding:12px 16px 0;gap:16px}.thumbs{width:180px;display:flex;flex-direction:column;gap:14px}.thumbs div{height:92px;border:1px solid #dadce0;border-radius:4px;background:#fff}.thumbs .on{border:2px solid #0b57d0}
      .stage{flex:1;display:grid;place-items:start center}.slide{width:min(100%,960px);aspect-ratio:16/9;background:#fff;box-shadow:0 1px 3px rgba(60,64,67,.2);display:flex;flex-direction:column;justify-content:center;padding:0 8%}
      .slide h1{font-size:44px;font-weight:400}.slide p{font-size:22px;color:#5f6368;margin-top:12px}.share{background:#c2e7ff;border-radius:20px;padding:10px 22px;font-weight:500}`,
      `<header class="row" style="height:64px;padding:0 16px;gap:12px"><img src="${icon('slides')}" width="28" height="36" style="object-fit:contain"><div><div style="font-size:18px">Group project slides</div>
      <div class="row menu"><span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span><span>Slide</span><span>Arrange</span><span>Tools</span><span>Help</span></div></div><span class="grow"></span><span class="share">Slideshow</span><span class="av">S</span></header>
      <div class="tb"></div><div class="wrap"><div class="thumbs"><div class="on"></div><div></div><div></div><div></div><div></div></div><div class="stage"><div class="slide"><h1>The Water Cycle</h1><p>Evaporation, condensation and precipitation</p></div></div></div>`,
    ),

  canvas: () => {
    const cards = [
      ['AP Biology', '#127a1b'],
      ['English 11', '#0b9be3'],
      ['Algebra II', '#bd3c14'],
      ['US History', '#65499d'],
      ['Chemistry', '#008400'],
      ['Spanish II', '#d41e00'],
    ];
    return page(
      `body{font-family:Lato,'Helvetica Neue',Arial,sans-serif;color:#2d3b45}.nav{width:84px;background:#394b58;display:flex;flex-direction:column;align-items:center;padding-top:12px;gap:22px}
      .nav i{width:30px;height:30px;border-radius:6px;background:rgba(255,255,255,.75)}.nav .logo{width:44px;height:44px;border-radius:50%;background:#e66135}
      main{flex:1;padding:0 36px;overflow:hidden}h1{font-size:30px;font-weight:300;padding:18px 0;border-bottom:1px solid #c7cdd1}.grid{display:grid;grid-template-columns:repeat(auto-fill,262px);gap:36px 24px;margin-top:28px}
      .c{height:250px;box-shadow:0 2px 5px rgba(0,0,0,.3);border-radius:4px;overflow:hidden}.c .h{height:146px}.c b{display:block;padding:12px 14px 2px;font-size:16px}.c span{padding:0 14px;color:#6b7780;font-size:14px}
      .todo{width:300px;padding:24px;border-left:1px solid #c7cdd1}.todo h3{font-size:16px;margin-bottom:16px}.todo div{border-bottom:1px solid #c7cdd1;padding:10px 0;font-size:14px}`,
      `<div class="row" style="align-items:stretch;height:100%"><nav class="nav"><span class="logo"></span><i></i><i></i><i></i><i></i><i></i><i></i></nav>
      <main><h1>Dashboard</h1><div class="grid">${cards.map(([n, c]) => `<div class="c"><div class="h" style="background:${c}"></div><b>${n}</b><span>${n.toUpperCase().replace(/ /g, '-')}-01</span></div>`).join('')}</div></main>
      <aside class="todo"><h3>To Do</h3><div>Lab report 4<br><small>AP Biology · due Dec 3</small></div><div>Unit 5 review<br><small>Algebra II · due Dec 4</small></div><div>Chapter 12 reading<br><small>US History · due Dec 5</small></div></aside></div>`,
    );
  },

  schoology: () =>
    page(
      `body{font-family:'Helvetica Neue',Arial,sans-serif;background:#f2f4f5}.top{height:56px;background:#0677ba;color:#fff;padding:0 20px;gap:28px;font-weight:600;font-size:14px}
      .wrap{display:flex;gap:20px;max-width:1180px;margin:20px auto;padding:0 20px}.feed{flex:1}.post{background:#fff;border:1px solid #d5d8da;border-radius:4px;padding:16px;margin-bottom:14px}
      .post b{color:#0677ba}.post p{margin-top:8px;color:#333;line-height:1.5}.side{width:300px}.box{background:#fff;border:1px solid #d5d8da;border-radius:4px;padding:16px;margin-bottom:14px}.box h4{margin-bottom:10px}.box div{padding:6px 0;font-size:13px;border-top:1px solid #eee}`,
      `<div class="row top"><span style="font-size:20px;font-weight:700">schoology</span><span>COURSES</span><span>GROUPS</span><span>RESOURCES</span><span class="grow"></span><span class="av" style="background:#fff;color:#0677ba">S</span></div>
      <div class="wrap"><div class="feed"><div class="post"><b>AP Biology: Period 2</b><p>Reminder: lab report 4 is due Wednesday. Use the template in the materials folder.</p></div>
      <div class="post"><b>English 11: Period 3</b><p>Please finish chapters 6 and 7 before Monday and bring your annotations to class.</p></div>
      <div class="post"><b>US History: Period 5</b><p>Chapter 12 notes have been posted. There will be a short quiz on Friday.</p></div>
      <div class="post"><b>Algebra II: Period 1</b><p>Unit 5 review packet is posted. Answers will be shared Thursday.</p></div></div>
      <div class="side"><div class="box"><h4>Upcoming</h4><div>Lab report 4 · Wed</div><div>Unit 5 quiz · Thu</div><div>Chapter 12 quiz · Fri</div></div><div class="box"><h4>Overdue</h4><div>Nothing overdue</div></div></div></div>`,
    ),

  clever: () => {
    const apps = ['Google Classroom', 'Canvas', 'Khan Academy', 'Desmos', 'IXL', 'Quizlet', 'Newsela', 'BrainPOP', 'Edpuzzle', 'Gmail', 'Google Drive', 'Typing.com'];
    const tint = ['#1e8e3e', '#e66135', '#14bf96', '#2f72dc', '#6fb33f', '#4255ff', '#1b65a6', '#f8a32c', '#5b47d6', '#d93025', '#1a73e8', '#00a0df'];
    return page(
      `body{background:#f5f7fa;font-family:Roboto,Arial,sans-serif}.top{height:64px;background:#fff;border-bottom:1px solid #e1e5ea;padding:0 24px;gap:16px}
      h2{max-width:1080px;margin:28px auto 16px;padding:0 24px;font-size:20px;font-weight:500}.grid{max-width:1080px;margin:0 auto;padding:0 24px;display:grid;grid-template-columns:repeat(auto-fill,150px);gap:20px}
      .a{height:150px;background:#fff;border-radius:12px;box-shadow:0 1px 3px rgba(0,0,0,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-size:13px;text-align:center;padding:0 10px}.a i{width:56px;height:56px;border-radius:14px}`,
      `<div class="row top"><img src="${icon('clever')}" width="32" height="32"><b style="font-size:20px;color:#1464ff">Clever</b><span class="grow"></span><span class="av">S</span></div>
      <h2>My Apps</h2><div class="grid">${apps.map((a, i) => `<div class="a"><i style="background:${tint[i]}"></i>${a}</div>`).join('')}</div>`,
    );
  },

  khan: () =>
    page(
      `body{font-family:Lato,'Helvetica Neue',Arial,sans-serif;color:#21242c}.top{height:64px;border-bottom:1px solid #d6d8da;padding:0 24px;gap:20px}.top b{color:#1865f2;font-size:20px}
      .wrap{display:flex;height:calc(100% - 64px)}.side{width:300px;border-right:1px solid #d6d8da;padding:24px}.side h3{font-size:20px;margin-bottom:16px}.side div{padding:10px 0;color:#21242c;border-bottom:1px solid #eee}
      main{flex:1;padding:32px 48px;overflow:hidden}h1{font-size:30px;margin-bottom:8px}.sk{display:flex;gap:6px;margin:16px 0 28px}.sk i{width:22px;height:22px;border-radius:4px;background:#e3e5e6}.sk i.d{background:#1865f2}
      .lesson{border:1px solid #d6d8da;border-radius:8px;padding:20px;margin-bottom:14px}.lesson b{display:block;margin-bottom:8px}.lesson span{color:#5f6368;font-size:14px}`,
      `<div class="row top"><b>Khan Academy</b><span>Explore</span><span class="grow"></span><span class="av">S</span></div>
      <div class="wrap"><nav class="side"><h3>Algebra 2</h3><div>Polynomial arithmetic</div><div>Complex numbers</div><div>Polynomial factorization</div><div>Polynomial division</div><div><b>Rational exponents and radicals</b></div><div>Exponential models</div><div>Logarithms</div></nav>
      <main><h1>Unit 5: Rational exponents and radicals</h1><span style="color:#5f6368">Unit mastery: 42%</span><div class="sk">${'<i class="d"></i>'.repeat(9)}${'<i></i>'.repeat(13)}</div>
      <div class="lesson"><b>Exponent properties review</b><span>Learn · Practice · Up to 160 Mastery points</span></div><div class="lesson"><b>Rational exponents</b><span>Learn · Practice · Up to 240 Mastery points</span></div><div class="lesson"><b>Properties of exponents (rational exponents)</b><span>Learn · Practice · Up to 160 Mastery points</span></div><div class="lesson"><b>Evaluating exponents and radicals</b><span>Learn · Practice · Up to 80 Mastery points</span></div></main></div>`,
    ),

  desmos: () =>
    page(
      `body{font-family:Arial,sans-serif}.top{height:44px;background:#2a2a2a;color:#fff;padding:0 12px;gap:12px;font-size:14px}.top b{font-size:20px;font-weight:400;margin:0 auto}
      .wrap{display:flex;height:calc(100% - 44px)}.list{width:360px;border-right:1px solid #ccc;background:#fff}.ex{height:56px;border-bottom:1px solid #e5e5e5;display:flex;align-items:center;padding-left:12px;gap:14px;font-size:18px;font-family:'Times New Roman',serif;font-style:italic}
      .ex i{width:20px;height:20px;border-radius:50%}.graph{flex:1;position:relative;background-color:#fff;background-image:linear-gradient(#e7e7e7 1px,transparent 1px),linear-gradient(90deg,#e7e7e7 1px,transparent 1px);background-size:40px 40px;background-position:center}
      .axis-x{position:absolute;left:0;right:0;top:50%;border-top:1.5px solid #222}.axis-y{position:absolute;top:0;bottom:0;left:50%;border-left:1.5px solid #222}svg{position:absolute;inset:0;width:100%;height:100%}`,
      `<div class="row top"><span>Untitled Graph</span><b>desmos</b><span class="av" style="width:26px;height:26px">S</span></div>
      <div class="wrap"><div class="list"><div class="ex"><i style="background:#c74440"></i>y = x² − 4</div><div class="ex"><i style="background:#2d70b3"></i>y = 2sin(x)</div><div class="ex"></div></div>
      <div class="graph"><div class="axis-x"></div><div class="axis-y"></div><svg viewBox="-10 -6 20 12" preserveAspectRatio="xMidYMid slice"><path d="${Array.from({ length: 81 }, (_, i) => { const x = -4 + i * 0.1; return `${i ? 'L' : 'M'}${x.toFixed(2)} ${(-(x * x - 4) / 2).toFixed(3)}`; }).join(' ')}" fill="none" stroke="#c74440" stroke-width=".08"/><path d="${Array.from({ length: 201 }, (_, i) => { const x = -10 + i * 0.1; return `${i ? 'L' : 'M'}${x.toFixed(2)} ${(-Math.sin(x) * 2).toFixed(3)}`; }).join(' ')}" fill="none" stroke="#2d70b3" stroke-width=".08"/></svg></div></div>`,
    ),

  wikipedia: () =>
    page(
      `body{font-family:sans-serif;color:#202122}.top{height:56px;padding:0 24px;gap:20px;border-bottom:1px solid #eaecf0}.srch{width:min(500px,40vw);height:34px;border:1px solid #a2a9b1;border-radius:2px}
      .wrap{display:flex;max-width:1250px;margin:0 auto}.toc{width:220px;padding:24px;font-size:14px;color:#3366cc;line-height:2}main{flex:1;padding:16px 32px;overflow:hidden}
      h1{font-family:'Linux Libertine',Georgia,serif;font-weight:400;font-size:28px;border-bottom:1px solid #a2a9b1;padding-bottom:4px}p{line-height:1.6;margin:12px 0;font-size:14.5px}a{color:#3366cc}
      .info{float:right;width:270px;border:1px solid #a2a9b1;background:#f8f9fa;margin:0 0 12px 20px;padding:8px;font-size:13px}.info .img{height:180px;background:linear-gradient(135deg,#7cb342,#2e7d32);margin:6px 0}`,
      `<div class="row top"><span class="burger"></span><img src="${icon('wikipedia')}" width="40" height="40"><b style="font-family:Georgia,serif;font-weight:400;font-size:18px">Wikipedia</b><span class="srch"></span><span class="grow"></span><span style="color:#3366cc">Log in</span></div>
      <div class="wrap"><nav class="toc"><b style="color:#202122">Contents</b><br>(Top)<br>Overview<br>Light-dependent reactions<br>Calvin cycle<br>Evolution<br>History<br>See also<br>References</nav>
      <main><h1>Photosynthesis</h1><p style="font-size:12.5px;color:#54595d">From Wikipedia, the free encyclopedia</p><div class="info"><b>Photosynthesis</b><div class="img"></div>Overall equation of photosynthesis</div>
      <p><b>Photosynthesis</b> is a system of biological processes by which <a>photosynthetic organisms</a>, such as most <a>plants</a>, <a>algae</a> and <a>cyanobacteria</a>, convert light energy, typically from <a>sunlight</a>, into the chemical energy necessary to fuel their metabolism.</p>
      <p>Most photosynthetic organisms are <a>photoautotrophs</a>, which means that they are able to synthesize food directly from <a>carbon dioxide</a> and <a>water</a> using energy from light. In plants, algae and cyanobacteria, photosynthesis releases <a>oxygen</a>. This is called oxygenic photosynthesis.</p>
      <p>Photosynthesis is largely responsible for producing and maintaining the oxygen content of the <a>Earth's atmosphere</a>, and it supplies most of the biological energy necessary for complex life on Earth.</p>
      <p>The first photosynthetic organisms probably evolved early in the <a>evolutionary history of life</a> using reducing agents such as <a>hydrogen</a> or <a>hydrogen sulfide</a>, rather than water, as sources of electrons.</p></main></div>`,
    ),
};

// The cover page for a preset, or null when it has none.
export const coverPage = (id) => COVERS[id]?.() ?? null;
