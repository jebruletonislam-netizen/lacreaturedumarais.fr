/* La nef : lumière du jour, composition de l'accueil et pochette collante des fiches disque.
   - --jour (0 à 1) suit l'heure locale ; elle règle la clarté du vitrail dans nef.css.
     Elle est posée une fois au chargement, puis toutes les dix minutes ; en mode calme, une seule fois.
   - L'accueil compose son étagère de disques, sa bande de clips et son aperçu des archives à partir
     des sections déjà présentes dans la page (aucun texte ajouté). */
(function(){
  'use strict';
  var R=document.documentElement;

  function jour(){
    var force=parseFloat(window.__JOUR);
    if(!isNaN(force))return Math.max(0,Math.min(1,force));
    var d=new Date(),h=d.getHours()+d.getMinutes()/60,t=(h-7)/14;
    if(t<=0||t>=1)return 0;
    return Math.pow(Math.sin(Math.PI*t),.8);
  }
  function poser(){R.style.setProperty('--jour',jour().toFixed(3));}
  poser();
  if(!R.classList.contains('calme')&&isNaN(parseFloat(window.__JOUR)))setInterval(poser,600000);

  function el(tag,cls,txt){
    var e=document.createElement(tag);
    if(cls)e.className=cls;
    if(txt!=null)e.textContent=txt;
    return e;
  }
  function tete(titre,href){
    var d=el('div','nef-sec-tete'),h=el('h2'),a=el('a',null,titre);
    a.href=href;
    h.appendChild(a);
    d.appendChild(h);
    return d;
  }

  /* étagère : In Odium Fidei en tête, puis les albums, depuis la section Discographie */
  function etagere(hote){
    var src=document.getElementById('discographie');
    if(!src)return;
    var items=[],une=src.querySelector('.album-featured');
    if(une){
      var lien=une.querySelector('.album-featured-copy a'),sp=une.querySelector('.album-featured-copy>span');
      if(lien)items.push({href:lien.getAttribute('href'),img:une.querySelector('img'),titre:lien.textContent.trim(),meta:sp?sp.textContent.trim():'',une:true});
    }
    Array.prototype.forEach.call(src.querySelectorAll('a.alb'),function(a){
      var b=a.querySelector('b'),s=a.querySelector('span');
      items.push({href:a.getAttribute('href'),img:a.querySelector('img'),titre:b?b.textContent.trim():'',meta:s?s.textContent.trim():''});
    });
    if(!items.length)return;
    hote.appendChild(tete('DISCOGRAPHIE','/discographie/'));
    var ul=el('ul','nef-rayon');
    items.forEach(function(it){
      var li=el('li',it.une?'nef-rayon-une':null),a=el('a','nef-pochette'),cap=el('span','nef-pochette-t');
      var morceaux=it.meta.split(' · ');
      a.href=it.href;
      if(it.img){
        var img=it.img.cloneNode(true);
        img.alt='';
        img.setAttribute('loading','lazy');
        a.appendChild(img);
      }
      if(morceaux[0])cap.appendChild(el('span','nef-pochette-k',morceaux[0]));
      cap.appendChild(el('b',null,it.titre));
      if(morceaux.length>1)cap.appendChild(el('span','nef-pochette-m',morceaux.slice(1).join(' · ')));
      a.appendChild(cap);
      li.appendChild(a);
      ul.appendChild(li);
    });
    hote.appendChild(ul);
  }

  /* bande de clips : tous les clips de la section Vidéos, le plus récent en grand */
  function bande(hote){
    var src=document.getElementById('clips');
    if(!src)return;
    var cartes=src.querySelectorAll('.cgal .cc');
    if(!cartes.length)return;
    hote.appendChild(tete('VIDÉOS','/videos/'));
    var g=el('div','cgal nef-clips');
    Array.prototype.forEach.call(cartes,function(c,i){
      var n=c.cloneNode(true);
      if(i===0)n.classList.add('cc-une');
      g.appendChild(n);
    });
    hote.appendChild(g);
  }

  /* archives : le titre et le premier paragraphe de la section, vers la section complète */
  function archives(hote){
    var src=document.getElementById('archives');
    if(!src)return;
    var h=src.querySelector('h2'),p=src.querySelector('.arch p');
    if(!h||!p)return;
    hote.appendChild(tete(h.textContent.trim(),'#archives'));
    hote.appendChild(p.cloneNode(true));
  }

  function accueil(){
    var e=document.getElementById('home-disco'),c=document.getElementById('home-clips'),a=document.getElementById('home-archives');
    if(e)etagere(e);
    if(c)bande(c);
    if(a)archives(a);
  }

  /* Fiche disque : la pochette reste collée pendant la lecture, puis s'arrête avant l'encart de fin.
     (position:sticky dans une grille est borné par le conteneur entier, pas par la zone de grille :
     on ne fait que remonter la pochette quand l'encart « Autour de cette sortie » arrive.) */
  function pochette(){
    var img=document.querySelector('.route-content>.ah>img');
    var fin=document.querySelector('.route-content>.release-strip')||document.querySelector('.route-content>.prevnext');
    if(!img||!fin||!window.matchMedia)return;
    var large=window.matchMedia('(min-width:900px)'),attend=false;
    function pose(){
      attend=false;
      img.style.transform='';
      if(!large.matches)return;
      var d=Math.min(0,fin.getBoundingClientRect().top-24-img.getBoundingClientRect().bottom);
      if(d<0)img.style.transform='translateY('+d.toFixed(1)+'px)';
    }
    function demande(){if(!attend){attend=true;window.requestAnimationFrame(pose);}}
    window.addEventListener('scroll',demande,{passive:true});
    window.addEventListener('resize',demande);
    window.addEventListener('load',demande);
    demande();
  }

  /* Un mot à trait d'union ne se coupe pas en fin de ligne : « Cul-Pointu » ou « Sainte-Catherine » restent entiers.
     Au-delà de 26 caractères, la coupe redevient possible plutôt que de faire déborder la ligne. */
  function sceller(){
    var compose=/(\S*[A-Za-zÀ-ÿ0-9]-[A-Za-zÀ-ÿ0-9]\S*)/,
        w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),liste=[],n;
    while((n=w.nextNode()))if(compose.test(n.nodeValue)&&!n.parentNode.closest('script,style,pre,code,textarea,.nc'))liste.push(n);
    liste.forEach(function(t){
      var p=t.parentNode,f=document.createDocumentFragment();
      t.nodeValue.split(compose).forEach(function(m,i){
        if(i%2&&m.length<=26)f.appendChild(el('span','nc',m));
        else if(m)f.appendChild(document.createTextNode(m));
      });
      /* dans un conteneur flex ou grille, le texte reste un seul élément : sinon chaque morceau devient une colonne qui se tasse */
      if(/flex|grid/.test(getComputedStyle(p).display)){var s=document.createElement('span');s.appendChild(f);f=s;}
      p.replaceChild(f,t);
    });
  }

  function demarrer(){accueil();pochette();sceller();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',demarrer);
  else demarrer();
})();
