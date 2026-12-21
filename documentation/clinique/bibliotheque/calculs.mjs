// Prototype documentaire, non connecté à KinéKlic. Pas d'évaluation clinique automatique.
const valid=(x)=>typeof x==="number" && Number.isFinite(x);
const range=(x,a,b)=>valid(x)&&(a==null||x>=a)&&(b==null||x<=b);
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const extract=(v,p,n,min,max)=>{const a=[];for(let i=1;i<=n;i++){const x=v[p+i];if(x===undefined||x===null||x==="")continue;if(!range(x,min,max))return null;a.push(x);}return a;};
export function calculer(regle,v,etat){
 if(etat!=="realise"||!regle||!v)return null;
 const r=regle;
 switch(r.op){
 case "identite":return valid(v[r.champ])?v[r.champ]:null;
 case "difference":case "difference_max":{const a=r.champs.map(k=>v[k]);if(!a.every(valid))return null;return a[0]-(r.op==="difference"?a[1]:Math.max(...a.slice(1)));}
 case "normalisation":{const d=v[r.denominateur];if(!valid(d)||d<=0)return null;return Object.fromEntries(r.numerateurs.map(k=>[k,valid(v[k])&&v[k]>=0?v[k]/d*r.facteur:null]));}
 case "moyenne":case "moyenne_transformee":{const a=extract(v,r.prefixe,r.n,r.min_item??0,r.max_item??100);return !a||a.length<r.min_reponses?null:mean(a)*(r.facteur??1);}
 case "sous_scores":return Object.fromEntries(r.groupes.map(g=>{const a=extract(v,g.prefixe,g.n,0,g.max_item);if(!a||a.length<g.min_reponses)return [g.id,null];const n=mean(a)/g.max_item*100;return [g.id,g.inverse?100-n:n];}));
 case "ottawa_adulte":{if(v.applicable!=="oui")return null;const yes=x=>x==="oui",no=x=>x==="non";const or=(a)=>a.some(yes)?"oui":a.every(no)?"non":"indetermine";const and=(a)=>a.some(no)?"non":a.every(yes)?"oui":"indetermine";const appui=and([v.incapacite_initiale,v.incapacite_examen]);return {cheville:and([v.douleur_malleolaire,or([v.malleole_lat,v.malleole_med,appui])]),pied:and([v.douleur_mediopied,or([v.m5,v.naviculaire,appui])])};}
 default:return null;
 }
}
