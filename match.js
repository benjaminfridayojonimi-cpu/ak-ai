function nice(q){
  var w=q.filter(function(x){return !/^\d+$/.test(x)});
  var n=q.filter(function(x){return /^\d+$/.test(x)});
  if(w.indexOf('verse')>-1){
    w=w.filter(function(x){return x!=='verse'});
    if(n.length) return w.join(' ')+' '+n[0]+' verse '+(n[1]||n[0]);
  }
  return w.concat(n).join(' ');
}
window.find=function(msg){
  var k=[...key(msg)];
  if(!k.length) return null;
  var nums=k.filter(function(w){return /\d/.test(w)});
  var sure=null,sureS=0,maybe=[];
  M.book.forEach(function(b){
    var q=b[0],hit=k.filter(function(w){return q.indexOf(w)>-1}).length;
    var bad=nums.some(function(n){return q.indexOf(n)<0});
    if(bad) return;
    var s=hit/(k.length+q.length-hit);
    if(s>=.75&&s>sureS){sure=b[1];sureS=s}
    if(hit>=2&&hit/k.length>=.6) maybe.push([s,nice(q)]);
  });
  if(sure) return sure;
  if(!maybe.length) return null;
  maybe.sort(function(a,b){return b[0]-a[0]});
  return ['Did you mean:\n'+maybe.slice(0,3).map(function(m){return '- '+m[1]}).join('\n')+'\nPlease type one of them.'];
};
var LIB=null;
fetch('library-index.json').then(function(r){return r.json()}).then(function(j){LIB=j.p}).catch(function(){});
function libSearch(msg){
  if(!LIB) return [];
  var k=[...key(msg)].filter(function(w){return w.length>2});
  if(!k.length) return [];
  var sc=[];
  LIB.forEach(function(p){
    var t=p.t.toLowerCase();
    var hit=k.filter(function(w){return t.indexOf(w)>-1}).length;
    if(hit>0) sc.push([hit/k.length,p]);
  });
  sc.sort(function(a,b){return b[0]-a[0]});
  return sc.slice(0,3).map(function(x){return '📖 '+x[1].s+':\n'+x[1].t});
}
var oldFind=window.find;
window.find=function(msg){
  var r=oldFind(msg);
  if(r&&!(r.length===1&&/^Did you mean/.test(r[0]))) return r;
  var h=libSearch(msg);
  return h.length?h:r;
};
