/* Le dédale des égouts : de la plaque de la surface jusqu'à la bouche d'égout du Mode Putride.
   Quatre carrefours, en néon comme la descente aux cachots : le château gothique flamboyant, les souterrains romans,
   les caves de brique, puis les égouts, où s'ouvre la bouche. Chaque bon passage enfonce plus bas ; les détours restants finissent dans une impasse
   et renvoient sous la plaque. Le détour des caves ouvre le réseau de la côte Sainte-Catherine, avec retour au même carrefour.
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

  /* le bon chemin n'est pas écrit en clair : chaque pas est comparé à une empreinte */
  var ATTENDU=['2ffeqn6qhab','st7gkh7dnc','1wtpk61zth4','2gbxshuovzb'];
  function bonPas(chemin){return PB.empreinte('dedale:'+chemin)===ATTENDU[chemin.length-1];}

  /* ---------- les niveaux : de la couleur du site normal à celle du Mode Putride ---------- */
  var NIV=[
    {nom:'I · Le château',fond:[1,1,14],halo:[0,0,128],a:[255,34,34],b:[255,204,0],w:[255,238,196],forme:'ogive',dessin:flamboyant,
      portes:[{u:-.56,hw:.29,v1:1.5,cv:.62},{u:.56,hw:.29,v1:1.5,cv:.62}]},
    {nom:'II · Les souterrains',fond:[6,3,2],halo:[90,40,0],a:[255,150,24],b:[238,231,214],w:[255,214,150],vert:.25,forme:'plein',dessin:roman,
      portes:[{u:-.56,hw:.3,v1:1.15,cv:.5},{u:.56,hw:.3,v1:1.15,cv:.5}]},
    {nom:'III · Les caves',fond:[1,6,2],halo:[20,70,0],a:[150,240,50],b:[255,186,0],w:[214,255,134],vert:.6,forme:'plein',dessin:brique,
      portes:[{u:-.6,hw:.42,v1:.92,cv:.42},{u:.6,hw:.42,v1:.92,cv:.42}]},
    {nom:'IV · Les égouts',fond:[4,1,8],halo:[60,0,110],a:[57,255,110],b:[150,8,248],w:[200,255,214],vert:1,forme:'rond',dessin:tuyaux,
      portes:[{u:-.62,hw:.46,v0:.22,v1:1.14,cv:.68},{u:.62,hw:.46,v0:.22,v1:1.14,cv:.68}]},
    {nom:'IV · Les égouts',fond:[4,0,9],halo:[90,0,170],a:[57,255,110],b:[150,8,248],w:[214,255,134],vert:1,forme:'rond',dessin:bouche,portes:[]}
  ];
  var TEXTES={
    impasse:'Impasse. Il faut tout reprendre depuis la plaque.',
    bouche:'Mode Putride'
  };
  var CAVES={
    galerie:{g:'rigoles',d:'escalier',description:'Une galerie voûtée, deux passages latéraux et une niche vide.'},
    rigoles:{g:'citerne',d:'galerie',description:'Des rigoles traversent une salle vide. Deux passages restent ouverts.'},
    citerne:{g:'escalier',d:'rigoles',description:'Une citerne d’eau croupie, longée par deux passages.'},
    escalier:{g:'galerie',d:'citerne',description:'Un escalier monte vers une grille fermée. Deux passages contournent les marches.'}
  };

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
  var BL=null,VITRAIL=new Image();
  VITRAIL.decoding='async';VITRAIL.src='/images/fond-vitrail.webp';
  N.blasonNeon().then(function(b){BL=b;});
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
    /* la rose et le blason de PUANTEUR PUTRIDE dans l'oculus */
    N.rose(c,X(0),Y(2.0),.33*P.S,B,.95*LUM,BL,1);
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
    /* l'oculus et le blason */
    trait(function(){rond(X(0),Y(2.3),.2*P.S);rond(X(0),Y(2.3),.235*P.S);},A,.9,1);
    if(BL)N.blason(c,BL,X(0),Y(2.3),.28*P.S,B,.9*LUM);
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

  /* ---------- les caves de la côte Sainte-Catherine : quatre salles vides reliées en boucle ---------- */
  function caves(passe,nv,t){
    var A=nv.a,B=nv.b,Wt=nv.w,D=nv.portes,salle=etat.cave,hw=.42,vs=.5;
    function bassin(){poly([[-.27,.04],[.27,.04],[.88,-.62],[-.88,-.62],[-.27,.04]]);}
    function niche(){plein(0,.3,1.46,1.92);}
    if(passe===0){
      D.forEach(function(d,i){ouverture(function(){plein(d.u,hw,0,vs);},d,i);});
      if(salle==='citerne'){
        c.fillStyle='#061308';c.beginPath();bassin();c.fill();
      }else{
        c.fillStyle='#020503';c.beginPath();niche();c.closePath();c.fill();
      }
      return;
    }
    c.save();c.beginPath();section(1,nv.forme);c.closePath();
    D.forEach(function(d){plein(d.u,hw+.11,0,vs);c.closePath();});
    if(salle!=='citerne'){niche();c.closePath();}
    c.clip('evenodd');
    trait(function(){
      for(var r=0;r<19;r++){
        var v=r*.18;mv(-1.5,v);ln(1.5,v);
        for(var j=0;j<10;j++){var u=-1.6+(j+(r%2)*.5)*.34;mv(u,v);ln(u,v+.18);}
      }
    },Wt,.2,.65);
    c.restore();
    D.forEach(function(d){
      trait(function(){plein(d.u,hw,0,vs);},A,.95,1.25);
      trait(function(){plein(d.u,hw+.11,0,vs);},B,.7,.9);
      trait(function(){
        for(var k=0;k<=10;k++){
          var a=Math.PI+k/10*Math.PI;
          c.moveTo(X(d.u)+Math.cos(a)*hw*P.S,Y(vs)+Math.sin(a)*hw*P.S);
          c.lineTo(X(d.u)+Math.cos(a)*(hw+.11)*P.S,Y(vs)+Math.sin(a)*(hw+.11)*P.S);
        }
      },Wt,.55,.65);
      profondeur('plein',d.u,hw,0,vs,0,A,.3);
    });
    if(salle==='galerie'){
      trait(niche,B,.75,1);
      trait(function(){
        plein(0,.37,1.46,1.92);
        poly([[-.36,1.42],[.36,1.42]]);
        [-1,1].forEach(function(s){
          poly([[s*1.15,0],[s*1.15,1.72],[s*1.23,1.8]]);
          poly([[s*1.3,0],[s*1.3,1.8]]);
          poly([[s*1.11,1.72],[s*1.34,1.72],[s*1.34,1.8],[s*1.11,1.8]]);
          plein(s*.82,.2,1.38,1.78);
          poly([[s*.15,0],[s*.15,1.02]]);
        });
        poly([[-1.3,2.42],[1.3,2.42]]);
      },B,.7,.9);
      trait(function(){
        plein(0,.19,1.55,1.88);
        for(var i=0;i<3;i++)poly([[-.19+i*.19,1.56],[-.19+i*.19,1.88]]);
      },Wt,.45,.65);
    }else if(salle==='rigoles'){
      trait(niche,B,.8,1);
      trait(function(){
        for(var u=-.22;u<.25;u+=.11)poly([[u,1.5],[u,1.95]]);
        poly([[-.3,1.68],[.3,1.68]]);
        [-1,1].forEach(function(s){
          poly([[s*1.25,2.48],[s*.15,2.48],[s*.15,1.12]]);
          poly([[s*1.25,2.4],[s*.23,2.4],[s*.23,1.12]]);
          poly([[s*.12,1.13],[s*.26,1.13]]);
          poly([[s*.12,0],[s*.12,.88]]);
          poly([[s*.26,0],[s*.26,.88]]);
        });
        poly([[-.14,-.16],[-.34,-.5],[.34,-.5],[.14,-.16],[-.14,-.16]]);
        for(var i=1;i<6;i++){
          var y=-.16-i*.34/6,w=.14+i*.2/6;
          poly([[-w,y],[w,y]]);
        }
      },B,.8,.9);
      bave(0,1.12,.38,t,A,6);
    }else if(salle==='citerne'){
      trait(function(){
        rond(X(0),Y(1.96),.43*P.S);rond(X(0),Y(1.96),.49*P.S);
        poly([[-.09,2.4],[-.09,2.9]]);poly([[.09,2.4],[.09,2.9]]);
        poly([[-.09,1.53],[-.09,.9],[.09,.9],[.09,1.53]]);
      },B,.85,1.1);
      for(var k=1;k<=4;k++){
        (function(k){trait(function(){rond(X(0),Y(1.96),(.43-k*.07)*P.S);},A,.55/k,.7);})(k);
      }
      trait(bassin,A,.9,1.2);
      trait(function(){
        for(var i=0;i<6;i++){
          var v=-.08-i*.085,w=.25+i*.075,dx=calme?0:.025*Math.sin(t+i);
          poly([[-w+dx,v],[w*.6+dx,v]]);
        }
        [-1,1].forEach(function(s){poly([[s*.31,.08],[s*.96,-.62]]);});
      },Wt,.55,.7);
      bave(0,.88,.12,t,A,4);
    }else if(salle==='escalier'){
      trait(niche,B,.85,1.2);
      trait(function(){
        for(var u=-.2;u<.25;u+=.1)poly([[u,1.46],[u,2.02]]);
        poly([[-.3,1.65],[.3,1.65]]);
        for(var i=0;i<9;i++){
          var v=i*.15,w=.16-i*.006;
          poly([[-w,v],[w,v],[w,v+.075],[-w,v+.075]]);
        }
        poly([[-.18,0],[-.13,1.43]]);poly([[.18,0],[.13,1.43]]);
        poly([[-.3,1.42],[.3,1.42]]);
        [-1,1].forEach(function(s){
          poly([[s*1.16,0],[s*1.16,2.12]]);
          poly([[s*1.26,0],[s*1.26,2.2]]);
          poly([[s*1.16,2.12],[s*.44,2.52]]);
        });
      },B,.8,1);
      trait(function(){rond(X(.09),Y(1.72),.045*P.S);},Wt,.9,.8);
    }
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
    var nv=NIV[niveau()],s=etat.survol[i?'d':'g'],x=X(d.u),y=Y(d.cv*.8),r=d.hw*P.S*1.6;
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
  var etat={lieu:'carrefour',n:0,chemin:'',cave:'',survol:{g:0,d:0},cible:{g:0,d:0}};
  var cam={x:0,y:0,z:1,noir:1},allumage=0,occupe=true,anim=null;
  function niveau(){return etat.lieu==='porte'?0:etat.lieu==='bouche'?4:etat.n;}
  function dessine(t,dt){
    var nv=NIV[niveau()];
    LUM=(allumage<1?(Math.random()<.22?.2:smooth(allumage*1.5)):1)*(calme?1:.95+.05*Math.sin(t*31)*Math.sin(t*7));
    c.setTransform(dpr,0,0,dpr,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;
    c.fillStyle=rgba(nv.fond,1);c.fillRect(0,0,W,H);
    c.setTransform(dpr*cam.z,0,0,dpr*cam.z,dpr*(W/2-cam.x*cam.z),dpr*(H/2-cam.y*cam.z));
    couloir(nv,t,true);
    var f=etat.lieu==='impasse'?impasse:etat.lieu==='porte'?porteCachots:etat.lieu==='caves'?caves:nv.dessin;
    f(0,nv,t);
    c.globalCompositeOperation='lighter';
    couloir(nv,t,false);
    f(1,nv,t);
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
    dessine(T,dt);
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
    var depuisCaves=etat.lieu==='caves';
    occupe=true;maj();
    joue(1.1,function(k){cam.z=lerp(1,.35,smooth(k));cam.noir=smooth((k-.35)/.6);},function(){
      etat.lieu='carrefour';etat.cave='';
      if(!depuisCaves){etat.n=0;etat.chemin='';}
      porteOuverte=0;arrive();
    });
  }
  function choix(dir){
    if(occupe||(etat.lieu!=='carrefour'&&etat.lieu!=='caves'))return;
    var d=NIV[etat.n].portes[dir==='g'?0:1];
    avance(X(d.u),Y(d.cv),function(){
      if(etat.lieu==='caves'){etat.cave=CAVES[etat.cave][dir];return;}
      if(etat.n===0&&dir==='d'){etat.lieu='porte';return;}
      /* Le détour ne consomme aucun pas du chemin principal. */
      if(etat.n===2&&dir==='g'){etat.lieu='caves';etat.cave='galerie';return;}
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
    porte:document.getElementById('dd-porte'),lettres:document.querySelectorAll('#dd-lettres b'),lettresBox:document.getElementById('dd-lettres'),
    inp:document.getElementById('dd-mdp'),msg:document.getElementById('dd-msg'),retour:document.getElementById('dd-retour'),
    bouche:document.getElementById('dd-bouche'),cachot:document.getElementById('dd-cachot')
  };
  function boite(el,x0,y0,x1,y1){el.style.left=x0+'px';el.style.top=y0+'px';el.style.width=(x1-x0)+'px';el.style.height=(y1-y0)+'px';}
  function place(){
    if(!ui.g)return;
    P.gy=Math.min(H*.82,H*.5+1.48*P.S,etat.lieu==='caves'?ui.bas.getBoundingClientRect().top-44:H);
    P.vy=P.gy-1.05*P.S;
    var nv=NIV[niveau()];
    if(etat.lieu==='carrefour'||etat.lieu==='caves')['g','d'].forEach(function(k,i){var d=nv.portes[i];boite(ui[k],X(d.u-d.hw-.04),Y(d.v1+.04),X(d.u+d.hw+.04),Y(0));});
    if(etat.lieu==='bouche')boite(ui.bouche,X(-.86),Y(1.98),X(.86),Y(.26));
    if(etat.lieu==='porte')boite(ui.lettresBox,X(-.8),Y(2.42)-.06*P.S,X(.8),Y(2.42)+.06*P.S);
  }
  function maj(fini){
    var l=etat.lieu;
    body.setAttribute('data-lieu',l);body.setAttribute('data-niveau',niveau());body.setAttribute('data-cave',etat.cave);body.classList.toggle('dd-occupe',occupe);
    if(fini)ui.statut.textContent=l==='caves'?CAVES[etat.cave].description:{
      carrefour:'Deux passages s’ouvrent devant vous : gauche ou droite.',
      porte:'Une porte fermée. Un mot de passe est requis.',
      impasse:'Un mur ferme le passage. Vous pouvez rebrousser chemin.',
      bouche:'Une bouche d’égout ouvre le passage vers le Mode Putride.'
    }[l];
    ui.t.textContent=TEXTES[l]||'';
    ui.g.hidden=ui.d.hidden=l!=='carrefour'&&l!=='caves';
    ui.g.setAttribute('aria-disabled',occupe?'true':'false');ui.d.setAttribute('aria-disabled',occupe?'true':'false');
    ui.porte.hidden=ui.lettresBox.hidden=l!=='porte';
    ui.retour.hidden=!(l==='impasse'||l==='porte'||l==='caves');
    ui.retour.textContent=l==='caves'?'← REVENIR AU CARREFOUR':'← REBROUSSER CHEMIN';
    ui.bouche.hidden=l!=='bouche';
    place();
    /* le focus ne reste jamais sur un contrôle caché (sauf à l'arrivée sous la plaque : rien ne doit désigner un passage) */
    var a=document.activeElement;
    if(fini&&deja&&(!a||a===body||a.closest('[hidden]'))){
      var cible={carrefour:ui.g,caves:ui.g,porte:ui.inp,impasse:ui.retour,bouche:ui.bouche}[l];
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
    if(e.target===ui.inp||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='ArrowLeft'){e.preventDefault();choix('g');}
    else if(e.key==='ArrowRight'){e.preventDefault();choix('d');}
  });
  ui.retour.addEventListener('click',function(){if(!occupe)recule();});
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
  window.addEventListener('pageshow',function(e){if(e.persisted){anim=null;etat.lieu='carrefour';etat.n=0;etat.chemin='';etat.cave='';porteOuverte=0;ui.inp.disabled=ui.porte.querySelector('button').disabled=false;ui.inp.value='';lettres([]);arrive();}});

  var att;
  window.addEventListener('resize',function(){clearTimeout(att);att=setTimeout(cadre,60);});
  cadre();
  arrive();
  requestAnimationFrame(function(n){last=n;boucle(n);});
})();
