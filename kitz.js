/* Le père Kitz-Latouch (surnommé Épouvantus Diallo), vampire titulaire de Rouen centre (Archevêché) et supérieur d'Éphébus, surgit vampiriquement dans son tricycle,
   suivi de ses enfants de chœur (des bonhommes bâtons). Son ombre traverse le bas de l'écran, pédale, bénit l'air d'un air suffisant, sonne, et disparaît.
   Il passe sur sa fiche, celle d'Éphébus, Rouen et les saints de Rouen ; sur la page d'In Odium Fidei, il se montre quand on ouvre « Misérables »
   (le clip, c'est le tournage qu'il a perturbé). Chargé à la demande par putride.js ; ne fait rien si l'on a demandé moins d'animations. */
(function(){
  'use strict';
  if(window.Kitz)return;
  var calm=(window.CALME!=null?window.CALME:window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
  var TAU=6.283185307,rnd=function(a,b){return a+Math.random()*(b-a);},clamp=function(v,a,b){return v<a?a:v>b?b:v;};
  var AC=null,timer=0,vues=0,run=null,mode=false,detEl=null,cfg={debut:6500,pause:[15000,26000],max:4,det:false};

  /* le son : la sonnette du tricycle, discrète ; le contexte audio naît au premier geste (clic sur le titre) */
  function audio(){
    try{
      if(!AC){var AX=window.AudioContext||window.webkitAudioContext;if(!AX)return;AC=new AX();}
      if(AC.state==='suspended')AC.resume();
    }catch(_){}
  }
  addEventListener('pointerdown',audio,{passive:true});addEventListener('keydown',audio,{passive:true});
  function dring(){
    var c=AC;if(!c||c.state!=='running'||document.hidden)return;
    try{
      [0,.17].forEach(function(dl){
        var t=c.currentTime+dl,g=c.createGain();
        g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.05,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.6);g.connect(c.destination);
        [[2093,1],[3136,.5],[4186,.25]].forEach(function(p){var o=c.createOscillator(),q=c.createGain();o.type='sine';o.frequency.value=p[0]*(1+dl*.01);q.gain.value=p[1];o.connect(q);q.connect(g);o.start(t);o.stop(t+.65);});
      });
    }catch(_){}
  }

  function ik(a,b,l1,l2){
    var dx=b.x-a.x,dy=b.y-a.y,d0=Math.hypot(dx,dy)||1,d=Math.min(d0,l1+l2-.5),aa=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-aa*aa)),ux=dx/d0,uy=dy/d0;
    return {x:a.x+ux*aa+uy*h,y:a.y+uy*aa-ux*h};
  }
  function roue(c,x,y,r,a){
    var i;c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();
    c.lineWidth=1.6;c.beginPath();for(i=0;i<5;i++){c.moveTo(x,y);c.lineTo(x+Math.cos(a+i*TAU/5)*r,y+Math.sin(a+i*TAU/5)*r);}c.stroke();
    c.beginPath();c.arc(x,y,2.6,0,TAU);c.fill();
  }
  /* le père sur son tricycle, vu de profil, tourné vers la droite ; origine au sol ; d = distance parcourue (les pédales sont sur la grande roue) */
  function cure(c,d){
    var F={x:62,y:-22},Rr={x:-40,y:-14},ph=d/22,bob=Math.sin(ph*2)*1.3,fl=Math.sin(d/9),H={x:-20,y:-42+bob},S={x:-4,y:-84+bob},HB={x:56,y:-54},
        k,P,K,Ks=[],sb=c.shadowBlur,i,B,sw=Math.sin(d/7)*4,tete={x:1,y:-103+bob};
    c.lineCap='round';c.lineJoin='round';
    roue(c,F.x,F.y,22,ph);roue(c,Rr.x,Rr.y,14,d/14);
    c.lineWidth=4;c.beginPath();c.moveTo(Rr.x,Rr.y);c.lineTo(-24,-40);c.lineTo(50,-48);c.moveTo(F.x,F.y);c.lineTo(54,-50);c.moveTo(HB.x-3,HB.y+1);c.lineTo(HB.x+7,HB.y-3);c.stroke();
    c.lineWidth=5;c.beginPath();c.moveTo(-32,-41);c.lineTo(-12,-41);c.stroke();
    /* le pan de la soutane, qui flotte derrière la selle */
    c.beginPath();c.moveTo(-26,-56+bob);c.quadraticCurveTo(-58,-52+fl*5,-84,-30+fl*7);c.quadraticCurveTo(-60,-34+fl*4,-30,-24);c.closePath();c.fill();
    /* bras de l'autre côté, cramponné au guidon */
    c.lineWidth=6;c.beginPath();c.moveTo(S.x,S.y);c.lineTo(22,-66+bob);c.lineTo(HB.x,HB.y);c.stroke();
    /* le torse et les jambes */
    c.lineWidth=18;c.beginPath();c.moveTo(H.x,H.y-4);c.lineTo(S.x,S.y);c.stroke();
    for(k=1;k>=0;k--){
      P={x:F.x+11*Math.cos(ph+k*Math.PI),y:F.y+11*Math.sin(ph+k*Math.PI)};K=ik(H,P,34,36);Ks[k]=K;
      c.lineWidth=10;c.beginPath();c.moveTo(H.x,H.y);c.lineTo(K.x,K.y);c.stroke();
      c.lineWidth=7;c.beginPath();c.moveTo(K.x,K.y);c.lineTo(P.x,P.y);c.stroke();
      c.beginPath();c.ellipse(P.x+5,P.y+1.5,8.5,3.8,0,0,TAU);c.fill();
    }
    /* la soutane tombe sur les cuisses et s'arrête aux genoux */
    K={x:(Ks[0].x+Ks[1].x)/2,y:(Ks[0].y+Ks[1].y)/2};
    c.beginPath();c.moveTo(-31,-66+bob);c.lineTo(-8,-94+bob);c.lineTo(6,-90+bob);c.quadraticCurveTo(13,-76+bob,10,-60+bob);
    c.lineTo(K.x+12,K.y-9);c.quadraticCurveTo(K.x+18,K.y+9,K.x+8,K.y+19);c.lineTo(K.x-14,K.y+21);c.quadraticCurveTo(-30,-34,-34,-40+bob);c.closePath();c.fill();
    /* le chapelet pendu à la ceinture, qui se balance */
    c.shadowBlur=0;c.fillStyle='#d8c9ea';
    for(i=0;i<6;i++){B={x:4+Math.sin(i*.35)*2+sw*i/6,y:-62+bob+i*3.6};c.beginPath();c.arc(B.x,B.y,1.5,0,TAU);c.fill();}
    c.fillRect(4+sw*1.05-.7,-62+bob+6*3.6+1,1.4,6);c.fillRect(4+sw*1.05-2.4,-62+bob+6*3.6+3.2,4.8,1.4);
    /* les boutons de la soutane */
    c.globalAlpha=.5;for(i=0;i<6;i++){c.beginPath();c.arc(3.5+i*.3,-86+bob+i*4.2,.9,0,TAU);c.fill();}c.globalAlpha=.94;
    /* la main qui bénit : l'air suffisant d'un homme que rien ne dérange */
    c.fillStyle=c.strokeStyle='#05000b';c.shadowBlur=sb;
    c.lineWidth=6;c.beginPath();c.moveTo(S.x+3,S.y+2);c.lineTo(14,-78+bob);c.lineTo(31,-101+bob+Math.sin(d/16)*2);c.stroke();
    c.shadowBlur=0;c.fillStyle=c.strokeStyle='#e4d7f1';
    c.beginPath();c.arc(33,-103+bob+Math.sin(d/16)*2,3.6,0,TAU);c.fill();
    c.lineWidth=1.8;c.beginPath();c.moveTo(34,-106+bob+Math.sin(d/16)*2);c.lineTo(36.5,-112+bob+Math.sin(d/16)*2);c.moveTo(35.5,-105+bob+Math.sin(d/16)*2);c.lineTo(39.5,-110+bob+Math.sin(d/16)*2);c.stroke();
    c.beginPath();c.arc(HB.x,HB.y,3.2,0,TAU);c.fill();
    /* la tête, de profil : menton levé, nez pointu, sourire en coin, barrette à pompon */
    c.fillStyle='#e4d7f1';
    c.beginPath();c.moveTo(tete.x-7,tete.y-4);c.quadraticCurveTo(tete.x-6,tete.y-11,tete.x+2,tete.y-10.5);c.quadraticCurveTo(tete.x+8,tete.y-10,tete.x+9,tete.y-5);
    c.lineTo(tete.x+13.5,tete.y+1);c.lineTo(tete.x+9,tete.y+2.4);c.quadraticCurveTo(tete.x+10,tete.y+7,tete.x+5,tete.y+10);c.lineTo(tete.x-4,tete.y+9);c.quadraticCurveTo(tete.x-8,tete.y+3,tete.x-7,tete.y-4);c.closePath();c.fill();
    c.fillStyle='#05000b';
    c.beginPath();c.arc(tete.x+5.4,tete.y-3.4,1.25,0,TAU);c.fill();
    c.strokeStyle='#05000b';c.lineWidth=1.3;c.beginPath();c.moveTo(tete.x+2.6,tete.y-6.6);c.lineTo(tete.x+8,tete.y-5.4);c.moveTo(tete.x+3,tete.y+5.6);c.quadraticCurveTo(tete.x+7,tete.y+7,tete.x+9,tete.y+4.4);c.stroke();
    c.fillStyle='#9a8fab';c.beginPath();c.moveTo(tete.x-8,tete.y-3);c.quadraticCurveTo(tete.x-10,tete.y+4,tete.x-5,tete.y+8);c.lineTo(tete.x-3,tete.y-2);c.closePath();c.fill();
    c.fillStyle='#05000b';
    c.beginPath();c.moveTo(tete.x-9,tete.y-8);c.lineTo(tete.x-7.5,tete.y-13);c.lineTo(tete.x+8,tete.y-14.5);c.lineTo(tete.x+10,tete.y-9);c.closePath();c.fill();
    c.beginPath();c.moveTo(tete.x-6,tete.y-13);c.lineTo(tete.x-3,tete.y-19.5);c.lineTo(tete.x+4,tete.y-19.5);c.lineTo(tete.x+6,tete.y-14);c.closePath();c.fill();
    c.beginPath();c.arc(tete.x,tete.y-21.4,2.2,0,TAU);c.fill();
    /* le col romain : la petite pièce blanche sous le menton */
    c.fillStyle='#f6f1ff';c.fillRect(-5.2,-95.5+bob,8.4,4.4);
    c.shadowBlur=sb;c.fillStyle=c.strokeStyle='#05000b';
  }
  /* les enfants de chœur : des bonhommes bâtons, tête en rond, trait pour le corps, les bras et les jambes ; k = 0 la croix, 1 l'encensoir, 2 la clochette */
  function enfant(c,x,d,k){
    var a=d/6+k*2.1,s=Math.sin(a),co=Math.cos(a),lean=3,nk={x:x+lean,y:-42},hp={x:x,y:-24},sh={x:x+lean,y:-39},hd={x:x+lean+1.5,y:-48.5},
        f1={x:x+s*10,y:-2-Math.max(0,co)*6},f2={x:x-s*10,y:-2-Math.max(0,-co)*6},k1=ik(hp,f1,12,13),k2=ik(hp,f2,12,13),hand,t,e,sb=c.shadowBlur,i,u;
    c.lineCap='round';c.lineJoin='round';c.lineWidth=3;
    c.beginPath();c.moveTo(nk.x,nk.y);c.lineTo(hp.x,hp.y);
    c.moveTo(hp.x,hp.y);c.lineTo(k1.x,k1.y);c.lineTo(f1.x,f1.y);c.moveTo(hp.x,hp.y);c.lineTo(k2.x,k2.y);c.lineTo(f2.x,f2.y);c.stroke();
    c.beginPath();c.arc(hd.x,hd.y,5.4,0,TAU);c.stroke();
    if(k===0){
      c.lineWidth=2.6;c.beginPath();c.moveTo(x+11,-2);c.lineTo(x+11,-86);c.moveTo(x+3.5,-77);c.lineTo(x+18.5,-77);c.stroke();
      c.lineWidth=3;c.beginPath();c.moveTo(sh.x,sh.y);c.lineTo(x+11,-33);c.moveTo(sh.x,sh.y+1);c.lineTo(x+11,-24);c.stroke();
    }else if(k===1){
      hand={x:x+14,y:-32};e=Math.sin(d/10)*.8;
      c.lineWidth=3;c.beginPath();c.moveTo(sh.x,sh.y);c.lineTo(hand.x,hand.y);c.moveTo(sh.x,sh.y+1);c.lineTo(x-8+s*3,-30);c.stroke();
      t={x:hand.x+Math.sin(e)*17,y:hand.y+Math.cos(e)*17};
      c.lineWidth=1.4;c.beginPath();c.moveTo(hand.x,hand.y);c.lineTo(t.x,t.y);c.stroke();
      c.beginPath();c.arc(t.x,t.y,3.6,0,TAU);c.fill();
      c.shadowBlur=0;c.fillStyle='#8f7aa8';
      for(i=0;i<4;i++){u=((d/34+i/4)%1);c.globalAlpha=(1-u)*.55;c.beginPath();c.arc(t.x-u*30,t.y-4-u*26,1.6+u*4.4,0,TAU);c.fill();}
      c.globalAlpha=.94;c.shadowBlur=sb;c.fillStyle='#05000b';
    }else{
      hand={x:x+13,y:-60};e=Math.sin(d/5)*.55;
      c.lineWidth=3;c.beginPath();c.moveTo(sh.x,sh.y);c.lineTo(x+9,-50);c.lineTo(hand.x,hand.y);c.moveTo(sh.x,sh.y+1);c.lineTo(x-7+s*3,-31);c.stroke();
      c.save();c.translate(hand.x,hand.y-2);c.rotate(e);
      c.beginPath();c.moveTo(-3.4,-1);c.lineTo(-5,-9);c.quadraticCurveTo(0,-15,5,-9);c.lineTo(3.4,-1);c.closePath();c.fill();c.restore();
      c.lineWidth=1.3;c.beginPath();c.arc(hand.x,hand.y-9,9,-2.6,-1.9);c.arc(hand.x,hand.y-9,9,-1.2,-.5);c.stroke();
    }
  }

  function passe(){
    if(run||document.hidden||calm)return;
    var W=innerWidth,H=innerHeight,dpr=Math.min(devicePixelRatio||1,1.5),mob=W<900,s=mob?.72:1.05,dir=Math.random()<.5?1:-1,sp=(mob?150:190),
        len=330*s,x=dir>0?-len:W+len,d=0,last=performance.now(),dr=false;
    var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
    cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:41;pointer-events:none';
    var c=cv.getContext('2d');document.body.appendChild(cv);
    var R={cv:cv,raf:0};run=R;
    var ground=H-(mob?22:30);
    function frame(now){
      if(run!==R)return;
      var dt=Math.min(.05,(now-last)/1000);last=now;
      if(document.hidden){R.raf=requestAnimationFrame(frame);return;}
      var v=sp*(1+.12*Math.sin(now/300));x+=dir*v*dt;d+=v*dt/s;
      if(!dr&&(dir>0?x>W*.3:x<W*.7)){dr=true;dring();}
      if(dir>0?x>W+len:x<-len){fin();return;}
      c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
      c.save();c.translate(x,ground);c.scale(dir*s,s);
      c.globalAlpha=.94;c.fillStyle=c.strokeStyle='#05000b';c.shadowColor='rgba(165,60,255,.85)';c.shadowBlur=11;
      enfant(c,-104,d,0);enfant(c,-142,d,1);enfant(c,-180,d,2);
      cure(c,d);
      c.restore();
      R.raf=requestAnimationFrame(frame);
    }
    R.raf=requestAnimationFrame(frame);
  }
  function fin(){if(!run)return;cancelAnimationFrame(run.raf);run.cv.remove();run=null;}

  /* le rythme dépend de la page : sur sa fiche il se montre souvent, ailleurs plus rarement */
  function reglage(){
    var p=location.pathname;
    if(/\/pere-kitz-latouch\/?$/.test(p))return {debut:2200,pause:[8000,13000],max:8,det:false};
    if(/\/in-odium-fidei\/?$/.test(p))return {debut:1300,pause:[9000,16000],max:6,det:true};
    return {debut:6500,pause:[15000,26000],max:4,det:false};
  }
  function plan(delai){
    clearTimeout(timer);
    timer=setTimeout(function(){
      if(!mode||(cfg.det&&(!detEl||!detEl.open)))return;
      passe();
      if(++vues<cfg.max)plan(rnd(cfg.pause[0],cfg.pause[1]));
    },delai);
  }
  document.addEventListener('toggle',function(e){
    var d=e.target;
    if(!mode||!cfg.det||!d||!d.matches||!d.matches('details[data-t="Misérables"]'))return;
    detEl=d;
    if(d.open){vues=0;plan(cfg.debut);}else{clearTimeout(timer);}
  },true);

  function go(){stop();if(calm)return;cfg=reglage();mode=true;vues=0;detEl=document.querySelector('details[data-t="Misérables"]');if(cfg.det){if(detEl&&detEl.open)plan(2200);}else plan(cfg.debut);}
  function stop(){mode=false;clearTimeout(timer);fin();detEl=null;}
  window.Kitz={go:go,stop:stop,show:function(){stop();mode=true;passe();},actif:function(){return !!run;}};
})();
