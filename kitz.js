/* Le père Kitz-Latouch (surnommé Épouvantus Diallo), vampire titulaire de Rouen centre (Archevêché) et supérieur d'Éphébus, surgit vampiriquement dans son tricycle,
   suivi de ses enfants de chœur (des bonhommes bâtons). Son ombre traverse le bas de l'écran, pédale, bénit l'air d'un air suffisant, sonne, et disparaît.
   Il passe sur sa fiche, celle d'Éphébus, Rouen, les saints de Rouen et la page du Vampirium ; sur la page d'In Odium Fidei, il se montre quand on ouvre « Misérables »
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

  var NOIR='#05000b',PEAU='#e4d7f1',PEAU2='#c3b2d6',CHEV='#857a93',PLI='#2b1e3b',ETOF='#1d1129';
  function ik(a,b,l1,l2,sd){
    var dx=b.x-a.x,dy=b.y-a.y,d0=Math.hypot(dx,dy)||1,d=Math.min(d0,l1+l2-.5),aa=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-aa*aa))*(sd||1),ux=dx/d0,uy=dy/d0;
    return {x:a.x+ux*aa+uy*h,y:a.y+uy*aa-ux*h};
  }
  /* une roue de tricycle : pneu, jante, rayons croisés, moyeu */
  function roue(c,x,y,r,a){
    var i,t,u,sb=c.shadowBlur;
    c.lineWidth=3.6;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();
    c.lineWidth=1.2;c.beginPath();c.arc(x,y,r-3.4,0,TAU);c.stroke();
    c.shadowBlur=0;c.strokeStyle='#3a2a4e';c.lineWidth=.7;c.beginPath();
    for(i=0;i<16;i++){t=a+i*TAU/16;u=t+(i%2?.55:-.55);c.moveTo(x+Math.cos(t)*2.8,y+Math.sin(t)*2.8);c.lineTo(x+Math.cos(u)*(r-3.6),y+Math.sin(u)*(r-3.6));}
    c.stroke();c.strokeStyle=NOIR;c.shadowBlur=sb;
    c.beginPath();c.arc(x,y,3.4,0,TAU);c.fill();
  }
  function garde(c,x,y,r){c.lineWidth=2.4;c.beginPath();c.arc(x,y,r+4.5,Math.PI*1.04,Math.PI*1.96);c.stroke();}
  function trait(c,w,a,b){c.lineWidth=w;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
  /* une jambe : cuisse, mollet, chaussure de curé posée sur la pédale */
  function jambe(c,H,P){
    var An={x:P.x-3,y:P.y-4.5},K=ik(H,An,31,32);
    trait(c,12,H,K);trait(c,8.5,K,An);
    c.beginPath();c.moveTo(An.x-4,An.y-2);c.quadraticCurveTo(An.x-6.5,An.y+4.5,An.x-2,An.y+5.6);c.lineTo(P.x+11,P.y+2);
    c.quadraticCurveTo(P.x+13.5,P.y-2.4,P.x+7,P.y-3.6);c.lineTo(An.x+3.5,An.y-3.4);c.closePath();c.fill();
    c.fillRect(P.x-5,P.y+1.8,11,2.4);
    return K;
  }
  /* la tête, de profil, menton levé : l'air suffisant d'un homme que rien ne dérange */
  function tete(c){
    c.shadowBlur=0;c.fillStyle=PEAU;
    c.beginPath();c.moveTo(-4,15.5);c.quadraticCurveTo(-9.6,8,-9.6,0);c.quadraticCurveTo(-9.6,-9,-1,-10.5);c.quadraticCurveTo(6.5,-10.5,8,-5);
    c.quadraticCurveTo(8.7,-3.2,8.1,-2.1);c.lineTo(11.9,3.3);c.quadraticCurveTo(12.3,4.8,10.4,4.9);c.lineTo(9.2,5.1);
    c.quadraticCurveTo(10.3,6.1,9.5,7);c.quadraticCurveTo(10.2,7.9,9.3,8.8);c.quadraticCurveTo(9.7,11.7,7,12.5);c.quadraticCurveTo(3.4,13.3,2.6,15.5);c.closePath();c.fill();
    c.fillStyle=PEAU2;
    c.beginPath();c.moveTo(-1.5,4);c.quadraticCurveTo(2,10.5,6.6,11.8);c.quadraticCurveTo(3,13.4,2.4,15.2);c.lineTo(-3.6,15.2);c.quadraticCurveTo(-4,9,-1.5,4);c.fill();
    c.beginPath();c.ellipse(-2.4,1.4,2.4,3.7,.15,0,TAU);c.fill();
    c.strokeStyle='#8f7fa3';c.lineWidth=.8;c.beginPath();c.arc(-2.2,1.4,1.3,-1.2,1.6);c.stroke();
    c.fillStyle=CHEV;
    c.beginPath();c.moveTo(-9.7,4);c.quadraticCurveTo(-10.8,-5,-4,-9.6);c.lineTo(3,-9.4);c.quadraticCurveTo(-2,-7,-4.6,-2.4);c.quadraticCurveTo(-5.6,2.6,-7,6);c.closePath();c.fill();
    c.fillRect(-.6,-3.6,1.5,4.2);
    c.fillStyle='#fbf6ff';c.beginPath();c.moveTo(3.6,-1.3);c.quadraticCurveTo(5.4,-2.5,7.3,-1.5);c.quadraticCurveTo(5.4,-.5,3.6,-1.3);c.fill();
    c.fillStyle=NOIR;c.beginPath();c.arc(6.1,-1.4,.85,0,TAU);c.fill();
    c.strokeStyle=NOIR;c.lineWidth=1.1;c.beginPath();c.moveTo(3.3,-1.5);c.quadraticCurveTo(5.4,-2.9,7.5,-1.7);c.stroke();
    c.lineWidth=1.3;c.beginPath();c.moveTo(2.7,-4.7);c.quadraticCurveTo(5.4,-6.6,8.1,-5);c.stroke();
    c.strokeStyle='#9b8aae';c.lineWidth=.8;c.beginPath();c.moveTo(4,.7);c.quadraticCurveTo(5.6,1.5,7.1,.9);c.moveTo(9.5,4.7);c.quadraticCurveTo(7.6,6.2,8,8.7);c.stroke();
    c.fillStyle=NOIR;c.beginPath();c.arc(10.3,4.3,.55,0,TAU);c.fill();
    c.strokeStyle=NOIR;c.lineWidth=.9;c.beginPath();c.moveTo(9.5,7.4);c.quadraticCurveTo(8.1,7.7,7.2,6.5);c.stroke();
    c.fillStyle='#ffffff';c.beginPath();c.moveTo(9.2,7.4);c.lineTo(8.8,9.2);c.lineTo(8.3,7.5);c.closePath();c.fill();
    /* la barrette à trois cornes et son pompon */
    c.fillStyle=NOIR;
    c.beginPath();c.moveTo(-10.6,-3.2);c.quadraticCurveTo(-1,-6.6,8.8,-6.8);c.lineTo(8.3,-12.4);c.quadraticCurveTo(-1,-13,-9.8,-10.6);c.closePath();c.fill();
    c.beginPath();c.moveTo(-9.6,-10.4);c.quadraticCurveTo(-9.4,-16.2,-5.2,-16.4);c.quadraticCurveTo(-5.4,-13.8,-4.6,-11.9);
    c.moveTo(-1.2,-12.3);c.quadraticCurveTo(-.8,-17.6,3.4,-17.4);c.quadraticCurveTo(3,-14.6,3.4,-12.5);
    c.moveTo(5.2,-12.5);c.quadraticCurveTo(5.4,-16.6,8.6,-16.1);c.lineTo(8.3,-12.4);c.fill();
    c.beginPath();c.arc(-3,-15.6,2.3,0,TAU);c.fill();
    /* le col romain */
    c.beginPath();c.moveTo(-4.8,11.6);c.lineTo(3.6,12.9);c.lineTo(4.8,17);c.lineTo(-5.4,17);c.closePath();c.fill();
    c.fillStyle='#f6f1ff';c.fillRect(2.2,12.8,2.4,2.9);
  }
  /* le père sur son tricycle de curé, vu de profil un peu de trois quarts, tourné vers la droite ; origine au sol ; d = distance parcourue */
  function cure(c,d){
    var a=d/30,bob=Math.sin(a*2)*1.1,fl=Math.sin(d/9),sw=Math.sin(d/7)*3,bl=Math.sin(d/16)*1.6,
        F={x:68,y:-23},Rn={x:-50,y:-23},Rf={x:-60,y:-37},BB={x:4,y:-27},SC={x:-13,y:-60},H1={x:53,y:-72},H2={x:57,y:-56},G={x:38,y:-81},
        Hp={x:-15,y:-73+bob},Sh={x:5,y:-121+bob},Hd={x:13,y:-139+bob},Shf={x:3,y:-118+bob},
        sb=c.shadowBlur,ga=c.globalAlpha,i,t,P0,P1,Ks=[],Km,E,Ef,Hn;
    c.lineCap='round';c.lineJoin='round';
    P0={x:BB.x+12*Math.cos(a),y:BB.y+12*Math.sin(a)};P1={x:BB.x-12*Math.cos(a),y:BB.y-12*Math.sin(a)};
    /* au fond : la seconde roue arrière, l'essieu, le panier garni de cierges */
    c.globalAlpha=ga*.85;roue(c,Rf.x,Rf.y,21,d/21);garde(c,Rf.x,Rf.y,21);trait(c,2.6,BB,Rf);c.globalAlpha=ga;
    trait(c,4,Rn,Rf);
    c.fillRect(-67,-78,3,17);c.fillRect(-61,-82,3,21);c.fillRect(-55,-76,3,15);
    c.lineWidth=1.6;c.beginPath();c.moveTo(-78,-62);c.lineTo(-65,-70);c.lineTo(-17,-70);c.lineTo(-30,-62);c.stroke();
    c.lineWidth=2.2;c.beginPath();c.moveTo(-78,-62);c.lineTo(-30,-62);c.lineTo(-33,-45);c.lineTo(-75,-45);c.closePath();c.stroke();
    c.shadowBlur=0;c.lineWidth=.9;c.beginPath();for(i=1;i<6;i++){t=i/6;c.moveTo(-78+48*t,-62);c.lineTo(-75+42*t,-45);}c.moveTo(-76.5,-53.5);c.lineTo(-31.5,-53.5);c.stroke();c.shadowBlur=sb;
    trait(c,2.4,{x:-70,y:-45},Rn);trait(c,2.4,{x:-38,y:-45},Rn);
    /* la jambe et le bras du fond */
    c.globalAlpha=ga*.82;trait(c,2.6,BB,P1);Ks[1]=jambe(c,Hp,P1);
    Ef=ik(Shf,G,26,27,-1);trait(c,10,Shf,Ef);trait(c,8.5,Ef,{x:G.x-3,y:G.y+1});c.globalAlpha=ga;
    /* le cadre col de cygne, la fourche, le guidon, la sonnette, la selle à ressorts */
    c.lineWidth=4.2;c.beginPath();c.moveTo(H2.x,H2.y);c.quadraticCurveTo(28,-34,BB.x,BB.y);c.moveTo(BB.x,BB.y);c.lineTo(SC.x,SC.y);c.moveTo(BB.x,BB.y);c.lineTo(Rn.x,Rn.y);
    c.moveTo(SC.x+1,SC.y+2);c.lineTo(Rn.x,Rn.y);c.moveTo(H1.x,H1.y);c.lineTo(H2.x,H2.y);c.stroke();
    c.lineWidth=3.4;c.beginPath();c.moveTo(H2.x,H2.y);c.quadraticCurveTo(H2.x+5,F.y-10,F.x,F.y);c.stroke();
    c.lineWidth=3;c.beginPath();c.moveTo(H1.x,H1.y);c.lineTo(H1.x-2,H1.y-8);c.quadraticCurveTo(H1.x-6,H1.y-12,G.x+6,G.y-1);c.lineTo(G.x,G.y);c.stroke();
    c.beginPath();c.arc(H1.x-7,H1.y-11,3,Math.PI,TAU);c.fill();
    trait(c,3,SC,{x:SC.x-2,y:SC.y-6});
    c.beginPath();c.moveTo(SC.x-16,SC.y-9);c.quadraticCurveTo(SC.x-4,SC.y-14,SC.x+9,SC.y-9);c.quadraticCurveTo(SC.x-2,SC.y-4,SC.x-16,SC.y-9);c.fill();
    c.lineWidth=1.6;c.beginPath();c.arc(BB.x,BB.y,8,0,TAU);c.stroke();
    c.shadowBlur=0;c.lineWidth=1.1;c.beginPath();c.moveTo(BB.x,BB.y-8);c.lineTo(Rn.x,Rn.y-4);c.moveTo(BB.x,BB.y+8);c.lineTo(Rn.x,Rn.y+4);c.stroke();c.shadowBlur=sb;
    c.fillStyle='#3a2a4e';c.beginPath();c.arc(H1.x-7,H1.y-12,1.1,0,TAU);c.fill();c.fillStyle=NOIR;
    roue(c,Rn.x,Rn.y,23,d/23);garde(c,Rn.x,Rn.y,23);
    roue(c,F.x,F.y,23,d/23);garde(c,F.x,F.y,23);
    /* la jambe de devant */
    trait(c,2.6,BB,P0);Ks[0]=jambe(c,Hp,P0);
    /* la soutane : dos, pan qui flotte au vent, giron, ourlet qui tombe des genoux, ventre de chanoine */
    Km={x:(Ks[0].x+Ks[1].x)/2,y:(Ks[0].y+Ks[1].y)/2};
    c.beginPath();c.moveTo(Sh.x-3,Sh.y-5);c.quadraticCurveTo(Sh.x-14,Sh.y+4,-20,-96+bob);c.quadraticCurveTo(-25,-84+bob,-26,-72+bob);
    c.quadraticCurveTo(-42,-69+fl*2,-58+fl*4,-56+fl*5);c.quadraticCurveTo(-44,-56+fl*2,-30,-58);c.lineTo(-14,-61);
    c.quadraticCurveTo(Km.x-18,Km.y-2,Km.x-13,Km.y+21);c.lineTo(Km.x+8,Km.y+19);c.quadraticCurveTo(Km.x+14,Km.y+5,Km.x+11,Km.y-8);
    c.quadraticCurveTo(4,-76+bob,18,-84+bob);c.quadraticCurveTo(25,-97+bob,19,-110+bob);c.quadraticCurveTo(17,-120+bob,12,-126+bob);c.closePath();c.fill();
    /* plis, ceinture et ses franges, boutons */
    c.shadowBlur=0;c.strokeStyle=PLI;c.lineWidth=1.1;c.beginPath();
    c.moveTo(15,-104+bob);c.quadraticCurveTo(20,-96+bob,17,-90+bob);c.moveTo(-13,-110+bob);c.quadraticCurveTo(-19,-99+bob,-21,-91+bob);
    c.moveTo(6,-78+bob);c.quadraticCurveTo(Km.x-3,Km.y-7,Km.x+5,Km.y-3);c.moveTo(Km.x-4,Km.y+4);c.lineTo(Km.x-6,Km.y+19);c.moveTo(Km.x+3,Km.y+3);c.lineTo(Km.x+2,Km.y+18);
    c.moveTo(-31,-63);c.quadraticCurveTo(-41,-63+fl*2,-50+fl*3,-58+fl*4);c.stroke();
    c.strokeStyle=ETOF;c.lineWidth=4.6;c.beginPath();c.moveTo(-23,-86+bob);c.quadraticCurveTo(0,-87+bob,22,-92+bob);c.stroke();
    c.lineWidth=3;c.beginPath();c.moveTo(-21,-86+bob);c.quadraticCurveTo(-25,-75+bob,-27+sw,-63+bob);c.moveTo(-18,-85+bob);c.quadraticCurveTo(-21,-74+bob,-22+sw,-62+bob);c.stroke();
    c.strokeStyle=PLI;c.lineWidth=.8;c.beginPath();for(i=0;i<5;i++){c.moveTo(-28.5+sw+i*1.6,-63+bob);c.lineTo(-29+sw*1.2+i*1.6,-59+bob);}c.stroke();
    c.fillStyle='#46355c';for(i=0;i<10;i++){t=i/9;c.beginPath();c.arc(13.4+t*6+Math.sin(t*Math.PI)*2.4,-122.5+bob+i*3.3,.85,0,TAU);c.fill();}
    /* le chapelet pendu à la ceinture, qui se balance */
    c.fillStyle='#d8c9ea';
    for(i=0;i<7;i++){c.beginPath();c.arc(15+Math.sin(i*.35)*1.5+sw*i/7,-88+bob+i*3.4,1.3,0,TAU);c.fill();}
    c.fillRect(15+sw*1.05-.6,-88+bob+7*3.4,1.3,5.6);c.fillRect(15+sw*1.05-2.2,-88+bob+7*3.4+1.8,4.4,1.3);
    c.strokeStyle=c.fillStyle=NOIR;c.shadowBlur=sb;
    /* la tête et le col */
    c.save();c.translate(Hd.x,Hd.y);c.rotate(-.09);tete(c);c.restore();
    c.strokeStyle=c.fillStyle=NOIR;c.shadowBlur=sb;
    /* la main du fond, cramponnée au guidon */
    c.shadowBlur=0;c.fillStyle=PEAU2;c.beginPath();c.ellipse(G.x+.5,G.y+.5,3.4,2.8,-.3,0,TAU);c.fill();c.fillStyle=NOIR;c.shadowBlur=sb;
    /* le bras de devant, levé pour bénir tout ce qui bouge */
    E={x:Sh.x+12,y:Sh.y+23};Hn={x:Sh.x+31,y:Sh.y-5+bl};
    trait(c,10.5,{x:Sh.x,y:Sh.y+2},E);trait(c,9,E,{x:Hn.x-1.5,y:Hn.y+6.5});
    c.beginPath();c.ellipse(Hn.x-1.2,Hn.y+6.8,5.4,3.4,-1.1,0,TAU);c.fill();
    c.shadowBlur=0;c.fillStyle=c.strokeStyle=PEAU;
    c.save();c.translate(Hn.x,Hn.y);c.rotate(-.22);
    c.beginPath();c.ellipse(0,0,3.5,4.6,0,0,TAU);c.fill();
    c.lineWidth=2.1;c.beginPath();c.moveTo(-1,-3.2);c.lineTo(-1.6,-11);c.moveTo(1.4,-3.2);c.lineTo(1.9,-10.6);c.stroke();
    c.lineWidth=1.8;c.beginPath();c.moveTo(-3,-.4);c.lineTo(-4.4,-4.6);c.stroke();
    c.strokeStyle=PEAU2;c.lineWidth=.8;c.beginPath();c.moveTo(-2.4,1.6);c.quadraticCurveTo(0,.2,2.8,1.6);c.moveTo(-2.2,3);c.quadraticCurveTo(0,1.8,2.6,3);c.stroke();
    c.restore();
    c.fillStyle=c.strokeStyle=NOIR;c.shadowBlur=sb;
  }
  /* les enfants de chœur : des bonhommes bâtons, tête en rond, trait pour le corps, les bras et les jambes ; k = 0 la croix, 1 l'encensoir, 2 la clochette */
  function enfant(c,x,d,k){
    var a=d/6+k*2.1,s=Math.sin(a),co=Math.cos(a),lean=3,nk={x:x+lean,y:-42},hp={x:x,y:-24},sh={x:x+lean,y:-39},hd={x:x+lean+1.5,y:-48.5},
        f1={x:x+s*10,y:-2-Math.max(0,co)*6},f2={x:x-s*10,y:-2-Math.max(0,-co)*6},k1=ik(hp,f1,12,13),k2=ik(hp,f2,12,13),hand,t,e,sb=c.shadowBlur,ga=c.globalAlpha,i,u;
    c.lineCap='round';c.lineJoin='round';c.lineWidth=2.1;
    c.beginPath();c.moveTo(nk.x,nk.y);c.lineTo(hp.x,hp.y);
    c.moveTo(hp.x,hp.y);c.lineTo(k1.x,k1.y);c.lineTo(f1.x,f1.y);c.moveTo(hp.x,hp.y);c.lineTo(k2.x,k2.y);c.lineTo(f2.x,f2.y);c.stroke();
    c.beginPath();c.arc(hd.x,hd.y,5.4,0,TAU);c.stroke();
    if(k===0){
      c.lineWidth=1.9;c.beginPath();c.moveTo(x+11,-2);c.lineTo(x+11,-86);c.moveTo(x+3.5,-77);c.lineTo(x+18.5,-77);c.stroke();
      c.lineWidth=2.1;c.beginPath();c.moveTo(sh.x,sh.y);c.lineTo(x+11,-33);c.moveTo(sh.x,sh.y+1);c.lineTo(x+11,-24);c.stroke();
    }else if(k===1){
      hand={x:x+14,y:-32};e=Math.sin(d/10)*.8;
      c.lineWidth=2.1;c.beginPath();c.moveTo(sh.x,sh.y);c.lineTo(hand.x,hand.y);c.moveTo(sh.x,sh.y+1);c.lineTo(x-8+s*3,-30);c.stroke();
      t={x:hand.x+Math.sin(e)*17,y:hand.y+Math.cos(e)*17};
      c.lineWidth=1.1;c.beginPath();c.moveTo(hand.x,hand.y);c.lineTo(t.x,t.y);c.stroke();
      c.beginPath();c.arc(t.x,t.y,3.6,0,TAU);c.fill();
      c.shadowBlur=0;c.fillStyle='#8f7aa8';
      for(i=0;i<4;i++){u=((d/34+i/4)%1);c.globalAlpha=(1-u)*.55;c.beginPath();c.arc(t.x-u*30,t.y-4-u*26,1.6+u*4.4,0,TAU);c.fill();}
      c.globalAlpha=ga;c.shadowBlur=sb;c.fillStyle='#05000b';
    }else{
      hand={x:x+13,y:-60};e=Math.sin(d/5)*.55;
      c.lineWidth=2.1;c.beginPath();c.moveTo(sh.x,sh.y);c.lineTo(x+9,-50);c.lineTo(hand.x,hand.y);c.moveTo(sh.x,sh.y+1);c.lineTo(x-7+s*3,-31);c.stroke();
      c.save();c.translate(hand.x,hand.y-2);c.rotate(e);
      c.beginPath();c.moveTo(-3.4,-1);c.lineTo(-5,-9);c.quadraticCurveTo(0,-15,5,-9);c.lineTo(3.4,-1);c.closePath();c.fill();c.restore();
      c.lineWidth=1.3;c.beginPath();c.arc(hand.x,hand.y-9,9,-2.6,-1.9);c.arc(hand.x,hand.y-9,9,-1.2,-.5);c.stroke();
    }
  }

  function passe(){
    if(run||document.hidden||calm)return;
    var W=innerWidth,H=innerHeight,dpr=Math.min(devicePixelRatio||1,1.5),mob=W<900,s=mob?.66:.95,dir=Math.random()<.5?1:-1,sp=(mob?150:190),
        len=270*s,x=dir>0?-len:W+len,d=0,last=performance.now(),dr=false;
    var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
    cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:41;pointer-events:none';
    var c=cv.getContext('2d');document.body.appendChild(cv);
    var R={cv:cv,raf:0},KS=1.5,i;run=R;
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
      for(i=0;i<3;i++){c.save();c.translate(-112-i*50,0);c.scale(KS,KS);enfant(c,0,d/KS,i);c.restore();}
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
    if(/\/pere-kitz-latouch\/?$/.test(p))return {debut:1800,pause:[7000,12000],max:10,det:false};
    if(/\/in-odium-fidei\/?$/.test(p))return {debut:1300,pause:[9000,16000],max:6,det:true};
    return {debut:5000,pause:[12000,20000],max:6,det:false};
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
