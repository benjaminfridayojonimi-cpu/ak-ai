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
    if(hit>=2&&hit/k.length>=.6) maybe.push([s,q.join(' ')]);
  });
  if(sure) return sure;
  if(!maybe.length) return null;
  maybe.sort(function(a,b){return b[0]-a[0]});
  return ['Did you mean:\n'+maybe.slice(0,3).map(function(m){return '- '+m[1]}).join('\n')+'\nPlease type one of them.'];
};
