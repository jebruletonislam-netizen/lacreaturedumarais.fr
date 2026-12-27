/* Recherche du mode normal et du plan des cachots. */
(function(){
  const nav=document.querySelector('nav');
  const plan=nav.querySelector('.pl-mob');
  const accueil=document.getElementById('q1');
  const mobile=matchMedia('(max-width:899px)');
  const loupe='<svg aria-hidden="true" viewBox="0 0 64 64"><circle cx="27" cy="27" r="16"></circle><path d="M39 39l17 17"></path></svg>';
  if(!nav.querySelector('.sbtn')){
    (plan||nav).insertAdjacentHTML('afterbegin',
      '<button type="button" class="sbtn" aria-label="Rechercher" aria-controls="msearch" aria-expanded="false">'+loupe+'</button>'+
      '<div class="msp" id="msearch" hidden><form class="sform" role="search">'+
      '<input id="q2" type="search" aria-label="Rechercher '+(plan?'dans les cachots':'sur le site')+'" placeholder="RECHERCHER" autocomplete="off" enterkeyhint="search">'+
      '<button type="submit" aria-label="Lancer la recherche">'+loupe+'</button></form>'+
      '<div class="sr" id="r2" aria-live="polite"></div></div>');
  }
  const bouton=nav.querySelector('.sbtn'), panneau=nav.querySelector('#msearch');
  const champ=panneau.querySelector('input');

  function norm(s){
    return s.toLowerCase().replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/[’‘]/g,"'").normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  }
  function entree(t,k,h,section){
    const parts=[];
    if(section)section.querySelectorAll('p,li').forEach(function(p){
      if(p.closest('.mf')||p.querySelector('.back'))return;
      const x=p.textContent.replace(/\s+/g,' ').trim();
      if(x.length>24)parts.push({x,n:norm(x)});
    });
    return {t,k,h,n:norm(t),parts};
  }
  async function lire(url){
    const reponse=await fetch(url);
    if(!reponse.ok)throw new Error(url+' : '+reponse.status);
    const modele=document.createElement('template');
    modele.innerHTML=await reponse.text();
    return modele.content;
  }
  async function indexer(){
    if(plan){
      const lieux=nav.querySelectorAll('.pl-l a[href^="/cachot/"]');
      return Promise.all(Array.from(lieux,async function(a){
        const h=a.getAttribute('href');
        const page=h===location.pathname?document:await lire(h);
        const main=page.querySelector('main');
        const lieu=a.querySelector('.l').textContent;
        const fiche=entree(main.querySelector('h1').textContent.trim(),lieu,h,main);
        fiche.n+=' '+norm(lieu+' '+a.querySelector('.c').textContent);
        return fiche;
      }));
    }
    const page=accueil?document:await lire('/');
    const routes={biographie:'/biographie/',discographie:'/discographie/',clips:'/videos/',contact:'/contact/'};
    const index=[entree('Kit presse','Contact et presse','/contact/')];
    index[0].n+=' dossier de presse, photo hd, visuels';
    if(mobile.matches){
      routes.nouvelles='/nouvelles/';
      index.push(entree('Merch','','/merch/'));
      page.querySelectorAll('#news-list [data-article]').forEach(function(a){
        index.push(entree(a.querySelector('.sub').textContent,'Nouvelles',a.dataset.article,a));
      });
    }
    page.querySelectorAll('.pg[data-title]').forEach(function(s){
      const t=s.dataset.title;
      const k=s.id.startsWith('album-')?'Discographie':s.id.startsWith('clip-')?'Vidéos':s.id.startsWith('archive-')?'Archives':'';
      const h=routes[s.id]||(accueil?'#':'/#')+s.id;
      const fiche=entree(t,k,h,s);
      if(s.id==='nouvelles'&&mobile.matches)fiche.n+=' nouvelles';
      index.push(fiche);
      s.querySelectorAll('.tl details[data-t]').forEach(function(d,i){
        const titre=d.dataset.t;
        if(norm(titre)===norm(t))return;
        let url=h;
        if(mobile.matches&&s.id.startsWith('album-')&&s.id!=='album-in-odium-fidei'){
          const slug=s.id==='album-machines'?'les-machines-infernales':s.id.slice(6);
          url='/discographie/'+slug+'/#titre-'+(i+1);
        }
        index.push({...entree(titre,'Titre · '+t,url),tr:titre});
      });
    });
    return index;
  }
  function chercher(index,q){
    const mots=norm(q).split(/\s+/);
    const tous=n=>mots.every(m=>n.includes(m));
    const resultats=[];
    index.forEach(function(e){
      if(tous(e.n)){
        resultats.push({...e,score:(e.tr?2:0)+(e.n.startsWith(mots[0])?0:1)});
        return;
      }
      const p=e.parts.find(p=>tous(p.n));
      if(!p)return;
      const debut=Math.max(0,p.n.indexOf(mots[0])-30);
      const extrait=(debut?'… ':'')+p.x.slice(debut,debut+90)+(debut+90<p.x.length?' …':'');
      resultats.push({...e,score:6,extrait});
    });
    return resultats.sort((a,b)=>a.score-b.score).slice(0,8);
  }
  let chargement;
  function fermer(){
    panneau.hidden=true;
    bouton.setAttribute('aria-expanded','false');
  }
  function brancher(input){
    const boite=input.form.parentNode, liste=boite.querySelector('.sr');
    function vider(){
      liste.classList.remove('on');
      liste.textContent='';
    }
    function message(texte){
      const ligne=document.createElement('div');
      ligne.className='sn';
      ligne.textContent=texte;
      liste.replaceChildren(ligne);
      liste.classList.add('on');
    }
    async function afficher(){
      const q=input.value.trim();
      vider();
      if(q.length<2)return;
      if(!chargement)chargement=indexer().catch(function(erreur){
        chargement=null;
        console.error('Recherche indisponible',erreur);
        return null;
      });
      message('Recherche…');
      const index=await chargement;
      if(input.value.trim()!==q||boite.hidden)return;
      if(!index)return message('Recherche indisponible. Réessayez.');
      const resultats=chercher(index,q);
      if(!resultats.length)return message('Aucun résultat');
      liste.textContent='';
      resultats.forEach(function(r){
        const a=document.createElement('a'), b=document.createElement('b');
        a.setAttribute('href',r.h);
        if(r.tr)a.dataset.t=r.tr;
        b.textContent=r.t;
        a.appendChild(b);
        if(r.k||r.extrait){
          const s=document.createElement('small');
          s.textContent=[r.k,r.extrait].filter(Boolean).join(' — ');
          a.appendChild(s);
        }
        liste.appendChild(a);
      });
    }
    input.addEventListener('input',afficher);
    input.addEventListener('focus',afficher);
    input.form.addEventListener('submit',async function(e){
      e.preventDefault();
      const q=input.value;
      await chargement;
      if(q!==input.value||boite.hidden)return;
      const premier=liste.querySelector('a');
      if(premier)premier.click();
    });
    boite.addEventListener('keydown',function(e){
      const liens=Array.from(liste.querySelectorAll('a')), i=liens.indexOf(e.target);
      if(e.key==='ArrowDown'&&liens.length){e.preventDefault();liens[Math.min(liens.length-1,i+1)].focus();}
      else if(e.key==='ArrowUp'){e.preventDefault();(i<=0?input:liens[i-1]).focus();}
      else if(e.key==='Escape'){
        vider();input.value='';
        if(boite===panneau){fermer();bouton.focus();}else input.focus();
      }
    });
    liste.addEventListener('click',function(e){
      if(!e.target.closest('a'))return;
      input.value='';
      vider();
      if(boite===panneau)fermer();else input.blur();
    });
    document.addEventListener('click',function(e){
      if(boite.contains(e.target)||bouton.contains(e.target))return;
      if(boite===panneau)fermer();else vider();
    });
  }
  if(accueil)brancher(accueil);
  brancher(champ);
  bouton.addEventListener('click',function(){
    if(!panneau.hidden)return fermer();
    panneau.hidden=false;
    bouton.setAttribute('aria-expanded','true');
    champ.focus();
  });
  mobile.addEventListener('change',function(){
    fermer();
    chargement=null;
  });
})();
