"use strict";(()=>{var YP=Object.create;var Ks=Object.defineProperty;var zP=Object.getOwnPropertyDescriptor;var QP=Object.getOwnPropertyNames;var JP=Object.getPrototypeOf,XP=Object.prototype.hasOwnProperty;var a=(e,r)=>()=>(r||e((r={exports:{}}).exports,r),r.exports);var ZP=(e,r,t,n)=>{if(r&&typeof r=="object"||typeof r=="function")for(let i of QP(r))!XP.call(e,i)&&i!==t&&Ks(e,i,{get:()=>r[i],enumerable:!(n=zP(r,i))||n.enumerable});return e};var y=(e,r,t)=>(t=e!=null?YP(JP(e)):{},ZP(r||!e||!e.__esModule?Ks(t,"default",{value:e,enumerable:!0}):t,e));var C=a((oH,Zs)=>{"use strict";Zs.exports=function(e){try{return!!e()}catch{return!0}}});var wr=a((uH,el)=>{"use strict";var rO=C();el.exports=!rO(function(){var e=function(){}.bind();return typeof e!="function"||e.hasOwnProperty("prototype")})});var A=a((sH,nl)=>{"use strict";var rl=wr(),tl=Function.prototype,Ui=tl.call,tO=rl&&tl.bind.bind(Ui,Ui);nl.exports=rl?tO:function(e){return function(){return Ui.apply(e,arguments)}}});var B=a((lH,il)=>{"use strict";var nO=A();il.exports=nO({}.isPrototypeOf)});var R=a((Ki,al)=>{"use strict";var et=function(e){return e&&e.Math===Math&&e};al.exports=et(typeof globalThis=="object"&&globalThis)||et(typeof window=="object"&&window)||et(typeof self=="object"&&self)||et(typeof global=="object"&&global)||et(typeof Ki=="object"&&Ki)||function(){return this}()||Function("return this")()});var Er=a((cH,ll)=>{"use strict";var iO=wr(),sl=Function.prototype,ol=sl.apply,ul=sl.call;ll.exports=typeof Reflect=="object"&&Reflect.apply||(iO?ul.bind(ol):function(){return ul.apply(ol,arguments)})});var be=a((fH,fl)=>{"use strict";var cl=A(),aO=cl({}.toString),oO=cl("".slice);fl.exports=function(e){return oO(aO(e),8,-1)}});var rt=a((vH,vl)=>{"use strict";var uO=be(),sO=A();vl.exports=function(e){if(uO(e)==="Function")return sO(e)}});var N=a((pH,pl)=>{"use strict";var Vi=typeof document=="object"&&document.all;pl.exports=typeof Vi>"u"&&Vi!==void 0?function(e){return typeof e=="function"||e===Vi}:function(e){return typeof e=="function"}});var G=a((dH,dl)=>{"use strict";var lO=C();dl.exports=!lO(function(){return Object.defineProperty({},1,{get:function(){return 7}})[1]!==7})});var D=a((hH,hl)=>{"use strict";var cO=wr(),nn=Function.prototype.call;hl.exports=cO?nn.bind(nn):function(){return nn.apply(nn,arguments)}});var Yi=a(yl=>{"use strict";var ml={}.propertyIsEnumerable,gl=Object.getOwnPropertyDescriptor,fO=gl&&!ml.call({1:2},1);yl.f=fO?function(r){var t=gl(this,r);return!!t&&t.enumerable}:ml});var Ge=a((gH,ql)=>{"use strict";ql.exports=function(e,r){return{enumerable:!(e&1),configurable:!(e&2),writable:!(e&4),value:r}}});var an=a((yH,bl)=>{"use strict";var vO=A(),pO=C(),dO=be(),zi=Object,hO=vO("".split);bl.exports=pO(function(){return!zi("z").propertyIsEnumerable(0)})?function(e){return dO(e)==="String"?hO(e,""):zi(e)}:zi});var tr=a((qH,xl)=>{"use strict";xl.exports=function(e){return e==null}});var nr=a((bH,Sl)=>{"use strict";var mO=tr(),gO=TypeError;Sl.exports=function(e){if(mO(e))throw new gO("Can't call method on "+e);return e}});var Ee=a((xH,wl)=>{"use strict";var yO=an(),qO=nr();wl.exports=function(e){return yO(qO(e))}});var L=a((SH,El)=>{"use strict";var bO=N();El.exports=function(e){return typeof e=="object"?e!==null:bO(e)}});var K=a((wH,Tl)=>{"use strict";Tl.exports={}});var H=a((EH,Ol)=>{"use strict";var Qi=K(),Ji=R(),xO=N(),Pl=function(e){return xO(e)?e:void 0};Ol.exports=function(e,r){return arguments.length<2?Pl(Qi[e])||Pl(Ji[e]):Qi[e]&&Qi[e][r]||Ji[e]&&Ji[e][r]}});var Tr=a((TH,kl)=>{"use strict";var SO=R(),Il=SO.navigator,Cl=Il&&Il.userAgent;kl.exports=Cl?String(Cl):""});var Pr=a((PH,jl)=>{"use strict";var Ml=R(),Xi=Tr(),Rl=Ml.process,_l=Ml.Deno,Al=Rl&&Rl.versions||_l&&_l.version,Nl=Al&&Al.v8,pe,on;Nl&&(pe=Nl.split("."),on=pe[0]>0&&pe[0]<4?1:+(pe[0]+pe[1]));!on&&Xi&&(pe=Xi.match(/Edge\/(\d+)/),(!pe||pe[1]>=74)&&(pe=Xi.match(/Chrome\/(\d+)/),pe&&(on=+pe[1])));jl.exports=on});var ir=a((OH,$l)=>{"use strict";var Ll=Pr(),wO=C(),EO=R(),TO=EO.String;$l.exports=!!Object.getOwnPropertySymbols&&!wO(function(){var e=Symbol("symbol detection");return!TO(e)||!(Object(e)instanceof Symbol)||!Symbol.sham&&Ll&&Ll<41})});var Zi=a((IH,Fl)=>{"use strict";var PO=ir();Fl.exports=PO&&!Symbol.sham&&typeof Symbol.iterator=="symbol"});var Or=a((CH,Dl)=>{"use strict";var OO=H(),IO=N(),CO=B(),kO=Zi(),RO=Object;Dl.exports=kO?function(e){return typeof e=="symbol"}:function(e){var r=OO("Symbol");return IO(r)&&CO(r.prototype,RO(e))}});var He=a((kH,Bl)=>{"use strict";var _O=String;Bl.exports=function(e){try{return _O(e)}catch{return"Object"}}});var F=a((RH,Gl)=>{"use strict";var AO=N(),NO=He(),MO=TypeError;Gl.exports=function(e){if(AO(e))return e;throw new MO(NO(e)+" is not a function")}});var un=a((_H,Hl)=>{"use strict";var jO=F(),LO=tr();Hl.exports=function(e,r){var t=e[r];return LO(t)?void 0:jO(t)}});var Ul=a((AH,Wl)=>{"use strict";var ea=D(),ra=N(),ta=L(),$O=TypeError;Wl.exports=function(e,r){var t,n;if(r==="string"&&ra(t=e.toString)&&!ta(n=ea(t,e))||ra(t=e.valueOf)&&!ta(n=ea(t,e))||r!=="string"&&ra(t=e.toString)&&!ta(n=ea(t,e)))return n;throw new $O("Can't convert object to primitive value")}});var J=a((NH,Kl)=>{"use strict";Kl.exports=!0});var zl=a((MH,Yl)=>{"use strict";var Vl=R(),FO=Object.defineProperty;Yl.exports=function(e,r){try{FO(Vl,e,{value:r,configurable:!0,writable:!0})}catch{Vl[e]=r}return r}});var tt=a((jH,Xl)=>{"use strict";var DO=J(),BO=R(),GO=zl(),Ql="__core-js_shared__",Jl=Xl.exports=BO[Ql]||GO(Ql,{});(Jl.versions||(Jl.versions=[])).push({version:"3.48.0",mode:DO?"pure":"global",copyright:"\xA9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.",license:"https://github.com/zloirock/core-js/blob/v3.48.0/LICENSE",source:"https://github.com/zloirock/core-js"})});var ar=a((LH,ec)=>{"use strict";var Zl=tt();ec.exports=function(e,r){return Zl[e]||(Zl[e]=r||{})}});var Z=a(($H,rc)=>{"use strict";var HO=nr(),WO=Object;rc.exports=function(e){return WO(HO(e))}});var W=a((FH,tc)=>{"use strict";var UO=A(),KO=Z(),VO=UO({}.hasOwnProperty);tc.exports=Object.hasOwn||function(r,t){return VO(KO(r),t)}});var Ir=a((DH,nc)=>{"use strict";var YO=A(),zO=0,QO=Math.random(),JO=YO(1.1.toString);nc.exports=function(e){return"Symbol("+(e===void 0?"":e)+")_"+JO(++zO+QO,36)}});var _=a((BH,ac)=>{"use strict";var XO=R(),ZO=ar(),ic=W(),e0=Ir(),r0=ir(),t0=Zi(),Cr=XO.Symbol,na=ZO("wks"),n0=t0?Cr.for||Cr:Cr&&Cr.withoutSetter||e0;ac.exports=function(e){return ic(na,e)||(na[e]=r0&&ic(Cr,e)?Cr[e]:n0("Symbol."+e)),na[e]}});var lc=a((GH,sc)=>{"use strict";var i0=D(),oc=L(),uc=Or(),a0=un(),o0=Ul(),u0=_(),s0=TypeError,l0=u0("toPrimitive");sc.exports=function(e,r){if(!oc(e)||uc(e))return e;var t=a0(e,l0),n;if(t){if(r===void 0&&(r="default"),n=i0(t,e,r),!oc(n)||uc(n))return n;throw new s0("Can't convert object to primitive value")}return r===void 0&&(r="number"),o0(e,r)}});var sn=a((HH,cc)=>{"use strict";var c0=lc(),f0=Or();cc.exports=function(e){var r=c0(e,"string");return f0(r)?r:r+""}});var ln=a((WH,vc)=>{"use strict";var v0=R(),fc=L(),ia=v0.document,p0=fc(ia)&&fc(ia.createElement);vc.exports=function(e){return p0?ia.createElement(e):{}}});var aa=a((UH,pc)=>{"use strict";var d0=G(),h0=C(),m0=ln();pc.exports=!d0&&!h0(function(){return Object.defineProperty(m0("div"),"a",{get:function(){return 7}}).a!==7})});var nt=a(hc=>{"use strict";var g0=G(),y0=D(),q0=Yi(),b0=Ge(),x0=Ee(),S0=sn(),w0=W(),E0=aa(),dc=Object.getOwnPropertyDescriptor;hc.f=g0?dc:function(r,t){if(r=x0(r),t=S0(t),E0)try{return dc(r,t)}catch{}if(w0(r,t))return b0(!y0(q0.f,r,t),r[t])}});var oa=a((VH,mc)=>{"use strict";var T0=C(),P0=N(),O0=/#|\.prototype\./,it=function(e,r){var t=C0[I0(e)];return t===R0?!0:t===k0?!1:P0(r)?T0(r):!!r},I0=it.normalize=function(e){return String(e).replace(O0,".").toLowerCase()},C0=it.data={},k0=it.NATIVE="N",R0=it.POLYFILL="P";mc.exports=it});var V=a((YH,yc)=>{"use strict";var gc=rt(),_0=F(),A0=wr(),N0=gc(gc.bind);yc.exports=function(e,r){return _0(e),r===void 0?e:A0?N0(e,r):function(){return e.apply(r,arguments)}}});var ua=a((zH,qc)=>{"use strict";var M0=G(),j0=C();qc.exports=M0&&j0(function(){return Object.defineProperty(function(){},"prototype",{value:42,writable:!1}).prototype!==42})});var Q=a((QH,bc)=>{"use strict";var L0=L(),$0=String,F0=TypeError;bc.exports=function(e){if(L0(e))return e;throw new F0($0(e)+" is not an object")}});var ee=a(Sc=>{"use strict";var D0=G(),B0=aa(),G0=ua(),cn=Q(),xc=sn(),H0=TypeError,sa=Object.defineProperty,W0=Object.getOwnPropertyDescriptor,la="enumerable",ca="configurable",fa="writable";Sc.f=D0?G0?function(r,t,n){if(cn(r),t=xc(t),cn(n),typeof r=="function"&&t==="prototype"&&"value"in n&&fa in n&&!n[fa]){var i=W0(r,t);i&&i[fa]&&(r[t]=n.value,n={configurable:ca in n?n[ca]:i[ca],enumerable:la in n?n[la]:i[la],writable:!1})}return sa(r,t,n)}:sa:function(r,t,n){if(cn(r),t=xc(t),cn(n),B0)try{return sa(r,t,n)}catch{}if("get"in n||"set"in n)throw new H0("Accessors not supported");return"value"in n&&(r[t]=n.value),r}});var xe=a((XH,wc)=>{"use strict";var U0=G(),K0=ee(),V0=Ge();wc.exports=U0?function(e,r,t){return K0.f(e,r,V0(1,t))}:function(e,r,t){return e[r]=t,e}});var q=a((ZH,Tc)=>{"use strict";var at=R(),Y0=Er(),z0=rt(),Q0=N(),J0=nt().f,X0=oa(),kr=K(),Z0=V(),Rr=xe(),Ec=W();tt();var eI=function(e){var r=function(t,n,i){if(this instanceof r){switch(arguments.length){case 0:return new e;case 1:return new e(t);case 2:return new e(t,n)}return new e(t,n,i)}return Y0(e,this,arguments)};return r.prototype=e.prototype,r};Tc.exports=function(e,r){var t=e.target,n=e.global,i=e.stat,o=e.proto,u=n?at:i?at[t]:at[t]&&at[t].prototype,l=n?kr:kr[t]||Rr(kr,t,{})[t],s=l.prototype,c,f,p,v,d,h,m,g,b;for(v in r)c=X0(n?v:t+(i?".":"#")+v,e.forced),f=!c&&u&&Ec(u,v),h=l[v],f&&(e.dontCallGetSet?(b=J0(u,v),m=b&&b.value):m=u[v]),d=f&&m?m:r[v],!(!c&&!o&&typeof h==typeof d)&&(e.bind&&f?g=Z0(d,at):e.wrap&&f?g=eI(d):o&&Q0(d)?g=z0(d):g=d,(e.sham||d&&d.sham||h&&h.sham)&&Rr(g,"sham",!0),Rr(l,v,g),o&&(p=t+"Prototype",Ec(kr,p)||Rr(kr,p,{}),Rr(kr[p],v,d),e.real&&s&&(c||!s[v])&&Rr(s,v,d)))}});var Te=a((eW,Pc)=>{"use strict";var rI=be();Pc.exports=Array.isArray||function(r){return rI(r)==="Array"}});var fn=a((rW,Ic)=>{"use strict";var tI=_(),nI=tI("toStringTag"),Oc={};Oc[nI]="z";Ic.exports=String(Oc)==="[object z]"});var ot=a((tW,Cc)=>{"use strict";var iI=fn(),aI=N(),vn=be(),oI=_(),uI=oI("toStringTag"),sI=Object,lI=vn(function(){return arguments}())==="Arguments",cI=function(e,r){try{return e[r]}catch{}};Cc.exports=iI?vn:function(e){var r,t,n;return e===void 0?"Undefined":e===null?"Null":typeof(t=cI(r=sI(e),uI))=="string"?t:lI?vn(r):(n=vn(r))==="Object"&&aI(r.callee)?"Arguments":n}});var pa=a((nW,kc)=>{"use strict";var fI=A(),vI=N(),va=tt(),pI=fI(Function.toString);vI(va.inspectSource)||(va.inspectSource=function(e){return pI(e)});kc.exports=va.inspectSource});var st=a((iW,Mc)=>{"use strict";var dI=A(),hI=C(),Rc=N(),mI=ot(),gI=H(),yI=pa(),_c=function(){},Ac=gI("Reflect","construct"),da=/^\s*(?:class|function)\b/,qI=dI(da.exec),bI=!da.test(_c),ut=function(r){if(!Rc(r))return!1;try{return Ac(_c,[],r),!0}catch{return!1}},Nc=function(r){if(!Rc(r))return!1;switch(mI(r)){case"AsyncFunction":case"GeneratorFunction":case"AsyncGeneratorFunction":return!1}try{return bI||!!qI(da,yI(r))}catch{return!0}};Nc.sham=!0;Mc.exports=!Ac||hI(function(){var e;return ut(ut.call)||!ut(Object)||!ut(function(){e=!0})||e})?Nc:ut});var Lc=a((aW,jc)=>{"use strict";var xI=Math.ceil,SI=Math.floor;jc.exports=Math.trunc||function(r){var t=+r;return(t>0?SI:xI)(t)}});var pn=a((oW,$c)=>{"use strict";var wI=Lc();$c.exports=function(e){var r=+e;return r!==r||r===0?0:wI(r)}});var ha=a((uW,Fc)=>{"use strict";var EI=pn(),TI=Math.max,PI=Math.min;Fc.exports=function(e,r){var t=EI(e);return t<0?TI(t+r,0):PI(t,r)}});var ma=a((sW,Dc)=>{"use strict";var OI=pn(),II=Math.min;Dc.exports=function(e){var r=OI(e);return r>0?II(r,9007199254740991):0}});var se=a((lW,Bc)=>{"use strict";var CI=ma();Bc.exports=function(e){return CI(e.length)}});var _r=a((cW,Gc)=>{"use strict";var kI=G(),RI=ee(),_I=Ge();Gc.exports=function(e,r,t){kI?RI.f(e,r,_I(0,t)):e[r]=t}});var Ar=a((fW,Hc)=>{"use strict";var AI=G(),NI=Te(),MI=TypeError,jI=Object.getOwnPropertyDescriptor,LI=AI&&!function(){if(this!==void 0)return!0;try{Object.defineProperty([],"length",{writable:!1}).length=1}catch(e){return e instanceof TypeError}}();Hc.exports=LI?function(e,r){if(NI(e)&&!jI(e,"length").writable)throw new MI("Cannot set read only .length");return e.length=r}:function(e,r){return e.length=r}});var lt=a((vW,Wc)=>{"use strict";var $I=C(),FI=_(),DI=Pr(),BI=FI("species");Wc.exports=function(e){return DI>=51||!$I(function(){var r=[],t=r.constructor={};return t[BI]=function(){return{foo:1}},r[e](Boolean).foo!==1})}});var or=a((pW,Uc)=>{"use strict";var GI=A();Uc.exports=GI([].slice)});var Yc=a(()=>{"use strict";var HI=q(),Kc=Te(),WI=st(),UI=L(),Vc=ha(),KI=se(),VI=Ee(),YI=_r(),zI=Ar(),QI=_(),JI=lt(),XI=or(),ZI=JI("slice"),eC=QI("species"),ga=Array,rC=Math.max;HI({target:"Array",proto:!0,forced:!ZI},{slice:function(r,t){var n=VI(this),i=KI(n),o=Vc(r,i),u=Vc(t===void 0?i:t,i),l,s,c;if(Kc(n)&&(l=n.constructor,WI(l)&&(l===ga||Kc(l.prototype))?l=void 0:UI(l)&&(l=l[eC],l===null&&(l=void 0)),l===ga||l===void 0))return XI(n,o,u);for(s=new(l===void 0?ga:l)(rC(u-o,0)),c=0;o<u;o++,c++)o in n&&YI(s,c,n[o]);return zI(s,c),s}})});var ae=a((mW,zc)=>{"use strict";var tC=R(),nC=K();zc.exports=function(e,r){var t=nC[e+"Prototype"],n=t&&t[r];if(n)return n;var i=tC[e],o=i&&i.prototype;return o&&o[r]}});var Jc=a((gW,Qc)=>{"use strict";Yc();var iC=ae();Qc.exports=iC("Array","slice")});var Zc=a((yW,Xc)=>{"use strict";var aC=B(),oC=Jc(),ya=Array.prototype;Xc.exports=function(e){var r=e.slice;return e===ya||aC(ya,e)&&r===ya.slice?oC:r}});var rf=a((qW,ef)=>{"use strict";var uC=Zc();ef.exports=uC});var nf=a((bW,tf)=>{"use strict";var sC=rf();tf.exports=sC});var of=a((xW,af)=>{"use strict";var lC=nf();af.exports=lC});var qa=a((SW,uf)=>{"use strict";uf.exports=of()});var Nr=a((wW,sf)=>{sf.exports=qa()});var We=a((EW,lf)=>{"use strict";var cC=ot(),fC=String;lf.exports=function(e){if(cC(e)==="Symbol")throw new TypeError("Cannot convert a Symbol value to a string");return fC(e)}});var pf=a((TW,vf)=>{"use strict";var ba=A(),vC=pn(),pC=We(),dC=nr(),hC=ba("".charAt),cf=ba("".charCodeAt),mC=ba("".slice),ff=function(e){return function(r,t){var n=pC(dC(r)),i=vC(t),o=n.length,u,l;return i<0||i>=o?e?"":void 0:(u=cf(n,i),u<55296||u>56319||i+1===o||(l=cf(n,i+1))<56320||l>57343?e?hC(n,i):u:e?mC(n,i,i+2):(u-55296<<10)+(l-56320)+65536)}};vf.exports={codeAt:ff(!1),charAt:ff(!0)}});var mf=a((PW,hf)=>{"use strict";var gC=R(),yC=N(),df=gC.WeakMap;hf.exports=yC(df)&&/native code/.test(String(df))});var ct=a((OW,yf)=>{"use strict";var qC=ar(),bC=Ir(),gf=qC("keys");yf.exports=function(e){return gf[e]||(gf[e]=bC(e))}});var Mr=a((IW,qf)=>{"use strict";qf.exports={}});var Ue=a((CW,Sf)=>{"use strict";var xC=mf(),xf=R(),SC=L(),wC=xe(),xa=W(),Sa=tt(),EC=ct(),TC=Mr(),bf="Object already initialized",wa=xf.TypeError,PC=xf.WeakMap,dn,ft,hn,OC=function(e){return hn(e)?ft(e):dn(e,{})},IC=function(e){return function(r){var t;if(!SC(r)||(t=ft(r)).type!==e)throw new wa("Incompatible receiver, "+e+" required");return t}};xC||Sa.state?(de=Sa.state||(Sa.state=new PC),de.get=de.get,de.has=de.has,de.set=de.set,dn=function(e,r){if(de.has(e))throw new wa(bf);return r.facade=e,de.set(e,r),r},ft=function(e){return de.get(e)||{}},hn=function(e){return de.has(e)}):(ur=EC("state"),TC[ur]=!0,dn=function(e,r){if(xa(e,ur))throw new wa(bf);return r.facade=e,wC(e,ur,r),r},ft=function(e){return xa(e,ur)?e[ur]:{}},hn=function(e){return xa(e,ur)});var de,ur;Sf.exports={set:dn,get:ft,has:hn,enforce:OC,getterFor:IC}});var Tf=a((kW,Ef)=>{"use strict";var Ea=G(),CC=W(),wf=Function.prototype,kC=Ea&&Object.getOwnPropertyDescriptor,Ta=CC(wf,"name"),RC=Ta&&function(){}.name==="something",_C=Ta&&(!Ea||Ea&&kC(wf,"name").configurable);Ef.exports={EXISTS:Ta,PROPER:RC,CONFIGURABLE:_C}});var Pa=a((RW,Of)=>{"use strict";var AC=Ee(),NC=ha(),MC=se(),Pf=function(e){return function(r,t,n){var i=AC(r),o=MC(i);if(o===0)return!e&&-1;var u=NC(n,o),l;if(e&&t!==t){for(;o>u;)if(l=i[u++],l!==l)return!0}else for(;o>u;u++)if((e||u in i)&&i[u]===t)return e||u||0;return!e&&-1}};Of.exports={includes:Pf(!0),indexOf:Pf(!1)}});var Ia=a((_W,Cf)=>{"use strict";var jC=A(),Oa=W(),LC=Ee(),$C=Pa().indexOf,FC=Mr(),If=jC([].push);Cf.exports=function(e,r){var t=LC(e),n=0,i=[],o;for(o in t)!Oa(FC,o)&&Oa(t,o)&&If(i,o);for(;r.length>n;)Oa(t,o=r[n++])&&(~$C(i,o)||If(i,o));return i}});var mn=a((AW,kf)=>{"use strict";kf.exports=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"]});var gn=a((NW,Rf)=>{"use strict";var DC=Ia(),BC=mn();Rf.exports=Object.keys||function(r){return DC(r,BC)}});var Ca=a(_f=>{"use strict";var GC=G(),HC=ua(),WC=ee(),UC=Q(),KC=Ee(),VC=gn();_f.f=GC&&!HC?Object.defineProperties:function(r,t){UC(r);for(var n=KC(t),i=VC(t),o=i.length,u=0,l;o>u;)WC.f(r,l=i[u++],n[l]);return r}});var ka=a((jW,Af)=>{"use strict";var YC=H();Af.exports=YC("document","documentElement")});var Ke=a((LW,Df)=>{"use strict";var zC=Q(),QC=Ca(),Nf=mn(),JC=Mr(),XC=ka(),ZC=ln(),ek=ct(),Mf=">",jf="<",_a="prototype",Aa="script",$f=ek("IE_PROTO"),Ra=function(){},Ff=function(e){return jf+Aa+Mf+e+jf+"/"+Aa+Mf},Lf=function(e){e.write(Ff("")),e.close();var r=e.parentWindow.Object;return e=null,r},rk=function(){var e=ZC("iframe"),r="java"+Aa+":",t;return e.style.display="none",XC.appendChild(e),e.src=String(r),t=e.contentWindow.document,t.open(),t.write(Ff("document.F=Object")),t.close(),t.F},yn,qn=function(){try{yn=new ActiveXObject("htmlfile")}catch{}qn=typeof document<"u"?document.domain&&yn?Lf(yn):rk():Lf(yn);for(var e=Nf.length;e--;)delete qn[_a][Nf[e]];return qn()};JC[$f]=!0;Df.exports=Object.create||function(r,t){var n;return r!==null?(Ra[_a]=zC(r),n=new Ra,Ra[_a]=null,n[$f]=r):n=qn(),t===void 0?n:QC.f(n,t)}});var Na=a(($W,Bf)=>{"use strict";var tk=C();Bf.exports=!tk(function(){function e(){}return e.prototype.constructor=null,Object.getPrototypeOf(new e)!==e.prototype})});var vt=a((FW,Hf)=>{"use strict";var nk=W(),ik=N(),ak=Z(),ok=ct(),uk=Na(),Gf=ok("IE_PROTO"),Ma=Object,sk=Ma.prototype;Hf.exports=uk?Ma.getPrototypeOf:function(e){var r=ak(e);if(nk(r,Gf))return r[Gf];var t=r.constructor;return ik(t)&&r instanceof t?t.prototype:r instanceof Ma?sk:null}});var Pe=a((DW,Wf)=>{"use strict";var lk=xe();Wf.exports=function(e,r,t,n){return n&&n.enumerable?e[r]=t:lk(e,r,t),e}});var Fa=a((BW,Vf)=>{"use strict";var ck=C(),fk=N(),vk=L(),pk=Ke(),Uf=vt(),dk=Pe(),hk=_(),mk=J(),$a=hk("iterator"),Kf=!1,Oe,ja,La;[].keys&&(La=[].keys(),"next"in La?(ja=Uf(Uf(La)),ja!==Object.prototype&&(Oe=ja)):Kf=!0);var gk=!vk(Oe)||ck(function(){var e={};return Oe[$a].call(e)!==e});gk?Oe={}:mk&&(Oe=pk(Oe));fk(Oe[$a])||dk(Oe,$a,function(){return this});Vf.exports={IteratorPrototype:Oe,BUGGY_SAFARI_ITERATORS:Kf}});var zf=a((GW,Yf)=>{"use strict";var yk=fn(),qk=ot();Yf.exports=yk?{}.toString:function(){return"[object "+qk(this)+"]"}});var Ie=a((HW,Jf)=>{"use strict";var bk=fn(),xk=ee().f,Sk=xe(),wk=W(),Ek=zf(),Tk=_(),Qf=Tk("toStringTag");Jf.exports=function(e,r,t,n){var i=t?e:e&&e.prototype;i&&(wk(i,Qf)||xk(i,Qf,{configurable:!0,value:r}),n&&!bk&&Sk(i,"toString",Ek))}});var sr=a((WW,Xf)=>{"use strict";Xf.exports={}});var ev=a((UW,Zf)=>{"use strict";var Pk=Fa().IteratorPrototype,Ok=Ke(),Ik=Ge(),Ck=Ie(),kk=sr(),Rk=function(){return this};Zf.exports=function(e,r,t,n){var i=r+" Iterator";return e.prototype=Ok(Pk,{next:Ik(+!n,t)}),Ck(e,i,!1,!0),kk[i]=Rk,e}});var tv=a((KW,rv)=>{"use strict";var _k=A(),Ak=F();rv.exports=function(e,r,t){try{return _k(Ak(Object.getOwnPropertyDescriptor(e,r)[t]))}catch{}}});var iv=a((VW,nv)=>{"use strict";var Nk=L();nv.exports=function(e){return Nk(e)||e===null}});var ov=a((YW,av)=>{"use strict";var Mk=iv(),jk=String,Lk=TypeError;av.exports=function(e){if(Mk(e))return e;throw new Lk("Can't set "+jk(e)+" as a prototype")}});var pt=a((zW,uv)=>{"use strict";var $k=tv(),Fk=L(),Dk=nr(),Bk=ov();uv.exports=Object.setPrototypeOf||("__proto__"in{}?function(){var e=!1,r={},t;try{t=$k(Object.prototype,"__proto__","set"),t(r,[]),e=r instanceof Array}catch{}return function(i,o){return Dk(i),Bk(o),Fk(i)&&(e?t(i,o):i.__proto__=o),i}}():void 0)});var Sn=a((QW,gv)=>{"use strict";var Gk=q(),Hk=D(),bn=J(),hv=Tf(),Wk=N(),Uk=ev(),sv=vt(),lv=pt(),Kk=Ie(),Vk=xe(),Da=Pe(),Yk=_(),cv=sr(),mv=Fa(),zk=hv.PROPER,Qk=hv.CONFIGURABLE,fv=mv.IteratorPrototype,xn=mv.BUGGY_SAFARI_ITERATORS,dt=Yk("iterator"),vv="keys",ht="values",pv="entries",dv=function(){return this};gv.exports=function(e,r,t,n,i,o,u){Uk(t,r,n);var l=function(b){if(b===i&&v)return v;if(!xn&&b&&b in f)return f[b];switch(b){case vv:return function(){return new t(this,b)};case ht:return function(){return new t(this,b)};case pv:return function(){return new t(this,b)}}return function(){return new t(this)}},s=r+" Iterator",c=!1,f=e.prototype,p=f[dt]||f["@@iterator"]||i&&f[i],v=!xn&&p||l(i),d=r==="Array"&&f.entries||p,h,m,g;if(d&&(h=sv(d.call(new e)),h!==Object.prototype&&h.next&&(!bn&&sv(h)!==fv&&(lv?lv(h,fv):Wk(h[dt])||Da(h,dt,dv)),Kk(h,s,!0,!0),bn&&(cv[s]=dv))),zk&&i===ht&&p&&p.name!==ht&&(!bn&&Qk?Vk(f,"name",ht):(c=!0,v=function(){return Hk(p,this)})),i)if(m={values:l(ht),keys:o?v:l(vv),entries:l(pv)},u)for(g in m)(xn||c||!(g in f))&&Da(f,g,m[g]);else Gk({target:r,proto:!0,forced:xn||c},m);return(!bn||u)&&f[dt]!==v&&Da(f,dt,v,{name:i}),cv[r]=v,m}});var wn=a((JW,yv)=>{"use strict";yv.exports=function(e,r){return{value:e,done:r}}});var lr=a(()=>{"use strict";var Jk=pf().charAt,Xk=We(),bv=Ue(),Zk=Sn(),qv=wn(),xv="String Iterator",eR=bv.set,rR=bv.getterFor(xv);Zk(String,"String",function(e){eR(this,{type:xv,string:Xk(e),index:0})},function(){var r=rR(this),t=r.string,n=r.index,i;return n>=t.length?qv(void 0,!0):(i=Jk(t,n),r.index+=i.length,qv(i,!1))})});var Ba=a((e5,wv)=>{"use strict";var tR=D(),Sv=Q(),nR=un();wv.exports=function(e,r,t){var n,i;Sv(e);try{if(n=nR(e,"return"),!n){if(r==="throw")throw t;return t}n=tR(n,e)}catch(o){i=!0,n=o}if(r==="throw")throw t;if(i)throw n;return Sv(n),t}});var Tv=a((r5,Ev)=>{"use strict";var iR=Q(),aR=Ba();Ev.exports=function(e,r,t,n){try{return n?r(iR(t)[0],t[1]):r(t)}catch(i){aR(e,"throw",i)}}});var Ga=a((t5,Pv)=>{"use strict";var oR=_(),uR=sr(),sR=oR("iterator"),lR=Array.prototype;Pv.exports=function(e){return e!==void 0&&(uR.Array===e||lR[sR]===e)}});var mt=a((n5,Iv)=>{"use strict";var cR=ot(),Ov=un(),fR=tr(),vR=sr(),pR=_(),dR=pR("iterator");Iv.exports=function(e){if(!fR(e))return Ov(e,dR)||Ov(e,"@@iterator")||vR[cR(e)]}});var En=a((i5,Cv)=>{"use strict";var hR=D(),mR=F(),gR=Q(),yR=He(),qR=mt(),bR=TypeError;Cv.exports=function(e,r){var t=arguments.length<2?qR(e):r;if(mR(t))return gR(hR(t,e));throw new bR(yR(e)+" is not iterable")}});var Av=a((a5,_v)=>{"use strict";var xR=V(),SR=D(),wR=Z(),ER=Tv(),TR=Ga(),PR=st(),OR=se(),kv=_r(),IR=Ar(),CR=En(),kR=mt(),Rv=Array;_v.exports=function(r){var t=wR(r),n=PR(this),i=arguments.length,o=i>1?arguments[1]:void 0,u=o!==void 0;u&&(o=xR(o,i>2?arguments[2]:void 0));var l=kR(t),s=0,c,f,p,v,d,h;if(l&&!(this===Rv&&TR(l)))for(f=n?new this:[],v=CR(t,l),d=v.next;!(p=SR(d,v)).done;s++)h=u?ER(v,o,[p.value,s],!0):p.value,kv(f,s,h);else for(c=OR(t),f=n?new this(c):Rv(c);c>s;s++)h=u?o(t[s],s):t[s],kv(f,s,h);return IR(f,s),f}});var Wa=a((o5,Lv)=>{"use strict";var RR=_(),Mv=RR("iterator"),jv=!1;try{Nv=0,Ha={next:function(){return{done:!!Nv++}},return:function(){jv=!0}},Ha[Mv]=function(){return this},Array.from(Ha,function(){throw 2})}catch{}var Nv,Ha;Lv.exports=function(e,r){try{if(!r&&!jv)return!1}catch{return!1}var t=!1;try{var n={};n[Mv]=function(){return{next:function(){return{done:t=!0}}}},e(n)}catch{}return t}});var $v=a(()=>{"use strict";var _R=q(),AR=Av(),NR=Wa(),MR=!NR(function(e){Array.from(e)});_R({target:"Array",stat:!0,forced:MR},{from:AR})});var Dv=a((l5,Fv)=>{"use strict";lr();$v();var jR=K();Fv.exports=jR.Array.from});var Gv=a((c5,Bv)=>{"use strict";var LR=Dv();Bv.exports=LR});var Wv=a((f5,Hv)=>{"use strict";var $R=Gv();Hv.exports=$R});var Kv=a((v5,Uv)=>{"use strict";var FR=Wv();Uv.exports=FR});var Tn=a((p5,Vv)=>{"use strict";Vv.exports=Kv()});var Pn=a((d5,Yv)=>{Yv.exports=Tn()});var gt=a((h5,zv)=>{"use strict";var DR=TypeError,BR=9007199254740991;zv.exports=function(e){if(e>BR)throw DR("Maximum allowed index exceeded");return e}});var Zv=a((m5,Xv)=>{"use strict";var Qv=Te(),GR=st(),HR=L(),WR=_(),UR=WR("species"),Jv=Array;Xv.exports=function(e){var r;return Qv(e)&&(r=e.constructor,GR(r)&&(r===Jv||Qv(r.prototype))?r=void 0:HR(r)&&(r=r[UR],r===null&&(r=void 0))),r===void 0?Jv:r}});var On=a((g5,ep)=>{"use strict";var KR=Zv();ep.exports=function(e,r){return new(KR(e))(r===0?0:r)}});var Ua=a(()=>{"use strict";var VR=q(),YR=C(),zR=Te(),QR=L(),JR=Z(),XR=se(),rp=gt(),tp=_r(),ZR=Ar(),e_=On(),r_=lt(),t_=_(),n_=Pr(),np=t_("isConcatSpreadable"),i_=n_>=51||!YR(function(){var e=[];return e[np]=!1,e.concat()[0]!==e}),a_=function(e){if(!QR(e))return!1;var r=e[np];return r!==void 0?!!r:zR(e)},o_=!i_||!r_("concat");VR({target:"Array",proto:!0,arity:1,forced:o_},{concat:function(r){var t=JR(this),n=e_(t,0),i=0,o,u,l,s,c;for(o=-1,l=arguments.length;o<l;o++)if(c=o===-1?t:arguments[o],a_(c))for(s=XR(c),rp(i+s),u=0;u<s;u++,i++)u in c&&tp(n,i,c[u]);else rp(i+1),tp(n,i++,c);return ZR(n,i),n}})});var yt=a(()=>{});var qt=a(ip=>{"use strict";var u_=Ia(),s_=mn(),l_=s_.concat("length","prototype");ip.f=Object.getOwnPropertyNames||function(r){return u_(r,l_)}});var Ka=a((w5,up)=>{"use strict";var c_=be(),f_=Ee(),ap=qt().f,v_=or(),op=typeof window=="object"&&window&&Object.getOwnPropertyNames?Object.getOwnPropertyNames(window):[],p_=function(e){try{return ap(e)}catch{return v_(op)}};up.exports.f=function(r){return op&&c_(r)==="Window"?p_(r):ap(f_(r))}});var In=a(sp=>{"use strict";sp.f=Object.getOwnPropertySymbols});var Cn=a((T5,lp)=>{"use strict";var d_=ee();lp.exports=function(e,r,t){return d_.f(e,r,t)}});var jr=a(cp=>{"use strict";var h_=_();cp.f=h_});var M=a((O5,vp)=>{"use strict";var fp=K(),m_=W(),g_=jr(),y_=ee().f;vp.exports=function(e){var r=fp.Symbol||(fp.Symbol={});m_(r,e)||y_(r,e,{value:g_.f(e)})}});var Va=a((I5,pp)=>{"use strict";var q_=D(),b_=H(),x_=_(),S_=Pe();pp.exports=function(){var e=b_("Symbol"),r=e&&e.prototype,t=r&&r.valueOf,n=x_("toPrimitive");r&&!r[n]&&S_(r,n,function(i){return q_(t,this)},{arity:1})}});var bt=a((C5,hp)=>{"use strict";var w_=V(),E_=an(),T_=Z(),P_=se(),dp=On(),Ya=_r(),Ve=function(e){var r=e===1,t=e===2,n=e===3,i=e===4,o=e===6,u=e===7,l=e===5||o;return function(s,c,f){for(var p=T_(s),v=E_(p),d=P_(v),h=w_(c,f),m=0,g=0,b=r?dp(s,d):t||u?dp(s,0):void 0,x,k;d>m;m++)if((l||m in v)&&(x=v[m],k=h(x,m,p),e))if(r)Ya(b,m,k);else if(k)switch(e){case 3:return!0;case 5:return x;case 6:return m;case 2:Ya(b,g++,x)}else switch(e){case 4:return!1;case 7:Ya(b,g++,x)}return o?-1:n||i?i:b}};hp.exports={forEach:Ve(0),map:Ve(1),filter:Ve(2),some:Ve(3),every:Ve(4),find:Ve(5),findIndex:Ve(6),filterReject:Ve(7)}});var _p=a(()=>{"use strict";var kn=q(),wt=R(),no=D(),O_=A(),I_=J(),Lr=G(),$r=ir(),C_=C(),U=W(),k_=B(),Xa=Q(),Rn=Ee(),io=sn(),R_=We(),Za=Ge(),Fr=Ke(),yp=gn(),__=qt(),qp=Ka(),A_=In(),bp=nt(),xp=ee(),N_=Ca(),Sp=Yi(),za=Pe(),M_=Cn(),ao=ar(),j_=ct(),wp=Mr(),mp=Ir(),L_=_(),$_=jr(),F_=M(),D_=Va(),B_=Ie(),Ep=Ue(),_n=bt().forEach,re=j_("hidden"),An="Symbol",St="prototype",G_=Ep.set,gp=Ep.getterFor(An),le=Object[St],cr=wt.Symbol,xt=cr&&cr[St],H_=wt.RangeError,W_=wt.TypeError,Qa=wt.QObject,Tp=bp.f,fr=xp.f,Pp=qp.f,U_=Sp.f,Op=O_([].push),Ce=ao("symbols"),Et=ao("op-symbols"),K_=ao("wks"),eo=!Qa||!Qa[St]||!Qa[St].findChild,Ip=function(e,r,t){var n=Tp(le,r);n&&delete le[r],fr(e,r,t),n&&e!==le&&fr(le,r,n)},ro=Lr&&C_(function(){return Fr(fr({},"a",{get:function(){return fr(this,"a",{value:7}).a}})).a!==7})?Ip:fr,Ja=function(e,r){var t=Ce[e]=Fr(xt);return G_(t,{type:An,tag:e,description:r}),Lr||(t.description=r),t},Nn=function(r,t,n){r===le&&Nn(Et,t,n),Xa(r);var i=io(t);return Xa(n),U(Ce,i)?(n.enumerable?(U(r,re)&&r[re][i]&&(r[re][i]=!1),n=Fr(n,{enumerable:Za(0,!1)})):(U(r,re)||fr(r,re,Za(1,Fr(null))),r[re][i]=!0),ro(r,i,n)):fr(r,i,n)},oo=function(r,t){Xa(r);var n=Rn(t),i=yp(n).concat(Rp(n));return _n(i,function(o){(!Lr||no(to,n,o))&&Nn(r,o,n[o])}),r},V_=function(r,t){return t===void 0?Fr(r):oo(Fr(r),t)},to=function(r){var t=io(r),n=no(U_,this,t);return this===le&&U(Ce,t)&&!U(Et,t)?!1:n||!U(this,t)||!U(Ce,t)||U(this,re)&&this[re][t]?n:!0},Cp=function(r,t){var n=Rn(r),i=io(t);if(!(n===le&&U(Ce,i)&&!U(Et,i))){var o=Tp(n,i);return o&&U(Ce,i)&&!(U(n,re)&&n[re][i])&&(o.enumerable=!0),o}},kp=function(r){var t=Pp(Rn(r)),n=[];return _n(t,function(i){!U(Ce,i)&&!U(wp,i)&&Op(n,i)}),n},Rp=function(e){var r=e===le,t=Pp(r?Et:Rn(e)),n=[];return _n(t,function(i){U(Ce,i)&&(!r||U(le,i))&&Op(n,Ce[i])}),n};$r||(cr=function(){if(k_(xt,this))throw new W_("Symbol is not a constructor");var r=!arguments.length||arguments[0]===void 0?void 0:R_(arguments[0]),t=mp(r),n=function(i){var o=this===void 0?wt:this;o===le&&no(n,Et,i),U(o,re)&&U(o[re],t)&&(o[re][t]=!1);var u=Za(1,i);try{ro(o,t,u)}catch(l){if(!(l instanceof H_))throw l;Ip(o,t,u)}};return Lr&&eo&&ro(le,t,{configurable:!0,set:n}),Ja(t,r)},xt=cr[St],za(xt,"toString",function(){return gp(this).tag}),za(cr,"withoutSetter",function(e){return Ja(mp(e),e)}),Sp.f=to,xp.f=Nn,N_.f=oo,bp.f=Cp,__.f=qp.f=kp,A_.f=Rp,$_.f=function(e){return Ja(L_(e),e)},Lr&&(M_(xt,"description",{configurable:!0,get:function(){return gp(this).description}}),I_||za(le,"propertyIsEnumerable",to,{unsafe:!0})));kn({global:!0,constructor:!0,wrap:!0,forced:!$r,sham:!$r},{Symbol:cr});_n(yp(K_),function(e){F_(e)});kn({target:An,stat:!0,forced:!$r},{useSetter:function(){eo=!0},useSimple:function(){eo=!1}});kn({target:"Object",stat:!0,forced:!$r,sham:!Lr},{create:V_,defineProperty:Nn,defineProperties:oo,getOwnPropertyDescriptor:Cp});kn({target:"Object",stat:!0,forced:!$r},{getOwnPropertyNames:kp});D_();B_(cr,An);wp[re]=!0});var uo=a((_5,Ap)=>{"use strict";var Y_=ir();Ap.exports=Y_&&!!Symbol.for&&!!Symbol.keyFor});var Mp=a(()=>{"use strict";var z_=q(),Q_=H(),J_=W(),X_=We(),Np=ar(),Z_=uo(),so=Np("string-to-symbol-registry"),eA=Np("symbol-to-string-registry");z_({target:"Symbol",stat:!0,forced:!Z_},{for:function(e){var r=X_(e);if(J_(so,r))return so[r];var t=Q_("Symbol")(r);return so[r]=t,eA[t]=r,t}})});var Lp=a(()=>{"use strict";var rA=q(),tA=W(),nA=Or(),iA=He(),aA=ar(),oA=uo(),jp=aA("symbol-to-string-registry");rA({target:"Symbol",stat:!0,forced:!oA},{keyFor:function(r){if(!nA(r))throw new TypeError(iA(r)+" is not a symbol");if(tA(jp,r))return jp[r]}})});var Fp=a((L5,$p)=>{"use strict";var uA=L(),sA=Ue().get;$p.exports=function(r){if(!uA(r))return!1;var t=sA(r);return!!t&&t.type==="RawJSON"}});var Wp=a(($5,Hp)=>{"use strict";var lo=A(),lA=W(),Mn=SyntaxError,cA=parseInt,fA=String.fromCharCode,vA=lo("".charAt),Dp=lo("".slice),Bp=lo(/./.exec),Gp={'\\"':'"',"\\\\":"\\","\\/":"/","\\b":"\b","\\f":"\f","\\n":`
`,"\\r":"\r","\\t":"	"},pA=/^[\da-f]{4}$/i,dA=/^[\u0000-\u001F]$/;Hp.exports=function(e,r){for(var t=!0,n="";r<e.length;){var i=vA(e,r);if(i==="\\"){var o=Dp(e,r,r+2);if(lA(Gp,o))n+=Gp[o],r+=2;else if(o==="\\u"){r+=2;var u=Dp(e,r,r+4);if(!Bp(pA,u))throw new Mn("Bad Unicode escape at: "+r);n+=fA(cA(u,16)),r+=4}else throw new Mn('Unknown escape sequence: "'+o+'"')}else if(i==='"'){t=!1,r++;break}else{if(Bp(dA,i))throw new Mn("Bad control character in string literal at: "+r);n+=i,r++}}if(t)throw new Mn("Unterminated string at: "+r);return{value:n,end:r}}});var Kp=a((F5,Up)=>{"use strict";var hA=C();Up.exports=!hA(function(){var e="9007199254740993",r=JSON.rawJSON(e);return!JSON.isRawJSON(r)||JSON.stringify(r)!==e})});var od=a(()=>{"use strict";var mA=q(),ed=H(),gA=Er(),rd=D(),vr=A(),td=C(),Vp=Te(),Ln=N(),yA=Fp(),Yp=Or(),zp=be(),qA=We(),bA=or(),xA=Wp(),SA=Ir(),wA=ir(),co=Kp(),nd=String,Ye=ed("JSON","stringify"),jn=vr(/./.exec),vo=vr("".charAt),EA=vr("".charCodeAt),TA=vr("".replace),fo=vr("".slice),po=vr([].push),PA=vr(1.1.toString),OA=/[\uD800-\uDFFF]/g,Qp=/^[\uD800-\uDBFF]$/,Jp=/^[\uDC00-\uDFFF]$/,ho=SA(),Xp=ho.length,id=!wA||td(function(){var e=ed("Symbol")("stringify detection");return Ye([e])!=="[null]"||Ye({a:e})!=="{}"||Ye(Object(e))!=="{}"}),Zp=td(function(){return Ye("\uDF06\uD834")!=='"\\udf06\\ud834"'||Ye("\uDEAD")!=='"\\udead"'}),IA=id?function(e,r){var t=bA(arguments),n=ad(r);if(!(!Ln(n)&&(e===void 0||Yp(e))))return t[1]=function(i,o){if(Ln(n)&&(o=rd(n,this,nd(i),o)),!Yp(o))return o},gA(Ye,null,t)}:Ye,CA=function(e,r,t){var n=vo(t,r-1),i=vo(t,r+1);return jn(Qp,e)&&!jn(Jp,i)||jn(Jp,e)&&!jn(Qp,n)?"\\u"+PA(EA(e,0),16):e},ad=function(e){if(Ln(e))return e;if(Vp(e)){for(var r=e.length,t=[],n=0;n<r;n++){var i=e[n];typeof i=="string"?po(t,i):(typeof i=="number"||zp(i)==="Number"||zp(i)==="String")&&po(t,qA(i))}var o=t.length,u=!0;return function(l,s){if(u)return u=!1,s;if(Vp(this))return s;for(var c=0;c<o;c++)if(t[c]===l)return s}}};Ye&&mA({target:"JSON",stat:!0,arity:3,forced:id||Zp||!co},{stringify:function(r,t,n){var i=ad(t),o=[],u=IA(r,function(d,h){var m=Ln(i)?rd(i,this,nd(d),h):h;return!co&&yA(m)?ho+(po(o,m.rawJSON)-1):m},n);if(typeof u!="string"||(Zp&&(u=TA(u,OA,CA)),co))return u;for(var l="",s=u.length,c=0;c<s;c++){var f=vo(u,c);if(f==='"'){var p=xA(u,++c).end-1,v=fo(u,c,p);l+=fo(v,0,Xp)===ho?o[fo(v,Xp)]:'"'+v+'"',c=p}else l+=f}return l}})});var sd=a(()=>{"use strict";var kA=q(),RA=ir(),_A=C(),ud=In(),AA=Z(),NA=!RA||_A(function(){ud.f(1)});kA({target:"Object",stat:!0,forced:NA},{getOwnPropertySymbols:function(r){var t=ud.f;return t?t(AA(r)):[]}})});var ld=a(()=>{"use strict";_p();Mp();Lp();od();sd()});var mo=a(()=>{"use strict";var MA=M();MA("asyncDispose")});var go=a(()=>{"use strict";var jA=M();jA("asyncIterator")});var cd=a(()=>{});var yo=a(()=>{"use strict";var LA=M();LA("dispose")});var fd=a(()=>{"use strict";var $A=M();$A("hasInstance")});var vd=a(()=>{"use strict";var FA=M();FA("isConcatSpreadable")});var qo=a(()=>{"use strict";var DA=M();DA("iterator")});var pd=a(()=>{"use strict";var BA=M();BA("match")});var dd=a(()=>{"use strict";var GA=M();GA("matchAll")});var hd=a(()=>{"use strict";var HA=M();HA("replace")});var md=a(()=>{"use strict";var WA=M();WA("search")});var gd=a(()=>{"use strict";var UA=M();UA("species")});var yd=a(()=>{"use strict";var KA=M();KA("split")});var bo=a(()=>{"use strict";var VA=M(),YA=Va();VA("toPrimitive");YA()});var qd=a(()=>{"use strict";var zA=H(),QA=M(),JA=Ie();QA("toStringTag");JA(zA("Symbol"),"Symbol")});var bd=a(()=>{"use strict";var XA=M();XA("unscopables")});var xd=a(()=>{"use strict";var ZA=R(),e1=Ie();e1(ZA.JSON,"JSON",!0)});var Sd=a(()=>{});var wd=a(()=>{});var Td=a((kU,Ed)=>{"use strict";Ua();yt();ld();mo();go();cd();yo();fd();vd();qo();pd();dd();hd();md();gd();yd();bo();qd();bd();xd();Sd();wd();var r1=K();Ed.exports=r1.Symbol});var xo=a((RU,Pd)=>{"use strict";Pd.exports=function(){}});var pr=a((_U,Rd)=>{"use strict";var t1=Ee(),So=xo(),Od=sr(),Cd=Ue(),n1=ee().f,i1=Sn(),$n=wn(),a1=J(),o1=G(),kd="Array Iterator",u1=Cd.set,s1=Cd.getterFor(kd);Rd.exports=i1(Array,"Array",function(e,r){u1(this,{type:kd,target:t1(e),index:0,kind:r})},function(){var e=s1(this),r=e.target,t=e.index++;if(!r||t>=r.length)return e.target=null,$n(void 0,!0);switch(e.kind){case"keys":return $n(t,!1);case"values":return $n(r[t],!1)}return $n([t,r[t]],!1)},"values");var Id=Od.Arguments=Od.Array;So("keys");So("values");So("entries");if(!a1&&o1&&Id.name!=="values")try{n1(Id,"name",{value:"values"})}catch{}});var Ad=a((AU,_d)=>{"use strict";_d.exports={CSSRuleList:0,CSSStyleDeclaration:0,CSSValueList:0,ClientRectList:0,DOMRectList:0,DOMStringList:0,DOMTokenList:1,DataTransferItemList:0,FileList:0,HTMLAllCollection:0,HTMLCollection:0,HTMLFormElement:0,HTMLSelectElement:0,MediaList:0,MimeTypeArray:0,NamedNodeMap:0,NodeList:1,PaintRequestList:0,Plugin:0,PluginArray:0,SVGLengthList:0,SVGNumberList:0,SVGPathSegList:0,SVGPointList:0,SVGStringList:0,SVGTransformList:0,SourceBufferList:0,StyleSheetList:0,TextTrackCueList:0,TextTrackList:0,TouchList:0}});var dr=a(()=>{"use strict";pr();var l1=Ad(),c1=R(),f1=Ie(),Nd=sr();for(Fn in l1)f1(c1[Fn],Fn),Nd[Fn]=Nd.Array;var Fn});var jd=a((jU,Md)=>{"use strict";var v1=Td();dr();Md.exports=v1});var Fd=a(()=>{"use strict";var p1=_(),d1=ee().f,Ld=p1("metadata"),$d=Function.prototype;$d[Ld]===void 0&&d1($d,Ld,{value:null})});var Dd=a(()=>{"use strict";mo()});var Bd=a(()=>{"use strict";yo()});var Gd=a(()=>{"use strict";var h1=M();h1("metadata")});var Wd=a((UU,Hd)=>{"use strict";var m1=jd();Fd();Dd();Bd();Gd();Hd.exports=m1});var Eo=a((KU,Ud)=>{"use strict";var g1=H(),y1=A(),wo=g1("Symbol"),q1=wo.keyFor,b1=y1(wo.prototype.valueOf);Ud.exports=wo.isRegisteredSymbol||function(r){try{return q1(b1(r))!==void 0}catch{return!1}}});var Kd=a(()=>{"use strict";var x1=q(),S1=Eo();x1({target:"Symbol",stat:!0},{isRegisteredSymbol:S1})});var Oo=a((zU,Xd)=>{"use strict";var w1=ar(),Qd=H(),E1=A(),T1=Or(),P1=_(),Bn=Qd("Symbol"),Vd=Bn.isWellKnownSymbol,Jd=Qd("Object","getOwnPropertyNames"),O1=E1(Bn.prototype.valueOf),Yd=w1("wks");for(Dn=0,To=Jd(Bn),zd=To.length;Dn<zd;Dn++)try{Po=To[Dn],T1(Bn[Po])&&P1(Po)}catch{}var Po,Dn,To,zd;Xd.exports=function(r){if(Vd&&Vd(r))return!0;try{for(var t=O1(r),n=0,i=Jd(Yd),o=i.length;n<o;n++)if(Yd[i[n]]==t)return!0}catch{}return!1}});var Zd=a(()=>{"use strict";var I1=q(),C1=Oo();I1({target:"Symbol",stat:!0,forced:!0},{isWellKnownSymbol:C1})});var eh=a(()=>{"use strict";var k1=M();k1("customMatcher")});var rh=a(()=>{"use strict";var R1=M();R1("observable")});var th=a(()=>{"use strict";var _1=q(),A1=Eo();_1({target:"Symbol",stat:!0,name:"isRegisteredSymbol"},{isRegistered:A1})});var nh=a(()=>{"use strict";var N1=q(),M1=Oo();N1({target:"Symbol",stat:!0,name:"isWellKnownSymbol",forced:!0},{isWellKnown:M1})});var ih=a(()=>{"use strict";var j1=M();j1("matcher")});var ah=a(()=>{"use strict";var L1=M();L1("metadataKey")});var oh=a(()=>{"use strict";var $1=M();$1("patternMatch")});var uh=a(()=>{"use strict";var F1=M();F1("replaceAll")});var lh=a((dK,sh)=>{"use strict";var D1=Wd();Kd();Zd();eh();rh();th();nh();ih();ah();oh();uh();sh.exports=D1});var he=a((hK,ch)=>{"use strict";ch.exports=lh()});var Gn=a((mK,fh)=>{fh.exports=he()});var ph=a((gK,vh)=>{"use strict";pr();lr();var B1=mt();vh.exports=B1});var hh=a((yK,dh)=>{"use strict";var G1=ph();dr();dh.exports=G1});var gh=a((qK,mh)=>{"use strict";var H1=hh();mh.exports=H1});var qh=a((bK,yh)=>{"use strict";var W1=gh();yh.exports=W1});var Hn=a((xK,bh)=>{"use strict";bh.exports=qh()});var Wn=a((SK,xh)=>{xh.exports=Hn()});var wh=a((wK,Sh)=>{"use strict";pr();lr();var U1=En();Sh.exports=U1});var Th=a((EK,Eh)=>{"use strict";var K1=wh();dr();Eh.exports=K1});var Oh=a((TK,Ph)=>{"use strict";var V1=Th();Ph.exports=V1});var Ch=a((PK,Ih)=>{"use strict";var Y1=Oh();Ih.exports=Y1});var Rh=a((OK,kh)=>{"use strict";kh.exports=Ch()});var Un=a((IK,_h)=>{_h.exports=Rh()});var Nh=a((CK,Ah)=>{"use strict";var z1=H(),Q1=A(),J1=qt(),X1=In(),Z1=Q(),eN=Q1([].concat);Ah.exports=z1("Reflect","ownKeys")||function(r){var t=J1.f(Z1(r)),n=X1.f;return n?eN(t,n(r)):t}});var Lh=a((kK,jh)=>{"use strict";var Mh=W(),rN=Nh(),tN=nt(),nN=ee();jh.exports=function(e,r,t){for(var n=rN(r),i=nN.f,o=tN.f,u=0;u<n.length;u++){var l=n[u];!Mh(e,l)&&!(t&&Mh(t,l))&&i(e,l,o(r,l))}}});var Fh=a((RK,$h)=>{"use strict";var iN=L(),aN=xe();$h.exports=function(e,r){iN(r)&&"cause"in r&&aN(e,"cause",r.cause)}});var Hh=a((_K,Gh)=>{"use strict";var oN=A(),Dh=Error,uN=oN("".replace),sN=function(e){return String(new Dh(e).stack)}("zxcasd"),Bh=/\n\s*at [^:]*:[^\n]*/,lN=Bh.test(sN);Gh.exports=function(e,r){if(lN&&typeof e=="string"&&!Dh.prepareStackTrace)for(;r--;)e=uN(e,Bh,"");return e}});var Uh=a((AK,Wh)=>{"use strict";var cN=C(),fN=Ge();Wh.exports=!cN(function(){var e=new Error("a");return"stack"in e?(Object.defineProperty(e,"stack",fN(1,7)),e.stack!==7):!0})});var Yh=a((NK,Vh)=>{"use strict";var vN=xe(),pN=Hh(),dN=Uh(),Kh=Error.captureStackTrace;Vh.exports=function(e,r,t,n){dN&&(Kh?Kh(e,r):vN(e,"stack",pN(t,n)))}});var ce=a((MK,Xh)=>{"use strict";var hN=V(),mN=D(),gN=Q(),yN=He(),qN=Ga(),bN=se(),zh=B(),xN=En(),SN=mt(),Qh=Ba(),wN=TypeError,Kn=function(e,r){this.stopped=e,this.result=r},Jh=Kn.prototype;Xh.exports=function(e,r,t){var n=t&&t.that,i=!!(t&&t.AS_ENTRIES),o=!!(t&&t.IS_RECORD),u=!!(t&&t.IS_ITERATOR),l=!!(t&&t.INTERRUPTED),s=hN(r,n),c,f,p,v,d,h,m,g=function(x){return c&&Qh(c,"normal"),new Kn(!0,x)},b=function(x){return i?(gN(x),l?s(x[0],x[1],g):s(x[0],x[1])):l?s(x,g):s(x)};if(o)c=e.iterator;else if(u)c=e;else{if(f=SN(e),!f)throw new wN(yN(e)+" is not iterable");if(qN(f)){for(p=0,v=bN(e);v>p;p++)if(d=b(e[p]),d&&zh(Jh,d))return d;return new Kn(!1)}c=xN(e,f)}for(h=o?e.next:c.next;!(m=mN(h,c)).done;){try{d=b(m.value)}catch(x){Qh(c,"throw",x)}if(typeof d=="object"&&d&&zh(Jh,d))return d}return new Kn(!1)}});var em=a((jK,Zh)=>{"use strict";var EN=We();Zh.exports=function(e,r){return e===void 0?arguments.length<2?"":r:EN(e)}});var tm=a(()=>{"use strict";var TN=q(),PN=B(),ON=vt(),Vn=pt(),IN=Lh(),rm=Ke(),Io=xe(),Co=Ge(),CN=Fh(),kN=Yh(),RN=ce(),_N=em(),AN=_(),NN=AN("toStringTag"),Yn=Error,MN=[].push,Dr=function(r,t){var n=PN(ko,this),i;Vn?i=Vn(new Yn,n?ON(this):ko):(i=n?this:rm(ko),Io(i,NN,"Error")),t!==void 0&&Io(i,"message",_N(t)),kN(i,Dr,i.stack,1),arguments.length>2&&CN(i,arguments[2]);var o=[];return RN(r,MN,{that:o}),Io(i,"errors",o),i};Vn?Vn(Dr,Yn):IN(Dr,Yn,{name:!0});var ko=Dr.prototype=rm(Yn.prototype,{constructor:Co(1,Dr),message:Co(1,""),name:Co(1,"AggregateError")});TN({global:!0,constructor:!0,arity:2},{AggregateError:Dr})});var Ro=a(()=>{"use strict";tm()});var _o=a((BK,nm)=>{"use strict";var Tt=R(),jN=Tr(),LN=be(),zn=function(e){return jN.slice(0,e.length)===e};nm.exports=function(){return zn("Bun/")?"BUN":zn("Cloudflare-Workers")?"CLOUDFLARE":zn("Deno/")?"DENO":zn("Node.js/")?"NODE":Tt.Bun&&typeof Bun.version=="string"?"BUN":Tt.Deno&&typeof Deno.version=="object"?"DENO":LN(Tt.process)==="process"?"NODE":Tt.window&&Tt.document?"BROWSER":"REST"}()});var Pt=a((GK,im)=>{"use strict";var $N=_o();im.exports=$N==="NODE"});var Ao=a((HK,om)=>{"use strict";var FN=H(),DN=Cn(),BN=_(),GN=G(),am=BN("species");om.exports=function(e){var r=FN(e);GN&&r&&!r[am]&&DN(r,am,{configurable:!0,get:function(){return this}})}});var Qn=a((WK,um)=>{"use strict";var HN=B(),WN=TypeError;um.exports=function(e,r){if(HN(r,e))return e;throw new WN("Incorrect invocation")}});var No=a((UK,sm)=>{"use strict";var UN=st(),KN=He(),VN=TypeError;sm.exports=function(e){if(UN(e))return e;throw new VN(KN(e)+" is not a constructor")}});var Mo=a((KK,cm)=>{"use strict";var lm=Q(),YN=No(),zN=tr(),QN=_(),JN=QN("species");cm.exports=function(e,r){var t=lm(e).constructor,n;return t===void 0||zN(n=lm(t)[JN])?r:YN(n)}});var vm=a((VK,fm)=>{"use strict";var XN=TypeError;fm.exports=function(e,r){if(e<r)throw new XN("Not enough arguments");return e}});var jo=a((YK,pm)=>{"use strict";var ZN=Tr();pm.exports=/(?:ipad|iphone|ipod).*applewebkit/i.test(ZN)});var Uo=a((zK,Sm)=>{"use strict";var oe=R(),eM=Er(),rM=V(),dm=N(),tM=W(),xm=C(),hm=ka(),nM=or(),mm=ln(),iM=vm(),aM=jo(),oM=Pt(),Go=oe.setImmediate,Ho=oe.clearImmediate,uM=oe.process,Lo=oe.Dispatch,sM=oe.Function,gm=oe.MessageChannel,lM=oe.String,$o=0,Ot={},ym="onreadystatechange",It,hr,Fo,Do;xm(function(){It=oe.location});var Wo=function(e){if(tM(Ot,e)){var r=Ot[e];delete Ot[e],r()}},Bo=function(e){return function(){Wo(e)}},qm=function(e){Wo(e.data)},bm=function(e){oe.postMessage(lM(e),It.protocol+"//"+It.host)};(!Go||!Ho)&&(Go=function(r){iM(arguments.length,1);var t=dm(r)?r:sM(r),n=nM(arguments,1);return Ot[++$o]=function(){eM(t,void 0,n)},hr($o),$o},Ho=function(r){delete Ot[r]},oM?hr=function(e){uM.nextTick(Bo(e))}:Lo&&Lo.now?hr=function(e){Lo.now(Bo(e))}:gm&&!aM?(Fo=new gm,Do=Fo.port2,Fo.port1.onmessage=qm,hr=rM(Do.postMessage,Do)):oe.addEventListener&&dm(oe.postMessage)&&!oe.importScripts&&It&&It.protocol!=="file:"&&!xm(bm)?(hr=bm,oe.addEventListener("message",qm,!1)):ym in mm("script")?hr=function(e){hm.appendChild(mm("script"))[ym]=function(){hm.removeChild(this),Wo(e)}}:hr=function(e){setTimeout(Bo(e),0)});Sm.exports={set:Go,clear:Ho}});var Tm=a((QK,Em)=>{"use strict";var wm=R(),cM=G(),fM=Object.getOwnPropertyDescriptor;Em.exports=function(e){if(!cM)return wm[e];var r=fM(wm,e);return r&&r.value}});var Ko=a((JK,Om)=>{"use strict";var Pm=function(){this.head=null,this.tail=null};Pm.prototype={add:function(e){var r={item:e,next:null},t=this.tail;t?t.next=r:this.head=r,this.tail=r},get:function(){var e=this.head;if(e){var r=this.head=e.next;return r===null&&(this.tail=null),e.item}}};Om.exports=Pm});var Cm=a((XK,Im)=>{"use strict";var vM=Tr();Im.exports=/ipad|iphone|ipod/i.test(vM)&&typeof Pebble<"u"});var Rm=a((ZK,km)=>{"use strict";var pM=Tr();km.exports=/web0s(?!.*chrome)/i.test(pM)});var $m=a((e6,Lm)=>{"use strict";var Gr=R(),dM=Tm(),_m=V(),Vo=Uo().set,hM=Ko(),mM=jo(),gM=Cm(),yM=Rm(),Yo=Pt(),Am=Gr.MutationObserver||Gr.WebKitMutationObserver,Nm=Gr.document,Mm=Gr.process,Jn=Gr.Promise,Jo=dM("queueMicrotask"),Br,zo,Qo,Xn,jm;Jo||(Ct=new hM,kt=function(){var e,r;for(Yo&&(e=Mm.domain)&&e.exit();r=Ct.get();)try{r()}catch(t){throw Ct.head&&Br(),t}e&&e.enter()},!mM&&!Yo&&!yM&&Am&&Nm?(zo=!0,Qo=Nm.createTextNode(""),new Am(kt).observe(Qo,{characterData:!0}),Br=function(){Qo.data=zo=!zo}):!gM&&Jn&&Jn.resolve?(Xn=Jn.resolve(void 0),Xn.constructor=Jn,jm=_m(Xn.then,Xn),Br=function(){jm(kt)}):Yo?Br=function(){Mm.nextTick(kt)}:(Vo=_m(Vo,Gr),Br=function(){Vo(kt)}),Jo=function(e){Ct.head||Br(),Ct.add(e)});var Ct,kt;Lm.exports=Jo});var Dm=a((r6,Fm)=>{"use strict";Fm.exports=function(e,r){try{arguments.length===1?console.error(e):console.error(e,r)}catch{}}});var mr=a((t6,Bm)=>{"use strict";Bm.exports=function(e){try{return{error:!1,value:e()}}catch(r){return{error:!0,value:r}}}});var gr=a((n6,Gm)=>{"use strict";var qM=R();Gm.exports=qM.Promise});var Hr=a((i6,Km)=>{"use strict";var bM=R(),Rt=gr(),xM=N(),SM=oa(),wM=pa(),EM=_(),Hm=_o(),TM=J(),Xo=Pr(),Wm=Rt&&Rt.prototype,PM=EM("species"),Zo=!1,Um=xM(bM.PromiseRejectionEvent),OM=SM("Promise",function(){var e=wM(Rt),r=e!==String(Rt);if(!r&&Xo===66||TM&&!(Wm.catch&&Wm.finally))return!0;if(!Xo||Xo<51||!/native code/.test(e)){var t=new Rt(function(o){o(1)}),n=function(o){o(function(){},function(){})},i=t.constructor={};if(i[PM]=n,Zo=t.then(function(){})instanceof n,!Zo)return!0}return!r&&(Hm==="BROWSER"||Hm==="DENO")&&!Um});Km.exports={CONSTRUCTOR:OM,REJECTION_EVENT:Um,SUBCLASSING:Zo}});var Se=a((a6,Ym)=>{"use strict";var Vm=F(),IM=TypeError,CM=function(e){var r,t;this.promise=new e(function(n,i){if(r!==void 0||t!==void 0)throw new IM("Bad Promise constructor");r=n,t=i}),this.resolve=Vm(r),this.reject=Vm(t)};Ym.exports.f=function(e){return new CM(e)}});var dg=a(()=>{"use strict";var kM=q(),RM=J(),ti=Pt(),ze=R(),_M=K(),Vr=D(),zm=Pe(),Qm=pt(),AM=Ie(),NM=Ao(),MM=F(),ri=N(),jM=L(),LM=Qn(),$M=Mo(),rg=Uo().set,iu=$m(),FM=Dm(),DM=mr(),BM=Ko(),tg=Ue(),ni=gr(),au=Hr(),ng=Se(),ii="Promise",ig=au.CONSTRUCTOR,GM=au.REJECTION_EVENT,HM=au.SUBCLASSING,eu=tg.getterFor(ii),WM=tg.set,Wr=ni&&ni.prototype,yr=ni,Zn=Wr,ag=ze.TypeError,ru=ze.document,ou=ze.process,tu=ng.f,UM=tu,KM=!!(ru&&ru.createEvent&&ze.dispatchEvent),og="unhandledrejection",VM="rejectionhandled",Jm=0,ug=1,YM=2,uu=1,sg=2,ei,Xm,lg,Zm,cg=function(e){var r;return jM(e)&&ri(r=e.then)?r:!1},fg=function(e,r){var t=r.value,n=r.state===ug,i=n?e.ok:e.fail,o=e.resolve,u=e.reject,l=e.domain,s,c,f;try{i?(n||(r.rejection===sg&&QM(r),r.rejection=uu),i===!0?s=t:(l&&l.enter(),s=i(t),l&&(l.exit(),f=!0)),s===e.promise?u(new ag("Promise-chain cycle")):(c=cg(s))?Vr(c,s,o,u):o(s)):u(t)}catch(p){l&&!f&&l.exit(),u(p)}},vg=function(e,r){e.notified||(e.notified=!0,iu(function(){for(var t=e.reactions,n;n=t.get();)fg(n,e);e.notified=!1,r&&!e.rejection&&zM(e)}))},pg=function(e,r,t){var n,i;KM?(n=ru.createEvent("Event"),n.promise=r,n.reason=t,n.initEvent(e,!1,!0),ze.dispatchEvent(n)):n={promise:r,reason:t},!GM&&(i=ze["on"+e])?i(n):e===og&&FM("Unhandled promise rejection",t)},zM=function(e){Vr(rg,ze,function(){var r=e.facade,t=e.value,n=eg(e),i;if(n&&(i=DM(function(){ti?ou.emit("unhandledRejection",t,r):pg(og,r,t)}),e.rejection=ti||eg(e)?sg:uu,i.error))throw i.value})},eg=function(e){return e.rejection!==uu&&!e.parent},QM=function(e){Vr(rg,ze,function(){var r=e.facade;ti?ou.emit("rejectionHandled",r):pg(VM,r,e.value)})},Ur=function(e,r,t){return function(n){e(r,n,t)}},Kr=function(e,r,t){e.done||(e.done=!0,t&&(e=t),e.value=r,e.state=YM,vg(e,!0))},nu=function(e,r,t){if(!e.done){e.done=!0,t&&(e=t);try{if(e.facade===r)throw new ag("Promise can't be resolved itself");var n=cg(r);n?iu(function(){var i={done:!1};try{Vr(n,r,Ur(nu,i,e),Ur(Kr,i,e))}catch(o){Kr(i,o,e)}}):(e.value=r,e.state=ug,vg(e,!1))}catch(i){Kr({done:!1},i,e)}}};if(ig&&(yr=function(r){LM(this,Zn),MM(r),Vr(ei,this);var t=eu(this);try{r(Ur(nu,t),Ur(Kr,t))}catch(n){Kr(t,n)}},Zn=yr.prototype,ei=function(r){WM(this,{type:ii,done:!1,notified:!1,parent:!1,reactions:new BM,rejection:!1,state:Jm,value:null})},ei.prototype=zm(Zn,"then",function(r,t){var n=eu(this),i=tu($M(this,yr));return n.parent=!0,i.ok=ri(r)?r:!0,i.fail=ri(t)&&t,i.domain=ti?ou.domain:void 0,n.state===Jm?n.reactions.add(i):iu(function(){fg(i,n)}),i.promise}),Xm=function(){var e=new ei,r=eu(e);this.promise=e,this.resolve=Ur(nu,r),this.reject=Ur(Kr,r)},ng.f=tu=function(e){return e===yr||e===lg?new Xm(e):UM(e)},!RM&&ri(ni)&&Wr!==Object.prototype)){Zm=Wr.then,HM||zm(Wr,"then",function(r,t){var n=this;return new yr(function(i,o){Vr(Zm,n,i,o)}).then(r,t)},{unsafe:!0});try{delete Wr.constructor}catch{}Qm&&Qm(Wr,Zn)}kM({global:!0,constructor:!0,wrap:!0,forced:ig},{Promise:yr});lg=_M.Promise;AM(yr,ii,!1,!0);NM(ii)});var _t=a((s6,hg)=>{"use strict";var JM=gr(),XM=Wa(),ZM=Hr().CONSTRUCTOR;hg.exports=ZM||!XM(function(e){JM.all(e).then(void 0,function(){})})});var mg=a(()=>{"use strict";var e2=q(),r2=D(),t2=F(),n2=Se(),i2=mr(),a2=ce(),o2=_t();e2({target:"Promise",stat:!0,forced:o2},{all:function(r){var t=this,n=n2.f(t),i=n.resolve,o=n.reject,u=i2(function(){var l=t2(t.resolve),s=[],c=0,f=1;a2(r,function(p){var v=c++,d=!1;f++,r2(l,t,p).then(function(h){d||(d=!0,s[v]=h,--f||i(s))},o)}),--f||i(s)});return u.error&&o(u.value),n.promise}})});var yg=a(()=>{"use strict";var u2=q(),s2=J(),l2=Hr().CONSTRUCTOR,lu=gr(),c2=H(),f2=N(),v2=Pe(),gg=lu&&lu.prototype;u2({target:"Promise",proto:!0,forced:l2,real:!0},{catch:function(e){return this.then(void 0,e)}});!s2&&f2(lu)&&(su=c2("Promise").prototype.catch,gg.catch!==su&&v2(gg,"catch",su,{unsafe:!0}));var su});var qg=a(()=>{"use strict";var p2=q(),d2=D(),h2=F(),m2=Se(),g2=mr(),y2=ce(),q2=_t();p2({target:"Promise",stat:!0,forced:q2},{race:function(r){var t=this,n=m2.f(t),i=n.reject,o=g2(function(){var u=h2(t.resolve);y2(r,function(l){d2(u,t,l).then(n.resolve,i)})});return o.error&&i(o.value),n.promise}})});var bg=a(()=>{"use strict";var b2=q(),x2=Se(),S2=Hr().CONSTRUCTOR;b2({target:"Promise",stat:!0,forced:S2},{reject:function(r){var t=x2.f(this),n=t.reject;return n(r),t.promise}})});var cu=a((g6,xg)=>{"use strict";var w2=Q(),E2=L(),T2=Se();xg.exports=function(e,r){if(w2(e),E2(r)&&r.constructor===e)return r;var t=T2.f(e),n=t.resolve;return n(r),t.promise}});var Eg=a(()=>{"use strict";var P2=q(),O2=H(),Sg=J(),I2=gr(),wg=Hr().CONSTRUCTOR,C2=cu(),k2=O2("Promise"),R2=Sg&&!wg;P2({target:"Promise",stat:!0,forced:Sg||wg},{resolve:function(r){return C2(R2&&this===k2?I2:this,r)}})});var Tg=a(()=>{"use strict";dg();mg();yg();qg();bg();Eg()});var fu=a(()=>{"use strict";var _2=q(),A2=D(),N2=F(),M2=Se(),j2=mr(),L2=ce(),$2=_t();_2({target:"Promise",stat:!0,forced:$2},{allSettled:function(r){var t=this,n=M2.f(t),i=n.resolve,o=n.reject,u=j2(function(){var l=N2(t.resolve),s=[],c=0,f=1;L2(r,function(p){var v=c++,d=!1;f++,A2(l,t,p).then(function(h){d||(d=!0,s[v]={status:"fulfilled",value:h},--f||i(s))},function(h){d||(d=!0,s[v]={status:"rejected",reason:h},--f||i(s))})}),--f||i(s)});return u.error&&o(u.value),n.promise}})});var vu=a(()=>{"use strict";var F2=q(),D2=D(),B2=F(),G2=H(),H2=Se(),W2=mr(),U2=ce(),K2=_t(),Pg="No one promise resolved";F2({target:"Promise",stat:!0,forced:K2},{any:function(r){var t=this,n=G2("AggregateError"),i=H2.f(t),o=i.resolve,u=i.reject,l=W2(function(){var s=B2(t.resolve),c=[],f=0,p=1,v=!1;U2(r,function(d){var h=f++,m=!1;p++,D2(s,t,d).then(function(g){m||v||(v=!0,o(g))},function(g){m||v||(m=!0,c[h]=g,--p||u(new n(c,Pg)))})}),--p||u(new n(c,Pg))});return l.error&&u(l.value),i.promise}})});var du=a(()=>{"use strict";var V2=q(),Y2=R(),z2=Er(),Q2=or(),J2=Se(),X2=F(),Ig=mr(),pu=Y2.Promise,Og=!1,Z2=!pu||!pu.try||Ig(function(){pu.try(function(e){Og=e===8},8)}).error||!Og;V2({target:"Promise",stat:!0,forced:Z2},{try:function(e){var r=arguments.length>1?Q2(arguments,1):[],t=J2.f(this),n=Ig(function(){return z2(X2(e),void 0,r)});return(n.error?t.reject:t.resolve)(n.value),t.promise}})});var hu=a(()=>{"use strict";var ej=q(),rj=Se();ej({target:"Promise",stat:!0},{withResolvers:function(){var r=rj.f(this);return{promise:r.promise,resolve:r.resolve,reject:r.reject}}})});var _g=a(()=>{"use strict";var tj=q(),nj=J(),ai=gr(),ij=C(),kg=H(),Rg=N(),aj=Mo(),Cg=cu(),oj=Pe(),gu=ai&&ai.prototype,uj=!!ai&&ij(function(){gu.finally.call({then:function(){}},function(){})});tj({target:"Promise",proto:!0,real:!0,forced:uj},{finally:function(e){var r=aj(this,kg("Promise")),t=Rg(e);return this.then(t?function(n){return Cg(r,e()).then(function(){return n})}:e,t?function(n){return Cg(r,e()).then(function(){throw n})}:e)}});!nj&&Rg(ai)&&(mu=kg("Promise").prototype.finally,gu.finally!==mu&&oj(gu,"finally",mu,{unsafe:!0}));var mu});var Ng=a((_6,Ag)=>{"use strict";Ro();pr();yt();Tg();fu();vu();du();hu();_g();lr();var sj=K();Ag.exports=sj.Promise});var jg=a((A6,Mg)=>{"use strict";var lj=Ng();dr();Mg.exports=lj});var Lg=a(()=>{"use strict";du()});var $g=a(()=>{"use strict";hu()});var Dg=a(($6,Fg)=>{"use strict";var cj=jg();Lg();$g();Fg.exports=cj});var Bg=a(()=>{"use strict";Ro()});var Gg=a(()=>{"use strict";fu()});var Hg=a(()=>{"use strict";vu()});var Ug=a((U6,Wg)=>{"use strict";var fj=Dg();Bg();Gg();Hg();Wg.exports=fj});var Yr=a((K6,Kg)=>{"use strict";Kg.exports=Ug()});var zg=a((J6,Yg)=>{"use strict";go();var vj=jr();Yg.exports=vj.f("asyncIterator")});var Jg=a((X6,Qg)=>{"use strict";var pj=zg();Qg.exports=pj});var Zg=a((Z6,Xg)=>{"use strict";var dj=Jg();Xg.exports=dj});var ry=a((e8,ey)=>{"use strict";var hj=Zg();ey.exports=hj});var oi=a((r8,ty)=>{"use strict";ty.exports=ry()});var oy=a(()=>{"use strict";var mj=q(),gj=C(),yj=Z(),ay=vt(),qj=Na(),bj=gj(function(){ay(1)});mj({target:"Object",stat:!0,forced:bj,sham:!qj},{getPrototypeOf:function(r){return ay(yj(r))}})});var sy=a((o8,uy)=>{"use strict";oy();var xj=K();uy.exports=xj.Object.getPrototypeOf});var cy=a((u8,ly)=>{"use strict";var Sj=sy();ly.exports=Sj});var vy=a((s8,fy)=>{"use strict";var wj=cy();fy.exports=wj});var dy=a((l8,py)=>{"use strict";var Ej=vy();py.exports=Ej});var ui=a((c8,hy)=>{"use strict";hy.exports=dy()});var gy=a(()=>{"use strict";var Tj=q(),Pj=A(),Oj=Te(),Ij=Pj([].reverse),my=[1,2];Tj({target:"Array",proto:!0,forced:String(my)===String(my.reverse())},{reverse:function(){return Oj(this)&&(this.length=this.length),Ij(this)}})});var qy=a((p8,yy)=>{"use strict";gy();var Cj=ae();yy.exports=Cj("Array","reverse")});var xy=a((d8,by)=>{"use strict";var kj=B(),Rj=qy(),bu=Array.prototype;by.exports=function(e){var r=e.reverse;return e===bu||kj(bu,e)&&r===bu.reverse?Rj:r}});var wy=a((h8,Sy)=>{"use strict";var _j=xy();Sy.exports=_j});var Ty=a((m8,Ey)=>{"use strict";var Aj=wy();Ey.exports=Aj});var Oy=a((g8,Py)=>{"use strict";var Nj=Ty();Py.exports=Nj});var Cy=a((y8,Iy)=>{"use strict";Iy.exports=Oy()});var xu=a((q8,Mt)=>{function Mj(e,r){this.v=e,this.k=r}Mt.exports=Mj,Mt.exports.__esModule=!0,Mt.exports.default=Mt.exports});var ky=a(()=>{"use strict";var jj=q(),Lj=G(),$j=Ke();jj({target:"Object",stat:!0,sham:!Lj},{create:$j})});var _y=a((S8,Ry)=>{"use strict";ky();var Fj=K(),Dj=Fj.Object;Ry.exports=function(r,t){return Dj.create(r,t)}});var Ny=a((w8,Ay)=>{"use strict";var Bj=_y();Ay.exports=Bj});var jy=a((E8,My)=>{"use strict";var Gj=Ny();My.exports=Gj});var $y=a((T8,Ly)=>{"use strict";var Hj=jy();Ly.exports=Hj});var si=a((P8,Fy)=>{"use strict";Fy.exports=$y()});var wu=a((O8,Hy)=>{"use strict";var By=A(),Wj=F(),Uj=L(),Kj=W(),Dy=or(),Vj=wr(),Gy=Function,Yj=By([].concat),zj=By([].join),Su={},Qj=function(e,r,t){if(!Kj(Su,r)){for(var n=[],i=0;i<r;i++)n[i]="a["+i+"]";Su[r]=Gy("C,a","return new C("+zj(n,",")+")")}return Su[r](e,t)};Hy.exports=Vj?Gy.bind:function(r){var t=Wj(this),n=t.prototype,i=Dy(arguments,1),o=function(){var l=Yj(i,Dy(arguments));return this instanceof o?Qj(t,l.length,l):t.apply(r,l)};return Uj(n)&&(o.prototype=n),o}});var Uy=a(()=>{"use strict";var Jj=q(),Wy=wu();Jj({target:"Function",proto:!0,forced:Function.bind!==Wy},{bind:Wy})});var Vy=a((k8,Ky)=>{"use strict";Uy();var Xj=ae();Ky.exports=Xj("Function","bind")});var zy=a((R8,Yy)=>{"use strict";var Zj=B(),eL=Vy(),Eu=Function.prototype;Yy.exports=function(e){var r=e.bind;return e===Eu||Zj(Eu,e)&&r===Eu.bind?eL:r}});var Jy=a((_8,Qy)=>{"use strict";var rL=zy();Qy.exports=rL});var Zy=a((A8,Xy)=>{"use strict";var tL=Jy();Xy.exports=tL});var rq=a((N8,eq)=>{"use strict";var nL=Zy();eq.exports=nL});var jt=a((M8,tq)=>{"use strict";tq.exports=rq()});var nq=a(()=>{"use strict";var iL=q(),aL=pt();iL({target:"Object",stat:!0},{setPrototypeOf:aL})});var aq=a(($8,iq)=>{"use strict";nq();var oL=K();iq.exports=oL.Object.setPrototypeOf});var uq=a((F8,oq)=>{"use strict";var uL=aq();oq.exports=uL});var lq=a((D8,sq)=>{"use strict";var sL=uq();sq.exports=sL});var fq=a((B8,cq)=>{"use strict";var lL=lq();cq.exports=lL});var li=a((G8,vq)=>{"use strict";vq.exports=fq()});var dq=a(()=>{"use strict";var cL=q(),fL=G(),pq=ee().f;cL({target:"Object",stat:!0,forced:Object.defineProperty!==pq,sham:!fL},{defineProperty:pq})});var gq=a((U8,mq)=>{"use strict";dq();var vL=K(),hq=vL.Object,pL=mq.exports=function(r,t,n){return hq.defineProperty(r,t,n)};hq.defineProperty.sham&&(pL.sham=!0)});var qq=a((K8,yq)=>{"use strict";var dL=gq();yq.exports=dL});var xq=a((V8,bq)=>{"use strict";var hL=qq();bq.exports=hL});var wq=a((Y8,Sq)=>{"use strict";var mL=xq();Sq.exports=mL});var Lt=a((z8,Eq)=>{"use strict";Eq.exports=wq()});var Tu=a((Q8,Re)=>{var gL=Lt();function ci(e,r,t,n){var i=gL;try{i({},"",{})}catch{i=0}Re.exports=ci=function(u,l,s,c){function f(p,v){ci(u,p,function(d){return this._invoke(p,v,d)})}l?i?i(u,l,{value:s,enumerable:!c,configurable:!c,writable:!c}):u[l]=s:(f("next",0),f("throw",1),f("return",2))},Re.exports.__esModule=!0,Re.exports.default=Re.exports,ci(e,r,t,n)}Re.exports=ci,Re.exports.__esModule=!0,Re.exports.default=Re.exports});var Ou=a((J8,_e)=>{var Tq=he(),Pu=si(),yL=jt(),qL=ui(),Pq=li(),we=Tu();function Oq(){var e,r,t=typeof Tq=="function"?Tq:{},n=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function o(d,h,m,g){var b=h&&h.prototype instanceof l?h:l,x=Pu(b.prototype);return we(x,"_invoke",function(k,O,S){var E,w,P,j=0,ye=S||[],I=!1,X={p:0,n:0,v:e,a:qe,f:yL(qe).call(qe,e,4),d:function($,ve){return E=$,w=0,P=e,X.n=ve,u}};function qe(z,$){for(w=z,P=$,r=0;!I&&j&&!ve&&r<ye.length;r++){var ve,T=ye[r],Sr=X.p,De=T[2];z>3?(ve=De===$)&&(P=T[(w=T[4])?5:(w=3,3)],T[4]=T[5]=e):T[0]<=Sr&&((ve=z<2&&Sr<T[1])?(w=0,X.v=$,X.n=T[1]):Sr<De&&(ve=z<3||T[0]>$||$>De)&&(T[4]=z,T[5]=$,X.n=De,w=0))}if(ve||z>1)return u;throw I=!0,$}return function(z,$,ve){if(j>1)throw TypeError("Generator is already running");for(I&&$===1&&qe($,ve),w=$,P=ve;(r=w<2?e:P)||!I;){E||(w?w<3?(w>1&&(X.n=-1),qe(w,P)):X.n=P:X.v=P);try{if(j=2,E){if(w||(z="next"),r=E[z]){if(!(r=r.call(E,P)))throw TypeError("iterator result is not an object");if(!r.done)return r;P=r.value,w<2&&(w=0)}else w===1&&(r=E.return)&&r.call(E),w<2&&(P=TypeError("The iterator does not provide a '"+z+"' method"),w=1);E=e}else if((r=(I=X.n<0)?P:k.call(O,X))!==u)break}catch(T){E=e,w=1,P=T}finally{j=1}}return{value:r,done:I}}}(d,m,g),!0),x}var u={};function l(){}function s(){}function c(){}r=qL;var f=[][n]?r(r([][n]())):(we(r={},n,function(){return this}),r),p=c.prototype=l.prototype=Pu(f);function v(d){return Pq?Pq(d,c):(d.__proto__=c,we(d,i,"GeneratorFunction")),d.prototype=Pu(p),d}return s.prototype=c,we(p,"constructor",c),we(c,"constructor",s),s.displayName="GeneratorFunction",we(c,i,"GeneratorFunction"),we(p),we(p,i,"Generator"),we(p,n,function(){return this}),we(p,"toString",function(){return"[object Generator]"}),(_e.exports=Oq=function(){return{w:o,m:v}},_e.exports.__esModule=!0,_e.exports.default=_e.exports)()}_e.exports=Oq,_e.exports.__esModule=!0,_e.exports.default=_e.exports});var ku=a((X8,$t)=>{var bL=he(),xL=oi(),SL=xu(),Iu=Tu();function Cu(e,r){function t(i,o,u,l){try{var s=e[i](o),c=s.value;return c instanceof SL?r.resolve(c.v).then(function(f){t("next",f,u,l)},function(f){t("throw",f,u,l)}):r.resolve(c).then(function(f){s.value=f,u(s)},function(f){return t("throw",f,u,l)})}catch(f){l(f)}}var n;this.next||(Iu(Cu.prototype),Iu(Cu.prototype,typeof bL=="function"&&xL||"@asyncIterator",function(){return this})),Iu(this,"_invoke",function(i,o,u){function l(){return new r(function(s,c){t(i,u,s,c)})}return n=n?n.then(l,l):l()},!0)}$t.exports=Cu,$t.exports.__esModule=!0,$t.exports.default=$t.exports});var Ru=a((Z8,Ft)=>{var wL=Yr(),EL=Ou(),TL=ku();function PL(e,r,t,n,i){return new TL(EL().w(e,r,t,n),i||wL)}Ft.exports=PL,Ft.exports.__esModule=!0,Ft.exports.default=Ft.exports});var Iq=a((eV,Dt)=>{var OL=Ru();function IL(e,r,t,n,i){var o=OL(e,r,t,n,i);return o.next().then(function(u){return u.done?u.value:o.next()})}Dt.exports=IL,Dt.exports.__esModule=!0,Dt.exports.default=Dt.exports});var Rq=a((rV,kq)=>{"use strict";var Cq=He(),CL=TypeError;kq.exports=function(e,r){if(!delete e[r])throw new CL("Cannot delete property "+Cq(r)+" of "+Cq(e))}});var _q=a(()=>{"use strict";var kL=q(),RL=Z(),_L=se(),AL=Ar(),NL=Rq(),ML=gt(),jL=[].unshift(0)!==1,LL=function(){try{Object.defineProperty([],"length",{writable:!1}).unshift()}catch(e){return e instanceof TypeError}},$L=jL||!LL();kL({target:"Array",proto:!0,arity:1,forced:$L},{unshift:function(r){var t=RL(this),n=_L(t),i=arguments.length;if(i){ML(n+i);for(var o=n;o--;){var u=o+i;o in t?t[u]=t[o]:NL(t,u)}for(var l=0;l<i;l++)t[l]=arguments[l]}return AL(t,n+i)}})});var Nq=a((iV,Aq)=>{"use strict";_q();var FL=ae();Aq.exports=FL("Array","unshift")});var jq=a((aV,Mq)=>{"use strict";var DL=B(),BL=Nq(),_u=Array.prototype;Mq.exports=function(e){var r=e.unshift;return e===_u||DL(_u,e)&&r===_u.unshift?BL:r}});var $q=a((oV,Lq)=>{"use strict";var GL=jq();Lq.exports=GL});var Dq=a((uV,Fq)=>{"use strict";var HL=$q();Fq.exports=HL});var Gq=a((sV,Bq)=>{"use strict";var WL=Dq();Bq.exports=WL});var Wq=a((lV,Hq)=>{"use strict";Hq.exports=Gq()});var Uq=a((cV,Bt)=>{var UL=Wq();function KL(e){var r=Object(e),t=[];for(var n in r)UL(t).call(t,n);return function i(){for(;t.length;)if((n=t.pop())in r)return i.value=n,i.done=!1,i;return i.done=!0,i}}Bt.exports=KL,Bt.exports.__esModule=!0,Bt.exports.default=Bt.exports});var Vq=a((fV,Kq)=>{"use strict";pr();yt();lr();qo();var VL=jr();Kq.exports=VL.f("iterator")});var zq=a((vV,Yq)=>{"use strict";var YL=Vq();dr();Yq.exports=YL});var Jq=a((pV,Qq)=>{"use strict";var zL=zq();Qq.exports=zL});var Zq=a((dV,Xq)=>{"use strict";var QL=Jq();Xq.exports=QL});var Gt=a((hV,eb)=>{"use strict";eb.exports=Zq()});var rb=a((mV,Ae)=>{var fi=he(),JL=Gt();function Au(e){"@babel/helpers - typeof";return Ae.exports=Au=typeof fi=="function"&&typeof JL=="symbol"?function(r){return typeof r}:function(r){return r&&typeof fi=="function"&&r.constructor===fi&&r!==fi.prototype?"symbol":typeof r},Ae.exports.__esModule=!0,Ae.exports.default=Ae.exports,Au(e)}Ae.exports=Au,Ae.exports.__esModule=!0,Ae.exports.default=Ae.exports});var tb=a((gV,Ht)=>{var XL=rb().default,ZL=he(),e$=Gt();function r$(e){if(e!=null){var r=e[typeof ZL=="function"&&e$||"@@iterator"],t=0;if(r)return r.call(e);if(typeof e.next=="function")return e;if(!isNaN(e.length))return{next:function(){return e&&t>=e.length&&(e=void 0),{value:e&&e[t++],done:!e}}}}throw new TypeError(XL(e)+" is not iterable")}Ht.exports=r$,Ht.exports.__esModule=!0,Ht.exports.default=Ht.exports});var ab=a((yV,Ne)=>{var nb=ui(),t$=Cy(),n$=xu(),i$=Ou(),a$=Iq(),o$=Ru(),u$=ku(),s$=Uq(),ib=tb();function Nu(){"use strict";var e=i$(),r=e.m(Nu),t=(nb?nb(r):r.__proto__).constructor;function n(u){var l=typeof u=="function"&&u.constructor;return!!l&&(l===t||(l.displayName||l.name)==="GeneratorFunction")}var i={throw:1,return:2,break:3,continue:3};function o(u){var l,s;return function(c){l||(l={stop:function(){return s(c.a,2)},catch:function(){return c.v},abrupt:function(p,v){return s(c.a,i[p],v)},delegateYield:function(p,v,d){return l.resultName=v,s(c.d,ib(p),d)},finish:function(p){return s(c.f,p)}},s=function(p,v,d){c.p=l.prev,c.n=l.next;try{return p(v,d)}finally{l.next=c.n}}),l.resultName&&(l[l.resultName]=c.v,l.resultName=void 0),l.sent=c.v,l.next=c.n;try{return u.call(this,l)}finally{c.p=l.prev,c.n=l.next}}}return(Ne.exports=Nu=function(){return{wrap:function(s,c,f,p){return e.w(o(s),c,f,p&&t$(p).call(p))},isGeneratorFunction:n,mark:e.m,awrap:function(s,c){return new n$(s,c)},AsyncIterator:u$,async:function(s,c,f,p,v){return(n(c)?o$:a$)(o(s),c,f,p,v)},keys:s$,values:ib}},Ne.exports.__esModule=!0,Ne.exports.default=Ne.exports)()}Ne.exports=Nu,Ne.exports.__esModule=!0,Ne.exports.default=Ne.exports});var ue=a((qV,ob)=>{var vi=ab()();ob.exports=vi;try{regeneratorRuntime=vi}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=vi:Function("r","regeneratorRuntime = r")(vi)}});var Mu=a((di,sb)=>{"use strict";Object.defineProperty(di,"__esModule",{value:!0});var pi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},ub=function(){function e(r,t){var n=[],i=!0,o=!1,u=void 0;try{for(var l=r[Symbol.iterator](),s;!(i=(s=l.next()).done)&&(n.push(s.value),!(t&&n.length===t));i=!0);}catch(c){o=!0,u=c}finally{try{!i&&l.return&&l.return()}finally{if(o)throw u}}return n}return function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return e(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();di.default=l$;function l$(e,r){if(global.document)return!1;global.document=r.context||function(){for(var n=e;n.parent;)n=n.parent;return n}();var t=Object.getPrototypeOf(global.document);return Object.getOwnPropertyDescriptor(t,"childTags")||Object.defineProperty(t,"childTags",{enumerable:!0,get:function(){return this.children.filter(function(i){return i.type==="tag"||i.type==="script"||i.type==="style"})}}),Object.getOwnPropertyDescriptor(t,"attributes")||Object.defineProperty(t,"attributes",{enumerable:!0,get:function(){var i=this.attribs,o=Object.keys(i),u=o.reduce(function(l,s,c){return l[c]={name:s,value:i[s]},l},{});return Object.defineProperty(u,"length",{enumerable:!1,configurable:!1,value:o.length}),u}}),t.getAttribute||(t.getAttribute=function(n){return this.attribs[n]||null}),t.getElementsByTagName||(t.getElementsByTagName=function(n){var i=[];return Qe(this.childTags,function(o){(o.name===n||n==="*")&&i.push(o)}),i}),t.getElementsByClassName||(t.getElementsByClassName=function(n){var i=n.trim().replace(/\s+/g," ").split(" "),o=[];return Qe([this],function(u){var l=u.attribs.class;l&&i.every(function(s){return l.indexOf(s)>-1})&&o.push(u)}),o}),t.querySelectorAll||(t.querySelectorAll=function(n){var i=this;n=n.replace(/(>)(\S)/g,"$1 $2").trim();var o=c$(n),u=o.shift(),l=o.length;return u(this).filter(function(s){for(var c=0;c<l;){if(s=o[c](s,i),!s)return!1;c+=1}return!0})}),t.contains||(t.contains=function(n){var i=!1;return Qe([this],function(o,u){o===n&&(i=!0,u())}),i}),!0}function c$(e){return e.split(" ").reverse().map(function(r,t){var n=t===0,i=r.split(":"),o=ub(i,2),u=o[0],l=o[1],s=null,c=null;if(function(){switch(!0){case/>/.test(u):c=function(S){return function(E){return E(S.parent)&&S.parent}};break;case/^\./.test(u):var h=u.substr(1).split(".");s=function(S){var E=S.attribs.class;return E&&h.every(function(w){return E.indexOf(w)>-1})},c=function(S,E){return n?S.getElementsByClassName(h.join(" ")):typeof S=="function"?S(s):Wt(S,E,s)};break;case/^\[/.test(u):var m=u.replace(/\[|\]|"/g,"").split("="),g=ub(m,2),b=g[0],x=g[1];s=function(S){var E=Object.keys(S.attribs).indexOf(b)>-1;return!!(E&&(!x||S.attribs[b]===x))},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j){s(j)&&P.push(j)}),{v:P}}();if((typeof w>"u"?"undefined":pi(w))==="object")return w.v}return typeof S=="function"?S(s):Wt(S,E,s)};break;case/^#/.test(u):var k=u.substr(1);s=function(S){return S.attribs.id===k},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j,ye){s(j)&&(P.push(j),ye())}),{v:P}}();if((typeof w>"u"?"undefined":pi(w))==="object")return w.v}return typeof S=="function"?S(s):Wt(S,E,s)};break;case/\*/.test(u):s=function(S){return!0},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j){return P.push(j)}),{v:P}}();if((typeof w>"u"?"undefined":pi(w))==="object")return w.v}return typeof S=="function"?S(s):Wt(S,E,s)};break;default:s=function(S){return S.name===u},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j){s(j)&&P.push(j)}),{v:P}}();if((typeof w>"u"?"undefined":pi(w))==="object")return w.v}return typeof S=="function"?S(s):Wt(S,E,s)}}}(),!l)return c;var f=l.match(/-(child|type)\((\d+)\)$/),p=f[1],v=parseInt(f[2],10)-1,d=function(m){if(m){var g=m.parent.childTags;p==="type"&&(g=g.filter(s));var b=g.findIndex(function(x){return x===m});if(b===v)return!0}return!1};return function(m){var g=c(m);return n?g.reduce(function(b,x){return d(x)&&b.push(x),b},[]):d(g)&&g}})}function Qe(e,r){e.forEach(function(t){var n=!0;r(t,function(){return n=!1}),t.childTags&&n&&Qe(t.childTags,r)})}function Wt(e,r,t){for(;e.parent;){if(e=e.parent,t(e))return e;if(e===r)break}return null}sb.exports=di.default});var mi=a(hi=>{"use strict";Object.defineProperty(hi,"__esModule",{value:!0});hi.convertNodeList=f$;hi.escapeValue=v$;function f$(e){for(var r=e.length,t=new Array(r),n=0;n<r;n++)t[n]=e[n];return t}function v$(e){return e&&e.replace(/['"`\\/:\?&!#$%^()[\]{|}*+;,.<=>@~]/g,"\\$&").replace(/\n/g,"A")}});var yb=a((gi,gb)=>{"use strict";Object.defineProperty(gi,"__esModule",{value:!0});gi.default=p$;var vb=mi(),lb={attribute:function(r){return["style","data-reactid","data-react-checksum"].indexOf(r)>-1}};function p$(e,r){var t=r.root,n=t===void 0?document:t,i=r.skip,o=i===void 0?null:i,u=r.priority,l=u===void 0?["id","class","href","src"]:u,s=r.ignore,c=s===void 0?{}:s,f=[],p=e,v=f.length,d=!1,h=o&&(Array.isArray(o)?o:[o]).map(function(b){return typeof b!="function"?function(x){return x===b}:b}),m=function(x){return o&&h.some(function(k){return k(x)})};for(Object.keys(c).forEach(function(b){b==="class"&&(d=!0);var x=c[b];typeof x!="function"&&(typeof x=="number"&&(x=x.toString()),typeof x=="string"&&(x=new RegExp((0,vb.escapeValue)(x).replace(/\\/g,"\\\\"))),typeof x=="boolean"&&(x=x?/(?:)/:/.^/),c[b]=function(k,O){return x.test(O)})}),d&&function(){var b=c.attribute;c.attribute=function(x,k,O){return c.class(k)||b&&b(x,k,O)}}();p!==n;){if(m(p)!==!0){if(cb(l,p,c,f,n)||fb(p,c,f,n))break;cb(l,p,c,f),f.length===v&&fb(p,c,f),f.length===v&&d$(l,p,c,f)}p=p.parentNode,v=f.length}if(p===n){var g=hb(l,p,c);f.unshift(g)}return f.join(" ")}function cb(e,r,t,n){var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:r.parentNode,o=pb(e,r,t);if(o){var u=i.querySelectorAll(o);if(u.length===1)return n.unshift(o),!0}return!1}function pb(e,r,t){for(var n=r.attributes,i=Object.keys(n).sort(function(m,g){var b=e.indexOf(n[m].name),x=e.indexOf(n[g].name);return x===-1?b===-1?0:-1:b-x}),o=0,u=i.length;o<u;o++){var l=i[o],s=n[l],c=s.name,f=(0,vb.escapeValue)(s.value),p=t[c]||t.attribute,v=lb[c]||lb.attribute;if(!mb(p,c,f,v)){var d="["+c+'="'+f+'"]';if(/\b\d/.test(f)===!1&&(c==="id"&&(d="#"+f),c==="class")){var h=f.trim().replace(/\s+/g,".");d="."+h}return d}}return null}function fb(e,r,t){var n=arguments.length>3&&arguments[3]!==void 0?arguments[3]:e.parentNode,i=db(e,r);if(i){var o=n.getElementsByTagName(i);if(o.length===1)return t.unshift(i),!0}return!1}function db(e,r){var t=e.tagName.toLowerCase();return mb(r.tag,null,t)?null:t}function d$(e,r,t,n){for(var i=r.parentNode,o=i.childTags||i.children,u=0,l=o.length;u<l;u++){var s=o[u];if(s===r){var c=hb(e,s,t);if(!c)return console.warn(`
          Element couldn't be matched through strict ignore pattern!
        `,s,t,c);var f="> "+c+":nth-child("+(u+1)+")";return n.unshift(f),!0}}return!1}function hb(e,r,t){var n=pb(e,r,t);return n||(n=db(r,t)),n}function mb(e,r,t,n){if(!t)return!0;var i=e||n;return i?i(r,t,n):!1}gb.exports=gi.default});var ju=a((qi,qb)=>{"use strict";Object.defineProperty(qi,"__esModule",{value:!0});qi.default=q$;var h$=Mu(),m$=y$(h$),g$=mi();function y$(e){return e&&e.__esModule?e:{default:e}}function q$(e,r){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(Array.isArray(r)||(r=r.length?(0,g$.convertNodeList)(r):[r]),!r.length||r.some(function(p){return p.nodeType!==1}))throw new Error('Invalid input - to compare HTMLElements its necessary to provide a reference of the selected node(s)! (missing "elements")');var n=(0,m$.default)(r[0],t),i=e.replace(/> /g,">").split(/\s+(?=(?:(?:[^"]*"){2})*[^"]*$)/);if(i.length<2)return yi("",e,"",r);for(var o=[i.pop()];i.length>1;){var u=i.pop(),l=i.join(" "),s=o.join(" "),c=l+" "+s,f=document.querySelectorAll(c);f.length!==r.length&&o.unshift(yi(l,u,s,r))}return o.unshift(i[0]),i=o,i[0]=yi("",i[0],i.slice(1).join(" "),r),i[i.length-1]=yi(i.slice(0,-1).join(" "),i[i.length-1],"",r),n&&delete global.document,i.join(" ").replace(/>/g,"> ").trim()}function yi(e,r,t,n){if(e.length&&(e=e+" "),t.length&&(t=" "+t),/\[*\]/.test(r)){var i=r.replace(/=.*$/,"]"),o=""+e+i+t,u=document.querySelectorAll(o);if(zr(u,n))r=i;else for(var l=document.querySelectorAll(""+e+i),s=function(){var O=l[c];if(n.some(function(E){return O.contains(E)})){var S=O.tagName.toLowerCase();return o=""+e+S+t,u=document.querySelectorAll(o),zr(u,n)&&(r=S),"break"}},c=0,f=l.length;c<f;c++){var o,u,p=s();if(p==="break")break}}if(/>/.test(r)){var v=r.replace(/>/,""),o=""+e+v+t,u=document.querySelectorAll(o);zr(u,n)&&(r=v)}if(/:nth-child/.test(r)){var d=r.replace(/nth-child/g,"nth-of-type"),o=""+e+d+t,u=document.querySelectorAll(o);zr(u,n)&&(r=d)}if(/\.\S+\.\S+/.test(r)){for(var h=r.trim().split(".").slice(1).map(function(k){return"."+k}).sort(function(k,O){return k.length-O.length});h.length;){var m=r.replace(h.shift(),"").trim(),o=(""+e+m+t).trim();if(!o.length||o.charAt(0)===">"||o.charAt(o.length-1)===">")break;var u=document.querySelectorAll(o);zr(u,n)&&(r=m)}if(h=r&&r.match(/\./g),h&&h.length>2)for(var g=document.querySelectorAll(""+e+r),b=function(){var O=g[c];if(n.some(function(E){return O.contains(E)})){var S=O.tagName.toLowerCase();return o=""+e+S+t,u=document.querySelectorAll(o),zr(u,n)&&(r=S),"break"}},c=0,f=g.length;c<f;c++){var o,u,x=b();if(x==="break")break}}return r}function zr(e,r){var t=e.length;return t===r.length&&r.every(function(n){for(var i=0;i<t;i++)if(e[i]===n)return!0;return!1})}qb.exports=qi.default});var Lu=a(bi=>{"use strict";Object.defineProperty(bi,"__esModule",{value:!0});bi.getCommonAncestor=b$;bi.getCommonProperties=x$;function b$(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=r.root,n=t===void 0?document:t,i=[];e.forEach(function(p,v){for(var d=[];p!==n;)p=p.parentNode,d.unshift(p);i[v]=d}),i.sort(function(p,v){return p.length-v.length});for(var o=i.shift(),u=null,l=function(){var v=o[s],d=i.some(function(h){return!h.some(function(m){return m===v})});if(d)return"break";u=v},s=0,c=o.length;s<c;s++){var f=l();if(f==="break")break}return u}function x$(e){var r={classes:[],attributes:{},tag:null};return e.forEach(function(t){var n=r.classes,i=r.attributes,o=r.tag;if(n!==void 0){var u=t.getAttribute("class");u?(u=u.trim().split(" "),n.length?(n=n.filter(function(s){return u.some(function(c){return c===s})}),n.length?r.classes=n:delete r.classes):r.classes=u):delete r.classes}if(i!==void 0&&function(){var s=t.attributes,c=Object.keys(s).reduce(function(v,d){var h=s[d],m=h.name;return h&&m!=="class"&&(v[m]=h.value),v},{}),f=Object.keys(c),p=Object.keys(i);f.length?p.length?(i=p.reduce(function(v,d){var h=i[d];return h===c[d]&&(v[d]=h),v},{}),Object.keys(i).length?r.attributes=i:delete r.attributes):r.attributes=c:delete r.attributes}(),o!==void 0){var l=t.tagName.toLowerCase();o?l!==o&&delete r.tag:r.tag=l}}),r}});var Tb=a(Ut=>{"use strict";Object.defineProperty(Ut,"__esModule",{value:!0});var S$=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Ut.getSingleSelector=Fu;Ut.getMultiSelector=Eb;Ut.default=I$;var w$=Mu(),xb=$u(w$),E$=yb(),T$=$u(E$),P$=ju(),Sb=$u(P$),bb=mi(),wb=Lu();function $u(e){return e&&e.__esModule?e:{default:e}}function Fu(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(e.nodeType===3&&(e=e.parentNode),e.nodeType!==1)throw new Error('Invalid input - only HTMLElements or representations of them are supported! (not "'+(typeof e>"u"?"undefined":S$(e))+'")');var t=(0,xb.default)(e,r),n=(0,T$.default)(e,r),i=(0,Sb.default)(n,e,r);return t&&delete global.document,i}function Eb(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(Array.isArray(e)||(e=(0,bb.convertNodeList)(e)),e.some(function(c){return c.nodeType!==1}))throw new Error("Invalid input - only an Array of HTMLElements or representations of them is supported!");var t=(0,xb.default)(e[0],r),n=(0,wb.getCommonAncestor)(e,r),i=Fu(n,r),o=O$(e),u=o[0],l=(0,Sb.default)(i+" "+u,e,r),s=(0,bb.convertNodeList)(document.querySelectorAll(l));return e.every(function(c){return s.some(function(f){return f===c})})?(t&&delete global.document,l):console.warn(`
      The selected elements can't be efficiently mapped.
      Its probably best to use multiple single selectors instead!
    `,e)}function O$(e){var r=(0,wb.getCommonProperties)(e),t=r.classes,n=r.attributes,i=r.tag,o=[];if(i&&o.push(i),t){var u=t.map(function(s){return"."+s}).join("");o.push(u)}if(n){var l=Object.keys(n).reduce(function(s,c){return s.push("["+c+'="'+n[c]+'"]'),s},[]).join("");o.push(l)}return o.length,[o.join("")]}function I$(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return e.length&&!e.name?Eb(e,r):Fu(e,r)}});var Ib=a(te=>{"use strict";Object.defineProperty(te,"__esModule",{value:!0});te.default=te.common=te.optimize=te.getMultiSelector=te.getSingleSelector=te.select=void 0;var Du=Tb();Object.defineProperty(te,"getSingleSelector",{enumerable:!0,get:function(){return Du.getSingleSelector}});Object.defineProperty(te,"getMultiSelector",{enumerable:!0,get:function(){return Du.getMultiSelector}});var Pb=Ob(Du),C$=ju(),k$=Ob(C$),R$=Lu(),_$=A$(R$);function A$(e){if(e&&e.__esModule)return e;var r={};if(e!=null)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function Ob(e){return e&&e.__esModule?e:{default:e}}te.select=Pb.default;te.optimize=k$.default;te.common=_$;te.default=Pb.default});var Cb=a(()=>{"use strict";var H$=q(),W$=Te();H$({target:"Array",stat:!0},{isArray:W$})});var Rb=a((jV,kb)=>{"use strict";Cb();var U$=K();kb.exports=U$.Array.isArray});var Ab=a((LV,_b)=>{"use strict";var K$=Rb();_b.exports=K$});var Mb=a(($V,Nb)=>{"use strict";var V$=Ab();Nb.exports=V$});var Lb=a((FV,jb)=>{"use strict";var Y$=Mb();jb.exports=Y$});var Bu=a((DV,$b)=>{"use strict";$b.exports=Lb()});var Bb=a(()=>{"use strict";var z$=q(),Q$=Z(),J$=se(),X$=Ar(),Z$=gt(),eF=C(),rF=eF(function(){return[].push.call({length:4294967296},1)!==4294967297}),tF=function(){try{Object.defineProperty([],"length",{writable:!1}).push()}catch(e){return e instanceof TypeError}},nF=rF||!tF();z$({target:"Array",proto:!0,arity:1,forced:nF},{push:function(r){var t=Q$(this),n=J$(t),i=arguments.length;Z$(n+i);for(var o=0;o<i;o++)t[n]=arguments[o],n++;return X$(t,n),n}})});var Hb=a((WV,Gb)=>{"use strict";Bb();var iF=ae();Gb.exports=iF("Array","push")});var Ub=a((UV,Wb)=>{"use strict";var aF=B(),oF=Hb(),Gu=Array.prototype;Wb.exports=function(e){var r=e.push;return e===Gu||aF(Gu,e)&&r===Gu.push?oF:r}});var Vb=a((KV,Kb)=>{"use strict";var uF=Ub();Kb.exports=uF});var zb=a((VV,Yb)=>{"use strict";var sF=Vb();Yb.exports=sF});var Jb=a((YV,Qb)=>{"use strict";var lF=zb();Qb.exports=lF});var Hu=a((zV,Xb)=>{"use strict";Xb.exports=Jb()});var mx=a(()=>{"use strict";var cF=q(),fF=bt().map,vF=lt(),pF=vF("map");cF({target:"Array",proto:!0,forced:!pF},{map:function(r){return fF(this,r,arguments.length>1?arguments[1]:void 0)}})});var yx=a((b9,gx)=>{"use strict";mx();var dF=ae();gx.exports=dF("Array","map")});var bx=a((x9,qx)=>{"use strict";var hF=B(),mF=yx(),Wu=Array.prototype;qx.exports=function(e){var r=e.map;return e===Wu||hF(Wu,e)&&r===Wu.map?mF:r}});var Sx=a((S9,xx)=>{"use strict";var gF=bx();xx.exports=gF});var Ex=a((w9,wx)=>{"use strict";var yF=Sx();wx.exports=yF});var Px=a((E9,Tx)=>{"use strict";var qF=Ex();Tx.exports=qF});var Ix=a((T9,Ox)=>{"use strict";Ox.exports=Px()});var kx=a((P9,Cx)=>{Cx.exports=Ix()});var _x=a((O9,Rx)=>{Rx.exports=Yr()});var Lx=a((I9,jx)=>{"use strict";var bF=F(),xF=Z(),SF=an(),wF=se(),Ax=TypeError,Nx="Reduce of empty array with no initial value",Mx=function(e){return function(r,t,n,i){var o=xF(r),u=SF(o),l=wF(o);if(bF(t),l===0&&n<2)throw new Ax(Nx);var s=e?l-1:0,c=e?-1:1;if(n<2)for(;;){if(s in u){i=u[s],s+=c;break}if(s+=c,e?s<0:l<=s)throw new Ax(Nx)}for(;e?s>=0:l>s;s+=c)s in u&&(i=t(i,u[s],s,o));return i}};jx.exports={left:Mx(!1),right:Mx(!0)}});var Uu=a((C9,$x)=>{"use strict";var EF=C();$x.exports=function(e,r){var t=[][e];return!!t&&EF(function(){t.call(null,r||function(){return 1},1)})}});var Dx=a(()=>{"use strict";var TF=q(),PF=Lx().left,OF=Uu(),Fx=Pr(),IF=Pt(),CF=!IF&&Fx>79&&Fx<83,kF=CF||!OF("reduce");TF({target:"Array",proto:!0,forced:kF},{reduce:function(r){var t=arguments.length;return PF(this,r,t,t>1?arguments[1]:void 0)}})});var Gx=a((_9,Bx)=>{"use strict";Dx();var RF=ae();Bx.exports=RF("Array","reduce")});var Wx=a((A9,Hx)=>{"use strict";var _F=B(),AF=Gx(),Ku=Array.prototype;Hx.exports=function(e){var r=e.reduce;return e===Ku||_F(Ku,e)&&r===Ku.reduce?AF:r}});var Kx=a((N9,Ux)=>{"use strict";var NF=Wx();Ux.exports=NF});var Yx=a((M9,Vx)=>{"use strict";var MF=Kx();Vx.exports=MF});var Qx=a((j9,zx)=>{"use strict";var jF=Yx();zx.exports=jF});var Xx=a((L9,Jx)=>{"use strict";Jx.exports=Qx()});var eS=a(($9,Zx)=>{Zx.exports=Xx()});var nS=a((F9,tS)=>{"use strict";var LF=Te(),$F=se(),FF=gt(),DF=V(),BF=_r(),rS=function(e,r,t,n,i,o,u,l){for(var s=i,c=0,f=u?DF(u,l):!1,p,v;c<n;)c in t&&(p=f?f(t[c],c,r):t[c],o>0&&LF(p)?(v=$F(p),s=rS(e,r,p,v,s,o-1)-1):(FF(s+1),BF(e,s,p)),s++),c++;return s};tS.exports=rS});var iS=a(()=>{"use strict";var GF=q(),HF=nS(),WF=F(),UF=Z(),KF=se(),VF=On();GF({target:"Array",proto:!0},{flatMap:function(r){var t=UF(this),n=KF(t),i;return WF(r),i=VF(t,0),HF(i,t,t,n,0,1,r,arguments.length>1?arguments[1]:void 0),i}})});var aS=a(()=>{"use strict";var YF=xo();YF("flatMap")});var uS=a((W9,oS)=>{"use strict";iS();aS();var zF=ae();oS.exports=zF("Array","flatMap")});var lS=a((U9,sS)=>{"use strict";var QF=B(),JF=uS(),Vu=Array.prototype;sS.exports=function(e){var r=e.flatMap;return e===Vu||QF(Vu,e)&&r===Vu.flatMap?JF:r}});var fS=a((K9,cS)=>{"use strict";var XF=lS();cS.exports=XF});var pS=a((V9,vS)=>{"use strict";var ZF=fS();vS.exports=ZF});var hS=a((Y9,dS)=>{"use strict";var eD=pS();dS.exports=eD});var gS=a((z9,mS)=>{"use strict";mS.exports=hS()});var qS=a((Q9,yS)=>{yS.exports=gS()});var xS=a((J9,bS)=>{"use strict";Ua();var rD=ae();bS.exports=rD("Array","concat")});var wS=a((X9,SS)=>{"use strict";var tD=B(),nD=xS(),Yu=Array.prototype;SS.exports=function(e){var r=e.concat;return e===Yu||tD(Yu,e)&&r===Yu.concat?nD:r}});var TS=a((Z9,ES)=>{"use strict";var iD=wS();ES.exports=iD});var OS=a((eY,PS)=>{"use strict";var aD=TS();PS.exports=aD});var CS=a((rY,IS)=>{"use strict";var oD=OS();IS.exports=oD});var RS=a((tY,kS)=>{"use strict";kS.exports=CS()});var zu=a((nY,_S)=>{_S.exports=RS()});var MS=a(()=>{});var LS=a((PY,jS)=>{"use strict";MS();bo();var hD=jr();jS.exports=hD.f("toPrimitive")});var FS=a((OY,$S)=>{"use strict";var mD=LS();$S.exports=mD});var BS=a((IY,DS)=>{"use strict";var gD=FS();DS.exports=gD});var HS=a((CY,GS)=>{"use strict";var yD=BS();GS.exports=yD});var US=a((kY,WS)=>{"use strict";WS.exports=HS()});var ew=a((JY,ZS)=>{"use strict";var bD=L(),xD=be(),SD=_(),wD=SD("match");ZS.exports=function(e){var r;return bD(e)&&((r=e[wD])!==void 0?!!r:xD(e)==="RegExp")}});var tw=a((XY,rw)=>{"use strict";var ED=ew(),TD=TypeError;rw.exports=function(e){if(ED(e))throw new TD("The method doesn't accept regular expressions");return e}});var iw=a((ZY,nw)=>{"use strict";var PD=_(),OD=PD("match");nw.exports=function(e){var r=/./;try{"/./"[e](r)}catch{try{return r[OD]=!1,"/./"[e](r)}catch{}}return!1}});var uw=a(()=>{"use strict";var ID=q(),CD=rt(),kD=nt().f,RD=ma(),aw=We(),_D=tw(),AD=nr(),ND=iw(),MD=J(),jD=CD("".slice),LD=Math.min,ow=ND("startsWith"),$D=!MD&&!ow&&!!function(){var e=kD(String.prototype,"startsWith");return e&&!e.writable}();ID({target:"String",proto:!0,forced:!$D&&!ow},{startsWith:function(r){var t=aw(AD(this));_D(r);var n=RD(LD(arguments.length>1?arguments[1]:void 0,t.length)),i=aw(r);return jD(t,n,n+i.length)===i}})});var lw=a((t7,sw)=>{"use strict";uw();var FD=ae();sw.exports=FD("String","startsWith")});var fw=a((n7,cw)=>{"use strict";var DD=B(),BD=lw(),Zu=String.prototype;cw.exports=function(e){var r=e.startsWith;return typeof e=="string"||e===Zu||DD(Zu,e)&&r===Zu.startsWith?BD:r}});var pw=a((i7,vw)=>{"use strict";var GD=fw();vw.exports=GD});var hw=a((a7,dw)=>{"use strict";var HD=pw();dw.exports=HD});var gw=a((o7,mw)=>{"use strict";var WD=hw();mw.exports=WD});var qw=a((u7,yw)=>{"use strict";yw.exports=gw()});var xw=a((s7,bw)=>{bw.exports=qw()});var Sw=a(()=>{"use strict";var UD=q(),KD=bt().filter,VD=lt(),YD=VD("filter");UD({target:"Array",proto:!0,forced:!YD},{filter:function(r){return KD(this,r,arguments.length>1?arguments[1]:void 0)}})});var Ew=a((f7,ww)=>{"use strict";Sw();var zD=ae();ww.exports=zD("Array","filter")});var Pw=a((v7,Tw)=>{"use strict";var QD=B(),JD=Ew(),es=Array.prototype;Tw.exports=function(e){var r=e.filter;return e===es||QD(es,e)&&r===es.filter?JD:r}});var Iw=a((p7,Ow)=>{"use strict";var XD=Pw();Ow.exports=XD});var kw=a((d7,Cw)=>{"use strict";var ZD=Iw();Cw.exports=ZD});var _w=a((h7,Rw)=>{"use strict";var eB=kw();Rw.exports=eB});var Nw=a((m7,Aw)=>{"use strict";Aw.exports=_w()});var jw=a((g7,Mw)=>{Mw.exports=Nw()});var tE=a(()=>{"use strict";var nB=q(),iB=H(),os=Er(),aB=wu(),Qw=No(),oB=Q(),Jw=L(),uB=Ke(),Zw=C(),us=iB("Reflect","construct"),sB=Object.prototype,lB=[].push,eE=Zw(function(){function e(){}return!(us(function(){},[],e)instanceof e)}),rE=!Zw(function(){us(function(){})}),Xw=eE||rE;nB({target:"Reflect",stat:!0,forced:Xw,sham:Xw},{construct:function(r,t){Qw(r),oB(t);var n=arguments.length<3?r:Qw(arguments[2]);if(rE&&!eE)return us(r,t,n);if(r===n){switch(t.length){case 0:return new r;case 1:return new r(t[0]);case 2:return new r(t[0],t[1]);case 3:return new r(t[0],t[1],t[2]);case 4:return new r(t[0],t[1],t[2],t[3])}var i=[null];return os(lB,i,t),new(os(aB,r,i))}var o=n.prototype,u=uB(Jw(o)?o:sB),l=os(r,u,t);return Jw(l)?l:u}})});var iE=a((J7,nE)=>{"use strict";tE();var cB=K();nE.exports=cB.Reflect.construct});var oE=a((X7,aE)=>{"use strict";var fB=iE();aE.exports=fB});var sE=a((Z7,uE)=>{"use strict";var vB=oE();uE.exports=vB});var cE=a((ez,lE)=>{"use strict";var pB=sE();lE.exports=pB});var Ii=a((rz,fE)=>{"use strict";fE.exports=cE()});var pE=a((tz,vE)=>{vE.exports=Ii()});var SE=a((fz,xE)=>{"use strict";var dB=C();xE.exports=dB(function(){if(typeof ArrayBuffer=="function"){var e=new ArrayBuffer(8);Object.isExtensible(e)&&Object.defineProperty(e,"a",{value:8})}})});var TE=a((vz,EE)=>{"use strict";var hB=C(),mB=L(),gB=be(),wE=SE(),Ci=Object.isExtensible,yB=hB(function(){Ci(1)});EE.exports=yB||wE?function(r){return!mB(r)||wE&&gB(r)==="ArrayBuffer"?!1:Ci?Ci(r):!0}:Ci});var OE=a((pz,PE)=>{"use strict";var qB=C();PE.exports=!qB(function(){return Object.isExtensible(Object.preventExtensions({}))})});var ds=a((dz,kE)=>{"use strict";var bB=q(),xB=A(),SB=Mr(),wB=L(),fs=W(),EB=ee().f,IE=qt(),TB=Ka(),vs=TE(),PB=Ir(),OB=OE(),CE=!1,$e=PB("meta"),IB=0,ps=function(e){EB(e,$e,{value:{objectID:"O"+IB++,weakData:{}}})},CB=function(e,r){if(!wB(e))return typeof e=="symbol"?e:(typeof e=="string"?"S":"P")+e;if(!fs(e,$e)){if(!vs(e))return"F";if(!r)return"E";ps(e)}return e[$e].objectID},kB=function(e,r){if(!fs(e,$e)){if(!vs(e))return!0;if(!r)return!1;ps(e)}return e[$e].weakData},RB=function(e){return OB&&CE&&vs(e)&&!fs(e,$e)&&ps(e),e},_B=function(){AB.enable=function(){},CE=!0;var e=IE.f,r=xB([].splice),t={};t[$e]=1,e(t).length&&(IE.f=function(n){for(var i=e(n),o=0,u=i.length;o<u;o++)if(i[o]===$e){r(i,o,1);break}return i},bB({target:"Object",stat:!0,forced:!0},{getOwnPropertyNames:TB.f}))},AB=kE.exports={enable:_B,fastKey:CB,getWeakData:kB,onFreeze:RB};SB[$e]=!0});var AE=a((hz,_E)=>{"use strict";var NB=q(),MB=R(),jB=ds(),LB=C(),$B=xe(),FB=ce(),DB=Qn(),BB=N(),GB=L(),HB=tr(),WB=Ie(),UB=ee().f,KB=bt().forEach,VB=G(),RE=Ue(),YB=RE.set,zB=RE.getterFor;_E.exports=function(e,r,t){var n=e.indexOf("Map")!==-1,i=e.indexOf("Weak")!==-1,o=n?"set":"add",u=MB[e],l=u&&u.prototype,s={},c;if(!VB||!BB(u)||!(i||l.forEach&&!LB(function(){new u().entries().next()})))c=t.getConstructor(r,e,n,o),jB.enable();else{c=r(function(v,d){YB(DB(v,f),{type:e,collection:new u}),HB(d)||FB(d,v[o],{that:v,AS_ENTRIES:n})});var f=c.prototype,p=zB(e);KB(["add","clear","delete","forEach","get","has","set","keys","values","entries"],function(v){var d=v==="add"||v==="set";v in l&&!(i&&v==="clear")&&$B(f,v,function(h,m){var g=p(this).collection;if(!d&&i&&!GB(h))return v==="get"?void 0:!1;var b=g[v](h===0?0:h,m);return d?this:b})}),i||UB(f,"size",{configurable:!0,get:function(){return p(this).collection.size}})}return WB(c,e,!1,!0),s[e]=c,NB({global:!0,forced:!0},s),i||t.setStrong(c,e,n),c}});var ME=a((mz,NE)=>{"use strict";var QB=Pe();NE.exports=function(e,r,t){for(var n in r)t&&t.unsafe&&e[n]?e[n]=r[n]:QB(e,n,r[n],t);return e}});var GE=a((gz,BE)=>{"use strict";var jE=Ke(),JB=Cn(),LE=ME(),XB=V(),ZB=Qn(),e3=tr(),r3=ce(),t3=Sn(),ki=wn(),n3=Ao(),Jt=G(),$E=ds().fastKey,DE=Ue(),FE=DE.set,hs=DE.getterFor;BE.exports={getConstructor:function(e,r,t,n){var i=e(function(c,f){ZB(c,o),FE(c,{type:r,index:jE(null),first:null,last:null,size:0}),Jt||(c.size=0),e3(f)||r3(f,c[n],{that:c,AS_ENTRIES:t})}),o=i.prototype,u=hs(r),l=function(c,f,p){var v=u(c),d=s(c,f),h,m;return d?d.value=p:(v.last=d={index:m=$E(f,!0),key:f,value:p,previous:h=v.last,next:null,removed:!1},v.first||(v.first=d),h&&(h.next=d),Jt?v.size++:c.size++,m!=="F"&&(v.index[m]=d)),c},s=function(c,f){var p=u(c),v=$E(f),d;if(v!=="F")return p.index[v];for(d=p.first;d;d=d.next)if(d.key===f)return d};return LE(o,{clear:function(){for(var f=this,p=u(f),v=p.first;v;)v.removed=!0,v.previous&&(v.previous=v.previous.next=null),v=v.next;p.first=p.last=null,p.index=jE(null),Jt?p.size=0:f.size=0},delete:function(c){var f=this,p=u(f),v=s(f,c);if(v){var d=v.next,h=v.previous;delete p.index[v.index],v.removed=!0,h&&(h.next=d),d&&(d.previous=h),p.first===v&&(p.first=d),p.last===v&&(p.last=h),Jt?p.size--:f.size--}return!!v},forEach:function(f){for(var p=u(this),v=XB(f,arguments.length>1?arguments[1]:void 0),d;d=d?d.next:p.first;)for(v(d.value,d.key,this);d&&d.removed;)d=d.previous},has:function(f){return!!s(this,f)}}),LE(o,t?{get:function(f){var p=s(this,f);return p&&p.value},set:function(f,p){return l(this,f===0?0:f,p)}}:{add:function(f){return l(this,f=f===0?0:f,f)}}),Jt&&JB(o,"size",{configurable:!0,get:function(){return u(this).size}}),i},setStrong:function(e,r,t){var n=r+" Iterator",i=hs(r),o=hs(n);t3(e,r,function(u,l){FE(this,{type:n,target:u,state:i(u),kind:l,last:null})},function(){for(var u=o(this),l=u.kind,s=u.last;s&&s.removed;)s=s.previous;return!u.target||!(u.last=s=s?s.next:u.state.first)?(u.target=null,ki(void 0,!0)):ki(l==="keys"?s.key:l==="values"?s.value:[s.key,s.value],!1)},t?"entries":"values",!t,!0),n3(r)}}});var HE=a(()=>{"use strict";var i3=AE(),a3=GE();i3("Map",function(e){return function(){return e(this,arguments.length?arguments[0]:void 0)}},a3)});var WE=a(()=>{"use strict";HE()});var KE=a((Sz,UE)=>{"use strict";UE.exports=function(e,r){return r===1?function(t,n){return t[e](n)}:function(t,n,i){return t[e](n,i)}}});var ie=a((wz,YE)=>{"use strict";var o3=H(),Ri=KE(),VE=o3("Map");YE.exports={Map:VE,set:Ri("set",2),get:Ri("get",1),has:Ri("has",1),remove:Ri("delete",1),proto:VE.prototype}});var ms=a(()=>{"use strict";var u3=q(),s3=A(),l3=F(),c3=nr(),f3=ce(),_i=ie(),zE=J(),v3=C(),QE=_i.Map,p3=_i.has,d3=_i.get,h3=_i.set,m3=s3([].push),g3=zE||v3(function(){return QE.groupBy("ab",function(e){return e}).get("a").length!==1});u3({target:"Map",stat:!0,forced:zE||g3},{groupBy:function(r,t){c3(r),l3(t);var n=new QE,i=0;return f3(r,function(o){var u=t(o,i++);p3(n,u)?m3(d3(n,u),o):h3(n,u,[o])}),n}})});var Y=a((Pz,JE)=>{"use strict";var y3=He(),q3=TypeError;JE.exports=function(e){if(typeof e=="object"&&"size"in e&&"has"in e&&"get"in e&&"set"in e&&"delete"in e&&"entries"in e)return e;throw new q3(y3(e)+" is not a map")}});var ys=a(()=>{"use strict";var b3=q(),x3=Y(),gs=ie(),S3=J(),w3=gs.get,E3=gs.has,T3=gs.set;b3({target:"Map",proto:!0,real:!0,forced:S3},{getOrInsert:function(r,t){return E3(x3(this),r)?w3(this,r):(T3(this,r,t),t)}})});var bs=a(()=>{"use strict";var P3=q(),O3=F(),I3=Y(),qs=ie(),C3=J(),k3=qs.get,R3=qs.has,_3=qs.set;P3({target:"Map",proto:!0,real:!0,forced:C3},{getOrInsertComputed:function(r,t){if(I3(this),O3(t),R3(this,r))return k3(this,r);r===0&&1/r===-1/0&&(r=0);var n=t(r);return _3(this,r,n),n}})});var ZE=a((Rz,XE)=>{"use strict";pr();WE();ms();ys();bs();yt();lr();var A3=K();XE.exports=A3.Map});var rT=a((_z,eT)=>{"use strict";var N3=ZE();dr();eT.exports=N3});var xs=a(()=>{"use strict";ys()});var Ss=a(()=>{"use strict";bs()});var tT=a(()=>{"use strict";ms()});var iT=a((Fz,nT)=>{"use strict";var M3=rT();xs();Ss();tT();nT.exports=M3});var oT=a((Dz,aT)=>{"use strict";var j3=V(),L3=Q(),$3=Z(),F3=ce();aT.exports=function(e,r,t){return function(i){var o=$3(i),u=arguments.length,l=u>1?arguments[1]:void 0,s=l!==void 0,c=s?j3(l,u>2?arguments[2]:void 0):void 0,f=new e,p=0;return F3(o,function(v){var d=s?c(v,p++):v;t?r(f,L3(d)[0],d[1]):r(f,d)}),f}}});var sT=a(()=>{"use strict";var D3=q(),uT=ie(),B3=oT();D3({target:"Map",stat:!0,forced:!0},{from:B3(uT.Map,uT.set,!0)})});var cT=a((Hz,lT)=>{"use strict";var G3=Q();lT.exports=function(e,r,t){return function(){for(var i=new e,o=arguments.length,u=0;u<o;u++){var l=arguments[u];t?r(i,G3(l)[0],l[1]):r(i,l)}return i}}});var vT=a(()=>{"use strict";var H3=q(),fT=ie(),W3=cT();H3({target:"Map",stat:!0,forced:!0},{of:W3(fT.Map,fT.set,!0)})});var dT=a(()=>{"use strict";var U3=q(),K3=D(),V3=ce(),Y3=N(),pT=F(),z3=ie().Map;U3({target:"Map",stat:!0,forced:!0},{keyBy:function(r,t){var n=Y3(this)?this:z3,i=new n;pT(t);var o=pT(i.set);return V3(r,function(u){K3(o,i,t(u),u)}),i}})});var hT=a(()=>{"use strict";var Q3=q(),J3=Y(),X3=ie().remove;Q3({target:"Map",proto:!0,real:!0,forced:!0},{deleteAll:function(){for(var r=J3(this),t=!0,n,i=0,o=arguments.length;i<o;i++)n=X3(r,arguments[i]),t=t&&n;return!!t}})});var gT=a(()=>{"use strict";var Z3=q(),e4=Y(),ws=ie(),r4=ws.get,t4=ws.has,mT=ws.set;Z3({target:"Map",proto:!0,real:!0,forced:!0},{emplace:function(r,t){var n=e4(this),i,o;return t4(n,r)?(i=r4(n,r),"update"in t&&(i=t.update(i,r,n),mT(n,r,i)),i):(o=t.insert(r,n),mT(n,r,o),o)}})});var qT=a((Xz,yT)=>{"use strict";var n4=D();yT.exports=function(e,r,t){for(var n=t?e:e.iterator,i=e.next,o,u;!(o=n4(i,n)).done;)if(u=r(o.value),u!==void 0)return u}});var ge=a((Zz,bT)=>{"use strict";var i4=qT();bT.exports=function(e,r,t){return t?i4(e.entries(),function(n){return r(n[1],n[0])},!0):e.forEach(r)}});var xT=a(()=>{"use strict";var a4=q(),o4=V(),u4=Y(),s4=ge();a4({target:"Map",proto:!0,real:!0,forced:!0},{every:function(r){var t=u4(this),n=o4(r,arguments.length>1?arguments[1]:void 0);return s4(t,function(i,o){if(!n(i,o,t))return!1},!0)!==!1}})});var wT=a(()=>{"use strict";var l4=q(),c4=V(),f4=Y(),ST=ie(),v4=ge(),p4=ST.Map,d4=ST.set;l4({target:"Map",proto:!0,real:!0,forced:!0},{filter:function(r){var t=f4(this),n=c4(r,arguments.length>1?arguments[1]:void 0),i=new p4;return v4(t,function(o,u){n(o,u,t)&&d4(i,u,o)}),i}})});var ET=a(()=>{"use strict";var h4=q(),m4=V(),g4=Y(),y4=ge();h4({target:"Map",proto:!0,real:!0,forced:!0},{find:function(r){var t=g4(this),n=m4(r,arguments.length>1?arguments[1]:void 0),i=y4(t,function(o,u){if(n(o,u,t))return{value:o}},!0);return i&&i.value}})});var TT=a(()=>{"use strict";var q4=q(),b4=V(),x4=Y(),S4=ge();q4({target:"Map",proto:!0,real:!0,forced:!0},{findKey:function(r){var t=x4(this),n=b4(r,arguments.length>1?arguments[1]:void 0),i=S4(t,function(o,u){if(n(o,u,t))return{key:u}},!0);return i&&i.key}})});var OT=a((sQ,PT)=>{"use strict";PT.exports=function(e,r){return e===r||e!==e&&r!==r}});var IT=a(()=>{"use strict";var w4=q(),E4=OT(),T4=Y(),P4=ge();w4({target:"Map",proto:!0,real:!0,forced:!0},{includes:function(r){return P4(T4(this),function(t){if(E4(t,r))return!0},!0)===!0}})});var CT=a(()=>{"use strict";var O4=q(),I4=Y(),C4=ge();O4({target:"Map",proto:!0,real:!0,forced:!0},{keyOf:function(r){var t=C4(I4(this),function(n,i){if(n===r)return{key:i}},!0);return t&&t.key}})});var RT=a(()=>{"use strict";var k4=q(),R4=V(),_4=Y(),kT=ie(),A4=ge(),N4=kT.Map,M4=kT.set;k4({target:"Map",proto:!0,real:!0,forced:!0},{mapKeys:function(r){var t=_4(this),n=R4(r,arguments.length>1?arguments[1]:void 0),i=new N4;return A4(t,function(o,u){M4(i,n(o,u,t),o)}),i}})});var AT=a(()=>{"use strict";var j4=q(),L4=V(),$4=Y(),_T=ie(),F4=ge(),D4=_T.Map,B4=_T.set;j4({target:"Map",proto:!0,real:!0,forced:!0},{mapValues:function(r){var t=$4(this),n=L4(r,arguments.length>1?arguments[1]:void 0),i=new D4;return F4(t,function(o,u){B4(i,u,n(o,u,t))}),i}})});var NT=a(()=>{"use strict";var G4=q(),H4=Y(),W4=ce(),U4=ie().set;G4({target:"Map",proto:!0,real:!0,arity:1,forced:!0},{merge:function(r){for(var t=H4(this),n=arguments.length,i=0;i<n;)W4(arguments[i++],function(o,u){U4(t,o,u)},{AS_ENTRIES:!0});return t}})});var MT=a(()=>{"use strict";var K4=q(),V4=F(),Y4=Y(),z4=ge(),Q4=TypeError;K4({target:"Map",proto:!0,real:!0,forced:!0},{reduce:function(r){var t=Y4(this),n=arguments.length<2,i=n?void 0:arguments[1];if(V4(r),z4(t,function(o,u){n?(n=!1,i=o):i=r(i,o,u,t)}),n)throw new Q4("Reduce of empty map with no initial value");return i}})});var jT=a(()=>{"use strict";var J4=q(),X4=V(),Z4=Y(),eG=ge();J4({target:"Map",proto:!0,real:!0,forced:!0},{some:function(r){var t=Z4(this),n=X4(r,arguments.length>1?arguments[1]:void 0);return eG(t,function(i,o){if(n(i,o,t))return!0},!0)===!0}})});var $T=a(()=>{"use strict";var rG=q(),LT=F(),tG=Y(),Es=ie(),nG=TypeError,iG=Es.get,aG=Es.has,oG=Es.set;rG({target:"Map",proto:!0,real:!0,forced:!0},{update:function(r,t){var n=tG(this),i=arguments.length;LT(t);var o=aG(n,r);if(!o&&i<3)throw new nG("Updating absent value");var u=o?iG(n,r):LT(i>2?arguments[2]:void 0)(r,n);return oG(n,r,t(u,r,n)),n}})});var Ps=a((TQ,FT)=>{"use strict";var Ai=D(),Ts=F(),Ni=N(),uG=Q(),sG=TypeError;FT.exports=function(r,t){var n=uG(this),i=Ts(n.get),o=Ts(n.has),u=Ts(n.set),l=arguments.length>2?arguments[2]:void 0,s;if(!Ni(t)&&!Ni(l))throw new sG("At least one callback required");return Ai(o,n,r)?(s=Ai(i,n,r),Ni(t)&&(s=t(s),Ai(u,n,r,s))):Ni(l)&&(s=l(),Ai(u,n,r,s)),s}});var DT=a(()=>{"use strict";var lG=q(),cG=Ps();lG({target:"Map",proto:!0,real:!0,forced:!0},{upsert:cG})});var BT=a(()=>{"use strict";var fG=q(),vG=Ps();fG({target:"Map",proto:!0,real:!0,name:"upsert",forced:!0},{updateOrInsert:vG})});var HT=a((kQ,GT)=>{"use strict";var pG=iT();sT();vT();dT();hT();gT();xT();wT();ET();TT();IT();xs();Ss();CT();RT();AT();NT();MT();jT();$T();DT();BT();GT.exports=pG});var UT=a((RQ,WT)=>{"use strict";WT.exports=HT()});var VT=a(()=>{"use strict";var dG=q(),hG=rt(),mG=Pa().indexOf,gG=Uu(),Os=hG([].indexOf),KT=!!Os&&1/Os([1],1,-0)<0,yG=KT||!gG("indexOf");dG({target:"Array",proto:!0,forced:yG},{indexOf:function(r){var t=arguments.length>1?arguments[1]:void 0;return KT?Os(this,r,t)||0:mG(this,r,t)}})});var zT=a((NQ,YT)=>{"use strict";VT();var qG=ae();YT.exports=qG("Array","indexOf")});var JT=a((MQ,QT)=>{"use strict";var bG=B(),xG=zT(),Is=Array.prototype;QT.exports=function(e){var r=e.indexOf;return e===Is||bG(Is,e)&&r===Is.indexOf?xG:r}});var ZT=a((jQ,XT)=>{"use strict";var SG=JT();XT.exports=SG});var rP=a((LQ,eP)=>{"use strict";var wG=ZT();eP.exports=wG});var nP=a(($Q,tP)=>{"use strict";var EG=rP();tP.exports=EG});var aP=a((FQ,iP)=>{"use strict";iP.exports=nP()});var wP=a(()=>{"use strict";var IG=q(),CG=Z(),SP=gn(),kG=C(),RG=kG(function(){SP(1)});IG({target:"Object",stat:!0,forced:RG},{keys:function(r){return SP(CG(r))}})});var TP=a((GJ,EP)=>{"use strict";wP();var _G=K();EP.exports=_G.Object.keys});var OP=a((HJ,PP)=>{"use strict";var AG=TP();PP.exports=AG});var CP=a((WJ,IP)=>{"use strict";var NG=OP();IP.exports=NG});var RP=a((UJ,kP)=>{"use strict";var MG=CP();kP.exports=MG});var AP=a((KJ,_P)=>{"use strict";_P.exports=RP()});var MP=a((VJ,NP)=>{NP.exports=AP()});var Vs=`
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

  .topbar-left {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
  }

  .topbar-right {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;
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
`;function $i(){return`pin_${Date.now()}_${Math.random().toString(36).substr(2,9)}`}function Zr(e=window.location.href){let r=new URL(e);return r.hash="",r.href}function Jr(e){let t=window.getComputedStyle(e).overflowY;return t!=="auto"&&t!=="scroll"&&t!=="overlay"?!1:e.scrollHeight>e.clientHeight+10}function Ys(e){let r=e,t=null,n=0;for(;r&&r!==document.body;){if(Jr(r)){let i=r.scrollHeight-r.clientHeight;i>n&&(n=i,t=r)}r=r.parentElement}if(document.body&&Jr(document.body)){let i=document.body.scrollHeight-document.body.clientHeight;i>n&&(n=i,t=document.body)}return t}function Fi(){if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let e=["[data-scroll-container]",".scroll-container",".main-content","main",'[role="main"]',".content-wrapper"];for(let i of e){let o=document.querySelector(i);if(o&&Jr(o))return o}let r=null,t=0,n=i=>{if(Jr(i)){let o=i.scrollHeight-i.clientHeight;o>50&&o>t&&(t=o,r=i)}};if(document.body){let i=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT),o=i.currentNode;for(;o;)n(o),o=i.nextNode()}return r&&t>100?r:window}function Xr(){if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let e=Math.floor(window.innerWidth/2),r=Math.floor(window.innerHeight/2),t=document.elementFromPoint(e,r),n=t instanceof Element?t:t?.parentElement||null,i=Ys(n);return i||Fi()}function zs(e){let r=Ys(e);return r||Fi()}function eO(e){let r=i=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(i):i.replace(/([ !"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g,"\\$1");if(e.id)return`#${r(e.id)}`;let t=[],n=e;for(;n&&n!==document.body&&n!==document.documentElement;){let i=n.tagName.toLowerCase();if(n.id){i=`#${n.id}`,t.unshift(i);break}else{let o=n.parentElement;if(o){let u=Array.from(o.children).filter(l=>l.tagName.toLowerCase()===n.tagName.toLowerCase());if(u.length>1){let l=u.indexOf(n)+1;i+=`:nth-of-type(${l})`}}t.unshift(i),n=n.parentElement}}return t.join(" > ")}function rr(e){if(e===window)return{scrollY:window.scrollY,scrollHeight:document.documentElement.scrollHeight,clientHeight:window.innerHeight};{let r=e;return{scrollY:r.scrollTop,scrollHeight:r.scrollHeight,clientHeight:r.clientHeight}}}function en(e,r){e===window?window.scrollTo({top:r,behavior:"smooth"}):e.scrollTo({top:r,behavior:"smooth"})}function Di(e){if(!e)return Xr();try{let r=document.querySelector(e);if(r&&Jr(r))return r}catch(r){console.warn("[Page Pins] Invalid container selector:",e,r)}return Xr()}function Bi(e){let r=e||Fi(),{scrollY:t,scrollHeight:n,clientHeight:i}=rr(r),o=n-i;return o<=10?0:Math.round(t/o*100)}function Qs(){let e=Xr(),{scrollY:r}=rr(e),t=Bi(e),n=`Page ${t}%`,i=null;return e!==window&&e instanceof Element&&(i=eO(e)),{id:$i(),label:n,defaultLabel:n,type:"page",anchor:null,scrollY:r,percent:t,createdAt:Date.now(),isInvalid:!1,containerSelector:i}}var Hi="page_pins_data";async function rn(){let r=(await chrome.storage.local.get(Hi))[Hi];return r?r.version<1?{...r,version:1}:r:{version:1,pins:{}}}async function Wi(e){await chrome.storage.local.set({[Hi]:e})}async function Js(){let e=Zr();return(await rn()).pins[e]||[]}async function tn(e){let r=Zr(),t=await rn();t.pins[r]||(t.pins[r]=[]),t.pins[r].push(e),await Wi(t),console.log(`[Page Pins] Pin added: ${e.label} (${e.id})`)}async function Be(e,r){let t=Zr(),n=await rn(),i=n.pins[t];if(!i)return;let o=i.findIndex(u=>u.id===e);o!==-1&&(n.pins[t][o]={...i[o],...r},await Wi(n),console.log(`[Page Pins] Pin updated: ${e}`))}async function Xs(e){let r=Zr(),t=await rn(),n=t.pins[r];n&&(t.pins[r]=n.filter(i=>i.id!==e),t.pins[r].length===0&&delete t.pins[r],await Wi(t),console.log(`[Page Pins] Pin deleted: ${e}`))}var j$=y(Nr(),1),L$=y(Pn(),1),$$=y(Gn(),1),F$=y(Wn(),1),D$=y(Un(),1);var yu=y(Yr(),1);function Vg(e,r,t,n,i,o,u){try{var l=e[o](u),s=l.value}catch(c){return void t(c)}l.done?r(s):yu.default.resolve(s).then(n,i)}function ke(e){return function(){var r=this,t=arguments;return new yu.default(function(n,i){var o=e.apply(r,t);function u(s){Vg(o,n,i,u,l,"next",s)}function l(s){Vg(o,n,i,u,l,"throw",s)}u(void 0)})}}function At(e,r){this.v=e,this.k=r}function me(e){return new At(e,0)}var qu=y(Yr(),1),ny=y(he(),1),iy=y(oi(),1);function fe(e){return function(){return new Nt(e.apply(this,arguments))}}function Nt(e){var r,t;function n(o,u){try{var l=e[o](u),s=l.value,c=s instanceof At;qu.default.resolve(c?s.v:s).then(function(f){if(c){var p=o==="return"?"return":"next";if(!s.k||f.done)return n(p,f);f=e[p](f).value}i(l.done?"return":"normal",f)},function(f){n("throw",f)})}catch(f){i("throw",f)}}function i(o,u){switch(o){case"return":r.resolve({value:u,done:!0});break;case"throw":r.reject(u);break;default:r.resolve({value:u,done:!1})}(r=r.next)?n(r.key,r.arg):t=null}this._invoke=function(o,u){return new qu.default(function(l,s){var c={key:o,arg:u,resolve:l,reject:s,next:null};t?t=t.next=c:(r=t=c,n(o,u))})},typeof e.return!="function"&&(this.return=void 0)}Nt.prototype[typeof ny.default=="function"&&iy.default||"@@asyncIterator"]=function(){return this},Nt.prototype.next=function(e){return this._invoke("next",e)},Nt.prototype.throw=function(e){return this._invoke("throw",e)},Nt.prototype.return=function(e){return this._invoke("return",e)};var B$=y(ue(),1),G$=y(Ib(),1);function ne(e){var r,t=N$(e)?e.startContainer:e;return(r=t.ownerDocument)!==null&&r!==void 0?r:t}function N$(e){return"startContainer"in e}function Me(e){if(M$(e))return e;var r=e,t=ne(r).createRange();return t.selectNodeContents(r),t}function M$(e){return"startContainer"in e}var Fb=y(Bu(),1);function Db(e){if((0,Fb.default)(e))return e}var Zb=y(he(),1),ex=y(Hn(),1),rx=y(Hu(),1);function tx(e,r){var t=e==null?null:typeof Zb.default<"u"&&(0,ex.default)(e)||e["@@iterator"];if(t!=null){var n,i,o,u,l=[],s=!0,c=!1;try{if(o=(t=t.call(e)).next,r===0){if(Object(t)!==t)return;s=!1}else for(;!(s=(n=o.call(t)).done)&&((0,rx.default)(l).call(l,n.value),l.length!==r);s=!0);}catch(f){c=!0,i=f}finally{try{if(!s&&t.return!=null&&(u=t.return(),Object(u)!==u))return}finally{if(c)throw i}}return l}}var nx=y(qa(),1),ix=y(Tn(),1);function Kt(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=Array(r);t<r;t++)n[t]=e[t];return n}function xi(e,r){if(e){var t;if(typeof e=="string")return Kt(e,r);var n=(0,nx.default)(t={}.toString.call(e)).call(t,8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?(0,ix.default)(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Kt(e,r):void 0}}function ax(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function je(e,r){return Db(e)||tx(e,r)||xi(e,r)||ax()}var ox=y(he(),1),ux=y(oi(),1),sx=y(Gt(),1),Vt=y(Yr(),1);function qr(e){var r,t,n,i=2;for(typeof ox.default<"u"&&(t=ux.default,n=sx.default);i--;){if(t&&(r=e[t])!=null)return r.call(e);if(n&&(r=e[n])!=null)return new Si(r.call(e));t="@@asyncIterator",n="@@iterator"}throw new TypeError("Object is not async iterable")}function Si(e){function r(t){if(Object(t)!==t)return Vt.default.reject(new TypeError(t+" is not an object."));var n=t.done;return Vt.default.resolve(t.value).then(function(i){return{value:i,done:n}})}return Si=function(n){this.s=n,this.n=n.next},Si.prototype={s:null,n:null,next:function(){return r(this.n.apply(this.s,arguments))},return:function(n){var i=this.s.return;return i===void 0?Vt.default.resolve({value:n,done:!0}):r(i.apply(this.s,arguments))},throw:function(n){var i=this.s.return;return i===void 0?Vt.default.reject(n):r(i.apply(this.s,arguments))}},new Si(e)}var dD=y(ue(),1);var lx=y(Bu(),1);function cx(e){if((0,lx.default)(e))return Kt(e)}var fx=y(he(),1),vx=y(Hn(),1),px=y(Tn(),1);function dx(e){if(typeof fx.default<"u"&&(0,vx.default)(e)!=null||e["@@iterator"]!=null)return(0,px.default)(e)}function hx(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Yt(e){return cx(e)||dx(e)||xi(e)||hx()}var sD=y(ue(),1),lD=y(kx(),1),cD=y(_x(),1),fD=y(eS(),1),vD=y(qS(),1),pD=y(zu(),1);var Rs=y(ue(),1);var tB=y(ue(),1);var Ju=y(ue(),1);function zt(e,r){return e.equals?e.equals(r):r.equals?r.equals(e):e===r}function AS(e,r){return zt(e.startChunk,r.startChunk)&&zt(e.endChunk,r.endChunk)&&e.startIndex===r.startIndex&&e.endIndex===r.endIndex}function Je(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}var Qu=y(Lt(),1);var Qt=y(he(),1),NS=y(Gt(),1);function Le(e){"@babel/helpers - typeof";return Le=typeof Qt.default=="function"&&typeof NS.default=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Qt.default=="function"&&r.constructor===Qt.default&&r!==Qt.default.prototype?"symbol":typeof r},Le(e)}var KS=y(US(),1);function VS(e,r){if(Le(e)!="object"||!e)return e;var t=e[KS.default];if(t!==void 0){var n=t.call(e,r||"default");if(Le(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(r==="string"?String:Number)(e)}function wi(e){var r=VS(e,"string");return Le(r)=="symbol"?r:r+""}function YS(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),(0,Qu.default)(e,wi(n.key),n)}}function Qr(e,r,t){return r&&YS(e.prototype,r),t&&YS(e,t),(0,Qu.default)(e,"prototype",{writable:!1}),e}var zS=y(Lt(),1);function Xe(e,r,t){return(r=wi(r))in e?(0,zS.default)(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var QS=y(Nr(),1);var Ei="Iterator exhausted before seek ended.",br=function(){function e(r){Je(this,e),this.chunker=r,Xe(this,"currentChunkPosition",0),Xe(this,"offsetInChunk",0),this.seekTo(0)}return Qr(e,[{key:"currentChunk",get:function(){return this.chunker.currentChunk}},{key:"position",get:function(){return this.currentChunkPosition+this.offsetInChunk}},{key:"read",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;return this._readOrSeekTo(!0,this.position+t,n,i)}},{key:"readTo",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;return this._readOrSeekTo(!0,t,n)}},{key:"seekBy",value:function(t){this.seekTo(this.position+t)}},{key:"seekTo",value:function(t){this._readOrSeekTo(!1,t)}},{key:"seekToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._readOrSeekToChunk(!1,t,n)}},{key:"readToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._readOrSeekToChunk(!0,t,n)}},{key:"_readOrSeekToChunk",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=this.position,u="";if(this.chunker.precedesCurrentChunk(n))for(;!zt(this.currentChunk,n);){var p=this._readToPreviousChunk(),v=je(p,2),d=v[0],h=v[1];if(t&&(u=d+u),h===null)throw new RangeError(Ei)}else for(;!zt(this.currentChunk,n);){var l=this._readToNextChunk(),s=je(l,2),c=s[0],f=s[1];if(t&&(u+=c),f===null)throw new RangeError(Ei)}var m=this.currentChunkPosition+i;if(!t)this.seekTo(m);else return m>=this.position?u+=this.readTo(m):m>=o?(this.seekTo(m),u=(0,QS.default)(u).call(u,0,m-o)):(this.seekTo(o),u=this.readTo(m)),u}},{key:"_readOrSeekTo",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1,u="";if(this.position<=n)for(;;){var l=this.currentChunkPosition+this.currentChunk.data.length;if(l<=n){var s=this._readToNextChunk(),c=je(s,2),f=c[0],p=c[1];if(t&&(u+=f),p===null){if(this.position===n||o)break;throw new RangeError(Ei)}}else{var v=i?this.currentChunk.data.length:n-this.currentChunkPosition;t&&(u+=this.currentChunk.data.substring(this.offsetInChunk,v)),this.offsetInChunk=v,i&&this.seekBy(0);break}}else for(;this.position>n;)if(this.currentChunkPosition<=n){var d=i?0:n-this.currentChunkPosition;t&&(u=this.currentChunk.data.substring(d,this.offsetInChunk)+u),this.offsetInChunk=d;break}else{var h=this._readToPreviousChunk(),m=je(h,2),g=m[0],b=m[1];if(t&&(u=g+u),b===null){if(o)break;throw new RangeError(Ei)}}if(t)return u}},{key:"_readToNextChunk",value:function(){var t=this.currentChunk.data.substring(this.offsetInChunk),n=this.currentChunk.data.length,i=this.chunker.nextChunk();return i!==null?(this.currentChunkPosition+=n,this.offsetInChunk=0):this.offsetInChunk=n,[t,i]}},{key:"_readToPreviousChunk",value:function(){var t=this.currentChunk.data.substring(0,this.offsetInChunk),n=this.chunker.previousChunk();return n!==null?(this.currentChunkPosition-=this.currentChunk.data.length,this.offsetInChunk=this.currentChunk.data.length):this.offsetInChunk=0,[t,n]}}]),e}();function XS(e,r){return Xu.apply(this,arguments)}function Xu(){return Xu=ke(Ju.default.mark(function e(r,t){var n,i,o,u,l,s,c,f,p,v,d,h,m,g,b,x,k,O,S,E,w,P,j=arguments;return Ju.default.wrap(function(I){for(;;)switch(I.prev=I.next){case 0:n=j.length>2&&j[2]!==void 0?j[2]:{},i=n.minimalContext,o=i===void 0?!1:i,u=n.minimumQuoteLength,l=u===void 0?0:u,s=n.maxWordLength,c=s===void 0?50:s,f=new br(t()),p=new br(t()),f.seekToChunk(r.startChunk,r.startIndex),v=f.readToChunk(r.endChunk,r.endIndex),d="",h="",m=function(){return d.length+v.length+h.length},m()<l&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),g=Math.floor((l-m())/2),d=f.read(-g,!1,!0)+d,m()<l&&(f.seekToChunk(r.endChunk,r.endIndex+h.length),b=l-m(),h=h+f.read(b,!1,!0),m()<l&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),x=l-m(),d=f.read(-x,!1,!0)+d))),o||(f.seekToChunk(r.startChunk,r.startIndex-d.length),d=Ti(f,c,!0)+d,f.seekToChunk(r.endChunk,r.endIndex+h.length),h=h+Ti(f,c,!1));case 11:return k={type:"TextQuoteSelector",exact:v,prefix:d,suffix:h},O=Pi(k)(t()),I.next=16,O.next();case 16:if(S=I.sent,!(!S.done&&AS(S.value,r))){I.next=21;break}return I.next=20,O.next();case 20:S=I.sent;case 21:if(!S.done){I.next=23;break}return I.abrupt("return",k);case 23:if(E=S.value,f.seekToChunk(r.startChunk,r.startIndex-d.length),p.seekToChunk(E.startChunk,E.startIndex-d.length),w=JS(f,p,!0),w!==void 0&&!o&&(w=Ti(f,c,!0)+w),f.seekToChunk(r.endChunk,r.endIndex+h.length),p.seekToChunk(E.endChunk,E.endIndex+h.length),P=JS(f,p,!1),P!==void 0&&!o&&(P=P+Ti(f,c,!1)),!o){I.next=44;break}if(!(w!==void 0&&(P===void 0||w.length<=P.length))){I.next=37;break}d=w+d,I.next=42;break;case 37:if(P===void 0){I.next=41;break}h=h+P,I.next=42;break;case 41:throw new Error("Target cannot be disambiguated; how could that have happened\u203D");case 42:I.next=46;break;case 44:w!==void 0&&(d=w+d),P!==void 0&&(h=h+P);case 46:I.next=11;break;case 48:case"end":return I.stop()}},e)})),Xu.apply(this,arguments)}function JS(e,r,t){for(var n="";;){var i=void 0;try{i=e.read(t?-1:1)}catch{return}n=t?i+n:n+i;var o=void 0;try{o=r.read(t?-1:1)}catch(u){if(!(u instanceof RangeError))throw u}if(i!==o)return n}}function Ti(e){for(var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1/0,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,n="";n.length<r;){var i=void 0;try{i=e.read(t?-1:1)}catch(o){if(!(o instanceof RangeError))throw o;break}if(qD(i)){e.seekBy(t?1:-1);break}n=t?i+n:n+i}return n}function qD(e){return/^\s+$/.test(e)}var Fw=y(Nr(),1),Dw=y(Pn(),1),Bw=y(Gn(),1),Gw=y(Wn(),1),Hw=y(Un(),1);var rs=y(ue(),1),Ww=y(xw(),1),Uw=y(jw(),1);function Lw(e,r){var t;if(typeof Bw.default>"u"||(0,Gw.default)(e)==null){if(Array.isArray(e)||(t=rB(e))||r&&e&&typeof e.length=="number"){t&&(e=t);var n=0,i=function(){};return{s:i,n:function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}},e:function(c){throw c},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var o=!0,u=!1,l;return{s:function(){t=(0,Hw.default)(e)},n:function(){var c=t.next();return o=c.done,c},e:function(c){u=!0,l=c},f:function(){try{!o&&t.return!=null&&t.return()}finally{if(u)throw l}}}}function rB(e,r){var t;if(e){if(typeof e=="string")return $w(e,r);var n=(0,Fw.default)(t=Object.prototype.toString.call(e)).call(t,8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return(0,Dw.default)(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return $w(e,r)}}function $w(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=new Array(r);t<r;t++)n[t]=e[t];return n}function Pi(e){return function(){var r=fe(rs.default.mark(function n(i){var o,u,l,s,c,f,p,v,d,h,m,g,b,x,k,O,S,E,w,P,j,ye,I,X,qe,z,$;return rs.default.wrap(function(T){for(;;)switch(T.prev=T.next){case 0:o=e.exact,u=e.prefix||"",l=e.suffix||"",s=u+o+l,c=[],f=!0;case 6:p=i.currentChunk,v=p.data,d=[],h=Lw(c),T.prev=10,h.s();case 12:if((m=h.n()).done){T.next=27;break}if(g=m.value,b=g.charactersMatched,g.endChunk===void 0&&(x=u.length+o.length-b,x<=v.length&&(g.endChunk=p,g.endIndex=x)),g.startChunk===void 0&&(k=u.length-b,(k<v.length||g.endChunk!==void 0)&&(g.startChunk=p,g.startIndex=k)),O=s.length-b,!(O<=v.length)){T.next=24;break}if(!(0,Ww.default)(v).call(v,s.substring(b))){T.next=22;break}return T.next=22,g;case 22:T.next=25;break;case 24:v===s.substring(b,b+v.length)&&(g.charactersMatched+=v.length,d.push(g));case 25:T.next=12;break;case 27:T.next=32;break;case 29:T.prev=29,T.t0=T.catch(10),h.e(T.t0);case 32:return T.prev=32,h.f(),T.finish(32);case 35:if(c=d,!(s.length<=v.length)){T.next=49;break}S=0;case 38:if(!(S<=v.length)){T.next=49;break}if(E=v.indexOf(s,S),E!==-1){T.next=42;break}return T.abrupt("break",49);case 42:if(S=E+1,!(E===0&&s.length===0&&!f)){T.next=45;break}return T.abrupt("continue",38);case 45:return T.next=47,{startChunk:p,startIndex:E+u.length,endChunk:p,endIndex:E+u.length+o.length};case 47:T.next=38;break;case 49:for(w=[],P=Math.max(v.length-s.length+1,0),j=function(De){var Us=v[De];w=(0,Uw.default)(w).call(w,function(VP){return Us===s[De-VP]}),Us===s[0]&&w.push(De)},ye=P;ye<v.length;ye++)j(ye);I=Lw(w);try{for(I.s();!(X=I.n()).done;)qe=X.value,z=v.length-qe,$={charactersMatched:z},z>=u.length+o.length&&($.endChunk=p,$.endIndex=qe+u.length+o.length),(z>u.length||$.endChunk!==void 0)&&($.startChunk=p,$.startIndex=qe+u.length),c.push($)}catch(Sr){I.e(Sr)}finally{I.f()}f=!1;case 56:if(i.nextChunk()!==null){T.next=6;break}case 57:case"end":return T.stop()}},n,null,[[10,29,32,35]])}));function t(n){return r.apply(this,arguments)}return t}()}var ns=y(ue(),1);var Ze=y(Nr(),1),ts=y(zu(),1);var Oi=function(){function e(r){Je(this,e),this.raw=r,Xe(this,"position",0)}return Qr(e,[{key:"seekBy",value:function(t){this.seekTo(this.position+t)}},{key:"seekTo",value:function(t){this._readOrSeekTo(!1,t)}},{key:"read",value:function(t,n){return this.readTo(this.position+t,n)}},{key:"readTo",value:function(t,n){return this._readOrSeekTo(!0,t,n)}},{key:"currentChunk",get:function(){return this.raw.currentChunk}},{key:"offsetInChunk",get:function(){return this.raw.offsetInChunk}},{key:"seekToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._readOrSeekToChunk(!1,t,n)}},{key:"readToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._readOrSeekToChunk(!0,t,n)}},{key:"_readOrSeekToChunk",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=this.raw.position,u=this.raw.readToChunk(n,i),l=this.raw.position>=o;l&&Kw(u)?(this.raw.seekBy(-1),u=(0,Ze.default)(u).call(u,0,-1)):!l&&Vw(u)&&(this.raw.seekBy(1),u=(0,Ze.default)(u).call(u,1));var s=Yt(u);if(this.position=l?this.position+s.length:this.position-s.length,t)return s}},{key:"_readOrSeekTo",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,o=[];if(this.position<n){for(var u="",l=[];this.position<n;){var s=u+this.raw.read(1,!0);Kw(s)?(u=(0,Ze.default)(s).call(s,-1),s=(0,Ze.default)(s).call(s,0,-1)):u="",l=Yt(s),this.position+=l.length,t&&(o=(0,ts.default)(o).call(o,l))}if(u&&this.raw.seekBy(-1),!i&&this.position>n){var c=this.position-n,f=(0,Ze.default)(l).call(l,-c).join("").length;this.position-=c,this.raw.seekBy(-f)}}else{for(var p="",v=[];this.position>n;){var d=this.raw.read(-1,!0)+p;Vw(d)?(p=d[0],d=(0,Ze.default)(d).call(d,1)):p="",v=Yt(d),this.position-=v.length,t&&(o=(0,ts.default)(v).call(v,o))}if(p&&this.raw.seekBy(1),!i&&this.position<n){var h=n-this.position,m=(0,Ze.default)(v).call(v,0,h).join("").length;this.position+=h,this.raw.seekBy(m)}}if(t)return o}}]),e}();function Kw(e){var r=e.charCodeAt(e.length-1);return 55296<=r&&r<=56319}function Vw(e){var r=e.charCodeAt(0);return 56320<=r&&r<=57343}function Yw(e,r){return is.apply(this,arguments)}function is(){return is=ke(ns.default.mark(function e(r,t){var n,i,o,u;return ns.default.wrap(function(s){for(;;)switch(s.prev=s.next){case 0:return n=new br(t),i=new Oi(n),i.seekToChunk(r.startChunk,r.startIndex),o=i.position,i.seekToChunk(r.endChunk,r.endIndex),u=i.position,s.abrupt("return",{type:"TextPositionSelector",start:o,end:u});case 7:case"end":return s.stop()}},e)})),is.apply(this,arguments)}var as=y(ue(),1);function zw(e){var r=e.start,t=e.end;return function(){var n=fe(as.default.mark(function o(u){var l,s,c,f,p,v;return as.default.wrap(function(h){for(;;)switch(h.prev=h.next){case 0:return l=new br(u),s=new Oi(l),s.seekTo(r),c=l.currentChunk,f=l.offsetInChunk,s.seekTo(t),p=l.currentChunk,v=l.offsetInChunk,h.next=10,{startChunk:c,startIndex:f,endChunk:p,endIndex:v};case 10:case"end":return h.stop()}},o)}));function i(o){return n.apply(this,arguments)}return i}()}var Zt=y(pE(),1);var hE=y(si(),1),mE=y(Lt(),1);var ss=y(li(),1),dE=y(jt(),1);function er(e,r){var t;return er=ss.default?(0,dE.default)(t=ss.default).call(t):function(n,i){return n.__proto__=i,n},er(e,r)}function ls(e,r){if(typeof r!="function"&&r!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=(0,hE.default)(r&&r.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),(0,mE.default)(e,"prototype",{writable:!1}),r&&er(e,r)}function gE(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function yE(e,r){if(r&&(Le(r)=="object"||typeof r=="function"))return r;if(r!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return gE(e)}var qE=y(li(),1),bE=y(jt(),1),cs=y(ui(),1);function xr(e){var r;return xr=qE.default?(0,bE.default)(r=cs.default).call(r):function(t){return t.__proto__||(0,cs.default)(t)},xr(e)}var ks=y(UT(),1),pP=y(si(),1);var oP=y(aP(),1);function uP(e){try{var r;return(0,oP.default)(r=Function.toString.call(e)).call(r,"[native code]")!==-1}catch{return typeof e=="function"}}var lP=y(Ii(),1),cP=y(Hu(),1),fP=y(jt(),1);var sP=y(Ii(),1);function Cs(){try{var e=!Boolean.prototype.valueOf.call((0,sP.default)(Boolean,[],function(){}))}catch{}return(Cs=function(){return!!e})()}function vP(e,r,t){if(Cs())return lP.default.apply(null,arguments);var n=[null];(0,cP.default)(n).apply(n,r);var i=new((0,fP.default)(e).apply(e,n));return t&&er(i,t.prototype),i}function Xt(e){var r=typeof ks.default=="function"?new ks.default:void 0;return Xt=function(n){if(n===null||!uP(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(r!==void 0){if(r.has(n))return r.get(n);r.set(n,i)}function i(){return vP(n,arguments,xr(this).constructor)}return i.prototype=(0,pP.default)(n.prototype,{constructor:{value:i,enumerable:!1,writable:!0,configurable:!0}}),er(i,n)},Xt(e)}function mP(e,r){var t=ne(e),n=t.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode:function(d){return!r||r.intersectsNode(d)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),i=dP(e.startContainer,e.startOffset),o=je(i,2),u=o[0],l=o[1];for(n.currentNode=u;l===u.length&&n.nextNode();)u=n.currentNode,l=0;e.setStart(u,l);var s=dP(e.endContainer,e.endOffset),c=je(s,2),f=c[0],p=c[1];for(n.currentNode=f;p===0&&n.previousNode();)f=n.currentNode,p=f.length;return e.setEnd(f,p),e}function dP(e,r){var t;if(hP(e))return[e,r];var n;if(TG(e))n=e;else if(r<e.childNodes.length)n=e.childNodes[r];else{for(n=e;n.nextSibling===null;){if(n.parentNode===null)throw new Error("not implemented");n=n.parentNode}n=n.nextSibling}if(hP(n))return[n,0];var i=(t=e.ownerDocument)!==null&&t!==void 0?t:e,o=i.createTreeWalker(i,NodeFilter.SHOW_TEXT);if(o.currentNode=n,o.nextNode()!==null)return[o.currentNode,0];if(o.previousNode()!==null)return[o.currentNode,o.currentNode.length];throw new Error("Document contains no text nodes.")}function hP(e){return e.nodeType===Node.TEXT_NODE}function TG(e){return e.nodeType===Node.PROCESSING_INSTRUCTION_NODE||e.nodeType===Node.COMMENT_NODE||e.nodeType===Node.TEXT_NODE}function yP(e){var r=PG();return function(){var n=xr(e),i;if(r){var o=xr(this).constructor;i=(0,Zt.default)(n,arguments,o)}else i=n.apply(this,arguments);return yE(this,i)}}function PG(){if(typeof Reflect>"u"||!Zt.default||Zt.default.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call((0,Zt.default)(Boolean,[],function(){})),!0}catch{return!1}}var Mi=function(e){ls(t,e);var r=yP(t);function t(n){return Je(this,t),r.call(this,n||"Scope contains no text nodes.")}return t}(Xt(TypeError)),OG=function(e){ls(t,e);var r=yP(t);function t(n){return Je(this,t),r.call(this,n||"Cannot convert node to chunk, as it falls outside of chunker\u2019s scope.")}return t}(Xt(TypeError)),Fe=function(){function e(r){var t=this;if(Je(this,e),Xe(this,"scope",void 0),Xe(this,"iter",void 0),this.scope=Me(r),this.iter=ne(r).createNodeIterator(this.scope.commonAncestorContainer,NodeFilter.SHOW_TEXT,{acceptNode:function(o){return t.scope.intersectsNode(o)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),this.iter.nextNode(),!gP(this.iter.referenceNode)){var n=this.iter.nextNode();if(n===null)throw new Mi}}return Qr(e,[{key:"currentChunk",get:function(){var t=this.iter.referenceNode;if(!gP(t))throw new Mi;return this.nodeToChunk(t)}},{key:"nodeToChunk",value:function(t){if(!this.scope.intersectsNode(t))throw new OG;var n=t===this.scope.startContainer?this.scope.startOffset:0,i=t===this.scope.endContainer?this.scope.endOffset:t.length;return{node:t,startOffset:n,endOffset:i,data:t.data.substring(n,i),equals:function(u){return u.node===this.node&&u.startOffset===this.startOffset&&u.endOffset===this.endOffset}}}},{key:"rangeToChunkRange",value:function(t){t=t.cloneRange(),t.compareBoundaryPoints(Range.START_TO_START,this.scope)===-1&&t.setStart(this.scope.startContainer,this.scope.startOffset),t.compareBoundaryPoints(Range.END_TO_END,this.scope)===1&&t.setEnd(this.scope.endContainer,this.scope.endOffset);var n=mP(t,this.scope),i=this.nodeToChunk(n.startContainer),o=n.startOffset-i.startOffset,u=this.nodeToChunk(n.endContainer),l=n.endOffset-u.startOffset;return{startChunk:i,startIndex:o,endChunk:u,endIndex:l}}},{key:"chunkRangeToRange",value:function(t){var n=ne(this.scope).createRange();return n.setStart(t.startChunk.node,t.startIndex+t.startChunk.startOffset),n.setEnd(t.endChunk.node,t.endIndex+t.endChunk.startOffset),n}},{key:"nextChunk",value:function(){return this.iter.pointerBeforeReferenceNode&&this.iter.nextNode(),this.iter.nextNode()?this.currentChunk:null}},{key:"previousChunk",value:function(){return this.iter.pointerBeforeReferenceNode||this.iter.previousNode(),this.iter.previousNode()?this.currentChunk:null}},{key:"precedesCurrentChunk",value:function(t){return this.currentChunk===null?!1:!!(this.currentChunk.node.compareDocumentPosition(t.node)&Node.DOCUMENT_POSITION_PRECEDING)}}]),e}();function gP(e){return e.nodeType===Node.TEXT_NODE}function qP(e,r){return _s.apply(this,arguments)}function _s(){return _s=ke(Rs.default.mark(function e(r,t){var n,i,o,u=arguments;return Rs.default.wrap(function(s){for(;;)switch(s.prev=s.next){case 0:return n=u.length>2&&u[2]!==void 0?u[2]:{},i=Me(t??ne(r)),o=new Fe(i),s.next=5,XS(o.rangeToChunkRange(r),function(){return new Fe(i)},n);case 5:return s.abrupt("return",s.sent);case 6:case"end":return s.stop()}},e)})),_s.apply(this,arguments)}var As=y(ue(),1);function Ns(e){var r=Pi(e);return function(){var t=fe(As.default.mark(function i(o){var u,l,s,c,f,p,v,d;return As.default.wrap(function(m){for(;;)switch(m.prev=m.next){case 0:m.prev=0,u=new Fe(o),m.next=11;break;case 4:if(m.prev=4,m.t0=m.catch(0),!(m.t0 instanceof Mi)){m.next=10;break}return m.abrupt("return");case 10:throw m.t0;case 11:l=!0,s=!1,m.prev=13,f=qr(r(u));case 15:return m.next=17,me(f.next());case 17:return p=m.sent,l=p.done,m.next=21,me(p.value);case 21:if(v=m.sent,l){m.next=29;break}return d=v,m.next=26,u.chunkRangeToRange(d);case 26:l=!0,m.next=15;break;case 29:m.next=35;break;case 31:m.prev=31,m.t1=m.catch(13),s=!0,c=m.t1;case 35:if(m.prev=35,m.prev=36,!(!l&&f.return!=null)){m.next=40;break}return m.next=40,me(f.return());case 40:if(m.prev=40,!s){m.next=43;break}throw c;case 43:return m.finish(40);case 44:return m.finish(35);case 45:case"end":return m.stop()}},i,null,[[0,4],[13,31,35,45],[36,,40,44]])}));function n(i){return t.apply(this,arguments)}return n}()}var Ms=y(ue(),1);function bP(e,r){return js.apply(this,arguments)}function js(){return js=ke(Ms.default.mark(function e(r,t){var n,i;return Ms.default.wrap(function(u){for(;;)switch(u.prev=u.next){case 0:if(t=Me((n=t)!==null&&n!==void 0?n:ne(r)),i=new Fe(t),i.currentChunk!==null){u.next=4;break}throw new RangeError("Scope does not contain any Text nodes.");case 4:return u.next=6,Yw(i.rangeToChunkRange(r),i);case 6:return u.abrupt("return",u.sent);case 7:case"end":return u.stop()}},e)})),js.apply(this,arguments)}var Ls=y(ue(),1);function xP(e){var r=zw(e);return function(){var t=fe(Ls.default.mark(function i(o){var u,l,s,c,f,p,v,d,h;return Ls.default.wrap(function(g){for(;;)switch(g.prev=g.next){case 0:u=new Fe(o),l=r(u),s=!0,c=!1,g.prev=4,p=qr(l);case 6:return g.next=8,me(p.next());case 8:return v=g.sent,s=v.done,g.next=12,me(v.value);case 12:if(d=g.sent,s){g.next=20;break}return h=d,g.next=17,u.chunkRangeToRange(h);case 17:s=!0,g.next=6;break;case 20:g.next=26;break;case 22:g.prev=22,g.t0=g.catch(4),c=!0,f=g.t0;case 26:if(g.prev=26,g.prev=27,!(!s&&p.return!=null)){g.next=31;break}return g.next=31,me(p.return());case 31:if(g.prev=31,!c){g.next=34;break}throw f;case 34:return g.finish(31);case 35:return g.finish(26);case 36:case"end":return g.stop()}},i,null,[[4,22,26,36],[27,,31,35]])}));function n(i){return t.apply(this,arguments)}return n}()}var jG=y(MP(),1),LG=y(Nr(),1),$G=y(Pn(),1),FG=y(Gn(),1),DG=y(Wn(),1),BG=y(Un(),1);var $s=15,Ds=32,jP=200;function BP(e){return e.tagName==="IMG"}function GG(e){return BP(e)?"":(e.textContent||"").replace(/\s+/g," ").trim()}function LP(e){return e.replace(/\s+/g," ").trim()}function HG(e,r){let t=LP(r.exact||"");if(!t)return!1;let n=e.toString(),i=LP(n);if(!i)return!1;let o=i.length>jP?i.slice(0,jP):i;return!!(o===t||o.includes(t)||t.includes(o))}function WG(e){let r=e.alt||"",t=e.src||"";return{exact:`[IMG:${r||t.split("/").pop()?.split("?")[0]||"image"}]`,prefix:"",suffix:""}}function GP(e){let r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null),t=r.nextNode();for(;t;){if((t.textContent||"").trim().length>0)return t;t=r.nextNode()}return null}function UG(e,r=Ds){let t=e.textContent||"";if(!t)return null;let n=document.createRange(),i=Math.min(t.length,r);return n.setStart(e,0),n.setEnd(e,i),n}function HP(e,r=Ds){if(!e.collapsed)return e;let t=e.startContainer,n=e.startOffset;if(t.nodeType!==Node.TEXT_NODE)if(t instanceof Element){let f=GP(t);if(!f)return null;t=f,n=0}else return null;let i=t,o=i.textContent||"";if(!o)return null;let u=Math.floor(r/2),l=Math.max(0,Math.min(n,o.length)-u),s=Math.min(o.length,l+r),c=document.createRange();return c.setStart(i,l),c.setEnd(i,s),c}async function KG(e){if(!e)return null;let r=HP(e);if(!r||r.toString().trim()==="")return null;try{let t=await qP(r);return{exact:t.exact,prefix:t.prefix,suffix:t.suffix}}catch(t){return console.warn("[Page Pins] Failed to describe text quote:",t),null}}async function VG(e,r){if(!e)return null;try{let t=await bP(e,r);return{type:t.type,start:t.start,end:t.end}}catch(t){return console.warn("[Page Pins] Failed to describe text position:",t),null}}function YG(e){let r=GP(e);return r?UG(r,Ds):null}async function zG(e,r){if(!e||!e.exact||e.exact.startsWith("[IMG:"))return null;if(e.position){let l=await Fs(e.position,r||document.body,e);if(l)return l}let t={type:"TextQuoteSelector",exact:e.exact,prefix:e.prefix,suffix:e.suffix},n={type:"TextQuoteSelector",exact:e.exact},i=async(l,s)=>{try{let f=await Ns(l)(s).next();return f.done?null:f.value}catch(c){return console.warn("[Page Pins] Failed to match text quote:",c),null}},o=r||document.body,u=await i(t,o);return u||(u=await i(n,o),u)?u:null}function QG(e,r){let t=e.getBoundingClientRect();if(!r||r===window)return window.scrollY+t.top;let n=r,i=n.getBoundingClientRect();return n.scrollTop+t.top-i.top}async function $P(e,r,t=50){try{let n=Ns(e)(r),i=[];for(let o=0;o<t;o+=1){let u=await n.next();if(u.done)break;i.push(u.value)}return i}catch(n){return console.warn("[Page Pins] Failed to match text quote:",n),[]}}async function Fs(e,r,t){try{let i=await xP(e)(r).next();if(i.done)return null;let o=i.value;return HG(o,t)?o:null}catch(n){return console.warn("[Page Pins] Failed to match text position:",n),null}}function FP(e,r,t){if(e.length===0)return null;if(r===null)return e[0];let n=e[0],i=Number.POSITIVE_INFINITY;for(let o of e){let u=QG(o,t);if(u===null)continue;let l=Math.abs(u-r);l<i&&(i=l,n=o)}return n}async function WP(e,r,t,n=null,i,o){if(!e||!e.exact||e.exact.startsWith("[IMG:"))return null;let u={type:"TextQuoteSelector",exact:e.exact,prefix:e.prefix,suffix:e.suffix},l={type:"TextQuoteSelector",exact:e.exact},s=[];if(r&&s.push(r),t&&t!==r&&s.push(t),s.length===0&&s.push(document.body),e.position&&o){let c=await Fs(e.position,o,e);if(c)return c}for(let c of s){if(e.position){let h=await Fs(e.position,c,e);if(h)return h}let f=await $P(u,c),p=FP(f,n,i);if(p)return p;let v=await $P(l,c),d=FP(v,n,i);if(d)return d}return null}async function Bs(e,r){if(!e||!e.exact)return null;if(e.exact.startsWith("[IMG:")){let i=e.exact.slice(5,-1),o=[r||document];for(let u of o){let l=u.querySelectorAll("img");for(let s of l)if(s.alt===i||s.src.includes(i))return s}return null}let t=await zG(e,r);if(!t)return null;let n=t.commonAncestorContainer;return n instanceof Element?n:n.parentElement}function JG(e,r,t){if(t&&t.exact&&!t.exact.startsWith("[IMG:")){let n=t.exact.replace(/\s+/g," ").trim();if(n)return n.length<=$s?n:n.slice(0,$s)+"\u2026"}if(e){let n=GG(e);if(n){let i=n.slice(0,$s);return i.length<n.length?i+"\u2026":i}if(e.tagName==="IMG"){let i=e;if(i.alt){let o=i.alt.slice(0,10);return"\u56FE\u7247\uFF1A"+(o.length<i.alt.length?o+"\u2026":o)}return"\u56FE\u7247"}}return`Page ${r}%`}function DP(e){if(e.id)return`#${e.id}`;let r=[],t=e;for(;t&&t!==document.body;){let n=t.tagName.toLowerCase();if(t.id){n=`#${t.id}`,r.unshift(n);break}let i=t.parentElement;if(i){let o=Array.from(i.children).filter(u=>u.tagName===t.tagName);if(o.length>1){let u=o.indexOf(t)+1;n+=`:nth-of-type(${u})`}}r.unshift(n),t=i}return r.length>0?r.join(" > "):null}async function ji(e,r){let t=window.getSelection(),n=t&&!t.isCollapsed?t.getRangeAt(0).cloneRange():null,i=n?.commonAncestorContainer,u=(i?i instanceof Element?e.contains(i):i.parentElement?e.contains(i.parentElement):!1:!1)?n:null;u&&t.removeAllRanges();let l=u?u.commonAncestorContainer instanceof Element?u.commonAncestorContainer:u.commonAncestorContainer.parentElement:e,s=zs(l||e),{scrollY:c}=rr(s),f=Bi(s),p=null,v=u||r||null;if(v&&v.collapsed&&(v=HP(v)),(!v||v.toString().trim()==="")&&(v=YG(e)),BP(e)?p=WG(e):p=await KG(v),!p)throw new Error("No text anchor available for this element");let d=u||v,h=d?d.commonAncestorContainer instanceof Element?d.commonAncestorContainer:d.commonAncestorContainer.parentElement:e,m=h||e||document.body,g=await VG(d,m);g&&(p.position=g);let b=JG(e,f,p||void 0),x=null;s!==window&&s instanceof Element&&(x=DP(s));let k=h?DP(h):null;return{id:$i(),label:b,defaultLabel:b,type:"element",anchor:p,scrollY:c,percent:f,createdAt:Date.now(),isInvalid:!1,containerSelector:x,textElementSelector:k}}function Gs(e,r=2e3){let t=e.getClientRects();if(t.length===0)return;let n=[];for(let i=0;i<t.length;i++){let o=t[i];if(o.width===0||o.height===0)continue;let u=document.createElement("div");u.style.position="fixed",u.style.left=`${o.left}px`,u.style.top=`${o.top}px`,u.style.width=`${o.width}px`,u.style.height=`${o.height}px`,u.style.backgroundColor="rgba(255, 235, 59, 0.4)",u.style.pointerEvents="none",u.style.zIndex="2147483647",u.style.transition="opacity 0.3s ease",document.body.appendChild(u),n.push(u)}n.length!==0&&setTimeout(()=>{n.forEach(i=>i.style.opacity="0"),setTimeout(()=>{n.forEach(i=>i.remove())},300)},r)}function Hs(e,r=2e3){let t=e.style.outline,n=e.style.backgroundColor,i=e.style.transition;e.style.transition="background-color 0.3s ease, outline 0.3s ease",e.style.outline="2px solid #007bff",e.style.backgroundColor="rgba(0, 123, 255, 0.1)",setTimeout(()=>{e.style.backgroundColor="rgba(0, 123, 255, 0)",e.style.outline="transparent",setTimeout(()=>{e.style.outline=t,e.style.backgroundColor=n,e.style.transition=i},300)},r)}function Ws(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),o=n.scrollTop+t.top-i.top-100;n.scrollTo({top:o,behavior:"smooth"})}return new Promise(n=>setTimeout(n,600))}function UP(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),o=n.scrollTop+t.top-i.top-100;n.scrollTo({top:o,behavior:"smooth"})}return new Promise(n=>setTimeout(n,600))}function XG(){return`
    <style>${Vs}</style>
    
    <div class="topbar" id="topbar">
      <div class="topbar-left">
        <div class="pin-list" id="pin-list">
          <span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>
        </div>
      </div>

      <div class="topbar-right">
        <input 
          type="text" 
          class="search-input" 
          id="search-input" 
          placeholder="\u67E5\u627E\u5B9A\u4F4D..."
        />

        <button class="add-pin-btn" id="add-pin-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Pin
        </button>
      </div>
    </div>
    
    <button class="toggle-btn" id="toggle-btn" title="\u6298\u53E0/\u5C55\u5F00">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>

    <div class="toast" id="toast" role="status" aria-live="polite"></div>
  `}var Li=class{constructor(){this.isCollapsed=!1;this.pins=[];this.isSelecting=!1;this.rebindPinId=null;this.editingPinId=null;this.lastHighlightedElement=null;this.toastTimeout=null;this.previousCursor=null;this.pendingSelectionRange=null;this.pendingSelectionElement=null;this.pendingSelectionAt=0;this.pendingSelectionGraceMs=1e3;this.lastAddPinAt=0;this.hostElement=document.createElement("div"),this.hostElement.id="page-pins-root",this.shadowRoot=this.hostElement.attachShadow({mode:"closed"}),this.shadowRoot.innerHTML=XG(),this.setupEventListeners(),this.setupGlobalListeners()}setupGlobalListeners(){document.addEventListener("click",r=>this.handleGlobalClick(r),!0),document.addEventListener("mouseover",r=>{this.isSelecting&&!this.hostElement.contains(r.target)&&this.handleSelectionHover(r.target)},!0),document.addEventListener("mousedown",r=>{(this.isSelecting||r.altKey)&&this.hostElement.contains(r.target)},!0),document.addEventListener("keydown",r=>{r.key==="Escape"&&this.isSelecting&&(this.setSelectionMode(!1),this.showToast("\u5DF2\u53D6\u6D88\u91CD\u65B0\u7ED1\u5B9A"))})}handleSelectionHover(r){this.lastHighlightedElement&&this.lastHighlightedElement!==r&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null),r instanceof HTMLElement&&(r.style.outline="2px dashed #007bff",this.lastHighlightedElement=r)}clearHoverHighlight(){this.lastHighlightedElement&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null)}setSelectionMode(r){this.isSelecting=r,r?(this.previousCursor===null&&(this.previousCursor=document.body.style.cursor||""),document.body.style.cursor="crosshair"):this.previousCursor!==null&&(document.body.style.cursor=this.previousCursor,this.previousCursor=null),r||(this.clearHoverHighlight(),this.rebindPinId=null)}handleGlobalClick(r){if(this.hostElement.contains(r.target))return;let t=this.getEventTargetElement(r);if(t){if(r.altKey&&!this.isSelecting){r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,null);return}this.isSelecting&&(r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,this.rebindPinId),this.setSelectionMode(!1))}}getEventTargetElement(r){let t=r.target;return t?t instanceof Element?t:t.parentElement:null}getRangeFromPoint(r){let t=document;if(t.caretRangeFromPoint)return t.caretRangeFromPoint(r.clientX,r.clientY);let n=t.caretPositionFromPoint?.(r.clientX,r.clientY);if(n&&n.offsetNode){let i=document.createRange();return i.setStart(n.offsetNode,n.offset),i.collapse(!0),i}return null}isRangeWithinElement(r,t){let n=r.commonAncestorContainer;return n instanceof Element?t.contains(n):n.parentElement?t.contains(n.parentElement):!1}getRangeContainerElement(r){let t=r.commonAncestorContainer;return t instanceof Element?t:t.parentElement}isElementInTopBar(r){return this.hostElement.contains(r)?!0:this.shadowRoot.contains(r)}captureSelectionForPin(){let r=window.getSelection();if(!r||r.rangeCount===0||r.isCollapsed){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}if(!r.toString().trim()){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}let n=r.getRangeAt(0),i=this.getRangeContainerElement(n);if(!i||this.isElementInTopBar(i)){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}this.pendingSelectionRange=n.cloneRange(),this.pendingSelectionElement=i,this.pendingSelectionAt=Date.now()}triggerAddPinFromButton(){let r=Date.now();r-this.lastAddPinAt<400||(this.lastAddPinAt=r,this.handleAddPin(!0))}getSelectionContext(){return!this.pendingSelectionRange||!this.pendingSelectionElement?null:Date.now()-this.pendingSelectionAt>this.pendingSelectionGraceMs?(this.pendingSelectionRange=null,this.pendingSelectionElement=null,null):document.contains(this.pendingSelectionElement)?{element:this.pendingSelectionElement,range:this.pendingSelectionRange.cloneRange()}:(this.pendingSelectionRange=null,this.pendingSelectionElement=null,null)}showToast(r,t="info"){let n=this.shadowRoot.getElementById("toast");if(n){if(!r){this.hideToast();return}n.textContent=r,n.classList.remove("info","error"),n.classList.add("show"),t==="error"&&n.classList.add("error"),this.toastTimeout&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.hideToast()},2e3)}}hideToast(){let r=this.shadowRoot.getElementById("toast");r&&(r.classList.remove("show","info","error"),r.textContent="")}async handleElementSelection(r,t,n){try{let i=t?this.getRangeFromPoint(t):null,o=i&&this.isRangeWithinElement(i,r)?i:null;if(Hs(r),n){let u=this.pins.find(l=>l.id===n);if(u){let l=await ji(r,o);u.anchor=l.anchor,u.scrollY=l.scrollY,u.percent=l.percent,u.containerSelector=l.containerSelector,u.textElementSelector=l.textElementSelector,u.isInvalid=!1,await Be(u.id,{anchor:u.anchor,scrollY:u.scrollY,percent:u.percent,containerSelector:u.containerSelector,textElementSelector:u.textElementSelector,isInvalid:!1}),this.renderPinList(),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\u6210\u529F"),console.log(`[Page Pins] Pin rebound: ${u.label}`)}}else{let u=await ji(r,o);await tn(u),this.pins.push(u),this.renderPinList(u.id),console.log(`[Page Pins] Element Pin created: ${u.label}`)}}catch(i){console.error("[Page Pins] Failed to process element selection:",i),this.showToast("\u65E0\u6CD5\u521B\u5EFA\u8BE5\u4F4D\u7F6E\u7684 Pin","error")}}startRebind(r){this.rebindPinId=r,this.setSelectionMode(!0),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\uFF1A\u8BF7\u70B9\u51FB\u9875\u9762\u5143\u7D20"),console.log(`[Page Pins] Started rebinding for pin: ${r}. Please click on an element.`)}mount(){let r=async()=>{document.body?(document.body.prepend(this.hostElement),console.log("[Page Pins] Top bar mounted successfully"),await this.loadPins()):console.error("[Page Pins] document.body not available")};document.readyState==="loading"?(document.addEventListener("DOMContentLoaded",r),console.log("[Page Pins] Waiting for DOMContentLoaded...")):r()}unmount(){this.hostElement.remove(),console.log("[Page Pins] Top bar unmounted")}getAnchorScope(r,t){if(r.textElementSelector)try{let n=document.querySelector(r.textElementSelector);if(n)return n}catch(n){console.warn("[Page Pins] Invalid text element selector:",r.textElementSelector,n)}if(t instanceof Element&&t!==document.body)return t}async isElementPinValid(r){if(!r.anchor)return!1;let t=Di(r.containerSelector),n=await this.resolveAnchorRange(r,t);if(r.anchor.exact.startsWith("[IMG:")){let i=this.getAnchorScope(r,t);return!!await Bs(r.anchor,i)}return!!n}async resolveAnchorRange(r,t){if(!r.anchor||r.anchor.exact.startsWith("[IMG:"))return null;let n=this.getAnchorScope(r,t),i=t instanceof Element?t:document.body,o=i!==n?i:void 0,u=n||i;return await WP(r.anchor,n,o,r.scrollY,t,u)}async loadPins(){try{this.pins=await Js();for(let r of this.pins)r.type==="element"&&r.anchor&&await this.isElementPinValid(r)&&r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}));this.renderPinList(),console.log(`[Page Pins] Loaded ${this.pins.length} pins for current URL`)}catch(r){console.error("[Page Pins] Failed to load pins:",r)}}renderPinList(r){let t=this.shadowRoot.getElementById("pin-list");if(t){if(this.pins.length===0){t.innerHTML='<span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>';return}t.innerHTML=this.pins.map(n=>{if(this.editingPinId===n.id)return`
                    <div class="pin-item editing" data-pin-id="${n.id}">
                        <input type="text" class="pin-input" value="${this.escapeHtml(n.label)}" data-pin-id="${n.id}" />
                    </div>
                `;let o=n.isInvalid?"invalid":"",u=n.isInvalid?`<button class="pin-rebind" data-pin-id="${n.id}" title="\u91CD\u65B0\u7ED1\u5B9A">\u21BB</button>`:"";return`
                <div class="pin-item ${o}" data-pin-id="${n.id}">
                    <span class="pin-label">${this.escapeHtml(n.label)}</span>
                    ${u}
                    <button class="pin-delete" data-pin-id="${n.id}" title="\u5220\u9664">\xD7</button>
                </div>
            `}).join(""),this.pins.forEach(n=>{let i=t.querySelector(`[data-pin-id="${n.id}"]`);if(!i)return;if(this.editingPinId===n.id){let u=i.querySelector(".pin-input");u&&(u.focus(),u.select(),u.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),this.saveRename(n.id,u.value)):l.key==="Escape"&&(l.preventDefault(),this.cancelRename(n))}),u.addEventListener("blur",()=>{setTimeout(()=>{this.editingPinId===n.id&&this.saveRename(n.id,u.value)},100)}),u.addEventListener("click",l=>l.stopPropagation()))}else{i.addEventListener("click",s=>{let c=s.target;if(c.classList.contains("pin-rebind")){s.stopPropagation(),this.startRebind(n.id);return}!c.classList.contains("pin-delete")&&!c.classList.contains("pin-rebind")&&!this.editingPinId&&this.navigateToPin(n)});let u=i.querySelector(".pin-label");u&&u.addEventListener("dblclick",s=>{s.stopPropagation(),this.startRename(n.id)});let l=i.querySelector(".pin-delete");l&&l.addEventListener("click",s=>{s.stopPropagation(),this.handleDeletePin(n.id)})}}),r&&this.startRename(r)}}startRename(r){this.editingPinId=r,this.renderPinList()}async saveRename(r,t){let n=this.pins.find(l=>l.id===r);if(!n)return;let o=t.trim()||n.defaultLabel,u=o.length>15?o.slice(0,15)+"\u2026":o;n.label=u,this.editingPinId=null;try{await Be(r,{label:u}),console.log(`[Page Pins] Pin renamed to: ${u}`)}catch(l){console.error("[Page Pins] Failed to save rename:",l)}this.renderPinList()}cancelRename(r){this.editingPinId=null,this.renderPinList()}escapeHtml(r){let t=document.createElement("div");return t.textContent=r,t.innerHTML}async navigateToPin(r){console.log(`[Page Pins] Navigating to pin: ${r.label}`);let t=Di(r.containerSelector);if(r.type==="element"&&r.anchor){let f=this.getAnchorScope(r,t);if(r.anchor.exact.startsWith("[IMG:")){let v=await Bs(r.anchor,f);if(v){await UP(v,t),Hs(v),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}let p=await this.resolveAnchorRange(r,t);if(p){await Ws(p,t),Gs(p),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}if(typeof r.scrollY=="number"&&(en(t,r.scrollY),await new Promise(v=>setTimeout(v,400)),p=await this.resolveAnchorRange(r,t),p)){await Ws(p,t),Gs(p),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}let n=t,{scrollHeight:i,clientHeight:o}=rr(n);if(i-o<=10){let f=Xr();f!==n&&(n=f)}let{scrollHeight:u,clientHeight:l}=rr(n),s=u-l,c=r.scrollY;if(s>10){let f=Math.round(r.percent/100*s);(c>s+10||c<0)&&(c=f)}en(n,c),n!==t&&t!==window&&en(t,c),this.showScrollMarker(c,n)}async markPinInvalid(r){r.isInvalid||(r.isInvalid=!0,await Be(r.id,{isInvalid:!0}),this.renderPinList()),this.showToast("\u5B9A\u4F4D\u5931\u8D25\uFF1A\u8BE5 Pin \u7684\u951A\u70B9\u5DF2\u5931\u6548\uFF08\u9875\u9762\u5185\u5BB9\u53EF\u80FD\u5DF2\u66F4\u65B0\uFF09","error")}showScrollMarker(r,t){let n=document.createElement("div");if(n.style.cssText=`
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
      `,document.head.appendChild(i)}document.body.appendChild(n),setTimeout(()=>n.remove(),2e3)}async handleDeletePin(r){try{await Xs(r),this.pins=this.pins.filter(t=>t.id!==r),this.renderPinList(),console.log(`[Page Pins] Pin deleted: ${r}`)}catch(t){console.error("[Page Pins] Failed to delete pin:",t)}}setupEventListeners(){let r=this.shadowRoot.getElementById("toggle-btn"),t=this.shadowRoot.getElementById("topbar");r&&t&&r.addEventListener("click",()=>{this.isCollapsed=!this.isCollapsed,t.classList.toggle("collapsed",this.isCollapsed),console.log(`[Page Pins] Top bar ${this.isCollapsed?"collapsed":"expanded"}`)});let n=this.shadowRoot.getElementById("add-pin-btn");n&&(n.addEventListener("mousedown",()=>{this.captureSelectionForPin(),this.triggerAddPinFromButton()}),n.addEventListener("click",()=>{this.triggerAddPinFromButton()}));let i=this.shadowRoot.getElementById("search-input");i&&i.addEventListener("keydown",o=>{o.key==="Enter"&&console.log("[Page Pins] Search triggered:",i.value)})}async handleAddPin(r){try{let t=r?this.getSelectionContext():null;if(this.pendingSelectionRange=null,this.pendingSelectionElement=null,t)try{let i=await ji(t.element,t.range);await tn(i),this.pins.push(i),this.renderPinList(i.id),console.log(`[Page Pins] Element Pin created from selection: ${i.label}`);return}catch(i){console.error("[Page Pins] Failed to create element pin from selection:",i)}let n=Qs();await tn(n),this.pins.push(n),this.renderPinList(n.id),console.log(`[Page Pins] Pin created: ${n.label} at scrollY=${n.scrollY}`)}catch(t){console.error("[Page Pins] Failed to create pin:",t)}}createPagePin(){this.handleAddPin(!1)}};var KP=new Li;KP.mount();chrome.runtime.onMessage.addListener((e,r,t)=>{e.type==="CREATE_PAGE_PIN"&&(console.log("[Page Pins] Received CREATE_PAGE_PIN command from keyboard shortcut"),KP.createPagePin())});console.log("[Page Pins] Content script loaded");})();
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
