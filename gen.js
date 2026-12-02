/* Question generators for the math subtests. Each call returns a fresh question
   with new numbers: {l: lesson number, q, o: [4 choices], a: index of the answer, e: explanation}. */
(function(){
"use strict";
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function num(n){
  var s=String(Math.round(n*100)/100),p=s.split(".");
  p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,",");
  return p.join(".").replace("-","−");
}
function money(n){return "$"+(n%1===0?num(n):n.toFixed(2));}
function unit(one,many){return function(n){return num(n)+" "+(n===1?one:many);};}
function pct(n){return num(n)+"%";}
function deg(n){return num(n)+"°";}
function pi(n){return num(n)+"π";}
function sup(n){return String(n).split("").map(function(d){return "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(+d);}).join("");}
function key(v){return Math.round(v*100);}
/* numeric question: builds four distinct choices in ascending order */
function N(l,q,val,wrong,e,fmt,neg){
  fmt=fmt||num;
  var seen={},list=[];seen[key(val)]=1;
  function add(w){if(typeof w!=="number"||!isFinite(w))return;if(!neg&&w<=0)return;var k=key(w);if(seen[k])return;seen[k]=1;list.push(w);}
  wrong.forEach(function(w){if(list.length<3)add(w);});
  var av=Math.abs(val),step=(val%1!==0)?0.5:(av>=1000?100:(av>=100?10:(av>=20?2:1)));
  for(var i=1;list.length<3&&i<40;i++){add(val+i*step);if(list.length<3)add(val-i*step);}
  var all=[val].concat(list).sort(function(x,y){return x-y;});
  return {l:l,q:q,o:all.map(fmt),a:all.indexOf(val),e:e};
}
/* text question: correct answer placed at a random position */
function T(l,q,correct,wrong,e){
  var o=wrong.slice(0,3),a=ri(0,3);o.splice(a,0,correct);
  return {l:l,q:q,o:o,a:a,e:e};
}
function an(n){return (n===8||n===11||n===18||(n>=80&&n<90))?"an":"a";}
function An(n){return an(n)==="an"?"An":"A";}
function int(x){return Math.abs(x-Math.round(x))<1e-9?Math.round(x):NaN;}
function gcd(a,b){return b?gcd(b,a%b):a;}
function sgn(n){return num(n);}
function cx(c){return c===1?"x":c+"x";}

var AR=[
function(){var s=ri(20,40)*10,a=ri(5,15)*5,b=ri(4,12)*5;if(b===a)b+=5;var v=s-a+b;
  return N(1,"A warehouse has "+s+" crates. "+a+" crates are shipped out, and then "+b+" more arrive. How many crates are in the warehouse now?",v,[s-a-b,s+a-b,s-a,s+a+b],s+" - "+a+" = "+(s-a)+". "+(s-a)+" + "+b+" = "+v+".");},
function(){var p1=ri(9,15),p2=ri(4,8),na=ri(2,4),nc=ri(2,5),v=na*p1+nc*p2;
  return N(1,"Tickets cost $"+p1+" for adults and $"+p2+" for children. What is the total cost for "+na+" adults and "+nc+" children?",v,[p1+p2,(na+nc)*p1,(na+nc)*p2,na*p2+nc*p1],"Adults: "+na+" x "+p1+" = "+(na*p1)+". Children: "+nc+" x "+p2+" = "+(nc*p2)+". "+(na*p1)+" + "+(nc*p2)+" = "+v+".",money);},
function(){var c=pick([28,36,44,52]),k=ri(3,7),n=c*k+ri(5,c-5);
  return N(1,"A bus holds "+c+" passengers. What is the smallest number of buses needed to carry "+n+" people?",k+1,[k,k+2,k-1],k+" buses carry "+(c*k)+", which leaves "+(n-c*k)+" people without a seat. Round up to "+(k+1)+".");},
function(){var f=pick([[3,4],[2,3],[3,5],[5,8],[2,5],[3,8]]),n=f[0],d=f[1],cap=d*ri(3,9),v=cap/d*n;
  return N(2,An(cap)+" "+cap+"-gallon tank is "+n+"/"+d+" full. How many gallons are in the tank?",v,[cap/d,cap-v,cap-cap/d,v+cap/d],cap+" / "+d+" = "+(cap/d)+". "+(cap/d)+" x "+n+" = "+v+".");},
function(){var u=ri(2,9),cnt=pick([15,20,25,30,40,50]),v=u*cnt/10;
  return N(2,"One washer weighs 0."+u+" ounces. How much do "+cnt+" washers weigh?",v,[u*cnt,u*cnt/100,cnt+u/10,v*2],"0."+u+" x "+cnt+" = "+num(v)+". Check: "+u+" x "+cnt+" = "+(u*cnt)+", with one decimal place.",unit("ounce","ounces"));},
function(){var price=ri(2,10)*20,p=pick([10,20,25,30,40]),off=price*p/100,v=price-off;
  return N(3,"An item that normally costs $"+price+" is on sale for "+p+"% off. What is the sale price?",v,[off,price-p,price+off],p+"% of "+price+" is "+off+". "+price+" - "+off+" = "+v+". The $"+off+" is the amount saved, not the price.",money);},
function(){var total,p,a;do{total=pick([20,25,40,50,60,80]);p=pick([60,65,70,75,80,85,90]);a=total*p/100;}while(a%1!==0);
  return N(3,"A trainee answers "+a+" of "+total+" questions correctly. What percent is that?",p,[a,100-p,p+5,p-5,p+10],a+" / "+total+" = "+(p/100)+" = "+p+"%.",pct);},
function(){var p=pick([10,15,20,25,30,40,50]),orig=pick([40,60,80,120,200,400,800]),nw=orig*(100+p)/100,ch=nw-orig;
  return N(3,"A monthly bill rises from $"+num(orig)+" to $"+num(nw)+". What is the percent increase?",p,[ch<=100?ch:NaN,Math.round(ch/nw*100),p+5,p*2],"The change is "+ch+". Divide by the original amount: "+ch+" / "+orig+" = "+(p/100)+" = "+p+"%.",pct);},
function(){var P=ri(5,20)*100,r=ri(3,8),t=ri(2,5),one=P*r/100,v=one*t;
  return N(3,"How much simple interest does $"+num(P)+" earn in "+t+" years at "+r+"% per year?",v,[one,P+v,v+one],"One year: "+num(P)+" x 0.0"+r+" = "+one+". "+t+" years: "+one+" x "+t+" = "+v+".",money);},
function(){var a=ri(1,4),b=ri(2,5);if(a===b)b++;var k=ri(2,8),total=(a+b)*k,v=a*k;
  return N(4,"Two liquids are mixed in a "+a+":"+b+" ratio. How many gallons of the first liquid are in "+total+" gallons of the mix?",v,[b*k,k,int(total/2),Math.round(total*a/b)],"There are "+a+" + "+b+" = "+(a+b)+" shares. One share is "+total+" / "+(a+b)+" = "+k+" gallons. The first liquid is "+a+" share"+(a===1?"":"s")+": "+v+" gallons.",unit("gallon","gallons"));},
function(){var u=ri(2,9),n1=ri(3,6),n2=n1+ri(2,6),v=n2*u;
  return N(4,"If "+n1+" filters cost $"+(n1*u)+", how much do "+n2+" filters cost?",v,[n1*u+(n2-n1),v+u,v-u,n1*u*2],"One filter costs "+(n1*u)+" / "+n1+" = $"+u+". "+n2+" x "+u+" = "+v+".",money);},
function(){var m=pick([10,15,20,25,40]),x=ri(2,7)+0.5,v=m*x;
  return N(4,"On a map, 1 inch represents "+m+" miles. How many miles do "+x+" inches represent?",v,[m+x,m*Math.floor(x),m*Math.ceil(x),v*10],x+" x "+m+" = "+num(v)+".",unit("mile","miles"));},
function(){var r=pick([40,45,50,55,60,65]),t=ri(2,5)+pick([0,0.5]),v=r*t;
  return N(5,"A truck travels at "+r+" mph for "+t+" hours. How far does it go?",v,[t%1?r*Math.floor(t):NaN,r*(t+1),r*(t-1),r+t],"Distance = rate x time = "+r+" x "+t+" = "+num(v)+".",unit("mile","miles"));},
function(){var r=pick([12,15,20,24,30]),t=ri(3,8),k=ri(2,3),d=r*t;
  return N(5,"A cyclist rides "+(r*k)+" miles in "+k+" hours. At the same speed, how long does it take to ride "+d+" miles?",t,[t+1,t-1,t*2,int(d/(r*k))],"Speed: "+(r*k)+" / "+k+" = "+r+" mph. Time: "+d+" / "+r+" = "+t+" hours.",unit("hour","hours"));},
function(){var s1=pick([30,40,45,50]),s2=pick([55,60,65,70]),t=ri(2,4)+pick([0,0.5]),v=(s1+s2)*t;
  return N(5,"Two trains leave the same station at the same time, traveling in opposite directions at "+s1+" mph and "+s2+" mph. How far apart are they after "+t+" hours?",v,[(s2-s1)*t,s1*t,s2*t,s1+s2],"Moving apart, the speeds add: "+(s1+s2)+" miles each hour. "+(s1+s2)+" x "+t+" = "+num(v)+".",unit("mile","miles"));},
function(){var c=pick([[120,60,40],[60,30,60],[60,20,30],[90,30,45],[180,60,90],[150,50,75],[240,40,60],[120,24,40]]),d=c[0],s1=c[1],s2=c[2],t1=d/s1,t2=d/s2,v=2*d/(t1+t2);
  return N(5,"A driver travels "+d+" miles at "+s1+" mph and returns the same "+d+" miles at "+s2+" mph. What is the average speed for the whole trip?",v,[(s1+s2)/2,s1,s2],"Time out: "+t1+(t1===1?" hour":" hours")+". Time back: "+t2+(t2===1?" hour":" hours")+". Total: "+(2*d)+" miles in "+(t1+t2)+" hours = "+v+" mph. It is not the average of the two speeds, because more time was spent at the slower one.",unit("mph","mph"));},
function(){var c=pick([[3,6],[4,12],[6,12],[10,15],[12,24],[20,30],[10,40],[15,30],[6,30],[12,36]]),a=c[0],b=c[1],v=a*b/(a+b);
  return N(6,"One pump can fill a tank in "+a+" hours. A second pump can fill it in "+b+" hours. How long does it take to fill the tank with both pumps running?",v,[(a+b)/2,a+b,b-a,a],"Each hour the pumps fill 1/"+a+" + 1/"+b+" = "+((a+b)/gcd(a+b,a*b))+"/"+(a*b/gcd(a+b,a*b))+" of the tank. Flip it: "+v+" hours. The answer must be less than "+a+", the time for the faster pump alone.",unit("hour","hours"));},
function(){var w1,d1,w2,tries=0;do{w1=ri(2,6);d1=ri(4,12);w2=ri(2,12);tries++;}while((w2===w1||(w1*d1)%w2!==0||w1*d1/w2<2)&&tries<500);var v=w1*d1/w2;
  return N(6,w1+" workers can finish a job in "+d1+" days. Working at the same pace, how long would "+w2+" workers take?",v,[int(d1*w2/w1),w1*d1,d1+Math.abs(w2-w1),d1-Math.abs(w2-w1)],"Total work: "+w1+" x "+d1+" = "+(w1*d1)+" worker-days. "+(w1*d1)+" / "+w2+" = "+v+" days.",unit("day","days"));},
function(){var r=ri(3,8)*10,t1=pick([2,2.5,3,4]),t2=pick([6,8,10]),v=r*t2;
  return N(6,"A machine makes "+(r*t1)+" parts in "+t1+" hours. At that rate, how many parts does it make in "+t2+" hours?",v,[r*(t2-t1),r*t1*2,v+r,v-r],(r*t1)+" / "+t1+" = "+r+" parts per hour. "+r+" x "+t2+" = "+v+".");},
function(){var a=ri(70,98),b=ri(70,98),c=ri(70,98),d;do{d=ri(70,98);}while((a+b+c+d)%4!==0);var sum=a+b+c+d,v=sum/4;
  return N(7,"What is the average of the scores "+a+", "+b+", "+c+", and "+d+"?",v,[v+1,v-1,v+2,v-2],"The sum is "+sum+". "+sum+" / 4 = "+v+".");},
function(){var n,avg,known,miss,sum,tries=0;do{n=pick([3,4]);avg=ri(78,90);known=[];sum=0;for(var i=0;i<n-1;i++){var x=ri(avg-8,avg+8);known.push(x);sum+=x;}miss=avg*n-sum;tries++;}while((miss<60||miss>100||miss===avg)&&tries<500);
  var words={3:"three",4:"four"},kw={2:"Two",3:"Three"};
  return N(7,"The average of "+words[n]+" test scores is "+avg+". "+kw[n-1]+" of the scores are "+(n===3?known[0]+" and "+known[1]:known[0]+", "+known[1]+", and "+known[2])+". What is the remaining score?",miss,[avg,Math.round(sum/(n-1)),miss+n,miss-n],"The "+words[n]+" scores must add to "+avg+" x "+n+" = "+(avg*n)+". The known scores add to "+sum+". "+(avg*n)+" - "+sum+" = "+miss+".");},
function(){
  if(Math.random()<0.5){var s=ri(2,12),d=ri(3,9),t=[s,s+d,s+2*d,s+3*d],v=s+4*d;
    return N(7,"What is the next number in the sequence "+t.join(", ")+", ...?",v,[v+1,v-1,v+d,v-2],"Each number is "+d+" more than the one before. "+t[3]+" + "+d+" = "+v+".");}
  var s2=pick([1,2,3,5]),r=pick([2,3]),g=[s2,s2*r,s2*r*r,s2*r*r*r],v2=g[3]*r;
  return N(7,"What is the next number in the sequence "+g.join(", ")+", ...?",v2,[g[3]+(g[3]-g[2]),v2-r,g[3]*(r+1),g[3]+r],"Each number is "+r+" times the one before. "+g[3]+" x "+r+" = "+v2+".");},
function(){var L=ri(20,60),W=ri(10,L-5),v=2*(L+W);
  return N(8,"A rectangular yard is "+L+" feet long and "+W+" feet wide. How many feet of fence are needed to go all the way around it?",v,[L+W,L*W,2*L+W],"Perimeter: 2 x ("+L+" + "+W+") = "+v+". Multiplying "+L+" x "+W+" gives the area, not the distance around.",unit("foot","feet"));},
function(){var L=ri(8,15),W=ri(8,15),c=ri(2,5),v=L*W*c;
  return N(8,"Flooring costs $"+c+" per square foot. How much does it cost to cover a room that is "+L+" feet by "+W+" feet?",v,[L*W,2*(L+W)*c,(L+W)*c],"Area: "+L+" x "+W+" = "+(L*W)+" square feet. "+(L*W)+" x "+c+" = "+v+".",money);},
function(){var p,ft;do{p=pick([6,8,9,16,18]);ft=ri(4,15);}while((ft*12)%p!==0);var v=ft*12/p;
  return N(8,"A cable "+ft+" feet long is cut into pieces that are each "+p+" inches long. How many pieces are there?",v,[v+2,v-2,ft*p,ft+p],ft+" feet = "+(ft*12)+" inches. "+(ft*12)+" / "+p+" = "+v+".");},
function(){var a=ri(2,8),b=ri(2,8),c=ri(2,6),v=a*b*c;
  return N(8,"A storage box is "+a+" feet long, "+b+" feet wide, and "+c+" feet high. What is its volume?",v,[a+b+c,2*(a*b+b*c+a*c),a*b],"Volume: "+a+" x "+b+" x "+c+" = "+v+" cubic feet.",unit("cubic foot","cubic feet"));}
];

var MK=[
function(){var a=ri(2,12),c=ri(2,6),b=c*ri(2,6),d=ri(2,5),v=a+b/c*d;
  return N(1,"What is the value of "+a+" + "+b+" ÷ "+c+" × "+d+"?",v,[int((a+b)/c*d),int(a+b/(c*d)),(a+b/c)*d],"Divide and multiply first, left to right: "+b+" ÷ "+c+" = "+(b/c)+", then "+(b/c)+" × "+d+" = "+(b/c*d)+". Then add: "+a+" + "+(b/c*d)+" = "+v+".");},
function(){var a=ri(3,12),b=ri(2,12);if(a===b)b++;var v=-a+b;
  return N(1,"What is −"+a+" − (−"+b+")?",v,[-a-b,a-b,a+b],"Subtracting a negative is the same as adding: −"+a+" + "+b+" = "+num(v)+".",num,true);},
function(){var p=pick([[12,18],[24,36],[18,24],[20,30],[16,24],[15,25],[28,42],[36,48],[9,12],[8,12],[6,10],[10,15],[6,9],[4,10]]),a=p[0],b=p[1],g=gcd(a,b),l=a*b/g;
  if(Math.random()<0.5)return N(1,"What is the greatest common factor of "+a+" and "+b+"?",g,[l,int(g/2)>1?g/2:NaN,g*2],g+" divides both "+a+" and "+b+", and no larger number does. "+l+" is their least common multiple, not a factor.");
  return N(1,"What is the least common multiple of "+a+" and "+b+"?",l,[g,a*b,a+b,l*2],l+" is the smallest number that both "+a+" and "+b+" divide evenly. "+g+" is their greatest common factor.");},
function(){var b=ri(2,5),e=ri(2,4),v=Math.pow(b,e);
  return N(2,"What is the value of "+b+sup(e)+"?",v,[b*e,Math.pow(b,e+1),Math.pow(e,b),Math.pow(b,e-1)],"Multiply "+b+" by itself "+e+" times: "+v+". It is not "+b+" × "+e+".");},
function(){var n=ri(4,15);
  return N(2,"What is the square root of "+(n*n)+"?",n,[n*n/2,n-1,n+1,n+2],n+" × "+n+" = "+(n*n)+". Dividing by 2 is the trap.");},
function(){var d1=ri(1,9),d2=ri(1,9),ex=ri(2,5),v=(d1*10+d2)*Math.pow(10,ex-1);
  return N(2,"Which number is equal to "+d1+"."+d2+" × 10"+sup(ex)+"?",v,[v/10,v*10,v/100],"Move the decimal point "+ex+" places to the right: "+num(v)+".");},
function(){var a=ri(2,4),b=ri(2,6),x=ri(2,5),v=a*x*x-b*x;
  return N(3,"What is the value of "+a+"x² − "+b+"x when x = "+x+"?",v,[a*x*a*x-b*x,a*x*2-b*x,a*x*x+b*x],a+"("+x+")² − "+b+"("+x+") = "+a+"("+(x*x)+") − "+(b*x)+" = "+(a*x*x)+" − "+(b*x)+" = "+num(v)+".",num,true);},
function(){var m=ri(2,5),b=ri(1,9),x=-ri(2,6),v=m*x+b;
  return N(3,"If y = "+m+"x + "+b+", what is y when x = "+num(x)+"?",v,[-m*x+b,m*x-b,m+x+b],m+"("+num(x)+") + "+b+" = "+num(m*x)+" + "+b+" = "+num(v)+".",num,true);},
function(){var x=ri(2,12),a=ri(2,9),b=ri(1,15),c=a*x-b;
  return N(4,"Solve for x: "+a+"x − "+b+" = "+num(c),x,[c+b,int((c-b)/a),x+1,x-1],"Add "+b+" to both sides: "+a+"x = "+(c+b)+". Divide by "+a+": x = "+x+".",num,true);},
function(){var x=ri(2,9),a=ri(4,9),c=ri(1,a-1),b=ri(1,9),d=(a-c)*x+b;
  return N(4,"Solve for x: "+a+"x + "+b+" = "+cx(c)+" + "+d,x,[x+1,x-1,d-b,x*2],"Subtract "+cx(c)+" from both sides: "+cx(a-c)+" + "+b+" = "+d+". Subtract "+b+": "+cx(a-c)+" = "+(d-b)+"."+(a-c===1?"":" Divide by "+(a-c)+": x = "+x+"."));},
function(){var x=ri(2,9),k=ri(2,5),a=ri(2,9);if(a===x)a++;
  return N(4,"If "+a+"/x = "+(a*k)+"/"+(x*k)+", what is x?",x,[x*k,x+k,k,a],"Cross-multiply: "+(a*k)+"x = "+(a*x*k)+". Divide by "+(a*k)+": x = "+x+".");},
function(){var a=ri(2,6),b=ri(a+1,9);
  return T(5,"Multiply (x + "+a+")(x + "+b+").","x² + "+(a+b)+"x + "+(a*b),["x² + "+(a*b),"x² + "+(a*b)+"x + "+(a+b),"x² + "+(a+b)+"x + "+(a+b)],"First x², outer "+b+"x, inner "+a+"x, last "+(a*b)+". Combine the middle terms: x² + "+(a+b)+"x + "+(a*b)+".");},
function(){var a=ri(2,6),b=ri(a+1,9);
  return T(5,"Factor x² + "+(a+b)+"x + "+(a*b)+".","(x + "+a+")(x + "+b+")",["(x − "+a+")(x − "+b+")","(x + 1)(x + "+(a*b)+")","(x + "+a+")(x − "+b+")"],"Two numbers that multiply to "+(a*b)+" and add to "+(a+b)+" are "+a+" and "+b+".");},
function(){var a=ri(1,6),b=ri(a+1,9);
  return T(5,"What are the solutions of x² − "+(a+b)+"x + "+(a*b)+" = 0?",a+" and "+b,["−"+a+" and −"+b,(a+b)+" and "+(a*b),"−"+a+" and "+b],"It factors to (x − "+a+")(x − "+b+") = 0, so x = "+a+" or x = "+b+".");},
function(){var A,B;do{A=ri(30,80);B=ri(30,80);}while(A+B>=150||180-A-B===A||180-A-B===B);var v=180-A-B;
  return N(6,"Two angles of a triangle measure "+A+"° and "+B+"°. What is the third angle?",v,[A+B,180-A,180-B,90-(A+B-90)],"The angles of a triangle add to 180°. 180 − "+A+" − "+B+" = "+v+".",deg);},
function(){
  if(Math.random()<0.5){var x;do{x=ri(15,75);}while(x===45);return N(6,"What is the complement of a "+x+"° angle?",90-x,[180-x,x,360-x],"Complementary angles add to 90°. 90 − "+x+" = "+(90-x)+". "+(180-x)+"° is the supplement.",deg);}
  var y;do{y=ri(25,155);}while(y===90);return N(6,"What is the supplement of a "+y+"° angle?",180-y,[y<90?90-y:NaN,y,360-y],"Supplementary angles add to 180°. 180 − "+y+" = "+(180-y)+".",deg);},
function(){var t=pick([[3,4,5,1],[3,4,5,2],[3,4,5,3],[3,4,5,4],[5,12,13,1],[5,12,13,2],[8,15,17,1],[7,24,25,1]]),a=t[0]*t[3],b=t[1]*t[3],c=t[2]*t[3];
  if(Math.random()<0.5)return N(6,"A right triangle has legs of "+a+" and "+b+". How long is the hypotenuse?",c,[a+b,b+1,c*c,c+2],a+"² + "+b+"² = "+(a*a)+" + "+(b*b)+" = "+(c*c)+". The square root of "+(c*c)+" is "+c+".");
  return N(6,"A right triangle has a hypotenuse of "+c+" and one leg of "+a+". How long is the other leg?",b,[c-a,c+a,Math.round(Math.sqrt(a*a+c*c))],c+"² − "+a+"² = "+(c*c)+" − "+(a*a)+" = "+(b*b)+". The square root of "+(b*b)+" is "+b+". To find a leg, subtract the squares.");},
function(){var L=ri(5,15),W=ri(3,L-1);
  if(Math.random()<0.5)return N(7,"What is the area of a rectangle that is "+L+" long and "+W+" wide?",L*W,[2*(L+W),L+W,L*W*2],"Area = length × width = "+(L*W)+". "+(2*(L+W))+" is the perimeter.");
  return N(7,"What is the perimeter of a rectangle that is "+L+" long and "+W+" wide?",2*(L+W),[L*W,L+W,2*L+W],"Perimeter = 2 × ("+L+" + "+W+") = "+(2*(L+W))+". "+(L*W)+" is the area.");},
function(){var r=ri(3,12);
  if(Math.random()<0.5)return N(7,"What is the area of a circle with a radius of "+r+"?",r*r,[2*r,r,4*r*r,2*r*r],"Area = πr² = π × "+(r*r)+". "+(2*r)+"π is the circumference.",pi);
  return N(7,"What is the circumference of a circle with a radius of "+r+"?",2*r,[r,r*r,4*r],"Circumference = 2πr = 2 × π × "+r+" = "+(2*r)+"π. "+(r*r)+"π is the area.",pi);},
function(){var s=ri(3,12);
  return N(7,"A square has a perimeter of "+(4*s)+". What is its area?",s*s,[2*s,8*s,4*s*s,s],"Each side is "+(4*s)+" ÷ 4 = "+s+". Area = "+s+"² = "+(s*s)+".");},
function(){var s=ri(2,9);
  if(Math.random()<0.5)return N(8,"What is the volume of a cube with sides of "+s+"?",s*s*s,[3*s,s*s,6*s*s],"Volume = "+s+" × "+s+" × "+s+" = "+(s*s*s)+".");
  return N(8,"What is the surface area of a cube with sides of "+s+"?",6*s*s,[s*s*s,s*s,4*s*s],"Each face is "+s+" × "+s+" = "+(s*s)+", and a cube has 6 faces. 6 × "+(s*s)+" = "+(6*s*s)+".");},
function(){var r=ri(2,6),h=ri(2,10);
  return N(8,"What is the volume of a cylinder with a radius of "+r+" and a height of "+h+"?",r*r*h,[r*h,2*r*h,2*r*r*h,r*h*h],"Base area: π × "+r+"² = "+(r*r)+"π. Times the height: "+(r*r)+"π × "+h+" = "+(r*r*h)+"π.",pi);},
function(){var m=ri(1,5)*pick([1,1,-1]),x1=ri(0,4),y1=ri(0,6),dx=ri(2,4),x2=x1+dx,y2=y1+m*dx;
  return N(8,"What is the slope of the line through the points ("+x1+", "+num(y1)+") and ("+x2+", "+num(y2)+")?",m,[-m,m*dx,dx,-m*dx],"Change in y: "+num(y2)+" − "+num(y1)+" = "+num(y2-y1)+". Change in x: "+x2+" − "+x1+" = "+dx+". "+num(y2-y1)+" ÷ "+dx+" = "+num(m)+".",num,true);},
function(){var m,b;do{m=ri(2,9)*pick([1,-1]);b=ri(1,9)*pick([1,-1]);}while(Math.abs(m)===Math.abs(b));
  var eq="y = "+num(m)+"x "+(b<0?"− ":"+ ")+Math.abs(b);
  if(Math.random()<0.5)return N(8,"Where does the line "+eq+" cross the y-axis?",b,[m,-b,-m],"In y = mx + b, the y-intercept is b. Here b = "+num(b)+". The "+num(m)+" is the slope.",num,true);
  return N(8,"What is the slope of the line "+eq+"?",m,[b,-m,-b],"In y = mx + b, the slope is m. Here m = "+num(m)+". The "+num(b)+" is the y-intercept.",num,true);}
];

/* ---------- added math generators: algebra word problems, probability, statistics ---------- */
function frac(n,d){var g=gcd(n,d);return (n/g)+"/"+(d/g);}
function fracQ(l,q,n,d,wrongPairs,e){ /* answer n/d with fraction choices, sorted by value */
  var seen={},all=[[n,d]];seen[frac(n,d)]=1;
  wrongPairs.forEach(function(w){if(all.length<4&&w[0]>0&&w[1]>0&&w[0]<w[1]){var k=frac(w[0],w[1]);if(!seen[k]){seen[k]=1;all.push(w);}}});
  for(var i=1;all.length<4&&i<30;i++){var c=[[1,d+i],[d-1,d],[1,i+1],[i,i+2]];for(var j=0;j<c.length&&all.length<4;j++){var w2=c[j];if(w2[0]>0&&w2[0]<w2[1]){var k2=frac(w2[0],w2[1]);if(!seen[k2]){seen[k2]=1;all.push(w2);}}}}
  all.sort(function(x,y){return x[0]/x[1]-y[0]/y[1];});
  var o=all.map(function(w){return frac(w[0],w[1]);});
  return {l:l,q:q,o:o,a:o.indexOf(frac(n,d)),e:e};
}
AR.push(
function(){var m=ri(2,5),k=ri(1,9),n=ri(2,12),t=m*n+k,w=["","","twice","three times","four times","five times"][m];
  return N(9,k+" more than "+w+" a number is "+t+". What is the number?",n,[t-k,int((t+k)/m),n+k,n*m],"Call the number n. "+m+"n + "+k+" = "+t+", so "+m+"n = "+(t-k)+" and n = "+n+".");},
function(){var c=pick([2,3]),n=ri(5,40);
  if(c===2)return N(9,"The sum of two consecutive integers is "+(2*n+1)+". What is the smaller integer?",n,[n+1,n-1,2*n,n+2],"n + (n + 1) = "+(2*n+1)+", so 2n = "+(2*n)+" and n = "+n+". The numbers are "+n+" and "+(n+1)+".");
  return N(9,"The sum of three consecutive integers is "+(3*n+3)+". What is the smallest of the three?",n,[n+1,n+2,3*n,n-1],"n + (n + 1) + (n + 2) = "+(3*n+3)+", so 3n = "+(3*n)+" and n = "+n+". The numbers are "+n+", "+(n+1)+", and "+(n+2)+".");},
function(){var y=ri(8,30),d=ri(2,9),names=pick([["Ana","Ben"],["Maria","Luis"],["Dee","Sam"],["Rosa","Tom"]]);
  return N(9,names[0]+" is "+d+" years older than "+names[1]+". Their ages add up to "+(2*y+d)+". How old is "+names[1]+"?",y,[y+d,y-d,2*y,y+1],"Call "+names[1]+"’s age x. Then x + (x + "+d+") = "+(2*y+d)+", so 2x = "+(2*y)+" and x = "+y+". "+names[0]+" is "+(y+d)+".");},
function(){var d=ri(3,12),n=ri(3,12),tot=d+n,cents=10*d+5*n;
  return N(9,"A jar holds "+tot+" coins, all nickels and dimes, worth $"+(cents/100).toFixed(2)+" in all. How many of the coins are dimes?",d,[n,tot,d+1,d-1],"Dimes d, nickels "+tot+" - d. Value in cents: 10d + 5("+tot+" - d) = "+cents+", so 5d = "+(cents-5*tot)+" and d = "+d+".");},
function(){var r=ri(2,8),b=ri(2,8);if(r===b)b++;var t=r+b,c=pick(["red","blue"]),n=c==="red"?r:b;
  return fracQ(10,"A bag holds "+r+" red marbles and "+b+" blue marbles. One marble is drawn at random. What is the probability that it is "+c+"?",n,t,[[t-n,t],[Math.min(r,b),Math.max(r,b)],[1,t],[n,t+n]],n+" "+c+" out of "+t+" marbles: "+n+"/"+t+(frac(n,t)!==n+"/"+t?" = "+frac(n,t):"")+". The total is all the marbles, not just the other color.");},
function(){var a=ri(2,5),b=ri(2,4),c=ri(2,5),v=a*b*c;
  return N(10,"A lunch special lets you pick one of "+a+" sandwiches, one of "+b+" sides, and one of "+c+" drinks. How many different lunches are possible?",v,[a+b+c,a*b,a*b+c,v*2],"Multiply the choices: "+a+" x "+b+" x "+c+" = "+v+". Adding them is the trap.");},
function(){var tot=pick([20,25,40,50,80,200]),p=pick([4,5,10,20,25]),bad=tot*p/100;if(bad%1!==0||bad<1){tot=40;p=5;bad=2;}
  return N(10,"In a batch of "+tot+" parts, "+bad+" "+(bad===1?"is":"are")+" defective. If one part is picked at random, what is the chance that it is defective?",p,[bad,100-p,p*2,int(p/2)],bad+"/"+tot+" = "+(p/100)+" = "+p+"%.",pct);}
);
MK.push(
function(){var a=[],s=0;for(var i=0;i<4;i++){var x=ri(2,20);a.push(x);s+=x;}var last;do{last=ri(2,20);}while((s+last)%5!==0);a.push(last);s+=last;var v=s/5;
  return N(9,"What is the mean of "+a.slice(0,4).join(", ")+", and "+a[4]+"?",v,[v+1,v-1,a.slice().sort(function(x,y){return x-y;})[2],s],"The sum is "+s+". "+s+" / 5 = "+v+".");},
function(){var set={},a=[];while(a.length<5){var x=ri(2,30);if(!set[x]){set[x]=1;a.push(x);}}var so=a.slice().sort(function(x,y){return x-y;}),v=so[2];
  return N(9,"What is the median of "+a.slice(0,4).join(", ")+", and "+a[4]+"?",v,[a[2],so[1],so[3],Math.round((so[0]+so[4])/2)],"In order: "+so.join(", ")+". The middle value is "+v+".");},
function(){var set={},a=[];while(a.length<5){var x=ri(3,40);if(!set[x]){set[x]=1;a.push(x);}}var mx=Math.max.apply(null,a),mn=Math.min.apply(null,a),v=mx-mn;
  return N(9,"What is the range of "+a.slice(0,4).join(", ")+", and "+a[4]+"?",v,[mx,mn,mx+mn,Math.abs(a[0]-a[4])],"Largest minus smallest: "+mx+" − "+mn+" = "+v+".");},
function(){var r=ri(1,6),b=ri(1,6),g=ri(1,6),t=r+b+g,c=pick([["red",r],["blue",b],["green",g]]);
  return fracQ(9,"A bag holds "+r+" red, "+b+" blue, and "+g+" green marble"+(g===1?"":"s")+". What is the probability of drawing a "+c[0]+" marble?",c[1],t,[[t-c[1],t],[1,t],[1,3],[c[1],t+c[1]]],c[1]+" "+c[0]+" out of "+t+" marbles: "+c[1]+"/"+t+(frac(c[1],t)!==c[1]+"/"+t?" = "+frac(c[1],t):"")+".");},
function(){
  if(Math.random()<0.5){var n=ri(3,6),v=1;for(var i=2;i<=n;i++)v*=i;return N(9,"What is the value of "+n+"! ("+n+" factorial)?",v,[n*n,n*(n-1),v/n,n*3],"Multiply "+n+" by every whole number below it: "+v+".");}
  var a=ri(2,6),b=ri(2,6);return N(9,"A uniform comes in "+a+" colors and "+b+" sizes. How many different combinations of color and size are there?",a*b,[a+b,a*a,b*b,a*b*2],"Multiply the choices: "+a+" × "+b+" = "+(a*b)+".");},
function(){var a=ri(2,12),b=ri(2,12),c=ri(2,9);if(a===b)b++;var v=Math.abs(a-b)+c;
  return N(10,"What is the value of |"+a+" − "+b+"| + |−"+c+"|?",v,[a-b+c,Math.abs(a-b)-c,a-b-c,a+b+c],"|"+a+" − "+b+"| = |"+num(a-b)+"| = "+Math.abs(a-b)+", and |−"+c+"| = "+c+". "+Math.abs(a-b)+" + "+c+" = "+v+".",num,true);},
function(){var x=ri(3,12),y=ri(1,x-1),s=x+y,d=x-y,askX=Math.random()<0.5;
  return N(10,"If x + y = "+s+" and x − y = "+d+", what is "+(askX?"x":"y")+"?",askX?x:y,[askX?y:x,s-d,s+d,int(s/2)],"Add the equations: 2x = "+(s+d)+", so x = "+x+". Then y = "+s+" − "+x+" = "+y+".");},
function(){var m=ri(2,4),x=ri(2,9),s=x+m*x;
  return N(10,"If y = "+m+"x and x + y = "+s+", what is x?",x,[m*x,s-m,int(s/m),x+1],"Substitute: x + "+m+"x = "+s+", so "+(m+1)+"x = "+s+" and x = "+x+". Then y = "+(m*x)+".");},
function(){var t=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]),x1=ri(0,5),y1=ri(0,5);
  return N(10,"What is the distance between the points ("+x1+", "+y1+") and ("+(x1+t[0])+", "+(y1+t[1])+")?",t[2],[t[0]+t[1],t[1],t[2]+2,t[0]*t[1]],"Across "+t[0]+" and up "+t[1]+". "+t[0]+"² + "+t[1]+"² = "+(t[2]*t[2])+", and the square root of "+(t[2]*t[2])+" is "+t[2]+".");},
function(){var x1=ri(0,6),y1=ri(0,6),dx=ri(1,5)*2,dy=ri(1,5)*2,mx=x1+dx/2,my=y1+dy/2,x2=x1+dx,y2=y1+dy;
  var right="("+mx+", "+my+")",cand=[[dx/2,dy/2],[x1+x2,y1+y2],[mx+1,my+1],[x2,y2],[mx+2,my],[mx,my+2],[mx+3,my+1]],set={},wr=[];set[right]=1;
  cand.forEach(function(c){var s="("+c[0]+", "+c[1]+")";if(!set[s]&&wr.length<3){set[s]=1;wr.push(s);}});
  return T(10,"What is the midpoint of the points ("+x1+", "+y1+") and ("+x2+", "+y2+")?",right,wr,"Average the x values: ("+x1+" + "+x2+") / 2 = "+mx+". Average the y values: ("+y1+" + "+y2+") / 2 = "+my+".");}
);

var amps=unit("ampere","amperes"),volts=unit("volt","volts"),ohms=unit("ohm","ohms"),watts=unit("watt","watts");
var EI=[
function(){var R=ri(2,12),I=ri(2,10),V=I*R;
  return N(2,"A circuit has "+V+" volts across "+an(R)+" "+R+"-ohm resistor. How much current flows?",I,[V-R,V+R,V*R,R],"Current = voltage / resistance = "+V+" / "+R+" = "+I+".",amps);},
function(){var R=ri(2,15),I=ri(2,9),V=I*R;
  return N(2,"A current of "+I+" amperes flows through "+an(R)+" "+R+"-ohm resistor. What is the voltage across it?",V,[int(R/I),I+R,Math.abs(R-I),V*2],"Voltage = current x resistance = "+I+" x "+R+" = "+V+".",volts);},
function(){var R=ri(2,15),I=ri(2,10),V=I*R;
  return N(2,An(V)+" "+V+"-volt source drives "+I+" amperes through a circuit. What is the circuit's resistance?",R,[V-I,V+I,V*I,I],"Resistance = voltage / current = "+V+" / "+I+" = "+R+".",ohms);},
function(){var V=pick([12,24,120,240]),I=ri(2,15),P=V*I;
  return N(2,"A heater, which is a purely resistive load, draws "+I+" amperes from "+an(V)+" "+V+"-volt supply. How much power does it use?",P,[int(V/I),V+I,V-I,P*2],"Power = voltage x current = "+V+" x "+I+" = "+num(P)+".",watts);},
function(){var a=ri(1,12)*5,b=ri(1,12)*5,c=ri(1,12)*5,s=a+b+c;
  return N(3,"Resistors of "+a+", "+b+", and "+c+" ohms are connected in series. What is the total resistance?",s,[Math.max(a,b,c),s-Math.min(a,b,c),int(s/3),s+Math.min(a,b,c)],"In series, resistances add: "+a+" + "+b+" + "+c+" = "+s+".",ohms);},
function(){var p=pick([[6,12],[6,3],[10,10],[12,12],[20,5],[30,15],[12,4],[24,8],[20,20],[30,6],[40,10],[15,10]]),a=p[0],b=p[1],v=a*b/(a+b);
  return N(3,An(a)+" "+a+"-ohm resistor and "+an(b)+" "+b+"-ohm resistor are connected in parallel. What is the total resistance?",v,[a+b,(a+b)/2,Math.max(a,b),Math.abs(a-b)],"("+a+" x "+b+") / ("+a+" + "+b+") = "+(a*b)+" / "+(a+b)+" = "+v+". The total in parallel is always less than the smallest branch. "+(a+b)+" ohms is the series answer.",ohms);},
function(){var np,r,up=Math.random()<0.5;do{np=pick([50,100,200,400]);r=pick([2,4,5,10]);}while(!up&&np%r!==0);
  var ns=up?np*r:np/r,vp=up?pick([6,12,24,120]):pick([120,240,480]),vs=up?vp*r:vp/r;
  return N(5,"A transformer has "+np+" turns on the primary and "+ns+" turns on the secondary. If "+vp+" volts AC is applied to the primary, what is the secondary voltage?",vs,[up?int(vp/r):vp*r,vp,Math.abs(ns-np),vp+r],"The secondary has "+(up?r+" times as many turns, so the voltage is multiplied by "+r+": "+vp+" x "+r:"1/"+r+" as many turns, so the voltage is divided by "+r+": "+vp+" / "+r)+" = "+num(vs)+".",volts);}
];

/* ---------- drawings for mechanical questions ---------- */
function svg(w,h,label,body){return '<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" role="img" aria-label="'+label+'">'+body+'</svg>';}
function arrow(x,y1,y2){var d=y2>y1?-1:1;return '<line class="s" x1="'+x+'" y1="'+y1+'" x2="'+x+'" y2="'+(y2+d*8)+'"/><polygon class="f" points="'+x+','+y2+' '+(x-6)+','+(y2+d*11)+' '+(x+6)+','+(y2+d*11)+'"/>';}
function tx(x,y,s,anchor){return '<text x="'+x+'" y="'+y+'"'+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>';}
var DRAW={
lever:function(d1,d2,l1,l2){var x0=40,x1=320,fx=Math.round(x0+280*d1/(d1+d2)),y=78;
  return svg(360,150,"A lever. "+l1+" is "+d1+" feet left of the fulcrum. "+l2+" is "+d2+" feet right of the fulcrum.",
    '<line class="s" x1="'+x0+'" y1="'+y+'" x2="'+x1+'" y2="'+y+'" stroke-width="6"/><polygon class="a" points="'+fx+','+(y+4)+' '+(fx-15)+','+(y+34)+' '+(fx+15)+','+(y+34)+'"/>'+
    '<rect class="f" x="'+(x0-4)+'" y="'+(y-30)+'" width="34" height="26"/>'+tx(x0-6,y-38,l1)+arrow(x1-6,y-50,y-6)+tx(x1-14,y-56,l2,"end")+
    tx(Math.round((x0+fx)/2),y+58,d1+" ft","middle")+tx(Math.round((fx+x1)/2),y+58,d2+" ft","middle"));},
gears:function(list){var mx=Math.max.apply(null,list.map(function(g){return g[1];})),k=Math.min(56/mx,2.4),rs=list.map(function(g){return Math.max(12,g[1]*k);}),mr=Math.max.apply(null,rs),x=14,b="",cy=mr+12,lx=[];
  list.forEach(function(g,i){var r=rs[i];x+=r;b+='<circle class="s" cx="'+Math.round(x)+'" cy="'+cy+'" r="'+Math.round(r)+'" stroke-dasharray="5 4"/><circle class="f" cx="'+Math.round(x)+'" cy="'+cy+'" r="4"/>';lx.push(x);x+=r;});
  for(var i=1;i<lx.length;i++)if(lx[i]-lx[i-1]<46)lx[i]=lx[i-1]+46;
  list.forEach(function(g,i){b+=tx(Math.round(lx[i]),cy+mr+22,g[0]+": "+g[1],"middle");});
  var w=Math.max(x,lx[lx.length-1]+28);
  return svg(Math.round(w+14),Math.round(2*mr+46),"Meshed gears in a row, drawn to scale: "+list.map(function(g){return "gear "+g[0]+" with "+g[1]+" teeth";}).join(", ")+".",b);},
pulley:function(n,load){
  /* One continuous rope. n = rope segments holding up the load. Sheaves sit between strands k and k+1;
     the sheave is fixed to the beam when (n-k) is even and rides on the load block otherwise. */
  var R=12,sp=2*R,x0=40,beamY=14,fy=50,my=124,blockY=my+R+8,loadTop=blockY+16,b="",strand=[],k;
  for(k=1;k<=n+1;k++)strand.push(x0+(k-1)*sp);
  var right=strand[n],moving=[],fixed=[];
  for(k=1;k<=n;k++){var cx=(strand[k-1]+strand[k])/2;if((n-k)%2===0)fixed.push(cx);else moving.push(cx);}
  var odd=n%2===1,lx=strand[0]-14,rx=right+14,loadX=n===1?strand[0]:(strand[0]+strand[n-1])/2;
  b+='<line class="s" x1="'+lx+'" y1="'+beamY+'" x2="'+(rx+30)+'" y2="'+beamY+'" stroke-width="6"/>';
  fixed.forEach(function(cx){b+='<line class="s" x1="'+cx+'" y1="'+beamY+'" x2="'+cx+'" y2="'+(fy-R)+'"/><circle class="a" cx="'+cx+'" cy="'+fy+'" r="'+R+'"/><circle class="f" cx="'+cx+'" cy="'+fy+'" r="2.5"/>';});
  if(n>1){var bl=Math.min(strand[0],moving.length?moving[0]-R:strand[0])-6,br=Math.max(strand[n-1],moving.length?moving[moving.length-1]+R:strand[n-1])+6;
    moving.forEach(function(cx){b+='<circle class="a" cx="'+cx+'" cy="'+my+'" r="'+R+'"/><circle class="f" cx="'+cx+'" cy="'+my+'" r="2.5"/><line class="s" x1="'+cx+'" y1="'+my+'" x2="'+cx+'" y2="'+blockY+'"/>';});
    b+='<line class="s" x1="'+bl+'" y1="'+blockY+'" x2="'+br+'" y2="'+blockY+'" stroke-width="5"/><line class="s" x1="'+loadX+'" y1="'+blockY+'" x2="'+loadX+'" y2="'+loadTop+'"/>';}
  var rope="";
  for(k=1;k<=n;k++){var x=strand[k-1],top,bot;
    if(k===1){if(odd){top=fy;bot=n===1?loadTop:blockY;}else{top=beamY;bot=my;}}else{top=fy;bot=my;}
    rope+='<line class="s" x1="'+x+'" y1="'+top+'" x2="'+x+'" y2="'+bot+'" stroke-width="2.5"/>';}
  for(k=1;k<=n;k++){var xl=strand[k-1],xr=strand[k];
    if((n-k)%2===0)rope+='<path class="s" stroke-width="2.5" d="M'+xl+','+fy+' A'+R+','+R+' 0 0 1 '+xr+','+fy+'"/>';
    else rope+='<path class="s" stroke-width="2.5" d="M'+xl+','+my+' A'+R+','+R+' 0 0 0 '+xr+','+my+'"/>';}
  b+=rope+'<line class="s" x1="'+right+'" y1="'+fy+'" x2="'+right+'" y2="'+(my+20)+'" stroke-width="2.5"/>'+arrow(right,my+10,my+46)+tx(right+10,my+42,"pull");
  b+='<rect class="f" x="'+(loadX-17)+'" y="'+loadTop+'" width="34" height="26"/>'+tx(loadX,loadTop+44,load,"middle");
  return svg(Math.max(200,Math.round(rx+60)),loadTop+52,"A pulley system hung from a beam. One rope runs over "+fixed.length+" fixed pulley"+(fixed.length===1?"":"s")+(moving.length?" and under "+moving.length+" pulley"+(moving.length===1?"":"s")+" on the load block":"")+". "+n+" rope segment"+(n===1?"":"s")+" hold up the load of "+load+", and the free end is pulled downward.",b);},
ramp:function(L,h){return svg(360,150,"A ramp "+L+" feet long rising to a height of "+h+" feet, with a crate on it.",
  '<polygon class="s" points="30,124 310,124 310,44"/><rect class="f" x="146" y="60" width="30" height="22" transform="rotate(-16 161 82)"/>'+tx(150,116,"ramp length "+L+" ft","middle")+tx(318,90,h+" ft"));},
hydraulic:function(a1,a2){return svg(360,150,"A hydraulic system: a small piston of "+a1+" square inches connected by fluid to a large piston of "+a2+" square inches.",
  '<rect class="a" x="50" y="66" width="30" height="46" opacity="0.4" stroke="none"/><rect class="a" x="80" y="96" width="140" height="16" opacity="0.4" stroke="none"/><rect class="a" x="220" y="66" width="100" height="46" opacity="0.4" stroke="none"/>'+
  '<polyline class="s" points="50,34 50,112 320,112 320,34"/><polyline class="s" points="80,34 80,96 220,96 220,34"/><rect class="f" x="50" y="58" width="30" height="8"/><rect class="f" x="220" y="58" width="100" height="8"/>'+
  arrow(65,10,56)+arrow(270,56,10)+tx(65,134,a1+" sq in","middle")+tx(270,134,a2+" sq in","middle"));},
beam:function(L,d,W){var x0=44,x1=316,lx=Math.round(x0+272*d/L),y=62;
  return svg(360,128,"A beam "+L+" feet long resting on support A at the left end and support B at the right end. A "+W+" pound weight sits "+d+" feet from A.",
  '<line class="s" x1="'+(x0-14)+'" y1="'+y+'" x2="'+(x1+14)+'" y2="'+y+'" stroke-width="6"/><polygon class="a" points="'+x0+','+(y+4)+' '+(x0-13)+','+(y+30)+' '+(x0+13)+','+(y+30)+'"/><polygon class="a" points="'+x1+','+(y+4)+' '+(x1-13)+','+(y+30)+' '+(x1+13)+','+(y+30)+'"/>'+
  '<rect class="f" x="'+(lx-15)+'" y="'+(y-30)+'" width="30" height="26"/>'+tx(lx,y-38,W+" lb","middle")+tx(x0,y+48,"A","middle")+tx(x1,y+48,"B","middle")+
  tx(Math.round((x0+lx)/2),y+22,d+" ft","middle")+tx(Math.round((lx+x1)/2),y+22,(L-d)+" ft","middle"));}
};
DRAW.belt=function(dA,dB,crossed){var rA=Math.min(52,12+dA*3.2),rB=Math.min(52,12+dB*3.2),mr=Math.max(rA,rB),cy=mr+12,x1=16+rA,x2=x1+rA+rB+80;
  var t1=crossed?cy+rB:cy-rB,t2=crossed?cy-rB:cy+rB;
  return svg(Math.round(x2+rB+16),Math.round(2*mr+48),"Two pulleys joined by "+(crossed?"a belt crossed in a figure eight":"a plain uncrossed belt")+". Pulley A is "+dA+" inches across and pulley B is "+dB+" inches across.",
    '<circle class="s" cx="'+x1+'" cy="'+cy+'" r="'+rA+'"/><circle class="s" cx="'+x2+'" cy="'+cy+'" r="'+rB+'"/><circle class="f" cx="'+x1+'" cy="'+cy+'" r="4"/><circle class="f" cx="'+x2+'" cy="'+cy+'" r="4"/>'+
    '<line class="s" x1="'+x1+'" y1="'+(cy-rA)+'" x2="'+x2+'" y2="'+t1+'"/><line class="s" x1="'+x1+'" y1="'+(cy+rA)+'" x2="'+x2+'" y2="'+t2+'"/>'+
    tx(x1,cy+mr+26,"A: "+dA+" in","middle")+tx(x2,cy+mr+26,"B: "+dB+" in","middle"));};
DRAW.tanks=function(hA,wA,hB,wB){function tank(x,w,h,name){var top=18,bot=118,lvl=bot-h*10;
    return '<rect class="a" x="'+x+'" y="'+lvl+'" width="'+w+'" height="'+(bot-lvl)+'" opacity="0.4" stroke="none"/><polyline class="s" points="'+x+','+top+' '+x+','+bot+' '+(x+w)+','+bot+' '+(x+w)+','+top+'"/><line class="s" x1="'+x+'" y1="'+lvl+'" x2="'+(x+w)+'" y2="'+lvl+'"/>'+tx(x+w/2,138,name+": "+h+" ft deep","middle");}
  return svg(360,146,"Two open tanks of water. Tank A is "+(wA>wB?"wide":"narrow")+" and "+hA+" feet deep. Tank B is "+(wB>wA?"wide":"narrow")+" and "+hB+" feet deep.",tank(30,wA,hA,"A")+tank(210,wB,hB,"B"));};
function G(q,s){q.g=s;return q;}
var lb=unit("pound","pounds");
var MC=[
function(){var F=ri(2,20)*10,d=ri(2,15),v=F*d;
  return N(1,"How much work is done when a "+F+"-pound force moves a crate "+d+" feet in the direction of the force?",v,[F+d,int(F/d),v*2,int(v/2)],"Work = force x distance = "+F+" x "+d+" = "+num(v)+" foot-pounds.",unit("foot-pound","foot-pounds"));},
function(){var d1=ri(1,3),r=ri(2,5),d2=d1*r,e=ri(2,12)*10,W=e*r;
  return G(N(2,"A "+W+"-pound load sits "+d1+" "+(d1===1?"foot":"feet")+" from the fulcrum. What downward force, "+d2+" feet from the fulcrum on the other side, balances it?",e,[W*r,W,W-e,e*2],"Load x its distance = effort x its distance. "+W+" x "+d1+" = effort x "+d2+", so effort = "+(W*d1)+" / "+d2+" = "+e+".",lb),DRAW.lever(d1,d2,W+" lb","force?"));},
function(){var w1,w2,d1,d2,t=0;do{w2=ri(4,12)*10;d2=ri(2,6);d1=d2+ri(1,4);w1=w2*d2/d1;t++;}while((w1%5!==0||w1<30)&&t<500);
  return N(2,"A "+w1+"-pound child sits "+d1+" feet from the pivot of a seesaw. How far from the pivot must a "+w2+"-pound child sit to balance it?",d2,[d1,d2+1,d2-1,d1+1],"The products must match: "+w1+" x "+d1+" = "+(w1*d1)+". "+(w1*d1)+" / "+w2+" = "+d2+". The heavier child sits closer to the pivot.",unit("foot","feet"));},
function(){var h=ri(2,5),r=ri(2,6),L=h*r,e=ri(2,12)*10,W=e*r;
  return G(N(3,"The ramp is "+L+" feet long and rises "+h+" feet. Ignoring friction, what force is needed to push a "+W+"-pound crate up the ramp?",e,[W*r,W,W-e,int(W/h)],"The ramp is "+r+" times as long as it is high, so it divides the force by "+r+". "+W+" / "+r+" = "+e+".",lb),DRAW.ramp(L,h));},
function(){var n=ri(2,4),e=ri(2,10)*10,W=e*n;
  return G(N(4,"This block and tackle has "+n+" rope segments supporting the load. Ignoring friction, what pull is needed to lift the "+W+"-pound load?",e,[W,W*n,int(W/(n+1)),e*2],n+" rope segments share the load, so each carries "+W+" / "+n+" = "+e+" pounds. That is the pull on the rope.",lb),DRAW.pulley(n,W+" lb"));},
function(){var n=ri(2,5),d=ri(2,6),v=n*d;
  return N(4,"A block and tackle has a mechanical advantage of "+n+". How much rope must be pulled to raise the load "+d+" feet?",v,[d,int(d/n),n+d,v*2],"The force is divided by "+n+", so the distance is multiplied by "+n+". "+d+" x "+n+" = "+v+".",unit("foot","feet"));},
function(){var tA,tB,r,up,t=0;do{tA=pick([10,12,15,20,24,30]);r=pick([2,3,4]);up=Math.random()<0.5;tB=up?tA*r:tA/r;t++;}while((tB%1!==0||tB<5)&&t<200);
  var rA=ri(2,12)*r*5,rB=rA*tA/tB;
  return G(N(5,"Gear A has "+tA+" teeth and drives gear B, which has "+tB+" teeth. If gear A turns at "+rA+" rpm, how fast does gear B turn?",rB,[rA*tB/tA,rA,rA+tB,Math.abs(rA-tB)],"Speed changes opposite to size. "+rA+" x ("+tA+" / "+tB+") = "+rB+" rpm. The "+(tB>tA?"larger gear turns slower":"smaller gear turns faster")+".",unit("rpm","rpm")),DRAW.gears([["A",tA],["B",tB]]));},
function(){var n=ri(3,5),names=["A","B","C","D","E"].slice(0,n),cw=Math.random()<0.5,same=n%2===1,first=cw?"clockwise":"counterclockwise",other=cw?"counterclockwise":"clockwise";
  return G(T(5,"Gears "+names.join(", ").replace(/, ([A-E])$/,", and $1")+" are meshed in a row. If gear A turns "+first+", which way does gear "+names[n-1]+" turn?",same?first:other,[same?other:first,"it does not turn","it rocks back and forth"],"Each ordinary gear turns opposite to the one it meshes with. Counting along the row, gear "+names[n-1]+" is gear number "+n+", so it turns "+(same?"the same way as":"opposite to")+" gear A."),DRAW.gears(names.map(function(x){return [x,16];})));},
function(){var A=ri(2,10),P=ri(2,12)*5,F=P*A;
  return N(6,"A force of "+F+" pounds presses evenly on an area of "+A+" square inches. What is the pressure?",P,[F*A,F-A,F+A,P*2],"Pressure = force / area = "+F+" / "+A+" = "+P+" pounds per square inch.",unit("psi","psi"));},
function(){var a1=ri(1,4),r=ri(2,6),a2=a1*r,f1=ri(1,10)*10,v=f1*r;
  return G(N(6,"The small piston has an area of "+a1+" square "+(a1===1?"inch":"inches")+" and the large piston has an area of "+a2+" square inches. If "+f1+" pounds pushes down on the small piston, what force does the large piston produce?",v,[int(f1/r),f1,f1+a2,f1*a2],"The pressure is the same on both pistons. The large piston has "+r+" times the area, so it gets "+r+" times the force: "+f1+" x "+r+" = "+v+".",lb),DRAW.hydraulic(a1,a2));},
function(){var L=pick([8,10,12]),d=ri(1,L/2-1),W=L*ri(5,20),a=W*(L-d)/L,b=W-a,askA=Math.random()<0.5;
  return G(N(7,"A "+W+"-pound weight sits on a "+L+"-foot beam, "+d+" "+(d===1?"foot":"feet")+" from support A. How much of the weight does support "+(askA?"A":"B")+" carry?",askA?a:b,[askA?b:a,W/2,W],"The closer support carries more. Support A carries "+W+" x "+(L-d)+"/"+L+" = "+a+" pounds, and support B carries "+W+" x "+d+"/"+L+" = "+b+" pounds.",lb),DRAW.beam(L,d,W));},
function(){var x=ri(1,4),w=ri(1,5)*5,k=ri(2,5),v=x*k;
  return N(7,"A spring stretches "+x+" "+(x===1?"inch":"inches")+" under a "+w+"-pound weight. How far does it stretch under a "+(k*w)+"-pound weight?",v,[x+k,v*2,x,int(k*w/x)],"Stretch is proportional to the load. "+(k*w)+" pounds is "+k+" times "+w+", so the stretch is "+k+" x "+x+" = "+v+".",unit("inch","inches"));}
];

/* ---------- assembling objects: drawn puzzles ---------- */
function pArea(p){var a=0;for(var i=0;i<p.length;i++){var q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1];}return Math.abs(a)/2;}
function pCen(p){var x=0,y=0;p.forEach(function(v){x+=v[0];y+=v[1];});return [x/p.length,y/p.length];}
function pPer(p){var s=0;for(var i=0;i<p.length;i++){var q=p[(i+1)%p.length];s+=Math.hypot(q[0]-p[i][0],q[1]-p[i][1]);}return s;}
function xf(p,ang,c,to,flip,sc){var cs=Math.cos(ang),sn=Math.sin(ang);sc=sc||1;return p.map(function(v){var x=(v[0]-c[0])*sc,y=(v[1]-c[1])*sc;if(flip)x=-x;return [to[0]+x*cs-y*sn,to[1]+x*sn+y*cs];});}
function pts(p){return p.map(function(v){return (Math.round(v[0]*10)/10)+","+(Math.round(v[1]*10)/10);}).join(" ");}
function split(poly,a,b){var L=[],R=[];function side(v){return (b[0]-a[0])*(v[1]-a[1])-(b[1]-a[1])*(v[0]-a[0]);}
  for(var i=0;i<poly.length;i++){var p=poly[i],q=poly[(i+1)%poly.length],sp=side(p),sq=side(q);
    if(sp>=0)L.push(p);if(sp<=0)R.push(p);
    if((sp>0&&sq<0)||(sp<0&&sq>0)){var t=sp/(sp-sq),m=[p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])];L.push(m);R.push(m);}}
  return [L,R];}
function chord(poly){var n=poly.length,i=ri(0,n-1),j;do{j=ri(0,n-1);}while(j===i);
  function pt(k){var p=poly[k],q=poly[(k+1)%n],t=0.25+Math.random()*0.5;return [p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])];}
  return [pt(i),pt(j)];}
function cutConfig(base,k){var tot=pArea(base),min=k>=4?0.1:0.14;
  for(var t=0;t<400;t++){var ps=[base],fail=false;
    for(var c=1;c<k&&!fail;c++){var big=0;for(var i=1;i<ps.length;i++)if(pArea(ps[i])>pArea(ps[big]))big=i;
      var ch=chord(ps[big]),sp=split(ps[big],ch[0],ch[1]);if(sp[0].length<3||sp[1].length<3){fail=true;break;}ps.splice(big,1,sp[0],sp[1]);}
    if(fail)continue;
    var ok=ps.every(function(p){if(p.length<3)return false;var a=pArea(p),per=pPer(p);if(a<min*tot||per*per/a>42)return false;
      for(var i=0;i<p.length;i++){var q=p[(i+1)%p.length];if(Math.hypot(q[0]-p[i][0],q[1]-p[i][1])<9)return false;}return true;});
    if(ok)return ps;}
  return null;}
function sig(ps){return ps.map(pArea).sort(function(a,b){return b-a;});}
function differ(a,b,tot){var x=sig(a),y=sig(b),m=0;for(var i=0;i<x.length;i++)m=Math.max(m,Math.abs(x[i]-y[i]));return m/tot>=0.1;}
var BASES=[[[10,10],[90,10],[90,90],[10,90]],[[5,25],[95,25],[95,75],[5,75]],[[50,8],[92,88],[8,88]],[[50,8],[90,40],[90,90],[10,90],[10,40]],[[30,10],[70,10],[92,50],[70,90],[30,90],[8,50]],[[25,20],[75,20],[95,80],[5,80]]];
function whole(ps){return '<svg viewBox="0 0 100 100" width="110" role="img" aria-label="A figure divided into '+ps.length+' sections">'+ps.map(function(p){return '<polygon class="s" points="'+pts(p)+'"/>';}).join("")+'</svg>';}
function aoPuzzle(){
  for(var t=0;t<40;t++){var base=pick(BASES),k=pick([2,3,3,4]),tot=pArea(base),right=cutConfig(base,k);if(!right)continue;
    var wrong=[],tries=0;
    while(wrong.length<3&&tries<400){tries++;var w=cutConfig(base,k);if(!w||!differ(w,right,tot))continue;var dup=false;for(var d=0;d<wrong.length;d++)if(!differ(wrong[d],w,tot))dup=true;if(!dup)wrong.push(w);}
    if(wrong.length<3)continue;
    var order=right.slice().sort(function(){return Math.random()-0.5;}),b="";
    order.forEach(function(p,i){b+='<polygon class="s" points="'+pts(xf(p,ri(1,11)*Math.PI/6,pCen(p),[50+100*i,52],false,0.85))+'"/>';});
    var q=T(3,"Which figure can be made by fitting these pieces together?",whole(right),wrong.map(whole),"Take the pieces one at a time, starting with the largest. Rule out any figure that has no section of that exact shape and size. The pieces can be turned, but they are never flipped over.");
    q.g='<svg viewBox="0 0 '+(100*k)+' 104" width="'+(100*k)+'" role="img" aria-label="'+k+' separate flat pieces, each turned at an angle">'+b+'</svg>';q.oh=true;return q;}
  return null;}
var SHAPES=[[[0,0],[22,0],[22,38],[56,38],[56,60],[0,60]],[[0,60],[66,60],[0,22]],[[0,0],[60,0],[60,44],[26,44],[26,26],[10,26],[10,44],[0,44]],[[0,60],[62,60],[46,14],[18,28]],[[0,0],[60,0],[60,16],[52,16],[52,60],[36,60],[36,16],[0,16]],[[0,0],[14,0],[14,6],[58,20],[14,34],[14,60],[0,60]],[[0,0],[40,0],[40,22],[60,22],[60,60],[20,60],[20,38],[0,38]],[[0,0],[44,0],[44,30],[18,30],[18,60],[0,60]],[[0,20],[30,0],[60,34],[22,60]]];
function far(shape,i){var o=[];shape.forEach(function(v,k){if(k!==i&&Math.hypot(v[0]-shape[i][0],v[1]-shape[i][1])>=24)o.push(k);});return o;}
function joined(s1,i1,s2,i2,flip){var a1=ri(0,11)*Math.PI/6,a2=ri(0,11)*Math.PI/6,p1=xf(s1,a1,pCen(s1),[52,58],flip),p2=xf(s2,a2,pCen(s2),[168,58]),A=p1[i1],B=p2[i2];
  return '<svg viewBox="0 0 220 116" width="200" role="img" aria-label="Two shapes joined by a line"><polygon class="s" points="'+pts(p1)+'"/><polygon class="s" points="'+pts(p2)+'"/><line class="s" x1="'+A[0].toFixed(1)+'" y1="'+A[1].toFixed(1)+'" x2="'+B[0].toFixed(1)+'" y2="'+B[1].toFixed(1)+'"/><circle class="f" cx="'+A[0].toFixed(1)+'" cy="'+A[1].toFixed(1)+'" r="3.5"/><circle class="f" cx="'+B[0].toFixed(1)+'" cy="'+B[1].toFixed(1)+'" r="3.5"/></svg>';}
function marked(s,i,to,name){var c=pCen(s),p=xf(s,0,c,to),v=p[i],dx=v[0]-to[0],dy=v[1]-to[1],n=Math.hypot(dx,dy)||1;
  return '<polygon class="s" points="'+pts(p)+'"/><circle class="f" cx="'+v[0].toFixed(1)+'" cy="'+v[1].toFixed(1)+'" r="3.5"/>'+tx(Math.round(v[0]+dx/n*13),Math.round(v[1]+dy/n*13+5),name,"middle");}
function aoConn(){
  var i=ri(0,SHAPES.length-1),j;do{j=ri(0,SHAPES.length-1);}while(j===i);
  var s1=SHAPES[i],s2=SHAPES[j],a=ri(0,s1.length-1),b=ri(0,s2.length-1),fa=far(s1,a),fb=far(s2,b);
  if(!fa.length||!fb.length)return aoConn();
  var a2=pick(fa),b2=pick(fb);
  var wrong=[joined(s1,a2,s2,b),joined(s1,a,s2,b2),Math.random()<0.6?joined(s1,a,s2,b,true):joined(s1,a2,s2,b2)];
  var q=T(2,"The two shapes are to be joined by a line from point A to point B. Which figure shows them joined correctly?",joined(s1,a,s2,b),wrong,"The line must touch the first shape exactly at point A and the second shape exactly at point B. In the wrong figures the line meets a different corner, or a shape has been flipped over into its mirror image.");
  q.g='<svg viewBox="0 0 240 116" width="240" role="img" aria-label="Two shapes. The first has a dot at one corner labeled A. The second has a dot at one corner labeled B.">'+marked(s1,a,[62,58],"A")+marked(s2,b,[178,58],"B")+'</svg>';q.oh=true;return q;}

MC.push(
function(){var dA,dB,r,up,t=0;do{dA=pick([4,6,8,10,12]);r=pick([2,3]);up=Math.random()<0.5;dB=up?dA*r:dA/r;t++;}while((dB%1!==0||dB<2||dB>24)&&t<200);
  var rA=ri(2,12)*r*10,rB=rA*dA/dB;
  return G(N(5,"Pulley A is "+dA+" inches across and drives pulley B, which is "+dB+" inches across, with a belt. If pulley A turns at "+rA+" rpm, how fast does pulley B turn?",rB,[rA*dB/dA,rA,rA+dB,Math.abs(rA-dA*dB)],"Speed changes opposite to size. "+rA+" x ("+dA+" / "+dB+") = "+rB+" rpm. The "+(dB>dA?"larger pulley turns slower":"smaller pulley turns faster")+".",unit("rpm","rpm")),DRAW.belt(dA,dB,false));},
function(){var crossed=Math.random()<0.5,cw=Math.random()<0.5,first=cw?"clockwise":"counterclockwise",other=cw?"counterclockwise":"clockwise",dA=pick([6,8,10]),dB=pick([4,8,12]);
  return G(T(5,"The two pulleys are joined by "+(crossed?"a belt crossed in a figure eight":"a plain belt")+". If pulley A turns "+first+", which way does pulley B turn?",crossed?other:first,[crossed?first:other,"it does not turn","it rocks back and forth"],crossed?"A crossed belt reverses the direction, so pulley B turns the opposite way.":"A plain belt carries both pulleys around the same way."),DRAW.belt(dA,dB,crossed));},
function(){var pr=pick([[10,20],[20,10],[12,36],[36,12],[15,30],[30,15],[10,40],[40,10],[12,24],[24,12]]),tA=pr[0],tC=pr[1],tB;do{tB=pick([10,12,15,16,20,24,30]);}while(tB===tA||tB===tC);
  var rA=ri(1,6)*(tC/gcd(tA,tC))*10,rC=rA*tA/tC;
  return G(N(5,"Gear A ("+tA+" teeth) drives gear B ("+tB+" teeth), which drives gear C ("+tC+" teeth). If gear A turns at "+rA+" rpm, how fast does gear C turn?",rC,[int(rA*tA/tB),rA,rA*tC/tA,int(rA*tB/tC)],"The middle gear passes the motion along without changing the overall ratio. Only the first and last gears matter: "+rA+" x ("+tA+" / "+tC+") = "+rC+" rpm.",unit("rpm","rpm")),DRAW.gears([["A",tA],["B",tB],["C",tC]]));},
function(){var hA=ri(2,9),hB=Math.random()<0.3?hA:ri(2,9),wide=Math.random()<0.5,wA=wide?110:50,wB=wide?50:110;
  var right=hA===hB?"They are the same":(hA>hB?"Tank A":"Tank B"),all=["Tank A","Tank B","They are the same","It depends on the width"].filter(function(x){return x!==right;});
  return G(T(6,"Both tanks hold water. In which tank is the water pressure at the bottom greater?",right,all,"Pressure at the bottom depends only on the depth of the water, not on how wide the tank is. "+(hA===hB?"Both are "+hA+" feet deep, so the pressure is the same.":"Tank "+(hA>hB?"A":"B")+" is deeper.")),DRAW.tanks(hA,wA,hB,wB));}
);

window.DRAW=DRAW;
window.GEN={ar:AR,mk:MK,ei:EI,mc:MC,ao:[aoConn,aoPuzzle]};
})();
