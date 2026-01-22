"use strict";(()=>{var YP=Object.create;var Ks=Object.defineProperty;var zP=Object.getOwnPropertyDescriptor;var QP=Object.getOwnPropertyNames;var JP=Object.getPrototypeOf,XP=Object.prototype.hasOwnProperty;var o=(e,r)=>()=>(r||e((r={exports:{}}).exports,r),r.exports);var ZP=(e,r,t,n)=>{if(r&&typeof r=="object"||typeof r=="function")for(let i of QP(r))!XP.call(e,i)&&i!==t&&Ks(e,i,{get:()=>r[i],enumerable:!(n=zP(r,i))||n.enumerable});return e};var y=(e,r,t)=>(t=e!=null?YP(JP(e)):{},ZP(r||!e||!e.__esModule?Ks(t,"default",{value:e,enumerable:!0}):t,e));var k=o((oW,Zs)=>{"use strict";Zs.exports=function(e){try{return!!e()}catch{return!0}}});var wr=o((uW,el)=>{"use strict";var rO=k();el.exports=!rO(function(){var e=function(){}.bind();return typeof e!="function"||e.hasOwnProperty("prototype")})});var A=o((sW,nl)=>{"use strict";var rl=wr(),tl=Function.prototype,Ui=tl.call,tO=rl&&tl.bind.bind(Ui,Ui);nl.exports=rl?tO:function(e){return function(){return Ui.apply(e,arguments)}}});var B=o((lW,il)=>{"use strict";var nO=A();il.exports=nO({}.isPrototypeOf)});var R=o((Ki,al)=>{"use strict";var Jr=function(e){return e&&e.Math===Math&&e};al.exports=Jr(typeof globalThis=="object"&&globalThis)||Jr(typeof window=="object"&&window)||Jr(typeof self=="object"&&self)||Jr(typeof global=="object"&&global)||Jr(typeof Ki=="object"&&Ki)||function(){return this}()||Function("return this")()});var Sr=o((cW,ll)=>{"use strict";var iO=wr(),sl=Function.prototype,ol=sl.apply,ul=sl.call;ll.exports=typeof Reflect=="object"&&Reflect.apply||(iO?ul.bind(ol):function(){return ul.apply(ol,arguments)})});var be=o((fW,fl)=>{"use strict";var cl=A(),aO=cl({}.toString),oO=cl("".slice);fl.exports=function(e){return oO(aO(e),8,-1)}});var Xr=o((vW,vl)=>{"use strict";var uO=be(),sO=A();vl.exports=function(e){if(uO(e)==="Function")return sO(e)}});var N=o((pW,pl)=>{"use strict";var Vi=typeof document=="object"&&document.all;pl.exports=typeof Vi>"u"&&Vi!==void 0?function(e){return typeof e=="function"||e===Vi}:function(e){return typeof e=="function"}});var G=o((dW,dl)=>{"use strict";var lO=k();dl.exports=!lO(function(){return Object.defineProperty({},1,{get:function(){return 7}})[1]!==7})});var D=o((hW,hl)=>{"use strict";var cO=wr(),rn=Function.prototype.call;hl.exports=cO?rn.bind(rn):function(){return rn.apply(rn,arguments)}});var Yi=o(yl=>{"use strict";var ml={}.propertyIsEnumerable,gl=Object.getOwnPropertyDescriptor,fO=gl&&!ml.call({1:2},1);yl.f=fO?function(r){var t=gl(this,r);return!!t&&t.enumerable}:ml});var Ge=o((gW,ql)=>{"use strict";ql.exports=function(e,r){return{enumerable:!(e&1),configurable:!(e&2),writable:!(e&4),value:r}}});var tn=o((yW,bl)=>{"use strict";var vO=A(),pO=k(),dO=be(),zi=Object,hO=vO("".split);bl.exports=pO(function(){return!zi("z").propertyIsEnumerable(0)})?function(e){return dO(e)==="String"?hO(e,""):zi(e)}:zi});var rr=o((qW,xl)=>{"use strict";xl.exports=function(e){return e==null}});var tr=o((bW,wl)=>{"use strict";var mO=rr(),gO=TypeError;wl.exports=function(e){if(mO(e))throw new gO("Can't call method on "+e);return e}});var Ee=o((xW,Sl)=>{"use strict";var yO=tn(),qO=tr();Sl.exports=function(e){return yO(qO(e))}});var L=o((wW,El)=>{"use strict";var bO=N();El.exports=function(e){return typeof e=="object"?e!==null:bO(e)}});var K=o((SW,Tl)=>{"use strict";Tl.exports={}});var W=o((EW,Ol)=>{"use strict";var Qi=K(),Ji=R(),xO=N(),Pl=function(e){return xO(e)?e:void 0};Ol.exports=function(e,r){return arguments.length<2?Pl(Qi[e])||Pl(Ji[e]):Qi[e]&&Qi[e][r]||Ji[e]&&Ji[e][r]}});var Er=o((TW,kl)=>{"use strict";var wO=R(),Il=wO.navigator,Cl=Il&&Il.userAgent;kl.exports=Cl?String(Cl):""});var Tr=o((PW,jl)=>{"use strict";var Ml=R(),Xi=Er(),Rl=Ml.process,_l=Ml.Deno,Al=Rl&&Rl.versions||_l&&_l.version,Nl=Al&&Al.v8,pe,nn;Nl&&(pe=Nl.split("."),nn=pe[0]>0&&pe[0]<4?1:+(pe[0]+pe[1]));!nn&&Xi&&(pe=Xi.match(/Edge\/(\d+)/),(!pe||pe[1]>=74)&&(pe=Xi.match(/Chrome\/(\d+)/),pe&&(nn=+pe[1])));jl.exports=nn});var nr=o((OW,$l)=>{"use strict";var Ll=Tr(),SO=k(),EO=R(),TO=EO.String;$l.exports=!!Object.getOwnPropertySymbols&&!SO(function(){var e=Symbol("symbol detection");return!TO(e)||!(Object(e)instanceof Symbol)||!Symbol.sham&&Ll&&Ll<41})});var Zi=o((IW,Fl)=>{"use strict";var PO=nr();Fl.exports=PO&&!Symbol.sham&&typeof Symbol.iterator=="symbol"});var Pr=o((CW,Dl)=>{"use strict";var OO=W(),IO=N(),CO=B(),kO=Zi(),RO=Object;Dl.exports=kO?function(e){return typeof e=="symbol"}:function(e){var r=OO("Symbol");return IO(r)&&CO(r.prototype,RO(e))}});var We=o((kW,Bl)=>{"use strict";var _O=String;Bl.exports=function(e){try{return _O(e)}catch{return"Object"}}});var F=o((RW,Gl)=>{"use strict";var AO=N(),NO=We(),MO=TypeError;Gl.exports=function(e){if(AO(e))return e;throw new MO(NO(e)+" is not a function")}});var an=o((_W,Wl)=>{"use strict";var jO=F(),LO=rr();Wl.exports=function(e,r){var t=e[r];return LO(t)?void 0:jO(t)}});var Ul=o((AW,Hl)=>{"use strict";var ea=D(),ra=N(),ta=L(),$O=TypeError;Hl.exports=function(e,r){var t,n;if(r==="string"&&ra(t=e.toString)&&!ta(n=ea(t,e))||ra(t=e.valueOf)&&!ta(n=ea(t,e))||r!=="string"&&ra(t=e.toString)&&!ta(n=ea(t,e)))return n;throw new $O("Can't convert object to primitive value")}});var J=o((NW,Kl)=>{"use strict";Kl.exports=!0});var zl=o((MW,Yl)=>{"use strict";var Vl=R(),FO=Object.defineProperty;Yl.exports=function(e,r){try{FO(Vl,e,{value:r,configurable:!0,writable:!0})}catch{Vl[e]=r}return r}});var Zr=o((jW,Xl)=>{"use strict";var DO=J(),BO=R(),GO=zl(),Ql="__core-js_shared__",Jl=Xl.exports=BO[Ql]||GO(Ql,{});(Jl.versions||(Jl.versions=[])).push({version:"3.48.0",mode:DO?"pure":"global",copyright:"\xA9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.",license:"https://github.com/zloirock/core-js/blob/v3.48.0/LICENSE",source:"https://github.com/zloirock/core-js"})});var ir=o((LW,ec)=>{"use strict";var Zl=Zr();ec.exports=function(e,r){return Zl[e]||(Zl[e]=r||{})}});var Z=o(($W,rc)=>{"use strict";var WO=tr(),HO=Object;rc.exports=function(e){return HO(WO(e))}});var H=o((FW,tc)=>{"use strict";var UO=A(),KO=Z(),VO=UO({}.hasOwnProperty);tc.exports=Object.hasOwn||function(r,t){return VO(KO(r),t)}});var Or=o((DW,nc)=>{"use strict";var YO=A(),zO=0,QO=Math.random(),JO=YO(1.1.toString);nc.exports=function(e){return"Symbol("+(e===void 0?"":e)+")_"+JO(++zO+QO,36)}});var _=o((BW,ac)=>{"use strict";var XO=R(),ZO=ir(),ic=H(),eI=Or(),rI=nr(),tI=Zi(),Ir=XO.Symbol,na=ZO("wks"),nI=tI?Ir.for||Ir:Ir&&Ir.withoutSetter||eI;ac.exports=function(e){return ic(na,e)||(na[e]=rI&&ic(Ir,e)?Ir[e]:nI("Symbol."+e)),na[e]}});var lc=o((GW,sc)=>{"use strict";var iI=D(),oc=L(),uc=Pr(),aI=an(),oI=Ul(),uI=_(),sI=TypeError,lI=uI("toPrimitive");sc.exports=function(e,r){if(!oc(e)||uc(e))return e;var t=aI(e,lI),n;if(t){if(r===void 0&&(r="default"),n=iI(t,e,r),!oc(n)||uc(n))return n;throw new sI("Can't convert object to primitive value")}return r===void 0&&(r="number"),oI(e,r)}});var on=o((WW,cc)=>{"use strict";var cI=lc(),fI=Pr();cc.exports=function(e){var r=cI(e,"string");return fI(r)?r:r+""}});var un=o((HW,vc)=>{"use strict";var vI=R(),fc=L(),ia=vI.document,pI=fc(ia)&&fc(ia.createElement);vc.exports=function(e){return pI?ia.createElement(e):{}}});var aa=o((UW,pc)=>{"use strict";var dI=G(),hI=k(),mI=un();pc.exports=!dI&&!hI(function(){return Object.defineProperty(mI("div"),"a",{get:function(){return 7}}).a!==7})});var et=o(hc=>{"use strict";var gI=G(),yI=D(),qI=Yi(),bI=Ge(),xI=Ee(),wI=on(),SI=H(),EI=aa(),dc=Object.getOwnPropertyDescriptor;hc.f=gI?dc:function(r,t){if(r=xI(r),t=wI(t),EI)try{return dc(r,t)}catch{}if(SI(r,t))return bI(!yI(qI.f,r,t),r[t])}});var oa=o((VW,mc)=>{"use strict";var TI=k(),PI=N(),OI=/#|\.prototype\./,rt=function(e,r){var t=CI[II(e)];return t===RI?!0:t===kI?!1:PI(r)?TI(r):!!r},II=rt.normalize=function(e){return String(e).replace(OI,".").toLowerCase()},CI=rt.data={},kI=rt.NATIVE="N",RI=rt.POLYFILL="P";mc.exports=rt});var V=o((YW,yc)=>{"use strict";var gc=Xr(),_I=F(),AI=wr(),NI=gc(gc.bind);yc.exports=function(e,r){return _I(e),r===void 0?e:AI?NI(e,r):function(){return e.apply(r,arguments)}}});var ua=o((zW,qc)=>{"use strict";var MI=G(),jI=k();qc.exports=MI&&jI(function(){return Object.defineProperty(function(){},"prototype",{value:42,writable:!1}).prototype!==42})});var Q=o((QW,bc)=>{"use strict";var LI=L(),$I=String,FI=TypeError;bc.exports=function(e){if(LI(e))return e;throw new FI($I(e)+" is not an object")}});var ee=o(wc=>{"use strict";var DI=G(),BI=aa(),GI=ua(),sn=Q(),xc=on(),WI=TypeError,sa=Object.defineProperty,HI=Object.getOwnPropertyDescriptor,la="enumerable",ca="configurable",fa="writable";wc.f=DI?GI?function(r,t,n){if(sn(r),t=xc(t),sn(n),typeof r=="function"&&t==="prototype"&&"value"in n&&fa in n&&!n[fa]){var i=HI(r,t);i&&i[fa]&&(r[t]=n.value,n={configurable:ca in n?n[ca]:i[ca],enumerable:la in n?n[la]:i[la],writable:!1})}return sa(r,t,n)}:sa:function(r,t,n){if(sn(r),t=xc(t),sn(n),BI)try{return sa(r,t,n)}catch{}if("get"in n||"set"in n)throw new WI("Accessors not supported");return"value"in n&&(r[t]=n.value),r}});var xe=o((XW,Sc)=>{"use strict";var UI=G(),KI=ee(),VI=Ge();Sc.exports=UI?function(e,r,t){return KI.f(e,r,VI(1,t))}:function(e,r,t){return e[r]=t,e}});var q=o((ZW,Tc)=>{"use strict";var tt=R(),YI=Sr(),zI=Xr(),QI=N(),JI=et().f,XI=oa(),Cr=K(),ZI=V(),kr=xe(),Ec=H();Zr();var e0=function(e){var r=function(t,n,i){if(this instanceof r){switch(arguments.length){case 0:return new e;case 1:return new e(t);case 2:return new e(t,n)}return new e(t,n,i)}return YI(e,this,arguments)};return r.prototype=e.prototype,r};Tc.exports=function(e,r){var t=e.target,n=e.global,i=e.stat,a=e.proto,u=n?tt:i?tt[t]:tt[t]&&tt[t].prototype,l=n?Cr:Cr[t]||kr(Cr,t,{})[t],s=l.prototype,c,f,p,v,d,h,m,g,b;for(v in r)c=XI(n?v:t+(i?".":"#")+v,e.forced),f=!c&&u&&Ec(u,v),h=l[v],f&&(e.dontCallGetSet?(b=JI(u,v),m=b&&b.value):m=u[v]),d=f&&m?m:r[v],!(!c&&!a&&typeof h==typeof d)&&(e.bind&&f?g=ZI(d,tt):e.wrap&&f?g=e0(d):a&&QI(d)?g=zI(d):g=d,(e.sham||d&&d.sham||h&&h.sham)&&kr(g,"sham",!0),kr(l,v,g),a&&(p=t+"Prototype",Ec(Cr,p)||kr(Cr,p,{}),kr(Cr[p],v,d),e.real&&s&&(c||!s[v])&&kr(s,v,d)))}});var Te=o((eH,Pc)=>{"use strict";var r0=be();Pc.exports=Array.isArray||function(r){return r0(r)==="Array"}});var ln=o((rH,Ic)=>{"use strict";var t0=_(),n0=t0("toStringTag"),Oc={};Oc[n0]="z";Ic.exports=String(Oc)==="[object z]"});var nt=o((tH,Cc)=>{"use strict";var i0=ln(),a0=N(),cn=be(),o0=_(),u0=o0("toStringTag"),s0=Object,l0=cn(function(){return arguments}())==="Arguments",c0=function(e,r){try{return e[r]}catch{}};Cc.exports=i0?cn:function(e){var r,t,n;return e===void 0?"Undefined":e===null?"Null":typeof(t=c0(r=s0(e),u0))=="string"?t:l0?cn(r):(n=cn(r))==="Object"&&a0(r.callee)?"Arguments":n}});var pa=o((nH,kc)=>{"use strict";var f0=A(),v0=N(),va=Zr(),p0=f0(Function.toString);v0(va.inspectSource)||(va.inspectSource=function(e){return p0(e)});kc.exports=va.inspectSource});var at=o((iH,Mc)=>{"use strict";var d0=A(),h0=k(),Rc=N(),m0=nt(),g0=W(),y0=pa(),_c=function(){},Ac=g0("Reflect","construct"),da=/^\s*(?:class|function)\b/,q0=d0(da.exec),b0=!da.test(_c),it=function(r){if(!Rc(r))return!1;try{return Ac(_c,[],r),!0}catch{return!1}},Nc=function(r){if(!Rc(r))return!1;switch(m0(r)){case"AsyncFunction":case"GeneratorFunction":case"AsyncGeneratorFunction":return!1}try{return b0||!!q0(da,y0(r))}catch{return!0}};Nc.sham=!0;Mc.exports=!Ac||h0(function(){var e;return it(it.call)||!it(Object)||!it(function(){e=!0})||e})?Nc:it});var Lc=o((aH,jc)=>{"use strict";var x0=Math.ceil,w0=Math.floor;jc.exports=Math.trunc||function(r){var t=+r;return(t>0?w0:x0)(t)}});var fn=o((oH,$c)=>{"use strict";var S0=Lc();$c.exports=function(e){var r=+e;return r!==r||r===0?0:S0(r)}});var ha=o((uH,Fc)=>{"use strict";var E0=fn(),T0=Math.max,P0=Math.min;Fc.exports=function(e,r){var t=E0(e);return t<0?T0(t+r,0):P0(t,r)}});var ma=o((sH,Dc)=>{"use strict";var O0=fn(),I0=Math.min;Dc.exports=function(e){var r=O0(e);return r>0?I0(r,9007199254740991):0}});var se=o((lH,Bc)=>{"use strict";var C0=ma();Bc.exports=function(e){return C0(e.length)}});var Rr=o((cH,Gc)=>{"use strict";var k0=G(),R0=ee(),_0=Ge();Gc.exports=function(e,r,t){k0?R0.f(e,r,_0(0,t)):e[r]=t}});var _r=o((fH,Wc)=>{"use strict";var A0=G(),N0=Te(),M0=TypeError,j0=Object.getOwnPropertyDescriptor,L0=A0&&!function(){if(this!==void 0)return!0;try{Object.defineProperty([],"length",{writable:!1}).length=1}catch(e){return e instanceof TypeError}}();Wc.exports=L0?function(e,r){if(N0(e)&&!j0(e,"length").writable)throw new M0("Cannot set read only .length");return e.length=r}:function(e,r){return e.length=r}});var ot=o((vH,Hc)=>{"use strict";var $0=k(),F0=_(),D0=Tr(),B0=F0("species");Hc.exports=function(e){return D0>=51||!$0(function(){var r=[],t=r.constructor={};return t[B0]=function(){return{foo:1}},r[e](Boolean).foo!==1})}});var ar=o((pH,Uc)=>{"use strict";var G0=A();Uc.exports=G0([].slice)});var Yc=o(()=>{"use strict";var W0=q(),Kc=Te(),H0=at(),U0=L(),Vc=ha(),K0=se(),V0=Ee(),Y0=Rr(),z0=_r(),Q0=_(),J0=ot(),X0=ar(),Z0=J0("slice"),eC=Q0("species"),ga=Array,rC=Math.max;W0({target:"Array",proto:!0,forced:!Z0},{slice:function(r,t){var n=V0(this),i=K0(n),a=Vc(r,i),u=Vc(t===void 0?i:t,i),l,s,c;if(Kc(n)&&(l=n.constructor,H0(l)&&(l===ga||Kc(l.prototype))?l=void 0:U0(l)&&(l=l[eC],l===null&&(l=void 0)),l===ga||l===void 0))return X0(n,a,u);for(s=new(l===void 0?ga:l)(rC(u-a,0)),c=0;a<u;a++,c++)a in n&&Y0(s,c,n[a]);return z0(s,c),s}})});var ae=o((mH,zc)=>{"use strict";var tC=R(),nC=K();zc.exports=function(e,r){var t=nC[e+"Prototype"],n=t&&t[r];if(n)return n;var i=tC[e],a=i&&i.prototype;return a&&a[r]}});var Jc=o((gH,Qc)=>{"use strict";Yc();var iC=ae();Qc.exports=iC("Array","slice")});var Zc=o((yH,Xc)=>{"use strict";var aC=B(),oC=Jc(),ya=Array.prototype;Xc.exports=function(e){var r=e.slice;return e===ya||aC(ya,e)&&r===ya.slice?oC:r}});var rf=o((qH,ef)=>{"use strict";var uC=Zc();ef.exports=uC});var nf=o((bH,tf)=>{"use strict";var sC=rf();tf.exports=sC});var of=o((xH,af)=>{"use strict";var lC=nf();af.exports=lC});var qa=o((wH,uf)=>{"use strict";uf.exports=of()});var Ar=o((SH,sf)=>{sf.exports=qa()});var He=o((EH,lf)=>{"use strict";var cC=nt(),fC=String;lf.exports=function(e){if(cC(e)==="Symbol")throw new TypeError("Cannot convert a Symbol value to a string");return fC(e)}});var pf=o((TH,vf)=>{"use strict";var ba=A(),vC=fn(),pC=He(),dC=tr(),hC=ba("".charAt),cf=ba("".charCodeAt),mC=ba("".slice),ff=function(e){return function(r,t){var n=pC(dC(r)),i=vC(t),a=n.length,u,l;return i<0||i>=a?e?"":void 0:(u=cf(n,i),u<55296||u>56319||i+1===a||(l=cf(n,i+1))<56320||l>57343?e?hC(n,i):u:e?mC(n,i,i+2):(u-55296<<10)+(l-56320)+65536)}};vf.exports={codeAt:ff(!1),charAt:ff(!0)}});var mf=o((PH,hf)=>{"use strict";var gC=R(),yC=N(),df=gC.WeakMap;hf.exports=yC(df)&&/native code/.test(String(df))});var ut=o((OH,yf)=>{"use strict";var qC=ir(),bC=Or(),gf=qC("keys");yf.exports=function(e){return gf[e]||(gf[e]=bC(e))}});var Nr=o((IH,qf)=>{"use strict";qf.exports={}});var Ue=o((CH,wf)=>{"use strict";var xC=mf(),xf=R(),wC=L(),SC=xe(),xa=H(),wa=Zr(),EC=ut(),TC=Nr(),bf="Object already initialized",Sa=xf.TypeError,PC=xf.WeakMap,vn,st,pn,OC=function(e){return pn(e)?st(e):vn(e,{})},IC=function(e){return function(r){var t;if(!wC(r)||(t=st(r)).type!==e)throw new Sa("Incompatible receiver, "+e+" required");return t}};xC||wa.state?(de=wa.state||(wa.state=new PC),de.get=de.get,de.has=de.has,de.set=de.set,vn=function(e,r){if(de.has(e))throw new Sa(bf);return r.facade=e,de.set(e,r),r},st=function(e){return de.get(e)||{}},pn=function(e){return de.has(e)}):(or=EC("state"),TC[or]=!0,vn=function(e,r){if(xa(e,or))throw new Sa(bf);return r.facade=e,SC(e,or,r),r},st=function(e){return xa(e,or)?e[or]:{}},pn=function(e){return xa(e,or)});var de,or;wf.exports={set:vn,get:st,has:pn,enforce:OC,getterFor:IC}});var Tf=o((kH,Ef)=>{"use strict";var Ea=G(),CC=H(),Sf=Function.prototype,kC=Ea&&Object.getOwnPropertyDescriptor,Ta=CC(Sf,"name"),RC=Ta&&function(){}.name==="something",_C=Ta&&(!Ea||Ea&&kC(Sf,"name").configurable);Ef.exports={EXISTS:Ta,PROPER:RC,CONFIGURABLE:_C}});var Pa=o((RH,Of)=>{"use strict";var AC=Ee(),NC=ha(),MC=se(),Pf=function(e){return function(r,t,n){var i=AC(r),a=MC(i);if(a===0)return!e&&-1;var u=NC(n,a),l;if(e&&t!==t){for(;a>u;)if(l=i[u++],l!==l)return!0}else for(;a>u;u++)if((e||u in i)&&i[u]===t)return e||u||0;return!e&&-1}};Of.exports={includes:Pf(!0),indexOf:Pf(!1)}});var Ia=o((_H,Cf)=>{"use strict";var jC=A(),Oa=H(),LC=Ee(),$C=Pa().indexOf,FC=Nr(),If=jC([].push);Cf.exports=function(e,r){var t=LC(e),n=0,i=[],a;for(a in t)!Oa(FC,a)&&Oa(t,a)&&If(i,a);for(;r.length>n;)Oa(t,a=r[n++])&&(~$C(i,a)||If(i,a));return i}});var dn=o((AH,kf)=>{"use strict";kf.exports=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"]});var hn=o((NH,Rf)=>{"use strict";var DC=Ia(),BC=dn();Rf.exports=Object.keys||function(r){return DC(r,BC)}});var Ca=o(_f=>{"use strict";var GC=G(),WC=ua(),HC=ee(),UC=Q(),KC=Ee(),VC=hn();_f.f=GC&&!WC?Object.defineProperties:function(r,t){UC(r);for(var n=KC(t),i=VC(t),a=i.length,u=0,l;a>u;)HC.f(r,l=i[u++],n[l]);return r}});var ka=o((jH,Af)=>{"use strict";var YC=W();Af.exports=YC("document","documentElement")});var Ke=o((LH,Df)=>{"use strict";var zC=Q(),QC=Ca(),Nf=dn(),JC=Nr(),XC=ka(),ZC=un(),ek=ut(),Mf=">",jf="<",_a="prototype",Aa="script",$f=ek("IE_PROTO"),Ra=function(){},Ff=function(e){return jf+Aa+Mf+e+jf+"/"+Aa+Mf},Lf=function(e){e.write(Ff("")),e.close();var r=e.parentWindow.Object;return e=null,r},rk=function(){var e=ZC("iframe"),r="java"+Aa+":",t;return e.style.display="none",XC.appendChild(e),e.src=String(r),t=e.contentWindow.document,t.open(),t.write(Ff("document.F=Object")),t.close(),t.F},mn,gn=function(){try{mn=new ActiveXObject("htmlfile")}catch{}gn=typeof document<"u"?document.domain&&mn?Lf(mn):rk():Lf(mn);for(var e=Nf.length;e--;)delete gn[_a][Nf[e]];return gn()};JC[$f]=!0;Df.exports=Object.create||function(r,t){var n;return r!==null?(Ra[_a]=zC(r),n=new Ra,Ra[_a]=null,n[$f]=r):n=gn(),t===void 0?n:QC.f(n,t)}});var Na=o(($H,Bf)=>{"use strict";var tk=k();Bf.exports=!tk(function(){function e(){}return e.prototype.constructor=null,Object.getPrototypeOf(new e)!==e.prototype})});var lt=o((FH,Wf)=>{"use strict";var nk=H(),ik=N(),ak=Z(),ok=ut(),uk=Na(),Gf=ok("IE_PROTO"),Ma=Object,sk=Ma.prototype;Wf.exports=uk?Ma.getPrototypeOf:function(e){var r=ak(e);if(nk(r,Gf))return r[Gf];var t=r.constructor;return ik(t)&&r instanceof t?t.prototype:r instanceof Ma?sk:null}});var Pe=o((DH,Hf)=>{"use strict";var lk=xe();Hf.exports=function(e,r,t,n){return n&&n.enumerable?e[r]=t:lk(e,r,t),e}});var Fa=o((BH,Vf)=>{"use strict";var ck=k(),fk=N(),vk=L(),pk=Ke(),Uf=lt(),dk=Pe(),hk=_(),mk=J(),$a=hk("iterator"),Kf=!1,Oe,ja,La;[].keys&&(La=[].keys(),"next"in La?(ja=Uf(Uf(La)),ja!==Object.prototype&&(Oe=ja)):Kf=!0);var gk=!vk(Oe)||ck(function(){var e={};return Oe[$a].call(e)!==e});gk?Oe={}:mk&&(Oe=pk(Oe));fk(Oe[$a])||dk(Oe,$a,function(){return this});Vf.exports={IteratorPrototype:Oe,BUGGY_SAFARI_ITERATORS:Kf}});var zf=o((GH,Yf)=>{"use strict";var yk=ln(),qk=nt();Yf.exports=yk?{}.toString:function(){return"[object "+qk(this)+"]"}});var Ie=o((WH,Jf)=>{"use strict";var bk=ln(),xk=ee().f,wk=xe(),Sk=H(),Ek=zf(),Tk=_(),Qf=Tk("toStringTag");Jf.exports=function(e,r,t,n){var i=t?e:e&&e.prototype;i&&(Sk(i,Qf)||xk(i,Qf,{configurable:!0,value:r}),n&&!bk&&wk(i,"toString",Ek))}});var ur=o((HH,Xf)=>{"use strict";Xf.exports={}});var ev=o((UH,Zf)=>{"use strict";var Pk=Fa().IteratorPrototype,Ok=Ke(),Ik=Ge(),Ck=Ie(),kk=ur(),Rk=function(){return this};Zf.exports=function(e,r,t,n){var i=r+" Iterator";return e.prototype=Ok(Pk,{next:Ik(+!n,t)}),Ck(e,i,!1,!0),kk[i]=Rk,e}});var tv=o((KH,rv)=>{"use strict";var _k=A(),Ak=F();rv.exports=function(e,r,t){try{return _k(Ak(Object.getOwnPropertyDescriptor(e,r)[t]))}catch{}}});var iv=o((VH,nv)=>{"use strict";var Nk=L();nv.exports=function(e){return Nk(e)||e===null}});var ov=o((YH,av)=>{"use strict";var Mk=iv(),jk=String,Lk=TypeError;av.exports=function(e){if(Mk(e))return e;throw new Lk("Can't set "+jk(e)+" as a prototype")}});var ct=o((zH,uv)=>{"use strict";var $k=tv(),Fk=L(),Dk=tr(),Bk=ov();uv.exports=Object.setPrototypeOf||("__proto__"in{}?function(){var e=!1,r={},t;try{t=$k(Object.prototype,"__proto__","set"),t(r,[]),e=r instanceof Array}catch{}return function(i,a){return Dk(i),Bk(a),Fk(i)&&(e?t(i,a):i.__proto__=a),i}}():void 0)});var bn=o((QH,gv)=>{"use strict";var Gk=q(),Wk=D(),yn=J(),hv=Tf(),Hk=N(),Uk=ev(),sv=lt(),lv=ct(),Kk=Ie(),Vk=xe(),Da=Pe(),Yk=_(),cv=ur(),mv=Fa(),zk=hv.PROPER,Qk=hv.CONFIGURABLE,fv=mv.IteratorPrototype,qn=mv.BUGGY_SAFARI_ITERATORS,ft=Yk("iterator"),vv="keys",vt="values",pv="entries",dv=function(){return this};gv.exports=function(e,r,t,n,i,a,u){Uk(t,r,n);var l=function(b){if(b===i&&v)return v;if(!qn&&b&&b in f)return f[b];switch(b){case vv:return function(){return new t(this,b)};case vt:return function(){return new t(this,b)};case pv:return function(){return new t(this,b)}}return function(){return new t(this)}},s=r+" Iterator",c=!1,f=e.prototype,p=f[ft]||f["@@iterator"]||i&&f[i],v=!qn&&p||l(i),d=r==="Array"&&f.entries||p,h,m,g;if(d&&(h=sv(d.call(new e)),h!==Object.prototype&&h.next&&(!yn&&sv(h)!==fv&&(lv?lv(h,fv):Hk(h[ft])||Da(h,ft,dv)),Kk(h,s,!0,!0),yn&&(cv[s]=dv))),zk&&i===vt&&p&&p.name!==vt&&(!yn&&Qk?Vk(f,"name",vt):(c=!0,v=function(){return Wk(p,this)})),i)if(m={values:l(vt),keys:a?v:l(vv),entries:l(pv)},u)for(g in m)(qn||c||!(g in f))&&Da(f,g,m[g]);else Gk({target:r,proto:!0,forced:qn||c},m);return(!yn||u)&&f[ft]!==v&&Da(f,ft,v,{name:i}),cv[r]=v,m}});var xn=o((JH,yv)=>{"use strict";yv.exports=function(e,r){return{value:e,done:r}}});var sr=o(()=>{"use strict";var Jk=pf().charAt,Xk=He(),bv=Ue(),Zk=bn(),qv=xn(),xv="String Iterator",eR=bv.set,rR=bv.getterFor(xv);Zk(String,"String",function(e){eR(this,{type:xv,string:Xk(e),index:0})},function(){var r=rR(this),t=r.string,n=r.index,i;return n>=t.length?qv(void 0,!0):(i=Jk(t,n),r.index+=i.length,qv(i,!1))})});var Ba=o((e5,Sv)=>{"use strict";var tR=D(),wv=Q(),nR=an();Sv.exports=function(e,r,t){var n,i;wv(e);try{if(n=nR(e,"return"),!n){if(r==="throw")throw t;return t}n=tR(n,e)}catch(a){i=!0,n=a}if(r==="throw")throw t;if(i)throw n;return wv(n),t}});var Tv=o((r5,Ev)=>{"use strict";var iR=Q(),aR=Ba();Ev.exports=function(e,r,t,n){try{return n?r(iR(t)[0],t[1]):r(t)}catch(i){aR(e,"throw",i)}}});var Ga=o((t5,Pv)=>{"use strict";var oR=_(),uR=ur(),sR=oR("iterator"),lR=Array.prototype;Pv.exports=function(e){return e!==void 0&&(uR.Array===e||lR[sR]===e)}});var pt=o((n5,Iv)=>{"use strict";var cR=nt(),Ov=an(),fR=rr(),vR=ur(),pR=_(),dR=pR("iterator");Iv.exports=function(e){if(!fR(e))return Ov(e,dR)||Ov(e,"@@iterator")||vR[cR(e)]}});var wn=o((i5,Cv)=>{"use strict";var hR=D(),mR=F(),gR=Q(),yR=We(),qR=pt(),bR=TypeError;Cv.exports=function(e,r){var t=arguments.length<2?qR(e):r;if(mR(t))return gR(hR(t,e));throw new bR(yR(e)+" is not iterable")}});var Av=o((a5,_v)=>{"use strict";var xR=V(),wR=D(),SR=Z(),ER=Tv(),TR=Ga(),PR=at(),OR=se(),kv=Rr(),IR=_r(),CR=wn(),kR=pt(),Rv=Array;_v.exports=function(r){var t=SR(r),n=PR(this),i=arguments.length,a=i>1?arguments[1]:void 0,u=a!==void 0;u&&(a=xR(a,i>2?arguments[2]:void 0));var l=kR(t),s=0,c,f,p,v,d,h;if(l&&!(this===Rv&&TR(l)))for(f=n?new this:[],v=CR(t,l),d=v.next;!(p=wR(d,v)).done;s++)h=u?ER(v,a,[p.value,s],!0):p.value,kv(f,s,h);else for(c=OR(t),f=n?new this(c):Rv(c);c>s;s++)h=u?a(t[s],s):t[s],kv(f,s,h);return IR(f,s),f}});var Ha=o((o5,Lv)=>{"use strict";var RR=_(),Mv=RR("iterator"),jv=!1;try{Nv=0,Wa={next:function(){return{done:!!Nv++}},return:function(){jv=!0}},Wa[Mv]=function(){return this},Array.from(Wa,function(){throw 2})}catch{}var Nv,Wa;Lv.exports=function(e,r){try{if(!r&&!jv)return!1}catch{return!1}var t=!1;try{var n={};n[Mv]=function(){return{next:function(){return{done:t=!0}}}},e(n)}catch{}return t}});var $v=o(()=>{"use strict";var _R=q(),AR=Av(),NR=Ha(),MR=!NR(function(e){Array.from(e)});_R({target:"Array",stat:!0,forced:MR},{from:AR})});var Dv=o((l5,Fv)=>{"use strict";sr();$v();var jR=K();Fv.exports=jR.Array.from});var Gv=o((c5,Bv)=>{"use strict";var LR=Dv();Bv.exports=LR});var Hv=o((f5,Wv)=>{"use strict";var $R=Gv();Wv.exports=$R});var Kv=o((v5,Uv)=>{"use strict";var FR=Hv();Uv.exports=FR});var Sn=o((p5,Vv)=>{"use strict";Vv.exports=Kv()});var En=o((d5,Yv)=>{Yv.exports=Sn()});var dt=o((h5,zv)=>{"use strict";var DR=TypeError,BR=9007199254740991;zv.exports=function(e){if(e>BR)throw DR("Maximum allowed index exceeded");return e}});var Zv=o((m5,Xv)=>{"use strict";var Qv=Te(),GR=at(),WR=L(),HR=_(),UR=HR("species"),Jv=Array;Xv.exports=function(e){var r;return Qv(e)&&(r=e.constructor,GR(r)&&(r===Jv||Qv(r.prototype))?r=void 0:WR(r)&&(r=r[UR],r===null&&(r=void 0))),r===void 0?Jv:r}});var Tn=o((g5,ep)=>{"use strict";var KR=Zv();ep.exports=function(e,r){return new(KR(e))(r===0?0:r)}});var Ua=o(()=>{"use strict";var VR=q(),YR=k(),zR=Te(),QR=L(),JR=Z(),XR=se(),rp=dt(),tp=Rr(),ZR=_r(),e_=Tn(),r_=ot(),t_=_(),n_=Tr(),np=t_("isConcatSpreadable"),i_=n_>=51||!YR(function(){var e=[];return e[np]=!1,e.concat()[0]!==e}),a_=function(e){if(!QR(e))return!1;var r=e[np];return r!==void 0?!!r:zR(e)},o_=!i_||!r_("concat");VR({target:"Array",proto:!0,arity:1,forced:o_},{concat:function(r){var t=JR(this),n=e_(t,0),i=0,a,u,l,s,c;for(a=-1,l=arguments.length;a<l;a++)if(c=a===-1?t:arguments[a],a_(c))for(s=XR(c),rp(i+s),u=0;u<s;u++,i++)u in c&&tp(n,i,c[u]);else rp(i+1),tp(n,i++,c);return ZR(n,i),n}})});var ht=o(()=>{});var mt=o(ip=>{"use strict";var u_=Ia(),s_=dn(),l_=s_.concat("length","prototype");ip.f=Object.getOwnPropertyNames||function(r){return u_(r,l_)}});var Ka=o((S5,up)=>{"use strict";var c_=be(),f_=Ee(),ap=mt().f,v_=ar(),op=typeof window=="object"&&window&&Object.getOwnPropertyNames?Object.getOwnPropertyNames(window):[],p_=function(e){try{return ap(e)}catch{return v_(op)}};up.exports.f=function(r){return op&&c_(r)==="Window"?p_(r):ap(f_(r))}});var Pn=o(sp=>{"use strict";sp.f=Object.getOwnPropertySymbols});var On=o((T5,lp)=>{"use strict";var d_=ee();lp.exports=function(e,r,t){return d_.f(e,r,t)}});var Mr=o(cp=>{"use strict";var h_=_();cp.f=h_});var M=o((O5,vp)=>{"use strict";var fp=K(),m_=H(),g_=Mr(),y_=ee().f;vp.exports=function(e){var r=fp.Symbol||(fp.Symbol={});m_(r,e)||y_(r,e,{value:g_.f(e)})}});var Va=o((I5,pp)=>{"use strict";var q_=D(),b_=W(),x_=_(),w_=Pe();pp.exports=function(){var e=b_("Symbol"),r=e&&e.prototype,t=r&&r.valueOf,n=x_("toPrimitive");r&&!r[n]&&w_(r,n,function(i){return q_(t,this)},{arity:1})}});var gt=o((C5,hp)=>{"use strict";var S_=V(),E_=tn(),T_=Z(),P_=se(),dp=Tn(),Ya=Rr(),Ve=function(e){var r=e===1,t=e===2,n=e===3,i=e===4,a=e===6,u=e===7,l=e===5||a;return function(s,c,f){for(var p=T_(s),v=E_(p),d=P_(v),h=S_(c,f),m=0,g=0,b=r?dp(s,d):t||u?dp(s,0):void 0,x,I;d>m;m++)if((l||m in v)&&(x=v[m],I=h(x,m,p),e))if(r)Ya(b,m,I);else if(I)switch(e){case 3:return!0;case 5:return x;case 6:return m;case 2:Ya(b,g++,x)}else switch(e){case 4:return!1;case 7:Ya(b,g++,x)}return a?-1:n||i?i:b}};hp.exports={forEach:Ve(0),map:Ve(1),filter:Ve(2),some:Ve(3),every:Ve(4),find:Ve(5),findIndex:Ve(6),filterReject:Ve(7)}});var _p=o(()=>{"use strict";var In=q(),bt=R(),no=D(),O_=A(),I_=J(),jr=G(),Lr=nr(),C_=k(),U=H(),k_=B(),Xa=Q(),Cn=Ee(),io=on(),R_=He(),Za=Ge(),$r=Ke(),yp=hn(),__=mt(),qp=Ka(),A_=Pn(),bp=et(),xp=ee(),N_=Ca(),wp=Yi(),za=Pe(),M_=On(),ao=ir(),j_=ut(),Sp=Nr(),mp=Or(),L_=_(),$_=Mr(),F_=M(),D_=Va(),B_=Ie(),Ep=Ue(),kn=gt().forEach,re=j_("hidden"),Rn="Symbol",qt="prototype",G_=Ep.set,gp=Ep.getterFor(Rn),le=Object[qt],lr=bt.Symbol,yt=lr&&lr[qt],W_=bt.RangeError,H_=bt.TypeError,Qa=bt.QObject,Tp=bp.f,cr=xp.f,Pp=qp.f,U_=wp.f,Op=O_([].push),Ce=ao("symbols"),xt=ao("op-symbols"),K_=ao("wks"),eo=!Qa||!Qa[qt]||!Qa[qt].findChild,Ip=function(e,r,t){var n=Tp(le,r);n&&delete le[r],cr(e,r,t),n&&e!==le&&cr(le,r,n)},ro=jr&&C_(function(){return $r(cr({},"a",{get:function(){return cr(this,"a",{value:7}).a}})).a!==7})?Ip:cr,Ja=function(e,r){var t=Ce[e]=$r(yt);return G_(t,{type:Rn,tag:e,description:r}),jr||(t.description=r),t},_n=function(r,t,n){r===le&&_n(xt,t,n),Xa(r);var i=io(t);return Xa(n),U(Ce,i)?(n.enumerable?(U(r,re)&&r[re][i]&&(r[re][i]=!1),n=$r(n,{enumerable:Za(0,!1)})):(U(r,re)||cr(r,re,Za(1,$r(null))),r[re][i]=!0),ro(r,i,n)):cr(r,i,n)},oo=function(r,t){Xa(r);var n=Cn(t),i=yp(n).concat(Rp(n));return kn(i,function(a){(!jr||no(to,n,a))&&_n(r,a,n[a])}),r},V_=function(r,t){return t===void 0?$r(r):oo($r(r),t)},to=function(r){var t=io(r),n=no(U_,this,t);return this===le&&U(Ce,t)&&!U(xt,t)?!1:n||!U(this,t)||!U(Ce,t)||U(this,re)&&this[re][t]?n:!0},Cp=function(r,t){var n=Cn(r),i=io(t);if(!(n===le&&U(Ce,i)&&!U(xt,i))){var a=Tp(n,i);return a&&U(Ce,i)&&!(U(n,re)&&n[re][i])&&(a.enumerable=!0),a}},kp=function(r){var t=Pp(Cn(r)),n=[];return kn(t,function(i){!U(Ce,i)&&!U(Sp,i)&&Op(n,i)}),n},Rp=function(e){var r=e===le,t=Pp(r?xt:Cn(e)),n=[];return kn(t,function(i){U(Ce,i)&&(!r||U(le,i))&&Op(n,Ce[i])}),n};Lr||(lr=function(){if(k_(yt,this))throw new H_("Symbol is not a constructor");var r=!arguments.length||arguments[0]===void 0?void 0:R_(arguments[0]),t=mp(r),n=function(i){var a=this===void 0?bt:this;a===le&&no(n,xt,i),U(a,re)&&U(a[re],t)&&(a[re][t]=!1);var u=Za(1,i);try{ro(a,t,u)}catch(l){if(!(l instanceof W_))throw l;Ip(a,t,u)}};return jr&&eo&&ro(le,t,{configurable:!0,set:n}),Ja(t,r)},yt=lr[qt],za(yt,"toString",function(){return gp(this).tag}),za(lr,"withoutSetter",function(e){return Ja(mp(e),e)}),wp.f=to,xp.f=_n,N_.f=oo,bp.f=Cp,__.f=qp.f=kp,A_.f=Rp,$_.f=function(e){return Ja(L_(e),e)},jr&&(M_(yt,"description",{configurable:!0,get:function(){return gp(this).description}}),I_||za(le,"propertyIsEnumerable",to,{unsafe:!0})));In({global:!0,constructor:!0,wrap:!0,forced:!Lr,sham:!Lr},{Symbol:lr});kn(yp(K_),function(e){F_(e)});In({target:Rn,stat:!0,forced:!Lr},{useSetter:function(){eo=!0},useSimple:function(){eo=!1}});In({target:"Object",stat:!0,forced:!Lr,sham:!jr},{create:V_,defineProperty:_n,defineProperties:oo,getOwnPropertyDescriptor:Cp});In({target:"Object",stat:!0,forced:!Lr},{getOwnPropertyNames:kp});D_();B_(lr,Rn);Sp[re]=!0});var uo=o((_5,Ap)=>{"use strict";var Y_=nr();Ap.exports=Y_&&!!Symbol.for&&!!Symbol.keyFor});var Mp=o(()=>{"use strict";var z_=q(),Q_=W(),J_=H(),X_=He(),Np=ir(),Z_=uo(),so=Np("string-to-symbol-registry"),eA=Np("symbol-to-string-registry");z_({target:"Symbol",stat:!0,forced:!Z_},{for:function(e){var r=X_(e);if(J_(so,r))return so[r];var t=Q_("Symbol")(r);return so[r]=t,eA[t]=r,t}})});var Lp=o(()=>{"use strict";var rA=q(),tA=H(),nA=Pr(),iA=We(),aA=ir(),oA=uo(),jp=aA("symbol-to-string-registry");rA({target:"Symbol",stat:!0,forced:!oA},{keyFor:function(r){if(!nA(r))throw new TypeError(iA(r)+" is not a symbol");if(tA(jp,r))return jp[r]}})});var Fp=o((L5,$p)=>{"use strict";var uA=L(),sA=Ue().get;$p.exports=function(r){if(!uA(r))return!1;var t=sA(r);return!!t&&t.type==="RawJSON"}});var Hp=o(($5,Wp)=>{"use strict";var lo=A(),lA=H(),An=SyntaxError,cA=parseInt,fA=String.fromCharCode,vA=lo("".charAt),Dp=lo("".slice),Bp=lo(/./.exec),Gp={'\\"':'"',"\\\\":"\\","\\/":"/","\\b":"\b","\\f":"\f","\\n":`
`,"\\r":"\r","\\t":"	"},pA=/^[\da-f]{4}$/i,dA=/^[\u0000-\u001F]$/;Wp.exports=function(e,r){for(var t=!0,n="";r<e.length;){var i=vA(e,r);if(i==="\\"){var a=Dp(e,r,r+2);if(lA(Gp,a))n+=Gp[a],r+=2;else if(a==="\\u"){r+=2;var u=Dp(e,r,r+4);if(!Bp(pA,u))throw new An("Bad Unicode escape at: "+r);n+=fA(cA(u,16)),r+=4}else throw new An('Unknown escape sequence: "'+a+'"')}else if(i==='"'){t=!1,r++;break}else{if(Bp(dA,i))throw new An("Bad control character in string literal at: "+r);n+=i,r++}}if(t)throw new An("Unterminated string at: "+r);return{value:n,end:r}}});var Kp=o((F5,Up)=>{"use strict";var hA=k();Up.exports=!hA(function(){var e="9007199254740993",r=JSON.rawJSON(e);return!JSON.isRawJSON(r)||JSON.stringify(r)!==e})});var od=o(()=>{"use strict";var mA=q(),ed=W(),gA=Sr(),rd=D(),fr=A(),td=k(),Vp=Te(),Mn=N(),yA=Fp(),Yp=Pr(),zp=be(),qA=He(),bA=ar(),xA=Hp(),wA=Or(),SA=nr(),co=Kp(),nd=String,Ye=ed("JSON","stringify"),Nn=fr(/./.exec),vo=fr("".charAt),EA=fr("".charCodeAt),TA=fr("".replace),fo=fr("".slice),po=fr([].push),PA=fr(1.1.toString),OA=/[\uD800-\uDFFF]/g,Qp=/^[\uD800-\uDBFF]$/,Jp=/^[\uDC00-\uDFFF]$/,ho=wA(),Xp=ho.length,id=!SA||td(function(){var e=ed("Symbol")("stringify detection");return Ye([e])!=="[null]"||Ye({a:e})!=="{}"||Ye(Object(e))!=="{}"}),Zp=td(function(){return Ye("\uDF06\uD834")!=='"\\udf06\\ud834"'||Ye("\uDEAD")!=='"\\udead"'}),IA=id?function(e,r){var t=bA(arguments),n=ad(r);if(!(!Mn(n)&&(e===void 0||Yp(e))))return t[1]=function(i,a){if(Mn(n)&&(a=rd(n,this,nd(i),a)),!Yp(a))return a},gA(Ye,null,t)}:Ye,CA=function(e,r,t){var n=vo(t,r-1),i=vo(t,r+1);return Nn(Qp,e)&&!Nn(Jp,i)||Nn(Jp,e)&&!Nn(Qp,n)?"\\u"+PA(EA(e,0),16):e},ad=function(e){if(Mn(e))return e;if(Vp(e)){for(var r=e.length,t=[],n=0;n<r;n++){var i=e[n];typeof i=="string"?po(t,i):(typeof i=="number"||zp(i)==="Number"||zp(i)==="String")&&po(t,qA(i))}var a=t.length,u=!0;return function(l,s){if(u)return u=!1,s;if(Vp(this))return s;for(var c=0;c<a;c++)if(t[c]===l)return s}}};Ye&&mA({target:"JSON",stat:!0,arity:3,forced:id||Zp||!co},{stringify:function(r,t,n){var i=ad(t),a=[],u=IA(r,function(d,h){var m=Mn(i)?rd(i,this,nd(d),h):h;return!co&&yA(m)?ho+(po(a,m.rawJSON)-1):m},n);if(typeof u!="string"||(Zp&&(u=TA(u,OA,CA)),co))return u;for(var l="",s=u.length,c=0;c<s;c++){var f=vo(u,c);if(f==='"'){var p=xA(u,++c).end-1,v=fo(u,c,p);l+=fo(v,0,Xp)===ho?a[fo(v,Xp)]:'"'+v+'"',c=p}else l+=f}return l}})});var sd=o(()=>{"use strict";var kA=q(),RA=nr(),_A=k(),ud=Pn(),AA=Z(),NA=!RA||_A(function(){ud.f(1)});kA({target:"Object",stat:!0,forced:NA},{getOwnPropertySymbols:function(r){var t=ud.f;return t?t(AA(r)):[]}})});var ld=o(()=>{"use strict";_p();Mp();Lp();od();sd()});var mo=o(()=>{"use strict";var MA=M();MA("asyncDispose")});var go=o(()=>{"use strict";var jA=M();jA("asyncIterator")});var cd=o(()=>{});var yo=o(()=>{"use strict";var LA=M();LA("dispose")});var fd=o(()=>{"use strict";var $A=M();$A("hasInstance")});var vd=o(()=>{"use strict";var FA=M();FA("isConcatSpreadable")});var qo=o(()=>{"use strict";var DA=M();DA("iterator")});var pd=o(()=>{"use strict";var BA=M();BA("match")});var dd=o(()=>{"use strict";var GA=M();GA("matchAll")});var hd=o(()=>{"use strict";var WA=M();WA("replace")});var md=o(()=>{"use strict";var HA=M();HA("search")});var gd=o(()=>{"use strict";var UA=M();UA("species")});var yd=o(()=>{"use strict";var KA=M();KA("split")});var bo=o(()=>{"use strict";var VA=M(),YA=Va();VA("toPrimitive");YA()});var qd=o(()=>{"use strict";var zA=W(),QA=M(),JA=Ie();QA("toStringTag");JA(zA("Symbol"),"Symbol")});var bd=o(()=>{"use strict";var XA=M();XA("unscopables")});var xd=o(()=>{"use strict";var ZA=R(),e1=Ie();e1(ZA.JSON,"JSON",!0)});var wd=o(()=>{});var Sd=o(()=>{});var Td=o((kU,Ed)=>{"use strict";Ua();ht();ld();mo();go();cd();yo();fd();vd();qo();pd();dd();hd();md();gd();yd();bo();qd();bd();xd();wd();Sd();var r1=K();Ed.exports=r1.Symbol});var xo=o((RU,Pd)=>{"use strict";Pd.exports=function(){}});var vr=o((_U,Rd)=>{"use strict";var t1=Ee(),wo=xo(),Od=ur(),Cd=Ue(),n1=ee().f,i1=bn(),jn=xn(),a1=J(),o1=G(),kd="Array Iterator",u1=Cd.set,s1=Cd.getterFor(kd);Rd.exports=i1(Array,"Array",function(e,r){u1(this,{type:kd,target:t1(e),index:0,kind:r})},function(){var e=s1(this),r=e.target,t=e.index++;if(!r||t>=r.length)return e.target=null,jn(void 0,!0);switch(e.kind){case"keys":return jn(t,!1);case"values":return jn(r[t],!1)}return jn([t,r[t]],!1)},"values");var Id=Od.Arguments=Od.Array;wo("keys");wo("values");wo("entries");if(!a1&&o1&&Id.name!=="values")try{n1(Id,"name",{value:"values"})}catch{}});var Ad=o((AU,_d)=>{"use strict";_d.exports={CSSRuleList:0,CSSStyleDeclaration:0,CSSValueList:0,ClientRectList:0,DOMRectList:0,DOMStringList:0,DOMTokenList:1,DataTransferItemList:0,FileList:0,HTMLAllCollection:0,HTMLCollection:0,HTMLFormElement:0,HTMLSelectElement:0,MediaList:0,MimeTypeArray:0,NamedNodeMap:0,NodeList:1,PaintRequestList:0,Plugin:0,PluginArray:0,SVGLengthList:0,SVGNumberList:0,SVGPathSegList:0,SVGPointList:0,SVGStringList:0,SVGTransformList:0,SourceBufferList:0,StyleSheetList:0,TextTrackCueList:0,TextTrackList:0,TouchList:0}});var pr=o(()=>{"use strict";vr();var l1=Ad(),c1=R(),f1=Ie(),Nd=ur();for(Ln in l1)f1(c1[Ln],Ln),Nd[Ln]=Nd.Array;var Ln});var jd=o((jU,Md)=>{"use strict";var v1=Td();pr();Md.exports=v1});var Fd=o(()=>{"use strict";var p1=_(),d1=ee().f,Ld=p1("metadata"),$d=Function.prototype;$d[Ld]===void 0&&d1($d,Ld,{value:null})});var Dd=o(()=>{"use strict";mo()});var Bd=o(()=>{"use strict";yo()});var Gd=o(()=>{"use strict";var h1=M();h1("metadata")});var Hd=o((UU,Wd)=>{"use strict";var m1=jd();Fd();Dd();Bd();Gd();Wd.exports=m1});var Eo=o((KU,Ud)=>{"use strict";var g1=W(),y1=A(),So=g1("Symbol"),q1=So.keyFor,b1=y1(So.prototype.valueOf);Ud.exports=So.isRegisteredSymbol||function(r){try{return q1(b1(r))!==void 0}catch{return!1}}});var Kd=o(()=>{"use strict";var x1=q(),w1=Eo();x1({target:"Symbol",stat:!0},{isRegisteredSymbol:w1})});var Oo=o((zU,Xd)=>{"use strict";var S1=ir(),Qd=W(),E1=A(),T1=Pr(),P1=_(),Fn=Qd("Symbol"),Vd=Fn.isWellKnownSymbol,Jd=Qd("Object","getOwnPropertyNames"),O1=E1(Fn.prototype.valueOf),Yd=S1("wks");for($n=0,To=Jd(Fn),zd=To.length;$n<zd;$n++)try{Po=To[$n],T1(Fn[Po])&&P1(Po)}catch{}var Po,$n,To,zd;Xd.exports=function(r){if(Vd&&Vd(r))return!0;try{for(var t=O1(r),n=0,i=Jd(Yd),a=i.length;n<a;n++)if(Yd[i[n]]==t)return!0}catch{}return!1}});var Zd=o(()=>{"use strict";var I1=q(),C1=Oo();I1({target:"Symbol",stat:!0,forced:!0},{isWellKnownSymbol:C1})});var eh=o(()=>{"use strict";var k1=M();k1("customMatcher")});var rh=o(()=>{"use strict";var R1=M();R1("observable")});var th=o(()=>{"use strict";var _1=q(),A1=Eo();_1({target:"Symbol",stat:!0,name:"isRegisteredSymbol"},{isRegistered:A1})});var nh=o(()=>{"use strict";var N1=q(),M1=Oo();N1({target:"Symbol",stat:!0,name:"isWellKnownSymbol",forced:!0},{isWellKnown:M1})});var ih=o(()=>{"use strict";var j1=M();j1("matcher")});var ah=o(()=>{"use strict";var L1=M();L1("metadataKey")});var oh=o(()=>{"use strict";var $1=M();$1("patternMatch")});var uh=o(()=>{"use strict";var F1=M();F1("replaceAll")});var lh=o((dK,sh)=>{"use strict";var D1=Hd();Kd();Zd();eh();rh();th();nh();ih();ah();oh();uh();sh.exports=D1});var he=o((hK,ch)=>{"use strict";ch.exports=lh()});var Dn=o((mK,fh)=>{fh.exports=he()});var ph=o((gK,vh)=>{"use strict";vr();sr();var B1=pt();vh.exports=B1});var hh=o((yK,dh)=>{"use strict";var G1=ph();pr();dh.exports=G1});var gh=o((qK,mh)=>{"use strict";var W1=hh();mh.exports=W1});var qh=o((bK,yh)=>{"use strict";var H1=gh();yh.exports=H1});var Bn=o((xK,bh)=>{"use strict";bh.exports=qh()});var Gn=o((wK,xh)=>{xh.exports=Bn()});var Sh=o((SK,wh)=>{"use strict";vr();sr();var U1=wn();wh.exports=U1});var Th=o((EK,Eh)=>{"use strict";var K1=Sh();pr();Eh.exports=K1});var Oh=o((TK,Ph)=>{"use strict";var V1=Th();Ph.exports=V1});var Ch=o((PK,Ih)=>{"use strict";var Y1=Oh();Ih.exports=Y1});var Rh=o((OK,kh)=>{"use strict";kh.exports=Ch()});var Wn=o((IK,_h)=>{_h.exports=Rh()});var Nh=o((CK,Ah)=>{"use strict";var z1=W(),Q1=A(),J1=mt(),X1=Pn(),Z1=Q(),eN=Q1([].concat);Ah.exports=z1("Reflect","ownKeys")||function(r){var t=J1.f(Z1(r)),n=X1.f;return n?eN(t,n(r)):t}});var Lh=o((kK,jh)=>{"use strict";var Mh=H(),rN=Nh(),tN=et(),nN=ee();jh.exports=function(e,r,t){for(var n=rN(r),i=nN.f,a=tN.f,u=0;u<n.length;u++){var l=n[u];!Mh(e,l)&&!(t&&Mh(t,l))&&i(e,l,a(r,l))}}});var Fh=o((RK,$h)=>{"use strict";var iN=L(),aN=xe();$h.exports=function(e,r){iN(r)&&"cause"in r&&aN(e,"cause",r.cause)}});var Wh=o((_K,Gh)=>{"use strict";var oN=A(),Dh=Error,uN=oN("".replace),sN=function(e){return String(new Dh(e).stack)}("zxcasd"),Bh=/\n\s*at [^:]*:[^\n]*/,lN=Bh.test(sN);Gh.exports=function(e,r){if(lN&&typeof e=="string"&&!Dh.prepareStackTrace)for(;r--;)e=uN(e,Bh,"");return e}});var Uh=o((AK,Hh)=>{"use strict";var cN=k(),fN=Ge();Hh.exports=!cN(function(){var e=new Error("a");return"stack"in e?(Object.defineProperty(e,"stack",fN(1,7)),e.stack!==7):!0})});var Yh=o((NK,Vh)=>{"use strict";var vN=xe(),pN=Wh(),dN=Uh(),Kh=Error.captureStackTrace;Vh.exports=function(e,r,t,n){dN&&(Kh?Kh(e,r):vN(e,"stack",pN(t,n)))}});var ce=o((MK,Xh)=>{"use strict";var hN=V(),mN=D(),gN=Q(),yN=We(),qN=Ga(),bN=se(),zh=B(),xN=wn(),wN=pt(),Qh=Ba(),SN=TypeError,Hn=function(e,r){this.stopped=e,this.result=r},Jh=Hn.prototype;Xh.exports=function(e,r,t){var n=t&&t.that,i=!!(t&&t.AS_ENTRIES),a=!!(t&&t.IS_RECORD),u=!!(t&&t.IS_ITERATOR),l=!!(t&&t.INTERRUPTED),s=hN(r,n),c,f,p,v,d,h,m,g=function(x){return c&&Qh(c,"normal"),new Hn(!0,x)},b=function(x){return i?(gN(x),l?s(x[0],x[1],g):s(x[0],x[1])):l?s(x,g):s(x)};if(a)c=e.iterator;else if(u)c=e;else{if(f=wN(e),!f)throw new SN(yN(e)+" is not iterable");if(qN(f)){for(p=0,v=bN(e);v>p;p++)if(d=b(e[p]),d&&zh(Jh,d))return d;return new Hn(!1)}c=xN(e,f)}for(h=a?e.next:c.next;!(m=mN(h,c)).done;){try{d=b(m.value)}catch(x){Qh(c,"throw",x)}if(typeof d=="object"&&d&&zh(Jh,d))return d}return new Hn(!1)}});var em=o((jK,Zh)=>{"use strict";var EN=He();Zh.exports=function(e,r){return e===void 0?arguments.length<2?"":r:EN(e)}});var tm=o(()=>{"use strict";var TN=q(),PN=B(),ON=lt(),Un=ct(),IN=Lh(),rm=Ke(),Io=xe(),Co=Ge(),CN=Fh(),kN=Yh(),RN=ce(),_N=em(),AN=_(),NN=AN("toStringTag"),Kn=Error,MN=[].push,Fr=function(r,t){var n=PN(ko,this),i;Un?i=Un(new Kn,n?ON(this):ko):(i=n?this:rm(ko),Io(i,NN,"Error")),t!==void 0&&Io(i,"message",_N(t)),kN(i,Fr,i.stack,1),arguments.length>2&&CN(i,arguments[2]);var a=[];return RN(r,MN,{that:a}),Io(i,"errors",a),i};Un?Un(Fr,Kn):IN(Fr,Kn,{name:!0});var ko=Fr.prototype=rm(Kn.prototype,{constructor:Co(1,Fr),message:Co(1,""),name:Co(1,"AggregateError")});TN({global:!0,constructor:!0,arity:2},{AggregateError:Fr})});var Ro=o(()=>{"use strict";tm()});var _o=o((BK,nm)=>{"use strict";var wt=R(),jN=Er(),LN=be(),Vn=function(e){return jN.slice(0,e.length)===e};nm.exports=function(){return Vn("Bun/")?"BUN":Vn("Cloudflare-Workers")?"CLOUDFLARE":Vn("Deno/")?"DENO":Vn("Node.js/")?"NODE":wt.Bun&&typeof Bun.version=="string"?"BUN":wt.Deno&&typeof Deno.version=="object"?"DENO":LN(wt.process)==="process"?"NODE":wt.window&&wt.document?"BROWSER":"REST"}()});var St=o((GK,im)=>{"use strict";var $N=_o();im.exports=$N==="NODE"});var Ao=o((WK,om)=>{"use strict";var FN=W(),DN=On(),BN=_(),GN=G(),am=BN("species");om.exports=function(e){var r=FN(e);GN&&r&&!r[am]&&DN(r,am,{configurable:!0,get:function(){return this}})}});var Yn=o((HK,um)=>{"use strict";var WN=B(),HN=TypeError;um.exports=function(e,r){if(WN(r,e))return e;throw new HN("Incorrect invocation")}});var No=o((UK,sm)=>{"use strict";var UN=at(),KN=We(),VN=TypeError;sm.exports=function(e){if(UN(e))return e;throw new VN(KN(e)+" is not a constructor")}});var Mo=o((KK,cm)=>{"use strict";var lm=Q(),YN=No(),zN=rr(),QN=_(),JN=QN("species");cm.exports=function(e,r){var t=lm(e).constructor,n;return t===void 0||zN(n=lm(t)[JN])?r:YN(n)}});var vm=o((VK,fm)=>{"use strict";var XN=TypeError;fm.exports=function(e,r){if(e<r)throw new XN("Not enough arguments");return e}});var jo=o((YK,pm)=>{"use strict";var ZN=Er();pm.exports=/(?:ipad|iphone|ipod).*applewebkit/i.test(ZN)});var Uo=o((zK,wm)=>{"use strict";var oe=R(),eM=Sr(),rM=V(),dm=N(),tM=H(),xm=k(),hm=ka(),nM=ar(),mm=un(),iM=vm(),aM=jo(),oM=St(),Go=oe.setImmediate,Wo=oe.clearImmediate,uM=oe.process,Lo=oe.Dispatch,sM=oe.Function,gm=oe.MessageChannel,lM=oe.String,$o=0,Et={},ym="onreadystatechange",Tt,dr,Fo,Do;xm(function(){Tt=oe.location});var Ho=function(e){if(tM(Et,e)){var r=Et[e];delete Et[e],r()}},Bo=function(e){return function(){Ho(e)}},qm=function(e){Ho(e.data)},bm=function(e){oe.postMessage(lM(e),Tt.protocol+"//"+Tt.host)};(!Go||!Wo)&&(Go=function(r){iM(arguments.length,1);var t=dm(r)?r:sM(r),n=nM(arguments,1);return Et[++$o]=function(){eM(t,void 0,n)},dr($o),$o},Wo=function(r){delete Et[r]},oM?dr=function(e){uM.nextTick(Bo(e))}:Lo&&Lo.now?dr=function(e){Lo.now(Bo(e))}:gm&&!aM?(Fo=new gm,Do=Fo.port2,Fo.port1.onmessage=qm,dr=rM(Do.postMessage,Do)):oe.addEventListener&&dm(oe.postMessage)&&!oe.importScripts&&Tt&&Tt.protocol!=="file:"&&!xm(bm)?(dr=bm,oe.addEventListener("message",qm,!1)):ym in mm("script")?dr=function(e){hm.appendChild(mm("script"))[ym]=function(){hm.removeChild(this),Ho(e)}}:dr=function(e){setTimeout(Bo(e),0)});wm.exports={set:Go,clear:Wo}});var Tm=o((QK,Em)=>{"use strict";var Sm=R(),cM=G(),fM=Object.getOwnPropertyDescriptor;Em.exports=function(e){if(!cM)return Sm[e];var r=fM(Sm,e);return r&&r.value}});var Ko=o((JK,Om)=>{"use strict";var Pm=function(){this.head=null,this.tail=null};Pm.prototype={add:function(e){var r={item:e,next:null},t=this.tail;t?t.next=r:this.head=r,this.tail=r},get:function(){var e=this.head;if(e){var r=this.head=e.next;return r===null&&(this.tail=null),e.item}}};Om.exports=Pm});var Cm=o((XK,Im)=>{"use strict";var vM=Er();Im.exports=/ipad|iphone|ipod/i.test(vM)&&typeof Pebble<"u"});var Rm=o((ZK,km)=>{"use strict";var pM=Er();km.exports=/web0s(?!.*chrome)/i.test(pM)});var $m=o((e6,Lm)=>{"use strict";var Br=R(),dM=Tm(),_m=V(),Vo=Uo().set,hM=Ko(),mM=jo(),gM=Cm(),yM=Rm(),Yo=St(),Am=Br.MutationObserver||Br.WebKitMutationObserver,Nm=Br.document,Mm=Br.process,zn=Br.Promise,Jo=dM("queueMicrotask"),Dr,zo,Qo,Qn,jm;Jo||(Pt=new hM,Ot=function(){var e,r;for(Yo&&(e=Mm.domain)&&e.exit();r=Pt.get();)try{r()}catch(t){throw Pt.head&&Dr(),t}e&&e.enter()},!mM&&!Yo&&!yM&&Am&&Nm?(zo=!0,Qo=Nm.createTextNode(""),new Am(Ot).observe(Qo,{characterData:!0}),Dr=function(){Qo.data=zo=!zo}):!gM&&zn&&zn.resolve?(Qn=zn.resolve(void 0),Qn.constructor=zn,jm=_m(Qn.then,Qn),Dr=function(){jm(Ot)}):Yo?Dr=function(){Mm.nextTick(Ot)}:(Vo=_m(Vo,Br),Dr=function(){Vo(Ot)}),Jo=function(e){Pt.head||Dr(),Pt.add(e)});var Pt,Ot;Lm.exports=Jo});var Dm=o((r6,Fm)=>{"use strict";Fm.exports=function(e,r){try{arguments.length===1?console.error(e):console.error(e,r)}catch{}}});var hr=o((t6,Bm)=>{"use strict";Bm.exports=function(e){try{return{error:!1,value:e()}}catch(r){return{error:!0,value:r}}}});var mr=o((n6,Gm)=>{"use strict";var qM=R();Gm.exports=qM.Promise});var Gr=o((i6,Km)=>{"use strict";var bM=R(),It=mr(),xM=N(),wM=oa(),SM=pa(),EM=_(),Wm=_o(),TM=J(),Xo=Tr(),Hm=It&&It.prototype,PM=EM("species"),Zo=!1,Um=xM(bM.PromiseRejectionEvent),OM=wM("Promise",function(){var e=SM(It),r=e!==String(It);if(!r&&Xo===66||TM&&!(Hm.catch&&Hm.finally))return!0;if(!Xo||Xo<51||!/native code/.test(e)){var t=new It(function(a){a(1)}),n=function(a){a(function(){},function(){})},i=t.constructor={};if(i[PM]=n,Zo=t.then(function(){})instanceof n,!Zo)return!0}return!r&&(Wm==="BROWSER"||Wm==="DENO")&&!Um});Km.exports={CONSTRUCTOR:OM,REJECTION_EVENT:Um,SUBCLASSING:Zo}});var we=o((a6,Ym)=>{"use strict";var Vm=F(),IM=TypeError,CM=function(e){var r,t;this.promise=new e(function(n,i){if(r!==void 0||t!==void 0)throw new IM("Bad Promise constructor");r=n,t=i}),this.resolve=Vm(r),this.reject=Vm(t)};Ym.exports.f=function(e){return new CM(e)}});var dg=o(()=>{"use strict";var kM=q(),RM=J(),ei=St(),ze=R(),_M=K(),Kr=D(),zm=Pe(),Qm=ct(),AM=Ie(),NM=Ao(),MM=F(),Zn=N(),jM=L(),LM=Yn(),$M=Mo(),rg=Uo().set,iu=$m(),FM=Dm(),DM=hr(),BM=Ko(),tg=Ue(),ri=mr(),au=Gr(),ng=we(),ti="Promise",ig=au.CONSTRUCTOR,GM=au.REJECTION_EVENT,WM=au.SUBCLASSING,eu=tg.getterFor(ti),HM=tg.set,Wr=ri&&ri.prototype,gr=ri,Jn=Wr,ag=ze.TypeError,ru=ze.document,ou=ze.process,tu=ng.f,UM=tu,KM=!!(ru&&ru.createEvent&&ze.dispatchEvent),og="unhandledrejection",VM="rejectionhandled",Jm=0,ug=1,YM=2,uu=1,sg=2,Xn,Xm,lg,Zm,cg=function(e){var r;return jM(e)&&Zn(r=e.then)?r:!1},fg=function(e,r){var t=r.value,n=r.state===ug,i=n?e.ok:e.fail,a=e.resolve,u=e.reject,l=e.domain,s,c,f;try{i?(n||(r.rejection===sg&&QM(r),r.rejection=uu),i===!0?s=t:(l&&l.enter(),s=i(t),l&&(l.exit(),f=!0)),s===e.promise?u(new ag("Promise-chain cycle")):(c=cg(s))?Kr(c,s,a,u):a(s)):u(t)}catch(p){l&&!f&&l.exit(),u(p)}},vg=function(e,r){e.notified||(e.notified=!0,iu(function(){for(var t=e.reactions,n;n=t.get();)fg(n,e);e.notified=!1,r&&!e.rejection&&zM(e)}))},pg=function(e,r,t){var n,i;KM?(n=ru.createEvent("Event"),n.promise=r,n.reason=t,n.initEvent(e,!1,!0),ze.dispatchEvent(n)):n={promise:r,reason:t},!GM&&(i=ze["on"+e])?i(n):e===og&&FM("Unhandled promise rejection",t)},zM=function(e){Kr(rg,ze,function(){var r=e.facade,t=e.value,n=eg(e),i;if(n&&(i=DM(function(){ei?ou.emit("unhandledRejection",t,r):pg(og,r,t)}),e.rejection=ei||eg(e)?sg:uu,i.error))throw i.value})},eg=function(e){return e.rejection!==uu&&!e.parent},QM=function(e){Kr(rg,ze,function(){var r=e.facade;ei?ou.emit("rejectionHandled",r):pg(VM,r,e.value)})},Hr=function(e,r,t){return function(n){e(r,n,t)}},Ur=function(e,r,t){e.done||(e.done=!0,t&&(e=t),e.value=r,e.state=YM,vg(e,!0))},nu=function(e,r,t){if(!e.done){e.done=!0,t&&(e=t);try{if(e.facade===r)throw new ag("Promise can't be resolved itself");var n=cg(r);n?iu(function(){var i={done:!1};try{Kr(n,r,Hr(nu,i,e),Hr(Ur,i,e))}catch(a){Ur(i,a,e)}}):(e.value=r,e.state=ug,vg(e,!1))}catch(i){Ur({done:!1},i,e)}}};if(ig&&(gr=function(r){LM(this,Jn),MM(r),Kr(Xn,this);var t=eu(this);try{r(Hr(nu,t),Hr(Ur,t))}catch(n){Ur(t,n)}},Jn=gr.prototype,Xn=function(r){HM(this,{type:ti,done:!1,notified:!1,parent:!1,reactions:new BM,rejection:!1,state:Jm,value:null})},Xn.prototype=zm(Jn,"then",function(r,t){var n=eu(this),i=tu($M(this,gr));return n.parent=!0,i.ok=Zn(r)?r:!0,i.fail=Zn(t)&&t,i.domain=ei?ou.domain:void 0,n.state===Jm?n.reactions.add(i):iu(function(){fg(i,n)}),i.promise}),Xm=function(){var e=new Xn,r=eu(e);this.promise=e,this.resolve=Hr(nu,r),this.reject=Hr(Ur,r)},ng.f=tu=function(e){return e===gr||e===lg?new Xm(e):UM(e)},!RM&&Zn(ri)&&Wr!==Object.prototype)){Zm=Wr.then,WM||zm(Wr,"then",function(r,t){var n=this;return new gr(function(i,a){Kr(Zm,n,i,a)}).then(r,t)},{unsafe:!0});try{delete Wr.constructor}catch{}Qm&&Qm(Wr,Jn)}kM({global:!0,constructor:!0,wrap:!0,forced:ig},{Promise:gr});lg=_M.Promise;AM(gr,ti,!1,!0);NM(ti)});var Ct=o((s6,hg)=>{"use strict";var JM=mr(),XM=Ha(),ZM=Gr().CONSTRUCTOR;hg.exports=ZM||!XM(function(e){JM.all(e).then(void 0,function(){})})});var mg=o(()=>{"use strict";var e2=q(),r2=D(),t2=F(),n2=we(),i2=hr(),a2=ce(),o2=Ct();e2({target:"Promise",stat:!0,forced:o2},{all:function(r){var t=this,n=n2.f(t),i=n.resolve,a=n.reject,u=i2(function(){var l=t2(t.resolve),s=[],c=0,f=1;a2(r,function(p){var v=c++,d=!1;f++,r2(l,t,p).then(function(h){d||(d=!0,s[v]=h,--f||i(s))},a)}),--f||i(s)});return u.error&&a(u.value),n.promise}})});var yg=o(()=>{"use strict";var u2=q(),s2=J(),l2=Gr().CONSTRUCTOR,lu=mr(),c2=W(),f2=N(),v2=Pe(),gg=lu&&lu.prototype;u2({target:"Promise",proto:!0,forced:l2,real:!0},{catch:function(e){return this.then(void 0,e)}});!s2&&f2(lu)&&(su=c2("Promise").prototype.catch,gg.catch!==su&&v2(gg,"catch",su,{unsafe:!0}));var su});var qg=o(()=>{"use strict";var p2=q(),d2=D(),h2=F(),m2=we(),g2=hr(),y2=ce(),q2=Ct();p2({target:"Promise",stat:!0,forced:q2},{race:function(r){var t=this,n=m2.f(t),i=n.reject,a=g2(function(){var u=h2(t.resolve);y2(r,function(l){d2(u,t,l).then(n.resolve,i)})});return a.error&&i(a.value),n.promise}})});var bg=o(()=>{"use strict";var b2=q(),x2=we(),w2=Gr().CONSTRUCTOR;b2({target:"Promise",stat:!0,forced:w2},{reject:function(r){var t=x2.f(this),n=t.reject;return n(r),t.promise}})});var cu=o((g6,xg)=>{"use strict";var S2=Q(),E2=L(),T2=we();xg.exports=function(e,r){if(S2(e),E2(r)&&r.constructor===e)return r;var t=T2.f(e),n=t.resolve;return n(r),t.promise}});var Eg=o(()=>{"use strict";var P2=q(),O2=W(),wg=J(),I2=mr(),Sg=Gr().CONSTRUCTOR,C2=cu(),k2=O2("Promise"),R2=wg&&!Sg;P2({target:"Promise",stat:!0,forced:wg||Sg},{resolve:function(r){return C2(R2&&this===k2?I2:this,r)}})});var Tg=o(()=>{"use strict";dg();mg();yg();qg();bg();Eg()});var fu=o(()=>{"use strict";var _2=q(),A2=D(),N2=F(),M2=we(),j2=hr(),L2=ce(),$2=Ct();_2({target:"Promise",stat:!0,forced:$2},{allSettled:function(r){var t=this,n=M2.f(t),i=n.resolve,a=n.reject,u=j2(function(){var l=N2(t.resolve),s=[],c=0,f=1;L2(r,function(p){var v=c++,d=!1;f++,A2(l,t,p).then(function(h){d||(d=!0,s[v]={status:"fulfilled",value:h},--f||i(s))},function(h){d||(d=!0,s[v]={status:"rejected",reason:h},--f||i(s))})}),--f||i(s)});return u.error&&a(u.value),n.promise}})});var vu=o(()=>{"use strict";var F2=q(),D2=D(),B2=F(),G2=W(),W2=we(),H2=hr(),U2=ce(),K2=Ct(),Pg="No one promise resolved";F2({target:"Promise",stat:!0,forced:K2},{any:function(r){var t=this,n=G2("AggregateError"),i=W2.f(t),a=i.resolve,u=i.reject,l=H2(function(){var s=B2(t.resolve),c=[],f=0,p=1,v=!1;U2(r,function(d){var h=f++,m=!1;p++,D2(s,t,d).then(function(g){m||v||(v=!0,a(g))},function(g){m||v||(m=!0,c[h]=g,--p||u(new n(c,Pg)))})}),--p||u(new n(c,Pg))});return l.error&&u(l.value),i.promise}})});var du=o(()=>{"use strict";var V2=q(),Y2=R(),z2=Sr(),Q2=ar(),J2=we(),X2=F(),Ig=hr(),pu=Y2.Promise,Og=!1,Z2=!pu||!pu.try||Ig(function(){pu.try(function(e){Og=e===8},8)}).error||!Og;V2({target:"Promise",stat:!0,forced:Z2},{try:function(e){var r=arguments.length>1?Q2(arguments,1):[],t=J2.f(this),n=Ig(function(){return z2(X2(e),void 0,r)});return(n.error?t.reject:t.resolve)(n.value),t.promise}})});var hu=o(()=>{"use strict";var ej=q(),rj=we();ej({target:"Promise",stat:!0},{withResolvers:function(){var r=rj.f(this);return{promise:r.promise,resolve:r.resolve,reject:r.reject}}})});var _g=o(()=>{"use strict";var tj=q(),nj=J(),ni=mr(),ij=k(),kg=W(),Rg=N(),aj=Mo(),Cg=cu(),oj=Pe(),gu=ni&&ni.prototype,uj=!!ni&&ij(function(){gu.finally.call({then:function(){}},function(){})});tj({target:"Promise",proto:!0,real:!0,forced:uj},{finally:function(e){var r=aj(this,kg("Promise")),t=Rg(e);return this.then(t?function(n){return Cg(r,e()).then(function(){return n})}:e,t?function(n){return Cg(r,e()).then(function(){throw n})}:e)}});!nj&&Rg(ni)&&(mu=kg("Promise").prototype.finally,gu.finally!==mu&&oj(gu,"finally",mu,{unsafe:!0}));var mu});var Ng=o((_6,Ag)=>{"use strict";Ro();vr();ht();Tg();fu();vu();du();hu();_g();sr();var sj=K();Ag.exports=sj.Promise});var jg=o((A6,Mg)=>{"use strict";var lj=Ng();pr();Mg.exports=lj});var Lg=o(()=>{"use strict";du()});var $g=o(()=>{"use strict";hu()});var Dg=o(($6,Fg)=>{"use strict";var cj=jg();Lg();$g();Fg.exports=cj});var Bg=o(()=>{"use strict";Ro()});var Gg=o(()=>{"use strict";fu()});var Wg=o(()=>{"use strict";vu()});var Ug=o((U6,Hg)=>{"use strict";var fj=Dg();Bg();Gg();Wg();Hg.exports=fj});var Vr=o((K6,Kg)=>{"use strict";Kg.exports=Ug()});var zg=o((J6,Yg)=>{"use strict";go();var vj=Mr();Yg.exports=vj.f("asyncIterator")});var Jg=o((X6,Qg)=>{"use strict";var pj=zg();Qg.exports=pj});var Zg=o((Z6,Xg)=>{"use strict";var dj=Jg();Xg.exports=dj});var ry=o((e8,ey)=>{"use strict";var hj=Zg();ey.exports=hj});var ii=o((r8,ty)=>{"use strict";ty.exports=ry()});var oy=o(()=>{"use strict";var mj=q(),gj=k(),yj=Z(),ay=lt(),qj=Na(),bj=gj(function(){ay(1)});mj({target:"Object",stat:!0,forced:bj,sham:!qj},{getPrototypeOf:function(r){return ay(yj(r))}})});var sy=o((o8,uy)=>{"use strict";oy();var xj=K();uy.exports=xj.Object.getPrototypeOf});var cy=o((u8,ly)=>{"use strict";var wj=sy();ly.exports=wj});var vy=o((s8,fy)=>{"use strict";var Sj=cy();fy.exports=Sj});var dy=o((l8,py)=>{"use strict";var Ej=vy();py.exports=Ej});var ai=o((c8,hy)=>{"use strict";hy.exports=dy()});var gy=o(()=>{"use strict";var Tj=q(),Pj=A(),Oj=Te(),Ij=Pj([].reverse),my=[1,2];Tj({target:"Array",proto:!0,forced:String(my)===String(my.reverse())},{reverse:function(){return Oj(this)&&(this.length=this.length),Ij(this)}})});var qy=o((p8,yy)=>{"use strict";gy();var Cj=ae();yy.exports=Cj("Array","reverse")});var xy=o((d8,by)=>{"use strict";var kj=B(),Rj=qy(),bu=Array.prototype;by.exports=function(e){var r=e.reverse;return e===bu||kj(bu,e)&&r===bu.reverse?Rj:r}});var Sy=o((h8,wy)=>{"use strict";var _j=xy();wy.exports=_j});var Ty=o((m8,Ey)=>{"use strict";var Aj=Sy();Ey.exports=Aj});var Oy=o((g8,Py)=>{"use strict";var Nj=Ty();Py.exports=Nj});var Cy=o((y8,Iy)=>{"use strict";Iy.exports=Oy()});var xu=o((q8,_t)=>{function Mj(e,r){this.v=e,this.k=r}_t.exports=Mj,_t.exports.__esModule=!0,_t.exports.default=_t.exports});var ky=o(()=>{"use strict";var jj=q(),Lj=G(),$j=Ke();jj({target:"Object",stat:!0,sham:!Lj},{create:$j})});var _y=o((w8,Ry)=>{"use strict";ky();var Fj=K(),Dj=Fj.Object;Ry.exports=function(r,t){return Dj.create(r,t)}});var Ny=o((S8,Ay)=>{"use strict";var Bj=_y();Ay.exports=Bj});var jy=o((E8,My)=>{"use strict";var Gj=Ny();My.exports=Gj});var $y=o((T8,Ly)=>{"use strict";var Wj=jy();Ly.exports=Wj});var oi=o((P8,Fy)=>{"use strict";Fy.exports=$y()});var Su=o((O8,Wy)=>{"use strict";var By=A(),Hj=F(),Uj=L(),Kj=H(),Dy=ar(),Vj=wr(),Gy=Function,Yj=By([].concat),zj=By([].join),wu={},Qj=function(e,r,t){if(!Kj(wu,r)){for(var n=[],i=0;i<r;i++)n[i]="a["+i+"]";wu[r]=Gy("C,a","return new C("+zj(n,",")+")")}return wu[r](e,t)};Wy.exports=Vj?Gy.bind:function(r){var t=Hj(this),n=t.prototype,i=Dy(arguments,1),a=function(){var l=Yj(i,Dy(arguments));return this instanceof a?Qj(t,l.length,l):t.apply(r,l)};return Uj(n)&&(a.prototype=n),a}});var Uy=o(()=>{"use strict";var Jj=q(),Hy=Su();Jj({target:"Function",proto:!0,forced:Function.bind!==Hy},{bind:Hy})});var Vy=o((k8,Ky)=>{"use strict";Uy();var Xj=ae();Ky.exports=Xj("Function","bind")});var zy=o((R8,Yy)=>{"use strict";var Zj=B(),eL=Vy(),Eu=Function.prototype;Yy.exports=function(e){var r=e.bind;return e===Eu||Zj(Eu,e)&&r===Eu.bind?eL:r}});var Jy=o((_8,Qy)=>{"use strict";var rL=zy();Qy.exports=rL});var Zy=o((A8,Xy)=>{"use strict";var tL=Jy();Xy.exports=tL});var rq=o((N8,eq)=>{"use strict";var nL=Zy();eq.exports=nL});var At=o((M8,tq)=>{"use strict";tq.exports=rq()});var nq=o(()=>{"use strict";var iL=q(),aL=ct();iL({target:"Object",stat:!0},{setPrototypeOf:aL})});var aq=o(($8,iq)=>{"use strict";nq();var oL=K();iq.exports=oL.Object.setPrototypeOf});var uq=o((F8,oq)=>{"use strict";var uL=aq();oq.exports=uL});var lq=o((D8,sq)=>{"use strict";var sL=uq();sq.exports=sL});var fq=o((B8,cq)=>{"use strict";var lL=lq();cq.exports=lL});var ui=o((G8,vq)=>{"use strict";vq.exports=fq()});var dq=o(()=>{"use strict";var cL=q(),fL=G(),pq=ee().f;cL({target:"Object",stat:!0,forced:Object.defineProperty!==pq,sham:!fL},{defineProperty:pq})});var gq=o((U8,mq)=>{"use strict";dq();var vL=K(),hq=vL.Object,pL=mq.exports=function(r,t,n){return hq.defineProperty(r,t,n)};hq.defineProperty.sham&&(pL.sham=!0)});var qq=o((K8,yq)=>{"use strict";var dL=gq();yq.exports=dL});var xq=o((V8,bq)=>{"use strict";var hL=qq();bq.exports=hL});var Sq=o((Y8,wq)=>{"use strict";var mL=xq();wq.exports=mL});var Nt=o((z8,Eq)=>{"use strict";Eq.exports=Sq()});var Tu=o((Q8,Re)=>{var gL=Nt();function si(e,r,t,n){var i=gL;try{i({},"",{})}catch{i=0}Re.exports=si=function(u,l,s,c){function f(p,v){si(u,p,function(d){return this._invoke(p,v,d)})}l?i?i(u,l,{value:s,enumerable:!c,configurable:!c,writable:!c}):u[l]=s:(f("next",0),f("throw",1),f("return",2))},Re.exports.__esModule=!0,Re.exports.default=Re.exports,si(e,r,t,n)}Re.exports=si,Re.exports.__esModule=!0,Re.exports.default=Re.exports});var Ou=o((J8,_e)=>{var Tq=he(),Pu=oi(),yL=At(),qL=ai(),Pq=ui(),Se=Tu();function Oq(){var e,r,t=typeof Tq=="function"?Tq:{},n=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function a(d,h,m,g){var b=h&&h.prototype instanceof l?h:l,x=Pu(b.prototype);return Se(x,"_invoke",function(I,O,w){var E,S,P,j=0,ye=w||[],C=!1,X={p:0,n:0,v:e,a:qe,f:yL(qe).call(qe,e,4),d:function($,ve){return E=$,S=0,P=e,X.n=ve,u}};function qe(z,$){for(S=z,P=$,r=0;!C&&j&&!ve&&r<ye.length;r++){var ve,T=ye[r],xr=X.p,De=T[2];z>3?(ve=De===$)&&(P=T[(S=T[4])?5:(S=3,3)],T[4]=T[5]=e):T[0]<=xr&&((ve=z<2&&xr<T[1])?(S=0,X.v=$,X.n=T[1]):xr<De&&(ve=z<3||T[0]>$||$>De)&&(T[4]=z,T[5]=$,X.n=De,S=0))}if(ve||z>1)return u;throw C=!0,$}return function(z,$,ve){if(j>1)throw TypeError("Generator is already running");for(C&&$===1&&qe($,ve),S=$,P=ve;(r=S<2?e:P)||!C;){E||(S?S<3?(S>1&&(X.n=-1),qe(S,P)):X.n=P:X.v=P);try{if(j=2,E){if(S||(z="next"),r=E[z]){if(!(r=r.call(E,P)))throw TypeError("iterator result is not an object");if(!r.done)return r;P=r.value,S<2&&(S=0)}else S===1&&(r=E.return)&&r.call(E),S<2&&(P=TypeError("The iterator does not provide a '"+z+"' method"),S=1);E=e}else if((r=(C=X.n<0)?P:I.call(O,X))!==u)break}catch(T){E=e,S=1,P=T}finally{j=1}}return{value:r,done:C}}}(d,m,g),!0),x}var u={};function l(){}function s(){}function c(){}r=qL;var f=[][n]?r(r([][n]())):(Se(r={},n,function(){return this}),r),p=c.prototype=l.prototype=Pu(f);function v(d){return Pq?Pq(d,c):(d.__proto__=c,Se(d,i,"GeneratorFunction")),d.prototype=Pu(p),d}return s.prototype=c,Se(p,"constructor",c),Se(c,"constructor",s),s.displayName="GeneratorFunction",Se(c,i,"GeneratorFunction"),Se(p),Se(p,i,"Generator"),Se(p,n,function(){return this}),Se(p,"toString",function(){return"[object Generator]"}),(_e.exports=Oq=function(){return{w:a,m:v}},_e.exports.__esModule=!0,_e.exports.default=_e.exports)()}_e.exports=Oq,_e.exports.__esModule=!0,_e.exports.default=_e.exports});var ku=o((X8,Mt)=>{var bL=he(),xL=ii(),wL=xu(),Iu=Tu();function Cu(e,r){function t(i,a,u,l){try{var s=e[i](a),c=s.value;return c instanceof wL?r.resolve(c.v).then(function(f){t("next",f,u,l)},function(f){t("throw",f,u,l)}):r.resolve(c).then(function(f){s.value=f,u(s)},function(f){return t("throw",f,u,l)})}catch(f){l(f)}}var n;this.next||(Iu(Cu.prototype),Iu(Cu.prototype,typeof bL=="function"&&xL||"@asyncIterator",function(){return this})),Iu(this,"_invoke",function(i,a,u){function l(){return new r(function(s,c){t(i,u,s,c)})}return n=n?n.then(l,l):l()},!0)}Mt.exports=Cu,Mt.exports.__esModule=!0,Mt.exports.default=Mt.exports});var Ru=o((Z8,jt)=>{var SL=Vr(),EL=Ou(),TL=ku();function PL(e,r,t,n,i){return new TL(EL().w(e,r,t,n),i||SL)}jt.exports=PL,jt.exports.__esModule=!0,jt.exports.default=jt.exports});var Iq=o((eV,Lt)=>{var OL=Ru();function IL(e,r,t,n,i){var a=OL(e,r,t,n,i);return a.next().then(function(u){return u.done?u.value:a.next()})}Lt.exports=IL,Lt.exports.__esModule=!0,Lt.exports.default=Lt.exports});var Rq=o((rV,kq)=>{"use strict";var Cq=We(),CL=TypeError;kq.exports=function(e,r){if(!delete e[r])throw new CL("Cannot delete property "+Cq(r)+" of "+Cq(e))}});var _q=o(()=>{"use strict";var kL=q(),RL=Z(),_L=se(),AL=_r(),NL=Rq(),ML=dt(),jL=[].unshift(0)!==1,LL=function(){try{Object.defineProperty([],"length",{writable:!1}).unshift()}catch(e){return e instanceof TypeError}},$L=jL||!LL();kL({target:"Array",proto:!0,arity:1,forced:$L},{unshift:function(r){var t=RL(this),n=_L(t),i=arguments.length;if(i){ML(n+i);for(var a=n;a--;){var u=a+i;a in t?t[u]=t[a]:NL(t,u)}for(var l=0;l<i;l++)t[l]=arguments[l]}return AL(t,n+i)}})});var Nq=o((iV,Aq)=>{"use strict";_q();var FL=ae();Aq.exports=FL("Array","unshift")});var jq=o((aV,Mq)=>{"use strict";var DL=B(),BL=Nq(),_u=Array.prototype;Mq.exports=function(e){var r=e.unshift;return e===_u||DL(_u,e)&&r===_u.unshift?BL:r}});var $q=o((oV,Lq)=>{"use strict";var GL=jq();Lq.exports=GL});var Dq=o((uV,Fq)=>{"use strict";var WL=$q();Fq.exports=WL});var Gq=o((sV,Bq)=>{"use strict";var HL=Dq();Bq.exports=HL});var Hq=o((lV,Wq)=>{"use strict";Wq.exports=Gq()});var Uq=o((cV,$t)=>{var UL=Hq();function KL(e){var r=Object(e),t=[];for(var n in r)UL(t).call(t,n);return function i(){for(;t.length;)if((n=t.pop())in r)return i.value=n,i.done=!1,i;return i.done=!0,i}}$t.exports=KL,$t.exports.__esModule=!0,$t.exports.default=$t.exports});var Vq=o((fV,Kq)=>{"use strict";vr();ht();sr();qo();var VL=Mr();Kq.exports=VL.f("iterator")});var zq=o((vV,Yq)=>{"use strict";var YL=Vq();pr();Yq.exports=YL});var Jq=o((pV,Qq)=>{"use strict";var zL=zq();Qq.exports=zL});var Zq=o((dV,Xq)=>{"use strict";var QL=Jq();Xq.exports=QL});var Ft=o((hV,eb)=>{"use strict";eb.exports=Zq()});var rb=o((mV,Ae)=>{var li=he(),JL=Ft();function Au(e){"@babel/helpers - typeof";return Ae.exports=Au=typeof li=="function"&&typeof JL=="symbol"?function(r){return typeof r}:function(r){return r&&typeof li=="function"&&r.constructor===li&&r!==li.prototype?"symbol":typeof r},Ae.exports.__esModule=!0,Ae.exports.default=Ae.exports,Au(e)}Ae.exports=Au,Ae.exports.__esModule=!0,Ae.exports.default=Ae.exports});var tb=o((gV,Dt)=>{var XL=rb().default,ZL=he(),e$=Ft();function r$(e){if(e!=null){var r=e[typeof ZL=="function"&&e$||"@@iterator"],t=0;if(r)return r.call(e);if(typeof e.next=="function")return e;if(!isNaN(e.length))return{next:function(){return e&&t>=e.length&&(e=void 0),{value:e&&e[t++],done:!e}}}}throw new TypeError(XL(e)+" is not iterable")}Dt.exports=r$,Dt.exports.__esModule=!0,Dt.exports.default=Dt.exports});var ab=o((yV,Ne)=>{var nb=ai(),t$=Cy(),n$=xu(),i$=Ou(),a$=Iq(),o$=Ru(),u$=ku(),s$=Uq(),ib=tb();function Nu(){"use strict";var e=i$(),r=e.m(Nu),t=(nb?nb(r):r.__proto__).constructor;function n(u){var l=typeof u=="function"&&u.constructor;return!!l&&(l===t||(l.displayName||l.name)==="GeneratorFunction")}var i={throw:1,return:2,break:3,continue:3};function a(u){var l,s;return function(c){l||(l={stop:function(){return s(c.a,2)},catch:function(){return c.v},abrupt:function(p,v){return s(c.a,i[p],v)},delegateYield:function(p,v,d){return l.resultName=v,s(c.d,ib(p),d)},finish:function(p){return s(c.f,p)}},s=function(p,v,d){c.p=l.prev,c.n=l.next;try{return p(v,d)}finally{l.next=c.n}}),l.resultName&&(l[l.resultName]=c.v,l.resultName=void 0),l.sent=c.v,l.next=c.n;try{return u.call(this,l)}finally{c.p=l.prev,c.n=l.next}}}return(Ne.exports=Nu=function(){return{wrap:function(s,c,f,p){return e.w(a(s),c,f,p&&t$(p).call(p))},isGeneratorFunction:n,mark:e.m,awrap:function(s,c){return new n$(s,c)},AsyncIterator:u$,async:function(s,c,f,p,v){return(n(c)?o$:a$)(a(s),c,f,p,v)},keys:s$,values:ib}},Ne.exports.__esModule=!0,Ne.exports.default=Ne.exports)()}Ne.exports=Nu,Ne.exports.__esModule=!0,Ne.exports.default=Ne.exports});var ue=o((qV,ob)=>{var ci=ab()();ob.exports=ci;try{regeneratorRuntime=ci}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=ci:Function("r","regeneratorRuntime = r")(ci)}});var Mu=o((vi,sb)=>{"use strict";Object.defineProperty(vi,"__esModule",{value:!0});var fi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},ub=function(){function e(r,t){var n=[],i=!0,a=!1,u=void 0;try{for(var l=r[Symbol.iterator](),s;!(i=(s=l.next()).done)&&(n.push(s.value),!(t&&n.length===t));i=!0);}catch(c){a=!0,u=c}finally{try{!i&&l.return&&l.return()}finally{if(a)throw u}}return n}return function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return e(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();vi.default=l$;function l$(e,r){if(global.document)return!1;global.document=r.context||function(){for(var n=e;n.parent;)n=n.parent;return n}();var t=Object.getPrototypeOf(global.document);return Object.getOwnPropertyDescriptor(t,"childTags")||Object.defineProperty(t,"childTags",{enumerable:!0,get:function(){return this.children.filter(function(i){return i.type==="tag"||i.type==="script"||i.type==="style"})}}),Object.getOwnPropertyDescriptor(t,"attributes")||Object.defineProperty(t,"attributes",{enumerable:!0,get:function(){var i=this.attribs,a=Object.keys(i),u=a.reduce(function(l,s,c){return l[c]={name:s,value:i[s]},l},{});return Object.defineProperty(u,"length",{enumerable:!1,configurable:!1,value:a.length}),u}}),t.getAttribute||(t.getAttribute=function(n){return this.attribs[n]||null}),t.getElementsByTagName||(t.getElementsByTagName=function(n){var i=[];return Qe(this.childTags,function(a){(a.name===n||n==="*")&&i.push(a)}),i}),t.getElementsByClassName||(t.getElementsByClassName=function(n){var i=n.trim().replace(/\s+/g," ").split(" "),a=[];return Qe([this],function(u){var l=u.attribs.class;l&&i.every(function(s){return l.indexOf(s)>-1})&&a.push(u)}),a}),t.querySelectorAll||(t.querySelectorAll=function(n){var i=this;n=n.replace(/(>)(\S)/g,"$1 $2").trim();var a=c$(n),u=a.shift(),l=a.length;return u(this).filter(function(s){for(var c=0;c<l;){if(s=a[c](s,i),!s)return!1;c+=1}return!0})}),t.contains||(t.contains=function(n){var i=!1;return Qe([this],function(a,u){a===n&&(i=!0,u())}),i}),!0}function c$(e){return e.split(" ").reverse().map(function(r,t){var n=t===0,i=r.split(":"),a=ub(i,2),u=a[0],l=a[1],s=null,c=null;if(function(){switch(!0){case/>/.test(u):c=function(w){return function(E){return E(w.parent)&&w.parent}};break;case/^\./.test(u):var h=u.substr(1).split(".");s=function(w){var E=w.attribs.class;return E&&h.every(function(S){return E.indexOf(S)>-1})},c=function(w,E){return n?w.getElementsByClassName(h.join(" ")):typeof w=="function"?w(s):Bt(w,E,s)};break;case/^\[/.test(u):var m=u.replace(/\[|\]|"/g,"").split("="),g=ub(m,2),b=g[0],x=g[1];s=function(w){var E=Object.keys(w.attribs).indexOf(b)>-1;return!!(E&&(!x||w.attribs[b]===x))},c=function(w,E){if(n){var S=function(){var P=[];return Qe([w],function(j){s(j)&&P.push(j)}),{v:P}}();if((typeof S>"u"?"undefined":fi(S))==="object")return S.v}return typeof w=="function"?w(s):Bt(w,E,s)};break;case/^#/.test(u):var I=u.substr(1);s=function(w){return w.attribs.id===I},c=function(w,E){if(n){var S=function(){var P=[];return Qe([w],function(j,ye){s(j)&&(P.push(j),ye())}),{v:P}}();if((typeof S>"u"?"undefined":fi(S))==="object")return S.v}return typeof w=="function"?w(s):Bt(w,E,s)};break;case/\*/.test(u):s=function(w){return!0},c=function(w,E){if(n){var S=function(){var P=[];return Qe([w],function(j){return P.push(j)}),{v:P}}();if((typeof S>"u"?"undefined":fi(S))==="object")return S.v}return typeof w=="function"?w(s):Bt(w,E,s)};break;default:s=function(w){return w.name===u},c=function(w,E){if(n){var S=function(){var P=[];return Qe([w],function(j){s(j)&&P.push(j)}),{v:P}}();if((typeof S>"u"?"undefined":fi(S))==="object")return S.v}return typeof w=="function"?w(s):Bt(w,E,s)}}}(),!l)return c;var f=l.match(/-(child|type)\((\d+)\)$/),p=f[1],v=parseInt(f[2],10)-1,d=function(m){if(m){var g=m.parent.childTags;p==="type"&&(g=g.filter(s));var b=g.findIndex(function(x){return x===m});if(b===v)return!0}return!1};return function(m){var g=c(m);return n?g.reduce(function(b,x){return d(x)&&b.push(x),b},[]):d(g)&&g}})}function Qe(e,r){e.forEach(function(t){var n=!0;r(t,function(){return n=!1}),t.childTags&&n&&Qe(t.childTags,r)})}function Bt(e,r,t){for(;e.parent;){if(e=e.parent,t(e))return e;if(e===r)break}return null}sb.exports=vi.default});var di=o(pi=>{"use strict";Object.defineProperty(pi,"__esModule",{value:!0});pi.convertNodeList=f$;pi.escapeValue=v$;function f$(e){for(var r=e.length,t=new Array(r),n=0;n<r;n++)t[n]=e[n];return t}function v$(e){return e&&e.replace(/['"`\\/:\?&!#$%^()[\]{|}*+;,.<=>@~]/g,"\\$&").replace(/\n/g,"A")}});var yb=o((hi,gb)=>{"use strict";Object.defineProperty(hi,"__esModule",{value:!0});hi.default=p$;var vb=di(),lb={attribute:function(r){return["style","data-reactid","data-react-checksum"].indexOf(r)>-1}};function p$(e,r){var t=r.root,n=t===void 0?document:t,i=r.skip,a=i===void 0?null:i,u=r.priority,l=u===void 0?["id","class","href","src"]:u,s=r.ignore,c=s===void 0?{}:s,f=[],p=e,v=f.length,d=!1,h=a&&(Array.isArray(a)?a:[a]).map(function(b){return typeof b!="function"?function(x){return x===b}:b}),m=function(x){return a&&h.some(function(I){return I(x)})};for(Object.keys(c).forEach(function(b){b==="class"&&(d=!0);var x=c[b];typeof x!="function"&&(typeof x=="number"&&(x=x.toString()),typeof x=="string"&&(x=new RegExp((0,vb.escapeValue)(x).replace(/\\/g,"\\\\"))),typeof x=="boolean"&&(x=x?/(?:)/:/.^/),c[b]=function(I,O){return x.test(O)})}),d&&function(){var b=c.attribute;c.attribute=function(x,I,O){return c.class(I)||b&&b(x,I,O)}}();p!==n;){if(m(p)!==!0){if(cb(l,p,c,f,n)||fb(p,c,f,n))break;cb(l,p,c,f),f.length===v&&fb(p,c,f),f.length===v&&d$(l,p,c,f)}p=p.parentNode,v=f.length}if(p===n){var g=hb(l,p,c);f.unshift(g)}return f.join(" ")}function cb(e,r,t,n){var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:r.parentNode,a=pb(e,r,t);if(a){var u=i.querySelectorAll(a);if(u.length===1)return n.unshift(a),!0}return!1}function pb(e,r,t){for(var n=r.attributes,i=Object.keys(n).sort(function(m,g){var b=e.indexOf(n[m].name),x=e.indexOf(n[g].name);return x===-1?b===-1?0:-1:b-x}),a=0,u=i.length;a<u;a++){var l=i[a],s=n[l],c=s.name,f=(0,vb.escapeValue)(s.value),p=t[c]||t.attribute,v=lb[c]||lb.attribute;if(!mb(p,c,f,v)){var d="["+c+'="'+f+'"]';if(/\b\d/.test(f)===!1&&(c==="id"&&(d="#"+f),c==="class")){var h=f.trim().replace(/\s+/g,".");d="."+h}return d}}return null}function fb(e,r,t){var n=arguments.length>3&&arguments[3]!==void 0?arguments[3]:e.parentNode,i=db(e,r);if(i){var a=n.getElementsByTagName(i);if(a.length===1)return t.unshift(i),!0}return!1}function db(e,r){var t=e.tagName.toLowerCase();return mb(r.tag,null,t)?null:t}function d$(e,r,t,n){for(var i=r.parentNode,a=i.childTags||i.children,u=0,l=a.length;u<l;u++){var s=a[u];if(s===r){var c=hb(e,s,t);if(!c)return console.warn(`
          Element couldn't be matched through strict ignore pattern!
        `,s,t,c);var f="> "+c+":nth-child("+(u+1)+")";return n.unshift(f),!0}}return!1}function hb(e,r,t){var n=pb(e,r,t);return n||(n=db(r,t)),n}function mb(e,r,t,n){if(!t)return!0;var i=e||n;return i?i(r,t,n):!1}gb.exports=hi.default});var ju=o((gi,qb)=>{"use strict";Object.defineProperty(gi,"__esModule",{value:!0});gi.default=q$;var h$=Mu(),m$=y$(h$),g$=di();function y$(e){return e&&e.__esModule?e:{default:e}}function q$(e,r){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(Array.isArray(r)||(r=r.length?(0,g$.convertNodeList)(r):[r]),!r.length||r.some(function(p){return p.nodeType!==1}))throw new Error('Invalid input - to compare HTMLElements its necessary to provide a reference of the selected node(s)! (missing "elements")');var n=(0,m$.default)(r[0],t),i=e.replace(/> /g,">").split(/\s+(?=(?:(?:[^"]*"){2})*[^"]*$)/);if(i.length<2)return mi("",e,"",r);for(var a=[i.pop()];i.length>1;){var u=i.pop(),l=i.join(" "),s=a.join(" "),c=l+" "+s,f=document.querySelectorAll(c);f.length!==r.length&&a.unshift(mi(l,u,s,r))}return a.unshift(i[0]),i=a,i[0]=mi("",i[0],i.slice(1).join(" "),r),i[i.length-1]=mi(i.slice(0,-1).join(" "),i[i.length-1],"",r),n&&delete global.document,i.join(" ").replace(/>/g,"> ").trim()}function mi(e,r,t,n){if(e.length&&(e=e+" "),t.length&&(t=" "+t),/\[*\]/.test(r)){var i=r.replace(/=.*$/,"]"),a=""+e+i+t,u=document.querySelectorAll(a);if(Yr(u,n))r=i;else for(var l=document.querySelectorAll(""+e+i),s=function(){var O=l[c];if(n.some(function(E){return O.contains(E)})){var w=O.tagName.toLowerCase();return a=""+e+w+t,u=document.querySelectorAll(a),Yr(u,n)&&(r=w),"break"}},c=0,f=l.length;c<f;c++){var a,u,p=s();if(p==="break")break}}if(/>/.test(r)){var v=r.replace(/>/,""),a=""+e+v+t,u=document.querySelectorAll(a);Yr(u,n)&&(r=v)}if(/:nth-child/.test(r)){var d=r.replace(/nth-child/g,"nth-of-type"),a=""+e+d+t,u=document.querySelectorAll(a);Yr(u,n)&&(r=d)}if(/\.\S+\.\S+/.test(r)){for(var h=r.trim().split(".").slice(1).map(function(I){return"."+I}).sort(function(I,O){return I.length-O.length});h.length;){var m=r.replace(h.shift(),"").trim(),a=(""+e+m+t).trim();if(!a.length||a.charAt(0)===">"||a.charAt(a.length-1)===">")break;var u=document.querySelectorAll(a);Yr(u,n)&&(r=m)}if(h=r&&r.match(/\./g),h&&h.length>2)for(var g=document.querySelectorAll(""+e+r),b=function(){var O=g[c];if(n.some(function(E){return O.contains(E)})){var w=O.tagName.toLowerCase();return a=""+e+w+t,u=document.querySelectorAll(a),Yr(u,n)&&(r=w),"break"}},c=0,f=g.length;c<f;c++){var a,u,x=b();if(x==="break")break}}return r}function Yr(e,r){var t=e.length;return t===r.length&&r.every(function(n){for(var i=0;i<t;i++)if(e[i]===n)return!0;return!1})}qb.exports=gi.default});var Lu=o(yi=>{"use strict";Object.defineProperty(yi,"__esModule",{value:!0});yi.getCommonAncestor=b$;yi.getCommonProperties=x$;function b$(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=r.root,n=t===void 0?document:t,i=[];e.forEach(function(p,v){for(var d=[];p!==n;)p=p.parentNode,d.unshift(p);i[v]=d}),i.sort(function(p,v){return p.length-v.length});for(var a=i.shift(),u=null,l=function(){var v=a[s],d=i.some(function(h){return!h.some(function(m){return m===v})});if(d)return"break";u=v},s=0,c=a.length;s<c;s++){var f=l();if(f==="break")break}return u}function x$(e){var r={classes:[],attributes:{},tag:null};return e.forEach(function(t){var n=r.classes,i=r.attributes,a=r.tag;if(n!==void 0){var u=t.getAttribute("class");u?(u=u.trim().split(" "),n.length?(n=n.filter(function(s){return u.some(function(c){return c===s})}),n.length?r.classes=n:delete r.classes):r.classes=u):delete r.classes}if(i!==void 0&&function(){var s=t.attributes,c=Object.keys(s).reduce(function(v,d){var h=s[d],m=h.name;return h&&m!=="class"&&(v[m]=h.value),v},{}),f=Object.keys(c),p=Object.keys(i);f.length?p.length?(i=p.reduce(function(v,d){var h=i[d];return h===c[d]&&(v[d]=h),v},{}),Object.keys(i).length?r.attributes=i:delete r.attributes):r.attributes=c:delete r.attributes}(),a!==void 0){var l=t.tagName.toLowerCase();a?l!==a&&delete r.tag:r.tag=l}}),r}});var Tb=o(Gt=>{"use strict";Object.defineProperty(Gt,"__esModule",{value:!0});var w$=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Gt.getSingleSelector=Fu;Gt.getMultiSelector=Eb;Gt.default=I$;var S$=Mu(),xb=$u(S$),E$=yb(),T$=$u(E$),P$=ju(),wb=$u(P$),bb=di(),Sb=Lu();function $u(e){return e&&e.__esModule?e:{default:e}}function Fu(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(e.nodeType===3&&(e=e.parentNode),e.nodeType!==1)throw new Error('Invalid input - only HTMLElements or representations of them are supported! (not "'+(typeof e>"u"?"undefined":w$(e))+'")');var t=(0,xb.default)(e,r),n=(0,T$.default)(e,r),i=(0,wb.default)(n,e,r);return t&&delete global.document,i}function Eb(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(Array.isArray(e)||(e=(0,bb.convertNodeList)(e)),e.some(function(c){return c.nodeType!==1}))throw new Error("Invalid input - only an Array of HTMLElements or representations of them is supported!");var t=(0,xb.default)(e[0],r),n=(0,Sb.getCommonAncestor)(e,r),i=Fu(n,r),a=O$(e),u=a[0],l=(0,wb.default)(i+" "+u,e,r),s=(0,bb.convertNodeList)(document.querySelectorAll(l));return e.every(function(c){return s.some(function(f){return f===c})})?(t&&delete global.document,l):console.warn(`
      The selected elements can't be efficiently mapped.
      Its probably best to use multiple single selectors instead!
    `,e)}function O$(e){var r=(0,Sb.getCommonProperties)(e),t=r.classes,n=r.attributes,i=r.tag,a=[];if(i&&a.push(i),t){var u=t.map(function(s){return"."+s}).join("");a.push(u)}if(n){var l=Object.keys(n).reduce(function(s,c){return s.push("["+c+'="'+n[c]+'"]'),s},[]).join("");a.push(l)}return a.length,[a.join("")]}function I$(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return e.length&&!e.name?Eb(e,r):Fu(e,r)}});var Ib=o(te=>{"use strict";Object.defineProperty(te,"__esModule",{value:!0});te.default=te.common=te.optimize=te.getMultiSelector=te.getSingleSelector=te.select=void 0;var Du=Tb();Object.defineProperty(te,"getSingleSelector",{enumerable:!0,get:function(){return Du.getSingleSelector}});Object.defineProperty(te,"getMultiSelector",{enumerable:!0,get:function(){return Du.getMultiSelector}});var Pb=Ob(Du),C$=ju(),k$=Ob(C$),R$=Lu(),_$=A$(R$);function A$(e){if(e&&e.__esModule)return e;var r={};if(e!=null)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function Ob(e){return e&&e.__esModule?e:{default:e}}te.select=Pb.default;te.optimize=k$.default;te.common=_$;te.default=Pb.default});var Cb=o(()=>{"use strict";var W$=q(),H$=Te();W$({target:"Array",stat:!0},{isArray:H$})});var Rb=o((jV,kb)=>{"use strict";Cb();var U$=K();kb.exports=U$.Array.isArray});var Ab=o((LV,_b)=>{"use strict";var K$=Rb();_b.exports=K$});var Mb=o(($V,Nb)=>{"use strict";var V$=Ab();Nb.exports=V$});var Lb=o((FV,jb)=>{"use strict";var Y$=Mb();jb.exports=Y$});var Bu=o((DV,$b)=>{"use strict";$b.exports=Lb()});var Bb=o(()=>{"use strict";var z$=q(),Q$=Z(),J$=se(),X$=_r(),Z$=dt(),eF=k(),rF=eF(function(){return[].push.call({length:4294967296},1)!==4294967297}),tF=function(){try{Object.defineProperty([],"length",{writable:!1}).push()}catch(e){return e instanceof TypeError}},nF=rF||!tF();z$({target:"Array",proto:!0,arity:1,forced:nF},{push:function(r){var t=Q$(this),n=J$(t),i=arguments.length;Z$(n+i);for(var a=0;a<i;a++)t[n]=arguments[a],n++;return X$(t,n),n}})});var Wb=o((HV,Gb)=>{"use strict";Bb();var iF=ae();Gb.exports=iF("Array","push")});var Ub=o((UV,Hb)=>{"use strict";var aF=B(),oF=Wb(),Gu=Array.prototype;Hb.exports=function(e){var r=e.push;return e===Gu||aF(Gu,e)&&r===Gu.push?oF:r}});var Vb=o((KV,Kb)=>{"use strict";var uF=Ub();Kb.exports=uF});var zb=o((VV,Yb)=>{"use strict";var sF=Vb();Yb.exports=sF});var Jb=o((YV,Qb)=>{"use strict";var lF=zb();Qb.exports=lF});var Wu=o((zV,Xb)=>{"use strict";Xb.exports=Jb()});var mx=o(()=>{"use strict";var cF=q(),fF=gt().map,vF=ot(),pF=vF("map");cF({target:"Array",proto:!0,forced:!pF},{map:function(r){return fF(this,r,arguments.length>1?arguments[1]:void 0)}})});var yx=o((b9,gx)=>{"use strict";mx();var dF=ae();gx.exports=dF("Array","map")});var bx=o((x9,qx)=>{"use strict";var hF=B(),mF=yx(),Hu=Array.prototype;qx.exports=function(e){var r=e.map;return e===Hu||hF(Hu,e)&&r===Hu.map?mF:r}});var wx=o((w9,xx)=>{"use strict";var gF=bx();xx.exports=gF});var Ex=o((S9,Sx)=>{"use strict";var yF=wx();Sx.exports=yF});var Px=o((E9,Tx)=>{"use strict";var qF=Ex();Tx.exports=qF});var Ix=o((T9,Ox)=>{"use strict";Ox.exports=Px()});var kx=o((P9,Cx)=>{Cx.exports=Ix()});var _x=o((O9,Rx)=>{Rx.exports=Vr()});var Lx=o((I9,jx)=>{"use strict";var bF=F(),xF=Z(),wF=tn(),SF=se(),Ax=TypeError,Nx="Reduce of empty array with no initial value",Mx=function(e){return function(r,t,n,i){var a=xF(r),u=wF(a),l=SF(a);if(bF(t),l===0&&n<2)throw new Ax(Nx);var s=e?l-1:0,c=e?-1:1;if(n<2)for(;;){if(s in u){i=u[s],s+=c;break}if(s+=c,e?s<0:l<=s)throw new Ax(Nx)}for(;e?s>=0:l>s;s+=c)s in u&&(i=t(i,u[s],s,a));return i}};jx.exports={left:Mx(!1),right:Mx(!0)}});var Uu=o((C9,$x)=>{"use strict";var EF=k();$x.exports=function(e,r){var t=[][e];return!!t&&EF(function(){t.call(null,r||function(){return 1},1)})}});var Dx=o(()=>{"use strict";var TF=q(),PF=Lx().left,OF=Uu(),Fx=Tr(),IF=St(),CF=!IF&&Fx>79&&Fx<83,kF=CF||!OF("reduce");TF({target:"Array",proto:!0,forced:kF},{reduce:function(r){var t=arguments.length;return PF(this,r,t,t>1?arguments[1]:void 0)}})});var Gx=o((_9,Bx)=>{"use strict";Dx();var RF=ae();Bx.exports=RF("Array","reduce")});var Hx=o((A9,Wx)=>{"use strict";var _F=B(),AF=Gx(),Ku=Array.prototype;Wx.exports=function(e){var r=e.reduce;return e===Ku||_F(Ku,e)&&r===Ku.reduce?AF:r}});var Kx=o((N9,Ux)=>{"use strict";var NF=Hx();Ux.exports=NF});var Yx=o((M9,Vx)=>{"use strict";var MF=Kx();Vx.exports=MF});var Qx=o((j9,zx)=>{"use strict";var jF=Yx();zx.exports=jF});var Xx=o((L9,Jx)=>{"use strict";Jx.exports=Qx()});var ew=o(($9,Zx)=>{Zx.exports=Xx()});var nw=o((F9,tw)=>{"use strict";var LF=Te(),$F=se(),FF=dt(),DF=V(),BF=Rr(),rw=function(e,r,t,n,i,a,u,l){for(var s=i,c=0,f=u?DF(u,l):!1,p,v;c<n;)c in t&&(p=f?f(t[c],c,r):t[c],a>0&&LF(p)?(v=$F(p),s=rw(e,r,p,v,s,a-1)-1):(FF(s+1),BF(e,s,p)),s++),c++;return s};tw.exports=rw});var iw=o(()=>{"use strict";var GF=q(),WF=nw(),HF=F(),UF=Z(),KF=se(),VF=Tn();GF({target:"Array",proto:!0},{flatMap:function(r){var t=UF(this),n=KF(t),i;return HF(r),i=VF(t,0),WF(i,t,t,n,0,1,r,arguments.length>1?arguments[1]:void 0),i}})});var aw=o(()=>{"use strict";var YF=xo();YF("flatMap")});var uw=o((H9,ow)=>{"use strict";iw();aw();var zF=ae();ow.exports=zF("Array","flatMap")});var lw=o((U9,sw)=>{"use strict";var QF=B(),JF=uw(),Vu=Array.prototype;sw.exports=function(e){var r=e.flatMap;return e===Vu||QF(Vu,e)&&r===Vu.flatMap?JF:r}});var fw=o((K9,cw)=>{"use strict";var XF=lw();cw.exports=XF});var pw=o((V9,vw)=>{"use strict";var ZF=fw();vw.exports=ZF});var hw=o((Y9,dw)=>{"use strict";var eD=pw();dw.exports=eD});var gw=o((z9,mw)=>{"use strict";mw.exports=hw()});var qw=o((Q9,yw)=>{yw.exports=gw()});var xw=o((J9,bw)=>{"use strict";Ua();var rD=ae();bw.exports=rD("Array","concat")});var Sw=o((X9,ww)=>{"use strict";var tD=B(),nD=xw(),Yu=Array.prototype;ww.exports=function(e){var r=e.concat;return e===Yu||tD(Yu,e)&&r===Yu.concat?nD:r}});var Tw=o((Z9,Ew)=>{"use strict";var iD=Sw();Ew.exports=iD});var Ow=o((eY,Pw)=>{"use strict";var aD=Tw();Pw.exports=aD});var Cw=o((rY,Iw)=>{"use strict";var oD=Ow();Iw.exports=oD});var Rw=o((tY,kw)=>{"use strict";kw.exports=Cw()});var zu=o((nY,_w)=>{_w.exports=Rw()});var Mw=o(()=>{});var Lw=o((PY,jw)=>{"use strict";Mw();bo();var hD=Mr();jw.exports=hD.f("toPrimitive")});var Fw=o((OY,$w)=>{"use strict";var mD=Lw();$w.exports=mD});var Bw=o((IY,Dw)=>{"use strict";var gD=Fw();Dw.exports=gD});var Ww=o((CY,Gw)=>{"use strict";var yD=Bw();Gw.exports=yD});var Uw=o((kY,Hw)=>{"use strict";Hw.exports=Ww()});var eS=o((JY,Zw)=>{"use strict";var bD=L(),xD=be(),wD=_(),SD=wD("match");Zw.exports=function(e){var r;return bD(e)&&((r=e[SD])!==void 0?!!r:xD(e)==="RegExp")}});var tS=o((XY,rS)=>{"use strict";var ED=eS(),TD=TypeError;rS.exports=function(e){if(ED(e))throw new TD("The method doesn't accept regular expressions");return e}});var iS=o((ZY,nS)=>{"use strict";var PD=_(),OD=PD("match");nS.exports=function(e){var r=/./;try{"/./"[e](r)}catch{try{return r[OD]=!1,"/./"[e](r)}catch{}}return!1}});var uS=o(()=>{"use strict";var ID=q(),CD=Xr(),kD=et().f,RD=ma(),aS=He(),_D=tS(),AD=tr(),ND=iS(),MD=J(),jD=CD("".slice),LD=Math.min,oS=ND("startsWith"),$D=!MD&&!oS&&!!function(){var e=kD(String.prototype,"startsWith");return e&&!e.writable}();ID({target:"String",proto:!0,forced:!$D&&!oS},{startsWith:function(r){var t=aS(AD(this));_D(r);var n=RD(LD(arguments.length>1?arguments[1]:void 0,t.length)),i=aS(r);return jD(t,n,n+i.length)===i}})});var lS=o((t7,sS)=>{"use strict";uS();var FD=ae();sS.exports=FD("String","startsWith")});var fS=o((n7,cS)=>{"use strict";var DD=B(),BD=lS(),Zu=String.prototype;cS.exports=function(e){var r=e.startsWith;return typeof e=="string"||e===Zu||DD(Zu,e)&&r===Zu.startsWith?BD:r}});var pS=o((i7,vS)=>{"use strict";var GD=fS();vS.exports=GD});var hS=o((a7,dS)=>{"use strict";var WD=pS();dS.exports=WD});var gS=o((o7,mS)=>{"use strict";var HD=hS();mS.exports=HD});var qS=o((u7,yS)=>{"use strict";yS.exports=gS()});var xS=o((s7,bS)=>{bS.exports=qS()});var wS=o(()=>{"use strict";var UD=q(),KD=gt().filter,VD=ot(),YD=VD("filter");UD({target:"Array",proto:!0,forced:!YD},{filter:function(r){return KD(this,r,arguments.length>1?arguments[1]:void 0)}})});var ES=o((f7,SS)=>{"use strict";wS();var zD=ae();SS.exports=zD("Array","filter")});var PS=o((v7,TS)=>{"use strict";var QD=B(),JD=ES(),es=Array.prototype;TS.exports=function(e){var r=e.filter;return e===es||QD(es,e)&&r===es.filter?JD:r}});var IS=o((p7,OS)=>{"use strict";var XD=PS();OS.exports=XD});var kS=o((d7,CS)=>{"use strict";var ZD=IS();CS.exports=ZD});var _S=o((h7,RS)=>{"use strict";var eB=kS();RS.exports=eB});var NS=o((m7,AS)=>{"use strict";AS.exports=_S()});var jS=o((g7,MS)=>{MS.exports=NS()});var tE=o(()=>{"use strict";var nB=q(),iB=W(),os=Sr(),aB=Su(),QS=No(),oB=Q(),JS=L(),uB=Ke(),ZS=k(),us=iB("Reflect","construct"),sB=Object.prototype,lB=[].push,eE=ZS(function(){function e(){}return!(us(function(){},[],e)instanceof e)}),rE=!ZS(function(){us(function(){})}),XS=eE||rE;nB({target:"Reflect",stat:!0,forced:XS,sham:XS},{construct:function(r,t){QS(r),oB(t);var n=arguments.length<3?r:QS(arguments[2]);if(rE&&!eE)return us(r,t,n);if(r===n){switch(t.length){case 0:return new r;case 1:return new r(t[0]);case 2:return new r(t[0],t[1]);case 3:return new r(t[0],t[1],t[2]);case 4:return new r(t[0],t[1],t[2],t[3])}var i=[null];return os(lB,i,t),new(os(aB,r,i))}var a=n.prototype,u=uB(JS(a)?a:sB),l=os(r,u,t);return JS(l)?l:u}})});var iE=o((J7,nE)=>{"use strict";tE();var cB=K();nE.exports=cB.Reflect.construct});var oE=o((X7,aE)=>{"use strict";var fB=iE();aE.exports=fB});var sE=o((Z7,uE)=>{"use strict";var vB=oE();uE.exports=vB});var cE=o((ez,lE)=>{"use strict";var pB=sE();lE.exports=pB});var Pi=o((rz,fE)=>{"use strict";fE.exports=cE()});var pE=o((tz,vE)=>{vE.exports=Pi()});var wE=o((fz,xE)=>{"use strict";var dB=k();xE.exports=dB(function(){if(typeof ArrayBuffer=="function"){var e=new ArrayBuffer(8);Object.isExtensible(e)&&Object.defineProperty(e,"a",{value:8})}})});var TE=o((vz,EE)=>{"use strict";var hB=k(),mB=L(),gB=be(),SE=wE(),Oi=Object.isExtensible,yB=hB(function(){Oi(1)});EE.exports=yB||SE?function(r){return!mB(r)||SE&&gB(r)==="ArrayBuffer"?!1:Oi?Oi(r):!0}:Oi});var OE=o((pz,PE)=>{"use strict";var qB=k();PE.exports=!qB(function(){return Object.isExtensible(Object.preventExtensions({}))})});var ds=o((dz,kE)=>{"use strict";var bB=q(),xB=A(),wB=Nr(),SB=L(),fs=H(),EB=ee().f,IE=mt(),TB=Ka(),vs=TE(),PB=Or(),OB=OE(),CE=!1,$e=PB("meta"),IB=0,ps=function(e){EB(e,$e,{value:{objectID:"O"+IB++,weakData:{}}})},CB=function(e,r){if(!SB(e))return typeof e=="symbol"?e:(typeof e=="string"?"S":"P")+e;if(!fs(e,$e)){if(!vs(e))return"F";if(!r)return"E";ps(e)}return e[$e].objectID},kB=function(e,r){if(!fs(e,$e)){if(!vs(e))return!0;if(!r)return!1;ps(e)}return e[$e].weakData},RB=function(e){return OB&&CE&&vs(e)&&!fs(e,$e)&&ps(e),e},_B=function(){AB.enable=function(){},CE=!0;var e=IE.f,r=xB([].splice),t={};t[$e]=1,e(t).length&&(IE.f=function(n){for(var i=e(n),a=0,u=i.length;a<u;a++)if(i[a]===$e){r(i,a,1);break}return i},bB({target:"Object",stat:!0,forced:!0},{getOwnPropertyNames:TB.f}))},AB=kE.exports={enable:_B,fastKey:CB,getWeakData:kB,onFreeze:RB};wB[$e]=!0});var AE=o((hz,_E)=>{"use strict";var NB=q(),MB=R(),jB=ds(),LB=k(),$B=xe(),FB=ce(),DB=Yn(),BB=N(),GB=L(),WB=rr(),HB=Ie(),UB=ee().f,KB=gt().forEach,VB=G(),RE=Ue(),YB=RE.set,zB=RE.getterFor;_E.exports=function(e,r,t){var n=e.indexOf("Map")!==-1,i=e.indexOf("Weak")!==-1,a=n?"set":"add",u=MB[e],l=u&&u.prototype,s={},c;if(!VB||!BB(u)||!(i||l.forEach&&!LB(function(){new u().entries().next()})))c=t.getConstructor(r,e,n,a),jB.enable();else{c=r(function(v,d){YB(DB(v,f),{type:e,collection:new u}),WB(d)||FB(d,v[a],{that:v,AS_ENTRIES:n})});var f=c.prototype,p=zB(e);KB(["add","clear","delete","forEach","get","has","set","keys","values","entries"],function(v){var d=v==="add"||v==="set";v in l&&!(i&&v==="clear")&&$B(f,v,function(h,m){var g=p(this).collection;if(!d&&i&&!GB(h))return v==="get"?void 0:!1;var b=g[v](h===0?0:h,m);return d?this:b})}),i||UB(f,"size",{configurable:!0,get:function(){return p(this).collection.size}})}return HB(c,e,!1,!0),s[e]=c,NB({global:!0,forced:!0},s),i||t.setStrong(c,e,n),c}});var ME=o((mz,NE)=>{"use strict";var QB=Pe();NE.exports=function(e,r,t){for(var n in r)t&&t.unsafe&&e[n]?e[n]=r[n]:QB(e,n,r[n],t);return e}});var GE=o((gz,BE)=>{"use strict";var jE=Ke(),JB=On(),LE=ME(),XB=V(),ZB=Yn(),e3=rr(),r3=ce(),t3=bn(),Ii=xn(),n3=Ao(),Yt=G(),$E=ds().fastKey,DE=Ue(),FE=DE.set,hs=DE.getterFor;BE.exports={getConstructor:function(e,r,t,n){var i=e(function(c,f){ZB(c,a),FE(c,{type:r,index:jE(null),first:null,last:null,size:0}),Yt||(c.size=0),e3(f)||r3(f,c[n],{that:c,AS_ENTRIES:t})}),a=i.prototype,u=hs(r),l=function(c,f,p){var v=u(c),d=s(c,f),h,m;return d?d.value=p:(v.last=d={index:m=$E(f,!0),key:f,value:p,previous:h=v.last,next:null,removed:!1},v.first||(v.first=d),h&&(h.next=d),Yt?v.size++:c.size++,m!=="F"&&(v.index[m]=d)),c},s=function(c,f){var p=u(c),v=$E(f),d;if(v!=="F")return p.index[v];for(d=p.first;d;d=d.next)if(d.key===f)return d};return LE(a,{clear:function(){for(var f=this,p=u(f),v=p.first;v;)v.removed=!0,v.previous&&(v.previous=v.previous.next=null),v=v.next;p.first=p.last=null,p.index=jE(null),Yt?p.size=0:f.size=0},delete:function(c){var f=this,p=u(f),v=s(f,c);if(v){var d=v.next,h=v.previous;delete p.index[v.index],v.removed=!0,h&&(h.next=d),d&&(d.previous=h),p.first===v&&(p.first=d),p.last===v&&(p.last=h),Yt?p.size--:f.size--}return!!v},forEach:function(f){for(var p=u(this),v=XB(f,arguments.length>1?arguments[1]:void 0),d;d=d?d.next:p.first;)for(v(d.value,d.key,this);d&&d.removed;)d=d.previous},has:function(f){return!!s(this,f)}}),LE(a,t?{get:function(f){var p=s(this,f);return p&&p.value},set:function(f,p){return l(this,f===0?0:f,p)}}:{add:function(f){return l(this,f=f===0?0:f,f)}}),Yt&&JB(a,"size",{configurable:!0,get:function(){return u(this).size}}),i},setStrong:function(e,r,t){var n=r+" Iterator",i=hs(r),a=hs(n);t3(e,r,function(u,l){FE(this,{type:n,target:u,state:i(u),kind:l,last:null})},function(){for(var u=a(this),l=u.kind,s=u.last;s&&s.removed;)s=s.previous;return!u.target||!(u.last=s=s?s.next:u.state.first)?(u.target=null,Ii(void 0,!0)):Ii(l==="keys"?s.key:l==="values"?s.value:[s.key,s.value],!1)},t?"entries":"values",!t,!0),n3(r)}}});var WE=o(()=>{"use strict";var i3=AE(),a3=GE();i3("Map",function(e){return function(){return e(this,arguments.length?arguments[0]:void 0)}},a3)});var HE=o(()=>{"use strict";WE()});var KE=o((wz,UE)=>{"use strict";UE.exports=function(e,r){return r===1?function(t,n){return t[e](n)}:function(t,n,i){return t[e](n,i)}}});var ie=o((Sz,YE)=>{"use strict";var o3=W(),Ci=KE(),VE=o3("Map");YE.exports={Map:VE,set:Ci("set",2),get:Ci("get",1),has:Ci("has",1),remove:Ci("delete",1),proto:VE.prototype}});var ms=o(()=>{"use strict";var u3=q(),s3=A(),l3=F(),c3=tr(),f3=ce(),ki=ie(),zE=J(),v3=k(),QE=ki.Map,p3=ki.has,d3=ki.get,h3=ki.set,m3=s3([].push),g3=zE||v3(function(){return QE.groupBy("ab",function(e){return e}).get("a").length!==1});u3({target:"Map",stat:!0,forced:zE||g3},{groupBy:function(r,t){c3(r),l3(t);var n=new QE,i=0;return f3(r,function(a){var u=t(a,i++);p3(n,u)?m3(d3(n,u),a):h3(n,u,[a])}),n}})});var Y=o((Pz,JE)=>{"use strict";var y3=We(),q3=TypeError;JE.exports=function(e){if(typeof e=="object"&&"size"in e&&"has"in e&&"get"in e&&"set"in e&&"delete"in e&&"entries"in e)return e;throw new q3(y3(e)+" is not a map")}});var ys=o(()=>{"use strict";var b3=q(),x3=Y(),gs=ie(),w3=J(),S3=gs.get,E3=gs.has,T3=gs.set;b3({target:"Map",proto:!0,real:!0,forced:w3},{getOrInsert:function(r,t){return E3(x3(this),r)?S3(this,r):(T3(this,r,t),t)}})});var bs=o(()=>{"use strict";var P3=q(),O3=F(),I3=Y(),qs=ie(),C3=J(),k3=qs.get,R3=qs.has,_3=qs.set;P3({target:"Map",proto:!0,real:!0,forced:C3},{getOrInsertComputed:function(r,t){if(I3(this),O3(t),R3(this,r))return k3(this,r);r===0&&1/r===-1/0&&(r=0);var n=t(r);return _3(this,r,n),n}})});var ZE=o((Rz,XE)=>{"use strict";vr();HE();ms();ys();bs();ht();sr();var A3=K();XE.exports=A3.Map});var rT=o((_z,eT)=>{"use strict";var N3=ZE();pr();eT.exports=N3});var xs=o(()=>{"use strict";ys()});var ws=o(()=>{"use strict";bs()});var tT=o(()=>{"use strict";ms()});var iT=o((Fz,nT)=>{"use strict";var M3=rT();xs();ws();tT();nT.exports=M3});var oT=o((Dz,aT)=>{"use strict";var j3=V(),L3=Q(),$3=Z(),F3=ce();aT.exports=function(e,r,t){return function(i){var a=$3(i),u=arguments.length,l=u>1?arguments[1]:void 0,s=l!==void 0,c=s?j3(l,u>2?arguments[2]:void 0):void 0,f=new e,p=0;return F3(a,function(v){var d=s?c(v,p++):v;t?r(f,L3(d)[0],d[1]):r(f,d)}),f}}});var sT=o(()=>{"use strict";var D3=q(),uT=ie(),B3=oT();D3({target:"Map",stat:!0,forced:!0},{from:B3(uT.Map,uT.set,!0)})});var cT=o((Wz,lT)=>{"use strict";var G3=Q();lT.exports=function(e,r,t){return function(){for(var i=new e,a=arguments.length,u=0;u<a;u++){var l=arguments[u];t?r(i,G3(l)[0],l[1]):r(i,l)}return i}}});var vT=o(()=>{"use strict";var W3=q(),fT=ie(),H3=cT();W3({target:"Map",stat:!0,forced:!0},{of:H3(fT.Map,fT.set,!0)})});var dT=o(()=>{"use strict";var U3=q(),K3=D(),V3=ce(),Y3=N(),pT=F(),z3=ie().Map;U3({target:"Map",stat:!0,forced:!0},{keyBy:function(r,t){var n=Y3(this)?this:z3,i=new n;pT(t);var a=pT(i.set);return V3(r,function(u){K3(a,i,t(u),u)}),i}})});var hT=o(()=>{"use strict";var Q3=q(),J3=Y(),X3=ie().remove;Q3({target:"Map",proto:!0,real:!0,forced:!0},{deleteAll:function(){for(var r=J3(this),t=!0,n,i=0,a=arguments.length;i<a;i++)n=X3(r,arguments[i]),t=t&&n;return!!t}})});var gT=o(()=>{"use strict";var Z3=q(),e4=Y(),Ss=ie(),r4=Ss.get,t4=Ss.has,mT=Ss.set;Z3({target:"Map",proto:!0,real:!0,forced:!0},{emplace:function(r,t){var n=e4(this),i,a;return t4(n,r)?(i=r4(n,r),"update"in t&&(i=t.update(i,r,n),mT(n,r,i)),i):(a=t.insert(r,n),mT(n,r,a),a)}})});var qT=o((Xz,yT)=>{"use strict";var n4=D();yT.exports=function(e,r,t){for(var n=t?e:e.iterator,i=e.next,a,u;!(a=n4(i,n)).done;)if(u=r(a.value),u!==void 0)return u}});var ge=o((Zz,bT)=>{"use strict";var i4=qT();bT.exports=function(e,r,t){return t?i4(e.entries(),function(n){return r(n[1],n[0])},!0):e.forEach(r)}});var xT=o(()=>{"use strict";var a4=q(),o4=V(),u4=Y(),s4=ge();a4({target:"Map",proto:!0,real:!0,forced:!0},{every:function(r){var t=u4(this),n=o4(r,arguments.length>1?arguments[1]:void 0);return s4(t,function(i,a){if(!n(i,a,t))return!1},!0)!==!1}})});var ST=o(()=>{"use strict";var l4=q(),c4=V(),f4=Y(),wT=ie(),v4=ge(),p4=wT.Map,d4=wT.set;l4({target:"Map",proto:!0,real:!0,forced:!0},{filter:function(r){var t=f4(this),n=c4(r,arguments.length>1?arguments[1]:void 0),i=new p4;return v4(t,function(a,u){n(a,u,t)&&d4(i,u,a)}),i}})});var ET=o(()=>{"use strict";var h4=q(),m4=V(),g4=Y(),y4=ge();h4({target:"Map",proto:!0,real:!0,forced:!0},{find:function(r){var t=g4(this),n=m4(r,arguments.length>1?arguments[1]:void 0),i=y4(t,function(a,u){if(n(a,u,t))return{value:a}},!0);return i&&i.value}})});var TT=o(()=>{"use strict";var q4=q(),b4=V(),x4=Y(),w4=ge();q4({target:"Map",proto:!0,real:!0,forced:!0},{findKey:function(r){var t=x4(this),n=b4(r,arguments.length>1?arguments[1]:void 0),i=w4(t,function(a,u){if(n(a,u,t))return{key:u}},!0);return i&&i.key}})});var OT=o((sQ,PT)=>{"use strict";PT.exports=function(e,r){return e===r||e!==e&&r!==r}});var IT=o(()=>{"use strict";var S4=q(),E4=OT(),T4=Y(),P4=ge();S4({target:"Map",proto:!0,real:!0,forced:!0},{includes:function(r){return P4(T4(this),function(t){if(E4(t,r))return!0},!0)===!0}})});var CT=o(()=>{"use strict";var O4=q(),I4=Y(),C4=ge();O4({target:"Map",proto:!0,real:!0,forced:!0},{keyOf:function(r){var t=C4(I4(this),function(n,i){if(n===r)return{key:i}},!0);return t&&t.key}})});var RT=o(()=>{"use strict";var k4=q(),R4=V(),_4=Y(),kT=ie(),A4=ge(),N4=kT.Map,M4=kT.set;k4({target:"Map",proto:!0,real:!0,forced:!0},{mapKeys:function(r){var t=_4(this),n=R4(r,arguments.length>1?arguments[1]:void 0),i=new N4;return A4(t,function(a,u){M4(i,n(a,u,t),a)}),i}})});var AT=o(()=>{"use strict";var j4=q(),L4=V(),$4=Y(),_T=ie(),F4=ge(),D4=_T.Map,B4=_T.set;j4({target:"Map",proto:!0,real:!0,forced:!0},{mapValues:function(r){var t=$4(this),n=L4(r,arguments.length>1?arguments[1]:void 0),i=new D4;return F4(t,function(a,u){B4(i,u,n(a,u,t))}),i}})});var NT=o(()=>{"use strict";var G4=q(),W4=Y(),H4=ce(),U4=ie().set;G4({target:"Map",proto:!0,real:!0,arity:1,forced:!0},{merge:function(r){for(var t=W4(this),n=arguments.length,i=0;i<n;)H4(arguments[i++],function(a,u){U4(t,a,u)},{AS_ENTRIES:!0});return t}})});var MT=o(()=>{"use strict";var K4=q(),V4=F(),Y4=Y(),z4=ge(),Q4=TypeError;K4({target:"Map",proto:!0,real:!0,forced:!0},{reduce:function(r){var t=Y4(this),n=arguments.length<2,i=n?void 0:arguments[1];if(V4(r),z4(t,function(a,u){n?(n=!1,i=a):i=r(i,a,u,t)}),n)throw new Q4("Reduce of empty map with no initial value");return i}})});var jT=o(()=>{"use strict";var J4=q(),X4=V(),Z4=Y(),eG=ge();J4({target:"Map",proto:!0,real:!0,forced:!0},{some:function(r){var t=Z4(this),n=X4(r,arguments.length>1?arguments[1]:void 0);return eG(t,function(i,a){if(n(i,a,t))return!0},!0)===!0}})});var $T=o(()=>{"use strict";var rG=q(),LT=F(),tG=Y(),Es=ie(),nG=TypeError,iG=Es.get,aG=Es.has,oG=Es.set;rG({target:"Map",proto:!0,real:!0,forced:!0},{update:function(r,t){var n=tG(this),i=arguments.length;LT(t);var a=aG(n,r);if(!a&&i<3)throw new nG("Updating absent value");var u=a?iG(n,r):LT(i>2?arguments[2]:void 0)(r,n);return oG(n,r,t(u,r,n)),n}})});var Ps=o((TQ,FT)=>{"use strict";var Ri=D(),Ts=F(),_i=N(),uG=Q(),sG=TypeError;FT.exports=function(r,t){var n=uG(this),i=Ts(n.get),a=Ts(n.has),u=Ts(n.set),l=arguments.length>2?arguments[2]:void 0,s;if(!_i(t)&&!_i(l))throw new sG("At least one callback required");return Ri(a,n,r)?(s=Ri(i,n,r),_i(t)&&(s=t(s),Ri(u,n,r,s))):_i(l)&&(s=l(),Ri(u,n,r,s)),s}});var DT=o(()=>{"use strict";var lG=q(),cG=Ps();lG({target:"Map",proto:!0,real:!0,forced:!0},{upsert:cG})});var BT=o(()=>{"use strict";var fG=q(),vG=Ps();fG({target:"Map",proto:!0,real:!0,name:"upsert",forced:!0},{updateOrInsert:vG})});var WT=o((kQ,GT)=>{"use strict";var pG=iT();sT();vT();dT();hT();gT();xT();ST();ET();TT();IT();xs();ws();CT();RT();AT();NT();MT();jT();$T();DT();BT();GT.exports=pG});var UT=o((RQ,HT)=>{"use strict";HT.exports=WT()});var VT=o(()=>{"use strict";var dG=q(),hG=Xr(),mG=Pa().indexOf,gG=Uu(),Os=hG([].indexOf),KT=!!Os&&1/Os([1],1,-0)<0,yG=KT||!gG("indexOf");dG({target:"Array",proto:!0,forced:yG},{indexOf:function(r){var t=arguments.length>1?arguments[1]:void 0;return KT?Os(this,r,t)||0:mG(this,r,t)}})});var zT=o((NQ,YT)=>{"use strict";VT();var qG=ae();YT.exports=qG("Array","indexOf")});var JT=o((MQ,QT)=>{"use strict";var bG=B(),xG=zT(),Is=Array.prototype;QT.exports=function(e){var r=e.indexOf;return e===Is||bG(Is,e)&&r===Is.indexOf?xG:r}});var ZT=o((jQ,XT)=>{"use strict";var wG=JT();XT.exports=wG});var rP=o((LQ,eP)=>{"use strict";var SG=ZT();eP.exports=SG});var nP=o(($Q,tP)=>{"use strict";var EG=rP();tP.exports=EG});var aP=o((FQ,iP)=>{"use strict";iP.exports=nP()});var SP=o(()=>{"use strict";var IG=q(),CG=Z(),wP=hn(),kG=k(),RG=kG(function(){wP(1)});IG({target:"Object",stat:!0,forced:RG},{keys:function(r){return wP(CG(r))}})});var TP=o((GJ,EP)=>{"use strict";SP();var _G=K();EP.exports=_G.Object.keys});var OP=o((WJ,PP)=>{"use strict";var AG=TP();PP.exports=AG});var CP=o((HJ,IP)=>{"use strict";var NG=OP();IP.exports=NG});var RP=o((UJ,kP)=>{"use strict";var MG=CP();kP.exports=MG});var AP=o((KJ,_P)=>{"use strict";_P.exports=RP()});var MP=o((VJ,NP)=>{NP.exports=AP()});var Vs=`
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
`;function Li(){return`pin_${Date.now()}_${Math.random().toString(36).substr(2,9)}`}function Qr(e=window.location.href){let r=new URL(e);return r.hash="",r.href}function Jt(e){let t=window.getComputedStyle(e).overflowY;return t!=="auto"&&t!=="scroll"&&t!=="overlay"?!1:e.scrollHeight>e.clientHeight+10}function Ys(e){let r=e;for(;r&&r!==document.body;){if(Jt(r))return r;r=r.parentElement}return document.body&&Jt(document.body)?document.body:null}function $i(){if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let e=["[data-scroll-container]",".scroll-container",".main-content","main",'[role="main"]',".content-wrapper"];for(let i of e){let a=document.querySelector(i);if(a&&Jt(a))return a}let r=null,t=0,n=i=>{if(Jt(i)){let a=i.scrollHeight-i.clientHeight;a>50&&a>t&&(t=a,r=i)}};if(document.body){let i=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT),a=i.currentNode;for(;a;)n(a),a=i.nextNode()}return r&&t>100?r:window}function ji(){if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let e=Math.floor(window.innerWidth/2),r=Math.floor(window.innerHeight/2),t=document.elementFromPoint(e,r),n=t instanceof Element?t:t?.parentElement||null,i=Ys(n);return i||$i()}function zs(e){let r=Ys(e);return r||$i()}function eO(e){if(e.id)return`#${e.id}`;let r=e.tagName.toLowerCase(),t=Array.from(e.classList).slice(0,2).join(".");if(t){let a=`${r}.${t}`;if(document.querySelectorAll(a).length===1)return a}let n=[],i=e;for(;i&&i!==document.body&&i!==document.documentElement;){let a=i.tagName.toLowerCase();if(i.id){a=`#${i.id}`,n.unshift(a);break}else{let u=i.parentElement;if(u){let l=Array.from(u.children).filter(s=>s.tagName.toLowerCase()===i.tagName.toLowerCase());if(l.length>1){let s=l.indexOf(i)+1;a+=`:nth-of-type(${s})`}}n.unshift(a),i=i.parentElement}}return n.join(" > ")}function Xt(e){if(e===window)return{scrollY:window.scrollY,scrollHeight:document.documentElement.scrollHeight,clientHeight:window.innerHeight};{let r=e;return{scrollY:r.scrollTop,scrollHeight:r.scrollHeight,clientHeight:r.clientHeight}}}function Fi(e,r){e===window?window.scrollTo({top:r,behavior:"smooth"}):e.scrollTo({top:r,behavior:"smooth"})}function Di(e){return e&&document.querySelector(e)||ji()}function Bi(e){let r=e||$i(),{scrollY:t,scrollHeight:n,clientHeight:i}=Xt(r),a=n-i;return a<=10?0:Math.round(t/a*100)}function Qs(){let e=ji(),{scrollY:r}=Xt(e),t=Bi(e),n=`Page ${t}%`,i=null;return e!==window&&e instanceof Element&&(i=eO(e)),{id:Li(),label:n,defaultLabel:n,type:"page",anchor:null,scrollY:r,percent:t,createdAt:Date.now(),isInvalid:!1,containerSelector:i}}var Wi="page_pins_data";async function Zt(){let r=(await chrome.storage.local.get(Wi))[Wi];return r?r.version<1?{...r,version:1}:r:{version:1,pins:{}}}async function Hi(e){await chrome.storage.local.set({[Wi]:e})}async function Js(){let e=Qr();return(await Zt()).pins[e]||[]}async function en(e){let r=Qr(),t=await Zt();t.pins[r]||(t.pins[r]=[]),t.pins[r].push(e),await Hi(t),console.log(`[Page Pins] Pin added: ${e.label} (${e.id})`)}async function Be(e,r){let t=Qr(),n=await Zt(),i=n.pins[t];if(!i)return;let a=i.findIndex(u=>u.id===e);a!==-1&&(n.pins[t][a]={...i[a],...r},await Hi(n),console.log(`[Page Pins] Pin updated: ${e}`))}async function Xs(e){let r=Qr(),t=await Zt(),n=t.pins[r];n&&(t.pins[r]=n.filter(i=>i.id!==e),t.pins[r].length===0&&delete t.pins[r],await Hi(t),console.log(`[Page Pins] Pin deleted: ${e}`))}var j$=y(Ar(),1),L$=y(En(),1),$$=y(Dn(),1),F$=y(Gn(),1),D$=y(Wn(),1);var yu=y(Vr(),1);function Vg(e,r,t,n,i,a,u){try{var l=e[a](u),s=l.value}catch(c){return void t(c)}l.done?r(s):yu.default.resolve(s).then(n,i)}function ke(e){return function(){var r=this,t=arguments;return new yu.default(function(n,i){var a=e.apply(r,t);function u(s){Vg(a,n,i,u,l,"next",s)}function l(s){Vg(a,n,i,u,l,"throw",s)}u(void 0)})}}function kt(e,r){this.v=e,this.k=r}function me(e){return new kt(e,0)}var qu=y(Vr(),1),ny=y(he(),1),iy=y(ii(),1);function fe(e){return function(){return new Rt(e.apply(this,arguments))}}function Rt(e){var r,t;function n(a,u){try{var l=e[a](u),s=l.value,c=s instanceof kt;qu.default.resolve(c?s.v:s).then(function(f){if(c){var p=a==="return"?"return":"next";if(!s.k||f.done)return n(p,f);f=e[p](f).value}i(l.done?"return":"normal",f)},function(f){n("throw",f)})}catch(f){i("throw",f)}}function i(a,u){switch(a){case"return":r.resolve({value:u,done:!0});break;case"throw":r.reject(u);break;default:r.resolve({value:u,done:!1})}(r=r.next)?n(r.key,r.arg):t=null}this._invoke=function(a,u){return new qu.default(function(l,s){var c={key:a,arg:u,resolve:l,reject:s,next:null};t?t=t.next=c:(r=t=c,n(a,u))})},typeof e.return!="function"&&(this.return=void 0)}Rt.prototype[typeof ny.default=="function"&&iy.default||"@@asyncIterator"]=function(){return this},Rt.prototype.next=function(e){return this._invoke("next",e)},Rt.prototype.throw=function(e){return this._invoke("throw",e)},Rt.prototype.return=function(e){return this._invoke("return",e)};var B$=y(ue(),1),G$=y(Ib(),1);function ne(e){var r,t=N$(e)?e.startContainer:e;return(r=t.ownerDocument)!==null&&r!==void 0?r:t}function N$(e){return"startContainer"in e}function Me(e){if(M$(e))return e;var r=e,t=ne(r).createRange();return t.selectNodeContents(r),t}function M$(e){return"startContainer"in e}var Fb=y(Bu(),1);function Db(e){if((0,Fb.default)(e))return e}var Zb=y(he(),1),ex=y(Bn(),1),rx=y(Wu(),1);function tx(e,r){var t=e==null?null:typeof Zb.default<"u"&&(0,ex.default)(e)||e["@@iterator"];if(t!=null){var n,i,a,u,l=[],s=!0,c=!1;try{if(a=(t=t.call(e)).next,r===0){if(Object(t)!==t)return;s=!1}else for(;!(s=(n=a.call(t)).done)&&((0,rx.default)(l).call(l,n.value),l.length!==r);s=!0);}catch(f){c=!0,i=f}finally{try{if(!s&&t.return!=null&&(u=t.return(),Object(u)!==u))return}finally{if(c)throw i}}return l}}var nx=y(qa(),1),ix=y(Sn(),1);function Wt(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=Array(r);t<r;t++)n[t]=e[t];return n}function qi(e,r){if(e){var t;if(typeof e=="string")return Wt(e,r);var n=(0,nx.default)(t={}.toString.call(e)).call(t,8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?(0,ix.default)(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Wt(e,r):void 0}}function ax(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function je(e,r){return Db(e)||tx(e,r)||qi(e,r)||ax()}var ox=y(he(),1),ux=y(ii(),1),sx=y(Ft(),1),Ht=y(Vr(),1);function yr(e){var r,t,n,i=2;for(typeof ox.default<"u"&&(t=ux.default,n=sx.default);i--;){if(t&&(r=e[t])!=null)return r.call(e);if(n&&(r=e[n])!=null)return new bi(r.call(e));t="@@asyncIterator",n="@@iterator"}throw new TypeError("Object is not async iterable")}function bi(e){function r(t){if(Object(t)!==t)return Ht.default.reject(new TypeError(t+" is not an object."));var n=t.done;return Ht.default.resolve(t.value).then(function(i){return{value:i,done:n}})}return bi=function(n){this.s=n,this.n=n.next},bi.prototype={s:null,n:null,next:function(){return r(this.n.apply(this.s,arguments))},return:function(n){var i=this.s.return;return i===void 0?Ht.default.resolve({value:n,done:!0}):r(i.apply(this.s,arguments))},throw:function(n){var i=this.s.return;return i===void 0?Ht.default.reject(n):r(i.apply(this.s,arguments))}},new bi(e)}var dD=y(ue(),1);var lx=y(Bu(),1);function cx(e){if((0,lx.default)(e))return Wt(e)}var fx=y(he(),1),vx=y(Bn(),1),px=y(Sn(),1);function dx(e){if(typeof fx.default<"u"&&(0,vx.default)(e)!=null||e["@@iterator"]!=null)return(0,px.default)(e)}function hx(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ut(e){return cx(e)||dx(e)||qi(e)||hx()}var sD=y(ue(),1),lD=y(kx(),1),cD=y(_x(),1),fD=y(ew(),1),vD=y(qw(),1),pD=y(zu(),1);var Rs=y(ue(),1);var tB=y(ue(),1);var Ju=y(ue(),1);function Kt(e,r){return e.equals?e.equals(r):r.equals?r.equals(e):e===r}function Aw(e,r){return Kt(e.startChunk,r.startChunk)&&Kt(e.endChunk,r.endChunk)&&e.startIndex===r.startIndex&&e.endIndex===r.endIndex}function Je(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}var Qu=y(Nt(),1);var Vt=y(he(),1),Nw=y(Ft(),1);function Le(e){"@babel/helpers - typeof";return Le=typeof Vt.default=="function"&&typeof Nw.default=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Vt.default=="function"&&r.constructor===Vt.default&&r!==Vt.default.prototype?"symbol":typeof r},Le(e)}var Kw=y(Uw(),1);function Vw(e,r){if(Le(e)!="object"||!e)return e;var t=e[Kw.default];if(t!==void 0){var n=t.call(e,r||"default");if(Le(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(r==="string"?String:Number)(e)}function xi(e){var r=Vw(e,"string");return Le(r)=="symbol"?r:r+""}function Yw(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),(0,Qu.default)(e,xi(n.key),n)}}function zr(e,r,t){return r&&Yw(e.prototype,r),t&&Yw(e,t),(0,Qu.default)(e,"prototype",{writable:!1}),e}var zw=y(Nt(),1);function Xe(e,r,t){return(r=xi(r))in e?(0,zw.default)(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var Qw=y(Ar(),1);var wi="Iterator exhausted before seek ended.",qr=function(){function e(r){Je(this,e),this.chunker=r,Xe(this,"currentChunkPosition",0),Xe(this,"offsetInChunk",0),this.seekTo(0)}return zr(e,[{key:"currentChunk",get:function(){return this.chunker.currentChunk}},{key:"position",get:function(){return this.currentChunkPosition+this.offsetInChunk}},{key:"read",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;return this._readOrSeekTo(!0,this.position+t,n,i)}},{key:"readTo",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;return this._readOrSeekTo(!0,t,n)}},{key:"seekBy",value:function(t){this.seekTo(this.position+t)}},{key:"seekTo",value:function(t){this._readOrSeekTo(!1,t)}},{key:"seekToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._readOrSeekToChunk(!1,t,n)}},{key:"readToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._readOrSeekToChunk(!0,t,n)}},{key:"_readOrSeekToChunk",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,a=this.position,u="";if(this.chunker.precedesCurrentChunk(n))for(;!Kt(this.currentChunk,n);){var p=this._readToPreviousChunk(),v=je(p,2),d=v[0],h=v[1];if(t&&(u=d+u),h===null)throw new RangeError(wi)}else for(;!Kt(this.currentChunk,n);){var l=this._readToNextChunk(),s=je(l,2),c=s[0],f=s[1];if(t&&(u+=c),f===null)throw new RangeError(wi)}var m=this.currentChunkPosition+i;if(!t)this.seekTo(m);else return m>=this.position?u+=this.readTo(m):m>=a?(this.seekTo(m),u=(0,Qw.default)(u).call(u,0,m-a)):(this.seekTo(a),u=this.readTo(m)),u}},{key:"_readOrSeekTo",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1,u="";if(this.position<=n)for(;;){var l=this.currentChunkPosition+this.currentChunk.data.length;if(l<=n){var s=this._readToNextChunk(),c=je(s,2),f=c[0],p=c[1];if(t&&(u+=f),p===null){if(this.position===n||a)break;throw new RangeError(wi)}}else{var v=i?this.currentChunk.data.length:n-this.currentChunkPosition;t&&(u+=this.currentChunk.data.substring(this.offsetInChunk,v)),this.offsetInChunk=v,i&&this.seekBy(0);break}}else for(;this.position>n;)if(this.currentChunkPosition<=n){var d=i?0:n-this.currentChunkPosition;t&&(u=this.currentChunk.data.substring(d,this.offsetInChunk)+u),this.offsetInChunk=d;break}else{var h=this._readToPreviousChunk(),m=je(h,2),g=m[0],b=m[1];if(t&&(u=g+u),b===null){if(a)break;throw new RangeError(wi)}}if(t)return u}},{key:"_readToNextChunk",value:function(){var t=this.currentChunk.data.substring(this.offsetInChunk),n=this.currentChunk.data.length,i=this.chunker.nextChunk();return i!==null?(this.currentChunkPosition+=n,this.offsetInChunk=0):this.offsetInChunk=n,[t,i]}},{key:"_readToPreviousChunk",value:function(){var t=this.currentChunk.data.substring(0,this.offsetInChunk),n=this.chunker.previousChunk();return n!==null?(this.currentChunkPosition-=this.currentChunk.data.length,this.offsetInChunk=this.currentChunk.data.length):this.offsetInChunk=0,[t,n]}}]),e}();function Xw(e,r){return Xu.apply(this,arguments)}function Xu(){return Xu=ke(Ju.default.mark(function e(r,t){var n,i,a,u,l,s,c,f,p,v,d,h,m,g,b,x,I,O,w,E,S,P,j=arguments;return Ju.default.wrap(function(C){for(;;)switch(C.prev=C.next){case 0:n=j.length>2&&j[2]!==void 0?j[2]:{},i=n.minimalContext,a=i===void 0?!1:i,u=n.minimumQuoteLength,l=u===void 0?0:u,s=n.maxWordLength,c=s===void 0?50:s,f=new qr(t()),p=new qr(t()),f.seekToChunk(r.startChunk,r.startIndex),v=f.readToChunk(r.endChunk,r.endIndex),d="",h="",m=function(){return d.length+v.length+h.length},m()<l&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),g=Math.floor((l-m())/2),d=f.read(-g,!1,!0)+d,m()<l&&(f.seekToChunk(r.endChunk,r.endIndex+h.length),b=l-m(),h=h+f.read(b,!1,!0),m()<l&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),x=l-m(),d=f.read(-x,!1,!0)+d))),a||(f.seekToChunk(r.startChunk,r.startIndex-d.length),d=Si(f,c,!0)+d,f.seekToChunk(r.endChunk,r.endIndex+h.length),h=h+Si(f,c,!1));case 11:return I={type:"TextQuoteSelector",exact:v,prefix:d,suffix:h},O=Ei(I)(t()),C.next=16,O.next();case 16:if(w=C.sent,!(!w.done&&Aw(w.value,r))){C.next=21;break}return C.next=20,O.next();case 20:w=C.sent;case 21:if(!w.done){C.next=23;break}return C.abrupt("return",I);case 23:if(E=w.value,f.seekToChunk(r.startChunk,r.startIndex-d.length),p.seekToChunk(E.startChunk,E.startIndex-d.length),S=Jw(f,p,!0),S!==void 0&&!a&&(S=Si(f,c,!0)+S),f.seekToChunk(r.endChunk,r.endIndex+h.length),p.seekToChunk(E.endChunk,E.endIndex+h.length),P=Jw(f,p,!1),P!==void 0&&!a&&(P=P+Si(f,c,!1)),!a){C.next=44;break}if(!(S!==void 0&&(P===void 0||S.length<=P.length))){C.next=37;break}d=S+d,C.next=42;break;case 37:if(P===void 0){C.next=41;break}h=h+P,C.next=42;break;case 41:throw new Error("Target cannot be disambiguated; how could that have happened\u203D");case 42:C.next=46;break;case 44:S!==void 0&&(d=S+d),P!==void 0&&(h=h+P);case 46:C.next=11;break;case 48:case"end":return C.stop()}},e)})),Xu.apply(this,arguments)}function Jw(e,r,t){for(var n="";;){var i=void 0;try{i=e.read(t?-1:1)}catch{return}n=t?i+n:n+i;var a=void 0;try{a=r.read(t?-1:1)}catch(u){if(!(u instanceof RangeError))throw u}if(i!==a)return n}}function Si(e){for(var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1/0,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,n="";n.length<r;){var i=void 0;try{i=e.read(t?-1:1)}catch(a){if(!(a instanceof RangeError))throw a;break}if(qD(i)){e.seekBy(t?1:-1);break}n=t?i+n:n+i}return n}function qD(e){return/^\s+$/.test(e)}var FS=y(Ar(),1),DS=y(En(),1),BS=y(Dn(),1),GS=y(Gn(),1),WS=y(Wn(),1);var rs=y(ue(),1),HS=y(xS(),1),US=y(jS(),1);function LS(e,r){var t;if(typeof BS.default>"u"||(0,GS.default)(e)==null){if(Array.isArray(e)||(t=rB(e))||r&&e&&typeof e.length=="number"){t&&(e=t);var n=0,i=function(){};return{s:i,n:function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}},e:function(c){throw c},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var a=!0,u=!1,l;return{s:function(){t=(0,WS.default)(e)},n:function(){var c=t.next();return a=c.done,c},e:function(c){u=!0,l=c},f:function(){try{!a&&t.return!=null&&t.return()}finally{if(u)throw l}}}}function rB(e,r){var t;if(e){if(typeof e=="string")return $S(e,r);var n=(0,FS.default)(t=Object.prototype.toString.call(e)).call(t,8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return(0,DS.default)(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return $S(e,r)}}function $S(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=new Array(r);t<r;t++)n[t]=e[t];return n}function Ei(e){return function(){var r=fe(rs.default.mark(function n(i){var a,u,l,s,c,f,p,v,d,h,m,g,b,x,I,O,w,E,S,P,j,ye,C,X,qe,z,$;return rs.default.wrap(function(T){for(;;)switch(T.prev=T.next){case 0:a=e.exact,u=e.prefix||"",l=e.suffix||"",s=u+a+l,c=[],f=!0;case 6:p=i.currentChunk,v=p.data,d=[],h=LS(c),T.prev=10,h.s();case 12:if((m=h.n()).done){T.next=27;break}if(g=m.value,b=g.charactersMatched,g.endChunk===void 0&&(x=u.length+a.length-b,x<=v.length&&(g.endChunk=p,g.endIndex=x)),g.startChunk===void 0&&(I=u.length-b,(I<v.length||g.endChunk!==void 0)&&(g.startChunk=p,g.startIndex=I)),O=s.length-b,!(O<=v.length)){T.next=24;break}if(!(0,HS.default)(v).call(v,s.substring(b))){T.next=22;break}return T.next=22,g;case 22:T.next=25;break;case 24:v===s.substring(b,b+v.length)&&(g.charactersMatched+=v.length,d.push(g));case 25:T.next=12;break;case 27:T.next=32;break;case 29:T.prev=29,T.t0=T.catch(10),h.e(T.t0);case 32:return T.prev=32,h.f(),T.finish(32);case 35:if(c=d,!(s.length<=v.length)){T.next=49;break}w=0;case 38:if(!(w<=v.length)){T.next=49;break}if(E=v.indexOf(s,w),E!==-1){T.next=42;break}return T.abrupt("break",49);case 42:if(w=E+1,!(E===0&&s.length===0&&!f)){T.next=45;break}return T.abrupt("continue",38);case 45:return T.next=47,{startChunk:p,startIndex:E+u.length,endChunk:p,endIndex:E+u.length+a.length};case 47:T.next=38;break;case 49:for(S=[],P=Math.max(v.length-s.length+1,0),j=function(De){var Us=v[De];S=(0,US.default)(S).call(S,function(VP){return Us===s[De-VP]}),Us===s[0]&&S.push(De)},ye=P;ye<v.length;ye++)j(ye);C=LS(S);try{for(C.s();!(X=C.n()).done;)qe=X.value,z=v.length-qe,$={charactersMatched:z},z>=u.length+a.length&&($.endChunk=p,$.endIndex=qe+u.length+a.length),(z>u.length||$.endChunk!==void 0)&&($.startChunk=p,$.startIndex=qe+u.length),c.push($)}catch(xr){C.e(xr)}finally{C.f()}f=!1;case 56:if(i.nextChunk()!==null){T.next=6;break}case 57:case"end":return T.stop()}},n,null,[[10,29,32,35]])}));function t(n){return r.apply(this,arguments)}return t}()}var ns=y(ue(),1);var Ze=y(Ar(),1),ts=y(zu(),1);var Ti=function(){function e(r){Je(this,e),this.raw=r,Xe(this,"position",0)}return zr(e,[{key:"seekBy",value:function(t){this.seekTo(this.position+t)}},{key:"seekTo",value:function(t){this._readOrSeekTo(!1,t)}},{key:"read",value:function(t,n){return this.readTo(this.position+t,n)}},{key:"readTo",value:function(t,n){return this._readOrSeekTo(!0,t,n)}},{key:"currentChunk",get:function(){return this.raw.currentChunk}},{key:"offsetInChunk",get:function(){return this.raw.offsetInChunk}},{key:"seekToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._readOrSeekToChunk(!1,t,n)}},{key:"readToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._readOrSeekToChunk(!0,t,n)}},{key:"_readOrSeekToChunk",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,a=this.raw.position,u=this.raw.readToChunk(n,i),l=this.raw.position>=a;l&&KS(u)?(this.raw.seekBy(-1),u=(0,Ze.default)(u).call(u,0,-1)):!l&&VS(u)&&(this.raw.seekBy(1),u=(0,Ze.default)(u).call(u,1));var s=Ut(u);if(this.position=l?this.position+s.length:this.position-s.length,t)return s}},{key:"_readOrSeekTo",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,a=[];if(this.position<n){for(var u="",l=[];this.position<n;){var s=u+this.raw.read(1,!0);KS(s)?(u=(0,Ze.default)(s).call(s,-1),s=(0,Ze.default)(s).call(s,0,-1)):u="",l=Ut(s),this.position+=l.length,t&&(a=(0,ts.default)(a).call(a,l))}if(u&&this.raw.seekBy(-1),!i&&this.position>n){var c=this.position-n,f=(0,Ze.default)(l).call(l,-c).join("").length;this.position-=c,this.raw.seekBy(-f)}}else{for(var p="",v=[];this.position>n;){var d=this.raw.read(-1,!0)+p;VS(d)?(p=d[0],d=(0,Ze.default)(d).call(d,1)):p="",v=Ut(d),this.position-=v.length,t&&(a=(0,ts.default)(v).call(v,a))}if(p&&this.raw.seekBy(1),!i&&this.position<n){var h=n-this.position,m=(0,Ze.default)(v).call(v,0,h).join("").length;this.position+=h,this.raw.seekBy(m)}}if(t)return a}}]),e}();function KS(e){var r=e.charCodeAt(e.length-1);return 55296<=r&&r<=56319}function VS(e){var r=e.charCodeAt(0);return 56320<=r&&r<=57343}function YS(e,r){return is.apply(this,arguments)}function is(){return is=ke(ns.default.mark(function e(r,t){var n,i,a,u;return ns.default.wrap(function(s){for(;;)switch(s.prev=s.next){case 0:return n=new qr(t),i=new Ti(n),i.seekToChunk(r.startChunk,r.startIndex),a=i.position,i.seekToChunk(r.endChunk,r.endIndex),u=i.position,s.abrupt("return",{type:"TextPositionSelector",start:a,end:u});case 7:case"end":return s.stop()}},e)})),is.apply(this,arguments)}var as=y(ue(),1);function zS(e){var r=e.start,t=e.end;return function(){var n=fe(as.default.mark(function a(u){var l,s,c,f,p,v;return as.default.wrap(function(h){for(;;)switch(h.prev=h.next){case 0:return l=new qr(u),s=new Ti(l),s.seekTo(r),c=l.currentChunk,f=l.offsetInChunk,s.seekTo(t),p=l.currentChunk,v=l.offsetInChunk,h.next=10,{startChunk:c,startIndex:f,endChunk:p,endIndex:v};case 10:case"end":return h.stop()}},a)}));function i(a){return n.apply(this,arguments)}return i}()}var Qt=y(pE(),1);var hE=y(oi(),1),mE=y(Nt(),1);var ss=y(ui(),1),dE=y(At(),1);function er(e,r){var t;return er=ss.default?(0,dE.default)(t=ss.default).call(t):function(n,i){return n.__proto__=i,n},er(e,r)}function ls(e,r){if(typeof r!="function"&&r!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=(0,hE.default)(r&&r.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),(0,mE.default)(e,"prototype",{writable:!1}),r&&er(e,r)}function gE(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function yE(e,r){if(r&&(Le(r)=="object"||typeof r=="function"))return r;if(r!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return gE(e)}var qE=y(ui(),1),bE=y(At(),1),cs=y(ai(),1);function br(e){var r;return br=qE.default?(0,bE.default)(r=cs.default).call(r):function(t){return t.__proto__||(0,cs.default)(t)},br(e)}var ks=y(UT(),1),pP=y(oi(),1);var oP=y(aP(),1);function uP(e){try{var r;return(0,oP.default)(r=Function.toString.call(e)).call(r,"[native code]")!==-1}catch{return typeof e=="function"}}var lP=y(Pi(),1),cP=y(Wu(),1),fP=y(At(),1);var sP=y(Pi(),1);function Cs(){try{var e=!Boolean.prototype.valueOf.call((0,sP.default)(Boolean,[],function(){}))}catch{}return(Cs=function(){return!!e})()}function vP(e,r,t){if(Cs())return lP.default.apply(null,arguments);var n=[null];(0,cP.default)(n).apply(n,r);var i=new((0,fP.default)(e).apply(e,n));return t&&er(i,t.prototype),i}function zt(e){var r=typeof ks.default=="function"?new ks.default:void 0;return zt=function(n){if(n===null||!uP(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(r!==void 0){if(r.has(n))return r.get(n);r.set(n,i)}function i(){return vP(n,arguments,br(this).constructor)}return i.prototype=(0,pP.default)(n.prototype,{constructor:{value:i,enumerable:!1,writable:!0,configurable:!0}}),er(i,n)},zt(e)}function mP(e,r){var t=ne(e),n=t.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode:function(d){return!r||r.intersectsNode(d)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),i=dP(e.startContainer,e.startOffset),a=je(i,2),u=a[0],l=a[1];for(n.currentNode=u;l===u.length&&n.nextNode();)u=n.currentNode,l=0;e.setStart(u,l);var s=dP(e.endContainer,e.endOffset),c=je(s,2),f=c[0],p=c[1];for(n.currentNode=f;p===0&&n.previousNode();)f=n.currentNode,p=f.length;return e.setEnd(f,p),e}function dP(e,r){var t;if(hP(e))return[e,r];var n;if(TG(e))n=e;else if(r<e.childNodes.length)n=e.childNodes[r];else{for(n=e;n.nextSibling===null;){if(n.parentNode===null)throw new Error("not implemented");n=n.parentNode}n=n.nextSibling}if(hP(n))return[n,0];var i=(t=e.ownerDocument)!==null&&t!==void 0?t:e,a=i.createTreeWalker(i,NodeFilter.SHOW_TEXT);if(a.currentNode=n,a.nextNode()!==null)return[a.currentNode,0];if(a.previousNode()!==null)return[a.currentNode,a.currentNode.length];throw new Error("Document contains no text nodes.")}function hP(e){return e.nodeType===Node.TEXT_NODE}function TG(e){return e.nodeType===Node.PROCESSING_INSTRUCTION_NODE||e.nodeType===Node.COMMENT_NODE||e.nodeType===Node.TEXT_NODE}function yP(e){var r=PG();return function(){var n=br(e),i;if(r){var a=br(this).constructor;i=(0,Qt.default)(n,arguments,a)}else i=n.apply(this,arguments);return yE(this,i)}}function PG(){if(typeof Reflect>"u"||!Qt.default||Qt.default.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call((0,Qt.default)(Boolean,[],function(){})),!0}catch{return!1}}var Ai=function(e){ls(t,e);var r=yP(t);function t(n){return Je(this,t),r.call(this,n||"Scope contains no text nodes.")}return t}(zt(TypeError)),OG=function(e){ls(t,e);var r=yP(t);function t(n){return Je(this,t),r.call(this,n||"Cannot convert node to chunk, as it falls outside of chunker\u2019s scope.")}return t}(zt(TypeError)),Fe=function(){function e(r){var t=this;if(Je(this,e),Xe(this,"scope",void 0),Xe(this,"iter",void 0),this.scope=Me(r),this.iter=ne(r).createNodeIterator(this.scope.commonAncestorContainer,NodeFilter.SHOW_TEXT,{acceptNode:function(a){return t.scope.intersectsNode(a)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),this.iter.nextNode(),!gP(this.iter.referenceNode)){var n=this.iter.nextNode();if(n===null)throw new Ai}}return zr(e,[{key:"currentChunk",get:function(){var t=this.iter.referenceNode;if(!gP(t))throw new Ai;return this.nodeToChunk(t)}},{key:"nodeToChunk",value:function(t){if(!this.scope.intersectsNode(t))throw new OG;var n=t===this.scope.startContainer?this.scope.startOffset:0,i=t===this.scope.endContainer?this.scope.endOffset:t.length;return{node:t,startOffset:n,endOffset:i,data:t.data.substring(n,i),equals:function(u){return u.node===this.node&&u.startOffset===this.startOffset&&u.endOffset===this.endOffset}}}},{key:"rangeToChunkRange",value:function(t){t=t.cloneRange(),t.compareBoundaryPoints(Range.START_TO_START,this.scope)===-1&&t.setStart(this.scope.startContainer,this.scope.startOffset),t.compareBoundaryPoints(Range.END_TO_END,this.scope)===1&&t.setEnd(this.scope.endContainer,this.scope.endOffset);var n=mP(t,this.scope),i=this.nodeToChunk(n.startContainer),a=n.startOffset-i.startOffset,u=this.nodeToChunk(n.endContainer),l=n.endOffset-u.startOffset;return{startChunk:i,startIndex:a,endChunk:u,endIndex:l}}},{key:"chunkRangeToRange",value:function(t){var n=ne(this.scope).createRange();return n.setStart(t.startChunk.node,t.startIndex+t.startChunk.startOffset),n.setEnd(t.endChunk.node,t.endIndex+t.endChunk.startOffset),n}},{key:"nextChunk",value:function(){return this.iter.pointerBeforeReferenceNode&&this.iter.nextNode(),this.iter.nextNode()?this.currentChunk:null}},{key:"previousChunk",value:function(){return this.iter.pointerBeforeReferenceNode||this.iter.previousNode(),this.iter.previousNode()?this.currentChunk:null}},{key:"precedesCurrentChunk",value:function(t){return this.currentChunk===null?!1:!!(this.currentChunk.node.compareDocumentPosition(t.node)&Node.DOCUMENT_POSITION_PRECEDING)}}]),e}();function gP(e){return e.nodeType===Node.TEXT_NODE}function qP(e,r){return _s.apply(this,arguments)}function _s(){return _s=ke(Rs.default.mark(function e(r,t){var n,i,a,u=arguments;return Rs.default.wrap(function(s){for(;;)switch(s.prev=s.next){case 0:return n=u.length>2&&u[2]!==void 0?u[2]:{},i=Me(t??ne(r)),a=new Fe(i),s.next=5,Xw(a.rangeToChunkRange(r),function(){return new Fe(i)},n);case 5:return s.abrupt("return",s.sent);case 6:case"end":return s.stop()}},e)})),_s.apply(this,arguments)}var As=y(ue(),1);function Ns(e){var r=Ei(e);return function(){var t=fe(As.default.mark(function i(a){var u,l,s,c,f,p,v,d;return As.default.wrap(function(m){for(;;)switch(m.prev=m.next){case 0:m.prev=0,u=new Fe(a),m.next=11;break;case 4:if(m.prev=4,m.t0=m.catch(0),!(m.t0 instanceof Ai)){m.next=10;break}return m.abrupt("return");case 10:throw m.t0;case 11:l=!0,s=!1,m.prev=13,f=yr(r(u));case 15:return m.next=17,me(f.next());case 17:return p=m.sent,l=p.done,m.next=21,me(p.value);case 21:if(v=m.sent,l){m.next=29;break}return d=v,m.next=26,u.chunkRangeToRange(d);case 26:l=!0,m.next=15;break;case 29:m.next=35;break;case 31:m.prev=31,m.t1=m.catch(13),s=!0,c=m.t1;case 35:if(m.prev=35,m.prev=36,!(!l&&f.return!=null)){m.next=40;break}return m.next=40,me(f.return());case 40:if(m.prev=40,!s){m.next=43;break}throw c;case 43:return m.finish(40);case 44:return m.finish(35);case 45:case"end":return m.stop()}},i,null,[[0,4],[13,31,35,45],[36,,40,44]])}));function n(i){return t.apply(this,arguments)}return n}()}var Ms=y(ue(),1);function bP(e,r){return js.apply(this,arguments)}function js(){return js=ke(Ms.default.mark(function e(r,t){var n,i;return Ms.default.wrap(function(u){for(;;)switch(u.prev=u.next){case 0:if(t=Me((n=t)!==null&&n!==void 0?n:ne(r)),i=new Fe(t),i.currentChunk!==null){u.next=4;break}throw new RangeError("Scope does not contain any Text nodes.");case 4:return u.next=6,YS(i.rangeToChunkRange(r),i);case 6:return u.abrupt("return",u.sent);case 7:case"end":return u.stop()}},e)})),js.apply(this,arguments)}var Ls=y(ue(),1);function xP(e){var r=zS(e);return function(){var t=fe(Ls.default.mark(function i(a){var u,l,s,c,f,p,v,d,h;return Ls.default.wrap(function(g){for(;;)switch(g.prev=g.next){case 0:u=new Fe(a),l=r(u),s=!0,c=!1,g.prev=4,p=yr(l);case 6:return g.next=8,me(p.next());case 8:return v=g.sent,s=v.done,g.next=12,me(v.value);case 12:if(d=g.sent,s){g.next=20;break}return h=d,g.next=17,u.chunkRangeToRange(h);case 17:s=!0,g.next=6;break;case 20:g.next=26;break;case 22:g.prev=22,g.t0=g.catch(4),c=!0,f=g.t0;case 26:if(g.prev=26,g.prev=27,!(!s&&p.return!=null)){g.next=31;break}return g.next=31,me(p.return());case 31:if(g.prev=31,!c){g.next=34;break}throw f;case 34:return g.finish(31);case 35:return g.finish(26);case 36:case"end":return g.stop()}},i,null,[[4,22,26,36],[27,,31,35]])}));function n(i){return t.apply(this,arguments)}return n}()}var jG=y(MP(),1),LG=y(Ar(),1),$G=y(En(),1),FG=y(Dn(),1),DG=y(Gn(),1),BG=y(Wn(),1);var $s=15,Ds=32,jP=200;function BP(e){return e.tagName==="IMG"}function GG(e){return BP(e)?"":(e.textContent||"").replace(/\s+/g," ").trim()}function LP(e){return e.replace(/\s+/g," ").trim()}function WG(e,r){let t=LP(r.exact||"");if(!t)return!1;let n=e.toString(),i=LP(n);if(!i)return!1;let a=i.length>jP?i.slice(0,jP):i;return!!(a===t||a.includes(t)||t.includes(a))}function HG(e){let r=e.alt||"",t=e.src||"";return{exact:`[IMG:${r||t.split("/").pop()?.split("?")[0]||"image"}]`,prefix:"",suffix:""}}function GP(e){let r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null),t=r.nextNode();for(;t;){if((t.textContent||"").trim().length>0)return t;t=r.nextNode()}return null}function UG(e,r=Ds){let t=e.textContent||"";if(!t)return null;let n=document.createRange(),i=Math.min(t.length,r);return n.setStart(e,0),n.setEnd(e,i),n}function WP(e,r=Ds){if(!e.collapsed)return e;let t=e.startContainer,n=e.startOffset;if(t.nodeType!==Node.TEXT_NODE)if(t instanceof Element){let f=GP(t);if(!f)return null;t=f,n=0}else return null;let i=t,a=i.textContent||"";if(!a)return null;let u=Math.floor(r/2),l=Math.max(0,Math.min(n,a.length)-u),s=Math.min(a.length,l+r),c=document.createRange();return c.setStart(i,l),c.setEnd(i,s),c}async function KG(e){if(!e)return null;let r=WP(e);if(!r||r.toString().trim()==="")return null;try{let t=await qP(r);return{exact:t.exact,prefix:t.prefix,suffix:t.suffix}}catch(t){return console.warn("[Page Pins] Failed to describe text quote:",t),null}}async function VG(e,r){if(!e)return null;try{let t=await bP(e,r);return{type:t.type,start:t.start,end:t.end}}catch(t){return console.warn("[Page Pins] Failed to describe text position:",t),null}}function YG(e){let r=GP(e);return r?UG(r,Ds):null}async function zG(e,r){if(!e||!e.exact||e.exact.startsWith("[IMG:"))return null;if(e.position){let l=await Fs(e.position,r||document.body,e);if(l)return l}let t={type:"TextQuoteSelector",exact:e.exact,prefix:e.prefix,suffix:e.suffix},n={type:"TextQuoteSelector",exact:e.exact},i=async(l,s)=>{try{let f=await Ns(l)(s).next();return f.done?null:f.value}catch(c){return console.warn("[Page Pins] Failed to match text quote:",c),null}},a=r||document.body,u=await i(t,a);return u||(u=await i(n,a),u)?u:null}function QG(e,r){let t=e.getBoundingClientRect();if(!r||r===window)return window.scrollY+t.top;let n=r,i=n.getBoundingClientRect();return n.scrollTop+t.top-i.top}async function $P(e,r,t=50){try{let n=Ns(e)(r),i=[];for(let a=0;a<t;a+=1){let u=await n.next();if(u.done)break;i.push(u.value)}return i}catch(n){return console.warn("[Page Pins] Failed to match text quote:",n),[]}}async function Fs(e,r,t){try{let i=await xP(e)(r).next();if(i.done)return null;let a=i.value;return WG(a,t)?a:null}catch(n){return console.warn("[Page Pins] Failed to match text position:",n),null}}function FP(e,r,t){if(e.length===0)return null;if(r===null)return e[0];let n=e[0],i=Number.POSITIVE_INFINITY;for(let a of e){let u=QG(a,t);if(u===null)continue;let l=Math.abs(u-r);l<i&&(i=l,n=a)}return n}async function HP(e,r,t,n=null,i,a){if(!e||!e.exact||e.exact.startsWith("[IMG:"))return null;let u={type:"TextQuoteSelector",exact:e.exact,prefix:e.prefix,suffix:e.suffix},l={type:"TextQuoteSelector",exact:e.exact},s=[];if(r&&s.push(r),t&&t!==r&&s.push(t),s.length===0&&s.push(document.body),e.position&&a){let c=await Fs(e.position,a,e);if(c)return c}for(let c of s){if(e.position){let h=await Fs(e.position,c,e);if(h)return h}let f=await $P(u,c),p=FP(f,n,i);if(p)return p;let v=await $P(l,c),d=FP(v,n,i);if(d)return d}return null}async function Bs(e,r){if(!e||!e.exact)return null;if(e.exact.startsWith("[IMG:")){let i=e.exact.slice(5,-1),a=[r||document];for(let u of a){let l=u.querySelectorAll("img");for(let s of l)if(s.alt===i||s.src.includes(i))return s}return null}let t=await zG(e,r);if(!t)return null;let n=t.commonAncestorContainer;return n instanceof Element?n:n.parentElement}function JG(e,r,t){if(t&&t.exact&&!t.exact.startsWith("[IMG:")){let n=t.exact.replace(/\s+/g," ").trim();if(n)return n.length<=$s?n:n.slice(0,$s)+"\u2026"}if(e){let n=GG(e);if(n){let i=n.slice(0,$s);return i.length<n.length?i+"\u2026":i}if(e.tagName==="IMG"){let i=e;if(i.alt){let a=i.alt.slice(0,10);return"\u56FE\u7247\uFF1A"+(a.length<i.alt.length?a+"\u2026":a)}return"\u56FE\u7247"}}return`Page ${r}%`}function DP(e){if(e.id)return`#${e.id}`;let r=[],t=e;for(;t&&t!==document.body;){let n=t.tagName.toLowerCase();if(t.id){n=`#${t.id}`,r.unshift(n);break}let i=t.parentElement;if(i){let a=Array.from(i.children).filter(u=>u.tagName===t.tagName);if(a.length>1){let u=a.indexOf(t)+1;n+=`:nth-of-type(${u})`}}r.unshift(n),t=i}return r.length>0?r.join(" > "):null}async function Ni(e,r){let t=window.getSelection(),n=t&&!t.isCollapsed?t.getRangeAt(0).cloneRange():null,i=n?.commonAncestorContainer,u=(i?i instanceof Element?e.contains(i):i.parentElement?e.contains(i.parentElement):!1:!1)?n:null;u&&t.removeAllRanges();let l=u?u.commonAncestorContainer instanceof Element?u.commonAncestorContainer:u.commonAncestorContainer.parentElement:e,s=zs(l||e),{scrollY:c}=Xt(s),f=Bi(s),p=null,v=u||r||null;if(v&&v.collapsed&&(v=WP(v)),(!v||v.toString().trim()==="")&&(v=YG(e)),BP(e)?p=HG(e):p=await KG(v),!p)throw new Error("No text anchor available for this element");let d=u||v,h=d?d.commonAncestorContainer instanceof Element?d.commonAncestorContainer:d.commonAncestorContainer.parentElement:e,m=s instanceof Element?s:document.body,g=m;if(d){let w=d.commonAncestorContainer,E=w instanceof Element?w:w.parentElement;E&&!m.contains(E)&&(g=document.body)}let b=await VG(d,g);b&&(p.position=b);let x=JG(e,f,p||void 0),I=null;s!==window&&s instanceof Element&&(I=DP(s));let O=h?DP(h):null;return{id:Li(),label:x,defaultLabel:x,type:"element",anchor:p,scrollY:c,percent:f,createdAt:Date.now(),isInvalid:!1,containerSelector:I,textElementSelector:O}}function Gs(e,r=2e3){let t=e.getClientRects();if(t.length===0)return;let n=[];for(let i=0;i<t.length;i++){let a=t[i];if(a.width===0||a.height===0)continue;let u=document.createElement("div");u.style.position="fixed",u.style.left=`${a.left}px`,u.style.top=`${a.top}px`,u.style.width=`${a.width}px`,u.style.height=`${a.height}px`,u.style.backgroundColor="rgba(255, 235, 59, 0.4)",u.style.pointerEvents="none",u.style.zIndex="2147483647",u.style.transition="opacity 0.3s ease",document.body.appendChild(u),n.push(u)}n.length!==0&&setTimeout(()=>{n.forEach(i=>i.style.opacity="0"),setTimeout(()=>{n.forEach(i=>i.remove())},300)},r)}function Ws(e,r=2e3){let t=e.style.outline,n=e.style.backgroundColor,i=e.style.transition;e.style.transition="background-color 0.3s ease, outline 0.3s ease",e.style.outline="2px solid #007bff",e.style.backgroundColor="rgba(0, 123, 255, 0.1)",setTimeout(()=>{e.style.backgroundColor="rgba(0, 123, 255, 0)",e.style.outline="transparent",setTimeout(()=>{e.style.outline=t,e.style.backgroundColor=n,e.style.transition=i},300)},r)}function Hs(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),a=n.scrollTop+t.top-i.top-100;n.scrollTo({top:a,behavior:"smooth"})}return new Promise(n=>setTimeout(n,600))}function UP(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),a=n.scrollTop+t.top-i.top-100;n.scrollTo({top:a,behavior:"smooth"})}return new Promise(n=>setTimeout(n,600))}function XG(){return`
    <style>${Vs}</style>
    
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
  `}var Mi=class{constructor(){this.isCollapsed=!1;this.pins=[];this.isSelecting=!1;this.rebindPinId=null;this.editingPinId=null;this.lastHighlightedElement=null;this.toastTimeout=null;this.previousCursor=null;this.pendingSelectionRange=null;this.pendingSelectionElement=null;this.pendingSelectionAt=0;this.pendingSelectionGraceMs=1e3;this.hostElement=document.createElement("div"),this.hostElement.id="page-pins-root",this.shadowRoot=this.hostElement.attachShadow({mode:"closed"}),this.shadowRoot.innerHTML=XG(),this.setupEventListeners(),this.setupGlobalListeners()}setupGlobalListeners(){document.addEventListener("click",r=>this.handleGlobalClick(r),!0),document.addEventListener("mouseover",r=>{this.isSelecting&&!this.hostElement.contains(r.target)&&this.handleSelectionHover(r.target)},!0),document.addEventListener("mousedown",r=>{(this.isSelecting||r.altKey)&&this.hostElement.contains(r.target)},!0),document.addEventListener("keydown",r=>{r.key==="Escape"&&this.isSelecting&&(this.setSelectionMode(!1),this.showToast("\u5DF2\u53D6\u6D88\u91CD\u65B0\u7ED1\u5B9A"))})}handleSelectionHover(r){this.lastHighlightedElement&&this.lastHighlightedElement!==r&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null),r instanceof HTMLElement&&(r.style.outline="2px dashed #007bff",this.lastHighlightedElement=r)}clearHoverHighlight(){this.lastHighlightedElement&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null)}setSelectionMode(r){this.isSelecting=r,r?(this.previousCursor===null&&(this.previousCursor=document.body.style.cursor||""),document.body.style.cursor="crosshair"):this.previousCursor!==null&&(document.body.style.cursor=this.previousCursor,this.previousCursor=null),r||(this.clearHoverHighlight(),this.rebindPinId=null)}handleGlobalClick(r){if(this.hostElement.contains(r.target))return;let t=this.getEventTargetElement(r);if(t){if(r.altKey&&!this.isSelecting){r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,null);return}this.isSelecting&&(r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,this.rebindPinId),this.setSelectionMode(!1))}}getEventTargetElement(r){let t=r.target;return t?t instanceof Element?t:t.parentElement:null}getRangeFromPoint(r){let t=document;if(t.caretRangeFromPoint)return t.caretRangeFromPoint(r.clientX,r.clientY);let n=t.caretPositionFromPoint?.(r.clientX,r.clientY);if(n&&n.offsetNode){let i=document.createRange();return i.setStart(n.offsetNode,n.offset),i.collapse(!0),i}return null}isRangeWithinElement(r,t){let n=r.commonAncestorContainer;return n instanceof Element?t.contains(n):n.parentElement?t.contains(n.parentElement):!1}getRangeContainerElement(r){let t=r.commonAncestorContainer;return t instanceof Element?t:t.parentElement}isElementInTopBar(r){return this.hostElement.contains(r)?!0:this.shadowRoot.contains(r)}captureSelectionForPin(){let r=window.getSelection();if(!r||r.rangeCount===0||r.isCollapsed){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}if(!r.toString().trim()){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}let n=r.getRangeAt(0),i=this.getRangeContainerElement(n);if(!i||this.isElementInTopBar(i)){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}this.pendingSelectionRange=n.cloneRange(),this.pendingSelectionElement=i,this.pendingSelectionAt=Date.now()}getSelectionContext(){return!this.pendingSelectionRange||!this.pendingSelectionElement?null:Date.now()-this.pendingSelectionAt>this.pendingSelectionGraceMs?(this.pendingSelectionRange=null,this.pendingSelectionElement=null,null):document.contains(this.pendingSelectionElement)?{element:this.pendingSelectionElement,range:this.pendingSelectionRange.cloneRange()}:(this.pendingSelectionRange=null,this.pendingSelectionElement=null,null)}showToast(r,t="info"){let n=this.shadowRoot.getElementById("toast");if(n){if(!r){this.hideToast();return}n.textContent=r,n.classList.remove("info","error"),n.classList.add("show"),t==="error"&&n.classList.add("error"),this.toastTimeout&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.hideToast()},2e3)}}hideToast(){let r=this.shadowRoot.getElementById("toast");r&&(r.classList.remove("show","info","error"),r.textContent="")}async handleElementSelection(r,t,n){try{let i=t?this.getRangeFromPoint(t):null,a=i&&this.isRangeWithinElement(i,r)?i:null;if(Ws(r),n){let u=this.pins.find(l=>l.id===n);if(u){let l=await Ni(r,a);u.anchor=l.anchor,u.scrollY=l.scrollY,u.percent=l.percent,u.containerSelector=l.containerSelector,u.textElementSelector=l.textElementSelector,u.isInvalid=!1,await Be(u.id,{anchor:u.anchor,scrollY:u.scrollY,percent:u.percent,containerSelector:u.containerSelector,textElementSelector:u.textElementSelector,isInvalid:!1}),this.renderPinList(),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\u6210\u529F"),console.log(`[Page Pins] Pin rebound: ${u.label}`)}}else{let u=await Ni(r,a);await en(u),this.pins.push(u),this.renderPinList(u.id),console.log(`[Page Pins] Element Pin created: ${u.label}`)}}catch(i){console.error("[Page Pins] Failed to process element selection:",i),this.showToast("\u65E0\u6CD5\u521B\u5EFA\u8BE5\u4F4D\u7F6E\u7684 Pin","error")}}startRebind(r){this.rebindPinId=r,this.setSelectionMode(!0),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\uFF1A\u8BF7\u70B9\u51FB\u9875\u9762\u5143\u7D20"),console.log(`[Page Pins] Started rebinding for pin: ${r}. Please click on an element.`)}mount(){let r=async()=>{document.body?(document.body.prepend(this.hostElement),console.log("[Page Pins] Top bar mounted successfully"),await this.loadPins()):console.error("[Page Pins] document.body not available")};document.readyState==="loading"?(document.addEventListener("DOMContentLoaded",r),console.log("[Page Pins] Waiting for DOMContentLoaded...")):r()}unmount(){this.hostElement.remove(),console.log("[Page Pins] Top bar unmounted")}getAnchorScope(r,t){if(r.textElementSelector){let n=document.querySelector(r.textElementSelector);if(n)return n}if(t instanceof Element&&t!==document.body)return t}async isElementPinValid(r){if(!r.anchor)return!1;let t=Di(r.containerSelector),n=await this.resolveAnchorRange(r,t);if(r.anchor.exact.startsWith("[IMG:")){let i=this.getAnchorScope(r,t);return!!await Bs(r.anchor,i)}return!!n}async resolveAnchorRange(r,t){if(!r.anchor||r.anchor.exact.startsWith("[IMG:"))return null;let n=this.getAnchorScope(r,t),i=t instanceof Element?t:document.body,a=i!==n?i:void 0;return await HP(r.anchor,n,a,r.scrollY,t,i)}async loadPins(){try{this.pins=await Js();for(let r of this.pins)r.type==="element"&&r.anchor&&await this.isElementPinValid(r)&&r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}));this.renderPinList(),console.log(`[Page Pins] Loaded ${this.pins.length} pins for current URL`)}catch(r){console.error("[Page Pins] Failed to load pins:",r)}}renderPinList(r){let t=this.shadowRoot.getElementById("pin-list");if(t){if(this.pins.length===0){t.innerHTML='<span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>';return}t.innerHTML=this.pins.map(n=>{if(this.editingPinId===n.id)return`
                    <div class="pin-item editing" data-pin-id="${n.id}">
                        <input type="text" class="pin-input" value="${this.escapeHtml(n.label)}" data-pin-id="${n.id}" />
                    </div>
                `;let a=n.isInvalid?"invalid":"",u=n.isInvalid?`<button class="pin-rebind" data-pin-id="${n.id}" title="\u91CD\u65B0\u7ED1\u5B9A">\u21BB</button>`:"";return`
                <div class="pin-item ${a}" data-pin-id="${n.id}">
                    <span class="pin-label">${this.escapeHtml(n.label)}</span>
                    ${u}
                    <button class="pin-delete" data-pin-id="${n.id}" title="\u5220\u9664">\xD7</button>
                </div>
            `}).join(""),this.pins.forEach(n=>{let i=t.querySelector(`[data-pin-id="${n.id}"]`);if(!i)return;if(this.editingPinId===n.id){let u=i.querySelector(".pin-input");u&&(u.focus(),u.select(),u.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),this.saveRename(n.id,u.value)):l.key==="Escape"&&(l.preventDefault(),this.cancelRename(n))}),u.addEventListener("blur",()=>{setTimeout(()=>{this.editingPinId===n.id&&this.saveRename(n.id,u.value)},100)}),u.addEventListener("click",l=>l.stopPropagation()))}else{i.addEventListener("click",s=>{let c=s.target;if(c.classList.contains("pin-rebind")){s.stopPropagation(),this.startRebind(n.id);return}!c.classList.contains("pin-delete")&&!c.classList.contains("pin-rebind")&&!this.editingPinId&&this.navigateToPin(n)});let u=i.querySelector(".pin-label");u&&u.addEventListener("dblclick",s=>{s.stopPropagation(),this.startRename(n.id)});let l=i.querySelector(".pin-delete");l&&l.addEventListener("click",s=>{s.stopPropagation(),this.handleDeletePin(n.id)})}}),r&&this.startRename(r)}}startRename(r){this.editingPinId=r,this.renderPinList()}async saveRename(r,t){let n=this.pins.find(l=>l.id===r);if(!n)return;let a=t.trim()||n.defaultLabel,u=a.length>15?a.slice(0,15)+"\u2026":a;n.label=u,this.editingPinId=null;try{await Be(r,{label:u}),console.log(`[Page Pins] Pin renamed to: ${u}`)}catch(l){console.error("[Page Pins] Failed to save rename:",l)}this.renderPinList()}cancelRename(r){this.editingPinId=null,this.renderPinList()}escapeHtml(r){let t=document.createElement("div");return t.textContent=r,t.innerHTML}async navigateToPin(r){console.log(`[Page Pins] Navigating to pin: ${r.label}`);let t=Di(r.containerSelector);if(r.type==="element"&&r.anchor){let n=this.getAnchorScope(r,t);if(r.anchor.exact.startsWith("[IMG:")){let a=await Bs(r.anchor,n);if(a){await UP(a,t),Ws(a),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}let i=await this.resolveAnchorRange(r,t);if(i){await Hs(i,t),Gs(i),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}if(typeof r.scrollY=="number"&&(Fi(t,r.scrollY),await new Promise(a=>setTimeout(a,400)),i=await this.resolveAnchorRange(r,t),i)){await Hs(i,t),Gs(i),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}Fi(t,r.scrollY),this.showScrollMarker(r.scrollY,t)}async markPinInvalid(r){r.isInvalid||(r.isInvalid=!0,await Be(r.id,{isInvalid:!0}),this.renderPinList()),this.showToast("\u5B9A\u4F4D\u5931\u8D25\uFF1A\u8BE5 Pin \u7684\u951A\u70B9\u5DF2\u5931\u6548\uFF08\u9875\u9762\u5185\u5BB9\u53EF\u80FD\u5DF2\u66F4\u65B0\uFF09","error")}showScrollMarker(r,t){let n=document.createElement("div");if(n.style.cssText=`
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
      `,document.head.appendChild(i)}document.body.appendChild(n),setTimeout(()=>n.remove(),2e3)}async handleDeletePin(r){try{await Xs(r),this.pins=this.pins.filter(t=>t.id!==r),this.renderPinList(),console.log(`[Page Pins] Pin deleted: ${r}`)}catch(t){console.error("[Page Pins] Failed to delete pin:",t)}}setupEventListeners(){let r=this.shadowRoot.getElementById("toggle-btn"),t=this.shadowRoot.getElementById("topbar");r&&t&&r.addEventListener("click",()=>{this.isCollapsed=!this.isCollapsed,t.classList.toggle("collapsed",this.isCollapsed),console.log(`[Page Pins] Top bar ${this.isCollapsed?"collapsed":"expanded"}`)});let n=this.shadowRoot.getElementById("add-pin-btn");n&&(n.addEventListener("mousedown",()=>{this.captureSelectionForPin()}),n.addEventListener("click",()=>{this.handleAddPin(!0)}));let i=this.shadowRoot.getElementById("search-input");i&&i.addEventListener("keydown",a=>{a.key==="Enter"&&console.log("[Page Pins] Search triggered:",i.value)})}async handleAddPin(r){try{let t=r?this.getSelectionContext():null;if(this.pendingSelectionRange=null,this.pendingSelectionElement=null,t)try{let i=await Ni(t.element,t.range);await en(i),this.pins.push(i),this.renderPinList(i.id),console.log(`[Page Pins] Element Pin created from selection: ${i.label}`);return}catch(i){console.error("[Page Pins] Failed to create element pin from selection:",i)}let n=Qs();await en(n),this.pins.push(n),this.renderPinList(n.id),console.log(`[Page Pins] Pin created: ${n.label} at scrollY=${n.scrollY}`)}catch(t){console.error("[Page Pins] Failed to create pin:",t)}}createPagePin(){this.handleAddPin(!1)}};var KP=new Mi;KP.mount();chrome.runtime.onMessage.addListener((e,r,t)=>{e.type==="CREATE_PAGE_PIN"&&(console.log("[Page Pins] Received CREATE_PAGE_PIN command from keyboard shortcut"),KP.createPagePin())});console.log("[Page Pins] Content script loaded");})();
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
