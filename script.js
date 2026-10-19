(function(){
  var $=function(i){return document.getElementById(i)};
  var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* filters + search */
  var chips=document.querySelectorAll('.chip'),mats=document.querySelectorAll('#mats .mat'),q=$('q'),cnt=$('count'),none=$('none'),cur='all';
  function apply(){
    if(!q)return;var s=q.value.trim().toLowerCase(),n=0;
    mats.forEach(function(m){
      var okG=cur==='all'||m.dataset.g.split(' ').indexOf(cur)>-1,okQ=!s||m.textContent.toLowerCase().indexOf(s)>-1;
      m.hidden=!(okG&&okQ);if(!m.hidden)n++;
    });
    cnt.textContent='Знайдено: '+n;none.hidden=n>0;
  }
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');cur=c.dataset.f;apply();
  })});
  if(q){q.addEventListener('input',apply);apply();}

  /* quiz */
  var Q=[
    ['Який пристрій призначений для введення інформації?',['Монітор','Клавіатура','Колонки'],1,'Клавіатура передає інформацію в комп’ютер, а монітор і колонки її виводять.'],
    ['Скільки бітів у одному байті?',['4','8','16'],1,'1 байт = 8 бітів. Це основна одиниця для вимірювання обсягу інформації.'],
    ['Який пароль найнадійніший?',['12345678','qwerty','Kv7!rT2#pL'],2,'Надійний пароль довгий і містить великі та малі літери, цифри й символи.'],
    ['Який формат зазвичай має файл фотографії?',['.jpg','.txt','.mp3'],0,'.jpg це формат зображень, .txt це текст, а .mp3 це звук.']
  ];
  var qb=$('quiz'),qi=0,score=0,done=false;
  function render(){
    if(!qb)return;
    if(qi>=Q.length){
      qb.innerHTML='<span class="tag">Самоперевірка</span><div class="qscore">'+score+' з '+Q.length+'</div><p>'+(score===Q.length?'Чудово! Усі відповіді правильні.':score>=Q.length/2?'Гарний результат. Спробуйте ще раз, щоб закріпити.':'Є над чим попрацювати. Перегляньте матеріали та спробуйте знову.')+'</p><div class="qrow"><button class="btn" id="again" type="button">Пройти ще раз</button><a class="btn ghost" href="https://naurok.com.ua/test" target="_blank" rel="noopener">Більше тестів →</a></div>';
      $('again').onclick=function(){qi=0;score=0;render()};return;
    }
    var d=Q[qi];done=false;
    qb.innerHTML='<span class="tag">Самоперевірка · '+(qi+1)+' з '+Q.length+'</span><div class="qbar"><i style="width:'+(qi/Q.length*100)+'%"></i></div><h3>'+d[0]+'</h3><div class="opts">'+d[1].map(function(t,i){return '<button class="opt" type="button" data-i="'+i+'">'+t+'</button>'}).join('')+'</div><p class="feedback" id="fb" aria-live="polite"></p><div class="qrow"><button class="btn nextq" id="nextq" type="button">'+(qi===Q.length-1?'Результат':'Далі')+' →</button></div>';
    var os=qb.querySelectorAll('.opt');
    os.forEach(function(o){o.addEventListener('click',function(){
      if(done)return;done=true;var i=+o.dataset.i,ok=i===d[2];if(ok)score++;
      o.classList.add(ok?'ok':'bad');if(!ok)os[d[2]].classList.add('ok');
      $('fb').textContent=(ok?'Правильно! ':'Не зовсім. ')+d[3];$('nextq').classList.add('show');
    })});
    $('nextq').onclick=function(){qi++;render()};
  }
  render();

  /* facts */
  var F=['Перший у світі програміст — Ада Лавлейс. Свою програму для обчислення чисел Бернуллі вона написала у 1843 році, за століття до появи сучасних комп’ютерів.',
   'Термін «баг» увійшов у програмування після 1947 року, коли в реле комп’ютера Harvard Mark II знайшли справжню міль.',
   'Мову Python назвали на честь британського комедійного шоу «Монті Пайтон», а не на честь змії.',
   'Першу комп’ютерну мишу в 1964 році створив Дуглас Енгельбарт. Її корпус був дерев’яний.',
   'Мова Scratch створена в MIT Media Lab і вийшла у 2007 році, щоб навчити дітей програмувати за допомогою блоків.',
   'Перший у світі домен, symbolics.com, зареєстрували у 1985 році.'];
  var fb2=$('factBtn'),ft=$('factText'),fi=0;
  if(fb2)fb2.addEventListener('click',function(){fi=(fi+1)%F.length;ft.textContent=F[fi]});

  /* rotating word */
  var rot=$('rot');
  if(rot&&!reduce){var W=['інформатику','програмування','логіку','цифрову грамотність'],wi=0;
    setInterval(function(){rot.classList.add('out');setTimeout(function(){wi=(wi+1)%W.length;rot.textContent=W[wi];rot.classList.remove('out')},260)},2600)}

  /* photo tilt */
  var av=document.querySelector('.hero .avatar');
  if(av&&!reduce&&window.matchMedia('(hover:hover)').matches){
    var hs=av.parentElement;
    hs.addEventListener('pointermove',function(e){var r=hs.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;av.style.transform='perspective(900px) rotateY('+(x*7)+'deg) rotateX('+(-y*7)+'deg)'});
    hs.addEventListener('pointerleave',function(){av.style.transform=''});
  }

  /* drawing pad */
  var pad=$('pad');
  if(pad){
    var ctx=pad.getContext('2d'),col='#2F5BFF',draw=false,lx=0,ly=0;
    function fit(){var d=window.devicePixelRatio||1,w=pad.clientWidth,h=pad.clientHeight;if(pad.width===Math.round(w*d))return;pad.width=Math.round(w*d);pad.height=Math.round(h*d);ctx.scale(d,d);ctx.lineWidth=3.5;ctx.lineCap='round';ctx.lineJoin='round'}
    fit();window.addEventListener('resize',fit);
    function pos(e){var r=pad.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
    pad.addEventListener('pointerdown',function(e){draw=true;var p=pos(e);lx=p[0];ly=p[1];try{pad.setPointerCapture(e.pointerId)}catch(_){}ctx.fillStyle=col;ctx.beginPath();ctx.arc(lx,ly,1.7,0,7);ctx.fill()});
    pad.addEventListener('pointermove',function(e){if(!draw)return;var p=pos(e);ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(p[0],p[1]);ctx.stroke();lx=p[0];ly=p[1]});
    ['pointerup','pointercancel'].forEach(function(n){pad.addEventListener(n,function(){draw=false})});
    document.querySelectorAll('.sw [data-c]').forEach(function(b){b.addEventListener('click',function(){col=b.dataset.c;document.querySelectorAll('.sw [data-c]').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true')})});
    $('clr').addEventListener('click',function(){ctx.clearRect(0,0,pad.width,pad.height)});
  }

  document.querySelectorAll('.copy').forEach(function(c){c.addEventListener('click',function(){
    var t=c.dataset.copy,done=function(){c.textContent='Скопійовано';setTimeout(function(){c.textContent='Копіювати'},1500)};
    try{navigator.clipboard.writeText(t).then(done,function(){})}catch(e){}
  })});
  var form=$('form');
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();var m=$('formMsg');
    if(!$('name').value.trim()||!$('msg').value.trim()){m.style.color='#C2410C';m.textContent='Заповніть ім’я та повідомлення.';return}
    m.style.color='';m.textContent='Форма ще налаштовується. Поки напишіть мені на пошту або в Telegram.';
  });

  var bar=$('progress'),top=$('toTop');
  function onScroll(){var h=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=(h>0?window.scrollY/h*100:0)+'%';top.hidden=window.scrollY<700}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  top.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});

  /* sliding nav indicator */
  var ul=document.querySelector('.top nav ul');
  if(ul){
    var ind=document.createElement('span');ind.className='ind';ul.prepend(ind);
    var curA=ul.querySelector('[aria-current="page"]');
    function to(a){if(!a){ind.classList.remove('on');return}ind.style.left=a.parentElement.offsetLeft+'px';ind.style.width=a.parentElement.offsetWidth+'px';ind.classList.add('on')}
    function home(){to(curA)}
    ul.querySelectorAll('a').forEach(function(a){a.addEventListener('mouseenter',function(){to(a)});a.addEventListener('focus',function(){to(a)})});
    ul.addEventListener('mouseleave',home);ul.addEventListener('focusout',home);
    window.addEventListener('resize',home);home();
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(home);
  }

  /* command palette */
  var P=[
   ['Головна','Сторінка','index.html','головна старт'],['Про мене','Сторінка','about.html','біографія навчання вдпу практика'],
   ['Учням','Сторінка','students.html','матеріали тести ігри 5-6 клас'],['Вчителям','Сторінка','teachers.html','плани презентації підручники курси'],
   ['В Україні','Сторінка','ukraine.html','олімпіади конкурси програми'],['У світі','Сторінка','world.html','міжнародні новини'],
   ['Контакти','Сторінка','contacts.html','пошта telegram форма написати'],
   ['Хобі та інтереси','Про мене','about.html#hobbies','технології відеоігри читання малювання'],
   ['Самоперевірка: міні-тест','Учням','students.html#quiz','тест вікторина питання'],
   ['Матеріали для 5–6 класів','Учням','students.html#materials','уроки підбірка'],
   ['Проєкти учнів','Учням','students.html#projects','галерея'],['Гуртки','Учням','students.html#clubs','позакласна'],
   ['Новини сайту','Головна','index.html#news','оголошення'],['Корисні посилання','Головна','index.html#links','інструменти ресурси']];
  var X=[
   ['Всеукраїнська школа онлайн','Відеоуроки','https://lms.e-school.net.ua','відео уроки мон'],['Дія.Освіта: IT-студії','Курс','https://it-osvita.diia.gov.ua','інформатика курс'],
   ['Scratch','Практика','https://scratch.mit.edu','програмування блоки гра'],['Кібергігієна та безпека','Безпека','https://osvita.diia.gov.ua/catalog/topic/cyber-hygiene-and-online-safety','паролі інтернет'],
   ['Цифрограм','Тест','https://osvita.diia.gov.ua/digigram','цифрова грамотність тест'],['«На Урок»: тести','Тести','https://naurok.com.ua/test','тест самоперевірка'],
   ['«На Урок»: бібліотека','Вчителям','https://naurok.com.ua/biblioteka','конспекти презентації'],['LearningApps','Інтерактив','https://learningapps.org','вправи'],
   ['Kahoot','Вікторина','https://kahoot.com','вікторина гра'],['Bebras','Конкурс','https://www.bebras.org','логіка олімпіада'],
   ['CS Unplugged','Без комп’ютера','https://www.csunplugged.org','алгоритми ігри'],['Hour of Code','Розваги','https://hourofcode.com','година коду'],
   ['Електронні підручники','Підручники','https://lib.imzo.gov.ua','підручник'],['Prometheus','Курси','https://prometheus.org.ua','онлайн курси'],
   ['EdEra','Курси','https://ed-era.com','курси'],['МАН','Конкурси','https://man.gov.ua','мала академія наук'],
   ['IOI: міжнародна олімпіада','У світі','https://ioinformatics.org','олімпіада'],['EU Code Week','У світі','https://codeweek.eu','тиждень коду']];
  var pal=$('pal'),pq=$('palQ'),pl=$('palList'),sel=0,lastF=null;
  function build(){
    var s=pq.value.trim().toLowerCase(),all=P.map(function(r){return{r:r,ext:0}}).concat(X.map(function(r){return{r:r,ext:1}}));
    var shown=all.filter(function(o){return!s||(o.r[0]+' '+o.r[1]+' '+o.r[3]).toLowerCase().indexOf(s)>-1}).slice(0,s?10:9);
    sel=0;
    pl.innerHTML=shown.length?shown.map(function(o,i){return '<li><a href="'+o.r[2]+'"'+(o.ext?' target="_blank" rel="noopener"':'')+' class="'+(i===0?'sel':'')+'"><span>'+o.r[0]+(o.ext?' ↗':'')+'</span><small>'+o.r[1]+'</small></a></li>'}).join(''):'<li class="none">Нічого не знайдено. Спробуйте інше слово.</li>';
  }
  function mark(n){var as=pl.querySelectorAll('a');if(!as.length)return;as[sel].classList.remove('sel');sel=(n+as.length)%as.length;as[sel].classList.add('sel');as[sel].scrollIntoView({block:'nearest'})}
  function openPal(){lastF=document.activeElement;pal.hidden=false;pq.value='';build();setTimeout(function(){pq.focus()},30)}
  function closePal(){pal.hidden=true;if(lastF&&lastF.focus)lastF.focus()}
  if(pal){
    document.querySelectorAll('[data-pal]').forEach(function(b){b.addEventListener('click',openPal)});
    pq.addEventListener('input',build);
    pal.addEventListener('mousedown',function(e){if(e.target===pal)closePal()});
    pl.addEventListener('mousemove',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var as=[].slice.call(pl.querySelectorAll('a')),i=as.indexOf(a);if(i>-1&&i!==sel)mark(i)});
    document.addEventListener('keydown',function(e){
      var k=e.key;
      if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='k'){e.preventDefault();pal.hidden?openPal():closePal();return}
      if(k==='/'&&pal.hidden&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();openPal();return}
      if(pal.hidden)return;
      if(k==='Escape')closePal();else if(k==='ArrowDown'){e.preventDefault();mark(sel+1)}else if(k==='ArrowUp'){e.preventDefault();mark(sel-1)}
      else if(k==='Enter'){var a=pl.querySelectorAll('a')[sel];if(a){e.preventDefault();a.click()}}
    });
  }

  /* scroll reveal: only below-the-fold items start hidden, failsafe shows everything */
  if('IntersectionObserver' in window&&!reduce){
    var els=[].slice.call(document.querySelectorAll('main .card, main .row, main .hob, main .fact, main .cta-band, main .empty, main .sec-head, main .linkgrid a, .foot-grid>div')).filter(function(e){return e.getBoundingClientRect().top>window.innerHeight*0.92});
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var e=x.target;io.unobserve(e);var sib=[].indexOf.call(e.parentElement.children,e);e.style.transitionDelay=Math.min(sib,5)*70+'ms';e.classList.add('in');setTimeout(function(){e.classList.remove('rv','in');e.style.transitionDelay=''},1200)}})},{threshold:.08,rootMargin:'0px 0px -4% 0px'});
    els.forEach(function(e){e.classList.add('rv');io.observe(e)});
    setTimeout(function(){document.querySelectorAll('.rv:not(.in)').forEach(function(e){e.classList.add('in')})},4500);
  }
  /* card spotlight */
  if(window.matchMedia('(hover:hover)').matches)document.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('.card');if(!c)return;var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
  var tl=$('toTopLink');if(tl)tl.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
})();
