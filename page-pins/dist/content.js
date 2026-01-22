"use strict";(()=>{var mP=Object.create;var Cs=Object.defineProperty;var gP=Object.getOwnPropertyDescriptor;var yP=Object.getOwnPropertyNames;var qP=Object.getPrototypeOf,bP=Object.prototype.hasOwnProperty;var a=(e,r)=>()=>(r||e((r={exports:{}}).exports,r),r.exports);var xP=(e,r,t,n)=>{if(r&&typeof r=="object"||typeof r=="function")for(let i of yP(r))!bP.call(e,i)&&i!==t&&Cs(e,i,{get:()=>r[i],enumerable:!(n=gP(r,i))||n.enumerable});return e};var g=(e,r,t)=>(t=e!=null?mP(qP(e)):{},xP(r||!e||!e.__esModule?Cs(t,"default",{value:e,enumerable:!0}):t,e));var C=a((_G,Ms)=>{"use strict";Ms.exports=function(e){try{return!!e()}catch{return!0}}});var qr=a((AG,js)=>{"use strict";var SP=C();js.exports=!SP(function(){var e=function(){}.bind();return typeof e!="function"||e.hasOwnProperty("prototype")})});var A=a((NG,Ds)=>{"use strict";var Ls=qr(),$s=Function.prototype,ji=$s.call,EP=Ls&&$s.bind.bind(ji,ji);Ds.exports=Ls?EP:function(e){return function(){return ji.apply(e,arguments)}}});var B=a((MG,Fs)=>{"use strict";var TP=A();Fs.exports=TP({}.isPrototypeOf)});var R=a((Li,Bs)=>{"use strict";var Yr=function(e){return e&&e.Math===Math&&e};Bs.exports=Yr(typeof globalThis=="object"&&globalThis)||Yr(typeof window=="object"&&window)||Yr(typeof self=="object"&&self)||Yr(typeof global=="object"&&global)||Yr(typeof Li=="object"&&Li)||function(){return this}()||Function("return this")()});var br=a((jG,Us)=>{"use strict";var PP=qr(),Ws=Function.prototype,Gs=Ws.apply,Hs=Ws.call;Us.exports=typeof Reflect=="object"&&Reflect.apply||(PP?Hs.bind(Gs):function(){return Hs.apply(Gs,arguments)})});var ge=a((LG,Vs)=>{"use strict";var Ks=A(),OP=Ks({}.toString),IP=Ks("".slice);Vs.exports=function(e){return IP(OP(e),8,-1)}});var zr=a(($G,Ys)=>{"use strict";var CP=ge(),kP=A();Ys.exports=function(e){if(CP(e)==="Function")return kP(e)}});var N=a((DG,zs)=>{"use strict";var $i=typeof document=="object"&&document.all;zs.exports=typeof $i>"u"&&$i!==void 0?function(e){return typeof e=="function"||e===$i}:function(e){return typeof e=="function"}});var G=a((FG,Qs)=>{"use strict";var RP=C();Qs.exports=!RP(function(){return Object.defineProperty({},1,{get:function(){return 7}})[1]!==7})});var F=a((BG,Js)=>{"use strict";var _P=qr(),Jt=Function.prototype.call;Js.exports=_P?Jt.bind(Jt):function(){return Jt.apply(Jt,arguments)}});var Di=a(ec=>{"use strict";var Xs={}.propertyIsEnumerable,Zs=Object.getOwnPropertyDescriptor,AP=Zs&&!Xs.call({1:2},1);ec.f=AP?function(r){var t=Zs(this,r);return!!t&&t.enumerable}:Xs});var Le=a((HG,rc)=>{"use strict";rc.exports=function(e,r){return{enumerable:!(e&1),configurable:!(e&2),writable:!(e&4),value:r}}});var Xt=a((WG,tc)=>{"use strict";var NP=A(),MP=C(),jP=ge(),Fi=Object,LP=NP("".split);tc.exports=MP(function(){return!Fi("z").propertyIsEnumerable(0)})?function(e){return jP(e)==="String"?LP(e,""):Fi(e)}:Fi});var Qe=a((UG,nc)=>{"use strict";nc.exports=function(e){return e==null}});var Je=a((KG,ic)=>{"use strict";var $P=Qe(),DP=TypeError;ic.exports=function(e){if($P(e))throw new DP("Can't call method on "+e);return e}});var Se=a((VG,ac)=>{"use strict";var FP=Xt(),BP=Je();ac.exports=function(e){return FP(BP(e))}});var L=a((YG,oc)=>{"use strict";var GP=N();oc.exports=function(e){return typeof e=="object"?e!==null:GP(e)}});var K=a((zG,uc)=>{"use strict";uc.exports={}});var H=a((QG,cc)=>{"use strict";var Bi=K(),Gi=R(),HP=N(),sc=function(e){return HP(e)?e:void 0};cc.exports=function(e,r){return arguments.length<2?sc(Bi[e])||sc(Gi[e]):Bi[e]&&Bi[e][r]||Gi[e]&&Gi[e][r]}});var xr=a((JG,vc)=>{"use strict";var WP=R(),lc=WP.navigator,fc=lc&&lc.userAgent;vc.exports=fc?String(fc):""});var wr=a((XG,yc)=>{"use strict";var gc=R(),Hi=xr(),pc=gc.process,dc=gc.Deno,hc=pc&&pc.versions||dc&&dc.version,mc=hc&&hc.v8,ve,Zt;mc&&(ve=mc.split("."),Zt=ve[0]>0&&ve[0]<4?1:+(ve[0]+ve[1]));!Zt&&Hi&&(ve=Hi.match(/Edge\/(\d+)/),(!ve||ve[1]>=74)&&(ve=Hi.match(/Chrome\/(\d+)/),ve&&(Zt=+ve[1])));yc.exports=Zt});var Xe=a((ZG,bc)=>{"use strict";var qc=wr(),UP=C(),KP=R(),VP=KP.String;bc.exports=!!Object.getOwnPropertySymbols&&!UP(function(){var e=Symbol("symbol detection");return!VP(e)||!(Object(e)instanceof Symbol)||!Symbol.sham&&qc&&qc<41})});var Wi=a((eH,xc)=>{"use strict";var YP=Xe();xc.exports=YP&&!Symbol.sham&&typeof Symbol.iterator=="symbol"});var Sr=a((rH,wc)=>{"use strict";var zP=H(),QP=N(),JP=B(),XP=Wi(),ZP=Object;wc.exports=XP?function(e){return typeof e=="symbol"}:function(e){var r=zP("Symbol");return QP(r)&&JP(r.prototype,ZP(e))}});var $e=a((tH,Sc)=>{"use strict";var eO=String;Sc.exports=function(e){try{return eO(e)}catch{return"Object"}}});var D=a((nH,Ec)=>{"use strict";var rO=N(),tO=$e(),nO=TypeError;Ec.exports=function(e){if(rO(e))return e;throw new nO(tO(e)+" is not a function")}});var en=a((iH,Tc)=>{"use strict";var iO=D(),aO=Qe();Tc.exports=function(e,r){var t=e[r];return aO(t)?void 0:iO(t)}});var Oc=a((aH,Pc)=>{"use strict";var Ui=F(),Ki=N(),Vi=L(),oO=TypeError;Pc.exports=function(e,r){var t,n;if(r==="string"&&Ki(t=e.toString)&&!Vi(n=Ui(t,e))||Ki(t=e.valueOf)&&!Vi(n=Ui(t,e))||r!=="string"&&Ki(t=e.toString)&&!Vi(n=Ui(t,e)))return n;throw new oO("Can't convert object to primitive value")}});var J=a((oH,Ic)=>{"use strict";Ic.exports=!0});var Rc=a((uH,kc)=>{"use strict";var Cc=R(),uO=Object.defineProperty;kc.exports=function(e,r){try{uO(Cc,e,{value:r,configurable:!0,writable:!0})}catch{Cc[e]=r}return r}});var Qr=a((sH,Nc)=>{"use strict";var sO=J(),cO=R(),lO=Rc(),_c="__core-js_shared__",Ac=Nc.exports=cO[_c]||lO(_c,{});(Ac.versions||(Ac.versions=[])).push({version:"3.48.0",mode:sO?"pure":"global",copyright:"\xA9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.",license:"https://github.com/zloirock/core-js/blob/v3.48.0/LICENSE",source:"https://github.com/zloirock/core-js"})});var Ze=a((cH,jc)=>{"use strict";var Mc=Qr();jc.exports=function(e,r){return Mc[e]||(Mc[e]=r||{})}});var Z=a((lH,Lc)=>{"use strict";var fO=Je(),vO=Object;Lc.exports=function(e){return vO(fO(e))}});var W=a((fH,$c)=>{"use strict";var pO=A(),dO=Z(),hO=pO({}.hasOwnProperty);$c.exports=Object.hasOwn||function(r,t){return hO(dO(r),t)}});var Er=a((vH,Dc)=>{"use strict";var mO=A(),gO=0,yO=Math.random(),qO=mO(1.1.toString);Dc.exports=function(e){return"Symbol("+(e===void 0?"":e)+")_"+qO(++gO+yO,36)}});var _=a((pH,Bc)=>{"use strict";var bO=R(),xO=Ze(),Fc=W(),wO=Er(),SO=Xe(),EO=Wi(),Tr=bO.Symbol,Yi=xO("wks"),TO=EO?Tr.for||Tr:Tr&&Tr.withoutSetter||wO;Bc.exports=function(e){return Fc(Yi,e)||(Yi[e]=SO&&Fc(Tr,e)?Tr[e]:TO("Symbol."+e)),Yi[e]}});var Uc=a((dH,Wc)=>{"use strict";var PO=F(),Gc=L(),Hc=Sr(),OO=en(),IO=Oc(),CO=_(),kO=TypeError,RO=CO("toPrimitive");Wc.exports=function(e,r){if(!Gc(e)||Hc(e))return e;var t=OO(e,RO),n;if(t){if(r===void 0&&(r="default"),n=PO(t,e,r),!Gc(n)||Hc(n))return n;throw new kO("Can't convert object to primitive value")}return r===void 0&&(r="number"),IO(e,r)}});var rn=a((hH,Kc)=>{"use strict";var _O=Uc(),AO=Sr();Kc.exports=function(e){var r=_O(e,"string");return AO(r)?r:r+""}});var tn=a((mH,Yc)=>{"use strict";var NO=R(),Vc=L(),zi=NO.document,MO=Vc(zi)&&Vc(zi.createElement);Yc.exports=function(e){return MO?zi.createElement(e):{}}});var Qi=a((gH,zc)=>{"use strict";var jO=G(),LO=C(),$O=tn();zc.exports=!jO&&!LO(function(){return Object.defineProperty($O("div"),"a",{get:function(){return 7}}).a!==7})});var Jr=a(Jc=>{"use strict";var DO=G(),FO=F(),BO=Di(),GO=Le(),HO=Se(),WO=rn(),UO=W(),KO=Qi(),Qc=Object.getOwnPropertyDescriptor;Jc.f=DO?Qc:function(r,t){if(r=HO(r),t=WO(t),KO)try{return Qc(r,t)}catch{}if(UO(r,t))return GO(!FO(BO.f,r,t),r[t])}});var Ji=a((qH,Xc)=>{"use strict";var VO=C(),YO=N(),zO=/#|\.prototype\./,Xr=function(e,r){var t=JO[QO(e)];return t===ZO?!0:t===XO?!1:YO(r)?VO(r):!!r},QO=Xr.normalize=function(e){return String(e).replace(zO,".").toLowerCase()},JO=Xr.data={},XO=Xr.NATIVE="N",ZO=Xr.POLYFILL="P";Xc.exports=Xr});var V=a((bH,el)=>{"use strict";var Zc=zr(),eI=D(),rI=qr(),tI=Zc(Zc.bind);el.exports=function(e,r){return eI(e),r===void 0?e:rI?tI(e,r):function(){return e.apply(r,arguments)}}});var Xi=a((xH,rl)=>{"use strict";var nI=G(),iI=C();rl.exports=nI&&iI(function(){return Object.defineProperty(function(){},"prototype",{value:42,writable:!1}).prototype!==42})});var Q=a((wH,tl)=>{"use strict";var aI=L(),oI=String,uI=TypeError;tl.exports=function(e){if(aI(e))return e;throw new uI(oI(e)+" is not an object")}});var ee=a(il=>{"use strict";var sI=G(),cI=Qi(),lI=Xi(),nn=Q(),nl=rn(),fI=TypeError,Zi=Object.defineProperty,vI=Object.getOwnPropertyDescriptor,ea="enumerable",ra="configurable",ta="writable";il.f=sI?lI?function(r,t,n){if(nn(r),t=nl(t),nn(n),typeof r=="function"&&t==="prototype"&&"value"in n&&ta in n&&!n[ta]){var i=vI(r,t);i&&i[ta]&&(r[t]=n.value,n={configurable:ra in n?n[ra]:i[ra],enumerable:ea in n?n[ea]:i[ea],writable:!1})}return Zi(r,t,n)}:Zi:function(r,t,n){if(nn(r),t=nl(t),nn(n),cI)try{return Zi(r,t,n)}catch{}if("get"in n||"set"in n)throw new fI("Accessors not supported");return"value"in n&&(r[t]=n.value),r}});var ye=a((EH,al)=>{"use strict";var pI=G(),dI=ee(),hI=Le();al.exports=pI?function(e,r,t){return dI.f(e,r,hI(1,t))}:function(e,r,t){return e[r]=t,e}});var y=a((TH,ul)=>{"use strict";var Zr=R(),mI=br(),gI=zr(),yI=N(),qI=Jr().f,bI=Ji(),Pr=K(),xI=V(),Or=ye(),ol=W();Qr();var wI=function(e){var r=function(t,n,i){if(this instanceof r){switch(arguments.length){case 0:return new e;case 1:return new e(t);case 2:return new e(t,n)}return new e(t,n,i)}return mI(e,this,arguments)};return r.prototype=e.prototype,r};ul.exports=function(e,r){var t=e.target,n=e.global,i=e.stat,o=e.proto,u=n?Zr:i?Zr[t]:Zr[t]&&Zr[t].prototype,s=n?Pr:Pr[t]||Or(Pr,t,{})[t],c=s.prototype,l,f,v,p,d,m,h,q,b;for(p in r)l=bI(n?p:t+(i?".":"#")+p,e.forced),f=!l&&u&&ol(u,p),m=s[p],f&&(e.dontCallGetSet?(b=qI(u,p),h=b&&b.value):h=u[p]),d=f&&h?h:r[p],!(!l&&!o&&typeof m==typeof d)&&(e.bind&&f?q=xI(d,Zr):e.wrap&&f?q=wI(d):o&&yI(d)?q=gI(d):q=d,(e.sham||d&&d.sham||m&&m.sham)&&Or(q,"sham",!0),Or(s,p,q),o&&(v=t+"Prototype",ol(Pr,v)||Or(Pr,v,{}),Or(Pr[v],p,d),e.real&&c&&(l||!c[p])&&Or(c,p,d)))}});var Ee=a((PH,sl)=>{"use strict";var SI=ge();sl.exports=Array.isArray||function(r){return SI(r)==="Array"}});var an=a((OH,ll)=>{"use strict";var EI=_(),TI=EI("toStringTag"),cl={};cl[TI]="z";ll.exports=String(cl)==="[object z]"});var et=a((IH,fl)=>{"use strict";var PI=an(),OI=N(),on=ge(),II=_(),CI=II("toStringTag"),kI=Object,RI=on(function(){return arguments}())==="Arguments",_I=function(e,r){try{return e[r]}catch{}};fl.exports=PI?on:function(e){var r,t,n;return e===void 0?"Undefined":e===null?"Null":typeof(t=_I(r=kI(e),CI))=="string"?t:RI?on(r):(n=on(r))==="Object"&&OI(r.callee)?"Arguments":n}});var ia=a((CH,vl)=>{"use strict";var AI=A(),NI=N(),na=Qr(),MI=AI(Function.toString);NI(na.inspectSource)||(na.inspectSource=function(e){return MI(e)});vl.exports=na.inspectSource});var tt=a((kH,gl)=>{"use strict";var jI=A(),LI=C(),pl=N(),$I=et(),DI=H(),FI=ia(),dl=function(){},hl=DI("Reflect","construct"),aa=/^\s*(?:class|function)\b/,BI=jI(aa.exec),GI=!aa.test(dl),rt=function(r){if(!pl(r))return!1;try{return hl(dl,[],r),!0}catch{return!1}},ml=function(r){if(!pl(r))return!1;switch($I(r)){case"AsyncFunction":case"GeneratorFunction":case"AsyncGeneratorFunction":return!1}try{return GI||!!BI(aa,FI(r))}catch{return!0}};ml.sham=!0;gl.exports=!hl||LI(function(){var e;return rt(rt.call)||!rt(Object)||!rt(function(){e=!0})||e})?ml:rt});var ql=a((RH,yl)=>{"use strict";var HI=Math.ceil,WI=Math.floor;yl.exports=Math.trunc||function(r){var t=+r;return(t>0?WI:HI)(t)}});var un=a((_H,bl)=>{"use strict";var UI=ql();bl.exports=function(e){var r=+e;return r!==r||r===0?0:UI(r)}});var oa=a((AH,xl)=>{"use strict";var KI=un(),VI=Math.max,YI=Math.min;xl.exports=function(e,r){var t=KI(e);return t<0?VI(t+r,0):YI(t,r)}});var ua=a((NH,wl)=>{"use strict";var zI=un(),QI=Math.min;wl.exports=function(e){var r=zI(e);return r>0?QI(r,9007199254740991):0}});var se=a((MH,Sl)=>{"use strict";var JI=ua();Sl.exports=function(e){return JI(e.length)}});var Ir=a((jH,El)=>{"use strict";var XI=G(),ZI=ee(),e0=Le();El.exports=function(e,r,t){XI?ZI.f(e,r,e0(0,t)):e[r]=t}});var Cr=a((LH,Tl)=>{"use strict";var r0=G(),t0=Ee(),n0=TypeError,i0=Object.getOwnPropertyDescriptor,a0=r0&&!function(){if(this!==void 0)return!0;try{Object.defineProperty([],"length",{writable:!1}).length=1}catch(e){return e instanceof TypeError}}();Tl.exports=a0?function(e,r){if(t0(e)&&!i0(e,"length").writable)throw new n0("Cannot set read only .length");return e.length=r}:function(e,r){return e.length=r}});var nt=a(($H,Pl)=>{"use strict";var o0=C(),u0=_(),s0=wr(),c0=u0("species");Pl.exports=function(e){return s0>=51||!o0(function(){var r=[],t=r.constructor={};return t[c0]=function(){return{foo:1}},r[e](Boolean).foo!==1})}});var er=a((DH,Ol)=>{"use strict";var l0=A();Ol.exports=l0([].slice)});var kl=a(()=>{"use strict";var f0=y(),Il=Ee(),v0=tt(),p0=L(),Cl=oa(),d0=se(),h0=Se(),m0=Ir(),g0=Cr(),y0=_(),q0=nt(),b0=er(),x0=q0("slice"),w0=y0("species"),sa=Array,S0=Math.max;f0({target:"Array",proto:!0,forced:!x0},{slice:function(r,t){var n=h0(this),i=d0(n),o=Cl(r,i),u=Cl(t===void 0?i:t,i),s,c,l;if(Il(n)&&(s=n.constructor,v0(s)&&(s===sa||Il(s.prototype))?s=void 0:p0(s)&&(s=s[w0],s===null&&(s=void 0)),s===sa||s===void 0))return b0(n,o,u);for(c=new(s===void 0?sa:s)(S0(u-o,0)),l=0;o<u;o++,l++)o in n&&m0(c,l,n[o]);return g0(c,l),c}})});var ie=a((GH,Rl)=>{"use strict";var E0=R(),T0=K();Rl.exports=function(e,r){var t=T0[e+"Prototype"],n=t&&t[r];if(n)return n;var i=E0[e],o=i&&i.prototype;return o&&o[r]}});var Al=a((HH,_l)=>{"use strict";kl();var P0=ie();_l.exports=P0("Array","slice")});var Ml=a((WH,Nl)=>{"use strict";var O0=B(),I0=Al(),ca=Array.prototype;Nl.exports=function(e){var r=e.slice;return e===ca||O0(ca,e)&&r===ca.slice?I0:r}});var Ll=a((UH,jl)=>{"use strict";var C0=Ml();jl.exports=C0});var Dl=a((KH,$l)=>{"use strict";var k0=Ll();$l.exports=k0});var Bl=a((VH,Fl)=>{"use strict";var R0=Dl();Fl.exports=R0});var la=a((YH,Gl)=>{"use strict";Gl.exports=Bl()});var kr=a((zH,Hl)=>{Hl.exports=la()});var De=a((QH,Wl)=>{"use strict";var _0=et(),A0=String;Wl.exports=function(e){if(_0(e)==="Symbol")throw new TypeError("Cannot convert a Symbol value to a string");return A0(e)}});var Yl=a((JH,Vl)=>{"use strict";var fa=A(),N0=un(),M0=De(),j0=Je(),L0=fa("".charAt),Ul=fa("".charCodeAt),$0=fa("".slice),Kl=function(e){return function(r,t){var n=M0(j0(r)),i=N0(t),o=n.length,u,s;return i<0||i>=o?e?"":void 0:(u=Ul(n,i),u<55296||u>56319||i+1===o||(s=Ul(n,i+1))<56320||s>57343?e?L0(n,i):u:e?$0(n,i,i+2):(u-55296<<10)+(s-56320)+65536)}};Vl.exports={codeAt:Kl(!1),charAt:Kl(!0)}});var Jl=a((XH,Ql)=>{"use strict";var D0=R(),F0=N(),zl=D0.WeakMap;Ql.exports=F0(zl)&&/native code/.test(String(zl))});var it=a((ZH,Zl)=>{"use strict";var B0=Ze(),G0=Er(),Xl=B0("keys");Zl.exports=function(e){return Xl[e]||(Xl[e]=G0(e))}});var Rr=a((eW,ef)=>{"use strict";ef.exports={}});var Fe=a((rW,nf)=>{"use strict";var H0=Jl(),tf=R(),W0=L(),U0=ye(),va=W(),pa=Qr(),K0=it(),V0=Rr(),rf="Object already initialized",da=tf.TypeError,Y0=tf.WeakMap,sn,at,cn,z0=function(e){return cn(e)?at(e):sn(e,{})},Q0=function(e){return function(r){var t;if(!W0(r)||(t=at(r)).type!==e)throw new da("Incompatible receiver, "+e+" required");return t}};H0||pa.state?(pe=pa.state||(pa.state=new Y0),pe.get=pe.get,pe.has=pe.has,pe.set=pe.set,sn=function(e,r){if(pe.has(e))throw new da(rf);return r.facade=e,pe.set(e,r),r},at=function(e){return pe.get(e)||{}},cn=function(e){return pe.has(e)}):(rr=K0("state"),V0[rr]=!0,sn=function(e,r){if(va(e,rr))throw new da(rf);return r.facade=e,U0(e,rr,r),r},at=function(e){return va(e,rr)?e[rr]:{}},cn=function(e){return va(e,rr)});var pe,rr;nf.exports={set:sn,get:at,has:cn,enforce:z0,getterFor:Q0}});var uf=a((tW,of)=>{"use strict";var ha=G(),J0=W(),af=Function.prototype,X0=ha&&Object.getOwnPropertyDescriptor,ma=J0(af,"name"),Z0=ma&&function(){}.name==="something",eC=ma&&(!ha||ha&&X0(af,"name").configurable);of.exports={EXISTS:ma,PROPER:Z0,CONFIGURABLE:eC}});var ga=a((nW,cf)=>{"use strict";var rC=Se(),tC=oa(),nC=se(),sf=function(e){return function(r,t,n){var i=rC(r),o=nC(i);if(o===0)return!e&&-1;var u=tC(n,o),s;if(e&&t!==t){for(;o>u;)if(s=i[u++],s!==s)return!0}else for(;o>u;u++)if((e||u in i)&&i[u]===t)return e||u||0;return!e&&-1}};cf.exports={includes:sf(!0),indexOf:sf(!1)}});var qa=a((iW,ff)=>{"use strict";var iC=A(),ya=W(),aC=Se(),oC=ga().indexOf,uC=Rr(),lf=iC([].push);ff.exports=function(e,r){var t=aC(e),n=0,i=[],o;for(o in t)!ya(uC,o)&&ya(t,o)&&lf(i,o);for(;r.length>n;)ya(t,o=r[n++])&&(~oC(i,o)||lf(i,o));return i}});var ln=a((aW,vf)=>{"use strict";vf.exports=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"]});var fn=a((oW,pf)=>{"use strict";var sC=qa(),cC=ln();pf.exports=Object.keys||function(r){return sC(r,cC)}});var ba=a(df=>{"use strict";var lC=G(),fC=Xi(),vC=ee(),pC=Q(),dC=Se(),hC=fn();df.f=lC&&!fC?Object.defineProperties:function(r,t){pC(r);for(var n=dC(t),i=hC(t),o=i.length,u=0,s;o>u;)vC.f(r,s=i[u++],n[s]);return r}});var xa=a((sW,hf)=>{"use strict";var mC=H();hf.exports=mC("document","documentElement")});var Be=a((cW,wf)=>{"use strict";var gC=Q(),yC=ba(),mf=ln(),qC=Rr(),bC=xa(),xC=tn(),wC=it(),gf=">",yf="<",Sa="prototype",Ea="script",bf=wC("IE_PROTO"),wa=function(){},xf=function(e){return yf+Ea+gf+e+yf+"/"+Ea+gf},qf=function(e){e.write(xf("")),e.close();var r=e.parentWindow.Object;return e=null,r},SC=function(){var e=xC("iframe"),r="java"+Ea+":",t;return e.style.display="none",bC.appendChild(e),e.src=String(r),t=e.contentWindow.document,t.open(),t.write(xf("document.F=Object")),t.close(),t.F},vn,pn=function(){try{vn=new ActiveXObject("htmlfile")}catch{}pn=typeof document<"u"?document.domain&&vn?qf(vn):SC():qf(vn);for(var e=mf.length;e--;)delete pn[Sa][mf[e]];return pn()};qC[bf]=!0;wf.exports=Object.create||function(r,t){var n;return r!==null?(wa[Sa]=gC(r),n=new wa,wa[Sa]=null,n[bf]=r):n=pn(),t===void 0?n:yC.f(n,t)}});var Ta=a((lW,Sf)=>{"use strict";var EC=C();Sf.exports=!EC(function(){function e(){}return e.prototype.constructor=null,Object.getPrototypeOf(new e)!==e.prototype})});var ot=a((fW,Tf)=>{"use strict";var TC=W(),PC=N(),OC=Z(),IC=it(),CC=Ta(),Ef=IC("IE_PROTO"),Pa=Object,kC=Pa.prototype;Tf.exports=CC?Pa.getPrototypeOf:function(e){var r=OC(e);if(TC(r,Ef))return r[Ef];var t=r.constructor;return PC(t)&&r instanceof t?t.prototype:r instanceof Pa?kC:null}});var Te=a((vW,Pf)=>{"use strict";var RC=ye();Pf.exports=function(e,r,t,n){return n&&n.enumerable?e[r]=t:RC(e,r,t),e}});var ka=a((pW,Cf)=>{"use strict";var _C=C(),AC=N(),NC=L(),MC=Be(),Of=ot(),jC=Te(),LC=_(),$C=J(),Ca=LC("iterator"),If=!1,Pe,Oa,Ia;[].keys&&(Ia=[].keys(),"next"in Ia?(Oa=Of(Of(Ia)),Oa!==Object.prototype&&(Pe=Oa)):If=!0);var DC=!NC(Pe)||_C(function(){var e={};return Pe[Ca].call(e)!==e});DC?Pe={}:$C&&(Pe=MC(Pe));AC(Pe[Ca])||jC(Pe,Ca,function(){return this});Cf.exports={IteratorPrototype:Pe,BUGGY_SAFARI_ITERATORS:If}});var Rf=a((dW,kf)=>{"use strict";var FC=an(),BC=et();kf.exports=FC?{}.toString:function(){return"[object "+BC(this)+"]"}});var Oe=a((hW,Af)=>{"use strict";var GC=an(),HC=ee().f,WC=ye(),UC=W(),KC=Rf(),VC=_(),_f=VC("toStringTag");Af.exports=function(e,r,t,n){var i=t?e:e&&e.prototype;i&&(UC(i,_f)||HC(i,_f,{configurable:!0,value:r}),n&&!GC&&WC(i,"toString",KC))}});var tr=a((mW,Nf)=>{"use strict";Nf.exports={}});var jf=a((gW,Mf)=>{"use strict";var YC=ka().IteratorPrototype,zC=Be(),QC=Le(),JC=Oe(),XC=tr(),ZC=function(){return this};Mf.exports=function(e,r,t,n){var i=r+" Iterator";return e.prototype=zC(YC,{next:QC(+!n,t)}),JC(e,i,!1,!0),XC[i]=ZC,e}});var $f=a((yW,Lf)=>{"use strict";var ek=A(),rk=D();Lf.exports=function(e,r,t){try{return ek(rk(Object.getOwnPropertyDescriptor(e,r)[t]))}catch{}}});var Ff=a((qW,Df)=>{"use strict";var tk=L();Df.exports=function(e){return tk(e)||e===null}});var Gf=a((bW,Bf)=>{"use strict";var nk=Ff(),ik=String,ak=TypeError;Bf.exports=function(e){if(nk(e))return e;throw new ak("Can't set "+ik(e)+" as a prototype")}});var ut=a((xW,Hf)=>{"use strict";var ok=$f(),uk=L(),sk=Je(),ck=Gf();Hf.exports=Object.setPrototypeOf||("__proto__"in{}?function(){var e=!1,r={},t;try{t=ok(Object.prototype,"__proto__","set"),t(r,[]),e=r instanceof Array}catch{}return function(i,o){return sk(i),ck(o),uk(i)&&(e?t(i,o):i.__proto__=o),i}}():void 0)});var mn=a((wW,Zf)=>{"use strict";var lk=y(),fk=F(),dn=J(),Jf=uf(),vk=N(),pk=jf(),Wf=ot(),Uf=ut(),dk=Oe(),hk=ye(),Ra=Te(),mk=_(),Kf=tr(),Xf=ka(),gk=Jf.PROPER,yk=Jf.CONFIGURABLE,Vf=Xf.IteratorPrototype,hn=Xf.BUGGY_SAFARI_ITERATORS,st=mk("iterator"),Yf="keys",ct="values",zf="entries",Qf=function(){return this};Zf.exports=function(e,r,t,n,i,o,u){pk(t,r,n);var s=function(b){if(b===i&&p)return p;if(!hn&&b&&b in f)return f[b];switch(b){case Yf:return function(){return new t(this,b)};case ct:return function(){return new t(this,b)};case zf:return function(){return new t(this,b)}}return function(){return new t(this)}},c=r+" Iterator",l=!1,f=e.prototype,v=f[st]||f["@@iterator"]||i&&f[i],p=!hn&&v||s(i),d=r==="Array"&&f.entries||v,m,h,q;if(d&&(m=Wf(d.call(new e)),m!==Object.prototype&&m.next&&(!dn&&Wf(m)!==Vf&&(Uf?Uf(m,Vf):vk(m[st])||Ra(m,st,Qf)),dk(m,c,!0,!0),dn&&(Kf[c]=Qf))),gk&&i===ct&&v&&v.name!==ct&&(!dn&&yk?hk(f,"name",ct):(l=!0,p=function(){return fk(v,this)})),i)if(h={values:s(ct),keys:o?p:s(Yf),entries:s(zf)},u)for(q in h)(hn||l||!(q in f))&&Ra(f,q,h[q]);else lk({target:r,proto:!0,forced:hn||l},h);return(!dn||u)&&f[st]!==p&&Ra(f,st,p,{name:i}),Kf[r]=p,h}});var gn=a((SW,ev)=>{"use strict";ev.exports=function(e,r){return{value:e,done:r}}});var nr=a(()=>{"use strict";var qk=Yl().charAt,bk=De(),tv=Fe(),xk=mn(),rv=gn(),nv="String Iterator",wk=tv.set,Sk=tv.getterFor(nv);xk(String,"String",function(e){wk(this,{type:nv,string:bk(e),index:0})},function(){var r=Sk(this),t=r.string,n=r.index,i;return n>=t.length?rv(void 0,!0):(i=qk(t,n),r.index+=i.length,rv(i,!1))})});var _a=a((PW,av)=>{"use strict";var Ek=F(),iv=Q(),Tk=en();av.exports=function(e,r,t){var n,i;iv(e);try{if(n=Tk(e,"return"),!n){if(r==="throw")throw t;return t}n=Ek(n,e)}catch(o){i=!0,n=o}if(r==="throw")throw t;if(i)throw n;return iv(n),t}});var uv=a((OW,ov)=>{"use strict";var Pk=Q(),Ok=_a();ov.exports=function(e,r,t,n){try{return n?r(Pk(t)[0],t[1]):r(t)}catch(i){Ok(e,"throw",i)}}});var Aa=a((IW,sv)=>{"use strict";var Ik=_(),Ck=tr(),kk=Ik("iterator"),Rk=Array.prototype;sv.exports=function(e){return e!==void 0&&(Ck.Array===e||Rk[kk]===e)}});var lt=a((CW,lv)=>{"use strict";var _k=et(),cv=en(),Ak=Qe(),Nk=tr(),Mk=_(),jk=Mk("iterator");lv.exports=function(e){if(!Ak(e))return cv(e,jk)||cv(e,"@@iterator")||Nk[_k(e)]}});var yn=a((kW,fv)=>{"use strict";var Lk=F(),$k=D(),Dk=Q(),Fk=$e(),Bk=lt(),Gk=TypeError;fv.exports=function(e,r){var t=arguments.length<2?Bk(e):r;if($k(t))return Dk(Lk(t,e));throw new Gk(Fk(e)+" is not iterable")}});var hv=a((RW,dv)=>{"use strict";var Hk=V(),Wk=F(),Uk=Z(),Kk=uv(),Vk=Aa(),Yk=tt(),zk=se(),vv=Ir(),Qk=Cr(),Jk=yn(),Xk=lt(),pv=Array;dv.exports=function(r){var t=Uk(r),n=Yk(this),i=arguments.length,o=i>1?arguments[1]:void 0,u=o!==void 0;u&&(o=Hk(o,i>2?arguments[2]:void 0));var s=Xk(t),c=0,l,f,v,p,d,m;if(s&&!(this===pv&&Vk(s)))for(f=n?new this:[],p=Jk(t,s),d=p.next;!(v=Wk(d,p)).done;c++)m=u?Kk(p,o,[v.value,c],!0):v.value,vv(f,c,m);else for(l=zk(t),f=n?new this(l):pv(l);l>c;c++)m=u?o(t[c],c):t[c],vv(f,c,m);return Qk(f,c),f}});var Ma=a((_W,qv)=>{"use strict";var Zk=_(),gv=Zk("iterator"),yv=!1;try{mv=0,Na={next:function(){return{done:!!mv++}},return:function(){yv=!0}},Na[gv]=function(){return this},Array.from(Na,function(){throw 2})}catch{}var mv,Na;qv.exports=function(e,r){try{if(!r&&!yv)return!1}catch{return!1}var t=!1;try{var n={};n[gv]=function(){return{next:function(){return{done:t=!0}}}},e(n)}catch{}return t}});var bv=a(()=>{"use strict";var eR=y(),rR=hv(),tR=Ma(),nR=!tR(function(e){Array.from(e)});eR({target:"Array",stat:!0,forced:nR},{from:rR})});var wv=a((MW,xv)=>{"use strict";nr();bv();var iR=K();xv.exports=iR.Array.from});var Ev=a((jW,Sv)=>{"use strict";var aR=wv();Sv.exports=aR});var Pv=a((LW,Tv)=>{"use strict";var oR=Ev();Tv.exports=oR});var Iv=a(($W,Ov)=>{"use strict";var uR=Pv();Ov.exports=uR});var ja=a((DW,Cv)=>{"use strict";Cv.exports=Iv()});var qn=a((FW,kv)=>{kv.exports=ja()});var ft=a((BW,Rv)=>{"use strict";var sR=TypeError,cR=9007199254740991;Rv.exports=function(e){if(e>cR)throw sR("Maximum allowed index exceeded");return e}});var Mv=a((GW,Nv)=>{"use strict";var _v=Ee(),lR=tt(),fR=L(),vR=_(),pR=vR("species"),Av=Array;Nv.exports=function(e){var r;return _v(e)&&(r=e.constructor,lR(r)&&(r===Av||_v(r.prototype))?r=void 0:fR(r)&&(r=r[pR],r===null&&(r=void 0))),r===void 0?Av:r}});var bn=a((HW,jv)=>{"use strict";var dR=Mv();jv.exports=function(e,r){return new(dR(e))(r===0?0:r)}});var La=a(()=>{"use strict";var hR=y(),mR=C(),gR=Ee(),yR=L(),qR=Z(),bR=se(),Lv=ft(),$v=Ir(),xR=Cr(),wR=bn(),SR=nt(),ER=_(),TR=wr(),Dv=ER("isConcatSpreadable"),PR=TR>=51||!mR(function(){var e=[];return e[Dv]=!1,e.concat()[0]!==e}),OR=function(e){if(!yR(e))return!1;var r=e[Dv];return r!==void 0?!!r:gR(e)},IR=!PR||!SR("concat");hR({target:"Array",proto:!0,arity:1,forced:IR},{concat:function(r){var t=qR(this),n=wR(t,0),i=0,o,u,s,c,l;for(o=-1,s=arguments.length;o<s;o++)if(l=o===-1?t:arguments[o],OR(l))for(c=bR(l),Lv(i+c),u=0;u<c;u++,i++)u in l&&$v(n,i,l[u]);else Lv(i+1),$v(n,i++,l);return xR(n,i),n}})});var vt=a(()=>{});var pt=a(Fv=>{"use strict";var CR=qa(),kR=ln(),RR=kR.concat("length","prototype");Fv.f=Object.getOwnPropertyNames||function(r){return CR(r,RR)}});var $a=a((zW,Hv)=>{"use strict";var _R=ge(),AR=Se(),Bv=pt().f,NR=er(),Gv=typeof window=="object"&&window&&Object.getOwnPropertyNames?Object.getOwnPropertyNames(window):[],MR=function(e){try{return Bv(e)}catch{return NR(Gv)}};Hv.exports.f=function(r){return Gv&&_R(r)==="Window"?MR(r):Bv(AR(r))}});var xn=a(Wv=>{"use strict";Wv.f=Object.getOwnPropertySymbols});var wn=a((JW,Uv)=>{"use strict";var jR=ee();Uv.exports=function(e,r,t){return jR.f(e,r,t)}});var _r=a(Kv=>{"use strict";var LR=_();Kv.f=LR});var M=a((ZW,Yv)=>{"use strict";var Vv=K(),$R=W(),DR=_r(),FR=ee().f;Yv.exports=function(e){var r=Vv.Symbol||(Vv.Symbol={});$R(r,e)||FR(r,e,{value:DR.f(e)})}});var Da=a((e5,zv)=>{"use strict";var BR=F(),GR=H(),HR=_(),WR=Te();zv.exports=function(){var e=GR("Symbol"),r=e&&e.prototype,t=r&&r.valueOf,n=HR("toPrimitive");r&&!r[n]&&WR(r,n,function(i){return BR(t,this)},{arity:1})}});var dt=a((r5,Jv)=>{"use strict";var UR=V(),KR=Xt(),VR=Z(),YR=se(),Qv=bn(),Fa=Ir(),Ge=function(e){var r=e===1,t=e===2,n=e===3,i=e===4,o=e===6,u=e===7,s=e===5||o;return function(c,l,f){for(var v=VR(c),p=KR(v),d=YR(p),m=UR(l,f),h=0,q=0,b=r?Qv(c,d):t||u?Qv(c,0):void 0,x,k;d>h;h++)if((s||h in p)&&(x=p[h],k=m(x,h,v),e))if(r)Fa(b,h,k);else if(k)switch(e){case 3:return!0;case 5:return x;case 6:return h;case 2:Fa(b,q++,x)}else switch(e){case 4:return!1;case 7:Fa(b,q++,x)}return o?-1:n||i?i:b}};Jv.exports={forEach:Ge(0),map:Ge(1),filter:Ge(2),some:Ge(3),every:Ge(4),find:Ge(5),findIndex:Ge(6),filterReject:Ge(7)}});var dp=a(()=>{"use strict";var Sn=y(),gt=R(),za=F(),zR=A(),QR=J(),Ar=G(),Nr=Xe(),JR=C(),U=W(),XR=B(),Wa=Q(),En=Se(),Qa=rn(),ZR=De(),Ua=Le(),Mr=Be(),ep=fn(),e_=pt(),rp=$a(),r_=xn(),tp=Jr(),np=ee(),t_=ba(),ip=Di(),Ba=Te(),n_=wn(),Ja=Ze(),i_=it(),ap=Rr(),Xv=Er(),a_=_(),o_=_r(),u_=M(),s_=Da(),c_=Oe(),op=Fe(),Tn=dt().forEach,re=i_("hidden"),Pn="Symbol",mt="prototype",l_=op.set,Zv=op.getterFor(Pn),ce=Object[mt],ir=gt.Symbol,ht=ir&&ir[mt],f_=gt.RangeError,v_=gt.TypeError,Ga=gt.QObject,up=tp.f,ar=np.f,sp=rp.f,p_=ip.f,cp=zR([].push),Ie=Ja("symbols"),yt=Ja("op-symbols"),d_=Ja("wks"),Ka=!Ga||!Ga[mt]||!Ga[mt].findChild,lp=function(e,r,t){var n=up(ce,r);n&&delete ce[r],ar(e,r,t),n&&e!==ce&&ar(ce,r,n)},Va=Ar&&JR(function(){return Mr(ar({},"a",{get:function(){return ar(this,"a",{value:7}).a}})).a!==7})?lp:ar,Ha=function(e,r){var t=Ie[e]=Mr(ht);return l_(t,{type:Pn,tag:e,description:r}),Ar||(t.description=r),t},On=function(r,t,n){r===ce&&On(yt,t,n),Wa(r);var i=Qa(t);return Wa(n),U(Ie,i)?(n.enumerable?(U(r,re)&&r[re][i]&&(r[re][i]=!1),n=Mr(n,{enumerable:Ua(0,!1)})):(U(r,re)||ar(r,re,Ua(1,Mr(null))),r[re][i]=!0),Va(r,i,n)):ar(r,i,n)},Xa=function(r,t){Wa(r);var n=En(t),i=ep(n).concat(pp(n));return Tn(i,function(o){(!Ar||za(Ya,n,o))&&On(r,o,n[o])}),r},h_=function(r,t){return t===void 0?Mr(r):Xa(Mr(r),t)},Ya=function(r){var t=Qa(r),n=za(p_,this,t);return this===ce&&U(Ie,t)&&!U(yt,t)?!1:n||!U(this,t)||!U(Ie,t)||U(this,re)&&this[re][t]?n:!0},fp=function(r,t){var n=En(r),i=Qa(t);if(!(n===ce&&U(Ie,i)&&!U(yt,i))){var o=up(n,i);return o&&U(Ie,i)&&!(U(n,re)&&n[re][i])&&(o.enumerable=!0),o}},vp=function(r){var t=sp(En(r)),n=[];return Tn(t,function(i){!U(Ie,i)&&!U(ap,i)&&cp(n,i)}),n},pp=function(e){var r=e===ce,t=sp(r?yt:En(e)),n=[];return Tn(t,function(i){U(Ie,i)&&(!r||U(ce,i))&&cp(n,Ie[i])}),n};Nr||(ir=function(){if(XR(ht,this))throw new v_("Symbol is not a constructor");var r=!arguments.length||arguments[0]===void 0?void 0:ZR(arguments[0]),t=Xv(r),n=function(i){var o=this===void 0?gt:this;o===ce&&za(n,yt,i),U(o,re)&&U(o[re],t)&&(o[re][t]=!1);var u=Ua(1,i);try{Va(o,t,u)}catch(s){if(!(s instanceof f_))throw s;lp(o,t,u)}};return Ar&&Ka&&Va(ce,t,{configurable:!0,set:n}),Ha(t,r)},ht=ir[mt],Ba(ht,"toString",function(){return Zv(this).tag}),Ba(ir,"withoutSetter",function(e){return Ha(Xv(e),e)}),ip.f=Ya,np.f=On,t_.f=Xa,tp.f=fp,e_.f=rp.f=vp,r_.f=pp,o_.f=function(e){return Ha(a_(e),e)},Ar&&(n_(ht,"description",{configurable:!0,get:function(){return Zv(this).description}}),QR||Ba(ce,"propertyIsEnumerable",Ya,{unsafe:!0})));Sn({global:!0,constructor:!0,wrap:!0,forced:!Nr,sham:!Nr},{Symbol:ir});Tn(ep(d_),function(e){u_(e)});Sn({target:Pn,stat:!0,forced:!Nr},{useSetter:function(){Ka=!0},useSimple:function(){Ka=!1}});Sn({target:"Object",stat:!0,forced:!Nr,sham:!Ar},{create:h_,defineProperty:On,defineProperties:Xa,getOwnPropertyDescriptor:fp});Sn({target:"Object",stat:!0,forced:!Nr},{getOwnPropertyNames:vp});s_();c_(ir,Pn);ap[re]=!0});var Za=a((i5,hp)=>{"use strict";var m_=Xe();hp.exports=m_&&!!Symbol.for&&!!Symbol.keyFor});var gp=a(()=>{"use strict";var g_=y(),y_=H(),q_=W(),b_=De(),mp=Ze(),x_=Za(),eo=mp("string-to-symbol-registry"),w_=mp("symbol-to-string-registry");g_({target:"Symbol",stat:!0,forced:!x_},{for:function(e){var r=b_(e);if(q_(eo,r))return eo[r];var t=y_("Symbol")(r);return eo[r]=t,w_[t]=r,t}})});var qp=a(()=>{"use strict";var S_=y(),E_=W(),T_=Sr(),P_=$e(),O_=Ze(),I_=Za(),yp=O_("symbol-to-string-registry");S_({target:"Symbol",stat:!0,forced:!I_},{keyFor:function(r){if(!T_(r))throw new TypeError(P_(r)+" is not a symbol");if(E_(yp,r))return yp[r]}})});var xp=a((c5,bp)=>{"use strict";var C_=L(),k_=Fe().get;bp.exports=function(r){if(!C_(r))return!1;var t=k_(r);return!!t&&t.type==="RawJSON"}});var Pp=a((l5,Tp)=>{"use strict";var ro=A(),R_=W(),In=SyntaxError,__=parseInt,A_=String.fromCharCode,N_=ro("".charAt),wp=ro("".slice),Sp=ro(/./.exec),Ep={'\\"':'"',"\\\\":"\\","\\/":"/","\\b":"\b","\\f":"\f","\\n":`
`,"\\r":"\r","\\t":"	"},M_=/^[\da-f]{4}$/i,j_=/^[\u0000-\u001F]$/;Tp.exports=function(e,r){for(var t=!0,n="";r<e.length;){var i=N_(e,r);if(i==="\\"){var o=wp(e,r,r+2);if(R_(Ep,o))n+=Ep[o],r+=2;else if(o==="\\u"){r+=2;var u=wp(e,r,r+4);if(!Sp(M_,u))throw new In("Bad Unicode escape at: "+r);n+=A_(__(u,16)),r+=4}else throw new In('Unknown escape sequence: "'+o+'"')}else if(i==='"'){t=!1,r++;break}else{if(Sp(j_,i))throw new In("Bad control character in string literal at: "+r);n+=i,r++}}if(t)throw new In("Unterminated string at: "+r);return{value:n,end:r}}});var Ip=a((f5,Op)=>{"use strict";var L_=C();Op.exports=!L_(function(){var e="9007199254740993",r=JSON.rawJSON(e);return!JSON.isRawJSON(r)||JSON.stringify(r)!==e})});var Gp=a(()=>{"use strict";var $_=y(),jp=H(),D_=br(),Lp=F(),or=A(),$p=C(),Cp=Ee(),kn=N(),F_=xp(),kp=Sr(),Rp=ge(),B_=De(),G_=er(),H_=Pp(),W_=Er(),U_=Xe(),to=Ip(),Dp=String,He=jp("JSON","stringify"),Cn=or(/./.exec),io=or("".charAt),K_=or("".charCodeAt),V_=or("".replace),no=or("".slice),ao=or([].push),Y_=or(1.1.toString),z_=/[\uD800-\uDFFF]/g,_p=/^[\uD800-\uDBFF]$/,Ap=/^[\uDC00-\uDFFF]$/,oo=W_(),Np=oo.length,Fp=!U_||$p(function(){var e=jp("Symbol")("stringify detection");return He([e])!=="[null]"||He({a:e})!=="{}"||He(Object(e))!=="{}"}),Mp=$p(function(){return He("\uDF06\uD834")!=='"\\udf06\\ud834"'||He("\uDEAD")!=='"\\udead"'}),Q_=Fp?function(e,r){var t=G_(arguments),n=Bp(r);if(!(!kn(n)&&(e===void 0||kp(e))))return t[1]=function(i,o){if(kn(n)&&(o=Lp(n,this,Dp(i),o)),!kp(o))return o},D_(He,null,t)}:He,J_=function(e,r,t){var n=io(t,r-1),i=io(t,r+1);return Cn(_p,e)&&!Cn(Ap,i)||Cn(Ap,e)&&!Cn(_p,n)?"\\u"+Y_(K_(e,0),16):e},Bp=function(e){if(kn(e))return e;if(Cp(e)){for(var r=e.length,t=[],n=0;n<r;n++){var i=e[n];typeof i=="string"?ao(t,i):(typeof i=="number"||Rp(i)==="Number"||Rp(i)==="String")&&ao(t,B_(i))}var o=t.length,u=!0;return function(s,c){if(u)return u=!1,c;if(Cp(this))return c;for(var l=0;l<o;l++)if(t[l]===s)return c}}};He&&$_({target:"JSON",stat:!0,arity:3,forced:Fp||Mp||!to},{stringify:function(r,t,n){var i=Bp(t),o=[],u=Q_(r,function(d,m){var h=kn(i)?Lp(i,this,Dp(d),m):m;return!to&&F_(h)?oo+(ao(o,h.rawJSON)-1):h},n);if(typeof u!="string"||(Mp&&(u=V_(u,z_,J_)),to))return u;for(var s="",c=u.length,l=0;l<c;l++){var f=io(u,l);if(f==='"'){var v=H_(u,++l).end-1,p=no(u,l,v);s+=no(p,0,Np)===oo?o[no(p,Np)]:'"'+p+'"',l=v}else s+=f}return s}})});var Wp=a(()=>{"use strict";var X_=y(),Z_=Xe(),e1=C(),Hp=xn(),r1=Z(),t1=!Z_||e1(function(){Hp.f(1)});X_({target:"Object",stat:!0,forced:t1},{getOwnPropertySymbols:function(r){var t=Hp.f;return t?t(r1(r)):[]}})});var Up=a(()=>{"use strict";dp();gp();qp();Gp();Wp()});var uo=a(()=>{"use strict";var n1=M();n1("asyncDispose")});var so=a(()=>{"use strict";var i1=M();i1("asyncIterator")});var Kp=a(()=>{});var co=a(()=>{"use strict";var a1=M();a1("dispose")});var Vp=a(()=>{"use strict";var o1=M();o1("hasInstance")});var Yp=a(()=>{"use strict";var u1=M();u1("isConcatSpreadable")});var lo=a(()=>{"use strict";var s1=M();s1("iterator")});var zp=a(()=>{"use strict";var c1=M();c1("match")});var Qp=a(()=>{"use strict";var l1=M();l1("matchAll")});var Jp=a(()=>{"use strict";var f1=M();f1("replace")});var Xp=a(()=>{"use strict";var v1=M();v1("search")});var Zp=a(()=>{"use strict";var p1=M();p1("species")});var ed=a(()=>{"use strict";var d1=M();d1("split")});var fo=a(()=>{"use strict";var h1=M(),m1=Da();h1("toPrimitive");m1()});var rd=a(()=>{"use strict";var g1=H(),y1=M(),q1=Oe();y1("toStringTag");q1(g1("Symbol"),"Symbol")});var td=a(()=>{"use strict";var b1=M();b1("unscopables")});var nd=a(()=>{"use strict";var x1=R(),w1=Oe();w1(x1.JSON,"JSON",!0)});var id=a(()=>{});var ad=a(()=>{});var ud=a((tU,od)=>{"use strict";La();vt();Up();uo();so();Kp();co();Vp();Yp();lo();zp();Qp();Jp();Xp();Zp();ed();fo();rd();td();nd();id();ad();var S1=K();od.exports=S1.Symbol});var vo=a((nU,sd)=>{"use strict";sd.exports=function(){}});var ur=a((iU,pd)=>{"use strict";var E1=Se(),po=vo(),cd=tr(),fd=Fe(),T1=ee().f,P1=mn(),Rn=gn(),O1=J(),I1=G(),vd="Array Iterator",C1=fd.set,k1=fd.getterFor(vd);pd.exports=P1(Array,"Array",function(e,r){C1(this,{type:vd,target:E1(e),index:0,kind:r})},function(){var e=k1(this),r=e.target,t=e.index++;if(!r||t>=r.length)return e.target=null,Rn(void 0,!0);switch(e.kind){case"keys":return Rn(t,!1);case"values":return Rn(r[t],!1)}return Rn([t,r[t]],!1)},"values");var ld=cd.Arguments=cd.Array;po("keys");po("values");po("entries");if(!O1&&I1&&ld.name!=="values")try{T1(ld,"name",{value:"values"})}catch{}});var hd=a((aU,dd)=>{"use strict";dd.exports={CSSRuleList:0,CSSStyleDeclaration:0,CSSValueList:0,ClientRectList:0,DOMRectList:0,DOMStringList:0,DOMTokenList:1,DataTransferItemList:0,FileList:0,HTMLAllCollection:0,HTMLCollection:0,HTMLFormElement:0,HTMLSelectElement:0,MediaList:0,MimeTypeArray:0,NamedNodeMap:0,NodeList:1,PaintRequestList:0,Plugin:0,PluginArray:0,SVGLengthList:0,SVGNumberList:0,SVGPathSegList:0,SVGPointList:0,SVGStringList:0,SVGTransformList:0,SourceBufferList:0,StyleSheetList:0,TextTrackCueList:0,TextTrackList:0,TouchList:0}});var sr=a(()=>{"use strict";ur();var R1=hd(),_1=R(),A1=Oe(),md=tr();for(_n in R1)A1(_1[_n],_n),md[_n]=md.Array;var _n});var yd=a((sU,gd)=>{"use strict";var N1=ud();sr();gd.exports=N1});var xd=a(()=>{"use strict";var M1=_(),j1=ee().f,qd=M1("metadata"),bd=Function.prototype;bd[qd]===void 0&&j1(bd,qd,{value:null})});var wd=a(()=>{"use strict";uo()});var Sd=a(()=>{"use strict";co()});var Ed=a(()=>{"use strict";var L1=M();L1("metadata")});var Pd=a((gU,Td)=>{"use strict";var $1=yd();xd();wd();Sd();Ed();Td.exports=$1});var mo=a((yU,Od)=>{"use strict";var D1=H(),F1=A(),ho=D1("Symbol"),B1=ho.keyFor,G1=F1(ho.prototype.valueOf);Od.exports=ho.isRegisteredSymbol||function(r){try{return B1(G1(r))!==void 0}catch{return!1}}});var Id=a(()=>{"use strict";var H1=y(),W1=mo();H1({target:"Symbol",stat:!0},{isRegisteredSymbol:W1})});var qo=a((xU,Nd)=>{"use strict";var U1=Ze(),_d=H(),K1=A(),V1=Sr(),Y1=_(),Nn=_d("Symbol"),Cd=Nn.isWellKnownSymbol,Ad=_d("Object","getOwnPropertyNames"),z1=K1(Nn.prototype.valueOf),kd=U1("wks");for(An=0,go=Ad(Nn),Rd=go.length;An<Rd;An++)try{yo=go[An],V1(Nn[yo])&&Y1(yo)}catch{}var yo,An,go,Rd;Nd.exports=function(r){if(Cd&&Cd(r))return!0;try{for(var t=z1(r),n=0,i=Ad(kd),o=i.length;n<o;n++)if(kd[i[n]]==t)return!0}catch{}return!1}});var Md=a(()=>{"use strict";var Q1=y(),J1=qo();Q1({target:"Symbol",stat:!0,forced:!0},{isWellKnownSymbol:J1})});var jd=a(()=>{"use strict";var X1=M();X1("customMatcher")});var Ld=a(()=>{"use strict";var Z1=M();Z1("observable")});var $d=a(()=>{"use strict";var eA=y(),rA=mo();eA({target:"Symbol",stat:!0,name:"isRegisteredSymbol"},{isRegistered:rA})});var Dd=a(()=>{"use strict";var tA=y(),nA=qo();tA({target:"Symbol",stat:!0,name:"isWellKnownSymbol",forced:!0},{isWellKnown:nA})});var Fd=a(()=>{"use strict";var iA=M();iA("matcher")});var Bd=a(()=>{"use strict";var aA=M();aA("metadataKey")});var Gd=a(()=>{"use strict";var oA=M();oA("patternMatch")});var Hd=a(()=>{"use strict";var uA=M();uA("replaceAll")});var Ud=a((FU,Wd)=>{"use strict";var sA=Pd();Id();Md();jd();Ld();$d();Dd();Fd();Bd();Gd();Hd();Wd.exports=sA});var qe=a((BU,Kd)=>{"use strict";Kd.exports=Ud()});var Mn=a((GU,Vd)=>{Vd.exports=qe()});var zd=a((HU,Yd)=>{"use strict";ur();nr();var cA=lt();Yd.exports=cA});var Jd=a((WU,Qd)=>{"use strict";var lA=zd();sr();Qd.exports=lA});var Zd=a((UU,Xd)=>{"use strict";var fA=Jd();Xd.exports=fA});var rh=a((KU,eh)=>{"use strict";var vA=Zd();eh.exports=vA});var bo=a((VU,th)=>{"use strict";th.exports=rh()});var jn=a((YU,nh)=>{nh.exports=bo()});var ah=a((zU,ih)=>{"use strict";ur();nr();var pA=yn();ih.exports=pA});var uh=a((QU,oh)=>{"use strict";var dA=ah();sr();oh.exports=dA});var ch=a((JU,sh)=>{"use strict";var hA=uh();sh.exports=hA});var fh=a((XU,lh)=>{"use strict";var mA=ch();lh.exports=mA});var ph=a((ZU,vh)=>{"use strict";vh.exports=fh()});var Ln=a((eK,dh)=>{dh.exports=ph()});var mh=a((rK,hh)=>{"use strict";var gA=H(),yA=A(),qA=pt(),bA=xn(),xA=Q(),wA=yA([].concat);hh.exports=gA("Reflect","ownKeys")||function(r){var t=qA.f(xA(r)),n=bA.f;return n?wA(t,n(r)):t}});var qh=a((tK,yh)=>{"use strict";var gh=W(),SA=mh(),EA=Jr(),TA=ee();yh.exports=function(e,r,t){for(var n=SA(r),i=TA.f,o=EA.f,u=0;u<n.length;u++){var s=n[u];!gh(e,s)&&!(t&&gh(t,s))&&i(e,s,o(r,s))}}});var xh=a((nK,bh)=>{"use strict";var PA=L(),OA=ye();bh.exports=function(e,r){PA(r)&&"cause"in r&&OA(e,"cause",r.cause)}});var Th=a((iK,Eh)=>{"use strict";var IA=A(),wh=Error,CA=IA("".replace),kA=function(e){return String(new wh(e).stack)}("zxcasd"),Sh=/\n\s*at [^:]*:[^\n]*/,RA=Sh.test(kA);Eh.exports=function(e,r){if(RA&&typeof e=="string"&&!wh.prepareStackTrace)for(;r--;)e=CA(e,Sh,"");return e}});var Oh=a((aK,Ph)=>{"use strict";var _A=C(),AA=Le();Ph.exports=!_A(function(){var e=new Error("a");return"stack"in e?(Object.defineProperty(e,"stack",AA(1,7)),e.stack!==7):!0})});var kh=a((oK,Ch)=>{"use strict";var NA=ye(),MA=Th(),jA=Oh(),Ih=Error.captureStackTrace;Ch.exports=function(e,r,t,n){jA&&(Ih?Ih(e,r):NA(e,"stack",MA(t,n)))}});var le=a((uK,Nh)=>{"use strict";var LA=V(),$A=F(),DA=Q(),FA=$e(),BA=Aa(),GA=se(),Rh=B(),HA=yn(),WA=lt(),_h=_a(),UA=TypeError,$n=function(e,r){this.stopped=e,this.result=r},Ah=$n.prototype;Nh.exports=function(e,r,t){var n=t&&t.that,i=!!(t&&t.AS_ENTRIES),o=!!(t&&t.IS_RECORD),u=!!(t&&t.IS_ITERATOR),s=!!(t&&t.INTERRUPTED),c=LA(r,n),l,f,v,p,d,m,h,q=function(x){return l&&_h(l,"normal"),new $n(!0,x)},b=function(x){return i?(DA(x),s?c(x[0],x[1],q):c(x[0],x[1])):s?c(x,q):c(x)};if(o)l=e.iterator;else if(u)l=e;else{if(f=WA(e),!f)throw new UA(FA(e)+" is not iterable");if(BA(f)){for(v=0,p=GA(e);p>v;v++)if(d=b(e[v]),d&&Rh(Ah,d))return d;return new $n(!1)}l=HA(e,f)}for(m=o?e.next:l.next;!(h=$A(m,l)).done;){try{d=b(h.value)}catch(x){_h(l,"throw",x)}if(typeof d=="object"&&d&&Rh(Ah,d))return d}return new $n(!1)}});var jh=a((sK,Mh)=>{"use strict";var KA=De();Mh.exports=function(e,r){return e===void 0?arguments.length<2?"":r:KA(e)}});var $h=a(()=>{"use strict";var VA=y(),YA=B(),zA=ot(),Dn=ut(),QA=qh(),Lh=Be(),xo=ye(),wo=Le(),JA=xh(),XA=kh(),ZA=le(),eN=jh(),rN=_(),tN=rN("toStringTag"),Fn=Error,nN=[].push,jr=function(r,t){var n=YA(So,this),i;Dn?i=Dn(new Fn,n?zA(this):So):(i=n?this:Lh(So),xo(i,tN,"Error")),t!==void 0&&xo(i,"message",eN(t)),XA(i,jr,i.stack,1),arguments.length>2&&JA(i,arguments[2]);var o=[];return ZA(r,nN,{that:o}),xo(i,"errors",o),i};Dn?Dn(jr,Fn):QA(jr,Fn,{name:!0});var So=jr.prototype=Lh(Fn.prototype,{constructor:wo(1,jr),message:wo(1,""),name:wo(1,"AggregateError")});VA({global:!0,constructor:!0,arity:2},{AggregateError:jr})});var Eo=a(()=>{"use strict";$h()});var To=a((pK,Dh)=>{"use strict";var qt=R(),iN=xr(),aN=ge(),Bn=function(e){return iN.slice(0,e.length)===e};Dh.exports=function(){return Bn("Bun/")?"BUN":Bn("Cloudflare-Workers")?"CLOUDFLARE":Bn("Deno/")?"DENO":Bn("Node.js/")?"NODE":qt.Bun&&typeof Bun.version=="string"?"BUN":qt.Deno&&typeof Deno.version=="object"?"DENO":aN(qt.process)==="process"?"NODE":qt.window&&qt.document?"BROWSER":"REST"}()});var bt=a((dK,Fh)=>{"use strict";var oN=To();Fh.exports=oN==="NODE"});var Po=a((hK,Gh)=>{"use strict";var uN=H(),sN=wn(),cN=_(),lN=G(),Bh=cN("species");Gh.exports=function(e){var r=uN(e);lN&&r&&!r[Bh]&&sN(r,Bh,{configurable:!0,get:function(){return this}})}});var Gn=a((mK,Hh)=>{"use strict";var fN=B(),vN=TypeError;Hh.exports=function(e,r){if(fN(r,e))return e;throw new vN("Incorrect invocation")}});var Oo=a((gK,Wh)=>{"use strict";var pN=tt(),dN=$e(),hN=TypeError;Wh.exports=function(e){if(pN(e))return e;throw new hN(dN(e)+" is not a constructor")}});var Io=a((yK,Kh)=>{"use strict";var Uh=Q(),mN=Oo(),gN=Qe(),yN=_(),qN=yN("species");Kh.exports=function(e,r){var t=Uh(e).constructor,n;return t===void 0||gN(n=Uh(t)[qN])?r:mN(n)}});var Yh=a((qK,Vh)=>{"use strict";var bN=TypeError;Vh.exports=function(e,r){if(e<r)throw new bN("Not enough arguments");return e}});var Co=a((bK,zh)=>{"use strict";var xN=xr();zh.exports=/(?:ipad|iphone|ipod).*applewebkit/i.test(xN)});var $o=a((xK,im)=>{"use strict";var ae=R(),wN=br(),SN=V(),Qh=N(),EN=W(),nm=C(),Jh=xa(),TN=er(),Xh=tn(),PN=Yh(),ON=Co(),IN=bt(),Mo=ae.setImmediate,jo=ae.clearImmediate,CN=ae.process,ko=ae.Dispatch,kN=ae.Function,Zh=ae.MessageChannel,RN=ae.String,Ro=0,xt={},em="onreadystatechange",wt,cr,_o,Ao;nm(function(){wt=ae.location});var Lo=function(e){if(EN(xt,e)){var r=xt[e];delete xt[e],r()}},No=function(e){return function(){Lo(e)}},rm=function(e){Lo(e.data)},tm=function(e){ae.postMessage(RN(e),wt.protocol+"//"+wt.host)};(!Mo||!jo)&&(Mo=function(r){PN(arguments.length,1);var t=Qh(r)?r:kN(r),n=TN(arguments,1);return xt[++Ro]=function(){wN(t,void 0,n)},cr(Ro),Ro},jo=function(r){delete xt[r]},IN?cr=function(e){CN.nextTick(No(e))}:ko&&ko.now?cr=function(e){ko.now(No(e))}:Zh&&!ON?(_o=new Zh,Ao=_o.port2,_o.port1.onmessage=rm,cr=SN(Ao.postMessage,Ao)):ae.addEventListener&&Qh(ae.postMessage)&&!ae.importScripts&&wt&&wt.protocol!=="file:"&&!nm(tm)?(cr=tm,ae.addEventListener("message",rm,!1)):em in Xh("script")?cr=function(e){Jh.appendChild(Xh("script"))[em]=function(){Jh.removeChild(this),Lo(e)}}:cr=function(e){setTimeout(No(e),0)});im.exports={set:Mo,clear:jo}});var um=a((wK,om)=>{"use strict";var am=R(),_N=G(),AN=Object.getOwnPropertyDescriptor;om.exports=function(e){if(!_N)return am[e];var r=AN(am,e);return r&&r.value}});var Do=a((SK,cm)=>{"use strict";var sm=function(){this.head=null,this.tail=null};sm.prototype={add:function(e){var r={item:e,next:null},t=this.tail;t?t.next=r:this.head=r,this.tail=r},get:function(){var e=this.head;if(e){var r=this.head=e.next;return r===null&&(this.tail=null),e.item}}};cm.exports=sm});var fm=a((EK,lm)=>{"use strict";var NN=xr();lm.exports=/ipad|iphone|ipod/i.test(NN)&&typeof Pebble<"u"});var pm=a((TK,vm)=>{"use strict";var MN=xr();vm.exports=/web0s(?!.*chrome)/i.test(MN)});var bm=a((PK,qm)=>{"use strict";var $r=R(),jN=um(),dm=V(),Fo=$o().set,LN=Do(),$N=Co(),DN=fm(),FN=pm(),Bo=bt(),hm=$r.MutationObserver||$r.WebKitMutationObserver,mm=$r.document,gm=$r.process,Hn=$r.Promise,Wo=jN("queueMicrotask"),Lr,Go,Ho,Wn,ym;Wo||(St=new LN,Et=function(){var e,r;for(Bo&&(e=gm.domain)&&e.exit();r=St.get();)try{r()}catch(t){throw St.head&&Lr(),t}e&&e.enter()},!$N&&!Bo&&!FN&&hm&&mm?(Go=!0,Ho=mm.createTextNode(""),new hm(Et).observe(Ho,{characterData:!0}),Lr=function(){Ho.data=Go=!Go}):!DN&&Hn&&Hn.resolve?(Wn=Hn.resolve(void 0),Wn.constructor=Hn,ym=dm(Wn.then,Wn),Lr=function(){ym(Et)}):Bo?Lr=function(){gm.nextTick(Et)}:(Fo=dm(Fo,$r),Lr=function(){Fo(Et)}),Wo=function(e){St.head||Lr(),St.add(e)});var St,Et;qm.exports=Wo});var wm=a((OK,xm)=>{"use strict";xm.exports=function(e,r){try{arguments.length===1?console.error(e):console.error(e,r)}catch{}}});var lr=a((IK,Sm)=>{"use strict";Sm.exports=function(e){try{return{error:!1,value:e()}}catch(r){return{error:!0,value:r}}}});var fr=a((CK,Em)=>{"use strict";var BN=R();Em.exports=BN.Promise});var Dr=a((kK,Im)=>{"use strict";var GN=R(),Tt=fr(),HN=N(),WN=Ji(),UN=ia(),KN=_(),Tm=To(),VN=J(),Uo=wr(),Pm=Tt&&Tt.prototype,YN=KN("species"),Ko=!1,Om=HN(GN.PromiseRejectionEvent),zN=WN("Promise",function(){var e=UN(Tt),r=e!==String(Tt);if(!r&&Uo===66||VN&&!(Pm.catch&&Pm.finally))return!0;if(!Uo||Uo<51||!/native code/.test(e)){var t=new Tt(function(o){o(1)}),n=function(o){o(function(){},function(){})},i=t.constructor={};if(i[YN]=n,Ko=t.then(function(){})instanceof n,!Ko)return!0}return!r&&(Tm==="BROWSER"||Tm==="DENO")&&!Om});Im.exports={CONSTRUCTOR:zN,REJECTION_EVENT:Om,SUBCLASSING:Ko}});var be=a((RK,km)=>{"use strict";var Cm=D(),QN=TypeError,JN=function(e){var r,t;this.promise=new e(function(n,i){if(r!==void 0||t!==void 0)throw new QN("Bad Promise constructor");r=n,t=i}),this.resolve=Cm(r),this.reject=Cm(t)};km.exports.f=function(e){return new JN(e)}});var Qm=a(()=>{"use strict";var XN=y(),ZN=J(),Yn=bt(),We=R(),eM=K(),Hr=F(),Rm=Te(),_m=ut(),rM=Oe(),tM=Po(),nM=D(),Vn=N(),iM=L(),aM=Gn(),oM=Io(),Lm=$o().set,Jo=bm(),uM=wm(),sM=lr(),cM=Do(),$m=Fe(),zn=fr(),Xo=Dr(),Dm=be(),Qn="Promise",Fm=Xo.CONSTRUCTOR,lM=Xo.REJECTION_EVENT,fM=Xo.SUBCLASSING,Vo=$m.getterFor(Qn),vM=$m.set,Fr=zn&&zn.prototype,vr=zn,Un=Fr,Bm=We.TypeError,Yo=We.document,Zo=We.process,zo=Dm.f,pM=zo,dM=!!(Yo&&Yo.createEvent&&We.dispatchEvent),Gm="unhandledrejection",hM="rejectionhandled",Am=0,Hm=1,mM=2,eu=1,Wm=2,Kn,Nm,Um,Mm,Km=function(e){var r;return iM(e)&&Vn(r=e.then)?r:!1},Vm=function(e,r){var t=r.value,n=r.state===Hm,i=n?e.ok:e.fail,o=e.resolve,u=e.reject,s=e.domain,c,l,f;try{i?(n||(r.rejection===Wm&&yM(r),r.rejection=eu),i===!0?c=t:(s&&s.enter(),c=i(t),s&&(s.exit(),f=!0)),c===e.promise?u(new Bm("Promise-chain cycle")):(l=Km(c))?Hr(l,c,o,u):o(c)):u(t)}catch(v){s&&!f&&s.exit(),u(v)}},Ym=function(e,r){e.notified||(e.notified=!0,Jo(function(){for(var t=e.reactions,n;n=t.get();)Vm(n,e);e.notified=!1,r&&!e.rejection&&gM(e)}))},zm=function(e,r,t){var n,i;dM?(n=Yo.createEvent("Event"),n.promise=r,n.reason=t,n.initEvent(e,!1,!0),We.dispatchEvent(n)):n={promise:r,reason:t},!lM&&(i=We["on"+e])?i(n):e===Gm&&uM("Unhandled promise rejection",t)},gM=function(e){Hr(Lm,We,function(){var r=e.facade,t=e.value,n=jm(e),i;if(n&&(i=sM(function(){Yn?Zo.emit("unhandledRejection",t,r):zm(Gm,r,t)}),e.rejection=Yn||jm(e)?Wm:eu,i.error))throw i.value})},jm=function(e){return e.rejection!==eu&&!e.parent},yM=function(e){Hr(Lm,We,function(){var r=e.facade;Yn?Zo.emit("rejectionHandled",r):zm(hM,r,e.value)})},Br=function(e,r,t){return function(n){e(r,n,t)}},Gr=function(e,r,t){e.done||(e.done=!0,t&&(e=t),e.value=r,e.state=mM,Ym(e,!0))},Qo=function(e,r,t){if(!e.done){e.done=!0,t&&(e=t);try{if(e.facade===r)throw new Bm("Promise can't be resolved itself");var n=Km(r);n?Jo(function(){var i={done:!1};try{Hr(n,r,Br(Qo,i,e),Br(Gr,i,e))}catch(o){Gr(i,o,e)}}):(e.value=r,e.state=Hm,Ym(e,!1))}catch(i){Gr({done:!1},i,e)}}};if(Fm&&(vr=function(r){aM(this,Un),nM(r),Hr(Kn,this);var t=Vo(this);try{r(Br(Qo,t),Br(Gr,t))}catch(n){Gr(t,n)}},Un=vr.prototype,Kn=function(r){vM(this,{type:Qn,done:!1,notified:!1,parent:!1,reactions:new cM,rejection:!1,state:Am,value:null})},Kn.prototype=Rm(Un,"then",function(r,t){var n=Vo(this),i=zo(oM(this,vr));return n.parent=!0,i.ok=Vn(r)?r:!0,i.fail=Vn(t)&&t,i.domain=Yn?Zo.domain:void 0,n.state===Am?n.reactions.add(i):Jo(function(){Vm(i,n)}),i.promise}),Nm=function(){var e=new Kn,r=Vo(e);this.promise=e,this.resolve=Br(Qo,r),this.reject=Br(Gr,r)},Dm.f=zo=function(e){return e===vr||e===Um?new Nm(e):pM(e)},!ZN&&Vn(zn)&&Fr!==Object.prototype)){Mm=Fr.then,fM||Rm(Fr,"then",function(r,t){var n=this;return new vr(function(i,o){Hr(Mm,n,i,o)}).then(r,t)},{unsafe:!0});try{delete Fr.constructor}catch{}_m&&_m(Fr,Un)}XN({global:!0,constructor:!0,wrap:!0,forced:Fm},{Promise:vr});Um=eM.Promise;rM(vr,Qn,!1,!0);tM(Qn)});var Pt=a((NK,Jm)=>{"use strict";var qM=fr(),bM=Ma(),xM=Dr().CONSTRUCTOR;Jm.exports=xM||!bM(function(e){qM.all(e).then(void 0,function(){})})});var Xm=a(()=>{"use strict";var wM=y(),SM=F(),EM=D(),TM=be(),PM=lr(),OM=le(),IM=Pt();wM({target:"Promise",stat:!0,forced:IM},{all:function(r){var t=this,n=TM.f(t),i=n.resolve,o=n.reject,u=PM(function(){var s=EM(t.resolve),c=[],l=0,f=1;OM(r,function(v){var p=l++,d=!1;f++,SM(s,t,v).then(function(m){d||(d=!0,c[p]=m,--f||i(c))},o)}),--f||i(c)});return u.error&&o(u.value),n.promise}})});var eg=a(()=>{"use strict";var CM=y(),kM=J(),RM=Dr().CONSTRUCTOR,tu=fr(),_M=H(),AM=N(),NM=Te(),Zm=tu&&tu.prototype;CM({target:"Promise",proto:!0,forced:RM,real:!0},{catch:function(e){return this.then(void 0,e)}});!kM&&AM(tu)&&(ru=_M("Promise").prototype.catch,Zm.catch!==ru&&NM(Zm,"catch",ru,{unsafe:!0}));var ru});var rg=a(()=>{"use strict";var MM=y(),jM=F(),LM=D(),$M=be(),DM=lr(),FM=le(),BM=Pt();MM({target:"Promise",stat:!0,forced:BM},{race:function(r){var t=this,n=$M.f(t),i=n.reject,o=DM(function(){var u=LM(t.resolve);FM(r,function(s){jM(u,t,s).then(n.resolve,i)})});return o.error&&i(o.value),n.promise}})});var tg=a(()=>{"use strict";var GM=y(),HM=be(),WM=Dr().CONSTRUCTOR;GM({target:"Promise",stat:!0,forced:WM},{reject:function(r){var t=HM.f(this),n=t.reject;return n(r),t.promise}})});var nu=a((HK,ng)=>{"use strict";var UM=Q(),KM=L(),VM=be();ng.exports=function(e,r){if(UM(e),KM(r)&&r.constructor===e)return r;var t=VM.f(e),n=t.resolve;return n(r),t.promise}});var og=a(()=>{"use strict";var YM=y(),zM=H(),ig=J(),QM=fr(),ag=Dr().CONSTRUCTOR,JM=nu(),XM=zM("Promise"),ZM=ig&&!ag;YM({target:"Promise",stat:!0,forced:ig||ag},{resolve:function(r){return JM(ZM&&this===XM?QM:this,r)}})});var ug=a(()=>{"use strict";Qm();Xm();eg();rg();tg();og()});var iu=a(()=>{"use strict";var e2=y(),r2=F(),t2=D(),n2=be(),i2=lr(),a2=le(),o2=Pt();e2({target:"Promise",stat:!0,forced:o2},{allSettled:function(r){var t=this,n=n2.f(t),i=n.resolve,o=n.reject,u=i2(function(){var s=t2(t.resolve),c=[],l=0,f=1;a2(r,function(v){var p=l++,d=!1;f++,r2(s,t,v).then(function(m){d||(d=!0,c[p]={status:"fulfilled",value:m},--f||i(c))},function(m){d||(d=!0,c[p]={status:"rejected",reason:m},--f||i(c))})}),--f||i(c)});return u.error&&o(u.value),n.promise}})});var au=a(()=>{"use strict";var u2=y(),s2=F(),c2=D(),l2=H(),f2=be(),v2=lr(),p2=le(),d2=Pt(),sg="No one promise resolved";u2({target:"Promise",stat:!0,forced:d2},{any:function(r){var t=this,n=l2("AggregateError"),i=f2.f(t),o=i.resolve,u=i.reject,s=v2(function(){var c=c2(t.resolve),l=[],f=0,v=1,p=!1;p2(r,function(d){var m=f++,h=!1;v++,s2(c,t,d).then(function(q){h||p||(p=!0,o(q))},function(q){h||p||(h=!0,l[m]=q,--v||u(new n(l,sg)))})}),--v||u(new n(l,sg))});return s.error&&u(s.value),i.promise}})});var uu=a(()=>{"use strict";var h2=y(),m2=R(),g2=br(),y2=er(),q2=be(),b2=D(),lg=lr(),ou=m2.Promise,cg=!1,x2=!ou||!ou.try||lg(function(){ou.try(function(e){cg=e===8},8)}).error||!cg;h2({target:"Promise",stat:!0,forced:x2},{try:function(e){var r=arguments.length>1?y2(arguments,1):[],t=q2.f(this),n=lg(function(){return g2(b2(e),void 0,r)});return(n.error?t.reject:t.resolve)(n.value),t.promise}})});var su=a(()=>{"use strict";var w2=y(),S2=be();w2({target:"Promise",stat:!0},{withResolvers:function(){var r=S2.f(this);return{promise:r.promise,resolve:r.resolve,reject:r.reject}}})});var dg=a(()=>{"use strict";var E2=y(),T2=J(),Jn=fr(),P2=C(),vg=H(),pg=N(),O2=Io(),fg=nu(),I2=Te(),lu=Jn&&Jn.prototype,C2=!!Jn&&P2(function(){lu.finally.call({then:function(){}},function(){})});E2({target:"Promise",proto:!0,real:!0,forced:C2},{finally:function(e){var r=O2(this,vg("Promise")),t=pg(e);return this.then(t?function(n){return fg(r,e()).then(function(){return n})}:e,t?function(n){return fg(r,e()).then(function(){throw n})}:e)}});!T2&&pg(Jn)&&(cu=vg("Promise").prototype.finally,lu.finally!==cu&&I2(lu,"finally",cu,{unsafe:!0}));var cu});var mg=a((i6,hg)=>{"use strict";Eo();ur();vt();ug();iu();au();uu();su();dg();nr();var k2=K();hg.exports=k2.Promise});var yg=a((a6,gg)=>{"use strict";var R2=mg();sr();gg.exports=R2});var qg=a(()=>{"use strict";uu()});var bg=a(()=>{"use strict";su()});var wg=a((l6,xg)=>{"use strict";var _2=yg();qg();bg();xg.exports=_2});var Sg=a(()=>{"use strict";Eo()});var Eg=a(()=>{"use strict";iu()});var Tg=a(()=>{"use strict";au()});var Og=a((g6,Pg)=>{"use strict";var A2=wg();Sg();Eg();Tg();Pg.exports=A2});var Wr=a((y6,Ig)=>{"use strict";Ig.exports=Og()});var Rg=a((S6,kg)=>{"use strict";so();var N2=_r();kg.exports=N2.f("asyncIterator")});var Ag=a((E6,_g)=>{"use strict";var M2=Rg();_g.exports=M2});var Mg=a((T6,Ng)=>{"use strict";var j2=Ag();Ng.exports=j2});var Lg=a((P6,jg)=>{"use strict";var L2=Mg();jg.exports=L2});var Xn=a((O6,$g)=>{"use strict";$g.exports=Lg()});var Gg=a(()=>{"use strict";var $2=y(),D2=C(),F2=Z(),Bg=ot(),B2=Ta(),G2=D2(function(){Bg(1)});$2({target:"Object",stat:!0,forced:G2,sham:!B2},{getPrototypeOf:function(r){return Bg(F2(r))}})});var Wg=a((_6,Hg)=>{"use strict";Gg();var H2=K();Hg.exports=H2.Object.getPrototypeOf});var Kg=a((A6,Ug)=>{"use strict";var W2=Wg();Ug.exports=W2});var Yg=a((N6,Vg)=>{"use strict";var U2=Kg();Vg.exports=U2});var Qg=a((M6,zg)=>{"use strict";var K2=Yg();zg.exports=K2});var Zn=a((j6,Jg)=>{"use strict";Jg.exports=Qg()});var Zg=a(()=>{"use strict";var V2=y(),Y2=A(),z2=Ee(),Q2=Y2([].reverse),Xg=[1,2];V2({target:"Array",proto:!0,forced:String(Xg)===String(Xg.reverse())},{reverse:function(){return z2(this)&&(this.length=this.length),Q2(this)}})});var ry=a((D6,ey)=>{"use strict";Zg();var J2=ie();ey.exports=J2("Array","reverse")});var ny=a((F6,ty)=>{"use strict";var X2=B(),Z2=ry(),pu=Array.prototype;ty.exports=function(e){var r=e.reverse;return e===pu||X2(pu,e)&&r===pu.reverse?Z2:r}});var ay=a((B6,iy)=>{"use strict";var ej=ny();iy.exports=ej});var uy=a((G6,oy)=>{"use strict";var rj=ay();oy.exports=rj});var cy=a((H6,sy)=>{"use strict";var tj=uy();sy.exports=tj});var fy=a((W6,ly)=>{"use strict";ly.exports=cy()});var du=a((U6,Ct)=>{function nj(e,r){this.v=e,this.k=r}Ct.exports=nj,Ct.exports.__esModule=!0,Ct.exports.default=Ct.exports});var vy=a(()=>{"use strict";var ij=y(),aj=G(),oj=Be();ij({target:"Object",stat:!0,sham:!aj},{create:oj})});var dy=a((Y6,py)=>{"use strict";vy();var uj=K(),sj=uj.Object;py.exports=function(r,t){return sj.create(r,t)}});var my=a((z6,hy)=>{"use strict";var cj=dy();hy.exports=cj});var yy=a((Q6,gy)=>{"use strict";var lj=my();gy.exports=lj});var by=a((J6,qy)=>{"use strict";var fj=yy();qy.exports=fj});var ei=a((X6,xy)=>{"use strict";xy.exports=by()});var mu=a((Z6,Ty)=>{"use strict";var Sy=A(),vj=D(),pj=L(),dj=W(),wy=er(),hj=qr(),Ey=Function,mj=Sy([].concat),gj=Sy([].join),hu={},yj=function(e,r,t){if(!dj(hu,r)){for(var n=[],i=0;i<r;i++)n[i]="a["+i+"]";hu[r]=Ey("C,a","return new C("+gj(n,",")+")")}return hu[r](e,t)};Ty.exports=hj?Ey.bind:function(r){var t=vj(this),n=t.prototype,i=wy(arguments,1),o=function(){var s=mj(i,wy(arguments));return this instanceof o?yj(t,s.length,s):t.apply(r,s)};return pj(n)&&(o.prototype=n),o}});var Oy=a(()=>{"use strict";var qj=y(),Py=mu();qj({target:"Function",proto:!0,forced:Function.bind!==Py},{bind:Py})});var Cy=a((t8,Iy)=>{"use strict";Oy();var bj=ie();Iy.exports=bj("Function","bind")});var Ry=a((n8,ky)=>{"use strict";var xj=B(),wj=Cy(),gu=Function.prototype;ky.exports=function(e){var r=e.bind;return e===gu||xj(gu,e)&&r===gu.bind?wj:r}});var Ay=a((i8,_y)=>{"use strict";var Sj=Ry();_y.exports=Sj});var My=a((a8,Ny)=>{"use strict";var Ej=Ay();Ny.exports=Ej});var Ly=a((o8,jy)=>{"use strict";var Tj=My();jy.exports=Tj});var kt=a((u8,$y)=>{"use strict";$y.exports=Ly()});var Dy=a(()=>{"use strict";var Pj=y(),Oj=ut();Pj({target:"Object",stat:!0},{setPrototypeOf:Oj})});var By=a((l8,Fy)=>{"use strict";Dy();var Ij=K();Fy.exports=Ij.Object.setPrototypeOf});var Hy=a((f8,Gy)=>{"use strict";var Cj=By();Gy.exports=Cj});var Uy=a((v8,Wy)=>{"use strict";var kj=Hy();Wy.exports=kj});var Vy=a((p8,Ky)=>{"use strict";var Rj=Uy();Ky.exports=Rj});var ri=a((d8,Yy)=>{"use strict";Yy.exports=Vy()});var Qy=a(()=>{"use strict";var _j=y(),Aj=G(),zy=ee().f;_j({target:"Object",stat:!0,forced:Object.defineProperty!==zy,sham:!Aj},{defineProperty:zy})});var Zy=a((g8,Xy)=>{"use strict";Qy();var Nj=K(),Jy=Nj.Object,Mj=Xy.exports=function(r,t,n){return Jy.defineProperty(r,t,n)};Jy.defineProperty.sham&&(Mj.sham=!0)});var rq=a((y8,eq)=>{"use strict";var jj=Zy();eq.exports=jj});var nq=a((q8,tq)=>{"use strict";var Lj=rq();tq.exports=Lj});var aq=a((b8,iq)=>{"use strict";var $j=nq();iq.exports=$j});var Rt=a((x8,oq)=>{"use strict";oq.exports=aq()});var yu=a((w8,Ce)=>{var Dj=Rt();function ti(e,r,t,n){var i=Dj;try{i({},"",{})}catch{i=0}Ce.exports=ti=function(u,s,c,l){function f(v,p){ti(u,v,function(d){return this._invoke(v,p,d)})}s?i?i(u,s,{value:c,enumerable:!l,configurable:!l,writable:!l}):u[s]=c:(f("next",0),f("throw",1),f("return",2))},Ce.exports.__esModule=!0,Ce.exports.default=Ce.exports,ti(e,r,t,n)}Ce.exports=ti,Ce.exports.__esModule=!0,Ce.exports.default=Ce.exports});var bu=a((S8,ke)=>{var uq=qe(),qu=ei(),Fj=kt(),Bj=Zn(),sq=ri(),we=yu();function cq(){var e,r,t=typeof uq=="function"?uq:{},n=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function o(d,m,h,q){var b=m&&m.prototype instanceof s?m:s,x=qu(b.prototype);return we(x,"_invoke",function(k,O,w){var E,S,P,j=0,he=w||[],I=!1,X={p:0,n:0,v:e,a:me,f:Fj(me).call(me,e,4),d:function($,fe){return E=$,S=0,P=e,X.n=fe,u}};function me(z,$){for(S=z,P=$,r=0;!I&&j&&!fe&&r<he.length;r++){var fe,T=he[r],yr=X.p,je=T[2];z>3?(fe=je===$)&&(P=T[(S=T[4])?5:(S=3,3)],T[4]=T[5]=e):T[0]<=yr&&((fe=z<2&&yr<T[1])?(S=0,X.v=$,X.n=T[1]):yr<je&&(fe=z<3||T[0]>$||$>je)&&(T[4]=z,T[5]=$,X.n=je,S=0))}if(fe||z>1)return u;throw I=!0,$}return function(z,$,fe){if(j>1)throw TypeError("Generator is already running");for(I&&$===1&&me($,fe),S=$,P=fe;(r=S<2?e:P)||!I;){E||(S?S<3?(S>1&&(X.n=-1),me(S,P)):X.n=P:X.v=P);try{if(j=2,E){if(S||(z="next"),r=E[z]){if(!(r=r.call(E,P)))throw TypeError("iterator result is not an object");if(!r.done)return r;P=r.value,S<2&&(S=0)}else S===1&&(r=E.return)&&r.call(E),S<2&&(P=TypeError("The iterator does not provide a '"+z+"' method"),S=1);E=e}else if((r=(I=X.n<0)?P:k.call(O,X))!==u)break}catch(T){E=e,S=1,P=T}finally{j=1}}return{value:r,done:I}}}(d,h,q),!0),x}var u={};function s(){}function c(){}function l(){}r=Bj;var f=[][n]?r(r([][n]())):(we(r={},n,function(){return this}),r),v=l.prototype=s.prototype=qu(f);function p(d){return sq?sq(d,l):(d.__proto__=l,we(d,i,"GeneratorFunction")),d.prototype=qu(v),d}return c.prototype=l,we(v,"constructor",l),we(l,"constructor",c),c.displayName="GeneratorFunction",we(l,i,"GeneratorFunction"),we(v),we(v,i,"Generator"),we(v,n,function(){return this}),we(v,"toString",function(){return"[object Generator]"}),(ke.exports=cq=function(){return{w:o,m:p}},ke.exports.__esModule=!0,ke.exports.default=ke.exports)()}ke.exports=cq,ke.exports.__esModule=!0,ke.exports.default=ke.exports});var Su=a((E8,_t)=>{var Gj=qe(),Hj=Xn(),Wj=du(),xu=yu();function wu(e,r){function t(i,o,u,s){try{var c=e[i](o),l=c.value;return l instanceof Wj?r.resolve(l.v).then(function(f){t("next",f,u,s)},function(f){t("throw",f,u,s)}):r.resolve(l).then(function(f){c.value=f,u(c)},function(f){return t("throw",f,u,s)})}catch(f){s(f)}}var n;this.next||(xu(wu.prototype),xu(wu.prototype,typeof Gj=="function"&&Hj||"@asyncIterator",function(){return this})),xu(this,"_invoke",function(i,o,u){function s(){return new r(function(c,l){t(i,u,c,l)})}return n=n?n.then(s,s):s()},!0)}_t.exports=wu,_t.exports.__esModule=!0,_t.exports.default=_t.exports});var Eu=a((T8,At)=>{var Uj=Wr(),Kj=bu(),Vj=Su();function Yj(e,r,t,n,i){return new Vj(Kj().w(e,r,t,n),i||Uj)}At.exports=Yj,At.exports.__esModule=!0,At.exports.default=At.exports});var lq=a((P8,Nt)=>{var zj=Eu();function Qj(e,r,t,n,i){var o=zj(e,r,t,n,i);return o.next().then(function(u){return u.done?u.value:o.next()})}Nt.exports=Qj,Nt.exports.__esModule=!0,Nt.exports.default=Nt.exports});var pq=a((O8,vq)=>{"use strict";var fq=$e(),Jj=TypeError;vq.exports=function(e,r){if(!delete e[r])throw new Jj("Cannot delete property "+fq(r)+" of "+fq(e))}});var dq=a(()=>{"use strict";var Xj=y(),Zj=Z(),eL=se(),rL=Cr(),tL=pq(),nL=ft(),iL=[].unshift(0)!==1,aL=function(){try{Object.defineProperty([],"length",{writable:!1}).unshift()}catch(e){return e instanceof TypeError}},oL=iL||!aL();Xj({target:"Array",proto:!0,arity:1,forced:oL},{unshift:function(r){var t=Zj(this),n=eL(t),i=arguments.length;if(i){nL(n+i);for(var o=n;o--;){var u=o+i;o in t?t[u]=t[o]:tL(t,u)}for(var s=0;s<i;s++)t[s]=arguments[s]}return rL(t,n+i)}})});var mq=a((k8,hq)=>{"use strict";dq();var uL=ie();hq.exports=uL("Array","unshift")});var yq=a((R8,gq)=>{"use strict";var sL=B(),cL=mq(),Tu=Array.prototype;gq.exports=function(e){var r=e.unshift;return e===Tu||sL(Tu,e)&&r===Tu.unshift?cL:r}});var bq=a((_8,qq)=>{"use strict";var lL=yq();qq.exports=lL});var wq=a((A8,xq)=>{"use strict";var fL=bq();xq.exports=fL});var Eq=a((N8,Sq)=>{"use strict";var vL=wq();Sq.exports=vL});var Pq=a((M8,Tq)=>{"use strict";Tq.exports=Eq()});var Oq=a((j8,Mt)=>{var pL=Pq();function dL(e){var r=Object(e),t=[];for(var n in r)pL(t).call(t,n);return function i(){for(;t.length;)if((n=t.pop())in r)return i.value=n,i.done=!1,i;return i.done=!0,i}}Mt.exports=dL,Mt.exports.__esModule=!0,Mt.exports.default=Mt.exports});var Cq=a((L8,Iq)=>{"use strict";ur();vt();nr();lo();var hL=_r();Iq.exports=hL.f("iterator")});var Rq=a(($8,kq)=>{"use strict";var mL=Cq();sr();kq.exports=mL});var Aq=a((D8,_q)=>{"use strict";var gL=Rq();_q.exports=gL});var Mq=a((F8,Nq)=>{"use strict";var yL=Aq();Nq.exports=yL});var jt=a((B8,jq)=>{"use strict";jq.exports=Mq()});var Lq=a((G8,Re)=>{var ni=qe(),qL=jt();function Pu(e){"@babel/helpers - typeof";return Re.exports=Pu=typeof ni=="function"&&typeof qL=="symbol"?function(r){return typeof r}:function(r){return r&&typeof ni=="function"&&r.constructor===ni&&r!==ni.prototype?"symbol":typeof r},Re.exports.__esModule=!0,Re.exports.default=Re.exports,Pu(e)}Re.exports=Pu,Re.exports.__esModule=!0,Re.exports.default=Re.exports});var $q=a((H8,Lt)=>{var bL=Lq().default,xL=qe(),wL=jt();function SL(e){if(e!=null){var r=e[typeof xL=="function"&&wL||"@@iterator"],t=0;if(r)return r.call(e);if(typeof e.next=="function")return e;if(!isNaN(e.length))return{next:function(){return e&&t>=e.length&&(e=void 0),{value:e&&e[t++],done:!e}}}}throw new TypeError(bL(e)+" is not iterable")}Lt.exports=SL,Lt.exports.__esModule=!0,Lt.exports.default=Lt.exports});var Bq=a((W8,_e)=>{var Dq=Zn(),EL=fy(),TL=du(),PL=bu(),OL=lq(),IL=Eu(),CL=Su(),kL=Oq(),Fq=$q();function Ou(){"use strict";var e=PL(),r=e.m(Ou),t=(Dq?Dq(r):r.__proto__).constructor;function n(u){var s=typeof u=="function"&&u.constructor;return!!s&&(s===t||(s.displayName||s.name)==="GeneratorFunction")}var i={throw:1,return:2,break:3,continue:3};function o(u){var s,c;return function(l){s||(s={stop:function(){return c(l.a,2)},catch:function(){return l.v},abrupt:function(v,p){return c(l.a,i[v],p)},delegateYield:function(v,p,d){return s.resultName=p,c(l.d,Fq(v),d)},finish:function(v){return c(l.f,v)}},c=function(v,p,d){l.p=s.prev,l.n=s.next;try{return v(p,d)}finally{s.next=l.n}}),s.resultName&&(s[s.resultName]=l.v,s.resultName=void 0),s.sent=l.v,s.next=l.n;try{return u.call(this,s)}finally{l.p=s.prev,l.n=s.next}}}return(_e.exports=Ou=function(){return{wrap:function(c,l,f,v){return e.w(o(c),l,f,v&&EL(v).call(v))},isGeneratorFunction:n,mark:e.m,awrap:function(c,l){return new TL(c,l)},AsyncIterator:CL,async:function(c,l,f,v,p){return(n(l)?IL:OL)(o(c),l,f,v,p)},keys:kL,values:Fq}},_e.exports.__esModule=!0,_e.exports.default=_e.exports)()}_e.exports=Ou,_e.exports.__esModule=!0,_e.exports.default=_e.exports});var oe=a((U8,Gq)=>{var ii=Bq()();Gq.exports=ii;try{regeneratorRuntime=ii}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=ii:Function("r","regeneratorRuntime = r")(ii)}});var Iu=a((oi,Wq)=>{"use strict";Object.defineProperty(oi,"__esModule",{value:!0});var ai=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Hq=function(){function e(r,t){var n=[],i=!0,o=!1,u=void 0;try{for(var s=r[Symbol.iterator](),c;!(i=(c=s.next()).done)&&(n.push(c.value),!(t&&n.length===t));i=!0);}catch(l){o=!0,u=l}finally{try{!i&&s.return&&s.return()}finally{if(o)throw u}}return n}return function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return e(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();oi.default=RL;function RL(e,r){if(global.document)return!1;global.document=r.context||function(){for(var n=e;n.parent;)n=n.parent;return n}();var t=Object.getPrototypeOf(global.document);return Object.getOwnPropertyDescriptor(t,"childTags")||Object.defineProperty(t,"childTags",{enumerable:!0,get:function(){return this.children.filter(function(i){return i.type==="tag"||i.type==="script"||i.type==="style"})}}),Object.getOwnPropertyDescriptor(t,"attributes")||Object.defineProperty(t,"attributes",{enumerable:!0,get:function(){var i=this.attribs,o=Object.keys(i),u=o.reduce(function(s,c,l){return s[l]={name:c,value:i[c]},s},{});return Object.defineProperty(u,"length",{enumerable:!1,configurable:!1,value:o.length}),u}}),t.getAttribute||(t.getAttribute=function(n){return this.attribs[n]||null}),t.getElementsByTagName||(t.getElementsByTagName=function(n){var i=[];return Ke(this.childTags,function(o){(o.name===n||n==="*")&&i.push(o)}),i}),t.getElementsByClassName||(t.getElementsByClassName=function(n){var i=n.trim().replace(/\s+/g," ").split(" "),o=[];return Ke([this],function(u){var s=u.attribs.class;s&&i.every(function(c){return s.indexOf(c)>-1})&&o.push(u)}),o}),t.querySelectorAll||(t.querySelectorAll=function(n){var i=this;n=n.replace(/(>)(\S)/g,"$1 $2").trim();var o=_L(n),u=o.shift(),s=o.length;return u(this).filter(function(c){for(var l=0;l<s;){if(c=o[l](c,i),!c)return!1;l+=1}return!0})}),t.contains||(t.contains=function(n){var i=!1;return Ke([this],function(o,u){o===n&&(i=!0,u())}),i}),!0}function _L(e){return e.split(" ").reverse().map(function(r,t){var n=t===0,i=r.split(":"),o=Hq(i,2),u=o[0],s=o[1],c=null,l=null;if(function(){switch(!0){case/>/.test(u):l=function(w){return function(E){return E(w.parent)&&w.parent}};break;case/^\./.test(u):var m=u.substr(1).split(".");c=function(w){var E=w.attribs.class;return E&&m.every(function(S){return E.indexOf(S)>-1})},l=function(w,E){return n?w.getElementsByClassName(m.join(" ")):typeof w=="function"?w(c):$t(w,E,c)};break;case/^\[/.test(u):var h=u.replace(/\[|\]|"/g,"").split("="),q=Hq(h,2),b=q[0],x=q[1];c=function(w){var E=Object.keys(w.attribs).indexOf(b)>-1;return!!(E&&(!x||w.attribs[b]===x))},l=function(w,E){if(n){var S=function(){var P=[];return Ke([w],function(j){c(j)&&P.push(j)}),{v:P}}();if((typeof S>"u"?"undefined":ai(S))==="object")return S.v}return typeof w=="function"?w(c):$t(w,E,c)};break;case/^#/.test(u):var k=u.substr(1);c=function(w){return w.attribs.id===k},l=function(w,E){if(n){var S=function(){var P=[];return Ke([w],function(j,he){c(j)&&(P.push(j),he())}),{v:P}}();if((typeof S>"u"?"undefined":ai(S))==="object")return S.v}return typeof w=="function"?w(c):$t(w,E,c)};break;case/\*/.test(u):c=function(w){return!0},l=function(w,E){if(n){var S=function(){var P=[];return Ke([w],function(j){return P.push(j)}),{v:P}}();if((typeof S>"u"?"undefined":ai(S))==="object")return S.v}return typeof w=="function"?w(c):$t(w,E,c)};break;default:c=function(w){return w.name===u},l=function(w,E){if(n){var S=function(){var P=[];return Ke([w],function(j){c(j)&&P.push(j)}),{v:P}}();if((typeof S>"u"?"undefined":ai(S))==="object")return S.v}return typeof w=="function"?w(c):$t(w,E,c)}}}(),!s)return l;var f=s.match(/-(child|type)\((\d+)\)$/),v=f[1],p=parseInt(f[2],10)-1,d=function(h){if(h){var q=h.parent.childTags;v==="type"&&(q=q.filter(c));var b=q.findIndex(function(x){return x===h});if(b===p)return!0}return!1};return function(h){var q=l(h);return n?q.reduce(function(b,x){return d(x)&&b.push(x),b},[]):d(q)&&q}})}function Ke(e,r){e.forEach(function(t){var n=!0;r(t,function(){return n=!1}),t.childTags&&n&&Ke(t.childTags,r)})}function $t(e,r,t){for(;e.parent;){if(e=e.parent,t(e))return e;if(e===r)break}return null}Wq.exports=oi.default});var si=a(ui=>{"use strict";Object.defineProperty(ui,"__esModule",{value:!0});ui.convertNodeList=AL;ui.escapeValue=NL;function AL(e){for(var r=e.length,t=new Array(r),n=0;n<r;n++)t[n]=e[n];return t}function NL(e){return e&&e.replace(/['"`\\/:\?&!#$%^()[\]{|}*+;,.<=>@~]/g,"\\$&").replace(/\n/g,"A")}});var eb=a((ci,Zq)=>{"use strict";Object.defineProperty(ci,"__esModule",{value:!0});ci.default=ML;var Yq=si(),Uq={attribute:function(r){return["style","data-reactid","data-react-checksum"].indexOf(r)>-1}};function ML(e,r){var t=r.root,n=t===void 0?document:t,i=r.skip,o=i===void 0?null:i,u=r.priority,s=u===void 0?["id","class","href","src"]:u,c=r.ignore,l=c===void 0?{}:c,f=[],v=e,p=f.length,d=!1,m=o&&(Array.isArray(o)?o:[o]).map(function(b){return typeof b!="function"?function(x){return x===b}:b}),h=function(x){return o&&m.some(function(k){return k(x)})};for(Object.keys(l).forEach(function(b){b==="class"&&(d=!0);var x=l[b];typeof x!="function"&&(typeof x=="number"&&(x=x.toString()),typeof x=="string"&&(x=new RegExp((0,Yq.escapeValue)(x).replace(/\\/g,"\\\\"))),typeof x=="boolean"&&(x=x?/(?:)/:/.^/),l[b]=function(k,O){return x.test(O)})}),d&&function(){var b=l.attribute;l.attribute=function(x,k,O){return l.class(k)||b&&b(x,k,O)}}();v!==n;){if(h(v)!==!0){if(Kq(s,v,l,f,n)||Vq(v,l,f,n))break;Kq(s,v,l,f),f.length===p&&Vq(v,l,f),f.length===p&&jL(s,v,l,f)}v=v.parentNode,p=f.length}if(v===n){var q=Jq(s,v,l);f.unshift(q)}return f.join(" ")}function Kq(e,r,t,n){var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:r.parentNode,o=zq(e,r,t);if(o){var u=i.querySelectorAll(o);if(u.length===1)return n.unshift(o),!0}return!1}function zq(e,r,t){for(var n=r.attributes,i=Object.keys(n).sort(function(h,q){var b=e.indexOf(n[h].name),x=e.indexOf(n[q].name);return x===-1?b===-1?0:-1:b-x}),o=0,u=i.length;o<u;o++){var s=i[o],c=n[s],l=c.name,f=(0,Yq.escapeValue)(c.value),v=t[l]||t.attribute,p=Uq[l]||Uq.attribute;if(!Xq(v,l,f,p)){var d="["+l+'="'+f+'"]';if(/\b\d/.test(f)===!1&&(l==="id"&&(d="#"+f),l==="class")){var m=f.trim().replace(/\s+/g,".");d="."+m}return d}}return null}function Vq(e,r,t){var n=arguments.length>3&&arguments[3]!==void 0?arguments[3]:e.parentNode,i=Qq(e,r);if(i){var o=n.getElementsByTagName(i);if(o.length===1)return t.unshift(i),!0}return!1}function Qq(e,r){var t=e.tagName.toLowerCase();return Xq(r.tag,null,t)?null:t}function jL(e,r,t,n){for(var i=r.parentNode,o=i.childTags||i.children,u=0,s=o.length;u<s;u++){var c=o[u];if(c===r){var l=Jq(e,c,t);if(!l)return console.warn(`
          Element couldn't be matched through strict ignore pattern!
        `,c,t,l);var f="> "+l+":nth-child("+(u+1)+")";return n.unshift(f),!0}}return!1}function Jq(e,r,t){var n=zq(e,r,t);return n||(n=Qq(r,t)),n}function Xq(e,r,t,n){if(!t)return!0;var i=e||n;return i?i(r,t,n):!1}Zq.exports=ci.default});var Cu=a((fi,rb)=>{"use strict";Object.defineProperty(fi,"__esModule",{value:!0});fi.default=BL;var LL=Iu(),$L=FL(LL),DL=si();function FL(e){return e&&e.__esModule?e:{default:e}}function BL(e,r){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(Array.isArray(r)||(r=r.length?(0,DL.convertNodeList)(r):[r]),!r.length||r.some(function(v){return v.nodeType!==1}))throw new Error('Invalid input - to compare HTMLElements its necessary to provide a reference of the selected node(s)! (missing "elements")');var n=(0,$L.default)(r[0],t),i=e.replace(/> /g,">").split(/\s+(?=(?:(?:[^"]*"){2})*[^"]*$)/);if(i.length<2)return li("",e,"",r);for(var o=[i.pop()];i.length>1;){var u=i.pop(),s=i.join(" "),c=o.join(" "),l=s+" "+c,f=document.querySelectorAll(l);f.length!==r.length&&o.unshift(li(s,u,c,r))}return o.unshift(i[0]),i=o,i[0]=li("",i[0],i.slice(1).join(" "),r),i[i.length-1]=li(i.slice(0,-1).join(" "),i[i.length-1],"",r),n&&delete global.document,i.join(" ").replace(/>/g,"> ").trim()}function li(e,r,t,n){if(e.length&&(e=e+" "),t.length&&(t=" "+t),/\[*\]/.test(r)){var i=r.replace(/=.*$/,"]"),o=""+e+i+t,u=document.querySelectorAll(o);if(Ur(u,n))r=i;else for(var s=document.querySelectorAll(""+e+i),c=function(){var O=s[l];if(n.some(function(E){return O.contains(E)})){var w=O.tagName.toLowerCase();return o=""+e+w+t,u=document.querySelectorAll(o),Ur(u,n)&&(r=w),"break"}},l=0,f=s.length;l<f;l++){var o,u,v=c();if(v==="break")break}}if(/>/.test(r)){var p=r.replace(/>/,""),o=""+e+p+t,u=document.querySelectorAll(o);Ur(u,n)&&(r=p)}if(/:nth-child/.test(r)){var d=r.replace(/nth-child/g,"nth-of-type"),o=""+e+d+t,u=document.querySelectorAll(o);Ur(u,n)&&(r=d)}if(/\.\S+\.\S+/.test(r)){for(var m=r.trim().split(".").slice(1).map(function(k){return"."+k}).sort(function(k,O){return k.length-O.length});m.length;){var h=r.replace(m.shift(),"").trim(),o=(""+e+h+t).trim();if(!o.length||o.charAt(0)===">"||o.charAt(o.length-1)===">")break;var u=document.querySelectorAll(o);Ur(u,n)&&(r=h)}if(m=r&&r.match(/\./g),m&&m.length>2)for(var q=document.querySelectorAll(""+e+r),b=function(){var O=q[l];if(n.some(function(E){return O.contains(E)})){var w=O.tagName.toLowerCase();return o=""+e+w+t,u=document.querySelectorAll(o),Ur(u,n)&&(r=w),"break"}},l=0,f=q.length;l<f;l++){var o,u,x=b();if(x==="break")break}}return r}function Ur(e,r){var t=e.length;return t===r.length&&r.every(function(n){for(var i=0;i<t;i++)if(e[i]===n)return!0;return!1})}rb.exports=fi.default});var ku=a(vi=>{"use strict";Object.defineProperty(vi,"__esModule",{value:!0});vi.getCommonAncestor=GL;vi.getCommonProperties=HL;function GL(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=r.root,n=t===void 0?document:t,i=[];e.forEach(function(v,p){for(var d=[];v!==n;)v=v.parentNode,d.unshift(v);i[p]=d}),i.sort(function(v,p){return v.length-p.length});for(var o=i.shift(),u=null,s=function(){var p=o[c],d=i.some(function(m){return!m.some(function(h){return h===p})});if(d)return"break";u=p},c=0,l=o.length;c<l;c++){var f=s();if(f==="break")break}return u}function HL(e){var r={classes:[],attributes:{},tag:null};return e.forEach(function(t){var n=r.classes,i=r.attributes,o=r.tag;if(n!==void 0){var u=t.getAttribute("class");u?(u=u.trim().split(" "),n.length?(n=n.filter(function(c){return u.some(function(l){return l===c})}),n.length?r.classes=n:delete r.classes):r.classes=u):delete r.classes}if(i!==void 0&&function(){var c=t.attributes,l=Object.keys(c).reduce(function(p,d){var m=c[d],h=m.name;return m&&h!=="class"&&(p[h]=m.value),p},{}),f=Object.keys(l),v=Object.keys(i);f.length?v.length?(i=v.reduce(function(p,d){var m=i[d];return m===l[d]&&(p[d]=m),p},{}),Object.keys(i).length?r.attributes=i:delete r.attributes):r.attributes=l:delete r.attributes}(),o!==void 0){var s=t.tagName.toLowerCase();o?s!==o&&delete r.tag:r.tag=s}}),r}});var ub=a(Dt=>{"use strict";Object.defineProperty(Dt,"__esModule",{value:!0});var WL=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Dt.getSingleSelector=_u;Dt.getMultiSelector=ob;Dt.default=QL;var UL=Iu(),nb=Ru(UL),KL=eb(),VL=Ru(KL),YL=Cu(),ib=Ru(YL),tb=si(),ab=ku();function Ru(e){return e&&e.__esModule?e:{default:e}}function _u(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(e.nodeType===3&&(e=e.parentNode),e.nodeType!==1)throw new Error('Invalid input - only HTMLElements or representations of them are supported! (not "'+(typeof e>"u"?"undefined":WL(e))+'")');var t=(0,nb.default)(e,r),n=(0,VL.default)(e,r),i=(0,ib.default)(n,e,r);return t&&delete global.document,i}function ob(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(Array.isArray(e)||(e=(0,tb.convertNodeList)(e)),e.some(function(l){return l.nodeType!==1}))throw new Error("Invalid input - only an Array of HTMLElements or representations of them is supported!");var t=(0,nb.default)(e[0],r),n=(0,ab.getCommonAncestor)(e,r),i=_u(n,r),o=zL(e),u=o[0],s=(0,ib.default)(i+" "+u,e,r),c=(0,tb.convertNodeList)(document.querySelectorAll(s));return e.every(function(l){return c.some(function(f){return f===l})})?(t&&delete global.document,s):console.warn(`
      The selected elements can't be efficiently mapped.
      Its probably best to use multiple single selectors instead!
    `,e)}function zL(e){var r=(0,ab.getCommonProperties)(e),t=r.classes,n=r.attributes,i=r.tag,o=[];if(i&&o.push(i),t){var u=t.map(function(c){return"."+c}).join("");o.push(u)}if(n){var s=Object.keys(n).reduce(function(c,l){return c.push("["+l+'="'+n[l]+'"]'),c},[]).join("");o.push(s)}return o.length,[o.join("")]}function QL(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return e.length&&!e.name?ob(e,r):_u(e,r)}});var lb=a(te=>{"use strict";Object.defineProperty(te,"__esModule",{value:!0});te.default=te.common=te.optimize=te.getMultiSelector=te.getSingleSelector=te.select=void 0;var Au=ub();Object.defineProperty(te,"getSingleSelector",{enumerable:!0,get:function(){return Au.getSingleSelector}});Object.defineProperty(te,"getMultiSelector",{enumerable:!0,get:function(){return Au.getMultiSelector}});var sb=cb(Au),JL=Cu(),XL=cb(JL),ZL=ku(),e$=r$(ZL);function r$(e){if(e&&e.__esModule)return e;var r={};if(e!=null)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function cb(e){return e&&e.__esModule?e:{default:e}}te.select=sb.default;te.optimize=XL.default;te.common=e$;te.default=sb.default});var fb=a(()=>{"use strict";var f$=y(),v$=Ee();f$({target:"Array",stat:!0},{isArray:v$})});var pb=a((sV,vb)=>{"use strict";fb();var p$=K();vb.exports=p$.Array.isArray});var hb=a((cV,db)=>{"use strict";var d$=pb();db.exports=d$});var gb=a((lV,mb)=>{"use strict";var h$=hb();mb.exports=h$});var qb=a((fV,yb)=>{"use strict";var m$=gb();yb.exports=m$});var xb=a((vV,bb)=>{"use strict";bb.exports=qb()});var Eb=a(()=>{"use strict";var g$=y(),y$=Z(),q$=se(),b$=Cr(),x$=ft(),w$=C(),S$=w$(function(){return[].push.call({length:4294967296},1)!==4294967297}),E$=function(){try{Object.defineProperty([],"length",{writable:!1}).push()}catch(e){return e instanceof TypeError}},T$=S$||!E$();g$({target:"Array",proto:!0,arity:1,forced:T$},{push:function(r){var t=y$(this),n=q$(t),i=arguments.length;x$(n+i);for(var o=0;o<i;o++)t[n]=arguments[o],n++;return b$(t,n),n}})});var Pb=a((mV,Tb)=>{"use strict";Eb();var P$=ie();Tb.exports=P$("Array","push")});var Ib=a((gV,Ob)=>{"use strict";var O$=B(),I$=Pb(),Nu=Array.prototype;Ob.exports=function(e){var r=e.push;return e===Nu||O$(Nu,e)&&r===Nu.push?I$:r}});var kb=a((yV,Cb)=>{"use strict";var C$=Ib();Cb.exports=C$});var _b=a((qV,Rb)=>{"use strict";var k$=kb();Rb.exports=k$});var Nb=a((bV,Ab)=>{"use strict";var R$=_b();Ab.exports=R$});var Mu=a((xV,Mb)=>{"use strict";Mb.exports=Nb()});var Kb=a(()=>{"use strict";var _$=y(),A$=dt().map,N$=nt(),M$=N$("map");_$({target:"Array",proto:!0,forced:!M$},{map:function(r){return A$(this,r,arguments.length>1?arguments[1]:void 0)}})});var Yb=a((zV,Vb)=>{"use strict";Kb();var j$=ie();Vb.exports=j$("Array","map")});var Qb=a((QV,zb)=>{"use strict";var L$=B(),$$=Yb(),Lu=Array.prototype;zb.exports=function(e){var r=e.map;return e===Lu||L$(Lu,e)&&r===Lu.map?$$:r}});var Xb=a((JV,Jb)=>{"use strict";var D$=Qb();Jb.exports=D$});var ex=a((XV,Zb)=>{"use strict";var F$=Xb();Zb.exports=F$});var tx=a((ZV,rx)=>{"use strict";var B$=ex();rx.exports=B$});var ix=a((e9,nx)=>{"use strict";nx.exports=tx()});var ox=a((r9,ax)=>{ax.exports=ix()});var sx=a((t9,ux)=>{ux.exports=Wr()});var px=a((n9,vx)=>{"use strict";var G$=D(),H$=Z(),W$=Xt(),U$=se(),cx=TypeError,lx="Reduce of empty array with no initial value",fx=function(e){return function(r,t,n,i){var o=H$(r),u=W$(o),s=U$(o);if(G$(t),s===0&&n<2)throw new cx(lx);var c=e?s-1:0,l=e?-1:1;if(n<2)for(;;){if(c in u){i=u[c],c+=l;break}if(c+=l,e?c<0:s<=c)throw new cx(lx)}for(;e?c>=0:s>c;c+=l)c in u&&(i=t(i,u[c],c,o));return i}};vx.exports={left:fx(!1),right:fx(!0)}});var $u=a((i9,dx)=>{"use strict";var K$=C();dx.exports=function(e,r){var t=[][e];return!!t&&K$(function(){t.call(null,r||function(){return 1},1)})}});var mx=a(()=>{"use strict";var V$=y(),Y$=px().left,z$=$u(),hx=wr(),Q$=bt(),J$=!Q$&&hx>79&&hx<83,X$=J$||!z$("reduce");V$({target:"Array",proto:!0,forced:X$},{reduce:function(r){var t=arguments.length;return Y$(this,r,t,t>1?arguments[1]:void 0)}})});var yx=a((u9,gx)=>{"use strict";mx();var Z$=ie();gx.exports=Z$("Array","reduce")});var bx=a((s9,qx)=>{"use strict";var eD=B(),rD=yx(),Du=Array.prototype;qx.exports=function(e){var r=e.reduce;return e===Du||eD(Du,e)&&r===Du.reduce?rD:r}});var wx=a((c9,xx)=>{"use strict";var tD=bx();xx.exports=tD});var Ex=a((l9,Sx)=>{"use strict";var nD=wx();Sx.exports=nD});var Px=a((f9,Tx)=>{"use strict";var iD=Ex();Tx.exports=iD});var Ix=a((v9,Ox)=>{"use strict";Ox.exports=Px()});var kx=a((p9,Cx)=>{Cx.exports=Ix()});var Ax=a((d9,_x)=>{"use strict";var aD=Ee(),oD=se(),uD=ft(),sD=V(),cD=Ir(),Rx=function(e,r,t,n,i,o,u,s){for(var c=i,l=0,f=u?sD(u,s):!1,v,p;l<n;)l in t&&(v=f?f(t[l],l,r):t[l],o>0&&aD(v)?(p=oD(v),c=Rx(e,r,v,p,c,o-1)-1):(uD(c+1),cD(e,c,v)),c++),l++;return c};_x.exports=Rx});var Nx=a(()=>{"use strict";var lD=y(),fD=Ax(),vD=D(),pD=Z(),dD=se(),hD=bn();lD({target:"Array",proto:!0},{flatMap:function(r){var t=pD(this),n=dD(t),i;return vD(r),i=hD(t,0),fD(i,t,t,n,0,1,r,arguments.length>1?arguments[1]:void 0),i}})});var Mx=a(()=>{"use strict";var mD=vo();mD("flatMap")});var Lx=a((q9,jx)=>{"use strict";Nx();Mx();var gD=ie();jx.exports=gD("Array","flatMap")});var Dx=a((b9,$x)=>{"use strict";var yD=B(),qD=Lx(),Fu=Array.prototype;$x.exports=function(e){var r=e.flatMap;return e===Fu||yD(Fu,e)&&r===Fu.flatMap?qD:r}});var Bx=a((x9,Fx)=>{"use strict";var bD=Dx();Fx.exports=bD});var Hx=a((w9,Gx)=>{"use strict";var xD=Bx();Gx.exports=xD});var Ux=a((S9,Wx)=>{"use strict";var wD=Hx();Wx.exports=wD});var Vx=a((E9,Kx)=>{"use strict";Kx.exports=Ux()});var zx=a((T9,Yx)=>{Yx.exports=Vx()});var Jx=a((P9,Qx)=>{"use strict";La();var SD=ie();Qx.exports=SD("Array","concat")});var Zx=a((O9,Xx)=>{"use strict";var ED=B(),TD=Jx(),Bu=Array.prototype;Xx.exports=function(e){var r=e.concat;return e===Bu||ED(Bu,e)&&r===Bu.concat?TD:r}});var rw=a((I9,ew)=>{"use strict";var PD=Zx();ew.exports=PD});var nw=a((C9,tw)=>{"use strict";var OD=rw();tw.exports=OD});var aw=a((k9,iw)=>{"use strict";var ID=nw();iw.exports=ID});var uw=a((R9,ow)=>{"use strict";ow.exports=aw()});var Gu=a((_9,sw)=>{sw.exports=uw()});var fw=a(()=>{});var pw=a((rY,vw)=>{"use strict";fw();fo();var $D=_r();vw.exports=$D.f("toPrimitive")});var hw=a((tY,dw)=>{"use strict";var DD=pw();dw.exports=DD});var gw=a((nY,mw)=>{"use strict";var FD=hw();mw.exports=FD});var qw=a((iY,yw)=>{"use strict";var BD=gw();yw.exports=BD});var xw=a((aY,bw)=>{"use strict";bw.exports=qw()});var kw=a((PY,Cw)=>{"use strict";var HD=L(),WD=ge(),UD=_(),KD=UD("match");Cw.exports=function(e){var r;return HD(e)&&((r=e[KD])!==void 0?!!r:WD(e)==="RegExp")}});var _w=a((OY,Rw)=>{"use strict";var VD=kw(),YD=TypeError;Rw.exports=function(e){if(VD(e))throw new YD("The method doesn't accept regular expressions");return e}});var Nw=a((IY,Aw)=>{"use strict";var zD=_(),QD=zD("match");Aw.exports=function(e){var r=/./;try{"/./"[e](r)}catch{try{return r[QD]=!1,"/./"[e](r)}catch{}}return!1}});var Lw=a(()=>{"use strict";var JD=y(),XD=zr(),ZD=Jr().f,eF=ua(),Mw=De(),rF=_w(),tF=Je(),nF=Nw(),iF=J(),aF=XD("".slice),oF=Math.min,jw=nF("startsWith"),uF=!iF&&!jw&&!!function(){var e=ZD(String.prototype,"startsWith");return e&&!e.writable}();JD({target:"String",proto:!0,forced:!uF&&!jw},{startsWith:function(r){var t=Mw(tF(this));rF(r);var n=eF(oF(arguments.length>1?arguments[1]:void 0,t.length)),i=Mw(r);return aF(t,n,n+i.length)===i}})});var Dw=a((RY,$w)=>{"use strict";Lw();var sF=ie();$w.exports=sF("String","startsWith")});var Bw=a((_Y,Fw)=>{"use strict";var cF=B(),lF=Dw(),Ku=String.prototype;Fw.exports=function(e){var r=e.startsWith;return typeof e=="string"||e===Ku||cF(Ku,e)&&r===Ku.startsWith?lF:r}});var Hw=a((AY,Gw)=>{"use strict";var fF=Bw();Gw.exports=fF});var Uw=a((NY,Ww)=>{"use strict";var vF=Hw();Ww.exports=vF});var Vw=a((MY,Kw)=>{"use strict";var pF=Uw();Kw.exports=pF});var zw=a((jY,Yw)=>{"use strict";Yw.exports=Vw()});var Jw=a((LY,Qw)=>{Qw.exports=zw()});var Xw=a(()=>{"use strict";var dF=y(),hF=dt().filter,mF=nt(),gF=mF("filter");dF({target:"Array",proto:!0,forced:!gF},{filter:function(r){return hF(this,r,arguments.length>1?arguments[1]:void 0)}})});var eS=a((FY,Zw)=>{"use strict";Xw();var yF=ie();Zw.exports=yF("Array","filter")});var tS=a((BY,rS)=>{"use strict";var qF=B(),bF=eS(),Vu=Array.prototype;rS.exports=function(e){var r=e.filter;return e===Vu||qF(Vu,e)&&r===Vu.filter?bF:r}});var iS=a((GY,nS)=>{"use strict";var xF=tS();nS.exports=xF});var oS=a((HY,aS)=>{"use strict";var wF=iS();aS.exports=wF});var sS=a((WY,uS)=>{"use strict";var SF=oS();uS.exports=SF});var lS=a((UY,cS)=>{"use strict";cS.exports=sS()});var vS=a((KY,fS)=>{fS.exports=lS()});var IS=a(()=>{"use strict";var RF=y(),_F=H(),zu=br(),AF=mu(),wS=Oo(),NF=Q(),SS=L(),MF=Be(),TS=C(),Qu=_F("Reflect","construct"),jF=Object.prototype,LF=[].push,PS=TS(function(){function e(){}return!(Qu(function(){},[],e)instanceof e)}),OS=!TS(function(){Qu(function(){})}),ES=PS||OS;RF({target:"Reflect",stat:!0,forced:ES,sham:ES},{construct:function(r,t){wS(r),NF(t);var n=arguments.length<3?r:wS(arguments[2]);if(OS&&!PS)return Qu(r,t,n);if(r===n){switch(t.length){case 0:return new r;case 1:return new r(t[0]);case 2:return new r(t[0],t[1]);case 3:return new r(t[0],t[1],t[2]);case 4:return new r(t[0],t[1],t[2],t[3])}var i=[null];return zu(LF,i,t),new(zu(AF,r,i))}var o=n.prototype,u=MF(SS(o)?o:jF),s=zu(r,u,t);return SS(s)?s:u}})});var kS=a((P7,CS)=>{"use strict";IS();var $F=K();CS.exports=$F.Reflect.construct});var _S=a((O7,RS)=>{"use strict";var DF=kS();RS.exports=DF});var NS=a((I7,AS)=>{"use strict";var FF=_S();AS.exports=FF});var jS=a((C7,MS)=>{"use strict";var BF=NS();MS.exports=BF});var qi=a((k7,LS)=>{"use strict";LS.exports=jS()});var DS=a((R7,$S)=>{$S.exports=qi()});var YS=a((F7,VS)=>{"use strict";var GF=C();VS.exports=GF(function(){if(typeof ArrayBuffer=="function"){var e=new ArrayBuffer(8);Object.isExtensible(e)&&Object.defineProperty(e,"a",{value:8})}})});var JS=a((B7,QS)=>{"use strict";var HF=C(),WF=L(),UF=ge(),zS=YS(),bi=Object.isExtensible,KF=HF(function(){bi(1)});QS.exports=KF||zS?function(r){return!WF(r)||zS&&UF(r)==="ArrayBuffer"?!1:bi?bi(r):!0}:bi});var ZS=a((G7,XS)=>{"use strict";var VF=C();XS.exports=!VF(function(){return Object.isExtensible(Object.preventExtensions({}))})});var ns=a((H7,tE)=>{"use strict";var YF=y(),zF=A(),QF=Rr(),JF=L(),es=W(),XF=ee().f,eE=pt(),ZF=$a(),rs=JS(),eB=Er(),rB=ZS(),rE=!1,Me=eB("meta"),tB=0,ts=function(e){XF(e,Me,{value:{objectID:"O"+tB++,weakData:{}}})},nB=function(e,r){if(!JF(e))return typeof e=="symbol"?e:(typeof e=="string"?"S":"P")+e;if(!es(e,Me)){if(!rs(e))return"F";if(!r)return"E";ts(e)}return e[Me].objectID},iB=function(e,r){if(!es(e,Me)){if(!rs(e))return!0;if(!r)return!1;ts(e)}return e[Me].weakData},aB=function(e){return rB&&rE&&rs(e)&&!es(e,Me)&&ts(e),e},oB=function(){uB.enable=function(){},rE=!0;var e=eE.f,r=zF([].splice),t={};t[Me]=1,e(t).length&&(eE.f=function(n){for(var i=e(n),o=0,u=i.length;o<u;o++)if(i[o]===Me){r(i,o,1);break}return i},YF({target:"Object",stat:!0,forced:!0},{getOwnPropertyNames:ZF.f}))},uB=tE.exports={enable:oB,fastKey:nB,getWeakData:iB,onFreeze:aB};QF[Me]=!0});var aE=a((W7,iE)=>{"use strict";var sB=y(),cB=R(),lB=ns(),fB=C(),vB=ye(),pB=le(),dB=Gn(),hB=N(),mB=L(),gB=Qe(),yB=Oe(),qB=ee().f,bB=dt().forEach,xB=G(),nE=Fe(),wB=nE.set,SB=nE.getterFor;iE.exports=function(e,r,t){var n=e.indexOf("Map")!==-1,i=e.indexOf("Weak")!==-1,o=n?"set":"add",u=cB[e],s=u&&u.prototype,c={},l;if(!xB||!hB(u)||!(i||s.forEach&&!fB(function(){new u().entries().next()})))l=t.getConstructor(r,e,n,o),lB.enable();else{l=r(function(p,d){wB(dB(p,f),{type:e,collection:new u}),gB(d)||pB(d,p[o],{that:p,AS_ENTRIES:n})});var f=l.prototype,v=SB(e);bB(["add","clear","delete","forEach","get","has","set","keys","values","entries"],function(p){var d=p==="add"||p==="set";p in s&&!(i&&p==="clear")&&vB(f,p,function(m,h){var q=v(this).collection;if(!d&&i&&!mB(m))return p==="get"?void 0:!1;var b=q[p](m===0?0:m,h);return d?this:b})}),i||qB(f,"size",{configurable:!0,get:function(){return v(this).collection.size}})}return yB(l,e,!1,!0),c[e]=l,sB({global:!0,forced:!0},c),i||t.setStrong(l,e,n),l}});var uE=a((U7,oE)=>{"use strict";var EB=Te();oE.exports=function(e,r,t){for(var n in r)t&&t.unsafe&&e[n]?e[n]=r[n]:EB(e,n,r[n],t);return e}});var dE=a((K7,pE)=>{"use strict";var sE=Be(),TB=wn(),cE=uE(),PB=V(),OB=Gn(),IB=Qe(),CB=le(),kB=mn(),xi=gn(),RB=Po(),Ut=G(),lE=ns().fastKey,vE=Fe(),fE=vE.set,is=vE.getterFor;pE.exports={getConstructor:function(e,r,t,n){var i=e(function(l,f){OB(l,o),fE(l,{type:r,index:sE(null),first:null,last:null,size:0}),Ut||(l.size=0),IB(f)||CB(f,l[n],{that:l,AS_ENTRIES:t})}),o=i.prototype,u=is(r),s=function(l,f,v){var p=u(l),d=c(l,f),m,h;return d?d.value=v:(p.last=d={index:h=lE(f,!0),key:f,value:v,previous:m=p.last,next:null,removed:!1},p.first||(p.first=d),m&&(m.next=d),Ut?p.size++:l.size++,h!=="F"&&(p.index[h]=d)),l},c=function(l,f){var v=u(l),p=lE(f),d;if(p!=="F")return v.index[p];for(d=v.first;d;d=d.next)if(d.key===f)return d};return cE(o,{clear:function(){for(var f=this,v=u(f),p=v.first;p;)p.removed=!0,p.previous&&(p.previous=p.previous.next=null),p=p.next;v.first=v.last=null,v.index=sE(null),Ut?v.size=0:f.size=0},delete:function(l){var f=this,v=u(f),p=c(f,l);if(p){var d=p.next,m=p.previous;delete v.index[p.index],p.removed=!0,m&&(m.next=d),d&&(d.previous=m),v.first===p&&(v.first=d),v.last===p&&(v.last=m),Ut?v.size--:f.size--}return!!p},forEach:function(f){for(var v=u(this),p=PB(f,arguments.length>1?arguments[1]:void 0),d;d=d?d.next:v.first;)for(p(d.value,d.key,this);d&&d.removed;)d=d.previous},has:function(f){return!!c(this,f)}}),cE(o,t?{get:function(f){var v=c(this,f);return v&&v.value},set:function(f,v){return s(this,f===0?0:f,v)}}:{add:function(f){return s(this,f=f===0?0:f,f)}}),Ut&&TB(o,"size",{configurable:!0,get:function(){return u(this).size}}),i},setStrong:function(e,r,t){var n=r+" Iterator",i=is(r),o=is(n);kB(e,r,function(u,s){fE(this,{type:n,target:u,state:i(u),kind:s,last:null})},function(){for(var u=o(this),s=u.kind,c=u.last;c&&c.removed;)c=c.previous;return!u.target||!(u.last=c=c?c.next:u.state.first)?(u.target=null,xi(void 0,!0)):xi(s==="keys"?c.key:s==="values"?c.value:[c.key,c.value],!1)},t?"entries":"values",!t,!0),RB(r)}}});var hE=a(()=>{"use strict";var _B=aE(),AB=dE();_B("Map",function(e){return function(){return e(this,arguments.length?arguments[0]:void 0)}},AB)});var mE=a(()=>{"use strict";hE()});var yE=a((J7,gE)=>{"use strict";gE.exports=function(e,r){return r===1?function(t,n){return t[e](n)}:function(t,n,i){return t[e](n,i)}}});var ne=a((X7,bE)=>{"use strict";var NB=H(),wi=yE(),qE=NB("Map");bE.exports={Map:qE,set:wi("set",2),get:wi("get",1),has:wi("has",1),remove:wi("delete",1),proto:qE.prototype}});var as=a(()=>{"use strict";var MB=y(),jB=A(),LB=D(),$B=Je(),DB=le(),Si=ne(),xE=J(),FB=C(),wE=Si.Map,BB=Si.has,GB=Si.get,HB=Si.set,WB=jB([].push),UB=xE||FB(function(){return wE.groupBy("ab",function(e){return e}).get("a").length!==1});MB({target:"Map",stat:!0,forced:xE||UB},{groupBy:function(r,t){$B(r),LB(t);var n=new wE,i=0;return DB(r,function(o){var u=t(o,i++);BB(n,u)?WB(GB(n,u),o):HB(n,u,[o])}),n}})});var Y=a((rz,SE)=>{"use strict";var KB=$e(),VB=TypeError;SE.exports=function(e){if(typeof e=="object"&&"size"in e&&"has"in e&&"get"in e&&"set"in e&&"delete"in e&&"entries"in e)return e;throw new VB(KB(e)+" is not a map")}});var us=a(()=>{"use strict";var YB=y(),zB=Y(),os=ne(),QB=J(),JB=os.get,XB=os.has,ZB=os.set;YB({target:"Map",proto:!0,real:!0,forced:QB},{getOrInsert:function(r,t){return XB(zB(this),r)?JB(this,r):(ZB(this,r,t),t)}})});var cs=a(()=>{"use strict";var e3=y(),r3=D(),t3=Y(),ss=ne(),n3=J(),i3=ss.get,a3=ss.has,o3=ss.set;e3({target:"Map",proto:!0,real:!0,forced:n3},{getOrInsertComputed:function(r,t){if(t3(this),r3(t),a3(this,r))return i3(this,r);r===0&&1/r===-1/0&&(r=0);var n=t(r);return o3(this,r,n),n}})});var TE=a((oz,EE)=>{"use strict";ur();mE();as();us();cs();vt();nr();var u3=K();EE.exports=u3.Map});var OE=a((uz,PE)=>{"use strict";var s3=TE();sr();PE.exports=s3});var ls=a(()=>{"use strict";us()});var fs=a(()=>{"use strict";cs()});var IE=a(()=>{"use strict";as()});var kE=a((dz,CE)=>{"use strict";var c3=OE();ls();fs();IE();CE.exports=c3});var _E=a((hz,RE)=>{"use strict";var l3=V(),f3=Q(),v3=Z(),p3=le();RE.exports=function(e,r,t){return function(i){var o=v3(i),u=arguments.length,s=u>1?arguments[1]:void 0,c=s!==void 0,l=c?l3(s,u>2?arguments[2]:void 0):void 0,f=new e,v=0;return p3(o,function(p){var d=c?l(p,v++):p;t?r(f,f3(d)[0],d[1]):r(f,d)}),f}}});var NE=a(()=>{"use strict";var d3=y(),AE=ne(),h3=_E();d3({target:"Map",stat:!0,forced:!0},{from:h3(AE.Map,AE.set,!0)})});var jE=a((yz,ME)=>{"use strict";var m3=Q();ME.exports=function(e,r,t){return function(){for(var i=new e,o=arguments.length,u=0;u<o;u++){var s=arguments[u];t?r(i,m3(s)[0],s[1]):r(i,s)}return i}}});var $E=a(()=>{"use strict";var g3=y(),LE=ne(),y3=jE();g3({target:"Map",stat:!0,forced:!0},{of:y3(LE.Map,LE.set,!0)})});var FE=a(()=>{"use strict";var q3=y(),b3=F(),x3=le(),w3=N(),DE=D(),S3=ne().Map;q3({target:"Map",stat:!0,forced:!0},{keyBy:function(r,t){var n=w3(this)?this:S3,i=new n;DE(t);var o=DE(i.set);return x3(r,function(u){b3(o,i,t(u),u)}),i}})});var BE=a(()=>{"use strict";var E3=y(),T3=Y(),P3=ne().remove;E3({target:"Map",proto:!0,real:!0,forced:!0},{deleteAll:function(){for(var r=T3(this),t=!0,n,i=0,o=arguments.length;i<o;i++)n=P3(r,arguments[i]),t=t&&n;return!!t}})});var HE=a(()=>{"use strict";var O3=y(),I3=Y(),vs=ne(),C3=vs.get,k3=vs.has,GE=vs.set;O3({target:"Map",proto:!0,real:!0,forced:!0},{emplace:function(r,t){var n=I3(this),i,o;return k3(n,r)?(i=C3(n,r),"update"in t&&(i=t.update(i,r,n),GE(n,r,i)),i):(o=t.insert(r,n),GE(n,r,o),o)}})});var UE=a((Oz,WE)=>{"use strict";var R3=F();WE.exports=function(e,r,t){for(var n=t?e:e.iterator,i=e.next,o,u;!(o=R3(i,n)).done;)if(u=r(o.value),u!==void 0)return u}});var de=a((Iz,KE)=>{"use strict";var _3=UE();KE.exports=function(e,r,t){return t?_3(e.entries(),function(n){return r(n[1],n[0])},!0):e.forEach(r)}});var VE=a(()=>{"use strict";var A3=y(),N3=V(),M3=Y(),j3=de();A3({target:"Map",proto:!0,real:!0,forced:!0},{every:function(r){var t=M3(this),n=N3(r,arguments.length>1?arguments[1]:void 0);return j3(t,function(i,o){if(!n(i,o,t))return!1},!0)!==!1}})});var zE=a(()=>{"use strict";var L3=y(),$3=V(),D3=Y(),YE=ne(),F3=de(),B3=YE.Map,G3=YE.set;L3({target:"Map",proto:!0,real:!0,forced:!0},{filter:function(r){var t=D3(this),n=$3(r,arguments.length>1?arguments[1]:void 0),i=new B3;return F3(t,function(o,u){n(o,u,t)&&G3(i,u,o)}),i}})});var QE=a(()=>{"use strict";var H3=y(),W3=V(),U3=Y(),K3=de();H3({target:"Map",proto:!0,real:!0,forced:!0},{find:function(r){var t=U3(this),n=W3(r,arguments.length>1?arguments[1]:void 0),i=K3(t,function(o,u){if(n(o,u,t))return{value:o}},!0);return i&&i.value}})});var JE=a(()=>{"use strict";var V3=y(),Y3=V(),z3=Y(),Q3=de();V3({target:"Map",proto:!0,real:!0,forced:!0},{findKey:function(r){var t=z3(this),n=Y3(r,arguments.length>1?arguments[1]:void 0),i=Q3(t,function(o,u){if(n(o,u,t))return{key:u}},!0);return i&&i.key}})});var ZE=a((Lz,XE)=>{"use strict";XE.exports=function(e,r){return e===r||e!==e&&r!==r}});var eT=a(()=>{"use strict";var J3=y(),X3=ZE(),Z3=Y(),e4=de();J3({target:"Map",proto:!0,real:!0,forced:!0},{includes:function(r){return e4(Z3(this),function(t){if(X3(t,r))return!0},!0)===!0}})});var rT=a(()=>{"use strict";var r4=y(),t4=Y(),n4=de();r4({target:"Map",proto:!0,real:!0,forced:!0},{keyOf:function(r){var t=n4(t4(this),function(n,i){if(n===r)return{key:i}},!0);return t&&t.key}})});var nT=a(()=>{"use strict";var i4=y(),a4=V(),o4=Y(),tT=ne(),u4=de(),s4=tT.Map,c4=tT.set;i4({target:"Map",proto:!0,real:!0,forced:!0},{mapKeys:function(r){var t=o4(this),n=a4(r,arguments.length>1?arguments[1]:void 0),i=new s4;return u4(t,function(o,u){c4(i,n(o,u,t),o)}),i}})});var aT=a(()=>{"use strict";var l4=y(),f4=V(),v4=Y(),iT=ne(),p4=de(),d4=iT.Map,h4=iT.set;l4({target:"Map",proto:!0,real:!0,forced:!0},{mapValues:function(r){var t=v4(this),n=f4(r,arguments.length>1?arguments[1]:void 0),i=new d4;return p4(t,function(o,u){h4(i,u,n(o,u,t))}),i}})});var oT=a(()=>{"use strict";var m4=y(),g4=Y(),y4=le(),q4=ne().set;m4({target:"Map",proto:!0,real:!0,arity:1,forced:!0},{merge:function(r){for(var t=g4(this),n=arguments.length,i=0;i<n;)y4(arguments[i++],function(o,u){q4(t,o,u)},{AS_ENTRIES:!0});return t}})});var uT=a(()=>{"use strict";var b4=y(),x4=D(),w4=Y(),S4=de(),E4=TypeError;b4({target:"Map",proto:!0,real:!0,forced:!0},{reduce:function(r){var t=w4(this),n=arguments.length<2,i=n?void 0:arguments[1];if(x4(r),S4(t,function(o,u){n?(n=!1,i=o):i=r(i,o,u,t)}),n)throw new E4("Reduce of empty map with no initial value");return i}})});var sT=a(()=>{"use strict";var T4=y(),P4=V(),O4=Y(),I4=de();T4({target:"Map",proto:!0,real:!0,forced:!0},{some:function(r){var t=O4(this),n=P4(r,arguments.length>1?arguments[1]:void 0);return I4(t,function(i,o){if(n(i,o,t))return!0},!0)===!0}})});var lT=a(()=>{"use strict";var C4=y(),cT=D(),k4=Y(),ps=ne(),R4=TypeError,_4=ps.get,A4=ps.has,N4=ps.set;C4({target:"Map",proto:!0,real:!0,forced:!0},{update:function(r,t){var n=k4(this),i=arguments.length;cT(t);var o=A4(n,r);if(!o&&i<3)throw new R4("Updating absent value");var u=o?_4(n,r):cT(i>2?arguments[2]:void 0)(r,n);return N4(n,r,t(u,r,n)),n}})});var hs=a((eQ,fT)=>{"use strict";var Ei=F(),ds=D(),Ti=N(),M4=Q(),j4=TypeError;fT.exports=function(r,t){var n=M4(this),i=ds(n.get),o=ds(n.has),u=ds(n.set),s=arguments.length>2?arguments[2]:void 0,c;if(!Ti(t)&&!Ti(s))throw new j4("At least one callback required");return Ei(o,n,r)?(c=Ei(i,n,r),Ti(t)&&(c=t(c),Ei(u,n,r,c))):Ti(s)&&(c=s(),Ei(u,n,r,c)),c}});var vT=a(()=>{"use strict";var L4=y(),$4=hs();L4({target:"Map",proto:!0,real:!0,forced:!0},{upsert:$4})});var pT=a(()=>{"use strict";var D4=y(),F4=hs();D4({target:"Map",proto:!0,real:!0,name:"upsert",forced:!0},{updateOrInsert:F4})});var hT=a((aQ,dT)=>{"use strict";var B4=kE();NE();$E();FE();BE();HE();VE();zE();QE();JE();eT();ls();fs();rT();nT();aT();oT();uT();sT();lT();vT();pT();dT.exports=B4});var gT=a((oQ,mT)=>{"use strict";mT.exports=hT()});var qT=a(()=>{"use strict";var G4=y(),H4=zr(),W4=ga().indexOf,U4=$u(),ms=H4([].indexOf),yT=!!ms&&1/ms([1],1,-0)<0,K4=yT||!U4("indexOf");G4({target:"Array",proto:!0,forced:K4},{indexOf:function(r){var t=arguments.length>1?arguments[1]:void 0;return yT?ms(this,r,t)||0:W4(this,r,t)}})});var xT=a((cQ,bT)=>{"use strict";qT();var V4=ie();bT.exports=V4("Array","indexOf")});var ST=a((lQ,wT)=>{"use strict";var Y4=B(),z4=xT(),gs=Array.prototype;wT.exports=function(e){var r=e.indexOf;return e===gs||Y4(gs,e)&&r===gs.indexOf?z4:r}});var TT=a((fQ,ET)=>{"use strict";var Q4=ST();ET.exports=Q4});var OT=a((vQ,PT)=>{"use strict";var J4=TT();PT.exports=J4});var CT=a((pQ,IT)=>{"use strict";var X4=OT();IT.exports=X4});var RT=a((dQ,kT)=>{"use strict";kT.exports=CT()});var YT=a(()=>{"use strict";var iG=y(),aG=Z(),VT=fn(),oG=C(),uG=oG(function(){VT(1)});iG({target:"Object",stat:!0,forced:uG},{keys:function(r){return VT(aG(r))}})});var QT=a((qJ,zT)=>{"use strict";YT();var sG=K();zT.exports=sG.Object.keys});var XT=a((bJ,JT)=>{"use strict";var cG=QT();JT.exports=cG});var eP=a((xJ,ZT)=>{"use strict";var lG=XT();ZT.exports=lG});var tP=a((wJ,rP)=>{"use strict";var fG=eP();rP.exports=fG});var iP=a((SJ,nP)=>{"use strict";nP.exports=tP()});var oP=a((EJ,aP)=>{aP.exports=iP()});var ks=`
  :host {
    all: initial;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .topbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2147483647;
    height: 40px;
    display: flex;
    align-items: center;
    padding: 0 12px;
    gap: 12px;
    font-size: 14px;
    transition: transform 0.2s ease, background-color 0.2s ease;

    /* Light mode (default) */
    background-color: rgba(255, 255, 255, 0.95);
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    color: #333;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  /* Dark mode */
  @media (prefers-color-scheme: dark) {
    .topbar {
      background-color: rgba(30, 30, 30, 0.95);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      color: #e0e0e0;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
  }

  .topbar.collapsed {
    transform: translateY(-100%);
  }

  .toggle-btn {
    position: fixed;
    top: 0;
    right: 20px;
    z-index: 2147483647;
    width: 32px;
    height: 20px;
    border: none;
    border-radius: 0 0 6px 6px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.2s ease, top 0.2s ease;
    
    /* Light mode */
    background-color: rgba(255, 255, 255, 0.95);
    color: #666;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  @media (prefers-color-scheme: dark) {
    .toggle-btn {
      background-color: rgba(30, 30, 30, 0.95);
      color: #aaa;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }
  }

  .toggle-btn:hover {
    background-color: rgba(200, 200, 200, 0.95);
  }

  @media (prefers-color-scheme: dark) {
    .toggle-btn:hover {
      background-color: rgba(60, 60, 60, 0.95);
    }
  }

  .topbar:not(.collapsed) + .toggle-btn {
    top: 40px;
  }

  .toggle-btn svg {
    width: 14px;
    height: 14px;
    transition: transform 0.2s ease;
  }

  .topbar.collapsed + .toggle-btn svg {
    transform: rotate(180deg);
  }

  .add-pin-btn {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 12px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
    transition: background-color 0.2s ease;

    /* Light mode */
    background-color: #007bff;
    color: white;
  }

  .add-pin-btn:hover {
    background-color: #0056b3;
  }

  @media (prefers-color-scheme: dark) {
    .add-pin-btn {
      background-color: #0a84ff;
    }
    .add-pin-btn:hover {
      background-color: #409cff;
    }
  }

  .search-input {
    flex: 0 0 200px;
    height: 28px;
    padding: 0 10px;
    border-radius: 6px;
    font-size: 13px;
    outline: none;
    transition: border-color 0.2s ease, background-color 0.2s ease;

    /* Light mode */
    background-color: #f5f5f5;
    border: 1px solid #ddd;
    color: #333;
  }

  .search-input::placeholder {
    color: #999;
  }

  .search-input:focus {
    border-color: #007bff;
    background-color: white;
  }

  @media (prefers-color-scheme: dark) {
    .search-input {
      background-color: #3a3a3a;
      border: 1px solid #555;
      color: #e0e0e0;
    }
    .search-input::placeholder {
      color: #888;
    }
    .search-input:focus {
      border-color: #0a84ff;
      background-color: #2a2a2a;
    }
  }

  .pin-list {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 4px 0;
    scrollbar-width: thin;
  }

  .pin-list::-webkit-scrollbar {
    height: 4px;
  }

  .pin-list::-webkit-scrollbar-track {
    background: transparent;
  }

  .pin-list::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 2px;
  }

  @media (prefers-color-scheme: dark) {
    .pin-list::-webkit-scrollbar-thumb {
      background-color: rgba(255, 255, 255, 0.2);
    }
  }

  .pin-item {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 12px;
    white-space: nowrap;
    cursor: pointer;
    transition: background-color 0.2s ease;

    /* Light mode */
    background-color: #e9ecef;
    color: #495057;
  }

  .pin-item:hover {
    background-color: #dee2e6;
  }

  @media (prefers-color-scheme: dark) {
    .pin-item {
      background-color: #3a3a3a;
      color: #d0d0d0;
    }
    .pin-item:hover {
      background-color: #4a4a4a;
    }
  }

  .empty-hint {
    color: #999;
    font-size: 12px;
    font-style: italic;
  }

  @media (prefers-color-scheme: dark) {
    .empty-hint {
      color: #777;
    }
  }

  .pin-label {
    max-width: 120px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .pin-delete {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: #999;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.2s ease, background-color 0.2s ease;
  }

  .pin-item:hover .pin-delete {
    opacity: 1;
  }

  .pin-delete:hover {
    background-color: rgba(255, 0, 0, 0.2);
    color: #ff4444;
  }

  @media (prefers-color-scheme: dark) {
    .pin-delete {
      color: #888;
    }
    .pin-delete:hover {
      background-color: rgba(255, 100, 100, 0.2);
      color: #ff6666;
    }
  }

  .pin-item.editing {
    background-color: #fff;
    border: 1px solid #007bff;
  }

  @media (prefers-color-scheme: dark) {
    .pin-item.editing {
      background-color: #2a2a2a;
      border-color: #0a84ff;
    }
  }

  .pin-input {
    width: 100px;
    height: 22px;
    padding: 0 6px;
    border: none;
    border-radius: 3px;
    font-size: 12px;
    background: transparent;
    color: inherit;
    outline: none;
  }

  .pin-input::selection {
    background-color: #007bff;
    color: white;
  }

  @media (prefers-color-scheme: dark) {
    .pin-input::selection {
      background-color: #0a84ff;
    }
  }

  .pin-item.invalid {
    opacity: 0.6;
    background-color: #ffe6e6;
    border: 1px solid #ffcccc;
  }

  .pin-item.invalid .pin-label {
    text-decoration: line-through;
    color: #cc0000;
  }
  
  @media (prefers-color-scheme: dark) {
    .pin-item.invalid {
      background-color: #4a2a2a;
      border-color: #6a3a3a;
    }
    .pin-item.invalid .pin-label {
      color: #ff6666;
    }
  }

  .pin-rebind {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: #999;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .pin-rebind:hover {
    background-color: rgba(0, 123, 255, 0.2);
    color: #007bff;
  }

  @media (prefers-color-scheme: dark) {
    .pin-rebind {
      color: #888;
    }
    .pin-rebind:hover {
      background-color: rgba(10, 132, 255, 0.2);
      color: #0a84ff;
    }
  }

  .toast {
    position: fixed;
    top: 48px;
    right: 16px;
    z-index: 2147483647;
    max-width: 280px;
    padding: 8px 10px;
    border-radius: 6px;
    font-size: 12px;
    line-height: 1.4;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;

    background-color: rgba(0, 0, 0, 0.75);
    color: #fff;
  }

  .toast.show {
    opacity: 1;
  }

  .toast.error {
    background-color: rgba(200, 60, 60, 0.9);
  }

  @media (prefers-color-scheme: dark) {
    .toast {
      background-color: rgba(20, 20, 20, 0.9);
      color: #f1f1f1;
    }
    .toast.error {
      background-color: rgba(160, 50, 50, 0.95);
    }
  }
`;function Ci(){return`pin_${Date.now()}_${Math.random().toString(36).substr(2,9)}`}function Vr(e=window.location.href){let r=new URL(e);return r.hash="",r.href}function Yt(){let e=["[data-scroll-container]",".scroll-container",".main-content","main",'[role="main"]',".content-wrapper"];for(let o of e){let u=document.querySelector(o);if(u&&u.scrollHeight>u.clientHeight+10)return u}let r=null,t=0,n=o=>{let s=window.getComputedStyle(o).overflowY;if(s==="auto"||s==="scroll"||s==="overlay"){let c=o.scrollHeight-o.clientHeight;c>50&&c>t&&(t=c,r=o)}};if(n(document.body),document.body.childNodes.forEach(o=>{o instanceof Element&&n(o)}),r&&t>100)return r;if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let i=document.querySelectorAll("*");for(let o of i){let u=window.getComputedStyle(o);if((u.overflowY==="auto"||u.overflowY==="scroll")&&o.scrollHeight>o.clientHeight+50)return o}return window}function wP(e){if(e.id)return`#${e.id}`;let r=e.tagName.toLowerCase(),t=Array.from(e.classList).slice(0,2).join(".");if(t){let o=`${r}.${t}`;if(document.querySelectorAll(o).length===1)return o}let n=[],i=e;for(;i&&i!==document.body&&i!==document.documentElement;){let o=i.tagName.toLowerCase();if(i.id){o=`#${i.id}`,n.unshift(o);break}else{let u=i.parentElement;if(u){let s=Array.from(u.children).filter(c=>c.tagName.toLowerCase()===i.tagName.toLowerCase());if(s.length>1){let c=s.indexOf(i)+1;o+=`:nth-of-type(${c})`}}n.unshift(o),i=i.parentElement}}return n.join(" > ")}function zt(e){if(e===window)return{scrollY:window.scrollY,scrollHeight:document.documentElement.scrollHeight,clientHeight:window.innerHeight};{let r=e;return{scrollY:r.scrollTop,scrollHeight:r.scrollHeight,clientHeight:r.clientHeight}}}function Rs(e,r){e===window?window.scrollTo({top:r,behavior:"smooth"}):e.scrollTo({top:r,behavior:"smooth"})}function ki(e){return e&&document.querySelector(e)||window}function Ri(e){let r=e||Yt(),{scrollY:t,scrollHeight:n,clientHeight:i}=zt(r),o=n-i;return o<=10?0:Math.round(t/o*100)}function _s(){let e=Yt(),{scrollY:r}=zt(e),t=Ri(e),n=`Page ${t}%`,i=null;return e!==window&&e instanceof Element&&(i=wP(e)),{id:Ci(),label:n,defaultLabel:n,type:"page",anchor:null,scrollY:r,percent:t,createdAt:Date.now(),isInvalid:!1,containerSelector:i}}var Ai="page_pins_data";async function Qt(){let r=(await chrome.storage.local.get(Ai))[Ai];return r?r.version<1?{...r,version:1}:r:{version:1,pins:{}}}async function Ni(e){await chrome.storage.local.set({[Ai]:e})}async function As(){let e=Vr();return(await Qt()).pins[e]||[]}async function Mi(e){let r=Vr(),t=await Qt();t.pins[r]||(t.pins[r]=[]),t.pins[r].push(e),await Ni(t),console.log(`[Page Pins] Pin added: ${e.label} (${e.id})`)}async function ze(e,r){let t=Vr(),n=await Qt(),i=n.pins[t];if(!i)return;let o=i.findIndex(u=>u.id===e);o!==-1&&(n.pins[t][o]={...i[o],...r},await Ni(n),console.log(`[Page Pins] Pin updated: ${e}`))}async function Ns(e){let r=Vr(),t=await Qt(),n=t.pins[r];n&&(t.pins[r]=n.filter(i=>i.id!==e),t.pins[r].length===0&&delete t.pins[r],await Ni(t),console.log(`[Page Pins] Pin deleted: ${e}`))}var i$=g(kr(),1),a$=g(qn(),1),o$=g(Mn(),1),u$=g(jn(),1),s$=g(Ln(),1);var fu=g(Wr(),1);function Cg(e,r,t,n,i,o,u){try{var s=e[o](u),c=s.value}catch(l){return void t(l)}s.done?r(c):fu.default.resolve(c).then(n,i)}function pr(e){return function(){var r=this,t=arguments;return new fu.default(function(n,i){var o=e.apply(r,t);function u(c){Cg(o,n,i,u,s,"next",c)}function s(c){Cg(o,n,i,u,s,"throw",c)}u(void 0)})}}function Ot(e,r){this.v=e,this.k=r}function Ue(e){return new Ot(e,0)}var vu=g(Wr(),1),Dg=g(qe(),1),Fg=g(Xn(),1);function xe(e){return function(){return new It(e.apply(this,arguments))}}function It(e){var r,t;function n(o,u){try{var s=e[o](u),c=s.value,l=c instanceof Ot;vu.default.resolve(l?c.v:c).then(function(f){if(l){var v=o==="return"?"return":"next";if(!c.k||f.done)return n(v,f);f=e[v](f).value}i(s.done?"return":"normal",f)},function(f){n("throw",f)})}catch(f){i("throw",f)}}function i(o,u){switch(o){case"return":r.resolve({value:u,done:!0});break;case"throw":r.reject(u);break;default:r.resolve({value:u,done:!1})}(r=r.next)?n(r.key,r.arg):t=null}this._invoke=function(o,u){return new vu.default(function(s,c){var l={key:o,arg:u,resolve:s,reject:c,next:null};t?t=t.next=l:(r=t=l,n(o,u))})},typeof e.return!="function"&&(this.return=void 0)}It.prototype[typeof Dg.default=="function"&&Fg.default||"@@asyncIterator"]=function(){return this},It.prototype.next=function(e){return this._invoke("next",e)},It.prototype.throw=function(e){return this._invoke("throw",e)},It.prototype.return=function(e){return this._invoke("return",e)};var c$=g(oe(),1),l$=g(lb(),1);function ue(e){var r,t=t$(e)?e.startContainer:e;return(r=t.ownerDocument)!==null&&r!==void 0?r:t}function t$(e){return"startContainer"in e}function Ve(e){if(n$(e))return e;var r=e,t=ue(r).createRange();return t.selectNodeContents(r),t}function n$(e){return"startContainer"in e}var wb=g(xb(),1);function Sb(e){if((0,wb.default)(e))return e}var jb=g(qe(),1),Lb=g(bo(),1),$b=g(Mu(),1);function Db(e,r){var t=e==null?null:typeof jb.default<"u"&&(0,Lb.default)(e)||e["@@iterator"];if(t!=null){var n,i,o,u,s=[],c=!0,l=!1;try{if(o=(t=t.call(e)).next,r===0){if(Object(t)!==t)return;c=!1}else for(;!(c=(n=o.call(t)).done)&&((0,$b.default)(s).call(s,n.value),s.length!==r);c=!0);}catch(f){l=!0,i=f}finally{try{if(!c&&t.return!=null&&(u=t.return(),Object(u)!==u))return}finally{if(l)throw i}}return s}}var Fb=g(la(),1),Bb=g(ja(),1);function pi(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=Array(r);t<r;t++)n[t]=e[t];return n}function ju(e,r){if(e){var t;if(typeof e=="string")return pi(e,r);var n=(0,Fb.default)(t={}.toString.call(e)).call(t,8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?(0,Bb.default)(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?pi(e,r):void 0}}function Gb(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ae(e,r){return Sb(e)||Db(e,r)||ju(e,r)||Gb()}var Hb=g(qe(),1),Wb=g(Xn(),1),Ub=g(jt(),1),Ft=g(Wr(),1);function Kr(e){var r,t,n,i=2;for(typeof Hb.default<"u"&&(t=Wb.default,n=Ub.default);i--;){if(t&&(r=e[t])!=null)return r.call(e);if(n&&(r=e[n])!=null)return new di(r.call(e));t="@@asyncIterator",n="@@iterator"}throw new TypeError("Object is not async iterable")}function di(e){function r(t){if(Object(t)!==t)return Ft.default.reject(new TypeError(t+" is not an object."));var n=t.done;return Ft.default.resolve(t.value).then(function(i){return{value:i,done:n}})}return di=function(n){this.s=n,this.n=n.next},di.prototype={s:null,n:null,next:function(){return r(this.n.apply(this.s,arguments))},return:function(n){var i=this.s.return;return i===void 0?Ft.default.resolve({value:n,done:!0}):r(i.apply(this.s,arguments))},throw:function(n){var i=this.s.return;return i===void 0?Ft.default.reject(n):r(i.apply(this.s,arguments))}},new di(e)}var LD=g(oe(),1);var RD=g(oe(),1),_D=g(ox(),1),AD=g(sx(),1),ND=g(kx(),1),MD=g(zx(),1),jD=g(Gu(),1);var bs=g(oe(),1);var kF=g(oe(),1);var Wu=g(oe(),1);function Bt(e,r){return e.equals?e.equals(r):r.equals?r.equals(e):e===r}function cw(e,r){return Bt(e.startChunk,r.startChunk)&&Bt(e.endChunk,r.endChunk)&&e.startIndex===r.startIndex&&e.endIndex===r.endIndex}function dr(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}var Hu=g(Rt(),1);var Gt=g(qe(),1),lw=g(jt(),1);function Ne(e){"@babel/helpers - typeof";return Ne=typeof Gt.default=="function"&&typeof lw.default=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Gt.default=="function"&&r.constructor===Gt.default&&r!==Gt.default.prototype?"symbol":typeof r},Ne(e)}var ww=g(xw(),1);function Sw(e,r){if(Ne(e)!="object"||!e)return e;var t=e[ww.default];if(t!==void 0){var n=t.call(e,r||"default");if(Ne(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(r==="string"?String:Number)(e)}function hi(e){var r=Sw(e,"string");return Ne(r)=="symbol"?r:r+""}function Ew(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),(0,Hu.default)(e,hi(n.key),n)}}function Ht(e,r,t){return r&&Ew(e.prototype,r),t&&Ew(e,t),(0,Hu.default)(e,"prototype",{writable:!1}),e}var Tw=g(Rt(),1);function hr(e,r,t){return(r=hi(r))in e?(0,Tw.default)(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var Pw=g(kr(),1);var mi="Iterator exhausted before seek ended.",Wt=function(){function e(r){dr(this,e),this.chunker=r,hr(this,"currentChunkPosition",0),hr(this,"offsetInChunk",0),this.seekTo(0)}return Ht(e,[{key:"currentChunk",get:function(){return this.chunker.currentChunk}},{key:"position",get:function(){return this.currentChunkPosition+this.offsetInChunk}},{key:"read",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;return this._readOrSeekTo(!0,this.position+t,n,i)}},{key:"readTo",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;return this._readOrSeekTo(!0,t,n)}},{key:"seekBy",value:function(t){this.seekTo(this.position+t)}},{key:"seekTo",value:function(t){this._readOrSeekTo(!1,t)}},{key:"seekToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._readOrSeekToChunk(!1,t,n)}},{key:"readToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._readOrSeekToChunk(!0,t,n)}},{key:"_readOrSeekToChunk",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=this.position,u="";if(this.chunker.precedesCurrentChunk(n))for(;!Bt(this.currentChunk,n);){var v=this._readToPreviousChunk(),p=Ae(v,2),d=p[0],m=p[1];if(t&&(u=d+u),m===null)throw new RangeError(mi)}else for(;!Bt(this.currentChunk,n);){var s=this._readToNextChunk(),c=Ae(s,2),l=c[0],f=c[1];if(t&&(u+=l),f===null)throw new RangeError(mi)}var h=this.currentChunkPosition+i;if(!t)this.seekTo(h);else return h>=this.position?u+=this.readTo(h):h>=o?(this.seekTo(h),u=(0,Pw.default)(u).call(u,0,h-o)):(this.seekTo(o),u=this.readTo(h)),u}},{key:"_readOrSeekTo",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1,u="";if(this.position<=n)for(;;){var s=this.currentChunkPosition+this.currentChunk.data.length;if(s<=n){var c=this._readToNextChunk(),l=Ae(c,2),f=l[0],v=l[1];if(t&&(u+=f),v===null){if(this.position===n||o)break;throw new RangeError(mi)}}else{var p=i?this.currentChunk.data.length:n-this.currentChunkPosition;t&&(u+=this.currentChunk.data.substring(this.offsetInChunk,p)),this.offsetInChunk=p,i&&this.seekBy(0);break}}else for(;this.position>n;)if(this.currentChunkPosition<=n){var d=i?0:n-this.currentChunkPosition;t&&(u=this.currentChunk.data.substring(d,this.offsetInChunk)+u),this.offsetInChunk=d;break}else{var m=this._readToPreviousChunk(),h=Ae(m,2),q=h[0],b=h[1];if(t&&(u=q+u),b===null){if(o)break;throw new RangeError(mi)}}if(t)return u}},{key:"_readToNextChunk",value:function(){var t=this.currentChunk.data.substring(this.offsetInChunk),n=this.currentChunk.data.length,i=this.chunker.nextChunk();return i!==null?(this.currentChunkPosition+=n,this.offsetInChunk=0):this.offsetInChunk=n,[t,i]}},{key:"_readToPreviousChunk",value:function(){var t=this.currentChunk.data.substring(0,this.offsetInChunk),n=this.chunker.previousChunk();return n!==null?(this.currentChunkPosition-=this.currentChunk.data.length,this.offsetInChunk=this.currentChunk.data.length):this.offsetInChunk=0,[t,n]}}]),e}();function Iw(e,r){return Uu.apply(this,arguments)}function Uu(){return Uu=pr(Wu.default.mark(function e(r,t){var n,i,o,u,s,c,l,f,v,p,d,m,h,q,b,x,k,O,w,E,S,P,j=arguments;return Wu.default.wrap(function(I){for(;;)switch(I.prev=I.next){case 0:n=j.length>2&&j[2]!==void 0?j[2]:{},i=n.minimalContext,o=i===void 0?!1:i,u=n.minimumQuoteLength,s=u===void 0?0:u,c=n.maxWordLength,l=c===void 0?50:c,f=new Wt(t()),v=new Wt(t()),f.seekToChunk(r.startChunk,r.startIndex),p=f.readToChunk(r.endChunk,r.endIndex),d="",m="",h=function(){return d.length+p.length+m.length},h()<s&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),q=Math.floor((s-h())/2),d=f.read(-q,!1,!0)+d,h()<s&&(f.seekToChunk(r.endChunk,r.endIndex+m.length),b=s-h(),m=m+f.read(b,!1,!0),h()<s&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),x=s-h(),d=f.read(-x,!1,!0)+d))),o||(f.seekToChunk(r.startChunk,r.startIndex-d.length),d=gi(f,l,!0)+d,f.seekToChunk(r.endChunk,r.endIndex+m.length),m=m+gi(f,l,!1));case 11:return k={type:"TextQuoteSelector",exact:p,prefix:d,suffix:m},O=yi(k)(t()),I.next=16,O.next();case 16:if(w=I.sent,!(!w.done&&cw(w.value,r))){I.next=21;break}return I.next=20,O.next();case 20:w=I.sent;case 21:if(!w.done){I.next=23;break}return I.abrupt("return",k);case 23:if(E=w.value,f.seekToChunk(r.startChunk,r.startIndex-d.length),v.seekToChunk(E.startChunk,E.startIndex-d.length),S=Ow(f,v,!0),S!==void 0&&!o&&(S=gi(f,l,!0)+S),f.seekToChunk(r.endChunk,r.endIndex+m.length),v.seekToChunk(E.endChunk,E.endIndex+m.length),P=Ow(f,v,!1),P!==void 0&&!o&&(P=P+gi(f,l,!1)),!o){I.next=44;break}if(!(S!==void 0&&(P===void 0||S.length<=P.length))){I.next=37;break}d=S+d,I.next=42;break;case 37:if(P===void 0){I.next=41;break}m=m+P,I.next=42;break;case 41:throw new Error("Target cannot be disambiguated; how could that have happened\u203D");case 42:I.next=46;break;case 44:S!==void 0&&(d=S+d),P!==void 0&&(m=m+P);case 46:I.next=11;break;case 48:case"end":return I.stop()}},e)})),Uu.apply(this,arguments)}function Ow(e,r,t){for(var n="";;){var i=void 0;try{i=e.read(t?-1:1)}catch{return}n=t?i+n:n+i;var o=void 0;try{o=r.read(t?-1:1)}catch(u){if(!(u instanceof RangeError))throw u}if(i!==o)return n}}function gi(e){for(var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1/0,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,n="";n.length<r;){var i=void 0;try{i=e.read(t?-1:1)}catch(o){if(!(o instanceof RangeError))throw o;break}if(GD(i)){e.seekBy(t?1:-1);break}n=t?i+n:n+i}return n}function GD(e){return/^\s+$/.test(e)}var hS=g(kr(),1),mS=g(qn(),1),gS=g(Mn(),1),yS=g(jn(),1),qS=g(Ln(),1);var Yu=g(oe(),1),bS=g(Jw(),1),xS=g(vS(),1);function pS(e,r){var t;if(typeof gS.default>"u"||(0,yS.default)(e)==null){if(Array.isArray(e)||(t=EF(e))||r&&e&&typeof e.length=="number"){t&&(e=t);var n=0,i=function(){};return{s:i,n:function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}},e:function(l){throw l},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var o=!0,u=!1,s;return{s:function(){t=(0,qS.default)(e)},n:function(){var l=t.next();return o=l.done,l},e:function(l){u=!0,s=l},f:function(){try{!o&&t.return!=null&&t.return()}finally{if(u)throw s}}}}function EF(e,r){var t;if(e){if(typeof e=="string")return dS(e,r);var n=(0,hS.default)(t=Object.prototype.toString.call(e)).call(t,8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return(0,mS.default)(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return dS(e,r)}}function dS(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=new Array(r);t<r;t++)n[t]=e[t];return n}function yi(e){return function(){var r=xe(Yu.default.mark(function n(i){var o,u,s,c,l,f,v,p,d,m,h,q,b,x,k,O,w,E,S,P,j,he,I,X,me,z,$;return Yu.default.wrap(function(T){for(;;)switch(T.prev=T.next){case 0:o=e.exact,u=e.prefix||"",s=e.suffix||"",c=u+o+s,l=[],f=!0;case 6:v=i.currentChunk,p=v.data,d=[],m=pS(l),T.prev=10,m.s();case 12:if((h=m.n()).done){T.next=27;break}if(q=h.value,b=q.charactersMatched,q.endChunk===void 0&&(x=u.length+o.length-b,x<=p.length&&(q.endChunk=v,q.endIndex=x)),q.startChunk===void 0&&(k=u.length-b,(k<p.length||q.endChunk!==void 0)&&(q.startChunk=v,q.startIndex=k)),O=c.length-b,!(O<=p.length)){T.next=24;break}if(!(0,bS.default)(p).call(p,c.substring(b))){T.next=22;break}return T.next=22,q;case 22:T.next=25;break;case 24:p===c.substring(b,b+p.length)&&(q.charactersMatched+=p.length,d.push(q));case 25:T.next=12;break;case 27:T.next=32;break;case 29:T.prev=29,T.t0=T.catch(10),m.e(T.t0);case 32:return T.prev=32,m.f(),T.finish(32);case 35:if(l=d,!(c.length<=p.length)){T.next=49;break}w=0;case 38:if(!(w<=p.length)){T.next=49;break}if(E=p.indexOf(c,w),E!==-1){T.next=42;break}return T.abrupt("break",49);case 42:if(w=E+1,!(E===0&&c.length===0&&!f)){T.next=45;break}return T.abrupt("continue",38);case 45:return T.next=47,{startChunk:v,startIndex:E+u.length,endChunk:v,endIndex:E+u.length+o.length};case 47:T.next=38;break;case 49:for(S=[],P=Math.max(p.length-c.length+1,0),j=function(je){var Is=p[je];S=(0,xS.default)(S).call(S,function(hP){return Is===c[je-hP]}),Is===c[0]&&S.push(je)},he=P;he<p.length;he++)j(he);I=pS(S);try{for(I.s();!(X=I.n()).done;)me=X.value,z=p.length-me,$={charactersMatched:z},z>=u.length+o.length&&($.endChunk=v,$.endIndex=me+u.length+o.length),(z>u.length||$.endChunk!==void 0)&&($.startChunk=v,$.startIndex=me+u.length),l.push($)}catch(yr){I.e(yr)}finally{I.f()}f=!1;case 56:if(i.nextChunk()!==null){T.next=6;break}case 57:case"end":return T.stop()}},n,null,[[10,29,32,35]])}));function t(n){return r.apply(this,arguments)}return t}()}var IF=g(oe(),1);var TF=g(kr(),1),PF=g(Gu(),1);var CF=g(oe(),1);var Vt=g(DS(),1);var BS=g(ei(),1),GS=g(Rt(),1);var Ju=g(ri(),1),FS=g(kt(),1);function Ye(e,r){var t;return Ye=Ju.default?(0,FS.default)(t=Ju.default).call(t):function(n,i){return n.__proto__=i,n},Ye(e,r)}function Xu(e,r){if(typeof r!="function"&&r!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=(0,BS.default)(r&&r.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),(0,GS.default)(e,"prototype",{writable:!1}),r&&Ye(e,r)}function HS(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function WS(e,r){if(r&&(Ne(r)=="object"||typeof r=="function"))return r;if(r!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return HS(e)}var US=g(ri(),1),KS=g(kt(),1),Zu=g(Zn(),1);function mr(e){var r;return mr=US.default?(0,KS.default)(r=Zu.default).call(r):function(t){return t.__proto__||(0,Zu.default)(t)},mr(e)}var qs=g(gT(),1),DT=g(ei(),1);var _T=g(RT(),1);function AT(e){try{var r;return(0,_T.default)(r=Function.toString.call(e)).call(r,"[native code]")!==-1}catch{return typeof e=="function"}}var MT=g(qi(),1),jT=g(Mu(),1),LT=g(kt(),1);var NT=g(qi(),1);function ys(){try{var e=!Boolean.prototype.valueOf.call((0,NT.default)(Boolean,[],function(){}))}catch{}return(ys=function(){return!!e})()}function $T(e,r,t){if(ys())return MT.default.apply(null,arguments);var n=[null];(0,jT.default)(n).apply(n,r);var i=new((0,LT.default)(e).apply(e,n));return t&&Ye(i,t.prototype),i}function Kt(e){var r=typeof qs.default=="function"?new qs.default:void 0;return Kt=function(n){if(n===null||!AT(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(r!==void 0){if(r.has(n))return r.get(n);r.set(n,i)}function i(){return $T(n,arguments,mr(this).constructor)}return i.prototype=(0,DT.default)(n.prototype,{constructor:{value:i,enumerable:!1,writable:!0,configurable:!0}}),Ye(i,n)},Kt(e)}function GT(e,r){var t=ue(e),n=t.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode:function(d){return!r||r.intersectsNode(d)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),i=FT(e.startContainer,e.startOffset),o=Ae(i,2),u=o[0],s=o[1];for(n.currentNode=u;s===u.length&&n.nextNode();)u=n.currentNode,s=0;e.setStart(u,s);var c=FT(e.endContainer,e.endOffset),l=Ae(c,2),f=l[0],v=l[1];for(n.currentNode=f;v===0&&n.previousNode();)f=n.currentNode,v=f.length;return e.setEnd(f,v),e}function FT(e,r){var t;if(BT(e))return[e,r];var n;if(Z4(e))n=e;else if(r<e.childNodes.length)n=e.childNodes[r];else{for(n=e;n.nextSibling===null;){if(n.parentNode===null)throw new Error("not implemented");n=n.parentNode}n=n.nextSibling}if(BT(n))return[n,0];var i=(t=e.ownerDocument)!==null&&t!==void 0?t:e,o=i.createTreeWalker(i,NodeFilter.SHOW_TEXT);if(o.currentNode=n,o.nextNode()!==null)return[o.currentNode,0];if(o.previousNode()!==null)return[o.currentNode,o.currentNode.length];throw new Error("Document contains no text nodes.")}function BT(e){return e.nodeType===Node.TEXT_NODE}function Z4(e){return e.nodeType===Node.PROCESSING_INSTRUCTION_NODE||e.nodeType===Node.COMMENT_NODE||e.nodeType===Node.TEXT_NODE}function WT(e){var r=eG();return function(){var n=mr(e),i;if(r){var o=mr(this).constructor;i=(0,Vt.default)(n,arguments,o)}else i=n.apply(this,arguments);return WS(this,i)}}function eG(){if(typeof Reflect>"u"||!Vt.default||Vt.default.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call((0,Vt.default)(Boolean,[],function(){})),!0}catch{return!1}}var Pi=function(e){Xu(t,e);var r=WT(t);function t(n){return dr(this,t),r.call(this,n||"Scope contains no text nodes.")}return t}(Kt(TypeError)),rG=function(e){Xu(t,e);var r=WT(t);function t(n){return dr(this,t),r.call(this,n||"Cannot convert node to chunk, as it falls outside of chunker\u2019s scope.")}return t}(Kt(TypeError)),gr=function(){function e(r){var t=this;if(dr(this,e),hr(this,"scope",void 0),hr(this,"iter",void 0),this.scope=Ve(r),this.iter=ue(r).createNodeIterator(this.scope.commonAncestorContainer,NodeFilter.SHOW_TEXT,{acceptNode:function(o){return t.scope.intersectsNode(o)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),this.iter.nextNode(),!HT(this.iter.referenceNode)){var n=this.iter.nextNode();if(n===null)throw new Pi}}return Ht(e,[{key:"currentChunk",get:function(){var t=this.iter.referenceNode;if(!HT(t))throw new Pi;return this.nodeToChunk(t)}},{key:"nodeToChunk",value:function(t){if(!this.scope.intersectsNode(t))throw new rG;var n=t===this.scope.startContainer?this.scope.startOffset:0,i=t===this.scope.endContainer?this.scope.endOffset:t.length;return{node:t,startOffset:n,endOffset:i,data:t.data.substring(n,i),equals:function(u){return u.node===this.node&&u.startOffset===this.startOffset&&u.endOffset===this.endOffset}}}},{key:"rangeToChunkRange",value:function(t){t=t.cloneRange(),t.compareBoundaryPoints(Range.START_TO_START,this.scope)===-1&&t.setStart(this.scope.startContainer,this.scope.startOffset),t.compareBoundaryPoints(Range.END_TO_END,this.scope)===1&&t.setEnd(this.scope.endContainer,this.scope.endOffset);var n=GT(t,this.scope),i=this.nodeToChunk(n.startContainer),o=n.startOffset-i.startOffset,u=this.nodeToChunk(n.endContainer),s=n.endOffset-u.startOffset;return{startChunk:i,startIndex:o,endChunk:u,endIndex:s}}},{key:"chunkRangeToRange",value:function(t){var n=ue(this.scope).createRange();return n.setStart(t.startChunk.node,t.startIndex+t.startChunk.startOffset),n.setEnd(t.endChunk.node,t.endIndex+t.endChunk.startOffset),n}},{key:"nextChunk",value:function(){return this.iter.pointerBeforeReferenceNode&&this.iter.nextNode(),this.iter.nextNode()?this.currentChunk:null}},{key:"previousChunk",value:function(){return this.iter.pointerBeforeReferenceNode||this.iter.previousNode(),this.iter.previousNode()?this.currentChunk:null}},{key:"precedesCurrentChunk",value:function(t){return this.currentChunk===null?!1:!!(this.currentChunk.node.compareDocumentPosition(t.node)&Node.DOCUMENT_POSITION_PRECEDING)}}]),e}();function HT(e){return e.nodeType===Node.TEXT_NODE}function UT(e,r){return xs.apply(this,arguments)}function xs(){return xs=pr(bs.default.mark(function e(r,t){var n,i,o,u=arguments;return bs.default.wrap(function(c){for(;;)switch(c.prev=c.next){case 0:return n=u.length>2&&u[2]!==void 0?u[2]:{},i=Ve(t??ue(r)),o=new gr(i),c.next=5,Iw(o.rangeToChunkRange(r),function(){return new gr(i)},n);case 5:return c.abrupt("return",c.sent);case 6:case"end":return c.stop()}},e)})),xs.apply(this,arguments)}var ws=g(oe(),1);function KT(e){var r=yi(e);return function(){var t=xe(ws.default.mark(function i(o){var u,s,c,l,f,v,p,d;return ws.default.wrap(function(h){for(;;)switch(h.prev=h.next){case 0:h.prev=0,u=new gr(o),h.next=11;break;case 4:if(h.prev=4,h.t0=h.catch(0),!(h.t0 instanceof Pi)){h.next=10;break}return h.abrupt("return");case 10:throw h.t0;case 11:s=!0,c=!1,h.prev=13,f=Kr(r(u));case 15:return h.next=17,Ue(f.next());case 17:return v=h.sent,s=v.done,h.next=21,Ue(v.value);case 21:if(p=h.sent,s){h.next=29;break}return d=p,h.next=26,u.chunkRangeToRange(d);case 26:s=!0,h.next=15;break;case 29:h.next=35;break;case 31:h.prev=31,h.t1=h.catch(13),c=!0,l=h.t1;case 35:if(h.prev=35,h.prev=36,!(!s&&f.return!=null)){h.next=40;break}return h.next=40,Ue(f.return());case 40:if(h.prev=40,!c){h.next=43;break}throw l;case 43:return h.finish(40);case 44:return h.finish(35);case 45:case"end":return h.stop()}},i,null,[[0,4],[13,31,35,45],[36,,40,44]])}));function n(i){return t.apply(this,arguments)}return n}()}var tG=g(oe(),1);var nG=g(oe(),1);var vG=g(oP(),1),pG=g(kr(),1),dG=g(qn(),1),hG=g(Mn(),1),mG=g(jn(),1),gG=g(Ln(),1);var Ss=15,Es=32;function sP(e){return e.tagName==="IMG"}function yG(e){return sP(e)?"":(e.textContent||"").replace(/\s+/g," ").trim()}function qG(e){let r=e.alt||"",t=e.src||"";return{exact:`[IMG:${r||t.split("/").pop()?.split("?")[0]||"image"}]`,prefix:"",suffix:""}}function cP(e){let r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null),t=r.nextNode();for(;t;){if((t.textContent||"").trim().length>0)return t;t=r.nextNode()}return null}function bG(e,r=Es){let t=e.textContent||"";if(!t)return null;let n=document.createRange(),i=Math.min(t.length,r);return n.setStart(e,0),n.setEnd(e,i),n}function lP(e,r=Es){if(!e.collapsed)return e;let t=e.startContainer,n=e.startOffset;if(t.nodeType!==Node.TEXT_NODE)if(t instanceof Element){let f=cP(t);if(!f)return null;t=f,n=0}else return null;let i=t,o=i.textContent||"";if(!o)return null;let u=Math.floor(r/2),s=Math.max(0,Math.min(n,o.length)-u),c=Math.min(o.length,s+r),l=document.createRange();return l.setStart(i,s),l.setEnd(i,c),l}async function xG(e){if(!e)return null;let r=lP(e);if(!r||r.toString().trim()==="")return null;try{let t=await UT(r);return{exact:t.exact,prefix:t.prefix,suffix:t.suffix}}catch(t){return console.warn("[Page Pins] Failed to describe text quote:",t),null}}function wG(e){let r=cP(e);return r?bG(r,Es):null}async function Oi(e,r){if(!e||!e.exact||e.exact.startsWith("[IMG:"))return null;let t={type:"TextQuoteSelector",exact:e.exact,prefix:e.prefix,suffix:e.suffix},n={type:"TextQuoteSelector",exact:e.exact},i=async(s,c)=>{try{let f=await KT(s)(c).next();return f.done?null:f.value}catch(l){return console.warn("[Page Pins] Failed to match text quote:",l),null}},o=r||document.body,u=await i(t,o);return u||(u=await i(n,o),u)||r&&r!==document.body&&(u=await i(t,document.body),u||(u=await i(n,document.body),u))?u:null}async function Ts(e,r){if(!e||!e.exact)return null;if(e.exact.startsWith("[IMG:")){let i=e.exact.slice(5,-1),o=[r||document];r&&r!==document.body&&o.push(document);for(let u of o){let s=u.querySelectorAll("img");for(let c of s)if(c.alt===i||c.src.includes(i))return c}return null}let t=await Oi(e,r);if(!t)return null;let n=t.commonAncestorContainer;return n instanceof Element?n:n.parentElement}function SG(e,r,t){if(t&&t.exact&&!t.exact.startsWith("[IMG:")){let n=t.exact.replace(/\s+/g," ").trim();if(n)return n.length<=Ss?n:n.slice(0,Ss)+"\u2026"}if(e){let n=yG(e);if(n){let i=n.slice(0,Ss);return i.length<n.length?i+"\u2026":i}if(e.tagName==="IMG"){let i=e;if(i.alt){let o=i.alt.slice(0,10);return"\u56FE\u7247\uFF1A"+(o.length<i.alt.length?o+"\u2026":o)}return"\u56FE\u7247"}}return`Page ${r}%`}function uP(e){if(e.id)return`#${e.id}`;let r=[],t=e;for(;t&&t!==document.body;){let n=t.tagName.toLowerCase();if(t.id){n=`#${t.id}`,r.unshift(n);break}let i=t.parentElement;if(i){let o=Array.from(i.children).filter(u=>u.tagName===t.tagName);if(o.length>1){let u=o.indexOf(t)+1;n+=`:nth-of-type(${u})`}}r.unshift(n),t=i}return r.length>0?r.join(" > "):null}async function Ps(e,r){let t=Yt(),{scrollY:n}=zt(t),i=Ri(t),o=window.getSelection(),u=o&&!o.isCollapsed?o.getRangeAt(0).cloneRange():null,s=u?.commonAncestorContainer,l=(s?s instanceof Element?e.contains(s):s.parentElement?e.contains(s.parentElement):!1:!1)?u:null;l&&o.removeAllRanges();let f=null,v=l||r||null;if(v&&v.collapsed&&(v=lP(v)),(!v||v.toString().trim()==="")&&(v=wG(e)),sP(e)?f=qG(e):f=await xG(v),!f)throw new Error("No text anchor available for this element");let p=SG(e,i,f||void 0),d=null;t!==window&&t instanceof Element&&(d=uP(t));let m=l||v,h=m?m.commonAncestorContainer instanceof Element?m.commonAncestorContainer:m.commonAncestorContainer.parentElement:e,q=h?uP(h):null;return{id:Ci(),label:p,defaultLabel:p,type:"element",anchor:f,scrollY:n,percent:i,createdAt:Date.now(),isInvalid:!1,containerSelector:d,textElementSelector:q}}function fP(e,r=2e3){let t=e.getClientRects();if(t.length===0)return;let n=[];for(let i=0;i<t.length;i++){let o=t[i];if(o.width===0||o.height===0)continue;let u=document.createElement("div");u.style.position="fixed",u.style.left=`${o.left}px`,u.style.top=`${o.top}px`,u.style.width=`${o.width}px`,u.style.height=`${o.height}px`,u.style.backgroundColor="rgba(255, 235, 59, 0.4)",u.style.pointerEvents="none",u.style.zIndex="2147483647",u.style.transition="opacity 0.3s ease",document.body.appendChild(u),n.push(u)}n.length!==0&&setTimeout(()=>{n.forEach(i=>i.style.opacity="0"),setTimeout(()=>{n.forEach(i=>i.remove())},300)},r)}function Os(e,r=2e3){let t=e.style.outline,n=e.style.backgroundColor,i=e.style.transition;e.style.transition="background-color 0.3s ease, outline 0.3s ease",e.style.outline="2px solid #007bff",e.style.backgroundColor="rgba(0, 123, 255, 0.1)",setTimeout(()=>{e.style.backgroundColor="rgba(0, 123, 255, 0)",e.style.outline="transparent",setTimeout(()=>{e.style.outline=t,e.style.backgroundColor=n,e.style.transition=i},300)},r)}function vP(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),o=n.scrollTop+t.top-i.top-100;n.scrollTo({top:o,behavior:"smooth"})}return new Promise(n=>setTimeout(n,600))}function pP(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),o=n.scrollTop+t.top-i.top-100;n.scrollTo({top:o,behavior:"smooth"})}return new Promise(n=>setTimeout(n,600))}function EG(){return`
    <style>${ks}</style>
    
    <div class="topbar" id="topbar">
      <button class="add-pin-btn" id="add-pin-btn">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Pin
      </button>
      
      <input 
        type="text" 
        class="search-input" 
        id="search-input" 
        placeholder="\u67E5\u627E\u5B9A\u4F4D..."
      />
      
      <div class="pin-list" id="pin-list">
        <span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>
      </div>
    </div>
    
    <button class="toggle-btn" id="toggle-btn" title="\u6298\u53E0/\u5C55\u5F00">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>

    <div class="toast" id="toast" role="status" aria-live="polite"></div>
  `}var Ii=class{constructor(){this.isCollapsed=!1;this.pins=[];this.isSelecting=!1;this.rebindPinId=null;this.editingPinId=null;this.lastHighlightedElement=null;this.toastTimeout=null;this.previousCursor=null;this.hostElement=document.createElement("div"),this.hostElement.id="page-pins-root",this.shadowRoot=this.hostElement.attachShadow({mode:"closed"}),this.shadowRoot.innerHTML=EG(),this.setupEventListeners(),this.setupGlobalListeners()}setupGlobalListeners(){document.addEventListener("click",r=>this.handleGlobalClick(r),!0),document.addEventListener("mouseover",r=>{this.isSelecting&&!this.hostElement.contains(r.target)&&this.handleSelectionHover(r.target)},!0),document.addEventListener("mousedown",r=>{(this.isSelecting||r.altKey)&&this.hostElement.contains(r.target)},!0),document.addEventListener("keydown",r=>{r.key==="Escape"&&this.isSelecting&&(this.setSelectionMode(!1),this.showToast("\u5DF2\u53D6\u6D88\u91CD\u65B0\u7ED1\u5B9A"))})}handleSelectionHover(r){this.lastHighlightedElement&&this.lastHighlightedElement!==r&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null),r instanceof HTMLElement&&(r.style.outline="2px dashed #007bff",this.lastHighlightedElement=r)}clearHoverHighlight(){this.lastHighlightedElement&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null)}setSelectionMode(r){this.isSelecting=r,r?(this.previousCursor===null&&(this.previousCursor=document.body.style.cursor||""),document.body.style.cursor="crosshair"):this.previousCursor!==null&&(document.body.style.cursor=this.previousCursor,this.previousCursor=null),r||(this.clearHoverHighlight(),this.rebindPinId=null)}handleGlobalClick(r){if(this.hostElement.contains(r.target))return;let t=this.getEventTargetElement(r);if(t){if(r.altKey&&!this.isSelecting){r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,null);return}this.isSelecting&&(r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,this.rebindPinId),this.setSelectionMode(!1))}}getEventTargetElement(r){let t=r.target;return t?t instanceof Element?t:t.parentElement:null}getRangeFromPoint(r){let t=document;if(t.caretRangeFromPoint)return t.caretRangeFromPoint(r.clientX,r.clientY);let n=t.caretPositionFromPoint?.(r.clientX,r.clientY);if(n&&n.offsetNode){let i=document.createRange();return i.setStart(n.offsetNode,n.offset),i.collapse(!0),i}return null}isRangeWithinElement(r,t){let n=r.commonAncestorContainer;return n instanceof Element?t.contains(n):n.parentElement?t.contains(n.parentElement):!1}showToast(r,t="info"){let n=this.shadowRoot.getElementById("toast");if(n){if(!r){this.hideToast();return}n.textContent=r,n.classList.remove("info","error"),n.classList.add("show"),t==="error"&&n.classList.add("error"),this.toastTimeout&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.hideToast()},2e3)}}hideToast(){let r=this.shadowRoot.getElementById("toast");r&&(r.classList.remove("show","info","error"),r.textContent="")}async handleElementSelection(r,t,n){try{let i=t?this.getRangeFromPoint(t):null,o=i&&this.isRangeWithinElement(i,r)?i:null;if(Os(r),n){let u=this.pins.find(s=>s.id===n);if(u){let s=await Ps(r,o);u.anchor=s.anchor,u.scrollY=s.scrollY,u.percent=s.percent,u.containerSelector=s.containerSelector,u.textElementSelector=s.textElementSelector,u.isInvalid=!1,await ze(u.id,{anchor:u.anchor,scrollY:u.scrollY,percent:u.percent,containerSelector:u.containerSelector,textElementSelector:u.textElementSelector,isInvalid:!1}),this.renderPinList(),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\u6210\u529F"),console.log(`[Page Pins] Pin rebound: ${u.label}`)}}else{let u=await Ps(r,o);await Mi(u),this.pins.push(u),this.renderPinList(u.id),console.log(`[Page Pins] Element Pin created: ${u.label}`)}}catch(i){console.error("[Page Pins] Failed to process element selection:",i),this.showToast("\u65E0\u6CD5\u521B\u5EFA\u8BE5\u4F4D\u7F6E\u7684 Pin","error")}}startRebind(r){this.rebindPinId=r,this.setSelectionMode(!0),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\uFF1A\u8BF7\u70B9\u51FB\u9875\u9762\u5143\u7D20"),console.log(`[Page Pins] Started rebinding for pin: ${r}. Please click on an element.`)}mount(){let r=async()=>{document.body?(document.body.prepend(this.hostElement),console.log("[Page Pins] Top bar mounted successfully"),await this.loadPins()):console.error("[Page Pins] document.body not available")};document.readyState==="loading"?(document.addEventListener("DOMContentLoaded",r),console.log("[Page Pins] Waiting for DOMContentLoaded...")):r()}unmount(){this.hostElement.remove(),console.log("[Page Pins] Top bar unmounted")}getAnchorScope(r,t){if(r.textElementSelector){let n=document.querySelector(r.textElementSelector);if(n)return n}if(t instanceof Element&&t!==document.body)return t}async isElementPinValid(r){if(!r.anchor)return!1;let t=ki(r.containerSelector),n=this.getAnchorScope(r,t);return r.anchor.exact.startsWith("[IMG:")?!!await Ts(r.anchor,n):!!await Oi(r.anchor,n)}async loadPins(){try{this.pins=await As();for(let r of this.pins)r.type==="element"&&r.anchor&&await this.isElementPinValid(r)&&r.isInvalid&&(r.isInvalid=!1,await ze(r.id,{isInvalid:!1}));this.renderPinList(),console.log(`[Page Pins] Loaded ${this.pins.length} pins for current URL`)}catch(r){console.error("[Page Pins] Failed to load pins:",r)}}renderPinList(r){let t=this.shadowRoot.getElementById("pin-list");if(t){if(this.pins.length===0){t.innerHTML='<span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>';return}t.innerHTML=this.pins.map(n=>{if(this.editingPinId===n.id)return`
                    <div class="pin-item editing" data-pin-id="${n.id}">
                        <input type="text" class="pin-input" value="${this.escapeHtml(n.label)}" data-pin-id="${n.id}" />
                    </div>
                `;let o=n.isInvalid?"invalid":"",u=n.isInvalid?`<button class="pin-rebind" data-pin-id="${n.id}" title="\u91CD\u65B0\u7ED1\u5B9A">\u21BB</button>`:"";return`
                <div class="pin-item ${o}" data-pin-id="${n.id}">
                    <span class="pin-label">${this.escapeHtml(n.label)}</span>
                    ${u}
                    <button class="pin-delete" data-pin-id="${n.id}" title="\u5220\u9664">\xD7</button>
                </div>
            `}).join(""),this.pins.forEach(n=>{let i=t.querySelector(`[data-pin-id="${n.id}"]`);if(!i)return;if(this.editingPinId===n.id){let u=i.querySelector(".pin-input");u&&(u.focus(),u.select(),u.addEventListener("keydown",s=>{s.key==="Enter"?(s.preventDefault(),this.saveRename(n.id,u.value)):s.key==="Escape"&&(s.preventDefault(),this.cancelRename(n))}),u.addEventListener("blur",()=>{setTimeout(()=>{this.editingPinId===n.id&&this.saveRename(n.id,u.value)},100)}),u.addEventListener("click",s=>s.stopPropagation()))}else{i.addEventListener("click",c=>{let l=c.target;if(l.classList.contains("pin-rebind")){c.stopPropagation(),this.startRebind(n.id);return}!l.classList.contains("pin-delete")&&!l.classList.contains("pin-rebind")&&!this.editingPinId&&this.navigateToPin(n)});let u=i.querySelector(".pin-label");u&&u.addEventListener("dblclick",c=>{c.stopPropagation(),this.startRename(n.id)});let s=i.querySelector(".pin-delete");s&&s.addEventListener("click",c=>{c.stopPropagation(),this.handleDeletePin(n.id)})}}),r&&this.startRename(r)}}startRename(r){this.editingPinId=r,this.renderPinList()}async saveRename(r,t){let n=this.pins.find(s=>s.id===r);if(!n)return;let o=t.trim()||n.defaultLabel,u=o.length>15?o.slice(0,15)+"\u2026":o;n.label=u,this.editingPinId=null;try{await ze(r,{label:u}),console.log(`[Page Pins] Pin renamed to: ${u}`)}catch(s){console.error("[Page Pins] Failed to save rename:",s)}this.renderPinList()}cancelRename(r){this.editingPinId=null,this.renderPinList()}escapeHtml(r){let t=document.createElement("div");return t.textContent=r,t.innerHTML}async navigateToPin(r){console.log(`[Page Pins] Navigating to pin: ${r.label}`);let t=ki(r.containerSelector);if(r.type==="element"&&r.anchor){let n=this.getAnchorScope(r,t);if(r.anchor.exact.startsWith("[IMG:")){let o=await Ts(r.anchor,n);if(o){await pP(o,t),Os(o),r.isInvalid&&(r.isInvalid=!1,await ze(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}let i=await Oi(r.anchor,n);if(i){await vP(i,t),fP(i),r.isInvalid&&(r.isInvalid=!1,await ze(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}Rs(t,r.scrollY),this.showScrollMarker(r.scrollY,t)}async markPinInvalid(r){r.isInvalid||(r.isInvalid=!0,await ze(r.id,{isInvalid:!0}),this.renderPinList()),this.showToast("\u5B9A\u4F4D\u5931\u8D25\uFF1A\u8BE5 Pin \u7684\u951A\u70B9\u5DF2\u5931\u6548\uFF08\u9875\u9762\u5185\u5BB9\u53EF\u80FD\u5DF2\u66F4\u65B0\uFF09","error")}showScrollMarker(r,t){let n=document.createElement("div");if(n.style.cssText=`
      position: absolute;
      left: 0;
      right: 0;
      top: ${r}px;
      height: 3px;
      background: linear-gradient(90deg, transparent, #007bff, transparent);
      z-index: 2147483646;
      pointer-events: none;
      animation: page-pins-marker-fade 2s ease-out forwards;
    `,!document.getElementById("page-pins-marker-style")){let i=document.createElement("style");i.id="page-pins-marker-style",i.textContent=`
        @keyframes page-pins-marker-fade {
          0% { opacity: 1; transform: scaleY(1); }
          70% { opacity: 1; }
          100% { opacity: 0; transform: scaleY(0); }
        }
      `,document.head.appendChild(i)}document.body.appendChild(n),setTimeout(()=>n.remove(),2e3)}async handleDeletePin(r){try{await Ns(r),this.pins=this.pins.filter(t=>t.id!==r),this.renderPinList(),console.log(`[Page Pins] Pin deleted: ${r}`)}catch(t){console.error("[Page Pins] Failed to delete pin:",t)}}setupEventListeners(){let r=this.shadowRoot.getElementById("toggle-btn"),t=this.shadowRoot.getElementById("topbar");r&&t&&r.addEventListener("click",()=>{this.isCollapsed=!this.isCollapsed,t.classList.toggle("collapsed",this.isCollapsed),console.log(`[Page Pins] Top bar ${this.isCollapsed?"collapsed":"expanded"}`)});let n=this.shadowRoot.getElementById("add-pin-btn");n&&n.addEventListener("click",()=>{this.handleAddPin()});let i=this.shadowRoot.getElementById("search-input");i&&i.addEventListener("keydown",o=>{o.key==="Enter"&&console.log("[Page Pins] Search triggered:",i.value)})}async handleAddPin(){try{let r=_s();await Mi(r),this.pins.push(r),this.renderPinList(r.id),console.log(`[Page Pins] Pin created: ${r.label} at scrollY=${r.scrollY}`)}catch(r){console.error("[Page Pins] Failed to create pin:",r)}}createPagePin(){this.handleAddPin()}};var dP=new Ii;dP.mount();chrome.runtime.onMessage.addListener((e,r,t)=>{e.type==="CREATE_PAGE_PIN"&&(console.log("[Page Pins] Received CREATE_PAGE_PIN command from keyboard shortcut"),dP.createPagePin())});console.log("[Page Pins] Content script loaded");})();
/*! Bundled license information:

@babel/runtime-corejs3/helpers/regenerator.js:
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)

@apache-annotator/dom/lib/owner-document.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/to-range.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/css.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/range/cartesian.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/range/match.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/range/index.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/selector/lib/text/chunker.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/selector/lib/text/seeker.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/selector/lib/text/describe-text-quote.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/selector/lib/text/match-text-quote.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/selector/lib/text/code-point-seeker.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/selector/lib/text/describe-text-position.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/selector/lib/text/match-text-position.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/selector/lib/text/index.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/selector/lib/index.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/normalize-range.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/text-node-chunker.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/text-quote/describe.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/text-quote/match.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/text-quote/index.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/text-position/describe.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/text-position/match.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/text-position/index.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/highlight-text.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

@apache-annotator/dom/lib/index.js:
  (**
   * SPDX-FileCopyrightText: 2016-2021 The Apache Software Foundation
   * SPDX-License-Identifier: Apache-2.0
   * @license
   * Licensed to the Apache Software Foundation (ASF) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  The ASF licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)
*/
//# sourceMappingURL=content.js.map
