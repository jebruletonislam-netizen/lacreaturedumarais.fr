/* Le dédale des égouts : de la plaque de la surface jusqu'à la bouche d'égout du Mode Putride.
   Quatre carrefours en volumes, avec un repli canvas : le château gothique flamboyant, les souterrains romans,
   les caves de brique, puis les égouts, où s'ouvre la bouche. Les détours conservent le chemin principal :
   sous le baptistère, réseau de la côte Sainte-Catherine, remise, passage de Kitz et collecteur de la Seine.
   Au premier carrefour, la droite mène à la porte des cachots, fermée sans le mot de passe. Les noms des lieux restent des repères de construction.
   Atteindre la bouche ouvre le Mode Putride à ce navigateur (lcdm-egouts) ; la bouche mène à la page putride
   demandée avant le détour par les égouts (lcdm-vers), sinon à l'accueil putride. */
(function(){
  'use strict';
  var N=window.Slime&&window.Slime.neon,PB=window.PB,cv=document.getElementById('dd-scene');
  if(!N||!PB||!cv)return;
  var c=cv.getContext('2d'),TAU=Math.PI*2,calme=!!N.calme,neon=N.trait,rgba=N.rgba,body=document.body;
  function clamp(v,a,b){return v<a?a:v>b?b:v;}
  function lerp(a,b,t){return a+(b-a)*t;}
  function smooth(t){t=clamp(t,0,1);return t*t*(3-2*t);}
  function rnd(a,b){return a+Math.random()*(b-a);}

  /* le bon chemin n'est pas écrit en clair : seule l'empreinte du parcours complet est gardée ;
     un début de chemin est bon s'il se prolonge en ce parcours (seize essais au plus) */
  var ATTENDU='2gbxshuovzb';
  function bonPas(chemin){return chemin.length>=4?PB.empreinte('dedale:'+chemin)===ATTENDU:bonPas(chemin+'g')||bonPas(chemin+'d');}

  /* ---------- les niveaux : de la couleur du site normal à celle du Mode Putride ---------- */
  var NIV=[
    {nom:'I · Le château',fond:[1,1,14],halo:[0,0,128],a:[255,34,34],b:[255,204,0],w:[255,238,196],forme:'ogive',dessin:flamboyant,
      portes:[{u:-.56,hw:.29,v1:1.5,cv:.62},{u:.56,hw:.29,v1:1.5,cv:.62}]},
    {nom:'II · Les souterrains',fond:[6,3,2],halo:[90,40,0],a:[255,150,24],b:[238,231,214],w:[255,214,150],vert:.25,forme:'plein',dessin:roman,
      portes:[{u:-.56,hw:.3,v1:1.15,cv:.5},{u:.56,hw:.3,v1:1.15,cv:.5}]},
    {nom:'III · Les caves',fond:[1,6,2],halo:[20,70,0],a:[150,240,50],b:[255,186,0],w:[214,255,134],vert:.6,forme:'plein',dessin:brique,
      portes:[{u:-.6,hw:.42,v1:.92,cv:.42},{u:.6,hw:.42,v1:.92,cv:.42}]},
    {nom:'IV · Les égouts',fond:[4,7,13],halo:[60,0,110],a:[57,255,110],b:[150,8,248],w:[200,255,214],vert:1,forme:'ogive',dessin:souterrain,libre:true,type:'egouts',
      portes:[{u:-.78,hw:.29,v0:.64,v1:1.65,cv:1.08},{u:.78,hw:.35,v1:.95,cv:.4}]},
    {nom:'IV · Les égouts',fond:[4,0,9],halo:[90,0,170],a:[57,255,110],b:[150,8,248],w:[214,255,134],vert:1,forme:'rond',dessin:bouche,portes:[]}
  ];
  var TEXTES={
    impasse:'Impasse. Il faut tout reprendre depuis la plaque.',
    bouche:''
  };
  var CAVES={
    galerie:{g:'rigoles',d:'escalier',type:'aqueduc',trace:'gaalor',description:'Un aqueduc bas suit une rigole. Un passage continue au fond, un autre monte sur le côté.',
      portes:[{u:-.5,hw:.27,v1:1.08,cv:.45},{u:.88,hw:.23,v0:.28,v1:1.6,cv:.85}]},
    rigoles:{g:'citerne',d:'galerie',type:'partage',trace:'fontaines',detour:'remise',description:'Une chambre polygonale partage l’eau entre plusieurs rigoles. Une petite porte se cache derrière le bassin.',
      portes:[{u:-.96,hw:.25,v1:1.43,cv:.65},{u:.96,hw:.26,v1:1.06,cv:.48}],
      annexe:{u:0,hw:.22,v0:.62,v1:1.55,cv:1.04}},
    citerne:{g:'escalier',d:'rigoles',type:'reservoir',trace:'conards',description:'Un grand réservoir sous de hauts piliers. Une passerelle rejoint une ouverture en hauteur, une galerie longe l’eau.',
      portes:[{u:-.91,hw:.24,v0:.72,v1:1.72,cv:1.15},{u:.86,hw:.28,v1:1.05,cv:.43}]},
    escalier:{g:'galerie',d:'citerne',type:'regard',trace:'villon',detour:'kitz',description:'Un puits de regard, un escalier en lacets et un jour très haut. Une porte latérale porte trois traces de roues.',
      portes:[{u:-.86,hw:.25,v1:.85,cv:.37},{u:.34,hw:.25,v0:1.05,v1:2.1,cv:1.48}],
      annexe:{u:.94,hw:.22,v1:.76,cv:.31}}
  };
  var DETOURS={
    baptistere:{type:'baptistere',description:'Sous la cuve du baptistère, le Ver pend du plafond, la tête en bas. Des gouttes rouges tombent. Vous pouvez lui parler.',niveau:1},
    collecteur:{type:'collecteur',trace:'charon',description:'Un collecteur ouvre sur une eau noire. Une barque attend sous la Gargouille.',niveau:3},
    remise:{type:'remise',trace:'billet',description:'Des étagères de cierges, des flacons de sang chaud et un billet oublié.',niveau:2},
    kitz:{type:'kitz',trace:'sonnette',description:'Trois traces de roues passent sous une grille. Un tricycle attend dans la pénombre.',niveau:2}
  };
  Object.keys(CAVES).forEach(function(k){CAVES[k]=Object.assign({},NIV[2],{libre:true,dessin:souterrain,vert:.25,fond:[5,9,13],halo:[17,36,45]},CAVES[k]);});
  Object.keys(DETOURS).forEach(function(k){var d=DETOURS[k];DETOURS[k]=Object.assign({},NIV[d.niveau],{libre:true,dessin:souterrain,portes:[],fond:[7,6,13]},d);});
  var TRACES={
    villon:{u:-1.08,v:1.56,w:.3,h:.24,marque:'',titre:'Le gobelet du gueux',texte:'Les neiges ont fondu. Au fond du gobelet, pas un sou. Villon aurait pu boire ici ; les gens respectables n’y laisseraient pas traîner leur nom.'},
    bosquet:{u:0,v:1.66,w:.28,h:.2,marque:'',titre:'La Normandie romanesque et merveilleuse',texte:'Un gros volume de 1845, gonflé par l’humidité. Amélie Bosquet y a rassemblé les fées, les lutins, les loups-garous et les revenants de la province.',livre:true},
    pot:{u:0,v:1.37,w:.31,h:.25,marque:'ROUEN',titre:'Le pot de chambre',texte:'Les cent clochers tiennent dans une cuvette. Le pot de chambre de la Normandie n’a jamais eu besoin de choisir entre la gloire et la vidange.'},
    gaalor:{u:-1.08,v:1.44,w:.27,h:.19,marque:'GAALOR',titre:'La conduite ancienne',texte:'L’eau a poli le fond, pas les angles. Sur la pierre : Gaalor. Plus loin, une trace rouge quitte la rigole et grimpe au mur. Le fontainier n’avait pas prévu tous les usagers.'},
    fontaines:{u:-.5,v:1.98,w:.39,h:.24,marque:'LE LIEUR',titre:'Le livre enchaîné',texte:'Gaalor, Carville, Yonville. Trois noms parcourent le rouleau de Jacques Le Lieur, retenu par sa chaîne. Une conduite sans nom a été ajoutée dans la marge : elle disparaît sous un baptistère.'},
    conards:{u:.42,v:1.96,w:.3,h:.23,marque:'CONARDS',titre:'Le sceau du carnaval',texte:'Une couronne de travers et un grelot. La confrérie des Conards a laissé son sceau sur le réservoir. Même sous terre, Rouen trouve encore de quoi se foutre des puissants.'},
    charon:{u:.18,v:.02,w:.5,h:.3,marque:'',titre:'L’obole du passeur',texte:'Une obole sur le banc, une rame dans l’eau noire. Charon n’a pas besoin de ton nom. Au-dessus de la barque, la Gargouille remue : Rouen garde ses monstres, même après les avoir brûlés.'},
    billet:{u:.55,v:.88,w:.27,h:.23,marque:'NOËL 2025',titre:'Le billet taché',texte:'« Demain : messe de l’horreur. » Le billet a pris le sang chaud. Les bouteilles se tiennent mieux que l’assistance au sermon d’Éphébus.'},
    sonnette:{u:.44,v:.87,w:.22,h:.22,marque:'',titre:'Le passage du père Kitz-Latouch',texte:'Deux traces fines et une plus large. Un grelot tinte derrière la grille. Le père Kitz-Latouch n’a pas besoin d’une grande avenue pour faire son cirque.'}
  };
  NIV[0].trace='villon';NIV[1].trace='bosquet';NIV[2].trace='pot';

  /* ---------- le cadre : unité S, sol de la façade gy, point de fuite (cx, vy) ---------- */
  var W,H,dpr,P={};
  function X(u){return P.cx+u*P.S;}
  function Y(v){return P.gy-v*P.S;}
  function cadre(){
    W=innerWidth;H=innerHeight;
    dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(4.2e6/(W*H)));
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
    var S=Math.min(H*.25,W*.355);
    P={S:S,cx:W/2,gy:Math.min(H*.82,H*.5+1.48*S),lw:Math.max(1.1,S*.0068)};
    P.vy=P.gy-1.05*S;
    if(!occupe){cam.x=W/2;cam.y=H/2;}
    place();
  }
  function pr(x,y,f){return [P.cx+(x-P.cx)*f,P.vy+(y-P.vy)*f];}

  /* ---------- les traits ---------- */
  var LUM=1;
  function trait(f,col,a,w){neon(c,function(){c.beginPath();f();},col,a*LUM,(w||1)*P.lw);}
  function mv(u,v){c.moveTo(X(u),Y(v));}
  function ln(u,v){c.lineTo(X(u),Y(v));}
  function poly(p){mv(p[0][0],p[0][1]);for(var i=1;i<p.length;i++)ln(p[i][0],p[i][1]);}
  function rond(x,y,r){c.moveTo(x+r,y);c.arc(x,y,r,0,TAU);}
  /* arc brisé à deux centres, depuis le point courant (x0-hw, y0) jusqu'à (x0+hw, y0), flèche « rise » */
  function ogiveArc(x0,y0,hw,rise){
    var r=(hw*hw+rise*rise)/(2*hw);
    c.arc(x0-hw+r,y0,r,Math.PI,Math.atan2(-rise,hw-r)+TAU);
    c.arc(x0+hw-r,y0,r,Math.atan2(-rise,r-hw),0);
  }
  function brise(u,hw,vb,vs,rise){mv(u-hw,vb);ln(u-hw,vs);ogiveArc(X(u),Y(vs),hw*P.S,rise*P.S);ln(u+hw,vb);}
  function plein(u,hw,vb,vs){mv(u-hw,vb);ln(u-hw,vs);c.arc(X(u),Y(vs),hw*P.S,Math.PI,TAU);ln(u+hw,vb);}
  /* accolade : convexe en bas, concave en haut, jusqu'à la pointe */
  function accolade(u,w,v0,rise){
    var vm=v0+rise*.5;
    mv(u-w,v0);c.quadraticCurveTo(X(u-w),Y(vm),X(u-w*.4),Y(vm));c.quadraticCurveTo(X(u),Y(vm),X(u),Y(v0+rise));
    c.quadraticCurveTo(X(u),Y(vm),X(u+w*.4),Y(vm));c.quadraticCurveTo(X(u+w),Y(vm),X(u+w),Y(v0));
  }
  function qlobe(x,y,r){c.moveTo(x+r,y-r);for(var i=0;i<4;i++){var th=i*Math.PI/2;c.arc(x+r*Math.cos(th),y+r*Math.sin(th),r,th-Math.PI/2,th+Math.PI/2);}c.closePath();}
  /* crochet : petite feuille enroulée, tournée vers l'extérieur */
  function crochet(x,y,nx,ny,r){var a=Math.atan2(-ny,-nx);c.moveTo(x,y);c.arc(x+nx*r,y+ny*r,r,a,a+4.3);}
  function normale(x,y,tx,ty,rx,ry){var l=Math.hypot(tx,ty)||1,nx=-ty/l,ny=tx/l;if(nx*(x-rx)+ny*(y-ry)<0){nx=-nx;ny=-ny;}return [nx,ny];}
  function crochetsLigne(a,b,n,col,ref){
    var x0=X(a[0]),y0=Y(a[1]),x1=X(b[0]),y1=Y(b[1]),rx=X(ref[0]),ry=Y(ref[1]),r=P.S*.028;
    trait(function(){for(var k=0;k<n;k++){var t=(k+.6)/(n+.4),x=lerp(x0,x1,t),y=lerp(y0,y1,t),q=normale(x,y,x1-x0,y1-y0,rx,ry);crochet(x,y,q[0],q[1],r);}},col,.85,.7);
  }
  function crochetsAccolade(u,w,v0,rise,col){
    var vm=v0+rise*.5,ref=[X(u),Y(v0)],r=P.S*.026;
    var segs=[[[u-w,v0],[u-w,vm],[u-w*.4,vm],[.55,.95]],[[u-w*.4,vm],[u,vm],[u,v0+rise],[.3,.68]]];
    trait(function(){
      for(var s=-1;s<=1;s+=2)segs.forEach(function(g){
        var p0=[X(u+(g[0][0]-u)*s*-1),Y(g[0][1])],p1=[X(u+(g[1][0]-u)*s*-1),Y(g[1][1])],p2=[X(u+(g[2][0]-u)*s*-1),Y(g[2][1])];
        g[3].forEach(function(t){
          var m=1-t,x=m*m*p0[0]+2*m*t*p1[0]+t*t*p2[0],y=m*m*p0[1]+2*m*t*p1[1]+t*t*p2[1];
          var tx=2*m*(p1[0]-p0[0])+2*t*(p2[0]-p1[0]),ty=2*m*(p1[1]-p0[1])+2*t*(p2[1]-p1[1]),q=normale(x,y,tx,ty,ref[0],ref[1]);
          crochet(x,y,q[0],q[1],r);
        });
      });
    },col,.85,.7);
  }
  /* fleuron : la tige et ses trois feuilles au sommet d'un gâble ou d'un pinacle */
  function fleuron(u,v,s,col){
    var x=X(u),y=Y(v),k=s*P.S;
    trait(function(){c.moveTo(x,y);c.lineTo(x,y-k*2.2);rond(x-k*.8,y-k*1.4,k*.48);rond(x+k*.8,y-k*1.4,k*.48);rond(x,y-k*2.7,k*.52);},col,.95,.8);
  }
  function pinacle(u,v0,v1,v2,w,A,B,Wt){
    trait(function(){poly([[u-w,v0],[u-w,v1]]);poly([[u+w,v0],[u+w,v1]]);poly([[u-w*1.3,v1],[u+w*1.3,v1]]);},A,.85,1);
    trait(function(){poly([[u-w,v1],[u,v1+(v2-v1)*.3],[u+w,v1]]);},B,.6,.7);
    trait(function(){poly([[u-w*.85,v1],[u,v2],[u+w*.85,v1]]);},B,.95,1);
    crochetsLigne([u-w*.85,v1],[u,v2],3,Wt,[u,v1]);
    crochetsLigne([u+w*.85,v1],[u,v2],3,Wt,[u,v1]);
    fleuron(u,v2,Math.max(.022,w*.42),Wt);
  }
  /* mouchette : la flamme du gothique flamboyant, une tête ronde et une queue effilée */
  function mouchette(u,v,r,L,ang,sens){
    var ca=Math.cos(ang),sa=Math.sin(ang);
    function p(lx,ly){ly*=sens;return [X(u)+(lx*ca-ly*sa)*P.S,Y(v)-(lx*sa+ly*ca)*P.S];}
    var a=p(0,r),b1=p(-1.35*r,r),b2=p(-1.35*r,-r),b=p(0,-r),q1=p(L*.55,-.9*r),q=p(L,.9*r),q2=p(L*.5,1.3*r);
    c.moveTo(a[0],a[1]);c.bezierCurveTo(b1[0],b1[1],b2[0],b2[1],b[0],b[1]);
    c.quadraticCurveTo(q1[0],q1[1],q[0],q[1]);c.quadraticCurveTo(q2[0],q2[1],a[0],a[1]);
  }
  /* le passage s'enfonce : des arcs de plus en plus petits vers son point de fuite */
  function profondeur(forme,u,hw,vb,vs,rise,col,vf){
    var k,s;
    for(k=1;k<=3;k++){
      s=Math.pow(.6,k);
      (function(s,k){trait(function(){
        var su=function(v){return vf+(v-vf)*s;};
        if(forme==='plein')plein(u,hw*s,su(vb),su(vs));else brise(u,hw*s,su(vb),su(vs),rise*s);
      },col,.55/k,.7);})(s,k);
    }
  }

  /* ---------- les images ---------- */
  var VITRAIL=new Image(),ARM=new Image(),ARMES=[];
  VITRAIL.decoding='async';VITRAIL.src='/images/fond-vitrail.webp';
  ARM.onload=function(){
    [[196,159,65],[111,153,89],[57,255,110],[150,8,248]].forEach(function(col){
      var a=document.createElement('canvas');a.width=ARM.naturalWidth;a.height=ARM.naturalHeight;
      var ac=a.getContext('2d');ac.drawImage(ARM,0,0);ac.globalCompositeOperation='source-in';
      ac.fillStyle=rgba(col,1);ac.fillRect(0,0,a.width,a.height);ARMES.push(a);
    });
  };
  ARM.onerror=function(){console.error('Le dédale : blason orné indisponible.');};
  ARM.src='/images/putride/blason-orne-dedale.webp?v=1';
  function armoiries(u,v,h,a){
    if(!ARMES.length)return;
    var profond=niveau()>=3,k=profond?2:1,img=ARMES[k],hh=h*P.S,ww=hh*img.width/img.height;
    c.save();c.globalAlpha=a;c.shadowColor=profond?'#9608f8':'#6f9959';c.shadowBlur=P.S*.035;
    if(profond)c.drawImage(ARMES[3],X(u)-ww/2+2,Y(v)-hh/2+2,ww,hh);
    c.drawImage(img,X(u)-ww/2,Y(v)-hh/2,ww,hh);c.restore();
  }
  function vitrail(x,y,w,h,a){
    if(!VITRAIL.complete||!VITRAIL.naturalWidth||a<=0)return;
    var k=Math.max(w/VITRAIL.naturalWidth,h/VITRAIL.naturalHeight),iw=VITRAIL.naturalWidth*k,ih=VITRAIL.naturalHeight*k;
    c.globalAlpha=a;c.drawImage(VITRAIL,x+(w-iw)/2,y+(h-ih)/2,iw,ih);c.globalAlpha=1;
  }

  /* ---------- le couloir qui mène au carrefour ---------- */
  function section(f,forme){
    var hw=1.42*P.S,b=P.gy,sp=P.gy-1.7*P.S,A,B,C,D;
    if(forme==='rond'){var o=pr(P.cx,P.gy-1.25*P.S,f);rond(o[0],o[1],1.62*P.S*f);return;}
    A=pr(P.cx-hw,b,f);B=pr(P.cx-hw,sp,f);C=pr(P.cx+hw,sp,f);D=pr(P.cx+hw,b,f);
    c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);
    if(forme==='plein')c.arc((B[0]+C[0])/2,B[1],(C[0]-B[0])/2,Math.PI,TAU);
    else ogiveArc((B[0]+C[0])/2,B[1],(C[0]-B[0])/2,1.3*P.S*f);
    c.lineTo(D[0],D[1]);
  }
  var ARCS=[1.18,1.55,2.1,3.05,4.7];
  function couloir(nv,t,fond){
    var S=P.S,hw=1.42*S,i,f,forme=nv.forme;
    if(fond){
      pierre([[-3,-2],[-1.42,0],[1.42,0],[3,-2]],[23,26,31]);
      pierre([[-1.42,0],[-1.42,3.15],[1.42,3.15],[1.42,0]],[23,26,34]);
      pierre([[-4,-2],[-1.42,0],[-1.42,3.15],[-4,5]],[13,17,25]);
      pierre([[1.42,0],[4,-2],[4,5],[1.42,3.15]],[18,22,30]);
      /* le mur du fond : halo de la couleur du niveau ; au château, le vitrail du site normal */
      var g=c.createRadialGradient(P.cx,P.vy,0,P.cx,P.vy,Math.max(W,H)*.75);
      g.addColorStop(0,rgba(nv.halo,.55));g.addColorStop(1,rgba(nv.halo,0));
      c.fillStyle=g;c.fillRect(-W,-H,3*W,3*H);
      if(nv===NIV[0]||etat.lieu==='porte'){
        c.save();c.beginPath();section(1,forme);c.closePath();c.clip();
        vitrail(P.cx-hw,P.gy-3.1*S,2*hw,3.1*S,.2);
        c.restore();
      }
      return;
    }
    trait(function(){section(1,forme);},nv.a,.75,1);
    for(i=0;i<ARCS.length;i++){
      f=ARCS[i];
      (function(f,i){
        trait(function(){section(f,forme);},i%2?nv.b:nv.a,.9,.9+f*.55);
        trait(function(){section(f*.965,forme);},nv.a,.45,.5+f*.3);
      })(f,i);
    }
    /* nervures qui filent vers le fond, puis le sol */
    var L=forme==='rond'?[0,1,2,3,4,5,6,7].map(function(k){var a=k/8*TAU+Math.PI/8;return [P.cx+Math.cos(a)*1.62*S,P.gy-1.25*S+Math.sin(a)*1.62*S];})
      :[[P.cx-hw,P.gy],[P.cx-hw,P.gy-1.7*S],[P.cx+hw,P.gy-1.7*S],[P.cx+hw,P.gy]];
    trait(function(){L.forEach(function(p){var a=pr(p[0],p[1],1),b=pr(p[0],p[1],7);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);});},nv.a,.35,.8);
    if(forme==='rond'){eau(nv,t);return;}
    trait(function(){
      for(var k=-3;k<=3;k++){var a=pr(P.cx+k*hw/4,P.gy,1),b=pr(P.cx+k*hw/4,P.gy,7);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);}
      [1,1.1,1.24,1.43,1.7,2.1,2.75,3.9].forEach(function(f){var a=pr(P.cx-hw,P.gy,f),b=pr(P.cx+hw,P.gy,f);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);});
    },nv.b,.28,.7);
    if(nv.vert>.5)eau(nv,t);
  }
  /* la rigole : de l'eau croupie qui file au milieu du sol, des reflets qui tremblent */
  function eau(nv,t){
    var hw=nv.forme==='rond'?1.1*P.S:.36*P.S,f,k,a,b,y,x0,x1,j;
    trait(function(){[-1,1].forEach(function(s){var a=pr(P.cx+s*hw,P.gy,1),b=pr(P.cx+s*hw,P.gy,7);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);});},nv.a,.5,.8);
    trait(function(){
      for(k=0;k<16;k++){
        f=1+Math.pow(((k/16+(calme?0:t*.05))%1),1.6)*4.2;
        a=pr(P.cx-hw,P.gy,f);b=pr(P.cx+hw,P.gy,f);y=a[1];
        for(j=0;j<3;j++){
          x0=lerp(a[0],b[0],(j+.15+.1*Math.sin(t*1.3+k*2.1+j))/3);x1=x0+(b[0]-a[0])*.16;
          c.moveTo(x0,y);c.lineTo(x1,y);
        }
      }
    },nv.w,.4,.6);
  }

  /* ---------- I · le château : portail gothique flamboyant à deux baies, trumeau, gâbles, rose et pinacles ---------- */
  function flamboyant(passe,nv,t){
    var A=nv.a,B=nv.b,Wt=nv.w,D=nv.portes,hw=.29,vs=.95,ri=.55;
    if(passe===0){
      D.forEach(function(d,i){ouverture(function(){brise(d.u,hw,0,vs,ri);},d,i);});
      /* la rose garde son vitrail */
      c.save();c.beginPath();rond(X(0),Y(2.0),.33*P.S);c.clip();vitrail(X(-.33),Y(2.33),.66*P.S,.66*P.S,.55);c.restore();
      return;
    }
    D.forEach(function(d){
      var u=d.u;
      trait(function(){brise(u,hw,0,vs,ri);},B,1,1.4);
      trait(function(){brise(u,hw+.06,0,vs,ri+.075);},A,.85,1);
      trait(function(){brise(u,hw+.11,0,vs,ri+.14);},A,.55,.8);
      profondeur('ogive',u,hw,0,vs,ri,B,.55);
      trait(function(){accolade(u,.44,vs,.97);},B,.95,1.25);
      crochetsAccolade(u,.44,vs,.97,Wt);
      fleuron(u,vs+.97,.03,Wt);
      trait(function(){poly([[u-.52,1.02],[u,2.26],[u+.52,1.02]]);},A,.9,1.2);
      crochetsLigne([u-.52,1.02],[u,2.26],5,Wt,[u,1.3]);
      crochetsLigne([u+.52,1.02],[u,2.26],5,Wt,[u,1.3]);
      fleuron(u,2.26,.035,Wt);
      trait(function(){mouchette(u-.25,1.36,.042,.22,1.05,1);mouchette(u+.25,1.36,.042,.22,Math.PI-1.05,-1);qlobe(X(u),Y(2.07),.032*P.S);},B,.8,.8);
      trait(function(){poly([[u-hw-.11,vs],[u-hw-.2,vs]]);poly([[u+hw+.11,vs],[u+hw+.2,vs]]);},A,.6,.8);
    });
    /* le trumeau et son dais */
    trait(function(){poly([[-.045,0],[-.045,.95]]);poly([[.045,0],[.045,.95]]);},A,.85,1);
    pinacle(0,.95,1.1,1.5,.055,A,B,Wt);
    /* les contreforts et leurs pinacles */
    [-1,1].forEach(function(s){
      var u=s*1.1;
      trait(function(){poly([[u-.09,0],[u-.09,.6],[u-.075,.66],[u-.075,1.12],[u-.06,1.18],[u-.06,1.55]]);poly([[u+.09,0],[u+.09,.6],[u+.075,.66],[u+.075,1.12],[u+.06,1.18],[u+.06,1.55]]);poly([[u-.09,.6],[u+.09,.6]]);poly([[u-.075,1.12],[u+.075,1.12]]);},A,.85,1.1);
      pinacle(u,1.55,1.56,2.55,.075,A,B,Wt);
    });
    /* Le château garde une rose sans emblème : le blason n'apparaît que sur la bouche du Mode Putride. */
    N.rose(c,X(0),Y(2.0),.33*P.S,B,.95*LUM,null,0);
    /* la balustrade ajourée de quadrilobes */
    trait(function(){poly([[-1.0,2.44],[1.0,2.44]]);poly([[-1.0,2.62],[1.0,2.62]]);for(var u=-.9;u<.95;u+=.2){qlobe(X(u),Y(2.53),.036*P.S);}},A,.75,.9);
  }

  /* ---------- II · les souterrains : roman normand, bâtons brisés, arcatures entrecroisées, torches ---------- */
  function roman(passe,nv,t){
    var A=nv.a,B=nv.b,Wt=nv.w,D=nv.portes,hw=.3,vs=.85;
    if(passe===0){
      D.forEach(function(d,i){ouverture(function(){plein(d.u,hw,0,vs);},d,i);});
      [-1,1].forEach(function(s){var x=X(s*1.12),y=Y(1.1),g=c.createRadialGradient(x,y,0,x,y,P.S*.9);g.addColorStop(0,'rgba(255,140,20,.22)');g.addColorStop(1,'rgba(255,140,20,0)');c.fillStyle=g;c.fillRect(x-P.S,y-P.S,2*P.S,2*P.S);});
      return;
    }
    D.forEach(function(d){
      var u=d.u;
      trait(function(){plein(u,hw,0,vs);},B,1,1.3);
      trait(function(){plein(u,hw+.07,0,vs);},A,.8,1);
      trait(function(){plein(u,hw+.16,0,vs);},A,.6,.9);
      /* bâtons brisés : le zigzag normand des archivoltes */
      trait(function(){
        var n=14,k,a,r;
        for(k=0;k<=n;k++){a=Math.PI+k/n*Math.PI;r=(k%2?hw+.15:hw+.08)*P.S;var x=X(u)+Math.cos(a)*r,y=Y(vs)+Math.sin(a)*r;if(k)c.lineTo(x,y);else c.moveTo(x,y);}
      },Wt,.85,.8);
      profondeur('plein',u,hw,0,vs,0,B,.45);
      trait(function(){[-1,1].forEach(function(s){var x=u+s*(hw+.035);poly([[x,0],[x,vs-.05]]);poly([[x-.03,vs-.05],[x+.03,vs-.05],[x+.03,vs],[x-.03,vs]]);});},A,.7,.8);
    });
    /* le pilier à chapiteau cubique */
    trait(function(){poly([[-.07,0],[-.07,1.22]]);poly([[.07,0],[.07,1.22]]);poly([[-.07,1.22],[-.12,1.32],[.12,1.32],[.07,1.22]]);},A,.85,1);
    /* arcatures entrecroisées */
    trait(function(){
      var i,u0=-1.05,b=.21;
      poly([[-1.15,1.4],[1.15,1.4]]);poly([[-1.15,1.98],[1.15,1.98]]);
      for(i=0;i<=10;i++)poly([[u0+i*b,1.4],[u0+i*b,1.55]]);
      for(i=0;i<9;i++){mv(u0+i*b,1.55);c.arc(X(u0+(i+1)*b),Y(1.55),b*P.S,Math.PI,TAU);}
    },B,.7,.8);
    trait(function(){for(var u=-1.1;u<1.12;u+=.14)poly([[u-.025,1.98],[u-.025,1.92],[u+.025,1.92],[u+.025,1.98]]);},A,.6,.7);
    /* l'oculus */
    trait(function(){rond(X(0),Y(2.3),.2*P.S);rond(X(0),Y(2.3),.235*P.S);},A,.9,1);
    /* les torches */
    [-1,1].forEach(function(s){
      var u=s*1.12,f=calme?0:Math.sin(t*13+s)*.5+Math.sin(t*23)*.5;
      trait(function(){poly([[u,.78],[u,1.0]]);poly([[u-.05,1.0],[u+.05,1.0],[u+.03,1.06],[u-.03,1.06],[u-.05,1.0]]);},Wt,.7,.9);
      trait(function(){mv(u-.04,1.06);c.quadraticCurveTo(X(u-.06),Y(1.16),X(u+f*.02),Y(1.27+f*.03));c.quadraticCurveTo(X(u+.06),Y(1.16),X(u+.04),Y(1.06));},[255,170,40],.95,1.1);
    });
  }

  /* ---------- III · les caves : mur de briques, deux bouches voûtées, la conduite qui goutte ---------- */
  function brique(passe,nv,t){
    var A=nv.a,B=nv.b,Wt=nv.w,D=nv.portes,hw=.42,vs=.5;
    if(passe===0){D.forEach(function(d,i){ouverture(function(){plein(d.u,hw,0,vs);},d,i);});return;}
    c.save();c.beginPath();section(1,nv.forme);c.closePath();D.forEach(function(d){plein(d.u,hw+.13,0,vs);c.closePath();});
    mv(.13,2.05);c.arc(X(0),Y(2.05),.13*P.S,0,TAU);c.clip('evenodd');
    trait(function(){
      for(var r=0;r<30;r++){
        var v=r*.1;mv(-1.5,v);ln(1.5,v);
        for(var j=0;j<14;j++){var u=-1.56+(j+(r%2)*.5)*.24;mv(u,v);ln(u,v+.1);}
      }
    },A,.22,.55);
    c.restore();
    D.forEach(function(d){
      var u=d.u;
      trait(function(){plein(u,hw,0,vs);},A,1,1.3);
      trait(function(){plein(u,hw+.13,0,vs);},B,.75,1);
      trait(function(){for(var k=0;k<=12;k++){var a=Math.PI+k/12*Math.PI;c.moveTo(X(u)+Math.cos(a)*hw*P.S,Y(vs)+Math.sin(a)*hw*P.S);c.lineTo(X(u)+Math.cos(a)*(hw+.13)*P.S,Y(vs)+Math.sin(a)*(hw+.13)*P.S);}},B,.6,.7);
      profondeur('plein',u,hw,0,vs,0,A,.3);
    });
    /* la conduite crevée */
    trait(function(){rond(X(0),Y(2.05),.13*P.S);rond(X(0),Y(2.05),.09*P.S);},B,.9,1.1);
    trait(function(){poly([[-.13,2.05],[-.13,2.9]]);poly([[.13,2.05],[.13,2.9]]);},B,.5,.8);
  }

  /* ---------- pierre pleine, eau et volumes des adductions souterraines ---------- */
  function masse(p,col){
    c.fillStyle=col;c.beginPath();poly(p);c.closePath();c.fill();
  }
  function pierre(p,col){
    col=col||[28,34,43];
    c.save();c.beginPath();poly(p);c.closePath();c.clip();
    var us=p.map(function(q){return q[0];}),vs=p.map(function(q){return q[1];});
    var u0=Math.min.apply(null,us),u1=Math.max.apply(null,us),v0=Math.min.apply(null,vs),v1=Math.max.apply(null,vs);
    c.fillStyle='#090e17';c.fillRect(X(u0),Y(v1),(u1-u0)*P.S,(v1-v0)*P.S);
    for(var r=Math.floor(v0/.24);r<v1/.24;r++)for(var j=Math.floor(u0/.46)-1;j<u1/.46+1;j++){
      var u=(j+(r%2)*.5)*.46,v=r*.24,z=5*Math.sin(r*37+j*19);
      c.fillStyle=rgba(col.map(function(x){return Math.max(0,x+z);}),1);
      c.fillRect(X(u)+1,Y(v+.24)+1,.46*P.S-2,.24*P.S-2);
      c.fillStyle='rgba(158,170,176,.07)';c.fillRect(X(u)+2,Y(v+.24)+2,.46*P.S-4,1);
    }
    var g=c.createLinearGradient(X(u0),0,X(u1),0);
    g.addColorStop(0,'rgba(0,0,5,.3)');g.addColorStop(.48,'rgba(20,32,46,.02)');g.addColorStop(1,'rgba(0,0,5,.55)');
    c.fillStyle=g;c.fillRect(X(u0),Y(v1),(u1-u0)*P.S,(v1-v0)*P.S);c.restore();
  }
  function lueur(u,v,r,col,a){
    var x=X(u),y=Y(v),R=r*P.S,g=c.createRadialGradient(x,y,0,x,y,R);
    g.addColorStop(0,rgba(col,a));g.addColorStop(1,rgba(col,0));
    c.fillStyle=g;c.fillRect(x-R,y-R,R*2,R*2);
  }
  function nappe(p,t,col){
    masse(p,'#071619');c.save();c.beginPath();poly(p);c.closePath();c.clip();
    lueur(.1,-.4,1.6,col,.2);
    c.strokeStyle=rgba(col,.2);c.lineWidth=Math.max(1,P.S*.005);
    for(var i=0;i<28;i++){
      var v=.5-i*.105,x=Math.sin(i*7)*1.7+(calme?0:Math.sin(t*.7+i)*.035);
      c.beginPath();poly([[x,v],[x+.2+(i%4)*.16,v]]);c.stroke();
    }
    c.restore();
  }
  function pilier(u,v,h,w){
    pierre([[u-w,v],[u-w*.75,v+h],[u+w*.65,v+h],[u+w,v]],[37,40,50]);
    masse([[u,v],[u,v+h],[u+w*.65,v+h],[u+w,v]],'rgba(0,0,8,.48)');
    masse([[u-w*1.4,v+h-.07],[u-w*1.6,v+h+.1],[u+w*1.5,v+h+.1],[u+w*1.3,v+h-.07]],'#424950');
    trait(function(){poly([[u-w*.7,v+.08],[u-w*.6,v+h-.1]]);},[116,143,145],.38,.8);
  }
  function marches(u0,v0,u1,v1,w,n){
    pierre([[u0-w,v0],[u1-w*.56,v1],[u1+w*.56,v1],[u0+w,v0]],[44,48,53]);
    trait(function(){
      for(var i=0;i<=n;i++){
        var k=i/n,u=lerp(u0,u1,k),v=lerp(v0,v1,k),hw=w*(1-k*.44);
        poly([[u-hw,v],[u+hw,v],[u+hw,v-.035]]);
      }
    },[145,161,151],.52,.75);
  }
  function balustrade(u0,v0,u1,v1){
    trait(function(){
      poly([[u0,v0+.36],[u1,v1+.36]]);poly([[u0,v0+.16],[u1,v1+.16]]);
      for(var i=0;i<=12;i++){var k=i/12,u=lerp(u0,u1,k),v=lerp(v0,v1,k);poly([[u,v],[u,v+.36]]);}
    },[120,145,146],.6,.8);
  }
  function cierge(u,v,t){
    masse([[u-.026,v],[u-.028,v+.2],[u+.028,v+.2],[u+.026,v]],'#aeac7c');
    var f=calme?0:Math.sin(t*8+u)*.018;
    lueur(u,v+.25,.48,[205,157,60],.2);
    c.fillStyle='#ecc775';c.beginPath();c.ellipse(X(u+f),Y(v+.25),P.S*.019,P.S*.052,0,0,TAU);c.fill();
  }
  function baie(d,marge){
    plein(d.u,d.hw+marge,d.v0||0,d.v1-d.hw);
  }
  function passages(passe,nv){
    var ds=nv.portes.slice();if(nv.annexe)ds.push(nv.annexe);
    ds.forEach(function(d,i){
      if(passe===0){
        c.fillStyle='#38403e';c.beginPath();baie(d,.12);c.closePath();c.fill();
        ouverture(function(){baie(d,0);},d,i);
      }else{
        trait(function(){baie(d,0);},nv.a,.6,.85);
        trait(function(){baie(d,.11);},[117,139,128],.46,.7);
        profondeur('plein',d.u,d.hw,d.v0||0,d.v1-d.hw,0,nv.a,d.cv);
      }
    });
  }
  function objet(nv){
    var o=TRACES[nv.trace];if(!o||nv.trace==='charon'||nv.trace==='sonnette')return;
    var u=o.u,v=o.v;
    c.save();c.fillStyle='#85806b';c.strokeStyle='#323f3c';c.lineWidth=2;
    if(nv.trace==='bosquet'||nv.trace==='fontaines'||nv.trace==='billet'){
      c.translate(X(u),Y(v));c.rotate(-.15);c.fillRect(-o.w*P.S/2,-o.h*P.S/2,o.w*P.S,o.h*P.S);
      c.strokeRect(-o.w*P.S/2,-o.h*P.S/2,o.w*P.S,o.h*P.S);
    }else{
      c.beginPath();c.ellipse(X(u),Y(v),o.w*P.S*.4,o.h*P.S*.45,0,0,TAU);c.fill();c.stroke();
    }
    c.restore();
  }
  function souterrain(passe,nv,t){
    var type=nv.type,A=nv.a,B=nv.b;
    if(passe===0){
      pierre([[-3.5,-2],[-1.4,.08],[1.4,.08],[3.5,-2]],[22,29,33]);
      if(type==='aqueduc'){
        pierre([[-3,-1],[-.87,.05],[-.87,1.8],[-3,3.5]],[28,34,37]);
        pierre([[.3,0],[3,-1],[3,3.5],[.3,1.8]],[26,34,43]);
        pierre([[-.87,0],[-.87,1.8],[.3,1.8],[.3,0]],[28,35,36]);
        nappe([[-.59,.04],[-.38,.04],[.1,-2],[-1.3,-2]],t,[109,164,116]);
        marches(.92,-.18,.88,.29,.31,6);
      }else if(type==='partage'){
        pierre([[-.63,0],[-.63,2.5],[.63,2.5],[.63,0]],[37,44,42]);
        pierre([[-2,-.4],[-2,3.4],[-.63,2.5],[-.63,0]],[25,37,42]);
        pierre([[.63,0],[.63,2.5],[2,3.4],[2,-.4]],[21,30,38]);
        masse([[-.72,.12],[-.4,.31],[.4,.31],[.72,.12],[.72,-.2],[.4,-.44],[-.4,-.44],[-.72,-.2]],'#39443c');
        nappe([[-.61,.04],[-.34,.2],[.34,.2],[.61,.04],[.36,-.27],[-.36,-.27]],t,[135,172,89]);
        [-1,0,1].forEach(function(s){nappe([[s*.5,-.21],[s*.5+.1,-.21],[s*1.65+.15,-1.8],[s*1.65-.08,-1.8]],t,A);});
      }else if(type==='reservoir'||type==='egouts'){
        pierre([[-2.5,0],[-2.5,3.8],[2.5,3.8],[2.5,0]],[22,31,46]);
        nappe([[-2.4,.3],[1.7,.3],[3,-2],[-3,-2]],t,type==='egouts'?A:[64,134,153]);
        [-1.7,-.12,1.52].forEach(function(u){pilier(u,.38,2.75,.14);});
        pierre([[-2,.46],[-2,.73],[.25,.73],[.25,.46]],[32,43,49]);
        pierre([[.56,-1.2],[.6,.07],[1.32,.07],[2.15,-1.2]],[36,45,46]);
        if(type==='egouts'){
          nappe([[1.3,2.8],[1.6,2.8],[1.14,-.2],[.91,-.2]],t,A);
          lueur(1.2,.7,1.4,A,.18);
        }
      }else if(type==='regard'){
        pierre([[-2,-1],[-1.32,3.4],[-.45,3.05],[-.64,-.4]],[24,32,44]);
        pierre([[.58,-.4],[.46,3.05],[1.32,3.4],[2,-1]],[34,39,48]);
        pierre([[-.65,-.3],[-.45,3.05],[.46,3.05],[.6,-.3]],[21,30,36]);
        lueur(0,3.1,1.3,[123,156,177],.2);
        c.fillStyle='#647b84';c.beginPath();c.ellipse(X(0),Y(3.16),.5*P.S,.15*P.S,0,0,TAU);c.fill();
        marches(-.32,-.54,.35,.36,.31,8);marches(.35,.36,.34,1.06,.23,8);
      }else if(type==='baptistere'){
        pierre([[-2,0],[-1.4,3],[1.4,3],[2,0]],[25,26,36]);
        [-1,1].forEach(function(s){pilier(s*1.05,0,2.2,.19);});
        pierre([[-1.25,2.23],[-.84,2.63],[.84,2.63],[1.25,2.23]],[53,44,44]);
        c.fillStyle='#080307';c.beginPath();c.ellipse(X(0),Y(2.3),.53*P.S,.13*P.S,0,0,TAU);c.fill();
        lueur(0,1.85,1.3,[151,20,49],.12);
        nappe([[-.38,.01],[.3,.01],[.45,-.2],[-.49,-.2]],0,[137,24,36]);
      }else if(type==='collecteur'){
        pierre([[-3,0],[-3,3.3],[3,3.3],[3,0]],[23,31,43]);
        [-1.5,0,1.5].forEach(function(u){
          c.fillStyle='#03070c';c.beginPath();plein(u,.58,.05,1.3);c.closePath();c.fill();
        });
        nappe([[-3,.24],[3,.24],[4,-2],[-4,-2]],t,[62,139,127]);
        masse([[-.93,.02],[.58,.13],[.8,.01],[.5,-.24],[-.62,-.29]],'#45372c');
        masse([[-.62,-.29],[.5,-.24],[.7,-.05],[-.84,-.08]],'#201e21');
        pierre([[-.35,1.63],[-.49,2.25],[-.24,2.55],[.24,2.55],[.49,2.25],[.35,1.63]],[44,51,51]);
        masse([[-.36,2.15],[-.75,2.6],[-.4,2.42],[0,2.2]],'#39443e');
        masse([[.36,2.15],[.75,2.6],[.4,2.42],[0,2.2]],'#313d38');
      }else if(type==='remise'){
        pierre([[-2,0],[-2,3],[2,3],[2,0]],[33,28,33]);
        [-1,1].forEach(function(s){
          for(var r=0;r<3;r++){
            var v=.45+r*.65;
            masse([[s*.28,v],[s*1.6,v-.1],[s*1.6,v+.02],[s*.28,v+.1]],'#443427');
            for(var j=0;j<5;j++){
              var u=s*(.45+j*.22);
              masse([[u-.045,v+.03],[u-.045,v+.27],[u-.017,v+.33],[u-.017,v+.42],[u+.017,v+.42],[u+.017,v+.33],[u+.045,v+.27],[u+.045,v+.03]],'#461d28');
              cierge(u,v+.46,t);
            }
          }
        });
      }else if(type==='kitz'){
        pierre([[-2,0],[-2,2.8],[2,2.8],[2,0]],[26,34,33]);
        c.fillStyle='#030508';c.beginPath();plein(0,.95,.28,1.54);c.closePath();c.fill();
        trait(function(){
          for(var u=-.84;u<.9;u+=.14)poly([[u,.29],[u,2.07]]);
          poly([[-.94,.67],[.94,.67]]);poly([[-.94,1.6],[.94,1.6]]);
        },[91,112,100],.42,.9);
      }
      passages(0,nv);
      return;
    }
    if(type==='aqueduc'){
      [.65,1.08,1.7,2.6].forEach(function(w){
        trait(function(){plein(-.48,w,-w*.3,w*.75);},[106,124,129],.38,1.9);
      });
      trait(function(){poly([[.4,1.72],[1.8,2.32]]);poly([[.4,1.66],[1.8,2.26]]);},B,.34,.8);
    }else if(type==='partage'){
      trait(function(){
        poly([[-1.9,3.2],[0,2.58],[1.9,3.2]]);
        [-1,1].forEach(function(s){poly([[s*1.7,.14],[s*.74,.14],[s*.46,.3]]);});
        poly([[-.72,.12],[-.4,.31],[.4,.31],[.72,.12],[.72,-.2],[.4,-.44],[-.4,-.44],[-.72,-.2],[-.72,.12]]);
        for(var i=0;i<3;i++){var x=-.45+i*.45;poly([[x,2.38],[x,2.16]]);rond(X(x),Y(2.42),.05*P.S);}
      },B,.45,.9);
    }else if(type==='reservoir'||type==='egouts'){
      trait(function(){
        [-1.7,-.12,1.52].forEach(function(u){
          mv(u,3.1);c.quadraticCurveTo(X(u-.05),Y(3.9),X(u-1.2),Y(4.25));
          mv(u,3.1);c.quadraticCurveTo(X(u+.05),Y(3.9),X(u+1.2),Y(4.25));
        });
        poly([[-2,.72],[.24,.72]]);
      },type==='egouts'?B:[123,151,167],.5,1.2);
      balustrade(-1.8,.73,.23,.73);
      if(type==='egouts')bave(1.43,2.72,.25,t,A,4);
    }else if(type==='regard'){
      trait(function(){
        [-1,1].forEach(function(s){poly([[s*.48,3.05],[s*1.2,-.4]]);});
        for(var i=0;i<6;i++){var v=.45+i*.44;poly([[-1.16,v],[1.16,v]]);}
        for(var j=0;j<5;j++)poly([[-.38+j*.19,3.25],[-.38+j*.19,3.05]]);
      },[96,134,150],.35,.9);
      balustrade(-.58,-.54,.1,.36);
    }else if(type==='baptistere'){
      c.save();c.globalCompositeOperation='source-over';
      if(window.Ver)window.Ver.suspendu(c,X(0),Y(2.29),P.S*1.15,P.S*.11,calme?0:t);
      for(var i=0;i<4;i++){
        var ph=calme?.42:((t*.27+i*.26)%1),x=X(-.39+i*.26),y=Y(2.26-ph*2.2);
        c.fillStyle='#a52739';c.beginPath();c.ellipse(x,y,Math.max(1.5,P.S*.009),P.S*.022,0,0,TAU);c.fill();
      }
      c.restore();
      trait(function(){poly([[-1.25,2.23],[1.25,2.23]]);},[169,96,94],.38,.9);
    }else if(type==='collecteur'){
      trait(function(){
        [-1.5,0,1.5].forEach(function(u){plein(u,.61,.05,1.3);});
        poly([[-.88,.02],[.58,.13],[.8,.01],[.5,-.24],[-.62,-.29],[-.88,.02]]);
        poly([[-.41,.14],[.87,-.31],[1.02,-.49]]);
        poly([[-.12,2.03],[-.25,2.11]]);poly([[.12,2.03],[.25,2.11]]);
        poly([[-.17,1.85],[0,1.75],[.17,1.85]]);
        rond(X(.18),Y(.02),.033*P.S);
      },A,.58,.9);
    }else if(type==='remise'){
      trait(function(){plein(0,.3,.2,1.78);},B,.35,.8);
    }else if(type==='kitz'){
      trait(function(){
        [-.5,-.33,.22].forEach(function(u){poly([[u,.12],[u*2,-1.5]]);});
        rond(X(-.45),Y(.32),.32*P.S);rond(X(.62),Y(.2),.2*P.S);rond(X(.93),Y(.2),.18*P.S);
        poly([[-.45,.32],[-.32,.99],[.43,.72],[.62,.2],[-.45,.32],[.43,.72]]);
        poly([[.62,.2],[.93,.2],[.66,.75],[.43,.72]]);
        poly([[-.44,1.0],[-.11,1.0]]);poly([[.28,.8],[.61,.8]]);
        rond(X(.44),Y(.87),.055*P.S);
        for(var i=0;i<8;i++){var a=i/8*TAU;mv(-.45,.32);c.lineTo(X(-.45)+Math.cos(a)*.3*P.S,Y(.32)+Math.sin(a)*.3*P.S);}
      },[150,169,116],.62,.9);
    }
    passages(1,nv);
  }

  /* ---------- IV · les égouts : deux gros tuyaux rivetés qui bavent, une vanne ---------- */
  function tuyaux(passe,nv,t){
    var A=nv.a,B=nv.b,Wt=nv.w,D=nv.portes,R=.46,cy=.68;
    if(passe===0){D.forEach(function(d,i){ouverture(function(){rond(X(d.u),Y(cy),R*P.S);},d,i);});return;}
    D.forEach(function(d){
      var u=d.u,x=X(u),y=Y(cy),S=P.S,k;
      trait(function(){rond(x,y,R*S);},A,1,1.4);
      trait(function(){rond(x,y,R*1.13*S);},B,.85,1.1);
      trait(function(){rond(x,y,R*1.24*S);},A,.45,.8);
      c.fillStyle=rgba(Wt,.8*LUM);
      for(k=0;k<18;k++){var a=k/18*TAU;c.beginPath();c.arc(x+Math.cos(a)*R*1.185*S,y+Math.sin(a)*R*1.185*S,Math.max(1.2,S*.009),0,TAU);c.fill();}
      /* les anneaux qui défilent vers le fond du tuyau */
      for(k=0;k<4;k++){
        var ph=((k+(calme?0:t*.35))%4)/4,r=R*S*Math.pow(.32,ph+.15);
        (function(r,ph){trait(function(){rond(x,y-S*.03*(1-ph),r);},A,.5*(1-ph),.7);})(r,ph);
      }
      bave(u,cy-R,R*.8,t,A,u);
    });
    /* la vanne */
    var x=X(0),y=Y(1.55),r=.17*P.S,rot=calme?0:t*.15;
    trait(function(){poly([[-.035,0],[-.035,1.38]]);poly([[.035,0],[.035,1.38]]);},B,.7,.9);
    trait(function(){rond(x,y,r);rond(x,y,r*.22);for(var k=0;k<6;k++){var a=rot+k/6*TAU;c.moveTo(x+Math.cos(a)*r*.22,y+Math.sin(a)*r*.22);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}},A,.95,1.1);
    /* la conduite du haut */
    trait(function(){poly([[-1.5,2.15],[1.5,2.15]]);poly([[-1.5,2.4],[1.5,2.4]]);[-1,-.35,.35,1].forEach(function(u){poly([[u,2.1],[u,2.45]]);poly([[u+.05,2.1],[u+.05,2.45]]);});},B,.6,.9);
  }
  /* la bave qui pend d'un rebord : des filets qui s'étirent et lâchent leur goutte */
  function bave(u,v,larg,t,col,graine){
    var n=5,k;
    trait(function(){
      for(k=0;k<n;k++){
        var px=X(u+(k/(n-1)-.5)*larg),ph=calme?.5:((t*.4+k*.37+graine*.13)%1+1)%1,L=P.S*(.05+.22*ph);
        c.moveTo(px,Y(v));c.lineTo(px,Y(v)+L);rond(px,Y(v)+L+P.S*.012,P.S*.012);
      }
    },col,.85,.9);
  }

  /* ---------- la bouche d'égout du Mode Putride ---------- */
  function bouche(passe,nv,t){
    var A=nv.a,B=nv.b,R=.86,cy=1.12,x=X(0),y=Y(cy),S=P.S,k;
    if(passe===0){
      c.fillStyle='#010003';c.beginPath();rond(x,y,R*S);c.fill();
      var g=c.createRadialGradient(x,y,0,x,y,R*S);g.addColorStop(0,'rgba(57,255,110,.32)');g.addColorStop(.6,'rgba(150,8,248,.12)');g.addColorStop(1,'rgba(0,0,0,0)');
      c.fillStyle=g;c.beginPath();rond(x,y,R*S);c.fill();
      return;
    }
    for(k=0;k<7;k++){
      var ph=((k+(calme?0:t*.6))%7)/7,r=R*S*Math.pow(.25,ph);
      (function(r,ph,k){trait(function(){rond(x,y,r);},k%2?B:A,.75*(1-ph)*(.4+.6*smooth(ph*4)),.9);})(r,ph,k);
    }
    trait(function(){rond(x,y,R*S);},A,1,1.6);
    trait(function(){rond(x,y,R*1.1*S);},B,.95,1.3);
    trait(function(){rond(x,y,R*1.2*S);},A,.5,.9);
    c.fillStyle=rgba(nv.w,.85*LUM);
    for(k=0;k<24;k++){var a=k/24*TAU;c.beginPath();c.arc(x+Math.cos(a)*R*1.15*S,y+Math.sin(a)*R*1.15*S,Math.max(1.4,S*.011),0,TAU);c.fill();}
    bave(0,cy-R*.98,R*.9,t,A,3);
    bave(-.48,cy-R*.82,.3,t+.3,A,5);
    bave(.48,cy-R*.82,.3,t+.6,A,7);
    armoiries(0,cy,1.05,.95);
  }

  /* ---------- l'impasse et la porte des cachots ---------- */
  function impasse(passe,nv,t){
    var forme=nv.forme;
    function arc(){if(forme==='rond')rond(X(0),Y(.95),.85*P.S);else if(forme==='plein')plein(0,.8,0,1.05);else brise(0,.78,0,1.1,1.05);}
    if(passe===0)return;
    c.save();c.beginPath();arc();c.closePath();c.clip();
    trait(function(){for(var r=0;r<22;r++){var v=r*.1;mv(-1,v);ln(1,v);for(var j=0;j<9;j++){var u=-1.05+(j+(r%2)*.5)*.24;mv(u,v);ln(u,v+.1);}}},nv.b,.4,.7);
    c.restore();
    trait(arc,nv.a,1,1.4);
    if(nv.vert)bave(0,forme==='rond'?1.8:2.05,.9,t,[57,255,110],2);
  }
  var porteOuverte=0;
  function porteCachots(passe,nv,t){
    var A=nv.a,B=nv.b,Wt=nv.w,hw=.6,vs=1.15,ri=.85,o=smooth(porteOuverte);
    function baie(){brise(0,hw,0,vs,ri);}
    if(passe===0){
      c.fillStyle='#030104';c.beginPath();baie();c.closePath();c.fill();
      if(o>0){
        c.save();c.beginPath();baie();c.closePath();c.clip();
        var g=c.createRadialGradient(X(0),Y(.8),0,X(0),Y(.8),P.S*1.4);g.addColorStop(0,'rgba(238,231,214,'+(.9*o).toFixed(3)+')');g.addColorStop(.5,'rgba(255,204,0,'+(.35*o).toFixed(3)+')');g.addColorStop(1,'rgba(150,8,248,0)');
        c.fillStyle=g;c.fillRect(X(-1),Y(2.2),2*P.S,2.3*P.S);c.restore();
      }
      return;
    }
    trait(baie,B,1,1.5);
    trait(function(){brise(0,hw+.07,0,vs,ri+.09);},A,.8,1);
    trait(function(){brise(0,hw+.13,0,vs,ri+.17);},A,.55,.8);
    /* les deux vantaux, leurs pentures et leurs clous ; ils s'ouvrent vers l'intérieur */
    var e=1-o*.92;
    c.save();c.beginPath();baie();c.closePath();c.clip();
    [-1,1].forEach(function(s){
      var bord=s*hw,mil=s*hw*(1-e);
      trait(function(){poly([[mil,0],[mil,2.1]]);poly([[bord,0],[bord,2.1]]);},Wt,.7,.9);
      trait(function(){
        [.3,.8,1.4].forEach(function(v){
          /* penture fleurdelisée vers le milieu du vantail */
          var xa=lerp(mil,bord,.95),xb=lerp(mil,bord,.34),k=-s*e;
          function q(cu,cv2,u,w){c.quadraticCurveTo(X(cu),Y(cv2),X(u),Y(w));}
          mv(xa,v+.022);ln(xb,v+.022);mv(xa,v-.022);ln(xb,v-.022);
          mv(xb,v+.05);ln(xb,v-.05);
          mv(xb,v+.022);q(xb+k*.09,v+.055,xb+k*.17,v);q(xb+k*.09,v-.055,xb,v-.022);
          [1,-1].forEach(function(m){mv(xb,v+m*.035);q(xb+k*.01,v+m*.12,xb+k*.08,v+m*.11);q(xb+k*.06,v+m*.06,xb+k*.035,v+m*.03);});
        });
      },B,.9,1.1);
      c.fillStyle=rgba(Wt,.7*LUM);
      for(var i=0;i<4;i++)for(var j=0;j<6;j++){var uu=lerp(mil,bord,(i+.6)/4.6),vv=.15+j*.3;c.beginPath();c.arc(X(uu),Y(vv),Math.max(1.1,P.S*.008),0,TAU);c.fill();}
      trait(function(){rond(X(lerp(mil,bord,.15)),Y(1.1),.05*P.S*Math.max(.3,e));},B,.9,.9);
    });
    c.restore();
    trait(function(){accolade(0,.82,vs,1.0);},B,.9,1.2);
    crochetsAccolade(0,.82,vs,1.0,Wt);
    /* les huit quadrilobes du mot de passe */
    trait(function(){for(var k=0;k<8;k++)qlobe(X(-.7+k*.2),Y(2.42),.045*P.S);},B,.85,.9);
    [-1,1].forEach(function(s){
      var u=s*1.02;
      trait(function(){poly([[u-.08,0],[u-.08,1.6]]);poly([[u+.08,0],[u+.08,1.6]]);},A,.85,1.1);
      pinacle(u,1.6,1.61,2.55,.07,A,B,Wt);
    });
  }

  /* l'ouverture d'un passage : noir, avec une lueur au fond, plus vive au survol */
  function ouverture(trace,d,i){
    c.fillStyle='#010004';c.beginPath();trace();c.closePath();c.fill();
    var nv=vue(),s=i>1?0:etat.survol[i?'d':'g'],x=X(d.u),y=Y(d.cv),r=d.hw*P.S*1.6;
    var g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,rgba(nv.w,.1+.28*s));g.addColorStop(1,rgba(nv.w,0));
    c.save();c.beginPath();trace();c.closePath();c.clip();c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();
  }

  /* ---------- la matière : gouttes, fumée verte, lueurs aux coins ---------- */
  var gouttes=[];
  function matiere(nv,t,dt){
    var v=nv.vert||0,i,d;
    if(!calme&&v>0&&gouttes.length<(W<700?10:20)*v&&Math.random()<dt*10*v)gouttes.push({x:rnd(0,W),y:-10,v:rnd(90,200),L:rnd(30,110),r:rnd(1.4,3.6)});
    for(i=gouttes.length-1;i>=0;i--){
      d=gouttes[i];d.v+=600*dt;d.y+=d.v*dt;
      if(d.y-d.L>H){gouttes.splice(i,1);continue;}
      (function(d){neon(c,function(){c.beginPath();c.moveTo(d.x,d.y-d.L);c.lineTo(d.x,d.y);},[57,255,110],.6*LUM,d.r*.6);})(d);
    }
    if(v>.5){
      var tex=N.fumee(),k,y,h,w,x0,x;
      for(k=0;k<3;k++){
        h=P.S*(.5+.25*k);w=h*3.2;y=P.gy-P.S*(.15+.35*k)+(k===2?-P.S*.9:0);
        x0=((calme?0:t*(k%2?-1:1)*(14+6*k))%w+w)%w-w;
        c.globalAlpha=clamp(.55*v*LUM*(k===2?.5:1),0,1);
        for(x=x0;x<W;x+=w)c.drawImage(tex,x,y-h/2,w,h);
      }
      c.globalAlpha=1;
    }
  }

  /* ---------- la scène ---------- */
  var etat={lieu:'carrefour',n:0,chemin:'',cave:'',detour:'',origine:'',survol:{g:0,d:0},cible:{g:0,d:0}};
  var cam={x:0,y:0,z:1,noir:1},allumage=0,occupe=true,anim=null;
  var monde=null,mondeActif=false,attente=true;
  function niveau(){return etat.lieu==='porte'?0:etat.lieu==='bouche'?4:etat.n;}
  function vue(){return etat.lieu==='caves'?CAVES[etat.cave]:etat.lieu==='detour'?DETOURS[etat.detour]:NIV[niveau()];}
  function typeMonde(){return etat.lieu==='porte'||etat.lieu==='bouche'||etat.lieu==='impasse'?etat.lieu:vue().type||['chateau','roman','caves','egouts'][niveau()];}
  /* le côté qui rapproche de la bouche : le fluide y bouillonne un peu plus (carrefours principaux seulement) */
  function bonCote(){return etat.lieu==='carrefour'?['g','d'].filter(function(d){return bonPas(etat.chemin+d);})[0]||'':'';}
  function prepareMonde(){monde.size(W,H,dpr,ui.bas.offsetHeight);monde.set(typeMonde(),etat.lieu==='porte'?null:vue().trace,bonCote());}
  function placeMonde(){
    ['g','d','annexe','ver','relique','bouche','lettres'].forEach(function(k){
      var r=monde.rect(k),el=k==='lettres'?ui.lettresBox:ui[k];if(!r)return;
      var w=r.right-r.x,h=r.bottom-r.y;
      if(k==='relique'||k==='ver'){var dw=Math.max(0,44-w)/2,dh=Math.max(0,44-h)/2;r.x-=dw;r.right+=dw;r.y-=dh;r.bottom+=dh;}
      boite(el,r.x,r.y,r.right,r.bottom);
    });
  }
  /* tant que la 3D charge : le noir, et une goutte verte qui tombe ; l'ancien décor ne s'affiche jamais */
  function goutteAttente(t){
    c.setTransform(dpr,0,0,dpr,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;
    c.fillStyle='#000';c.fillRect(0,0,W,H);
    var u=calme?.55:(t%1.6)/1.6,y=H*(.3+.22*smooth(u/.8)),a=calme?.5:.55*(1-smooth((u-.75)/.25)),r=Math.max(2.5,Math.min(W,H)*.006);
    var g=c.createRadialGradient(W/2,y,0,W/2,y,r*5);
    g.addColorStop(0,'rgba(124,255,92,'+(a*.5).toFixed(3)+')');g.addColorStop(1,'rgba(57,255,110,0)');
    c.fillStyle=g;c.fillRect(W/2-r*5,y-r*5,r*10,r*10);
    c.fillStyle='rgba(170,255,150,'+a.toFixed(3)+')';
    c.beginPath();c.moveTo(W/2,y-r*2.4);c.quadraticCurveTo(W/2+r,y-r*.6,W/2+r,y);c.arc(W/2,y,r,0,Math.PI);c.quadraticCurveTo(W/2-r,y-r*.6,W/2,y-r*2.4);c.fill();
  }
  function dessine(t,dt){
    var nv=vue();
    if(!mondeActif&&attente){goutteAttente(t);return;}
    if(mondeActif){
      monde.draw(t,cam,porteOuverte,occupe||interaction());placeMonde();
      c.setTransform(dpr,0,0,dpr,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,W,H);
      if(cam.noir>0){c.fillStyle='rgba(4,9,13,'+clamp(cam.noir,0,1)+')';c.fillRect(0,0,W,H);}
      return;
    }
    LUM=(allumage<1?(Math.random()<.22?.2:smooth(allumage*1.5)):1)*(calme?1:.95+.05*Math.sin(t*31)*Math.sin(t*7))*(nv.libre||niveau()===4?1:.48);
    c.setTransform(dpr,0,0,dpr,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;
    c.fillStyle=rgba(nv.fond,1);c.fillRect(0,0,W,H);
    c.setTransform(dpr*cam.z,0,0,dpr*cam.z,dpr*(W/2-cam.x*cam.z),dpr*(H/2-cam.y*cam.z));
    if(!nv.libre)couloir(nv,t,true);
    var f=etat.lieu==='impasse'?impasse:etat.lieu==='porte'?porteCachots:nv.dessin;
    f(0,nv,t);
    c.globalCompositeOperation='lighter';
    if(!nv.libre)couloir(nv,t,false);
    f(1,nv,t);
    if(etat.lieu!=='porte'&&etat.lieu!=='impasse'){
      c.save();c.globalCompositeOperation='source-over';objet(nv);c.restore();
    }
    c.setTransform(dpr,0,0,dpr,0,0);
    matiere(nv,t,dt);
    if(nv.vert>.9)N.coins(c,W,H,t,.7*LUM);
    c.globalCompositeOperation='source-over';
    if(cam.noir>0){c.fillStyle='rgba(0,0,0,'+clamp(cam.noir,0,1).toFixed(3)+')';c.fillRect(0,0,W,H);}
  }

  var T=0,last=performance.now();
  function boucle(now){
    var dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
    if(anim){var a=anim,u=clamp((now-a.t0)/(a.D*1000),0,1);a.f(u);if(u>=1&&anim===a){anim=null;if(a.fin)a.fin();}}
    ['g','d'].forEach(function(k){etat.survol[k]+=(etat.cible[k]-etat.survol[k])*Math.min(1,dt*8);});
    if(!livreOuvert())dessine(T,dt);
    ambiance();
    requestAnimationFrame(boucle);
  }
  function joue(D,f,fin){if(calme){f(1);if(fin)fin();return;}anim={t0:performance.now(),D:D,f:f,fin:fin};}

  /* avancer dans un passage : on fonce vers son fond, le noir se referme, puis le lieu suivant s'allume */
  function avance(x,y,ensuite){
    occupe=true;maj();
    joue(1.25,function(k){
      var m=smooth(k*1.5);cam.x=lerp(W/2,x,m);cam.y=lerp(H/2,y,m);cam.z=1+7*Math.pow(k,2.6);cam.noir=smooth((k-.5)/.42);
    },function(){ensuite();arrive();});
  }
  function arrive(){
    cam.x=W/2;cam.y=H/2;gouttes.length=0;allumage=0;occupe=true;maj();
    joue(1.3,function(k){cam.z=lerp(.5,1,1-Math.pow(1-k,3));cam.noir=1-smooth(k/.5);allumage=k;},function(){cam.z=1;cam.noir=0;allumage=1;occupe=false;maj(true);});
  }
  function recule(){
    var depuisCaves=etat.lieu==='caves',depuisDetour=etat.lieu==='detour',origine=etat.origine;
    if(window.Coins)Coins.ferme();
    occupe=true;maj();
    joue(1.1,function(k){cam.z=lerp(1,.35,smooth(k));cam.noir=smooth((k-.35)/.6);},function(){
      etat.lieu=depuisDetour?origine:'carrefour';etat.detour='';etat.origine='';
      if(etat.lieu!=='caves')etat.cave='';
      if(!depuisCaves&&!depuisDetour){etat.n=0;etat.chemin='';}
      porteOuverte=0;arrive();
    });
  }
  function visite(nom){etat.origine=etat.lieu;etat.lieu='detour';etat.detour=nom;}
  /* la liseuse (livre.js) recouvre tout l'écran : le décor s'arrête tant qu'elle est ouverte */
  function livreOuvert(){var l=document.getElementById('dd-livre');return !!(l&&l.open);}
  function interaction(){return ui.lecture.open||livreOuvert()||!!document.querySelector('#cn-oracle:not([hidden])');}
  function choix(dir){
    if(occupe||interaction()||(etat.lieu!=='carrefour'&&etat.lieu!=='caves'))return;
    var d=vue().portes[dir==='g'?0:1];
    if(mondeActif)monde.move(dir);
    avance(X(d.u),Y(d.cv),function(){
      if(etat.lieu==='caves'){etat.cave=CAVES[etat.cave][dir];return;}
      if(etat.n===0&&dir==='d'){etat.lieu='porte';return;}
      /* Le détour ne consomme aucun pas du chemin principal. */
      if(etat.n===2&&dir==='g'){etat.lieu='caves';etat.cave='galerie';return;}
      if(etat.n===1&&dir==='g'){visite('baptistere');return;}
      if(etat.n===3&&dir==='d'){visite('collecteur');return;}
      var ch=etat.chemin+dir;
      if(!bonPas(ch)){etat.lieu='impasse';return;}
      etat.chemin=ch;
      if(ch.length===4){etat.lieu='bouche';ouvreBouche();}else etat.n=ch.length;
    });
  }
  function ouvreBouche(){
    var vers='';
    try{localStorage.setItem('lcdm-egouts','1');vers=sessionStorage.getItem('lcdm-vers')||'';}catch(e){}
    ui.bouche.href=/^\/mode-putride\//.test(vers)?vers:'/mode-putride/accueil/';
  }

  /* ---------- l'interface : passages, porte, retour, bouche ---------- */
  var ui={
    statut:document.getElementById('dd-etat'),t:document.getElementById('dd-t'),bas:document.querySelector('.dd-bas'),
    g:document.getElementById('dd-g'),d:document.getElementById('dd-d'),
    annexe:document.getElementById('dd-annexe'),ver:document.getElementById('dd-ver'),relique:document.getElementById('dd-relique'),
    lecture:document.getElementById('dd-trace'),titre:document.getElementById('dd-trace-titre'),texte:document.getElementById('dd-trace-texte'),
    media:document.getElementById('dd-media'),ecouter:document.getElementById('dd-ecouter'),erreur:document.getElementById('dd-erreur'),
    porte:document.getElementById('dd-porte'),lettres:document.querySelectorAll('#dd-lettres b'),lettresBox:document.getElementById('dd-lettres'),
    inp:document.getElementById('dd-mdp'),msg:document.getElementById('dd-msg'),retour:document.getElementById('dd-retour'),
    bouche:document.getElementById('dd-bouche'),cachot:document.getElementById('dd-cachot')
  };
  function boite(el,x0,y0,x1,y1){el.style.left=x0+'px';el.style.top=y0+'px';el.style.width=(x1-x0)+'px';el.style.height=(y1-y0)+'px';}
  function place(){
    if(!ui.g)return;
    if(mondeActif){prepareMonde();placeMonde();return;}
    P.gy=Math.min(H*.82,H*.5+1.48*P.S,etat.lieu==='caves'||etat.lieu==='detour'?ui.bas.getBoundingClientRect().top-20:H);
    P.vy=P.gy-1.05*P.S;
    var nv=vue();
    function passage(el,d){boite(el,X(d.u-d.hw-.04),Y(d.v1+.04),X(d.u+d.hw+.04),Y(d.v0||0));}
    if(etat.lieu==='carrefour'||etat.lieu==='caves')['g','d'].forEach(function(k,i){passage(ui[k],nv.portes[i]);});
    if(nv.annexe)passage(ui.annexe,nv.annexe);
    if(etat.detour==='baptistere')boite(ui.ver,X(-.36),Y(2.3),X(.36),Y(.72));
    if(nv.trace){
      var o=TRACES[nv.trace],w=Math.max(44,o.w*P.S),h=Math.max(44,o.h*P.S);
      boite(ui.relique,X(o.u)-w/2,Y(o.v)-h/2,X(o.u)+w/2,Y(o.v)+h/2);
    }
    if(etat.lieu==='bouche')boite(ui.bouche,X(-.86),Y(1.98),X(.86),Y(.26));
    if(etat.lieu==='porte')boite(ui.lettresBox,X(-.8),Y(2.42)-.06*P.S,X(.8),Y(2.42)+.06*P.S);
  }
  function maj(fini){
    var l=etat.lieu,nv=vue();
    body.setAttribute('data-lieu',l);body.setAttribute('data-niveau',niveau());body.setAttribute('data-cave',etat.cave);body.setAttribute('data-detour',etat.detour);body.classList.toggle('dd-occupe',occupe);
    if(fini)ui.statut.textContent=nv.description||{
      carrefour:'Deux passages s’ouvrent devant vous : gauche ou droite.',
      porte:'Une porte fermée. Un mot de passe est requis.',
      impasse:'Un mur ferme le passage. Vous pouvez rebrousser chemin.',
      bouche:'Une bouche d’égout ouvre le passage vers le Mode Putride.'
    }[l];
    ui.t.textContent=TEXTES[l]||'';
    ui.g.hidden=ui.d.hidden=l!=='carrefour'&&l!=='caves';
    ui.annexe.hidden=!(l==='caves'&&nv.annexe);
    if(nv.detour)ui.annexe.setAttribute('aria-label',nv.detour==='remise'?'Explorer la remise derrière le bassin':'Explorer le passage aux traces de roues');
    ui.ver.hidden=!(l==='detour'&&etat.detour==='baptistere');
    ui.ver.disabled=ui.relique.disabled=ui.annexe.disabled=occupe;
    ui.relique.hidden=!nv.trace||l==='porte'||l==='impasse';
    if(nv.trace)ui.relique.setAttribute('aria-label',(TRACES[nv.trace].livre?'Lire : ':'Examiner : ')+TRACES[nv.trace].titre);
    ui.g.setAttribute('aria-disabled',occupe?'true':'false');ui.d.setAttribute('aria-disabled',occupe?'true':'false');
    ui.porte.hidden=ui.lettresBox.hidden=l!=='porte';
    ui.retour.hidden=!(l==='impasse'||l==='porte'||l==='caves'||l==='detour');
    ui.retour.textContent=l==='caves'||l==='detour'?'← REVENIR SUR SES PAS':'← REBROUSSER CHEMIN';
    ui.bouche.hidden=l!=='bouche';
    place();
    /* le focus ne reste jamais sur un contrôle caché (sauf à l'arrivée sous la plaque : rien ne doit désigner un passage) */
    var a=document.activeElement;
    if(fini&&deja&&(!a||a===body||a.closest('[hidden]'))){
      var cible={carrefour:ui.g,caves:ui.g,detour:etat.detour==='baptistere'?ui.ver:ui.relique,porte:ui.inp,impasse:ui.retour,bouche:ui.bouche}[l];
      if(cible)cible.focus({preventScroll:true});
    }
    if(fini)deja=true;
  }
  var deja=false;
  ['g','d'].forEach(function(k){
    var b=ui[k];
    b.addEventListener('click',function(){choix(k);});
    b.addEventListener('pointerenter',function(){etat.cible[k]=1;});
    b.addEventListener('pointerleave',function(){etat.cible[k]=0;});
    b.addEventListener('focus',function(){if(b.matches(':focus-visible'))etat.cible[k]=1;});
    b.addEventListener('blur',function(){etat.cible[k]=0;});
  });
  document.addEventListener('keydown',function(e){
    if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.target.isContentEditable||interaction()||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='ArrowLeft'){e.preventDefault();choix('g');}
    else if(e.key==='ArrowRight'){e.preventDefault();choix('d');}
  });
  ui.retour.addEventListener('click',function(){if(!occupe)recule();});
  ui.annexe.addEventListener('click',function(){
    if(occupe||interaction()||etat.lieu!=='caves')return;
    var nv=vue(),d=nv.annexe;if(!d)return;
    if(mondeActif)monde.move('annexe');
    avance(X(d.u),Y(d.cv),function(){visite(nv.detour);});
  });
  /* ---------- l'ambiance : gouttes et bouillonnement ----------
     Rien ne sonne avant le premier clic du visiteur. Le bouillonnement enfle à mesure qu'on approche de la bouche ;
     sous le baptistère, les gouttes sont du sang. Couper le son est retenu (lcdm-son) ; en mode calme, il part coupé. */
  var son=null,amb={pret:false,muet:calme,v:-1,p:-1,goutte:0,bulle:0},btnSon=document.getElementById('dd-son');
  try{var pref=localStorage.getItem('lcdm-son');if(pref)amb.muet=pref==='0';}catch(e){}
  function contexte(){
    var AC=window.AudioContext||window.webkitAudioContext;
    if(AC&&!son)son=new AC();
    return son;
  }
  function profondeur(){
    var i=etat.lieu==='detour'?DETOURS[etat.detour].niveau:niveau();
    return etat.lieu==='caves'||(etat.lieu==='detour'&&i===2)?.4:[.1,.3,.5,.75,1][i];
  }
  function graphe(){
    var a=son,m=a.createGain(),d=a.createDelay(1),fb=a.createGain(),lp=a.createBiquadFilter(),wet=a.createGain();
    m.gain.value=0;m.connect(a.destination);
    /* l'écho de la voûte */
    d.delayTime.value=.21;fb.gain.value=.34;lp.type='lowpass';lp.frequency.value=1900;wet.gain.value=.5;
    d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(wet);wet.connect(m);
    /* le grondement du fluide : un bruit étouffé, plus fort en profondeur */
    var buf=a.createBuffer(1,a.sampleRate*2,a.sampleRate),x=buf.getChannelData(0),i;
    for(i=0;i<x.length;i++)x[i]=Math.random()*2-1;
    var src=a.createBufferSource(),f1=a.createBiquadFilter(),f2=a.createBiquadFilter(),g=a.createGain();
    src.buffer=buf;src.loop=true;f1.type=f2.type='lowpass';f1.frequency.value=f2.frequency.value=300;g.gain.value=0;
    src.connect(f1);f1.connect(f2);f2.connect(g);g.connect(m);src.start();
    amb.m=m;amb.echo=d;amb.fond=g;amb.goutte=a.currentTime+.4;amb.bulle=a.currentTime+.9;
  }
  function lanceSon(){
    if(!contexte())return;
    try{
      if(!amb.pret){graphe();amb.pret=true;}
      son.resume().catch(function(e){console.warn('Le dédale : son refusé.',e);});
    }catch(e){console.warn('Le dédale : ambiance indisponible.',e);}
  }
  function plic(t,f0,f1,dur,vol){
    var o=son.createOscillator(),g=son.createGain();
    o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur*.4);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g);g.connect(amb.m);g.connect(amb.echo);o.start(t);o.stop(t+dur+.02);
  }
  function volume(){
    var v=amb.muet||ui.media.firstChild?0:interaction()?.35:1;
    if(v!==amb.v){amb.v=v;amb.m.gain.setTargetAtTime(v,son.currentTime,v?.6:.08);}
  }
  function ambiance(){
    if(!amb.pret||son.state!=='running')return;
    volume();
    if(amb.muet||document.hidden)return;
    var t=son.currentTime,p=profondeur(),sang=etat.detour==='baptistere',f;
    if(p!==amb.p){amb.p=p;amb.fond.gain.setTargetAtTime(.02+.16*p*p,t,1.2);}
    if(t>=amb.goutte){f=rnd(800,1500)*(sang?.75:1);plic(t+.01,f,f*rnd(1.5,2.2),.16,rnd(.025,.05));amb.goutte=t+rnd(.5,2.8)*(sang?.4:1);}
    if(t>=amb.bulle){f=rnd(150,300)*(1.25-.4*p);plic(t+.01,f,f*rnd(1.8,2.6),rnd(.08,.2),rnd(.4,1)*(.015+.08*p));amb.bulle=t+rnd(.3,1.7)/(.4+4*p*p);}
  }
  function majSon(){
    btnSon.classList.toggle('muet',amb.muet);
    btnSon.querySelector('span').textContent=amb.muet?'ACTIVER LE SON':'COUPER LE SON';
  }
  if(!(window.AudioContext||window.webkitAudioContext))btnSon.hidden=true;
  majSon();
  function premierGeste(e){
    if(amb.pret||amb.muet||e.target.closest&&e.target.closest('#dd-son'))return;
    if(e.type==='keydown'&&!/^(ArrowLeft|ArrowRight|Enter| )$/.test(e.key))return;
    lanceSon();
  }
  document.addEventListener('click',premierGeste,true);
  document.addEventListener('keydown',premierGeste,true);
  btnSon.addEventListener('click',function(){
    amb.muet=!amb.muet;majSon();
    try{localStorage.setItem('lcdm-son',amb.muet?'0':'1');}catch(e){}
    if(!amb.muet){lanceSon();return;}
    if(amb.pret&&son.state==='running'){volume();setTimeout(function(){if(amb.muet)son.suspend();},300);}
  });
  document.addEventListener('visibilitychange',function(){
    if(!amb.pret)return;
    if(document.hidden)son.suspend();else if(!amb.muet)son.resume().catch(function(){});
  });
  window.addEventListener('pagehide',function(){if(amb.pret)son.suspend();});
  function sonnette(){
    if(amb.muet)return;
    if(!contexte()){ui.erreur.textContent='La sonnette ne peut pas sonner dans ce navigateur.';return;}
    try{
      son.resume().catch(function(e){console.warn('Le dédale : son refusé.',e);ui.erreur.textContent='Le navigateur a refusé le son de la sonnette.';});
      [1450,2175].forEach(function(f){
        var o=son.createOscillator(),g=son.createGain(),t=son.currentTime;
        o.frequency.value=f;g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.0001,t+.8);
        o.connect(g);g.connect(son.destination);o.start(t);o.stop(t+.8);
      });
    }catch(e){console.warn('Le dédale : sonnette indisponible.',e);ui.erreur.textContent='La sonnette est momentanément muette.';}
  }
  function montreTrace(o){
    ui.titre.textContent=o.titre;ui.texte.textContent=o.texte;ui.erreur.textContent='';
    ui.ecouter.hidden=etat.detour!=='collecteur';ui.lecture.showModal();
  }
  var ouvreLivre=false;
  ui.relique.addEventListener('click',function(){
    if(occupe||interaction()||ouvreLivre)return;
    var o=TRACES[vue().trace];if(!o)return;
    if(o.livre){
      ouvreLivre=true;
      import('/livre.js?v=1').then(function(m){return m.ouvre({retour:ui.relique});}).catch(function(e){
        console.warn('Le dédale : le livre ne s’ouvre pas.',e);
        if(!interaction()){montreTrace(o);ui.erreur.textContent='Les pages sont collées par l’humidité. Réessayez plus tard.';}
      }).then(function(){ouvreLivre=false;});
      return;
    }
    montreTrace(o);
    if(etat.detour==='kitz')sonnette();
  });
  document.getElementById('dd-trace-fermer').addEventListener('click',function(){ui.lecture.close();});
  ui.lecture.addEventListener('close',function(){ui.media.textContent='';ui.relique.focus({preventScroll:true});});
  ui.ecouter.addEventListener('click',function(){
    var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/A_SfjREwRWI?autoplay=1&start=35&end=65';
    f.title='Chimaera Rothomagensis — l’écho du collecteur';f.allow='autoplay; encrypted-media; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';
    ui.media.textContent='';ui.media.appendChild(f);ui.ecouter.hidden=true;
  });
  ui.bouche.addEventListener('click',function(){try{sessionStorage.removeItem('lcdm-vers');}catch(e){}});

  /* la porte des cachots : même réponse et même laissez-passer que « Plus bas » */
  PB.perime();
  var MSG=['Raté. Le fluide te remercie.','Non. Prends-le en pleine face.','Faux. Te voilà tout vert.','Mauvaise réponse. Ça gicle.'],rate=0;
  function lettres(l){for(var i=0;i<ui.lettres.length;i++)ui.lettres[i].textContent=l[i]||'';}
  ui.inp.addEventListener('input',function(){lettres((ui.inp.value.match(/[A-Za-z\u00C0-\u00FF]/g)||[]).slice(0,8).map(function(x){return x.toUpperCase();}));});
  ui.porte.addEventListener('submit',function(e){
    e.preventDefault();
    var v=ui.inp.value,btn=ui.porte.querySelector('button');
    if(!v.trim()||occupe){ui.inp.focus();return;}
    if(PB.juste(v)){
      PB.laissezPasser();ui.msg.textContent='';occupe=true;ui.inp.disabled=btn.disabled=true;
      joue(1.6,function(k){porteOuverte=k;},function(){ui.cachot.click();});
      return;
    }
    ui.msg.textContent=MSG[rate++%MSG.length];ui.inp.value='';ui.inp.disabled=btn.disabled=true;
    setTimeout(function(){lettres([]);},700);
    PB.giclee(function(){ui.inp.disabled=btn.disabled=false;ui.inp.focus();});
  });
  /* retour par l'historique depuis les cachots ou le Mode Putride : on repart de la plaque */
  window.addEventListener('pageshow',function(e){if(e.persisted){anim=null;etat.lieu='carrefour';etat.n=0;etat.chemin='';etat.cave='';etat.detour='';etat.origine='';if(window.Coins)Coins.ferme();if(ui.lecture.open)ui.lecture.close();if(livreOuvert())document.getElementById('dd-livre').close();porteOuverte=0;ui.inp.disabled=ui.porte.querySelector('button').disabled=false;ui.inp.value='';lettres([]);if(amb.pret&&!amb.muet&&!document.hidden)son.resume().catch(function(){});if(!attente)arrive();}});

  var att;
  window.addEventListener('resize',function(){clearTimeout(att);att=setTimeout(cadre,60);});
  cadre();
  maj();
  /* l'arrivée ne s'allume qu'une fois le rendu choisi : 3D chargée, ou repli canvas */
  function demarre(){if(!attente)return;attente=false;arrive();}
  function repli3d(e){
    mondeActif=false;body.dataset.renderer='canvas';
    var info=document.getElementById('dd-render-info');info.hidden=false;info.textContent='Affichage simplifié : la 3D est indisponible. Le parcours reste accessible.';
    console.warn('Le dédale : affichage 3D indisponible.',e);place();demarre();
  }
  /* réseau très lent : on descend avec le canvas, la 3D prendra le relais si elle finit par arriver */
  var patience=setTimeout(function(){if(attente){body.dataset.renderer='canvas';place();demarre();}},15000);
  import('/dedale-3d.js?v=5').then(function(m){
    clearTimeout(patience);
    monde=m.cree(document.getElementById('dd-world'),calme);mondeActif=true;body.dataset.renderer='webgl';place();demarre();
  }).catch(function(e){clearTimeout(patience);repli3d(e);});
  window.addEventListener('dedale:3d-perdu',repli3d);
  window.addEventListener('dedale:3d-retabli',function(){
    mondeActif=true;body.dataset.renderer='webgl';document.getElementById('dd-render-info').hidden=true;place();
  });
  requestAnimationFrame(function(n){last=n;boucle(n);});
})();
