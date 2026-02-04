"use strict";(()=>{var Z0=Object.create;var Vu=Object.defineProperty;var eP=Object.getOwnPropertyDescriptor;var rP=Object.getOwnPropertyNames;var tP=Object.getPrototypeOf,nP=Object.prototype.hasOwnProperty;var s=(e,r)=>()=>(r||e((r={exports:{}}).exports,r),r.exports);var iP=(e,r,t,n)=>{if(r&&typeof r=="object"||typeof r=="function")for(let i of rP(r))!nP.call(e,i)&&i!==t&&Vu(e,i,{get:()=>r[i],enumerable:!(n=eP(r,i))||n.enumerable});return e};var y=(e,r,t)=>(t=e!=null?Z0(tP(e)):{},iP(r||!e||!e.__esModule?Vu(t,"default",{value:e,enumerable:!0}):t,e));var C=s((yG,el)=>{"use strict";el.exports=function(e){try{return!!e()}catch{return!0}}});var wr=s((bG,rl)=>{"use strict";var oP=C();rl.exports=!oP(function(){var e=function(){}.bind();return typeof e!="function"||e.hasOwnProperty("prototype")})});var A=s((qG,il)=>{"use strict";var tl=wr(),nl=Function.prototype,Ui=nl.call,sP=tl&&nl.bind.bind(Ui,Ui);il.exports=tl?sP:function(e){return function(){return Ui.apply(e,arguments)}}});var B=s((xG,al)=>{"use strict";var uP=A();al.exports=uP({}.isPrototypeOf)});var R=s((Ki,ol)=>{"use strict";var et=function(e){return e&&e.Math===Math&&e};ol.exports=et(typeof globalThis=="object"&&globalThis)||et(typeof window=="object"&&window)||et(typeof self=="object"&&self)||et(typeof global=="object"&&global)||et(typeof Ki=="object"&&Ki)||function(){return this}()||Function("return this")()});var Er=s((SG,cl)=>{"use strict";var lP=wr(),ll=Function.prototype,sl=ll.apply,ul=ll.call;cl.exports=typeof Reflect=="object"&&Reflect.apply||(lP?ul.bind(sl):function(){return ul.apply(sl,arguments)})});var qe=s((wG,pl)=>{"use strict";var fl=A(),cP=fl({}.toString),fP=fl("".slice);pl.exports=function(e){return fP(cP(e),8,-1)}});var rt=s((EG,vl)=>{"use strict";var pP=qe(),vP=A();vl.exports=function(e){if(pP(e)==="Function")return vP(e)}});var N=s((TG,dl)=>{"use strict";var Vi=typeof document=="object"&&document.all;dl.exports=typeof Vi>"u"&&Vi!==void 0?function(e){return typeof e=="function"||e===Vi}:function(e){return typeof e=="function"}});var H=s((PG,hl)=>{"use strict";var dP=C();hl.exports=!dP(function(){return Object.defineProperty({},1,{get:function(){return 7}})[1]!==7})});var D=s((IG,ml)=>{"use strict";var hP=wr(),nn=Function.prototype.call;ml.exports=hP?nn.bind(nn):function(){return nn.apply(nn,arguments)}});var zi=s(bl=>{"use strict";var gl={}.propertyIsEnumerable,yl=Object.getOwnPropertyDescriptor,mP=yl&&!gl.call({1:2},1);bl.f=mP?function(r){var t=yl(this,r);return!!t&&t.enumerable}:gl});var He=s((CG,ql)=>{"use strict";ql.exports=function(e,r){return{enumerable:!(e&1),configurable:!(e&2),writable:!(e&4),value:r}}});var an=s((kG,xl)=>{"use strict";var gP=A(),yP=C(),bP=qe(),Yi=Object,qP=gP("".split);xl.exports=yP(function(){return!Yi("z").propertyIsEnumerable(0)})?function(e){return bP(e)==="String"?qP(e,""):Yi(e)}:Yi});var tr=s((RG,Sl)=>{"use strict";Sl.exports=function(e){return e==null}});var nr=s((_G,wl)=>{"use strict";var xP=tr(),SP=TypeError;wl.exports=function(e){if(xP(e))throw new SP("Can't call method on "+e);return e}});var Ee=s((AG,El)=>{"use strict";var wP=an(),EP=nr();El.exports=function(e){return wP(EP(e))}});var j=s((NG,Tl)=>{"use strict";var TP=N();Tl.exports=function(e){return typeof e=="object"?e!==null:TP(e)}});var K=s((MG,Pl)=>{"use strict";Pl.exports={}});var G=s((LG,Ol)=>{"use strict";var Qi=K(),Ji=R(),PP=N(),Il=function(e){return PP(e)?e:void 0};Ol.exports=function(e,r){return arguments.length<2?Il(Qi[e])||Il(Ji[e]):Qi[e]&&Qi[e][r]||Ji[e]&&Ji[e][r]}});var Tr=s((jG,Rl)=>{"use strict";var IP=R(),Cl=IP.navigator,kl=Cl&&Cl.userAgent;Rl.exports=kl?String(kl):""});var Pr=s((FG,jl)=>{"use strict";var Ll=R(),Xi=Tr(),_l=Ll.process,Al=Ll.Deno,Nl=_l&&_l.versions||Al&&Al.version,Ml=Nl&&Nl.v8,ve,on;Ml&&(ve=Ml.split("."),on=ve[0]>0&&ve[0]<4?1:+(ve[0]+ve[1]));!on&&Xi&&(ve=Xi.match(/Edge\/(\d+)/),(!ve||ve[1]>=74)&&(ve=Xi.match(/Chrome\/(\d+)/),ve&&(on=+ve[1])));jl.exports=on});var ir=s(($G,$l)=>{"use strict";var Fl=Pr(),OP=C(),CP=R(),kP=CP.String;$l.exports=!!Object.getOwnPropertySymbols&&!OP(function(){var e=Symbol("symbol detection");return!kP(e)||!(Object(e)instanceof Symbol)||!Symbol.sham&&Fl&&Fl<41})});var Zi=s((DG,Dl)=>{"use strict";var RP=ir();Dl.exports=RP&&!Symbol.sham&&typeof Symbol.iterator=="symbol"});var Ir=s((BG,Bl)=>{"use strict";var _P=G(),AP=N(),NP=B(),MP=Zi(),LP=Object;Bl.exports=MP?function(e){return typeof e=="symbol"}:function(e){var r=_P("Symbol");return AP(r)&&NP(r.prototype,LP(e))}});var Ge=s((HG,Hl)=>{"use strict";var jP=String;Hl.exports=function(e){try{return jP(e)}catch{return"Object"}}});var $=s((GG,Gl)=>{"use strict";var FP=N(),$P=Ge(),DP=TypeError;Gl.exports=function(e){if(FP(e))return e;throw new DP($P(e)+" is not a function")}});var sn=s((WG,Wl)=>{"use strict";var BP=$(),HP=tr();Wl.exports=function(e,r){var t=e[r];return HP(t)?void 0:BP(t)}});var Kl=s((UG,Ul)=>{"use strict";var ea=D(),ra=N(),ta=j(),GP=TypeError;Ul.exports=function(e,r){var t,n;if(r==="string"&&ra(t=e.toString)&&!ta(n=ea(t,e))||ra(t=e.valueOf)&&!ta(n=ea(t,e))||r!=="string"&&ra(t=e.toString)&&!ta(n=ea(t,e)))return n;throw new GP("Can't convert object to primitive value")}});var J=s((KG,Vl)=>{"use strict";Vl.exports=!0});var Ql=s((VG,Yl)=>{"use strict";var zl=R(),WP=Object.defineProperty;Yl.exports=function(e,r){try{WP(zl,e,{value:r,configurable:!0,writable:!0})}catch{zl[e]=r}return r}});var tt=s((zG,Zl)=>{"use strict";var UP=J(),KP=R(),VP=Ql(),Jl="__core-js_shared__",Xl=Zl.exports=KP[Jl]||VP(Jl,{});(Xl.versions||(Xl.versions=[])).push({version:"3.48.0",mode:UP?"pure":"global",copyright:"\xA9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.",license:"https://github.com/zloirock/core-js/blob/v3.48.0/LICENSE",source:"https://github.com/zloirock/core-js"})});var ar=s((YG,rc)=>{"use strict";var ec=tt();rc.exports=function(e,r){return ec[e]||(ec[e]=r||{})}});var Z=s((QG,tc)=>{"use strict";var zP=nr(),YP=Object;tc.exports=function(e){return YP(zP(e))}});var W=s((JG,nc)=>{"use strict";var QP=A(),JP=Z(),XP=QP({}.hasOwnProperty);nc.exports=Object.hasOwn||function(r,t){return XP(JP(r),t)}});var Or=s((XG,ic)=>{"use strict";var ZP=A(),eI=0,rI=Math.random(),tI=ZP(1.1.toString);ic.exports=function(e){return"Symbol("+(e===void 0?"":e)+")_"+tI(++eI+rI,36)}});var _=s((ZG,oc)=>{"use strict";var nI=R(),iI=ar(),ac=W(),aI=Or(),oI=ir(),sI=Zi(),Cr=nI.Symbol,na=iI("wks"),uI=sI?Cr.for||Cr:Cr&&Cr.withoutSetter||aI;oc.exports=function(e){return ac(na,e)||(na[e]=oI&&ac(Cr,e)?Cr[e]:uI("Symbol."+e)),na[e]}});var cc=s((e5,lc)=>{"use strict";var lI=D(),sc=j(),uc=Ir(),cI=sn(),fI=Kl(),pI=_(),vI=TypeError,dI=pI("toPrimitive");lc.exports=function(e,r){if(!sc(e)||uc(e))return e;var t=cI(e,dI),n;if(t){if(r===void 0&&(r="default"),n=lI(t,e,r),!sc(n)||uc(n))return n;throw new vI("Can't convert object to primitive value")}return r===void 0&&(r="number"),fI(e,r)}});var un=s((r5,fc)=>{"use strict";var hI=cc(),mI=Ir();fc.exports=function(e){var r=hI(e,"string");return mI(r)?r:r+""}});var ln=s((t5,vc)=>{"use strict";var gI=R(),pc=j(),ia=gI.document,yI=pc(ia)&&pc(ia.createElement);vc.exports=function(e){return yI?ia.createElement(e):{}}});var aa=s((n5,dc)=>{"use strict";var bI=H(),qI=C(),xI=ln();dc.exports=!bI&&!qI(function(){return Object.defineProperty(xI("div"),"a",{get:function(){return 7}}).a!==7})});var nt=s(mc=>{"use strict";var SI=H(),wI=D(),EI=zi(),TI=He(),PI=Ee(),II=un(),OI=W(),CI=aa(),hc=Object.getOwnPropertyDescriptor;mc.f=SI?hc:function(r,t){if(r=PI(r),t=II(t),CI)try{return hc(r,t)}catch{}if(OI(r,t))return TI(!wI(EI.f,r,t),r[t])}});var oa=s((a5,gc)=>{"use strict";var kI=C(),RI=N(),_I=/#|\.prototype\./,it=function(e,r){var t=NI[AI(e)];return t===LI?!0:t===MI?!1:RI(r)?kI(r):!!r},AI=it.normalize=function(e){return String(e).replace(_I,".").toLowerCase()},NI=it.data={},MI=it.NATIVE="N",LI=it.POLYFILL="P";gc.exports=it});var V=s((o5,bc)=>{"use strict";var yc=rt(),jI=$(),FI=wr(),$I=yc(yc.bind);bc.exports=function(e,r){return jI(e),r===void 0?e:FI?$I(e,r):function(){return e.apply(r,arguments)}}});var sa=s((s5,qc)=>{"use strict";var DI=H(),BI=C();qc.exports=DI&&BI(function(){return Object.defineProperty(function(){},"prototype",{value:42,writable:!1}).prototype!==42})});var Q=s((u5,xc)=>{"use strict";var HI=j(),GI=String,WI=TypeError;xc.exports=function(e){if(HI(e))return e;throw new WI(GI(e)+" is not an object")}});var ee=s(wc=>{"use strict";var UI=H(),KI=aa(),VI=sa(),cn=Q(),Sc=un(),zI=TypeError,ua=Object.defineProperty,YI=Object.getOwnPropertyDescriptor,la="enumerable",ca="configurable",fa="writable";wc.f=UI?VI?function(r,t,n){if(cn(r),t=Sc(t),cn(n),typeof r=="function"&&t==="prototype"&&"value"in n&&fa in n&&!n[fa]){var i=YI(r,t);i&&i[fa]&&(r[t]=n.value,n={configurable:ca in n?n[ca]:i[ca],enumerable:la in n?n[la]:i[la],writable:!1})}return ua(r,t,n)}:ua:function(r,t,n){if(cn(r),t=Sc(t),cn(n),KI)try{return ua(r,t,n)}catch{}if("get"in n||"set"in n)throw new zI("Accessors not supported");return"value"in n&&(r[t]=n.value),r}});var xe=s((c5,Ec)=>{"use strict";var QI=H(),JI=ee(),XI=He();Ec.exports=QI?function(e,r,t){return JI.f(e,r,XI(1,t))}:function(e,r,t){return e[r]=t,e}});var b=s((f5,Pc)=>{"use strict";var at=R(),ZI=Er(),eO=rt(),rO=N(),tO=nt().f,nO=oa(),kr=K(),iO=V(),Rr=xe(),Tc=W();tt();var aO=function(e){var r=function(t,n,i){if(this instanceof r){switch(arguments.length){case 0:return new e;case 1:return new e(t);case 2:return new e(t,n)}return new e(t,n,i)}return ZI(e,this,arguments)};return r.prototype=e.prototype,r};Pc.exports=function(e,r){var t=e.target,n=e.global,i=e.stat,a=e.proto,o=n?at:i?at[t]:at[t]&&at[t].prototype,l=n?kr:kr[t]||Rr(kr,t,{})[t],u=l.prototype,c,f,v,p,d,h,m,g,q;for(p in r)c=nO(n?p:t+(i?".":"#")+p,e.forced),f=!c&&o&&Tc(o,p),h=l[p],f&&(e.dontCallGetSet?(q=tO(o,p),m=q&&q.value):m=o[p]),d=f&&m?m:r[p],!(!c&&!a&&typeof h==typeof d)&&(e.bind&&f?g=iO(d,at):e.wrap&&f?g=aO(d):a&&rO(d)?g=eO(d):g=d,(e.sham||d&&d.sham||h&&h.sham)&&Rr(g,"sham",!0),Rr(l,p,g),a&&(v=t+"Prototype",Tc(kr,v)||Rr(kr,v,{}),Rr(kr[v],p,d),e.real&&u&&(c||!u[p])&&Rr(u,p,d)))}});var Te=s((p5,Ic)=>{"use strict";var oO=qe();Ic.exports=Array.isArray||function(r){return oO(r)==="Array"}});var fn=s((v5,Cc)=>{"use strict";var sO=_(),uO=sO("toStringTag"),Oc={};Oc[uO]="z";Cc.exports=String(Oc)==="[object z]"});var ot=s((d5,kc)=>{"use strict";var lO=fn(),cO=N(),pn=qe(),fO=_(),pO=fO("toStringTag"),vO=Object,dO=pn(function(){return arguments}())==="Arguments",hO=function(e,r){try{return e[r]}catch{}};kc.exports=lO?pn:function(e){var r,t,n;return e===void 0?"Undefined":e===null?"Null":typeof(t=hO(r=vO(e),pO))=="string"?t:dO?pn(r):(n=pn(r))==="Object"&&cO(r.callee)?"Arguments":n}});var va=s((h5,Rc)=>{"use strict";var mO=A(),gO=N(),pa=tt(),yO=mO(Function.toString);gO(pa.inspectSource)||(pa.inspectSource=function(e){return yO(e)});Rc.exports=pa.inspectSource});var ut=s((m5,Lc)=>{"use strict";var bO=A(),qO=C(),_c=N(),xO=ot(),SO=G(),wO=va(),Ac=function(){},Nc=SO("Reflect","construct"),da=/^\s*(?:class|function)\b/,EO=bO(da.exec),TO=!da.test(Ac),st=function(r){if(!_c(r))return!1;try{return Nc(Ac,[],r),!0}catch{return!1}},Mc=function(r){if(!_c(r))return!1;switch(xO(r)){case"AsyncFunction":case"GeneratorFunction":case"AsyncGeneratorFunction":return!1}try{return TO||!!EO(da,wO(r))}catch{return!0}};Mc.sham=!0;Lc.exports=!Nc||qO(function(){var e;return st(st.call)||!st(Object)||!st(function(){e=!0})||e})?Mc:st});var Fc=s((g5,jc)=>{"use strict";var PO=Math.ceil,IO=Math.floor;jc.exports=Math.trunc||function(r){var t=+r;return(t>0?IO:PO)(t)}});var vn=s((y5,$c)=>{"use strict";var OO=Fc();$c.exports=function(e){var r=+e;return r!==r||r===0?0:OO(r)}});var ha=s((b5,Dc)=>{"use strict";var CO=vn(),kO=Math.max,RO=Math.min;Dc.exports=function(e,r){var t=CO(e);return t<0?kO(t+r,0):RO(t,r)}});var ma=s((q5,Bc)=>{"use strict";var _O=vn(),AO=Math.min;Bc.exports=function(e){var r=_O(e);return r>0?AO(r,9007199254740991):0}});var ue=s((x5,Hc)=>{"use strict";var NO=ma();Hc.exports=function(e){return NO(e.length)}});var _r=s((S5,Gc)=>{"use strict";var MO=H(),LO=ee(),jO=He();Gc.exports=function(e,r,t){MO?LO.f(e,r,jO(0,t)):e[r]=t}});var Ar=s((w5,Wc)=>{"use strict";var FO=H(),$O=Te(),DO=TypeError,BO=Object.getOwnPropertyDescriptor,HO=FO&&!function(){if(this!==void 0)return!0;try{Object.defineProperty([],"length",{writable:!1}).length=1}catch(e){return e instanceof TypeError}}();Wc.exports=HO?function(e,r){if($O(e)&&!BO(e,"length").writable)throw new DO("Cannot set read only .length");return e.length=r}:function(e,r){return e.length=r}});var lt=s((E5,Uc)=>{"use strict";var GO=C(),WO=_(),UO=Pr(),KO=WO("species");Uc.exports=function(e){return UO>=51||!GO(function(){var r=[],t=r.constructor={};return t[KO]=function(){return{foo:1}},r[e](Boolean).foo!==1})}});var or=s((T5,Kc)=>{"use strict";var VO=A();Kc.exports=VO([].slice)});var Yc=s(()=>{"use strict";var zO=b(),Vc=Te(),YO=ut(),QO=j(),zc=ha(),JO=ue(),XO=Ee(),ZO=_r(),eC=Ar(),rC=_(),tC=lt(),nC=or(),iC=tC("slice"),aC=rC("species"),ga=Array,oC=Math.max;zO({target:"Array",proto:!0,forced:!iC},{slice:function(r,t){var n=XO(this),i=JO(n),a=zc(r,i),o=zc(t===void 0?i:t,i),l,u,c;if(Vc(n)&&(l=n.constructor,YO(l)&&(l===ga||Vc(l.prototype))?l=void 0:QO(l)&&(l=l[aC],l===null&&(l=void 0)),l===ga||l===void 0))return nC(n,a,o);for(u=new(l===void 0?ga:l)(oC(o-a,0)),c=0;a<o;a++,c++)a in n&&ZO(u,c,n[a]);return eC(u,c),u}})});var ae=s((O5,Qc)=>{"use strict";var sC=R(),uC=K();Qc.exports=function(e,r){var t=uC[e+"Prototype"],n=t&&t[r];if(n)return n;var i=sC[e],a=i&&i.prototype;return a&&a[r]}});var Xc=s((C5,Jc)=>{"use strict";Yc();var lC=ae();Jc.exports=lC("Array","slice")});var ef=s((k5,Zc)=>{"use strict";var cC=B(),fC=Xc(),ya=Array.prototype;Zc.exports=function(e){var r=e.slice;return e===ya||cC(ya,e)&&r===ya.slice?fC:r}});var tf=s((R5,rf)=>{"use strict";var pC=ef();rf.exports=pC});var af=s((_5,nf)=>{"use strict";var vC=tf();nf.exports=vC});var sf=s((A5,of)=>{"use strict";var dC=af();of.exports=dC});var ba=s((N5,uf)=>{"use strict";uf.exports=sf()});var Nr=s((M5,lf)=>{lf.exports=ba()});var We=s((L5,cf)=>{"use strict";var hC=ot(),mC=String;cf.exports=function(e){if(hC(e)==="Symbol")throw new TypeError("Cannot convert a Symbol value to a string");return mC(e)}});var df=s((j5,vf)=>{"use strict";var qa=A(),gC=vn(),yC=We(),bC=nr(),qC=qa("".charAt),ff=qa("".charCodeAt),xC=qa("".slice),pf=function(e){return function(r,t){var n=yC(bC(r)),i=gC(t),a=n.length,o,l;return i<0||i>=a?e?"":void 0:(o=ff(n,i),o<55296||o>56319||i+1===a||(l=ff(n,i+1))<56320||l>57343?e?qC(n,i):o:e?xC(n,i,i+2):(o-55296<<10)+(l-56320)+65536)}};vf.exports={codeAt:pf(!1),charAt:pf(!0)}});var gf=s((F5,mf)=>{"use strict";var SC=R(),wC=N(),hf=SC.WeakMap;mf.exports=wC(hf)&&/native code/.test(String(hf))});var ct=s(($5,bf)=>{"use strict";var EC=ar(),TC=Or(),yf=EC("keys");bf.exports=function(e){return yf[e]||(yf[e]=TC(e))}});var Mr=s((D5,qf)=>{"use strict";qf.exports={}});var Ue=s((B5,wf)=>{"use strict";var PC=gf(),Sf=R(),IC=j(),OC=xe(),xa=W(),Sa=tt(),CC=ct(),kC=Mr(),xf="Object already initialized",wa=Sf.TypeError,RC=Sf.WeakMap,dn,ft,hn,_C=function(e){return hn(e)?ft(e):dn(e,{})},AC=function(e){return function(r){var t;if(!IC(r)||(t=ft(r)).type!==e)throw new wa("Incompatible receiver, "+e+" required");return t}};PC||Sa.state?(de=Sa.state||(Sa.state=new RC),de.get=de.get,de.has=de.has,de.set=de.set,dn=function(e,r){if(de.has(e))throw new wa(xf);return r.facade=e,de.set(e,r),r},ft=function(e){return de.get(e)||{}},hn=function(e){return de.has(e)}):(sr=CC("state"),kC[sr]=!0,dn=function(e,r){if(xa(e,sr))throw new wa(xf);return r.facade=e,OC(e,sr,r),r},ft=function(e){return xa(e,sr)?e[sr]:{}},hn=function(e){return xa(e,sr)});var de,sr;wf.exports={set:dn,get:ft,has:hn,enforce:_C,getterFor:AC}});var Pf=s((H5,Tf)=>{"use strict";var Ea=H(),NC=W(),Ef=Function.prototype,MC=Ea&&Object.getOwnPropertyDescriptor,Ta=NC(Ef,"name"),LC=Ta&&function(){}.name==="something",jC=Ta&&(!Ea||Ea&&MC(Ef,"name").configurable);Tf.exports={EXISTS:Ta,PROPER:LC,CONFIGURABLE:jC}});var Pa=s((G5,Of)=>{"use strict";var FC=Ee(),$C=ha(),DC=ue(),If=function(e){return function(r,t,n){var i=FC(r),a=DC(i);if(a===0)return!e&&-1;var o=$C(n,a),l;if(e&&t!==t){for(;a>o;)if(l=i[o++],l!==l)return!0}else for(;a>o;o++)if((e||o in i)&&i[o]===t)return e||o||0;return!e&&-1}};Of.exports={includes:If(!0),indexOf:If(!1)}});var Oa=s((W5,kf)=>{"use strict";var BC=A(),Ia=W(),HC=Ee(),GC=Pa().indexOf,WC=Mr(),Cf=BC([].push);kf.exports=function(e,r){var t=HC(e),n=0,i=[],a;for(a in t)!Ia(WC,a)&&Ia(t,a)&&Cf(i,a);for(;r.length>n;)Ia(t,a=r[n++])&&(~GC(i,a)||Cf(i,a));return i}});var mn=s((U5,Rf)=>{"use strict";Rf.exports=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"]});var gn=s((K5,_f)=>{"use strict";var UC=Oa(),KC=mn();_f.exports=Object.keys||function(r){return UC(r,KC)}});var Ca=s(Af=>{"use strict";var VC=H(),zC=sa(),YC=ee(),QC=Q(),JC=Ee(),XC=gn();Af.f=VC&&!zC?Object.defineProperties:function(r,t){QC(r);for(var n=JC(t),i=XC(t),a=i.length,o=0,l;a>o;)YC.f(r,l=i[o++],n[l]);return r}});var ka=s((z5,Nf)=>{"use strict";var ZC=G();Nf.exports=ZC("document","documentElement")});var Ke=s((Y5,Bf)=>{"use strict";var ek=Q(),rk=Ca(),Mf=mn(),tk=Mr(),nk=ka(),ik=ln(),ak=ct(),Lf=">",jf="<",_a="prototype",Aa="script",$f=ak("IE_PROTO"),Ra=function(){},Df=function(e){return jf+Aa+Lf+e+jf+"/"+Aa+Lf},Ff=function(e){e.write(Df("")),e.close();var r=e.parentWindow.Object;return e=null,r},ok=function(){var e=ik("iframe"),r="java"+Aa+":",t;return e.style.display="none",nk.appendChild(e),e.src=String(r),t=e.contentWindow.document,t.open(),t.write(Df("document.F=Object")),t.close(),t.F},yn,bn=function(){try{yn=new ActiveXObject("htmlfile")}catch{}bn=typeof document<"u"?document.domain&&yn?Ff(yn):ok():Ff(yn);for(var e=Mf.length;e--;)delete bn[_a][Mf[e]];return bn()};tk[$f]=!0;Bf.exports=Object.create||function(r,t){var n;return r!==null?(Ra[_a]=ek(r),n=new Ra,Ra[_a]=null,n[$f]=r):n=bn(),t===void 0?n:rk.f(n,t)}});var Na=s((Q5,Hf)=>{"use strict";var sk=C();Hf.exports=!sk(function(){function e(){}return e.prototype.constructor=null,Object.getPrototypeOf(new e)!==e.prototype})});var pt=s((J5,Wf)=>{"use strict";var uk=W(),lk=N(),ck=Z(),fk=ct(),pk=Na(),Gf=fk("IE_PROTO"),Ma=Object,vk=Ma.prototype;Wf.exports=pk?Ma.getPrototypeOf:function(e){var r=ck(e);if(uk(r,Gf))return r[Gf];var t=r.constructor;return lk(t)&&r instanceof t?t.prototype:r instanceof Ma?vk:null}});var Pe=s((X5,Uf)=>{"use strict";var dk=xe();Uf.exports=function(e,r,t,n){return n&&n.enumerable?e[r]=t:dk(e,r,t),e}});var $a=s((Z5,zf)=>{"use strict";var hk=C(),mk=N(),gk=j(),yk=Ke(),Kf=pt(),bk=Pe(),qk=_(),xk=J(),Fa=qk("iterator"),Vf=!1,Ie,La,ja;[].keys&&(ja=[].keys(),"next"in ja?(La=Kf(Kf(ja)),La!==Object.prototype&&(Ie=La)):Vf=!0);var Sk=!gk(Ie)||hk(function(){var e={};return Ie[Fa].call(e)!==e});Sk?Ie={}:xk&&(Ie=yk(Ie));mk(Ie[Fa])||bk(Ie,Fa,function(){return this});zf.exports={IteratorPrototype:Ie,BUGGY_SAFARI_ITERATORS:Vf}});var Qf=s((eW,Yf)=>{"use strict";var wk=fn(),Ek=ot();Yf.exports=wk?{}.toString:function(){return"[object "+Ek(this)+"]"}});var Oe=s((rW,Xf)=>{"use strict";var Tk=fn(),Pk=ee().f,Ik=xe(),Ok=W(),Ck=Qf(),kk=_(),Jf=kk("toStringTag");Xf.exports=function(e,r,t,n){var i=t?e:e&&e.prototype;i&&(Ok(i,Jf)||Pk(i,Jf,{configurable:!0,value:r}),n&&!Tk&&Ik(i,"toString",Ck))}});var ur=s((tW,Zf)=>{"use strict";Zf.exports={}});var rp=s((nW,ep)=>{"use strict";var Rk=$a().IteratorPrototype,_k=Ke(),Ak=He(),Nk=Oe(),Mk=ur(),Lk=function(){return this};ep.exports=function(e,r,t,n){var i=r+" Iterator";return e.prototype=_k(Rk,{next:Ak(+!n,t)}),Nk(e,i,!1,!0),Mk[i]=Lk,e}});var np=s((iW,tp)=>{"use strict";var jk=A(),Fk=$();tp.exports=function(e,r,t){try{return jk(Fk(Object.getOwnPropertyDescriptor(e,r)[t]))}catch{}}});var ap=s((aW,ip)=>{"use strict";var $k=j();ip.exports=function(e){return $k(e)||e===null}});var sp=s((oW,op)=>{"use strict";var Dk=ap(),Bk=String,Hk=TypeError;op.exports=function(e){if(Dk(e))return e;throw new Hk("Can't set "+Bk(e)+" as a prototype")}});var vt=s((sW,up)=>{"use strict";var Gk=np(),Wk=j(),Uk=nr(),Kk=sp();up.exports=Object.setPrototypeOf||("__proto__"in{}?function(){var e=!1,r={},t;try{t=Gk(Object.prototype,"__proto__","set"),t(r,[]),e=r instanceof Array}catch{}return function(i,a){return Uk(i),Kk(a),Wk(i)&&(e?t(i,a):i.__proto__=a),i}}():void 0)});var Sn=s((uW,yp)=>{"use strict";var Vk=b(),zk=D(),qn=J(),mp=Pf(),Yk=N(),Qk=rp(),lp=pt(),cp=vt(),Jk=Oe(),Xk=xe(),Da=Pe(),Zk=_(),fp=ur(),gp=$a(),eR=mp.PROPER,rR=mp.CONFIGURABLE,pp=gp.IteratorPrototype,xn=gp.BUGGY_SAFARI_ITERATORS,dt=Zk("iterator"),vp="keys",ht="values",dp="entries",hp=function(){return this};yp.exports=function(e,r,t,n,i,a,o){Qk(t,r,n);var l=function(q){if(q===i&&p)return p;if(!xn&&q&&q in f)return f[q];switch(q){case vp:return function(){return new t(this,q)};case ht:return function(){return new t(this,q)};case dp:return function(){return new t(this,q)}}return function(){return new t(this)}},u=r+" Iterator",c=!1,f=e.prototype,v=f[dt]||f["@@iterator"]||i&&f[i],p=!xn&&v||l(i),d=r==="Array"&&f.entries||v,h,m,g;if(d&&(h=lp(d.call(new e)),h!==Object.prototype&&h.next&&(!qn&&lp(h)!==pp&&(cp?cp(h,pp):Yk(h[dt])||Da(h,dt,hp)),Jk(h,u,!0,!0),qn&&(fp[u]=hp))),eR&&i===ht&&v&&v.name!==ht&&(!qn&&rR?Xk(f,"name",ht):(c=!0,p=function(){return zk(v,this)})),i)if(m={values:l(ht),keys:a?p:l(vp),entries:l(dp)},o)for(g in m)(xn||c||!(g in f))&&Da(f,g,m[g]);else Vk({target:r,proto:!0,forced:xn||c},m);return(!qn||o)&&f[dt]!==p&&Da(f,dt,p,{name:i}),fp[r]=p,m}});var wn=s((lW,bp)=>{"use strict";bp.exports=function(e,r){return{value:e,done:r}}});var lr=s(()=>{"use strict";var tR=df().charAt,nR=We(),xp=Ue(),iR=Sn(),qp=wn(),Sp="String Iterator",aR=xp.set,oR=xp.getterFor(Sp);iR(String,"String",function(e){aR(this,{type:Sp,string:nR(e),index:0})},function(){var r=oR(this),t=r.string,n=r.index,i;return n>=t.length?qp(void 0,!0):(i=tR(t,n),r.index+=i.length,qp(i,!1))})});var Ba=s((pW,Ep)=>{"use strict";var sR=D(),wp=Q(),uR=sn();Ep.exports=function(e,r,t){var n,i;wp(e);try{if(n=uR(e,"return"),!n){if(r==="throw")throw t;return t}n=sR(n,e)}catch(a){i=!0,n=a}if(r==="throw")throw t;if(i)throw n;return wp(n),t}});var Pp=s((vW,Tp)=>{"use strict";var lR=Q(),cR=Ba();Tp.exports=function(e,r,t,n){try{return n?r(lR(t)[0],t[1]):r(t)}catch(i){cR(e,"throw",i)}}});var Ha=s((dW,Ip)=>{"use strict";var fR=_(),pR=ur(),vR=fR("iterator"),dR=Array.prototype;Ip.exports=function(e){return e!==void 0&&(pR.Array===e||dR[vR]===e)}});var mt=s((hW,Cp)=>{"use strict";var hR=ot(),Op=sn(),mR=tr(),gR=ur(),yR=_(),bR=yR("iterator");Cp.exports=function(e){if(!mR(e))return Op(e,bR)||Op(e,"@@iterator")||gR[hR(e)]}});var En=s((mW,kp)=>{"use strict";var qR=D(),xR=$(),SR=Q(),wR=Ge(),ER=mt(),TR=TypeError;kp.exports=function(e,r){var t=arguments.length<2?ER(e):r;if(xR(t))return SR(qR(t,e));throw new TR(wR(e)+" is not iterable")}});var Np=s((gW,Ap)=>{"use strict";var PR=V(),IR=D(),OR=Z(),CR=Pp(),kR=Ha(),RR=ut(),_R=ue(),Rp=_r(),AR=Ar(),NR=En(),MR=mt(),_p=Array;Ap.exports=function(r){var t=OR(r),n=RR(this),i=arguments.length,a=i>1?arguments[1]:void 0,o=a!==void 0;o&&(a=PR(a,i>2?arguments[2]:void 0));var l=MR(t),u=0,c,f,v,p,d,h;if(l&&!(this===_p&&kR(l)))for(f=n?new this:[],p=NR(t,l),d=p.next;!(v=IR(d,p)).done;u++)h=o?CR(p,a,[v.value,u],!0):v.value,Rp(f,u,h);else for(c=_R(t),f=n?new this(c):_p(c);c>u;u++)h=o?a(t[u],u):t[u],Rp(f,u,h);return AR(f,u),f}});var Wa=s((yW,Fp)=>{"use strict";var LR=_(),Lp=LR("iterator"),jp=!1;try{Mp=0,Ga={next:function(){return{done:!!Mp++}},return:function(){jp=!0}},Ga[Lp]=function(){return this},Array.from(Ga,function(){throw 2})}catch{}var Mp,Ga;Fp.exports=function(e,r){try{if(!r&&!jp)return!1}catch{return!1}var t=!1;try{var n={};n[Lp]=function(){return{next:function(){return{done:t=!0}}}},e(n)}catch{}return t}});var $p=s(()=>{"use strict";var jR=b(),FR=Np(),$R=Wa(),DR=!$R(function(e){Array.from(e)});jR({target:"Array",stat:!0,forced:DR},{from:FR})});var Bp=s((xW,Dp)=>{"use strict";lr();$p();var BR=K();Dp.exports=BR.Array.from});var Gp=s((SW,Hp)=>{"use strict";var HR=Bp();Hp.exports=HR});var Up=s((wW,Wp)=>{"use strict";var GR=Gp();Wp.exports=GR});var Vp=s((EW,Kp)=>{"use strict";var WR=Up();Kp.exports=WR});var Tn=s((TW,zp)=>{"use strict";zp.exports=Vp()});var Pn=s((PW,Yp)=>{Yp.exports=Tn()});var gt=s((IW,Qp)=>{"use strict";var UR=TypeError,KR=9007199254740991;Qp.exports=function(e){if(e>KR)throw UR("Maximum allowed index exceeded");return e}});var ev=s((OW,Zp)=>{"use strict";var Jp=Te(),VR=ut(),zR=j(),YR=_(),QR=YR("species"),Xp=Array;Zp.exports=function(e){var r;return Jp(e)&&(r=e.constructor,VR(r)&&(r===Xp||Jp(r.prototype))?r=void 0:zR(r)&&(r=r[QR],r===null&&(r=void 0))),r===void 0?Xp:r}});var In=s((CW,rv)=>{"use strict";var JR=ev();rv.exports=function(e,r){return new(JR(e))(r===0?0:r)}});var Ua=s(()=>{"use strict";var XR=b(),ZR=C(),e1=Te(),r1=j(),t1=Z(),n1=ue(),tv=gt(),nv=_r(),i1=Ar(),a1=In(),o1=lt(),s1=_(),u1=Pr(),iv=s1("isConcatSpreadable"),l1=u1>=51||!ZR(function(){var e=[];return e[iv]=!1,e.concat()[0]!==e}),c1=function(e){if(!r1(e))return!1;var r=e[iv];return r!==void 0?!!r:e1(e)},f1=!l1||!o1("concat");XR({target:"Array",proto:!0,arity:1,forced:f1},{concat:function(r){var t=t1(this),n=a1(t,0),i=0,a,o,l,u,c;for(a=-1,l=arguments.length;a<l;a++)if(c=a===-1?t:arguments[a],c1(c))for(u=n1(c),tv(i+u),o=0;o<u;o++,i++)o in c&&nv(n,i,c[o]);else tv(i+1),nv(n,i++,c);return i1(n,i),n}})});var yt=s(()=>{});var bt=s(av=>{"use strict";var p1=Oa(),v1=mn(),d1=v1.concat("length","prototype");av.f=Object.getOwnPropertyNames||function(r){return p1(r,d1)}});var Ka=s((MW,uv)=>{"use strict";var h1=qe(),m1=Ee(),ov=bt().f,g1=or(),sv=typeof window=="object"&&window&&Object.getOwnPropertyNames?Object.getOwnPropertyNames(window):[],y1=function(e){try{return ov(e)}catch{return g1(sv)}};uv.exports.f=function(r){return sv&&h1(r)==="Window"?y1(r):ov(m1(r))}});var On=s(lv=>{"use strict";lv.f=Object.getOwnPropertySymbols});var Cn=s((jW,cv)=>{"use strict";var b1=ee();cv.exports=function(e,r,t){return b1.f(e,r,t)}});var Lr=s(fv=>{"use strict";var q1=_();fv.f=q1});var M=s(($W,vv)=>{"use strict";var pv=K(),x1=W(),S1=Lr(),w1=ee().f;vv.exports=function(e){var r=pv.Symbol||(pv.Symbol={});x1(r,e)||w1(r,e,{value:S1.f(e)})}});var Va=s((DW,dv)=>{"use strict";var E1=D(),T1=G(),P1=_(),I1=Pe();dv.exports=function(){var e=T1("Symbol"),r=e&&e.prototype,t=r&&r.valueOf,n=P1("toPrimitive");r&&!r[n]&&I1(r,n,function(i){return E1(t,this)},{arity:1})}});var qt=s((BW,mv)=>{"use strict";var O1=V(),C1=an(),k1=Z(),R1=ue(),hv=In(),za=_r(),Ve=function(e){var r=e===1,t=e===2,n=e===3,i=e===4,a=e===6,o=e===7,l=e===5||a;return function(u,c,f){for(var v=k1(u),p=C1(v),d=R1(p),h=O1(c,f),m=0,g=0,q=r?hv(u,d):t||o?hv(u,0):void 0,x,k;d>m;m++)if((l||m in p)&&(x=p[m],k=h(x,m,v),e))if(r)za(q,m,k);else if(k)switch(e){case 3:return!0;case 5:return x;case 6:return m;case 2:za(q,g++,x)}else switch(e){case 4:return!1;case 7:za(q,g++,x)}return a?-1:n||i?i:q}};mv.exports={forEach:Ve(0),map:Ve(1),filter:Ve(2),some:Ve(3),every:Ve(4),find:Ve(5),findIndex:Ve(6),filterReject:Ve(7)}});var Av=s(()=>{"use strict";var kn=b(),wt=R(),no=D(),_1=A(),A1=J(),jr=H(),Fr=ir(),N1=C(),U=W(),M1=B(),Xa=Q(),Rn=Ee(),io=un(),L1=We(),Za=He(),$r=Ke(),bv=gn(),j1=bt(),qv=Ka(),F1=On(),xv=nt(),Sv=ee(),$1=Ca(),wv=zi(),Ya=Pe(),D1=Cn(),ao=ar(),B1=ct(),Ev=Mr(),gv=Or(),H1=_(),G1=Lr(),W1=M(),U1=Va(),K1=Oe(),Tv=Ue(),_n=qt().forEach,re=B1("hidden"),An="Symbol",St="prototype",V1=Tv.set,yv=Tv.getterFor(An),le=Object[St],cr=wt.Symbol,xt=cr&&cr[St],z1=wt.RangeError,Y1=wt.TypeError,Qa=wt.QObject,Pv=xv.f,fr=Sv.f,Iv=qv.f,Q1=wv.f,Ov=_1([].push),Ce=ao("symbols"),Et=ao("op-symbols"),J1=ao("wks"),eo=!Qa||!Qa[St]||!Qa[St].findChild,Cv=function(e,r,t){var n=Pv(le,r);n&&delete le[r],fr(e,r,t),n&&e!==le&&fr(le,r,n)},ro=jr&&N1(function(){return $r(fr({},"a",{get:function(){return fr(this,"a",{value:7}).a}})).a!==7})?Cv:fr,Ja=function(e,r){var t=Ce[e]=$r(xt);return V1(t,{type:An,tag:e,description:r}),jr||(t.description=r),t},Nn=function(r,t,n){r===le&&Nn(Et,t,n),Xa(r);var i=io(t);return Xa(n),U(Ce,i)?(n.enumerable?(U(r,re)&&r[re][i]&&(r[re][i]=!1),n=$r(n,{enumerable:Za(0,!1)})):(U(r,re)||fr(r,re,Za(1,$r(null))),r[re][i]=!0),ro(r,i,n)):fr(r,i,n)},oo=function(r,t){Xa(r);var n=Rn(t),i=bv(n).concat(_v(n));return _n(i,function(a){(!jr||no(to,n,a))&&Nn(r,a,n[a])}),r},X1=function(r,t){return t===void 0?$r(r):oo($r(r),t)},to=function(r){var t=io(r),n=no(Q1,this,t);return this===le&&U(Ce,t)&&!U(Et,t)?!1:n||!U(this,t)||!U(Ce,t)||U(this,re)&&this[re][t]?n:!0},kv=function(r,t){var n=Rn(r),i=io(t);if(!(n===le&&U(Ce,i)&&!U(Et,i))){var a=Pv(n,i);return a&&U(Ce,i)&&!(U(n,re)&&n[re][i])&&(a.enumerable=!0),a}},Rv=function(r){var t=Iv(Rn(r)),n=[];return _n(t,function(i){!U(Ce,i)&&!U(Ev,i)&&Ov(n,i)}),n},_v=function(e){var r=e===le,t=Iv(r?Et:Rn(e)),n=[];return _n(t,function(i){U(Ce,i)&&(!r||U(le,i))&&Ov(n,Ce[i])}),n};Fr||(cr=function(){if(M1(xt,this))throw new Y1("Symbol is not a constructor");var r=!arguments.length||arguments[0]===void 0?void 0:L1(arguments[0]),t=gv(r),n=function(i){var a=this===void 0?wt:this;a===le&&no(n,Et,i),U(a,re)&&U(a[re],t)&&(a[re][t]=!1);var o=Za(1,i);try{ro(a,t,o)}catch(l){if(!(l instanceof z1))throw l;Cv(a,t,o)}};return jr&&eo&&ro(le,t,{configurable:!0,set:n}),Ja(t,r)},xt=cr[St],Ya(xt,"toString",function(){return yv(this).tag}),Ya(cr,"withoutSetter",function(e){return Ja(gv(e),e)}),wv.f=to,Sv.f=Nn,$1.f=oo,xv.f=kv,j1.f=qv.f=Rv,F1.f=_v,G1.f=function(e){return Ja(H1(e),e)},jr&&(D1(xt,"description",{configurable:!0,get:function(){return yv(this).description}}),A1||Ya(le,"propertyIsEnumerable",to,{unsafe:!0})));kn({global:!0,constructor:!0,wrap:!0,forced:!Fr,sham:!Fr},{Symbol:cr});_n(bv(J1),function(e){W1(e)});kn({target:An,stat:!0,forced:!Fr},{useSetter:function(){eo=!0},useSimple:function(){eo=!1}});kn({target:"Object",stat:!0,forced:!Fr,sham:!jr},{create:X1,defineProperty:Nn,defineProperties:oo,getOwnPropertyDescriptor:kv});kn({target:"Object",stat:!0,forced:!Fr},{getOwnPropertyNames:Rv});U1();K1(cr,An);Ev[re]=!0});var so=s((WW,Nv)=>{"use strict";var Z1=ir();Nv.exports=Z1&&!!Symbol.for&&!!Symbol.keyFor});var Lv=s(()=>{"use strict";var e_=b(),r_=G(),t_=W(),n_=We(),Mv=ar(),i_=so(),uo=Mv("string-to-symbol-registry"),a_=Mv("symbol-to-string-registry");e_({target:"Symbol",stat:!0,forced:!i_},{for:function(e){var r=n_(e);if(t_(uo,r))return uo[r];var t=r_("Symbol")(r);return uo[r]=t,a_[t]=r,t}})});var Fv=s(()=>{"use strict";var o_=b(),s_=W(),u_=Ir(),l_=Ge(),c_=ar(),f_=so(),jv=c_("symbol-to-string-registry");o_({target:"Symbol",stat:!0,forced:!f_},{keyFor:function(r){if(!u_(r))throw new TypeError(l_(r)+" is not a symbol");if(s_(jv,r))return jv[r]}})});var Dv=s((YW,$v)=>{"use strict";var p_=j(),v_=Ue().get;$v.exports=function(r){if(!p_(r))return!1;var t=v_(r);return!!t&&t.type==="RawJSON"}});var Uv=s((QW,Wv)=>{"use strict";var lo=A(),d_=W(),Mn=SyntaxError,h_=parseInt,m_=String.fromCharCode,g_=lo("".charAt),Bv=lo("".slice),Hv=lo(/./.exec),Gv={'\\"':'"',"\\\\":"\\","\\/":"/","\\b":"\b","\\f":"\f","\\n":`
`,"\\r":"\r","\\t":"	"},y_=/^[\da-f]{4}$/i,b_=/^[\u0000-\u001F]$/;Wv.exports=function(e,r){for(var t=!0,n="";r<e.length;){var i=g_(e,r);if(i==="\\"){var a=Bv(e,r,r+2);if(d_(Gv,a))n+=Gv[a],r+=2;else if(a==="\\u"){r+=2;var o=Bv(e,r,r+4);if(!Hv(y_,o))throw new Mn("Bad Unicode escape at: "+r);n+=m_(h_(o,16)),r+=4}else throw new Mn('Unknown escape sequence: "'+a+'"')}else if(i==='"'){t=!1,r++;break}else{if(Hv(b_,i))throw new Mn("Bad control character in string literal at: "+r);n+=i,r++}}if(t)throw new Mn("Unterminated string at: "+r);return{value:n,end:r}}});var Vv=s((JW,Kv)=>{"use strict";var q_=C();Kv.exports=!q_(function(){var e="9007199254740993",r=JSON.rawJSON(e);return!JSON.isRawJSON(r)||JSON.stringify(r)!==e})});var sd=s(()=>{"use strict";var x_=b(),rd=G(),S_=Er(),td=D(),pr=A(),nd=C(),zv=Te(),jn=N(),w_=Dv(),Yv=Ir(),Qv=qe(),E_=We(),T_=or(),P_=Uv(),I_=Or(),O_=ir(),co=Vv(),id=String,ze=rd("JSON","stringify"),Ln=pr(/./.exec),po=pr("".charAt),C_=pr("".charCodeAt),k_=pr("".replace),fo=pr("".slice),vo=pr([].push),R_=pr(1.1.toString),__=/[\uD800-\uDFFF]/g,Jv=/^[\uD800-\uDBFF]$/,Xv=/^[\uDC00-\uDFFF]$/,ho=I_(),Zv=ho.length,ad=!O_||nd(function(){var e=rd("Symbol")("stringify detection");return ze([e])!=="[null]"||ze({a:e})!=="{}"||ze(Object(e))!=="{}"}),ed=nd(function(){return ze("\uDF06\uD834")!=='"\\udf06\\ud834"'||ze("\uDEAD")!=='"\\udead"'}),A_=ad?function(e,r){var t=T_(arguments),n=od(r);if(!(!jn(n)&&(e===void 0||Yv(e))))return t[1]=function(i,a){if(jn(n)&&(a=td(n,this,id(i),a)),!Yv(a))return a},S_(ze,null,t)}:ze,N_=function(e,r,t){var n=po(t,r-1),i=po(t,r+1);return Ln(Jv,e)&&!Ln(Xv,i)||Ln(Xv,e)&&!Ln(Jv,n)?"\\u"+R_(C_(e,0),16):e},od=function(e){if(jn(e))return e;if(zv(e)){for(var r=e.length,t=[],n=0;n<r;n++){var i=e[n];typeof i=="string"?vo(t,i):(typeof i=="number"||Qv(i)==="Number"||Qv(i)==="String")&&vo(t,E_(i))}var a=t.length,o=!0;return function(l,u){if(o)return o=!1,u;if(zv(this))return u;for(var c=0;c<a;c++)if(t[c]===l)return u}}};ze&&x_({target:"JSON",stat:!0,arity:3,forced:ad||ed||!co},{stringify:function(r,t,n){var i=od(t),a=[],o=A_(r,function(d,h){var m=jn(i)?td(i,this,id(d),h):h;return!co&&w_(m)?ho+(vo(a,m.rawJSON)-1):m},n);if(typeof o!="string"||(ed&&(o=k_(o,__,N_)),co))return o;for(var l="",u=o.length,c=0;c<u;c++){var f=po(o,c);if(f==='"'){var v=P_(o,++c).end-1,p=fo(o,c,v);l+=fo(p,0,Zv)===ho?a[fo(p,Zv)]:'"'+p+'"',c=v}else l+=f}return l}})});var ld=s(()=>{"use strict";var M_=b(),L_=ir(),j_=C(),ud=On(),F_=Z(),$_=!L_||j_(function(){ud.f(1)});M_({target:"Object",stat:!0,forced:$_},{getOwnPropertySymbols:function(r){var t=ud.f;return t?t(F_(r)):[]}})});var cd=s(()=>{"use strict";Av();Lv();Fv();sd();ld()});var mo=s(()=>{"use strict";var D_=M();D_("asyncDispose")});var go=s(()=>{"use strict";var B_=M();B_("asyncIterator")});var fd=s(()=>{});var yo=s(()=>{"use strict";var H_=M();H_("dispose")});var pd=s(()=>{"use strict";var G_=M();G_("hasInstance")});var vd=s(()=>{"use strict";var W_=M();W_("isConcatSpreadable")});var bo=s(()=>{"use strict";var U_=M();U_("iterator")});var dd=s(()=>{"use strict";var K_=M();K_("match")});var hd=s(()=>{"use strict";var V_=M();V_("matchAll")});var md=s(()=>{"use strict";var z_=M();z_("replace")});var gd=s(()=>{"use strict";var Y_=M();Y_("search")});var yd=s(()=>{"use strict";var Q_=M();Q_("species")});var bd=s(()=>{"use strict";var J_=M();J_("split")});var qo=s(()=>{"use strict";var X_=M(),Z_=Va();X_("toPrimitive");Z_()});var qd=s(()=>{"use strict";var eA=G(),rA=M(),tA=Oe();rA("toStringTag");tA(eA("Symbol"),"Symbol")});var xd=s(()=>{"use strict";var nA=M();nA("unscopables")});var Sd=s(()=>{"use strict";var iA=R(),aA=Oe();aA(iA.JSON,"JSON",!0)});var wd=s(()=>{});var Ed=s(()=>{});var Pd=s((HU,Td)=>{"use strict";Ua();yt();cd();mo();go();fd();yo();pd();vd();bo();dd();hd();md();gd();yd();bd();qo();qd();xd();Sd();wd();Ed();var oA=K();Td.exports=oA.Symbol});var xo=s((GU,Id)=>{"use strict";Id.exports=function(){}});var vr=s((WU,_d)=>{"use strict";var sA=Ee(),So=xo(),Od=ur(),kd=Ue(),uA=ee().f,lA=Sn(),Fn=wn(),cA=J(),fA=H(),Rd="Array Iterator",pA=kd.set,vA=kd.getterFor(Rd);_d.exports=lA(Array,"Array",function(e,r){pA(this,{type:Rd,target:sA(e),index:0,kind:r})},function(){var e=vA(this),r=e.target,t=e.index++;if(!r||t>=r.length)return e.target=null,Fn(void 0,!0);switch(e.kind){case"keys":return Fn(t,!1);case"values":return Fn(r[t],!1)}return Fn([t,r[t]],!1)},"values");var Cd=Od.Arguments=Od.Array;So("keys");So("values");So("entries");if(!cA&&fA&&Cd.name!=="values")try{uA(Cd,"name",{value:"values"})}catch{}});var Nd=s((UU,Ad)=>{"use strict";Ad.exports={CSSRuleList:0,CSSStyleDeclaration:0,CSSValueList:0,ClientRectList:0,DOMRectList:0,DOMStringList:0,DOMTokenList:1,DataTransferItemList:0,FileList:0,HTMLAllCollection:0,HTMLCollection:0,HTMLFormElement:0,HTMLSelectElement:0,MediaList:0,MimeTypeArray:0,NamedNodeMap:0,NodeList:1,PaintRequestList:0,Plugin:0,PluginArray:0,SVGLengthList:0,SVGNumberList:0,SVGPathSegList:0,SVGPointList:0,SVGStringList:0,SVGTransformList:0,SourceBufferList:0,StyleSheetList:0,TextTrackCueList:0,TextTrackList:0,TouchList:0}});var dr=s(()=>{"use strict";vr();var dA=Nd(),hA=R(),mA=Oe(),Md=ur();for($n in dA)mA(hA[$n],$n),Md[$n]=Md.Array;var $n});var jd=s((zU,Ld)=>{"use strict";var gA=Pd();dr();Ld.exports=gA});var Dd=s(()=>{"use strict";var yA=_(),bA=ee().f,Fd=yA("metadata"),$d=Function.prototype;$d[Fd]===void 0&&bA($d,Fd,{value:null})});var Bd=s(()=>{"use strict";mo()});var Hd=s(()=>{"use strict";yo()});var Gd=s(()=>{"use strict";var qA=M();qA("metadata")});var Ud=s((nK,Wd)=>{"use strict";var xA=jd();Dd();Bd();Hd();Gd();Wd.exports=xA});var Eo=s((iK,Kd)=>{"use strict";var SA=G(),wA=A(),wo=SA("Symbol"),EA=wo.keyFor,TA=wA(wo.prototype.valueOf);Kd.exports=wo.isRegisteredSymbol||function(r){try{return EA(TA(r))!==void 0}catch{return!1}}});var Vd=s(()=>{"use strict";var PA=b(),IA=Eo();PA({target:"Symbol",stat:!0},{isRegisteredSymbol:IA})});var Io=s((sK,Zd)=>{"use strict";var OA=ar(),Jd=G(),CA=A(),kA=Ir(),RA=_(),Bn=Jd("Symbol"),zd=Bn.isWellKnownSymbol,Xd=Jd("Object","getOwnPropertyNames"),_A=CA(Bn.prototype.valueOf),Yd=OA("wks");for(Dn=0,To=Xd(Bn),Qd=To.length;Dn<Qd;Dn++)try{Po=To[Dn],kA(Bn[Po])&&RA(Po)}catch{}var Po,Dn,To,Qd;Zd.exports=function(r){if(zd&&zd(r))return!0;try{for(var t=_A(r),n=0,i=Xd(Yd),a=i.length;n<a;n++)if(Yd[i[n]]==t)return!0}catch{}return!1}});var eh=s(()=>{"use strict";var AA=b(),NA=Io();AA({target:"Symbol",stat:!0,forced:!0},{isWellKnownSymbol:NA})});var rh=s(()=>{"use strict";var MA=M();MA("customMatcher")});var th=s(()=>{"use strict";var LA=M();LA("observable")});var nh=s(()=>{"use strict";var jA=b(),FA=Eo();jA({target:"Symbol",stat:!0,name:"isRegisteredSymbol"},{isRegistered:FA})});var ih=s(()=>{"use strict";var $A=b(),DA=Io();$A({target:"Symbol",stat:!0,name:"isWellKnownSymbol",forced:!0},{isWellKnown:DA})});var ah=s(()=>{"use strict";var BA=M();BA("matcher")});var oh=s(()=>{"use strict";var HA=M();HA("metadataKey")});var sh=s(()=>{"use strict";var GA=M();GA("patternMatch")});var uh=s(()=>{"use strict";var WA=M();WA("replaceAll")});var ch=s((PK,lh)=>{"use strict";var UA=Ud();Vd();eh();rh();th();nh();ih();ah();oh();sh();uh();lh.exports=UA});var he=s((IK,fh)=>{"use strict";fh.exports=ch()});var Hn=s((OK,ph)=>{ph.exports=he()});var dh=s((CK,vh)=>{"use strict";vr();lr();var KA=mt();vh.exports=KA});var mh=s((kK,hh)=>{"use strict";var VA=dh();dr();hh.exports=VA});var yh=s((RK,gh)=>{"use strict";var zA=mh();gh.exports=zA});var qh=s((_K,bh)=>{"use strict";var YA=yh();bh.exports=YA});var Gn=s((AK,xh)=>{"use strict";xh.exports=qh()});var Wn=s((NK,Sh)=>{Sh.exports=Gn()});var Eh=s((MK,wh)=>{"use strict";vr();lr();var QA=En();wh.exports=QA});var Ph=s((LK,Th)=>{"use strict";var JA=Eh();dr();Th.exports=JA});var Oh=s((jK,Ih)=>{"use strict";var XA=Ph();Ih.exports=XA});var kh=s((FK,Ch)=>{"use strict";var ZA=Oh();Ch.exports=ZA});var _h=s(($K,Rh)=>{"use strict";Rh.exports=kh()});var Un=s((DK,Ah)=>{Ah.exports=_h()});var Mh=s((BK,Nh)=>{"use strict";var eN=G(),rN=A(),tN=bt(),nN=On(),iN=Q(),aN=rN([].concat);Nh.exports=eN("Reflect","ownKeys")||function(r){var t=tN.f(iN(r)),n=nN.f;return n?aN(t,n(r)):t}});var Fh=s((HK,jh)=>{"use strict";var Lh=W(),oN=Mh(),sN=nt(),uN=ee();jh.exports=function(e,r,t){for(var n=oN(r),i=uN.f,a=sN.f,o=0;o<n.length;o++){var l=n[o];!Lh(e,l)&&!(t&&Lh(t,l))&&i(e,l,a(r,l))}}});var Dh=s((GK,$h)=>{"use strict";var lN=j(),cN=xe();$h.exports=function(e,r){lN(r)&&"cause"in r&&cN(e,"cause",r.cause)}});var Wh=s((WK,Gh)=>{"use strict";var fN=A(),Bh=Error,pN=fN("".replace),vN=function(e){return String(new Bh(e).stack)}("zxcasd"),Hh=/\n\s*at [^:]*:[^\n]*/,dN=Hh.test(vN);Gh.exports=function(e,r){if(dN&&typeof e=="string"&&!Bh.prepareStackTrace)for(;r--;)e=pN(e,Hh,"");return e}});var Kh=s((UK,Uh)=>{"use strict";var hN=C(),mN=He();Uh.exports=!hN(function(){var e=new Error("a");return"stack"in e?(Object.defineProperty(e,"stack",mN(1,7)),e.stack!==7):!0})});var Yh=s((KK,zh)=>{"use strict";var gN=xe(),yN=Wh(),bN=Kh(),Vh=Error.captureStackTrace;zh.exports=function(e,r,t,n){bN&&(Vh?Vh(e,r):gN(e,"stack",yN(t,n)))}});var ce=s((VK,Zh)=>{"use strict";var qN=V(),xN=D(),SN=Q(),wN=Ge(),EN=Ha(),TN=ue(),Qh=B(),PN=En(),IN=mt(),Jh=Ba(),ON=TypeError,Kn=function(e,r){this.stopped=e,this.result=r},Xh=Kn.prototype;Zh.exports=function(e,r,t){var n=t&&t.that,i=!!(t&&t.AS_ENTRIES),a=!!(t&&t.IS_RECORD),o=!!(t&&t.IS_ITERATOR),l=!!(t&&t.INTERRUPTED),u=qN(r,n),c,f,v,p,d,h,m,g=function(x){return c&&Jh(c,"normal"),new Kn(!0,x)},q=function(x){return i?(SN(x),l?u(x[0],x[1],g):u(x[0],x[1])):l?u(x,g):u(x)};if(a)c=e.iterator;else if(o)c=e;else{if(f=IN(e),!f)throw new ON(wN(e)+" is not iterable");if(EN(f)){for(v=0,p=TN(e);p>v;v++)if(d=q(e[v]),d&&Qh(Xh,d))return d;return new Kn(!1)}c=PN(e,f)}for(h=a?e.next:c.next;!(m=xN(h,c)).done;){try{d=q(m.value)}catch(x){Jh(c,"throw",x)}if(typeof d=="object"&&d&&Qh(Xh,d))return d}return new Kn(!1)}});var rm=s((zK,em)=>{"use strict";var CN=We();em.exports=function(e,r){return e===void 0?arguments.length<2?"":r:CN(e)}});var nm=s(()=>{"use strict";var kN=b(),RN=B(),_N=pt(),Vn=vt(),AN=Fh(),tm=Ke(),Oo=xe(),Co=He(),NN=Dh(),MN=Yh(),LN=ce(),jN=rm(),FN=_(),$N=FN("toStringTag"),zn=Error,DN=[].push,Dr=function(r,t){var n=RN(ko,this),i;Vn?i=Vn(new zn,n?_N(this):ko):(i=n?this:tm(ko),Oo(i,$N,"Error")),t!==void 0&&Oo(i,"message",jN(t)),MN(i,Dr,i.stack,1),arguments.length>2&&NN(i,arguments[2]);var a=[];return LN(r,DN,{that:a}),Oo(i,"errors",a),i};Vn?Vn(Dr,zn):AN(Dr,zn,{name:!0});var ko=Dr.prototype=tm(zn.prototype,{constructor:Co(1,Dr),message:Co(1,""),name:Co(1,"AggregateError")});kN({global:!0,constructor:!0,arity:2},{AggregateError:Dr})});var Ro=s(()=>{"use strict";nm()});var _o=s((ZK,im)=>{"use strict";var Tt=R(),BN=Tr(),HN=qe(),Yn=function(e){return BN.slice(0,e.length)===e};im.exports=function(){return Yn("Bun/")?"BUN":Yn("Cloudflare-Workers")?"CLOUDFLARE":Yn("Deno/")?"DENO":Yn("Node.js/")?"NODE":Tt.Bun&&typeof Bun.version=="string"?"BUN":Tt.Deno&&typeof Deno.version=="object"?"DENO":HN(Tt.process)==="process"?"NODE":Tt.window&&Tt.document?"BROWSER":"REST"}()});var Pt=s((e6,am)=>{"use strict";var GN=_o();am.exports=GN==="NODE"});var Ao=s((r6,sm)=>{"use strict";var WN=G(),UN=Cn(),KN=_(),VN=H(),om=KN("species");sm.exports=function(e){var r=WN(e);VN&&r&&!r[om]&&UN(r,om,{configurable:!0,get:function(){return this}})}});var Qn=s((t6,um)=>{"use strict";var zN=B(),YN=TypeError;um.exports=function(e,r){if(zN(r,e))return e;throw new YN("Incorrect invocation")}});var No=s((n6,lm)=>{"use strict";var QN=ut(),JN=Ge(),XN=TypeError;lm.exports=function(e){if(QN(e))return e;throw new XN(JN(e)+" is not a constructor")}});var Mo=s((i6,fm)=>{"use strict";var cm=Q(),ZN=No(),eM=tr(),rM=_(),tM=rM("species");fm.exports=function(e,r){var t=cm(e).constructor,n;return t===void 0||eM(n=cm(t)[tM])?r:ZN(n)}});var vm=s((a6,pm)=>{"use strict";var nM=TypeError;pm.exports=function(e,r){if(e<r)throw new nM("Not enough arguments");return e}});var Lo=s((o6,dm)=>{"use strict";var iM=Tr();dm.exports=/(?:ipad|iphone|ipod).*applewebkit/i.test(iM)});var Uo=s((s6,wm)=>{"use strict";var oe=R(),aM=Er(),oM=V(),hm=N(),sM=W(),Sm=C(),mm=ka(),uM=or(),gm=ln(),lM=vm(),cM=Lo(),fM=Pt(),Ho=oe.setImmediate,Go=oe.clearImmediate,pM=oe.process,jo=oe.Dispatch,vM=oe.Function,ym=oe.MessageChannel,dM=oe.String,Fo=0,It={},bm="onreadystatechange",Ot,hr,$o,Do;Sm(function(){Ot=oe.location});var Wo=function(e){if(sM(It,e)){var r=It[e];delete It[e],r()}},Bo=function(e){return function(){Wo(e)}},qm=function(e){Wo(e.data)},xm=function(e){oe.postMessage(dM(e),Ot.protocol+"//"+Ot.host)};(!Ho||!Go)&&(Ho=function(r){lM(arguments.length,1);var t=hm(r)?r:vM(r),n=uM(arguments,1);return It[++Fo]=function(){aM(t,void 0,n)},hr(Fo),Fo},Go=function(r){delete It[r]},fM?hr=function(e){pM.nextTick(Bo(e))}:jo&&jo.now?hr=function(e){jo.now(Bo(e))}:ym&&!cM?($o=new ym,Do=$o.port2,$o.port1.onmessage=qm,hr=oM(Do.postMessage,Do)):oe.addEventListener&&hm(oe.postMessage)&&!oe.importScripts&&Ot&&Ot.protocol!=="file:"&&!Sm(xm)?(hr=xm,oe.addEventListener("message",qm,!1)):bm in gm("script")?hr=function(e){mm.appendChild(gm("script"))[bm]=function(){mm.removeChild(this),Wo(e)}}:hr=function(e){setTimeout(Bo(e),0)});wm.exports={set:Ho,clear:Go}});var Pm=s((u6,Tm)=>{"use strict";var Em=R(),hM=H(),mM=Object.getOwnPropertyDescriptor;Tm.exports=function(e){if(!hM)return Em[e];var r=mM(Em,e);return r&&r.value}});var Ko=s((l6,Om)=>{"use strict";var Im=function(){this.head=null,this.tail=null};Im.prototype={add:function(e){var r={item:e,next:null},t=this.tail;t?t.next=r:this.head=r,this.tail=r},get:function(){var e=this.head;if(e){var r=this.head=e.next;return r===null&&(this.tail=null),e.item}}};Om.exports=Im});var km=s((c6,Cm)=>{"use strict";var gM=Tr();Cm.exports=/ipad|iphone|ipod/i.test(gM)&&typeof Pebble<"u"});var _m=s((f6,Rm)=>{"use strict";var yM=Tr();Rm.exports=/web0s(?!.*chrome)/i.test(yM)});var $m=s((p6,Fm)=>{"use strict";var Hr=R(),bM=Pm(),Am=V(),Vo=Uo().set,qM=Ko(),xM=Lo(),SM=km(),wM=_m(),zo=Pt(),Nm=Hr.MutationObserver||Hr.WebKitMutationObserver,Mm=Hr.document,Lm=Hr.process,Jn=Hr.Promise,Jo=bM("queueMicrotask"),Br,Yo,Qo,Xn,jm;Jo||(Ct=new qM,kt=function(){var e,r;for(zo&&(e=Lm.domain)&&e.exit();r=Ct.get();)try{r()}catch(t){throw Ct.head&&Br(),t}e&&e.enter()},!xM&&!zo&&!wM&&Nm&&Mm?(Yo=!0,Qo=Mm.createTextNode(""),new Nm(kt).observe(Qo,{characterData:!0}),Br=function(){Qo.data=Yo=!Yo}):!SM&&Jn&&Jn.resolve?(Xn=Jn.resolve(void 0),Xn.constructor=Jn,jm=Am(Xn.then,Xn),Br=function(){jm(kt)}):zo?Br=function(){Lm.nextTick(kt)}:(Vo=Am(Vo,Hr),Br=function(){Vo(kt)}),Jo=function(e){Ct.head||Br(),Ct.add(e)});var Ct,kt;Fm.exports=Jo});var Bm=s((v6,Dm)=>{"use strict";Dm.exports=function(e,r){try{arguments.length===1?console.error(e):console.error(e,r)}catch{}}});var mr=s((d6,Hm)=>{"use strict";Hm.exports=function(e){try{return{error:!1,value:e()}}catch(r){return{error:!0,value:r}}}});var gr=s((h6,Gm)=>{"use strict";var EM=R();Gm.exports=EM.Promise});var Gr=s((m6,Vm)=>{"use strict";var TM=R(),Rt=gr(),PM=N(),IM=oa(),OM=va(),CM=_(),Wm=_o(),kM=J(),Xo=Pr(),Um=Rt&&Rt.prototype,RM=CM("species"),Zo=!1,Km=PM(TM.PromiseRejectionEvent),_M=IM("Promise",function(){var e=OM(Rt),r=e!==String(Rt);if(!r&&Xo===66||kM&&!(Um.catch&&Um.finally))return!0;if(!Xo||Xo<51||!/native code/.test(e)){var t=new Rt(function(a){a(1)}),n=function(a){a(function(){},function(){})},i=t.constructor={};if(i[RM]=n,Zo=t.then(function(){})instanceof n,!Zo)return!0}return!r&&(Wm==="BROWSER"||Wm==="DENO")&&!Km});Vm.exports={CONSTRUCTOR:_M,REJECTION_EVENT:Km,SUBCLASSING:Zo}});var Se=s((g6,Ym)=>{"use strict";var zm=$(),AM=TypeError,NM=function(e){var r,t;this.promise=new e(function(n,i){if(r!==void 0||t!==void 0)throw new AM("Bad Promise constructor");r=n,t=i}),this.resolve=zm(r),this.reject=zm(t)};Ym.exports.f=function(e){return new NM(e)}});var hg=s(()=>{"use strict";var MM=b(),LM=J(),ti=Pt(),Ye=R(),jM=K(),Vr=D(),Qm=Pe(),Jm=vt(),FM=Oe(),$M=Ao(),DM=$(),ri=N(),BM=j(),HM=Qn(),GM=Mo(),tg=Uo().set,is=$m(),WM=Bm(),UM=mr(),KM=Ko(),ng=Ue(),ni=gr(),as=Gr(),ig=Se(),ii="Promise",ag=as.CONSTRUCTOR,VM=as.REJECTION_EVENT,zM=as.SUBCLASSING,es=ng.getterFor(ii),YM=ng.set,Wr=ni&&ni.prototype,yr=ni,Zn=Wr,og=Ye.TypeError,rs=Ye.document,os=Ye.process,ts=ig.f,QM=ts,JM=!!(rs&&rs.createEvent&&Ye.dispatchEvent),sg="unhandledrejection",XM="rejectionhandled",Xm=0,ug=1,ZM=2,ss=1,lg=2,ei,Zm,cg,eg,fg=function(e){var r;return BM(e)&&ri(r=e.then)?r:!1},pg=function(e,r){var t=r.value,n=r.state===ug,i=n?e.ok:e.fail,a=e.resolve,o=e.reject,l=e.domain,u,c,f;try{i?(n||(r.rejection===lg&&r2(r),r.rejection=ss),i===!0?u=t:(l&&l.enter(),u=i(t),l&&(l.exit(),f=!0)),u===e.promise?o(new og("Promise-chain cycle")):(c=fg(u))?Vr(c,u,a,o):a(u)):o(t)}catch(v){l&&!f&&l.exit(),o(v)}},vg=function(e,r){e.notified||(e.notified=!0,is(function(){for(var t=e.reactions,n;n=t.get();)pg(n,e);e.notified=!1,r&&!e.rejection&&e2(e)}))},dg=function(e,r,t){var n,i;JM?(n=rs.createEvent("Event"),n.promise=r,n.reason=t,n.initEvent(e,!1,!0),Ye.dispatchEvent(n)):n={promise:r,reason:t},!VM&&(i=Ye["on"+e])?i(n):e===sg&&WM("Unhandled promise rejection",t)},e2=function(e){Vr(tg,Ye,function(){var r=e.facade,t=e.value,n=rg(e),i;if(n&&(i=UM(function(){ti?os.emit("unhandledRejection",t,r):dg(sg,r,t)}),e.rejection=ti||rg(e)?lg:ss,i.error))throw i.value})},rg=function(e){return e.rejection!==ss&&!e.parent},r2=function(e){Vr(tg,Ye,function(){var r=e.facade;ti?os.emit("rejectionHandled",r):dg(XM,r,e.value)})},Ur=function(e,r,t){return function(n){e(r,n,t)}},Kr=function(e,r,t){e.done||(e.done=!0,t&&(e=t),e.value=r,e.state=ZM,vg(e,!0))},ns=function(e,r,t){if(!e.done){e.done=!0,t&&(e=t);try{if(e.facade===r)throw new og("Promise can't be resolved itself");var n=fg(r);n?is(function(){var i={done:!1};try{Vr(n,r,Ur(ns,i,e),Ur(Kr,i,e))}catch(a){Kr(i,a,e)}}):(e.value=r,e.state=ug,vg(e,!1))}catch(i){Kr({done:!1},i,e)}}};if(ag&&(yr=function(r){HM(this,Zn),DM(r),Vr(ei,this);var t=es(this);try{r(Ur(ns,t),Ur(Kr,t))}catch(n){Kr(t,n)}},Zn=yr.prototype,ei=function(r){YM(this,{type:ii,done:!1,notified:!1,parent:!1,reactions:new KM,rejection:!1,state:Xm,value:null})},ei.prototype=Qm(Zn,"then",function(r,t){var n=es(this),i=ts(GM(this,yr));return n.parent=!0,i.ok=ri(r)?r:!0,i.fail=ri(t)&&t,i.domain=ti?os.domain:void 0,n.state===Xm?n.reactions.add(i):is(function(){pg(i,n)}),i.promise}),Zm=function(){var e=new ei,r=es(e);this.promise=e,this.resolve=Ur(ns,r),this.reject=Ur(Kr,r)},ig.f=ts=function(e){return e===yr||e===cg?new Zm(e):QM(e)},!LM&&ri(ni)&&Wr!==Object.prototype)){eg=Wr.then,zM||Qm(Wr,"then",function(r,t){var n=this;return new yr(function(i,a){Vr(eg,n,i,a)}).then(r,t)},{unsafe:!0});try{delete Wr.constructor}catch{}Jm&&Jm(Wr,Zn)}MM({global:!0,constructor:!0,wrap:!0,forced:ag},{Promise:yr});cg=jM.Promise;FM(yr,ii,!1,!0);$M(ii)});var _t=s((q6,mg)=>{"use strict";var t2=gr(),n2=Wa(),i2=Gr().CONSTRUCTOR;mg.exports=i2||!n2(function(e){t2.all(e).then(void 0,function(){})})});var gg=s(()=>{"use strict";var a2=b(),o2=D(),s2=$(),u2=Se(),l2=mr(),c2=ce(),f2=_t();a2({target:"Promise",stat:!0,forced:f2},{all:function(r){var t=this,n=u2.f(t),i=n.resolve,a=n.reject,o=l2(function(){var l=s2(t.resolve),u=[],c=0,f=1;c2(r,function(v){var p=c++,d=!1;f++,o2(l,t,v).then(function(h){d||(d=!0,u[p]=h,--f||i(u))},a)}),--f||i(u)});return o.error&&a(o.value),n.promise}})});var bg=s(()=>{"use strict";var p2=b(),v2=J(),d2=Gr().CONSTRUCTOR,ls=gr(),h2=G(),m2=N(),g2=Pe(),yg=ls&&ls.prototype;p2({target:"Promise",proto:!0,forced:d2,real:!0},{catch:function(e){return this.then(void 0,e)}});!v2&&m2(ls)&&(us=h2("Promise").prototype.catch,yg.catch!==us&&g2(yg,"catch",us,{unsafe:!0}));var us});var qg=s(()=>{"use strict";var y2=b(),b2=D(),q2=$(),x2=Se(),S2=mr(),w2=ce(),E2=_t();y2({target:"Promise",stat:!0,forced:E2},{race:function(r){var t=this,n=x2.f(t),i=n.reject,a=S2(function(){var o=q2(t.resolve);w2(r,function(l){b2(o,t,l).then(n.resolve,i)})});return a.error&&i(a.value),n.promise}})});var xg=s(()=>{"use strict";var T2=b(),P2=Se(),I2=Gr().CONSTRUCTOR;T2({target:"Promise",stat:!0,forced:I2},{reject:function(r){var t=P2.f(this),n=t.reject;return n(r),t.promise}})});var cs=s((C6,Sg)=>{"use strict";var O2=Q(),C2=j(),k2=Se();Sg.exports=function(e,r){if(O2(e),C2(r)&&r.constructor===e)return r;var t=k2.f(e),n=t.resolve;return n(r),t.promise}});var Tg=s(()=>{"use strict";var R2=b(),_2=G(),wg=J(),A2=gr(),Eg=Gr().CONSTRUCTOR,N2=cs(),M2=_2("Promise"),L2=wg&&!Eg;R2({target:"Promise",stat:!0,forced:wg||Eg},{resolve:function(r){return N2(L2&&this===M2?A2:this,r)}})});var Pg=s(()=>{"use strict";hg();gg();bg();qg();xg();Tg()});var fs=s(()=>{"use strict";var j2=b(),F2=D(),$2=$(),D2=Se(),B2=mr(),H2=ce(),G2=_t();j2({target:"Promise",stat:!0,forced:G2},{allSettled:function(r){var t=this,n=D2.f(t),i=n.resolve,a=n.reject,o=B2(function(){var l=$2(t.resolve),u=[],c=0,f=1;H2(r,function(v){var p=c++,d=!1;f++,F2(l,t,v).then(function(h){d||(d=!0,u[p]={status:"fulfilled",value:h},--f||i(u))},function(h){d||(d=!0,u[p]={status:"rejected",reason:h},--f||i(u))})}),--f||i(u)});return o.error&&a(o.value),n.promise}})});var ps=s(()=>{"use strict";var W2=b(),U2=D(),K2=$(),V2=G(),z2=Se(),Y2=mr(),Q2=ce(),J2=_t(),Ig="No one promise resolved";W2({target:"Promise",stat:!0,forced:J2},{any:function(r){var t=this,n=V2("AggregateError"),i=z2.f(t),a=i.resolve,o=i.reject,l=Y2(function(){var u=K2(t.resolve),c=[],f=0,v=1,p=!1;Q2(r,function(d){var h=f++,m=!1;v++,U2(u,t,d).then(function(g){m||p||(p=!0,a(g))},function(g){m||p||(m=!0,c[h]=g,--v||o(new n(c,Ig)))})}),--v||o(new n(c,Ig))});return l.error&&o(l.value),i.promise}})});var ds=s(()=>{"use strict";var X2=b(),Z2=R(),eL=Er(),rL=or(),tL=Se(),nL=$(),Cg=mr(),vs=Z2.Promise,Og=!1,iL=!vs||!vs.try||Cg(function(){vs.try(function(e){Og=e===8},8)}).error||!Og;X2({target:"Promise",stat:!0,forced:iL},{try:function(e){var r=arguments.length>1?rL(arguments,1):[],t=tL.f(this),n=Cg(function(){return eL(nL(e),void 0,r)});return(n.error?t.reject:t.resolve)(n.value),t.promise}})});var hs=s(()=>{"use strict";var aL=b(),oL=Se();aL({target:"Promise",stat:!0},{withResolvers:function(){var r=oL.f(this);return{promise:r.promise,resolve:r.resolve,reject:r.reject}}})});var Ag=s(()=>{"use strict";var sL=b(),uL=J(),ai=gr(),lL=C(),Rg=G(),_g=N(),cL=Mo(),kg=cs(),fL=Pe(),gs=ai&&ai.prototype,pL=!!ai&&lL(function(){gs.finally.call({then:function(){}},function(){})});sL({target:"Promise",proto:!0,real:!0,forced:pL},{finally:function(e){var r=cL(this,Rg("Promise")),t=_g(e);return this.then(t?function(n){return kg(r,e()).then(function(){return n})}:e,t?function(n){return kg(r,e()).then(function(){throw n})}:e)}});!uL&&_g(ai)&&(ms=Rg("Promise").prototype.finally,gs.finally!==ms&&fL(gs,"finally",ms,{unsafe:!0}));var ms});var Mg=s((W6,Ng)=>{"use strict";Ro();vr();yt();Pg();fs();ps();ds();hs();Ag();lr();var vL=K();Ng.exports=vL.Promise});var jg=s((U6,Lg)=>{"use strict";var dL=Mg();dr();Lg.exports=dL});var Fg=s(()=>{"use strict";ds()});var $g=s(()=>{"use strict";hs()});var Bg=s((Q6,Dg)=>{"use strict";var hL=jg();Fg();$g();Dg.exports=hL});var Hg=s(()=>{"use strict";Ro()});var Gg=s(()=>{"use strict";fs()});var Wg=s(()=>{"use strict";ps()});var Kg=s((n9,Ug)=>{"use strict";var mL=Bg();Hg();Gg();Wg();Ug.exports=mL});var zr=s((i9,Vg)=>{"use strict";Vg.exports=Kg()});var Qg=s((l9,Yg)=>{"use strict";go();var gL=Lr();Yg.exports=gL.f("asyncIterator")});var Xg=s((c9,Jg)=>{"use strict";var yL=Qg();Jg.exports=yL});var ey=s((f9,Zg)=>{"use strict";var bL=Xg();Zg.exports=bL});var ty=s((p9,ry)=>{"use strict";var qL=ey();ry.exports=qL});var oi=s((v9,ny)=>{"use strict";ny.exports=ty()});var sy=s(()=>{"use strict";var xL=b(),SL=C(),wL=Z(),oy=pt(),EL=Na(),TL=SL(function(){oy(1)});xL({target:"Object",stat:!0,forced:TL,sham:!EL},{getPrototypeOf:function(r){return oy(wL(r))}})});var ly=s((y9,uy)=>{"use strict";sy();var PL=K();uy.exports=PL.Object.getPrototypeOf});var fy=s((b9,cy)=>{"use strict";var IL=ly();cy.exports=IL});var vy=s((q9,py)=>{"use strict";var OL=fy();py.exports=OL});var hy=s((x9,dy)=>{"use strict";var CL=vy();dy.exports=CL});var si=s((S9,my)=>{"use strict";my.exports=hy()});var yy=s(()=>{"use strict";var kL=b(),RL=A(),_L=Te(),AL=RL([].reverse),gy=[1,2];kL({target:"Array",proto:!0,forced:String(gy)===String(gy.reverse())},{reverse:function(){return _L(this)&&(this.length=this.length),AL(this)}})});var qy=s((T9,by)=>{"use strict";yy();var NL=ae();by.exports=NL("Array","reverse")});var Sy=s((P9,xy)=>{"use strict";var ML=B(),LL=qy(),qs=Array.prototype;xy.exports=function(e){var r=e.reverse;return e===qs||ML(qs,e)&&r===qs.reverse?LL:r}});var Ey=s((I9,wy)=>{"use strict";var jL=Sy();wy.exports=jL});var Py=s((O9,Ty)=>{"use strict";var FL=Ey();Ty.exports=FL});var Oy=s((C9,Iy)=>{"use strict";var $L=Py();Iy.exports=$L});var ky=s((k9,Cy)=>{"use strict";Cy.exports=Oy()});var xs=s((R9,Mt)=>{function DL(e,r){this.v=e,this.k=r}Mt.exports=DL,Mt.exports.__esModule=!0,Mt.exports.default=Mt.exports});var Ry=s(()=>{"use strict";var BL=b(),HL=H(),GL=Ke();BL({target:"Object",stat:!0,sham:!HL},{create:GL})});var Ay=s((N9,_y)=>{"use strict";Ry();var WL=K(),UL=WL.Object;_y.exports=function(r,t){return UL.create(r,t)}});var My=s((M9,Ny)=>{"use strict";var KL=Ay();Ny.exports=KL});var jy=s((L9,Ly)=>{"use strict";var VL=My();Ly.exports=VL});var $y=s((j9,Fy)=>{"use strict";var zL=jy();Fy.exports=zL});var ui=s((F9,Dy)=>{"use strict";Dy.exports=$y()});var ws=s(($9,Wy)=>{"use strict";var Hy=A(),YL=$(),QL=j(),JL=W(),By=or(),XL=wr(),Gy=Function,ZL=Hy([].concat),ej=Hy([].join),Ss={},rj=function(e,r,t){if(!JL(Ss,r)){for(var n=[],i=0;i<r;i++)n[i]="a["+i+"]";Ss[r]=Gy("C,a","return new C("+ej(n,",")+")")}return Ss[r](e,t)};Wy.exports=XL?Gy.bind:function(r){var t=YL(this),n=t.prototype,i=By(arguments,1),a=function(){var l=ZL(i,By(arguments));return this instanceof a?rj(t,l.length,l):t.apply(r,l)};return QL(n)&&(a.prototype=n),a}});var Ky=s(()=>{"use strict";var tj=b(),Uy=ws();tj({target:"Function",proto:!0,forced:Function.bind!==Uy},{bind:Uy})});var zy=s((H9,Vy)=>{"use strict";Ky();var nj=ae();Vy.exports=nj("Function","bind")});var Qy=s((G9,Yy)=>{"use strict";var ij=B(),aj=zy(),Es=Function.prototype;Yy.exports=function(e){var r=e.bind;return e===Es||ij(Es,e)&&r===Es.bind?aj:r}});var Xy=s((W9,Jy)=>{"use strict";var oj=Qy();Jy.exports=oj});var eb=s((U9,Zy)=>{"use strict";var sj=Xy();Zy.exports=sj});var tb=s((K9,rb)=>{"use strict";var uj=eb();rb.exports=uj});var Lt=s((V9,nb)=>{"use strict";nb.exports=tb()});var ib=s(()=>{"use strict";var lj=b(),cj=vt();lj({target:"Object",stat:!0},{setPrototypeOf:cj})});var ob=s((Q9,ab)=>{"use strict";ib();var fj=K();ab.exports=fj.Object.setPrototypeOf});var ub=s((J9,sb)=>{"use strict";var pj=ob();sb.exports=pj});var cb=s((X9,lb)=>{"use strict";var vj=ub();lb.exports=vj});var pb=s((Z9,fb)=>{"use strict";var dj=cb();fb.exports=dj});var li=s((e8,vb)=>{"use strict";vb.exports=pb()});var hb=s(()=>{"use strict";var hj=b(),mj=H(),db=ee().f;hj({target:"Object",stat:!0,forced:Object.defineProperty!==db,sham:!mj},{defineProperty:db})});var yb=s((n8,gb)=>{"use strict";hb();var gj=K(),mb=gj.Object,yj=gb.exports=function(r,t,n){return mb.defineProperty(r,t,n)};mb.defineProperty.sham&&(yj.sham=!0)});var qb=s((i8,bb)=>{"use strict";var bj=yb();bb.exports=bj});var Sb=s((a8,xb)=>{"use strict";var qj=qb();xb.exports=qj});var Eb=s((o8,wb)=>{"use strict";var xj=Sb();wb.exports=xj});var jt=s((s8,Tb)=>{"use strict";Tb.exports=Eb()});var Ts=s((u8,Re)=>{var Sj=jt();function ci(e,r,t,n){var i=Sj;try{i({},"",{})}catch{i=0}Re.exports=ci=function(o,l,u,c){function f(v,p){ci(o,v,function(d){return this._invoke(v,p,d)})}l?i?i(o,l,{value:u,enumerable:!c,configurable:!c,writable:!c}):o[l]=u:(f("next",0),f("throw",1),f("return",2))},Re.exports.__esModule=!0,Re.exports.default=Re.exports,ci(e,r,t,n)}Re.exports=ci,Re.exports.__esModule=!0,Re.exports.default=Re.exports});var Is=s((l8,_e)=>{var Pb=he(),Ps=ui(),wj=Lt(),Ej=si(),Ib=li(),we=Ts();function Ob(){var e,r,t=typeof Pb=="function"?Pb:{},n=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function a(d,h,m,g){var q=h&&h.prototype instanceof l?h:l,x=Ps(q.prototype);return we(x,"_invoke",function(k,I,S){var E,w,P,L=0,ye=S||[],O=!1,X={p:0,n:0,v:e,a:be,f:wj(be).call(be,e,4),d:function(F,pe){return E=F,w=0,P=e,X.n=pe,o}};function be(Y,F){for(w=Y,P=F,r=0;!O&&L&&!pe&&r<ye.length;r++){var pe,T=ye[r],Sr=X.p,De=T[2];Y>3?(pe=De===F)&&(P=T[(w=T[4])?5:(w=3,3)],T[4]=T[5]=e):T[0]<=Sr&&((pe=Y<2&&Sr<T[1])?(w=0,X.v=F,X.n=T[1]):Sr<De&&(pe=Y<3||T[0]>F||F>De)&&(T[4]=Y,T[5]=F,X.n=De,w=0))}if(pe||Y>1)return o;throw O=!0,F}return function(Y,F,pe){if(L>1)throw TypeError("Generator is already running");for(O&&F===1&&be(F,pe),w=F,P=pe;(r=w<2?e:P)||!O;){E||(w?w<3?(w>1&&(X.n=-1),be(w,P)):X.n=P:X.v=P);try{if(L=2,E){if(w||(Y="next"),r=E[Y]){if(!(r=r.call(E,P)))throw TypeError("iterator result is not an object");if(!r.done)return r;P=r.value,w<2&&(w=0)}else w===1&&(r=E.return)&&r.call(E),w<2&&(P=TypeError("The iterator does not provide a '"+Y+"' method"),w=1);E=e}else if((r=(O=X.n<0)?P:k.call(I,X))!==o)break}catch(T){E=e,w=1,P=T}finally{L=1}}return{value:r,done:O}}}(d,m,g),!0),x}var o={};function l(){}function u(){}function c(){}r=Ej;var f=[][n]?r(r([][n]())):(we(r={},n,function(){return this}),r),v=c.prototype=l.prototype=Ps(f);function p(d){return Ib?Ib(d,c):(d.__proto__=c,we(d,i,"GeneratorFunction")),d.prototype=Ps(v),d}return u.prototype=c,we(v,"constructor",c),we(c,"constructor",u),u.displayName="GeneratorFunction",we(c,i,"GeneratorFunction"),we(v),we(v,i,"Generator"),we(v,n,function(){return this}),we(v,"toString",function(){return"[object Generator]"}),(_e.exports=Ob=function(){return{w:a,m:p}},_e.exports.__esModule=!0,_e.exports.default=_e.exports)()}_e.exports=Ob,_e.exports.__esModule=!0,_e.exports.default=_e.exports});var ks=s((c8,Ft)=>{var Tj=he(),Pj=oi(),Ij=xs(),Os=Ts();function Cs(e,r){function t(i,a,o,l){try{var u=e[i](a),c=u.value;return c instanceof Ij?r.resolve(c.v).then(function(f){t("next",f,o,l)},function(f){t("throw",f,o,l)}):r.resolve(c).then(function(f){u.value=f,o(u)},function(f){return t("throw",f,o,l)})}catch(f){l(f)}}var n;this.next||(Os(Cs.prototype),Os(Cs.prototype,typeof Tj=="function"&&Pj||"@asyncIterator",function(){return this})),Os(this,"_invoke",function(i,a,o){function l(){return new r(function(u,c){t(i,o,u,c)})}return n=n?n.then(l,l):l()},!0)}Ft.exports=Cs,Ft.exports.__esModule=!0,Ft.exports.default=Ft.exports});var Rs=s((f8,$t)=>{var Oj=zr(),Cj=Is(),kj=ks();function Rj(e,r,t,n,i){return new kj(Cj().w(e,r,t,n),i||Oj)}$t.exports=Rj,$t.exports.__esModule=!0,$t.exports.default=$t.exports});var Cb=s((p8,Dt)=>{var _j=Rs();function Aj(e,r,t,n,i){var a=_j(e,r,t,n,i);return a.next().then(function(o){return o.done?o.value:a.next()})}Dt.exports=Aj,Dt.exports.__esModule=!0,Dt.exports.default=Dt.exports});var _b=s((v8,Rb)=>{"use strict";var kb=Ge(),Nj=TypeError;Rb.exports=function(e,r){if(!delete e[r])throw new Nj("Cannot delete property "+kb(r)+" of "+kb(e))}});var Ab=s(()=>{"use strict";var Mj=b(),Lj=Z(),jj=ue(),Fj=Ar(),$j=_b(),Dj=gt(),Bj=[].unshift(0)!==1,Hj=function(){try{Object.defineProperty([],"length",{writable:!1}).unshift()}catch(e){return e instanceof TypeError}},Gj=Bj||!Hj();Mj({target:"Array",proto:!0,arity:1,forced:Gj},{unshift:function(r){var t=Lj(this),n=jj(t),i=arguments.length;if(i){Dj(n+i);for(var a=n;a--;){var o=a+i;a in t?t[o]=t[a]:$j(t,o)}for(var l=0;l<i;l++)t[l]=arguments[l]}return Fj(t,n+i)}})});var Mb=s((m8,Nb)=>{"use strict";Ab();var Wj=ae();Nb.exports=Wj("Array","unshift")});var jb=s((g8,Lb)=>{"use strict";var Uj=B(),Kj=Mb(),_s=Array.prototype;Lb.exports=function(e){var r=e.unshift;return e===_s||Uj(_s,e)&&r===_s.unshift?Kj:r}});var $b=s((y8,Fb)=>{"use strict";var Vj=jb();Fb.exports=Vj});var Bb=s((b8,Db)=>{"use strict";var zj=$b();Db.exports=zj});var Gb=s((q8,Hb)=>{"use strict";var Yj=Bb();Hb.exports=Yj});var Ub=s((x8,Wb)=>{"use strict";Wb.exports=Gb()});var Kb=s((S8,Bt)=>{var Qj=Ub();function Jj(e){var r=Object(e),t=[];for(var n in r)Qj(t).call(t,n);return function i(){for(;t.length;)if((n=t.pop())in r)return i.value=n,i.done=!1,i;return i.done=!0,i}}Bt.exports=Jj,Bt.exports.__esModule=!0,Bt.exports.default=Bt.exports});var zb=s((w8,Vb)=>{"use strict";vr();yt();lr();bo();var Xj=Lr();Vb.exports=Xj.f("iterator")});var Qb=s((E8,Yb)=>{"use strict";var Zj=zb();dr();Yb.exports=Zj});var Xb=s((T8,Jb)=>{"use strict";var eF=Qb();Jb.exports=eF});var eq=s((P8,Zb)=>{"use strict";var rF=Xb();Zb.exports=rF});var Ht=s((I8,rq)=>{"use strict";rq.exports=eq()});var tq=s((O8,Ae)=>{var fi=he(),tF=Ht();function As(e){"@babel/helpers - typeof";return Ae.exports=As=typeof fi=="function"&&typeof tF=="symbol"?function(r){return typeof r}:function(r){return r&&typeof fi=="function"&&r.constructor===fi&&r!==fi.prototype?"symbol":typeof r},Ae.exports.__esModule=!0,Ae.exports.default=Ae.exports,As(e)}Ae.exports=As,Ae.exports.__esModule=!0,Ae.exports.default=Ae.exports});var nq=s((C8,Gt)=>{var nF=tq().default,iF=he(),aF=Ht();function oF(e){if(e!=null){var r=e[typeof iF=="function"&&aF||"@@iterator"],t=0;if(r)return r.call(e);if(typeof e.next=="function")return e;if(!isNaN(e.length))return{next:function(){return e&&t>=e.length&&(e=void 0),{value:e&&e[t++],done:!e}}}}throw new TypeError(nF(e)+" is not iterable")}Gt.exports=oF,Gt.exports.__esModule=!0,Gt.exports.default=Gt.exports});var oq=s((k8,Ne)=>{var iq=si(),sF=ky(),uF=xs(),lF=Is(),cF=Cb(),fF=Rs(),pF=ks(),vF=Kb(),aq=nq();function Ns(){"use strict";var e=lF(),r=e.m(Ns),t=(iq?iq(r):r.__proto__).constructor;function n(o){var l=typeof o=="function"&&o.constructor;return!!l&&(l===t||(l.displayName||l.name)==="GeneratorFunction")}var i={throw:1,return:2,break:3,continue:3};function a(o){var l,u;return function(c){l||(l={stop:function(){return u(c.a,2)},catch:function(){return c.v},abrupt:function(v,p){return u(c.a,i[v],p)},delegateYield:function(v,p,d){return l.resultName=p,u(c.d,aq(v),d)},finish:function(v){return u(c.f,v)}},u=function(v,p,d){c.p=l.prev,c.n=l.next;try{return v(p,d)}finally{l.next=c.n}}),l.resultName&&(l[l.resultName]=c.v,l.resultName=void 0),l.sent=c.v,l.next=c.n;try{return o.call(this,l)}finally{c.p=l.prev,c.n=l.next}}}return(Ne.exports=Ns=function(){return{wrap:function(u,c,f,v){return e.w(a(u),c,f,v&&sF(v).call(v))},isGeneratorFunction:n,mark:e.m,awrap:function(u,c){return new uF(u,c)},AsyncIterator:pF,async:function(u,c,f,v,p){return(n(c)?fF:cF)(a(u),c,f,v,p)},keys:vF,values:aq}},Ne.exports.__esModule=!0,Ne.exports.default=Ne.exports)()}Ne.exports=Ns,Ne.exports.__esModule=!0,Ne.exports.default=Ne.exports});var se=s((R8,sq)=>{var pi=oq()();sq.exports=pi;try{regeneratorRuntime=pi}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=pi:Function("r","regeneratorRuntime = r")(pi)}});var Ms=s((di,lq)=>{"use strict";Object.defineProperty(di,"__esModule",{value:!0});var vi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},uq=function(){function e(r,t){var n=[],i=!0,a=!1,o=void 0;try{for(var l=r[Symbol.iterator](),u;!(i=(u=l.next()).done)&&(n.push(u.value),!(t&&n.length===t));i=!0);}catch(c){a=!0,o=c}finally{try{!i&&l.return&&l.return()}finally{if(a)throw o}}return n}return function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return e(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();di.default=dF;function dF(e,r){if(global.document)return!1;global.document=r.context||function(){for(var n=e;n.parent;)n=n.parent;return n}();var t=Object.getPrototypeOf(global.document);return Object.getOwnPropertyDescriptor(t,"childTags")||Object.defineProperty(t,"childTags",{enumerable:!0,get:function(){return this.children.filter(function(i){return i.type==="tag"||i.type==="script"||i.type==="style"})}}),Object.getOwnPropertyDescriptor(t,"attributes")||Object.defineProperty(t,"attributes",{enumerable:!0,get:function(){var i=this.attribs,a=Object.keys(i),o=a.reduce(function(l,u,c){return l[c]={name:u,value:i[u]},l},{});return Object.defineProperty(o,"length",{enumerable:!1,configurable:!1,value:a.length}),o}}),t.getAttribute||(t.getAttribute=function(n){return this.attribs[n]||null}),t.getElementsByTagName||(t.getElementsByTagName=function(n){var i=[];return Qe(this.childTags,function(a){(a.name===n||n==="*")&&i.push(a)}),i}),t.getElementsByClassName||(t.getElementsByClassName=function(n){var i=n.trim().replace(/\s+/g," ").split(" "),a=[];return Qe([this],function(o){var l=o.attribs.class;l&&i.every(function(u){return l.indexOf(u)>-1})&&a.push(o)}),a}),t.querySelectorAll||(t.querySelectorAll=function(n){var i=this;n=n.replace(/(>)(\S)/g,"$1 $2").trim();var a=hF(n),o=a.shift(),l=a.length;return o(this).filter(function(u){for(var c=0;c<l;){if(u=a[c](u,i),!u)return!1;c+=1}return!0})}),t.contains||(t.contains=function(n){var i=!1;return Qe([this],function(a,o){a===n&&(i=!0,o())}),i}),!0}function hF(e){return e.split(" ").reverse().map(function(r,t){var n=t===0,i=r.split(":"),a=uq(i,2),o=a[0],l=a[1],u=null,c=null;if(function(){switch(!0){case/>/.test(o):c=function(S){return function(E){return E(S.parent)&&S.parent}};break;case/^\./.test(o):var h=o.substr(1).split(".");u=function(S){var E=S.attribs.class;return E&&h.every(function(w){return E.indexOf(w)>-1})},c=function(S,E){return n?S.getElementsByClassName(h.join(" ")):typeof S=="function"?S(u):Wt(S,E,u)};break;case/^\[/.test(o):var m=o.replace(/\[|\]|"/g,"").split("="),g=uq(m,2),q=g[0],x=g[1];u=function(S){var E=Object.keys(S.attribs).indexOf(q)>-1;return!!(E&&(!x||S.attribs[q]===x))},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(L){u(L)&&P.push(L)}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)};break;case/^#/.test(o):var k=o.substr(1);u=function(S){return S.attribs.id===k},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(L,ye){u(L)&&(P.push(L),ye())}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)};break;case/\*/.test(o):u=function(S){return!0},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(L){return P.push(L)}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)};break;default:u=function(S){return S.name===o},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(L){u(L)&&P.push(L)}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)}}}(),!l)return c;var f=l.match(/-(child|type)\((\d+)\)$/),v=f[1],p=parseInt(f[2],10)-1,d=function(m){if(m){var g=m.parent.childTags;v==="type"&&(g=g.filter(u));var q=g.findIndex(function(x){return x===m});if(q===p)return!0}return!1};return function(m){var g=c(m);return n?g.reduce(function(q,x){return d(x)&&q.push(x),q},[]):d(g)&&g}})}function Qe(e,r){e.forEach(function(t){var n=!0;r(t,function(){return n=!1}),t.childTags&&n&&Qe(t.childTags,r)})}function Wt(e,r,t){for(;e.parent;){if(e=e.parent,t(e))return e;if(e===r)break}return null}lq.exports=di.default});var mi=s(hi=>{"use strict";Object.defineProperty(hi,"__esModule",{value:!0});hi.convertNodeList=mF;hi.escapeValue=gF;function mF(e){for(var r=e.length,t=new Array(r),n=0;n<r;n++)t[n]=e[n];return t}function gF(e){return e&&e.replace(/['"`\\/:\?&!#$%^()[\]{|}*+;,.<=>@~]/g,"\\$&").replace(/\n/g,"A")}});var bq=s((gi,yq)=>{"use strict";Object.defineProperty(gi,"__esModule",{value:!0});gi.default=yF;var vq=mi(),cq={attribute:function(r){return["style","data-reactid","data-react-checksum"].indexOf(r)>-1}};function yF(e,r){var t=r.root,n=t===void 0?document:t,i=r.skip,a=i===void 0?null:i,o=r.priority,l=o===void 0?["id","class","href","src"]:o,u=r.ignore,c=u===void 0?{}:u,f=[],v=e,p=f.length,d=!1,h=a&&(Array.isArray(a)?a:[a]).map(function(q){return typeof q!="function"?function(x){return x===q}:q}),m=function(x){return a&&h.some(function(k){return k(x)})};for(Object.keys(c).forEach(function(q){q==="class"&&(d=!0);var x=c[q];typeof x!="function"&&(typeof x=="number"&&(x=x.toString()),typeof x=="string"&&(x=new RegExp((0,vq.escapeValue)(x).replace(/\\/g,"\\\\"))),typeof x=="boolean"&&(x=x?/(?:)/:/.^/),c[q]=function(k,I){return x.test(I)})}),d&&function(){var q=c.attribute;c.attribute=function(x,k,I){return c.class(k)||q&&q(x,k,I)}}();v!==n;){if(m(v)!==!0){if(fq(l,v,c,f,n)||pq(v,c,f,n))break;fq(l,v,c,f),f.length===p&&pq(v,c,f),f.length===p&&bF(l,v,c,f)}v=v.parentNode,p=f.length}if(v===n){var g=mq(l,v,c);f.unshift(g)}return f.join(" ")}function fq(e,r,t,n){var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:r.parentNode,a=dq(e,r,t);if(a){var o=i.querySelectorAll(a);if(o.length===1)return n.unshift(a),!0}return!1}function dq(e,r,t){for(var n=r.attributes,i=Object.keys(n).sort(function(m,g){var q=e.indexOf(n[m].name),x=e.indexOf(n[g].name);return x===-1?q===-1?0:-1:q-x}),a=0,o=i.length;a<o;a++){var l=i[a],u=n[l],c=u.name,f=(0,vq.escapeValue)(u.value),v=t[c]||t.attribute,p=cq[c]||cq.attribute;if(!gq(v,c,f,p)){var d="["+c+'="'+f+'"]';if(/\b\d/.test(f)===!1&&(c==="id"&&(d="#"+f),c==="class")){var h=f.trim().replace(/\s+/g,".");d="."+h}return d}}return null}function pq(e,r,t){var n=arguments.length>3&&arguments[3]!==void 0?arguments[3]:e.parentNode,i=hq(e,r);if(i){var a=n.getElementsByTagName(i);if(a.length===1)return t.unshift(i),!0}return!1}function hq(e,r){var t=e.tagName.toLowerCase();return gq(r.tag,null,t)?null:t}function bF(e,r,t,n){for(var i=r.parentNode,a=i.childTags||i.children,o=0,l=a.length;o<l;o++){var u=a[o];if(u===r){var c=mq(e,u,t);if(!c)return console.warn(`
          Element couldn't be matched through strict ignore pattern!
        `,u,t,c);var f="> "+c+":nth-child("+(o+1)+")";return n.unshift(f),!0}}return!1}function mq(e,r,t){var n=dq(e,r,t);return n||(n=hq(r,t)),n}function gq(e,r,t,n){if(!t)return!0;var i=e||n;return i?i(r,t,n):!1}yq.exports=gi.default});var Ls=s((bi,qq)=>{"use strict";Object.defineProperty(bi,"__esModule",{value:!0});bi.default=EF;var qF=Ms(),xF=wF(qF),SF=mi();function wF(e){return e&&e.__esModule?e:{default:e}}function EF(e,r){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(Array.isArray(r)||(r=r.length?(0,SF.convertNodeList)(r):[r]),!r.length||r.some(function(v){return v.nodeType!==1}))throw new Error('Invalid input - to compare HTMLElements its necessary to provide a reference of the selected node(s)! (missing "elements")');var n=(0,xF.default)(r[0],t),i=e.replace(/> /g,">").split(/\s+(?=(?:(?:[^"]*"){2})*[^"]*$)/);if(i.length<2)return yi("",e,"",r);for(var a=[i.pop()];i.length>1;){var o=i.pop(),l=i.join(" "),u=a.join(" "),c=l+" "+u,f=document.querySelectorAll(c);f.length!==r.length&&a.unshift(yi(l,o,u,r))}return a.unshift(i[0]),i=a,i[0]=yi("",i[0],i.slice(1).join(" "),r),i[i.length-1]=yi(i.slice(0,-1).join(" "),i[i.length-1],"",r),n&&delete global.document,i.join(" ").replace(/>/g,"> ").trim()}function yi(e,r,t,n){if(e.length&&(e=e+" "),t.length&&(t=" "+t),/\[*\]/.test(r)){var i=r.replace(/=.*$/,"]"),a=""+e+i+t,o=document.querySelectorAll(a);if(Yr(o,n))r=i;else for(var l=document.querySelectorAll(""+e+i),u=function(){var I=l[c];if(n.some(function(E){return I.contains(E)})){var S=I.tagName.toLowerCase();return a=""+e+S+t,o=document.querySelectorAll(a),Yr(o,n)&&(r=S),"break"}},c=0,f=l.length;c<f;c++){var a,o,v=u();if(v==="break")break}}if(/>/.test(r)){var p=r.replace(/>/,""),a=""+e+p+t,o=document.querySelectorAll(a);Yr(o,n)&&(r=p)}if(/:nth-child/.test(r)){var d=r.replace(/nth-child/g,"nth-of-type"),a=""+e+d+t,o=document.querySelectorAll(a);Yr(o,n)&&(r=d)}if(/\.\S+\.\S+/.test(r)){for(var h=r.trim().split(".").slice(1).map(function(k){return"."+k}).sort(function(k,I){return k.length-I.length});h.length;){var m=r.replace(h.shift(),"").trim(),a=(""+e+m+t).trim();if(!a.length||a.charAt(0)===">"||a.charAt(a.length-1)===">")break;var o=document.querySelectorAll(a);Yr(o,n)&&(r=m)}if(h=r&&r.match(/\./g),h&&h.length>2)for(var g=document.querySelectorAll(""+e+r),q=function(){var I=g[c];if(n.some(function(E){return I.contains(E)})){var S=I.tagName.toLowerCase();return a=""+e+S+t,o=document.querySelectorAll(a),Yr(o,n)&&(r=S),"break"}},c=0,f=g.length;c<f;c++){var a,o,x=q();if(x==="break")break}}return r}function Yr(e,r){var t=e.length;return t===r.length&&r.every(function(n){for(var i=0;i<t;i++)if(e[i]===n)return!0;return!1})}qq.exports=bi.default});var js=s(qi=>{"use strict";Object.defineProperty(qi,"__esModule",{value:!0});qi.getCommonAncestor=TF;qi.getCommonProperties=PF;function TF(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=r.root,n=t===void 0?document:t,i=[];e.forEach(function(v,p){for(var d=[];v!==n;)v=v.parentNode,d.unshift(v);i[p]=d}),i.sort(function(v,p){return v.length-p.length});for(var a=i.shift(),o=null,l=function(){var p=a[u],d=i.some(function(h){return!h.some(function(m){return m===p})});if(d)return"break";o=p},u=0,c=a.length;u<c;u++){var f=l();if(f==="break")break}return o}function PF(e){var r={classes:[],attributes:{},tag:null};return e.forEach(function(t){var n=r.classes,i=r.attributes,a=r.tag;if(n!==void 0){var o=t.getAttribute("class");o?(o=o.trim().split(" "),n.length?(n=n.filter(function(u){return o.some(function(c){return c===u})}),n.length?r.classes=n:delete r.classes):r.classes=o):delete r.classes}if(i!==void 0&&function(){var u=t.attributes,c=Object.keys(u).reduce(function(p,d){var h=u[d],m=h.name;return h&&m!=="class"&&(p[m]=h.value),p},{}),f=Object.keys(c),v=Object.keys(i);f.length?v.length?(i=v.reduce(function(p,d){var h=i[d];return h===c[d]&&(p[d]=h),p},{}),Object.keys(i).length?r.attributes=i:delete r.attributes):r.attributes=c:delete r.attributes}(),a!==void 0){var l=t.tagName.toLowerCase();a?l!==a&&delete r.tag:r.tag=l}}),r}});var Pq=s(Ut=>{"use strict";Object.defineProperty(Ut,"__esModule",{value:!0});var IF=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Ut.getSingleSelector=$s;Ut.getMultiSelector=Tq;Ut.default=AF;var OF=Ms(),Sq=Fs(OF),CF=bq(),kF=Fs(CF),RF=Ls(),wq=Fs(RF),xq=mi(),Eq=js();function Fs(e){return e&&e.__esModule?e:{default:e}}function $s(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(e.nodeType===3&&(e=e.parentNode),e.nodeType!==1)throw new Error('Invalid input - only HTMLElements or representations of them are supported! (not "'+(typeof e>"u"?"undefined":IF(e))+'")');var t=(0,Sq.default)(e,r),n=(0,kF.default)(e,r),i=(0,wq.default)(n,e,r);return t&&delete global.document,i}function Tq(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(Array.isArray(e)||(e=(0,xq.convertNodeList)(e)),e.some(function(c){return c.nodeType!==1}))throw new Error("Invalid input - only an Array of HTMLElements or representations of them is supported!");var t=(0,Sq.default)(e[0],r),n=(0,Eq.getCommonAncestor)(e,r),i=$s(n,r),a=_F(e),o=a[0],l=(0,wq.default)(i+" "+o,e,r),u=(0,xq.convertNodeList)(document.querySelectorAll(l));return e.every(function(c){return u.some(function(f){return f===c})})?(t&&delete global.document,l):console.warn(`
      The selected elements can't be efficiently mapped.
      Its probably best to use multiple single selectors instead!
    `,e)}function _F(e){var r=(0,Eq.getCommonProperties)(e),t=r.classes,n=r.attributes,i=r.tag,a=[];if(i&&a.push(i),t){var o=t.map(function(u){return"."+u}).join("");a.push(o)}if(n){var l=Object.keys(n).reduce(function(u,c){return u.push("["+c+'="'+n[c]+'"]'),u},[]).join("");a.push(l)}return a.length,[a.join("")]}function AF(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return e.length&&!e.name?Tq(e,r):$s(e,r)}});var Cq=s(te=>{"use strict";Object.defineProperty(te,"__esModule",{value:!0});te.default=te.common=te.optimize=te.getMultiSelector=te.getSingleSelector=te.select=void 0;var Ds=Pq();Object.defineProperty(te,"getSingleSelector",{enumerable:!0,get:function(){return Ds.getSingleSelector}});Object.defineProperty(te,"getMultiSelector",{enumerable:!0,get:function(){return Ds.getMultiSelector}});var Iq=Oq(Ds),NF=Ls(),MF=Oq(NF),LF=js(),jF=FF(LF);function FF(e){if(e&&e.__esModule)return e;var r={};if(e!=null)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function Oq(e){return e&&e.__esModule?e:{default:e}}te.select=Iq.default;te.optimize=MF.default;te.common=jF;te.default=Iq.default});var kq=s(()=>{"use strict";var zF=b(),YF=Te();zF({target:"Array",stat:!0},{isArray:YF})});var _q=s((z8,Rq)=>{"use strict";kq();var QF=K();Rq.exports=QF.Array.isArray});var Nq=s((Y8,Aq)=>{"use strict";var JF=_q();Aq.exports=JF});var Lq=s((Q8,Mq)=>{"use strict";var XF=Nq();Mq.exports=XF});var Fq=s((J8,jq)=>{"use strict";var ZF=Lq();jq.exports=ZF});var Bs=s((X8,$q)=>{"use strict";$q.exports=Fq()});var Hq=s(()=>{"use strict";var e$=b(),r$=Z(),t$=ue(),n$=Ar(),i$=gt(),a$=C(),o$=a$(function(){return[].push.call({length:4294967296},1)!==4294967297}),s$=function(){try{Object.defineProperty([],"length",{writable:!1}).push()}catch(e){return e instanceof TypeError}},u$=o$||!s$();e$({target:"Array",proto:!0,arity:1,forced:u$},{push:function(r){var t=r$(this),n=t$(t),i=arguments.length;i$(n+i);for(var a=0;a<i;a++)t[n]=arguments[a],n++;return n$(t,n),n}})});var Wq=s((tV,Gq)=>{"use strict";Hq();var l$=ae();Gq.exports=l$("Array","push")});var Kq=s((nV,Uq)=>{"use strict";var c$=B(),f$=Wq(),Hs=Array.prototype;Uq.exports=function(e){var r=e.push;return e===Hs||c$(Hs,e)&&r===Hs.push?f$:r}});var zq=s((iV,Vq)=>{"use strict";var p$=Kq();Vq.exports=p$});var Qq=s((aV,Yq)=>{"use strict";var v$=zq();Yq.exports=v$});var Xq=s((oV,Jq)=>{"use strict";var d$=Qq();Jq.exports=d$});var Gs=s((sV,Zq)=>{"use strict";Zq.exports=Xq()});var gx=s(()=>{"use strict";var h$=b(),m$=qt().map,g$=lt(),y$=g$("map");h$({target:"Array",proto:!0,forced:!y$},{map:function(r){return m$(this,r,arguments.length>1?arguments[1]:void 0)}})});var bx=s((_V,yx)=>{"use strict";gx();var b$=ae();yx.exports=b$("Array","map")});var xx=s((AV,qx)=>{"use strict";var q$=B(),x$=bx(),Ws=Array.prototype;qx.exports=function(e){var r=e.map;return e===Ws||q$(Ws,e)&&r===Ws.map?x$:r}});var wx=s((NV,Sx)=>{"use strict";var S$=xx();Sx.exports=S$});var Tx=s((MV,Ex)=>{"use strict";var w$=wx();Ex.exports=w$});var Ix=s((LV,Px)=>{"use strict";var E$=Tx();Px.exports=E$});var Cx=s((jV,Ox)=>{"use strict";Ox.exports=Ix()});var Rx=s((FV,kx)=>{kx.exports=Cx()});var Ax=s(($V,_x)=>{_x.exports=zr()});var Fx=s((DV,jx)=>{"use strict";var T$=$(),P$=Z(),I$=an(),O$=ue(),Nx=TypeError,Mx="Reduce of empty array with no initial value",Lx=function(e){return function(r,t,n,i){var a=P$(r),o=I$(a),l=O$(a);if(T$(t),l===0&&n<2)throw new Nx(Mx);var u=e?l-1:0,c=e?-1:1;if(n<2)for(;;){if(u in o){i=o[u],u+=c;break}if(u+=c,e?u<0:l<=u)throw new Nx(Mx)}for(;e?u>=0:l>u;u+=c)u in o&&(i=t(i,o[u],u,a));return i}};jx.exports={left:Lx(!1),right:Lx(!0)}});var Us=s((BV,$x)=>{"use strict";var C$=C();$x.exports=function(e,r){var t=[][e];return!!t&&C$(function(){t.call(null,r||function(){return 1},1)})}});var Bx=s(()=>{"use strict";var k$=b(),R$=Fx().left,_$=Us(),Dx=Pr(),A$=Pt(),N$=!A$&&Dx>79&&Dx<83,M$=N$||!_$("reduce");k$({target:"Array",proto:!0,forced:M$},{reduce:function(r){var t=arguments.length;return R$(this,r,t,t>1?arguments[1]:void 0)}})});var Gx=s((WV,Hx)=>{"use strict";Bx();var L$=ae();Hx.exports=L$("Array","reduce")});var Ux=s((UV,Wx)=>{"use strict";var j$=B(),F$=Gx(),Ks=Array.prototype;Wx.exports=function(e){var r=e.reduce;return e===Ks||j$(Ks,e)&&r===Ks.reduce?F$:r}});var Vx=s((KV,Kx)=>{"use strict";var $$=Ux();Kx.exports=$$});var Yx=s((VV,zx)=>{"use strict";var D$=Vx();zx.exports=D$});var Jx=s((zV,Qx)=>{"use strict";var B$=Yx();Qx.exports=B$});var Zx=s((YV,Xx)=>{"use strict";Xx.exports=Jx()});var rS=s((QV,eS)=>{eS.exports=Zx()});var iS=s((JV,nS)=>{"use strict";var H$=Te(),G$=ue(),W$=gt(),U$=V(),K$=_r(),tS=function(e,r,t,n,i,a,o,l){for(var u=i,c=0,f=o?U$(o,l):!1,v,p;c<n;)c in t&&(v=f?f(t[c],c,r):t[c],a>0&&H$(v)?(p=G$(v),u=tS(e,r,v,p,u,a-1)-1):(W$(u+1),K$(e,u,v)),u++),c++;return u};nS.exports=tS});var aS=s(()=>{"use strict";var V$=b(),z$=iS(),Y$=$(),Q$=Z(),J$=ue(),X$=In();V$({target:"Array",proto:!0},{flatMap:function(r){var t=Q$(this),n=J$(t),i;return Y$(r),i=X$(t,0),z$(i,t,t,n,0,1,r,arguments.length>1?arguments[1]:void 0),i}})});var oS=s(()=>{"use strict";var Z$=xo();Z$("flatMap")});var uS=s((tz,sS)=>{"use strict";aS();oS();var eD=ae();sS.exports=eD("Array","flatMap")});var cS=s((nz,lS)=>{"use strict";var rD=B(),tD=uS(),Vs=Array.prototype;lS.exports=function(e){var r=e.flatMap;return e===Vs||rD(Vs,e)&&r===Vs.flatMap?tD:r}});var pS=s((iz,fS)=>{"use strict";var nD=cS();fS.exports=nD});var dS=s((az,vS)=>{"use strict";var iD=pS();vS.exports=iD});var mS=s((oz,hS)=>{"use strict";var aD=dS();hS.exports=aD});var yS=s((sz,gS)=>{"use strict";gS.exports=mS()});var qS=s((uz,bS)=>{bS.exports=yS()});var SS=s((lz,xS)=>{"use strict";Ua();var oD=ae();xS.exports=oD("Array","concat")});var ES=s((cz,wS)=>{"use strict";var sD=B(),uD=SS(),zs=Array.prototype;wS.exports=function(e){var r=e.concat;return e===zs||sD(zs,e)&&r===zs.concat?uD:r}});var PS=s((fz,TS)=>{"use strict";var lD=ES();TS.exports=lD});var OS=s((pz,IS)=>{"use strict";var cD=PS();IS.exports=cD});var kS=s((vz,CS)=>{"use strict";var fD=OS();CS.exports=fD});var _S=s((dz,RS)=>{"use strict";RS.exports=kS()});var Ys=s((hz,AS)=>{AS.exports=_S()});var LS=s(()=>{});var FS=s((Fz,jS)=>{"use strict";LS();qo();var qD=Lr();jS.exports=qD.f("toPrimitive")});var DS=s(($z,$S)=>{"use strict";var xD=FS();$S.exports=xD});var HS=s((Dz,BS)=>{"use strict";var SD=DS();BS.exports=SD});var WS=s((Bz,GS)=>{"use strict";var wD=HS();GS.exports=wD});var KS=s((Hz,US)=>{"use strict";US.exports=WS()});var rw=s((lY,ew)=>{"use strict";var TD=j(),PD=qe(),ID=_(),OD=ID("match");ew.exports=function(e){var r;return TD(e)&&((r=e[OD])!==void 0?!!r:PD(e)==="RegExp")}});var nw=s((cY,tw)=>{"use strict";var CD=rw(),kD=TypeError;tw.exports=function(e){if(CD(e))throw new kD("The method doesn't accept regular expressions");return e}});var aw=s((fY,iw)=>{"use strict";var RD=_(),_D=RD("match");iw.exports=function(e){var r=/./;try{"/./"[e](r)}catch{try{return r[_D]=!1,"/./"[e](r)}catch{}}return!1}});var uw=s(()=>{"use strict";var AD=b(),ND=rt(),MD=nt().f,LD=ma(),ow=We(),jD=nw(),FD=nr(),$D=aw(),DD=J(),BD=ND("".slice),HD=Math.min,sw=$D("startsWith"),GD=!DD&&!sw&&!!function(){var e=MD(String.prototype,"startsWith");return e&&!e.writable}();AD({target:"String",proto:!0,forced:!GD&&!sw},{startsWith:function(r){var t=ow(FD(this));jD(r);var n=LD(HD(arguments.length>1?arguments[1]:void 0,t.length)),i=ow(r);return BD(t,n,n+i.length)===i}})});var cw=s((dY,lw)=>{"use strict";uw();var WD=ae();lw.exports=WD("String","startsWith")});var pw=s((hY,fw)=>{"use strict";var UD=B(),KD=cw(),Zs=String.prototype;fw.exports=function(e){var r=e.startsWith;return typeof e=="string"||e===Zs||UD(Zs,e)&&r===Zs.startsWith?KD:r}});var dw=s((mY,vw)=>{"use strict";var VD=pw();vw.exports=VD});var mw=s((gY,hw)=>{"use strict";var zD=dw();hw.exports=zD});var yw=s((yY,gw)=>{"use strict";var YD=mw();gw.exports=YD});var qw=s((bY,bw)=>{"use strict";bw.exports=yw()});var Sw=s((qY,xw)=>{xw.exports=qw()});var ww=s(()=>{"use strict";var QD=b(),JD=qt().filter,XD=lt(),ZD=XD("filter");QD({target:"Array",proto:!0,forced:!ZD},{filter:function(r){return JD(this,r,arguments.length>1?arguments[1]:void 0)}})});var Tw=s((wY,Ew)=>{"use strict";ww();var eB=ae();Ew.exports=eB("Array","filter")});var Iw=s((EY,Pw)=>{"use strict";var rB=B(),tB=Tw(),eu=Array.prototype;Pw.exports=function(e){var r=e.filter;return e===eu||rB(eu,e)&&r===eu.filter?tB:r}});var Cw=s((TY,Ow)=>{"use strict";var nB=Iw();Ow.exports=nB});var Rw=s((PY,kw)=>{"use strict";var iB=Cw();kw.exports=iB});var Aw=s((IY,_w)=>{"use strict";var aB=Rw();_w.exports=aB});var Mw=s((OY,Nw)=>{"use strict";Nw.exports=Aw()});var jw=s((CY,Lw)=>{Lw.exports=Mw()});var nE=s(()=>{"use strict";var uB=b(),lB=G(),ou=Er(),cB=ws(),Jw=No(),fB=Q(),Xw=j(),pB=Ke(),eE=C(),su=lB("Reflect","construct"),vB=Object.prototype,dB=[].push,rE=eE(function(){function e(){}return!(su(function(){},[],e)instanceof e)}),tE=!eE(function(){su(function(){})}),Zw=rE||tE;uB({target:"Reflect",stat:!0,forced:Zw,sham:Zw},{construct:function(r,t){Jw(r),fB(t);var n=arguments.length<3?r:Jw(arguments[2]);if(tE&&!rE)return su(r,t,n);if(r===n){switch(t.length){case 0:return new r;case 1:return new r(t[0]);case 2:return new r(t[0],t[1]);case 3:return new r(t[0],t[1],t[2]);case 4:return new r(t[0],t[1],t[2],t[3])}var i=[null];return ou(dB,i,t),new(ou(cB,r,i))}var a=n.prototype,o=pB(Xw(a)?a:vB),l=ou(r,o,t);return Xw(l)?l:o}})});var aE=s((l7,iE)=>{"use strict";nE();var hB=K();iE.exports=hB.Reflect.construct});var sE=s((c7,oE)=>{"use strict";var mB=aE();oE.exports=mB});var lE=s((f7,uE)=>{"use strict";var gB=sE();uE.exports=gB});var fE=s((p7,cE)=>{"use strict";var yB=lE();cE.exports=yB});var Oi=s((v7,pE)=>{"use strict";pE.exports=fE()});var dE=s((d7,vE)=>{vE.exports=Oi()});var wE=s((w7,SE)=>{"use strict";var bB=C();SE.exports=bB(function(){if(typeof ArrayBuffer=="function"){var e=new ArrayBuffer(8);Object.isExtensible(e)&&Object.defineProperty(e,"a",{value:8})}})});var PE=s((E7,TE)=>{"use strict";var qB=C(),xB=j(),SB=qe(),EE=wE(),Ci=Object.isExtensible,wB=qB(function(){Ci(1)});TE.exports=wB||EE?function(r){return!xB(r)||EE&&SB(r)==="ArrayBuffer"?!1:Ci?Ci(r):!0}:Ci});var OE=s((T7,IE)=>{"use strict";var EB=C();IE.exports=!EB(function(){return Object.isExtensible(Object.preventExtensions({}))})});var du=s((P7,RE)=>{"use strict";var TB=b(),PB=A(),IB=Mr(),OB=j(),fu=W(),CB=ee().f,CE=bt(),kB=Ka(),pu=PE(),RB=Or(),_B=OE(),kE=!1,Fe=RB("meta"),AB=0,vu=function(e){CB(e,Fe,{value:{objectID:"O"+AB++,weakData:{}}})},NB=function(e,r){if(!OB(e))return typeof e=="symbol"?e:(typeof e=="string"?"S":"P")+e;if(!fu(e,Fe)){if(!pu(e))return"F";if(!r)return"E";vu(e)}return e[Fe].objectID},MB=function(e,r){if(!fu(e,Fe)){if(!pu(e))return!0;if(!r)return!1;vu(e)}return e[Fe].weakData},LB=function(e){return _B&&kE&&pu(e)&&!fu(e,Fe)&&vu(e),e},jB=function(){FB.enable=function(){},kE=!0;var e=CE.f,r=PB([].splice),t={};t[Fe]=1,e(t).length&&(CE.f=function(n){for(var i=e(n),a=0,o=i.length;a<o;a++)if(i[a]===Fe){r(i,a,1);break}return i},TB({target:"Object",stat:!0,forced:!0},{getOwnPropertyNames:kB.f}))},FB=RE.exports={enable:jB,fastKey:NB,getWeakData:MB,onFreeze:LB};IB[Fe]=!0});var NE=s((I7,AE)=>{"use strict";var $B=b(),DB=R(),BB=du(),HB=C(),GB=xe(),WB=ce(),UB=Qn(),KB=N(),VB=j(),zB=tr(),YB=Oe(),QB=ee().f,JB=qt().forEach,XB=H(),_E=Ue(),ZB=_E.set,eH=_E.getterFor;AE.exports=function(e,r,t){var n=e.indexOf("Map")!==-1,i=e.indexOf("Weak")!==-1,a=n?"set":"add",o=DB[e],l=o&&o.prototype,u={},c;if(!XB||!KB(o)||!(i||l.forEach&&!HB(function(){new o().entries().next()})))c=t.getConstructor(r,e,n,a),BB.enable();else{c=r(function(p,d){ZB(UB(p,f),{type:e,collection:new o}),zB(d)||WB(d,p[a],{that:p,AS_ENTRIES:n})});var f=c.prototype,v=eH(e);JB(["add","clear","delete","forEach","get","has","set","keys","values","entries"],function(p){var d=p==="add"||p==="set";p in l&&!(i&&p==="clear")&&GB(f,p,function(h,m){var g=v(this).collection;if(!d&&i&&!VB(h))return p==="get"?void 0:!1;var q=g[p](h===0?0:h,m);return d?this:q})}),i||QB(f,"size",{configurable:!0,get:function(){return v(this).collection.size}})}return YB(c,e,!1,!0),u[e]=c,$B({global:!0,forced:!0},u),i||t.setStrong(c,e,n),c}});var LE=s((O7,ME)=>{"use strict";var rH=Pe();ME.exports=function(e,r,t){for(var n in r)t&&t.unsafe&&e[n]?e[n]=r[n]:rH(e,n,r[n],t);return e}});var GE=s((C7,HE)=>{"use strict";var jE=Ke(),tH=Cn(),FE=LE(),nH=V(),iH=Qn(),aH=tr(),oH=ce(),sH=Sn(),ki=wn(),uH=Ao(),Jt=H(),$E=du().fastKey,BE=Ue(),DE=BE.set,hu=BE.getterFor;HE.exports={getConstructor:function(e,r,t,n){var i=e(function(c,f){iH(c,a),DE(c,{type:r,index:jE(null),first:null,last:null,size:0}),Jt||(c.size=0),aH(f)||oH(f,c[n],{that:c,AS_ENTRIES:t})}),a=i.prototype,o=hu(r),l=function(c,f,v){var p=o(c),d=u(c,f),h,m;return d?d.value=v:(p.last=d={index:m=$E(f,!0),key:f,value:v,previous:h=p.last,next:null,removed:!1},p.first||(p.first=d),h&&(h.next=d),Jt?p.size++:c.size++,m!=="F"&&(p.index[m]=d)),c},u=function(c,f){var v=o(c),p=$E(f),d;if(p!=="F")return v.index[p];for(d=v.first;d;d=d.next)if(d.key===f)return d};return FE(a,{clear:function(){for(var f=this,v=o(f),p=v.first;p;)p.removed=!0,p.previous&&(p.previous=p.previous.next=null),p=p.next;v.first=v.last=null,v.index=jE(null),Jt?v.size=0:f.size=0},delete:function(c){var f=this,v=o(f),p=u(f,c);if(p){var d=p.next,h=p.previous;delete v.index[p.index],p.removed=!0,h&&(h.next=d),d&&(d.previous=h),v.first===p&&(v.first=d),v.last===p&&(v.last=h),Jt?v.size--:f.size--}return!!p},forEach:function(f){for(var v=o(this),p=nH(f,arguments.length>1?arguments[1]:void 0),d;d=d?d.next:v.first;)for(p(d.value,d.key,this);d&&d.removed;)d=d.previous},has:function(f){return!!u(this,f)}}),FE(a,t?{get:function(f){var v=u(this,f);return v&&v.value},set:function(f,v){return l(this,f===0?0:f,v)}}:{add:function(f){return l(this,f=f===0?0:f,f)}}),Jt&&tH(a,"size",{configurable:!0,get:function(){return o(this).size}}),i},setStrong:function(e,r,t){var n=r+" Iterator",i=hu(r),a=hu(n);sH(e,r,function(o,l){DE(this,{type:n,target:o,state:i(o),kind:l,last:null})},function(){for(var o=a(this),l=o.kind,u=o.last;u&&u.removed;)u=u.previous;return!o.target||!(o.last=u=u?u.next:o.state.first)?(o.target=null,ki(void 0,!0)):ki(l==="keys"?u.key:l==="values"?u.value:[u.key,u.value],!1)},t?"entries":"values",!t,!0),uH(r)}}});var WE=s(()=>{"use strict";var lH=NE(),cH=GE();lH("Map",function(e){return function(){return e(this,arguments.length?arguments[0]:void 0)}},cH)});var UE=s(()=>{"use strict";WE()});var VE=s((N7,KE)=>{"use strict";KE.exports=function(e,r){return r===1?function(t,n){return t[e](n)}:function(t,n,i){return t[e](n,i)}}});var ie=s((M7,YE)=>{"use strict";var fH=G(),Ri=VE(),zE=fH("Map");YE.exports={Map:zE,set:Ri("set",2),get:Ri("get",1),has:Ri("has",1),remove:Ri("delete",1),proto:zE.prototype}});var mu=s(()=>{"use strict";var pH=b(),vH=A(),dH=$(),hH=nr(),mH=ce(),_i=ie(),QE=J(),gH=C(),JE=_i.Map,yH=_i.has,bH=_i.get,qH=_i.set,xH=vH([].push),SH=QE||gH(function(){return JE.groupBy("ab",function(e){return e}).get("a").length!==1});pH({target:"Map",stat:!0,forced:QE||SH},{groupBy:function(r,t){hH(r),dH(t);var n=new JE,i=0;return mH(r,function(a){var o=t(a,i++);yH(n,o)?xH(bH(n,o),a):qH(n,o,[a])}),n}})});var z=s((F7,XE)=>{"use strict";var wH=Ge(),EH=TypeError;XE.exports=function(e){if(typeof e=="object"&&"size"in e&&"has"in e&&"get"in e&&"set"in e&&"delete"in e&&"entries"in e)return e;throw new EH(wH(e)+" is not a map")}});var yu=s(()=>{"use strict";var TH=b(),PH=z(),gu=ie(),IH=J(),OH=gu.get,CH=gu.has,kH=gu.set;TH({target:"Map",proto:!0,real:!0,forced:IH},{getOrInsert:function(r,t){return CH(PH(this),r)?OH(this,r):(kH(this,r,t),t)}})});var qu=s(()=>{"use strict";var RH=b(),_H=$(),AH=z(),bu=ie(),NH=J(),MH=bu.get,LH=bu.has,jH=bu.set;RH({target:"Map",proto:!0,real:!0,forced:NH},{getOrInsertComputed:function(r,t){if(AH(this),_H(t),LH(this,r))return MH(this,r);r===0&&1/r===-1/0&&(r=0);var n=t(r);return jH(this,r,n),n}})});var eT=s((G7,ZE)=>{"use strict";vr();UE();mu();yu();qu();yt();lr();var FH=K();ZE.exports=FH.Map});var tT=s((W7,rT)=>{"use strict";var $H=eT();dr();rT.exports=$H});var xu=s(()=>{"use strict";yu()});var Su=s(()=>{"use strict";qu()});var nT=s(()=>{"use strict";mu()});var aT=s((J7,iT)=>{"use strict";var DH=tT();xu();Su();nT();iT.exports=DH});var sT=s((X7,oT)=>{"use strict";var BH=V(),HH=Q(),GH=Z(),WH=ce();oT.exports=function(e,r,t){return function(i){var a=GH(i),o=arguments.length,l=o>1?arguments[1]:void 0,u=l!==void 0,c=u?BH(l,o>2?arguments[2]:void 0):void 0,f=new e,v=0;return WH(a,function(p){var d=u?c(p,v++):p;t?r(f,HH(d)[0],d[1]):r(f,d)}),f}}});var lT=s(()=>{"use strict";var UH=b(),uT=ie(),KH=sT();UH({target:"Map",stat:!0,forced:!0},{from:KH(uT.Map,uT.set,!0)})});var fT=s((rQ,cT)=>{"use strict";var VH=Q();cT.exports=function(e,r,t){return function(){for(var i=new e,a=arguments.length,o=0;o<a;o++){var l=arguments[o];t?r(i,VH(l)[0],l[1]):r(i,l)}return i}}});var vT=s(()=>{"use strict";var zH=b(),pT=ie(),YH=fT();zH({target:"Map",stat:!0,forced:!0},{of:YH(pT.Map,pT.set,!0)})});var hT=s(()=>{"use strict";var QH=b(),JH=D(),XH=ce(),ZH=N(),dT=$(),e3=ie().Map;QH({target:"Map",stat:!0,forced:!0},{keyBy:function(r,t){var n=ZH(this)?this:e3,i=new n;dT(t);var a=dT(i.set);return XH(r,function(o){JH(a,i,t(o),o)}),i}})});var mT=s(()=>{"use strict";var r3=b(),t3=z(),n3=ie().remove;r3({target:"Map",proto:!0,real:!0,forced:!0},{deleteAll:function(){for(var r=t3(this),t=!0,n,i=0,a=arguments.length;i<a;i++)n=n3(r,arguments[i]),t=t&&n;return!!t}})});var yT=s(()=>{"use strict";var i3=b(),a3=z(),wu=ie(),o3=wu.get,s3=wu.has,gT=wu.set;i3({target:"Map",proto:!0,real:!0,forced:!0},{emplace:function(r,t){var n=a3(this),i,a;return s3(n,r)?(i=o3(n,r),"update"in t&&(i=t.update(i,r,n),gT(n,r,i)),i):(a=t.insert(r,n),gT(n,r,a),a)}})});var qT=s((cQ,bT)=>{"use strict";var u3=D();bT.exports=function(e,r,t){for(var n=t?e:e.iterator,i=e.next,a,o;!(a=u3(i,n)).done;)if(o=r(a.value),o!==void 0)return o}});var ge=s((fQ,xT)=>{"use strict";var l3=qT();xT.exports=function(e,r,t){return t?l3(e.entries(),function(n){return r(n[1],n[0])},!0):e.forEach(r)}});var ST=s(()=>{"use strict";var c3=b(),f3=V(),p3=z(),v3=ge();c3({target:"Map",proto:!0,real:!0,forced:!0},{every:function(r){var t=p3(this),n=f3(r,arguments.length>1?arguments[1]:void 0);return v3(t,function(i,a){if(!n(i,a,t))return!1},!0)!==!1}})});var ET=s(()=>{"use strict";var d3=b(),h3=V(),m3=z(),wT=ie(),g3=ge(),y3=wT.Map,b3=wT.set;d3({target:"Map",proto:!0,real:!0,forced:!0},{filter:function(r){var t=m3(this),n=h3(r,arguments.length>1?arguments[1]:void 0),i=new y3;return g3(t,function(a,o){n(a,o,t)&&b3(i,o,a)}),i}})});var TT=s(()=>{"use strict";var q3=b(),x3=V(),S3=z(),w3=ge();q3({target:"Map",proto:!0,real:!0,forced:!0},{find:function(r){var t=S3(this),n=x3(r,arguments.length>1?arguments[1]:void 0),i=w3(t,function(a,o){if(n(a,o,t))return{value:a}},!0);return i&&i.value}})});var PT=s(()=>{"use strict";var E3=b(),T3=V(),P3=z(),I3=ge();E3({target:"Map",proto:!0,real:!0,forced:!0},{findKey:function(r){var t=P3(this),n=T3(r,arguments.length>1?arguments[1]:void 0),i=I3(t,function(a,o){if(n(a,o,t))return{key:o}},!0);return i&&i.key}})});var OT=s((qQ,IT)=>{"use strict";IT.exports=function(e,r){return e===r||e!==e&&r!==r}});var CT=s(()=>{"use strict";var O3=b(),C3=OT(),k3=z(),R3=ge();O3({target:"Map",proto:!0,real:!0,forced:!0},{includes:function(r){return R3(k3(this),function(t){if(C3(t,r))return!0},!0)===!0}})});var kT=s(()=>{"use strict";var _3=b(),A3=z(),N3=ge();_3({target:"Map",proto:!0,real:!0,forced:!0},{keyOf:function(r){var t=N3(A3(this),function(n,i){if(n===r)return{key:i}},!0);return t&&t.key}})});var _T=s(()=>{"use strict";var M3=b(),L3=V(),j3=z(),RT=ie(),F3=ge(),$3=RT.Map,D3=RT.set;M3({target:"Map",proto:!0,real:!0,forced:!0},{mapKeys:function(r){var t=j3(this),n=L3(r,arguments.length>1?arguments[1]:void 0),i=new $3;return F3(t,function(a,o){D3(i,n(a,o,t),a)}),i}})});var NT=s(()=>{"use strict";var B3=b(),H3=V(),G3=z(),AT=ie(),W3=ge(),U3=AT.Map,K3=AT.set;B3({target:"Map",proto:!0,real:!0,forced:!0},{mapValues:function(r){var t=G3(this),n=H3(r,arguments.length>1?arguments[1]:void 0),i=new U3;return W3(t,function(a,o){K3(i,o,n(a,o,t))}),i}})});var MT=s(()=>{"use strict";var V3=b(),z3=z(),Y3=ce(),Q3=ie().set;V3({target:"Map",proto:!0,real:!0,arity:1,forced:!0},{merge:function(r){for(var t=z3(this),n=arguments.length,i=0;i<n;)Y3(arguments[i++],function(a,o){Q3(t,a,o)},{AS_ENTRIES:!0});return t}})});var LT=s(()=>{"use strict";var J3=b(),X3=$(),Z3=z(),e4=ge(),r4=TypeError;J3({target:"Map",proto:!0,real:!0,forced:!0},{reduce:function(r){var t=Z3(this),n=arguments.length<2,i=n?void 0:arguments[1];if(X3(r),e4(t,function(a,o){n?(n=!1,i=a):i=r(i,a,o,t)}),n)throw new r4("Reduce of empty map with no initial value");return i}})});var jT=s(()=>{"use strict";var t4=b(),n4=V(),i4=z(),a4=ge();t4({target:"Map",proto:!0,real:!0,forced:!0},{some:function(r){var t=i4(this),n=n4(r,arguments.length>1?arguments[1]:void 0);return a4(t,function(i,a){if(n(i,a,t))return!0},!0)===!0}})});var $T=s(()=>{"use strict";var o4=b(),FT=$(),s4=z(),Eu=ie(),u4=TypeError,l4=Eu.get,c4=Eu.has,f4=Eu.set;o4({target:"Map",proto:!0,real:!0,forced:!0},{update:function(r,t){var n=s4(this),i=arguments.length;FT(t);var a=c4(n,r);if(!a&&i<3)throw new u4("Updating absent value");var o=a?l4(n,r):FT(i>2?arguments[2]:void 0)(r,n);return f4(n,r,t(o,r,n)),n}})});var Pu=s((jQ,DT)=>{"use strict";var Ai=D(),Tu=$(),Ni=N(),p4=Q(),v4=TypeError;DT.exports=function(r,t){var n=p4(this),i=Tu(n.get),a=Tu(n.has),o=Tu(n.set),l=arguments.length>2?arguments[2]:void 0,u;if(!Ni(t)&&!Ni(l))throw new v4("At least one callback required");return Ai(a,n,r)?(u=Ai(i,n,r),Ni(t)&&(u=t(u),Ai(o,n,r,u))):Ni(l)&&(u=l(),Ai(o,n,r,u)),u}});var BT=s(()=>{"use strict";var d4=b(),h4=Pu();d4({target:"Map",proto:!0,real:!0,forced:!0},{upsert:h4})});var HT=s(()=>{"use strict";var m4=b(),g4=Pu();m4({target:"Map",proto:!0,real:!0,name:"upsert",forced:!0},{updateOrInsert:g4})});var WT=s((HQ,GT)=>{"use strict";var y4=aT();lT();vT();hT();mT();yT();ST();ET();TT();PT();CT();xu();Su();kT();_T();NT();MT();LT();jT();$T();BT();HT();GT.exports=y4});var KT=s((GQ,UT)=>{"use strict";UT.exports=WT()});var zT=s(()=>{"use strict";var b4=b(),q4=rt(),x4=Pa().indexOf,S4=Us(),Iu=q4([].indexOf),VT=!!Iu&&1/Iu([1],1,-0)<0,w4=VT||!S4("indexOf");b4({target:"Array",proto:!0,forced:w4},{indexOf:function(r){var t=arguments.length>1?arguments[1]:void 0;return VT?Iu(this,r,t)||0:x4(this,r,t)}})});var QT=s((KQ,YT)=>{"use strict";zT();var E4=ae();YT.exports=E4("Array","indexOf")});var XT=s((VQ,JT)=>{"use strict";var T4=B(),P4=QT(),Ou=Array.prototype;JT.exports=function(e){var r=e.indexOf;return e===Ou||T4(Ou,e)&&r===Ou.indexOf?P4:r}});var e0=s((zQ,ZT)=>{"use strict";var I4=XT();ZT.exports=I4});var t0=s((YQ,r0)=>{"use strict";var O4=e0();r0.exports=O4});var i0=s((QQ,n0)=>{"use strict";var C4=t0();n0.exports=C4});var o0=s((JQ,a0)=>{"use strict";a0.exports=i0()});var E0=s(()=>{"use strict";var A4=b(),N4=Z(),w0=gn(),M4=C(),L4=M4(function(){w0(1)});A4({target:"Object",stat:!0,forced:L4},{keys:function(r){return w0(N4(r))}})});var P0=s((eX,T0)=>{"use strict";E0();var j4=K();T0.exports=j4.Object.keys});var O0=s((rX,I0)=>{"use strict";var F4=P0();I0.exports=F4});var k0=s((tX,C0)=>{"use strict";var $4=O0();C0.exports=$4});var _0=s((nX,R0)=>{"use strict";var D4=k0();R0.exports=D4});var N0=s((iX,A0)=>{"use strict";A0.exports=_0()});var L0=s((aX,M0)=>{M0.exports=N0()});var zu=`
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

  /* Search Results Dropdown */
  .search-container {
    position: relative;
    flex: 0 0 auto;
  }

  .search-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    min-width: 300px;
    max-width: 450px;
    max-height: 400px;
    margin-top: 4px;
    overflow-y: auto;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 2147483647;

    /* Light mode */
    background-color: #fff;
    border: 1px solid #ddd;
  }

  @media (prefers-color-scheme: dark) {
    .search-results {
      background-color: #2a2a2a;
      border-color: #444;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    }
  }

  .search-result-item {
    padding: 10px 12px;
    cursor: pointer;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    font-size: 13px;
    line-height: 1.5;
    transition: background-color 0.15s ease;

    /* Light mode */
    color: #333;
  }

  .search-result-item:last-child {
    border-bottom: none;
  }

  .search-result-item:hover {
    background-color: #f5f5f5;
  }

  @media (prefers-color-scheme: dark) {
    .search-result-item {
      border-bottom-color: rgba(255, 255, 255, 0.05);
      color: #e0e0e0;
    }
    .search-result-item:hover {
      background-color: #3a3a3a;
    }
  }

  .search-result-highlight {
    background-color: #fff3cd;
    color: #856404;
    padding: 1px 2px;
    border-radius: 2px;
    font-weight: 500;
  }

  @media (prefers-color-scheme: dark) {
    .search-result-highlight {
      background-color: #5a4a00;
      color: #ffd700;
    }
  }

  .search-no-result {
    padding: 16px 12px;
    text-align: center;
    font-size: 13px;
    font-style: italic;

    /* Light mode */
    color: #999;
  }

  @media (prefers-color-scheme: dark) {
    .search-no-result {
      color: #777;
    }
  }

  .search-result-count {
    padding: 8px 12px;
    font-size: 11px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);

    /* Light mode */
    color: #666;
    background-color: #f9f9f9;
  }

  @media (prefers-color-scheme: dark) {
    .search-result-count {
      color: #999;
      background-color: #252525;
      border-bottom-color: rgba(255, 255, 255, 0.1);
    }
  }

  /* Temporary search highlight on page */
  .page-pins-search-highlight {
    background-color: #ffeb3b !important;
    outline: 2px solid #ff9800 !important;
    outline-offset: 1px;
    border-radius: 2px;
    animation: search-highlight-pulse 0.3s ease-in-out;
  }

  @keyframes search-highlight-pulse {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.02);
    }
    100% {
      transform: scale(1);
    }
  }
`;function Fi(){return`pin_${Date.now()}_${Math.random().toString(36).substr(2,9)}`}function Zr(e=window.location.href){let r=new URL(e);return r.hash="",r.href}function Jr(e){let t=window.getComputedStyle(e).overflowY;return t!=="auto"&&t!=="scroll"&&t!=="overlay"?!1:e.scrollHeight>e.clientHeight+10}function Yu(e){let r=e,t=null,n=0;for(;r&&r!==document.body;){if(Jr(r)){let i=r.scrollHeight-r.clientHeight;i>n&&(n=i,t=r)}r=r.parentElement}if(document.body&&Jr(document.body)){let i=document.body.scrollHeight-document.body.clientHeight;i>n&&(n=i,t=document.body)}return t}function $i(){if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let e=["[data-scroll-container]",".scroll-container",".main-content","main",'[role="main"]',".content-wrapper"];for(let i of e){let a=document.querySelector(i);if(a&&Jr(a))return a}let r=null,t=0,n=i=>{if(Jr(i)){let a=i.scrollHeight-i.clientHeight;a>50&&a>t&&(t=a,r=i)}};if(document.body){let i=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT),a=i.currentNode;for(;a;)n(a),a=i.nextNode()}return r&&t>100?r:window}function Xr(){if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let e=Math.floor(window.innerWidth/2),r=Math.floor(window.innerHeight/2),t=document.elementFromPoint(e,r),n=t instanceof Element?t:t?.parentElement||null,i=Yu(n);return i||$i()}function Qu(e){let r=Yu(e);return r||$i()}function aP(e){let r=i=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(i):i.replace(/([ !"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g,"\\$1");if(e.id)return`#${r(e.id)}`;let t=[],n=e;for(;n&&n!==document.body&&n!==document.documentElement;){let i=n.tagName.toLowerCase();if(n.id){i=`#${n.id}`,t.unshift(i);break}else{let a=n.parentElement;if(a){let o=Array.from(a.children).filter(l=>l.tagName.toLowerCase()===n.tagName.toLowerCase());if(o.length>1){let l=o.indexOf(n)+1;i+=`:nth-of-type(${l})`}}t.unshift(i),n=n.parentElement}}return t.join(" > ")}function rr(e){if(e===window)return{scrollY:window.scrollY,scrollHeight:document.documentElement.scrollHeight,clientHeight:window.innerHeight};{let r=e;return{scrollY:r.scrollTop,scrollHeight:r.scrollHeight,clientHeight:r.clientHeight}}}function en(e,r){e===window?window.scrollTo({top:r,behavior:"smooth"}):e.scrollTo({top:r,behavior:"smooth"})}function Di(e){if(!e)return Xr();try{let r=document.querySelector(e);if(r&&Jr(r))return r}catch(r){console.warn("[Page Pins] Invalid container selector:",e,r)}return Xr()}function Bi(e){let r=e||$i(),{scrollY:t,scrollHeight:n,clientHeight:i}=rr(r),a=n-i;return a<=10?0:Math.round(t/a*100)}function Ju(){let e=Xr(),{scrollY:r}=rr(e),t=Bi(e),n=`Page ${t}%`,i=null;return e!==window&&e instanceof Element&&(i=aP(e)),{id:Fi(),label:n,defaultLabel:n,type:"page",anchor:null,scrollY:r,percent:t,createdAt:Date.now(),isInvalid:!1,containerSelector:i}}var Gi="page_pins_data";async function rn(){let r=(await chrome.storage.local.get(Gi))[Gi];return r?r.version<1?{...r,version:1}:r:{version:1,pins:{}}}async function Wi(e){await chrome.storage.local.set({[Gi]:e})}async function Xu(){let e=Zr();return(await rn()).pins[e]||[]}async function tn(e){let r=Zr(),t=await rn();t.pins[r]||(t.pins[r]=[]),t.pins[r].push(e),await Wi(t),console.log(`[Page Pins] Pin added: ${e.label} (${e.id})`)}async function Be(e,r){let t=Zr(),n=await rn(),i=n.pins[t];if(!i)return;let a=i.findIndex(o=>o.id===e);a!==-1&&(n.pins[t][a]={...i[a],...r},await Wi(n),console.log(`[Page Pins] Pin updated: ${e}`))}async function Zu(e){let r=Zr(),t=await rn(),n=t.pins[r];n&&(t.pins[r]=n.filter(i=>i.id!==e),t.pins[r].length===0&&delete t.pins[r],await Wi(t),console.log(`[Page Pins] Pin deleted: ${e}`))}var BF=y(Nr(),1),HF=y(Pn(),1),GF=y(Hn(),1),WF=y(Wn(),1),UF=y(Un(),1);var ys=y(zr(),1);function zg(e,r,t,n,i,a,o){try{var l=e[a](o),u=l.value}catch(c){return void t(c)}l.done?r(u):ys.default.resolve(u).then(n,i)}function ke(e){return function(){var r=this,t=arguments;return new ys.default(function(n,i){var a=e.apply(r,t);function o(u){zg(a,n,i,o,l,"next",u)}function l(u){zg(a,n,i,o,l,"throw",u)}o(void 0)})}}function At(e,r){this.v=e,this.k=r}function me(e){return new At(e,0)}var bs=y(zr(),1),iy=y(he(),1),ay=y(oi(),1);function fe(e){return function(){return new Nt(e.apply(this,arguments))}}function Nt(e){var r,t;function n(a,o){try{var l=e[a](o),u=l.value,c=u instanceof At;bs.default.resolve(c?u.v:u).then(function(f){if(c){var v=a==="return"?"return":"next";if(!u.k||f.done)return n(v,f);f=e[v](f).value}i(l.done?"return":"normal",f)},function(f){n("throw",f)})}catch(f){i("throw",f)}}function i(a,o){switch(a){case"return":r.resolve({value:o,done:!0});break;case"throw":r.reject(o);break;default:r.resolve({value:o,done:!1})}(r=r.next)?n(r.key,r.arg):t=null}this._invoke=function(a,o){return new bs.default(function(l,u){var c={key:a,arg:o,resolve:l,reject:u,next:null};t?t=t.next=c:(r=t=c,n(a,o))})},typeof e.return!="function"&&(this.return=void 0)}Nt.prototype[typeof iy.default=="function"&&ay.default||"@@asyncIterator"]=function(){return this},Nt.prototype.next=function(e){return this._invoke("next",e)},Nt.prototype.throw=function(e){return this._invoke("throw",e)},Nt.prototype.return=function(e){return this._invoke("return",e)};var KF=y(se(),1),VF=y(Cq(),1);function ne(e){var r,t=$F(e)?e.startContainer:e;return(r=t.ownerDocument)!==null&&r!==void 0?r:t}function $F(e){return"startContainer"in e}function Me(e){if(DF(e))return e;var r=e,t=ne(r).createRange();return t.selectNodeContents(r),t}function DF(e){return"startContainer"in e}var Dq=y(Bs(),1);function Bq(e){if((0,Dq.default)(e))return e}var ex=y(he(),1),rx=y(Gn(),1),tx=y(Gs(),1);function nx(e,r){var t=e==null?null:typeof ex.default<"u"&&(0,rx.default)(e)||e["@@iterator"];if(t!=null){var n,i,a,o,l=[],u=!0,c=!1;try{if(a=(t=t.call(e)).next,r===0){if(Object(t)!==t)return;u=!1}else for(;!(u=(n=a.call(t)).done)&&((0,tx.default)(l).call(l,n.value),l.length!==r);u=!0);}catch(f){c=!0,i=f}finally{try{if(!u&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(c)throw i}}return l}}var ix=y(ba(),1),ax=y(Tn(),1);function Kt(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=Array(r);t<r;t++)n[t]=e[t];return n}function xi(e,r){if(e){var t;if(typeof e=="string")return Kt(e,r);var n=(0,ix.default)(t={}.toString.call(e)).call(t,8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?(0,ax.default)(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Kt(e,r):void 0}}function ox(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Le(e,r){return Bq(e)||nx(e,r)||xi(e,r)||ox()}var sx=y(he(),1),ux=y(oi(),1),lx=y(Ht(),1),Vt=y(zr(),1);function br(e){var r,t,n,i=2;for(typeof sx.default<"u"&&(t=ux.default,n=lx.default);i--;){if(t&&(r=e[t])!=null)return r.call(e);if(n&&(r=e[n])!=null)return new Si(r.call(e));t="@@asyncIterator",n="@@iterator"}throw new TypeError("Object is not async iterable")}function Si(e){function r(t){if(Object(t)!==t)return Vt.default.reject(new TypeError(t+" is not an object."));var n=t.done;return Vt.default.resolve(t.value).then(function(i){return{value:i,done:n}})}return Si=function(n){this.s=n,this.n=n.next},Si.prototype={s:null,n:null,next:function(){return r(this.n.apply(this.s,arguments))},return:function(n){var i=this.s.return;return i===void 0?Vt.default.resolve({value:n,done:!0}):r(i.apply(this.s,arguments))},throw:function(n){var i=this.s.return;return i===void 0?Vt.default.reject(n):r(i.apply(this.s,arguments))}},new Si(e)}var bD=y(se(),1);var cx=y(Bs(),1);function fx(e){if((0,cx.default)(e))return Kt(e)}var px=y(he(),1),vx=y(Gn(),1),dx=y(Tn(),1);function hx(e){if(typeof px.default<"u"&&(0,vx.default)(e)!=null||e["@@iterator"]!=null)return(0,dx.default)(e)}function mx(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function zt(e){return fx(e)||hx(e)||xi(e)||mx()}var vD=y(se(),1),dD=y(Rx(),1),hD=y(Ax(),1),mD=y(rS(),1),gD=y(qS(),1),yD=y(Ys(),1);var Ru=y(se(),1);var sB=y(se(),1);var Js=y(se(),1);function Yt(e,r){return e.equals?e.equals(r):r.equals?r.equals(e):e===r}function NS(e,r){return Yt(e.startChunk,r.startChunk)&&Yt(e.endChunk,r.endChunk)&&e.startIndex===r.startIndex&&e.endIndex===r.endIndex}function Je(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}var Qs=y(jt(),1);var Qt=y(he(),1),MS=y(Ht(),1);function je(e){"@babel/helpers - typeof";return je=typeof Qt.default=="function"&&typeof MS.default=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Qt.default=="function"&&r.constructor===Qt.default&&r!==Qt.default.prototype?"symbol":typeof r},je(e)}var VS=y(KS(),1);function zS(e,r){if(je(e)!="object"||!e)return e;var t=e[VS.default];if(t!==void 0){var n=t.call(e,r||"default");if(je(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(r==="string"?String:Number)(e)}function wi(e){var r=zS(e,"string");return je(r)=="symbol"?r:r+""}function YS(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),(0,Qs.default)(e,wi(n.key),n)}}function Qr(e,r,t){return r&&YS(e.prototype,r),t&&YS(e,t),(0,Qs.default)(e,"prototype",{writable:!1}),e}var QS=y(jt(),1);function Xe(e,r,t){return(r=wi(r))in e?(0,QS.default)(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var JS=y(Nr(),1);var Ei="Iterator exhausted before seek ended.",qr=function(){function e(r){Je(this,e),this.chunker=r,Xe(this,"currentChunkPosition",0),Xe(this,"offsetInChunk",0),this.seekTo(0)}return Qr(e,[{key:"currentChunk",get:function(){return this.chunker.currentChunk}},{key:"position",get:function(){return this.currentChunkPosition+this.offsetInChunk}},{key:"read",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;return this._readOrSeekTo(!0,this.position+t,n,i)}},{key:"readTo",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;return this._readOrSeekTo(!0,t,n)}},{key:"seekBy",value:function(t){this.seekTo(this.position+t)}},{key:"seekTo",value:function(t){this._readOrSeekTo(!1,t)}},{key:"seekToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._readOrSeekToChunk(!1,t,n)}},{key:"readToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._readOrSeekToChunk(!0,t,n)}},{key:"_readOrSeekToChunk",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,a=this.position,o="";if(this.chunker.precedesCurrentChunk(n))for(;!Yt(this.currentChunk,n);){var v=this._readToPreviousChunk(),p=Le(v,2),d=p[0],h=p[1];if(t&&(o=d+o),h===null)throw new RangeError(Ei)}else for(;!Yt(this.currentChunk,n);){var l=this._readToNextChunk(),u=Le(l,2),c=u[0],f=u[1];if(t&&(o+=c),f===null)throw new RangeError(Ei)}var m=this.currentChunkPosition+i;if(!t)this.seekTo(m);else return m>=this.position?o+=this.readTo(m):m>=a?(this.seekTo(m),o=(0,JS.default)(o).call(o,0,m-a)):(this.seekTo(a),o=this.readTo(m)),o}},{key:"_readOrSeekTo",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1,o="";if(this.position<=n)for(;;){var l=this.currentChunkPosition+this.currentChunk.data.length;if(l<=n){var u=this._readToNextChunk(),c=Le(u,2),f=c[0],v=c[1];if(t&&(o+=f),v===null){if(this.position===n||a)break;throw new RangeError(Ei)}}else{var p=i?this.currentChunk.data.length:n-this.currentChunkPosition;t&&(o+=this.currentChunk.data.substring(this.offsetInChunk,p)),this.offsetInChunk=p,i&&this.seekBy(0);break}}else for(;this.position>n;)if(this.currentChunkPosition<=n){var d=i?0:n-this.currentChunkPosition;t&&(o=this.currentChunk.data.substring(d,this.offsetInChunk)+o),this.offsetInChunk=d;break}else{var h=this._readToPreviousChunk(),m=Le(h,2),g=m[0],q=m[1];if(t&&(o=g+o),q===null){if(a)break;throw new RangeError(Ei)}}if(t)return o}},{key:"_readToNextChunk",value:function(){var t=this.currentChunk.data.substring(this.offsetInChunk),n=this.currentChunk.data.length,i=this.chunker.nextChunk();return i!==null?(this.currentChunkPosition+=n,this.offsetInChunk=0):this.offsetInChunk=n,[t,i]}},{key:"_readToPreviousChunk",value:function(){var t=this.currentChunk.data.substring(0,this.offsetInChunk),n=this.chunker.previousChunk();return n!==null?(this.currentChunkPosition-=this.currentChunk.data.length,this.offsetInChunk=this.currentChunk.data.length):this.offsetInChunk=0,[t,n]}}]),e}();function ZS(e,r){return Xs.apply(this,arguments)}function Xs(){return Xs=ke(Js.default.mark(function e(r,t){var n,i,a,o,l,u,c,f,v,p,d,h,m,g,q,x,k,I,S,E,w,P,L=arguments;return Js.default.wrap(function(O){for(;;)switch(O.prev=O.next){case 0:n=L.length>2&&L[2]!==void 0?L[2]:{},i=n.minimalContext,a=i===void 0?!1:i,o=n.minimumQuoteLength,l=o===void 0?0:o,u=n.maxWordLength,c=u===void 0?50:u,f=new qr(t()),v=new qr(t()),f.seekToChunk(r.startChunk,r.startIndex),p=f.readToChunk(r.endChunk,r.endIndex),d="",h="",m=function(){return d.length+p.length+h.length},m()<l&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),g=Math.floor((l-m())/2),d=f.read(-g,!1,!0)+d,m()<l&&(f.seekToChunk(r.endChunk,r.endIndex+h.length),q=l-m(),h=h+f.read(q,!1,!0),m()<l&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),x=l-m(),d=f.read(-x,!1,!0)+d))),a||(f.seekToChunk(r.startChunk,r.startIndex-d.length),d=Ti(f,c,!0)+d,f.seekToChunk(r.endChunk,r.endIndex+h.length),h=h+Ti(f,c,!1));case 11:return k={type:"TextQuoteSelector",exact:p,prefix:d,suffix:h},I=Pi(k)(t()),O.next=16,I.next();case 16:if(S=O.sent,!(!S.done&&NS(S.value,r))){O.next=21;break}return O.next=20,I.next();case 20:S=O.sent;case 21:if(!S.done){O.next=23;break}return O.abrupt("return",k);case 23:if(E=S.value,f.seekToChunk(r.startChunk,r.startIndex-d.length),v.seekToChunk(E.startChunk,E.startIndex-d.length),w=XS(f,v,!0),w!==void 0&&!a&&(w=Ti(f,c,!0)+w),f.seekToChunk(r.endChunk,r.endIndex+h.length),v.seekToChunk(E.endChunk,E.endIndex+h.length),P=XS(f,v,!1),P!==void 0&&!a&&(P=P+Ti(f,c,!1)),!a){O.next=44;break}if(!(w!==void 0&&(P===void 0||w.length<=P.length))){O.next=37;break}d=w+d,O.next=42;break;case 37:if(P===void 0){O.next=41;break}h=h+P,O.next=42;break;case 41:throw new Error("Target cannot be disambiguated; how could that have happened\u203D");case 42:O.next=46;break;case 44:w!==void 0&&(d=w+d),P!==void 0&&(h=h+P);case 46:O.next=11;break;case 48:case"end":return O.stop()}},e)})),Xs.apply(this,arguments)}function XS(e,r,t){for(var n="";;){var i=void 0;try{i=e.read(t?-1:1)}catch{return}n=t?i+n:n+i;var a=void 0;try{a=r.read(t?-1:1)}catch(o){if(!(o instanceof RangeError))throw o}if(i!==a)return n}}function Ti(e){for(var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1/0,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,n="";n.length<r;){var i=void 0;try{i=e.read(t?-1:1)}catch(a){if(!(a instanceof RangeError))throw a;break}if(ED(i)){e.seekBy(t?1:-1);break}n=t?i+n:n+i}return n}function ED(e){return/^\s+$/.test(e)}var Dw=y(Nr(),1),Bw=y(Pn(),1),Hw=y(Hn(),1),Gw=y(Wn(),1),Ww=y(Un(),1);var ru=y(se(),1),Uw=y(Sw(),1),Kw=y(jw(),1);function Fw(e,r){var t;if(typeof Hw.default>"u"||(0,Gw.default)(e)==null){if(Array.isArray(e)||(t=oB(e))||r&&e&&typeof e.length=="number"){t&&(e=t);var n=0,i=function(){};return{s:i,n:function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}},e:function(c){throw c},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var a=!0,o=!1,l;return{s:function(){t=(0,Ww.default)(e)},n:function(){var c=t.next();return a=c.done,c},e:function(c){o=!0,l=c},f:function(){try{!a&&t.return!=null&&t.return()}finally{if(o)throw l}}}}function oB(e,r){var t;if(e){if(typeof e=="string")return $w(e,r);var n=(0,Dw.default)(t=Object.prototype.toString.call(e)).call(t,8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return(0,Bw.default)(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return $w(e,r)}}function $w(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=new Array(r);t<r;t++)n[t]=e[t];return n}function Pi(e){return function(){var r=fe(ru.default.mark(function n(i){var a,o,l,u,c,f,v,p,d,h,m,g,q,x,k,I,S,E,w,P,L,ye,O,X,be,Y,F;return ru.default.wrap(function(T){for(;;)switch(T.prev=T.next){case 0:a=e.exact,o=e.prefix||"",l=e.suffix||"",u=o+a+l,c=[],f=!0;case 6:v=i.currentChunk,p=v.data,d=[],h=Fw(c),T.prev=10,h.s();case 12:if((m=h.n()).done){T.next=27;break}if(g=m.value,q=g.charactersMatched,g.endChunk===void 0&&(x=o.length+a.length-q,x<=p.length&&(g.endChunk=v,g.endIndex=x)),g.startChunk===void 0&&(k=o.length-q,(k<p.length||g.endChunk!==void 0)&&(g.startChunk=v,g.startIndex=k)),I=u.length-q,!(I<=p.length)){T.next=24;break}if(!(0,Uw.default)(p).call(p,u.substring(q))){T.next=22;break}return T.next=22,g;case 22:T.next=25;break;case 24:p===u.substring(q,q+p.length)&&(g.charactersMatched+=p.length,d.push(g));case 25:T.next=12;break;case 27:T.next=32;break;case 29:T.prev=29,T.t0=T.catch(10),h.e(T.t0);case 32:return T.prev=32,h.f(),T.finish(32);case 35:if(c=d,!(u.length<=p.length)){T.next=49;break}S=0;case 38:if(!(S<=p.length)){T.next=49;break}if(E=p.indexOf(u,S),E!==-1){T.next=42;break}return T.abrupt("break",49);case 42:if(S=E+1,!(E===0&&u.length===0&&!f)){T.next=45;break}return T.abrupt("continue",38);case 45:return T.next=47,{startChunk:v,startIndex:E+o.length,endChunk:v,endIndex:E+o.length+a.length};case 47:T.next=38;break;case 49:for(w=[],P=Math.max(p.length-u.length+1,0),L=function(De){var Ku=p[De];w=(0,Kw.default)(w).call(w,function(X0){return Ku===u[De-X0]}),Ku===u[0]&&w.push(De)},ye=P;ye<p.length;ye++)L(ye);O=Fw(w);try{for(O.s();!(X=O.n()).done;)be=X.value,Y=p.length-be,F={charactersMatched:Y},Y>=o.length+a.length&&(F.endChunk=v,F.endIndex=be+o.length+a.length),(Y>o.length||F.endChunk!==void 0)&&(F.startChunk=v,F.startIndex=be+o.length),c.push(F)}catch(Sr){O.e(Sr)}finally{O.f()}f=!1;case 56:if(i.nextChunk()!==null){T.next=6;break}case 57:case"end":return T.stop()}},n,null,[[10,29,32,35]])}));function t(n){return r.apply(this,arguments)}return t}()}var nu=y(se(),1);var Ze=y(Nr(),1),tu=y(Ys(),1);var Ii=function(){function e(r){Je(this,e),this.raw=r,Xe(this,"position",0)}return Qr(e,[{key:"seekBy",value:function(t){this.seekTo(this.position+t)}},{key:"seekTo",value:function(t){this._readOrSeekTo(!1,t)}},{key:"read",value:function(t,n){return this.readTo(this.position+t,n)}},{key:"readTo",value:function(t,n){return this._readOrSeekTo(!0,t,n)}},{key:"currentChunk",get:function(){return this.raw.currentChunk}},{key:"offsetInChunk",get:function(){return this.raw.offsetInChunk}},{key:"seekToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._readOrSeekToChunk(!1,t,n)}},{key:"readToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._readOrSeekToChunk(!0,t,n)}},{key:"_readOrSeekToChunk",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,a=this.raw.position,o=this.raw.readToChunk(n,i),l=this.raw.position>=a;l&&Vw(o)?(this.raw.seekBy(-1),o=(0,Ze.default)(o).call(o,0,-1)):!l&&zw(o)&&(this.raw.seekBy(1),o=(0,Ze.default)(o).call(o,1));var u=zt(o);if(this.position=l?this.position+u.length:this.position-u.length,t)return u}},{key:"_readOrSeekTo",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,a=[];if(this.position<n){for(var o="",l=[];this.position<n;){var u=o+this.raw.read(1,!0);Vw(u)?(o=(0,Ze.default)(u).call(u,-1),u=(0,Ze.default)(u).call(u,0,-1)):o="",l=zt(u),this.position+=l.length,t&&(a=(0,tu.default)(a).call(a,l))}if(o&&this.raw.seekBy(-1),!i&&this.position>n){var c=this.position-n,f=(0,Ze.default)(l).call(l,-c).join("").length;this.position-=c,this.raw.seekBy(-f)}}else{for(var v="",p=[];this.position>n;){var d=this.raw.read(-1,!0)+v;zw(d)?(v=d[0],d=(0,Ze.default)(d).call(d,1)):v="",p=zt(d),this.position-=p.length,t&&(a=(0,tu.default)(p).call(p,a))}if(v&&this.raw.seekBy(1),!i&&this.position<n){var h=n-this.position,m=(0,Ze.default)(p).call(p,0,h).join("").length;this.position+=h,this.raw.seekBy(m)}}if(t)return a}}]),e}();function Vw(e){var r=e.charCodeAt(e.length-1);return 55296<=r&&r<=56319}function zw(e){var r=e.charCodeAt(0);return 56320<=r&&r<=57343}function Yw(e,r){return iu.apply(this,arguments)}function iu(){return iu=ke(nu.default.mark(function e(r,t){var n,i,a,o;return nu.default.wrap(function(u){for(;;)switch(u.prev=u.next){case 0:return n=new qr(t),i=new Ii(n),i.seekToChunk(r.startChunk,r.startIndex),a=i.position,i.seekToChunk(r.endChunk,r.endIndex),o=i.position,u.abrupt("return",{type:"TextPositionSelector",start:a,end:o});case 7:case"end":return u.stop()}},e)})),iu.apply(this,arguments)}var au=y(se(),1);function Qw(e){var r=e.start,t=e.end;return function(){var n=fe(au.default.mark(function a(o){var l,u,c,f,v,p;return au.default.wrap(function(h){for(;;)switch(h.prev=h.next){case 0:return l=new qr(o),u=new Ii(l),u.seekTo(r),c=l.currentChunk,f=l.offsetInChunk,u.seekTo(t),v=l.currentChunk,p=l.offsetInChunk,h.next=10,{startChunk:c,startIndex:f,endChunk:v,endIndex:p};case 10:case"end":return h.stop()}},a)}));function i(a){return n.apply(this,arguments)}return i}()}var Zt=y(dE(),1);var mE=y(ui(),1),gE=y(jt(),1);var uu=y(li(),1),hE=y(Lt(),1);function er(e,r){var t;return er=uu.default?(0,hE.default)(t=uu.default).call(t):function(n,i){return n.__proto__=i,n},er(e,r)}function lu(e,r){if(typeof r!="function"&&r!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=(0,mE.default)(r&&r.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),(0,gE.default)(e,"prototype",{writable:!1}),r&&er(e,r)}function yE(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function bE(e,r){if(r&&(je(r)=="object"||typeof r=="function"))return r;if(r!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return yE(e)}var qE=y(li(),1),xE=y(Lt(),1),cu=y(si(),1);function xr(e){var r;return xr=qE.default?(0,xE.default)(r=cu.default).call(r):function(t){return t.__proto__||(0,cu.default)(t)},xr(e)}var ku=y(KT(),1),d0=y(ui(),1);var s0=y(o0(),1);function u0(e){try{var r;return(0,s0.default)(r=Function.toString.call(e)).call(r,"[native code]")!==-1}catch{return typeof e=="function"}}var c0=y(Oi(),1),f0=y(Gs(),1),p0=y(Lt(),1);var l0=y(Oi(),1);function Cu(){try{var e=!Boolean.prototype.valueOf.call((0,l0.default)(Boolean,[],function(){}))}catch{}return(Cu=function(){return!!e})()}function v0(e,r,t){if(Cu())return c0.default.apply(null,arguments);var n=[null];(0,f0.default)(n).apply(n,r);var i=new((0,p0.default)(e).apply(e,n));return t&&er(i,t.prototype),i}function Xt(e){var r=typeof ku.default=="function"?new ku.default:void 0;return Xt=function(n){if(n===null||!u0(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(r!==void 0){if(r.has(n))return r.get(n);r.set(n,i)}function i(){return v0(n,arguments,xr(this).constructor)}return i.prototype=(0,d0.default)(n.prototype,{constructor:{value:i,enumerable:!1,writable:!0,configurable:!0}}),er(i,n)},Xt(e)}function g0(e,r){var t=ne(e),n=t.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode:function(d){return!r||r.intersectsNode(d)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),i=h0(e.startContainer,e.startOffset),a=Le(i,2),o=a[0],l=a[1];for(n.currentNode=o;l===o.length&&n.nextNode();)o=n.currentNode,l=0;e.setStart(o,l);var u=h0(e.endContainer,e.endOffset),c=Le(u,2),f=c[0],v=c[1];for(n.currentNode=f;v===0&&n.previousNode();)f=n.currentNode,v=f.length;return e.setEnd(f,v),e}function h0(e,r){var t;if(m0(e))return[e,r];var n;if(k4(e))n=e;else if(r<e.childNodes.length)n=e.childNodes[r];else{for(n=e;n.nextSibling===null;){if(n.parentNode===null)throw new Error("not implemented");n=n.parentNode}n=n.nextSibling}if(m0(n))return[n,0];var i=(t=e.ownerDocument)!==null&&t!==void 0?t:e,a=i.createTreeWalker(i,NodeFilter.SHOW_TEXT);if(a.currentNode=n,a.nextNode()!==null)return[a.currentNode,0];if(a.previousNode()!==null)return[a.currentNode,a.currentNode.length];throw new Error("Document contains no text nodes.")}function m0(e){return e.nodeType===Node.TEXT_NODE}function k4(e){return e.nodeType===Node.PROCESSING_INSTRUCTION_NODE||e.nodeType===Node.COMMENT_NODE||e.nodeType===Node.TEXT_NODE}function b0(e){var r=R4();return function(){var n=xr(e),i;if(r){var a=xr(this).constructor;i=(0,Zt.default)(n,arguments,a)}else i=n.apply(this,arguments);return bE(this,i)}}function R4(){if(typeof Reflect>"u"||!Zt.default||Zt.default.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call((0,Zt.default)(Boolean,[],function(){})),!0}catch{return!1}}var Mi=function(e){lu(t,e);var r=b0(t);function t(n){return Je(this,t),r.call(this,n||"Scope contains no text nodes.")}return t}(Xt(TypeError)),_4=function(e){lu(t,e);var r=b0(t);function t(n){return Je(this,t),r.call(this,n||"Cannot convert node to chunk, as it falls outside of chunker\u2019s scope.")}return t}(Xt(TypeError)),$e=function(){function e(r){var t=this;if(Je(this,e),Xe(this,"scope",void 0),Xe(this,"iter",void 0),this.scope=Me(r),this.iter=ne(r).createNodeIterator(this.scope.commonAncestorContainer,NodeFilter.SHOW_TEXT,{acceptNode:function(a){return t.scope.intersectsNode(a)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),this.iter.nextNode(),!y0(this.iter.referenceNode)){var n=this.iter.nextNode();if(n===null)throw new Mi}}return Qr(e,[{key:"currentChunk",get:function(){var t=this.iter.referenceNode;if(!y0(t))throw new Mi;return this.nodeToChunk(t)}},{key:"nodeToChunk",value:function(t){if(!this.scope.intersectsNode(t))throw new _4;var n=t===this.scope.startContainer?this.scope.startOffset:0,i=t===this.scope.endContainer?this.scope.endOffset:t.length;return{node:t,startOffset:n,endOffset:i,data:t.data.substring(n,i),equals:function(o){return o.node===this.node&&o.startOffset===this.startOffset&&o.endOffset===this.endOffset}}}},{key:"rangeToChunkRange",value:function(t){t=t.cloneRange(),t.compareBoundaryPoints(Range.START_TO_START,this.scope)===-1&&t.setStart(this.scope.startContainer,this.scope.startOffset),t.compareBoundaryPoints(Range.END_TO_END,this.scope)===1&&t.setEnd(this.scope.endContainer,this.scope.endOffset);var n=g0(t,this.scope),i=this.nodeToChunk(n.startContainer),a=n.startOffset-i.startOffset,o=this.nodeToChunk(n.endContainer),l=n.endOffset-o.startOffset;return{startChunk:i,startIndex:a,endChunk:o,endIndex:l}}},{key:"chunkRangeToRange",value:function(t){var n=ne(this.scope).createRange();return n.setStart(t.startChunk.node,t.startIndex+t.startChunk.startOffset),n.setEnd(t.endChunk.node,t.endIndex+t.endChunk.startOffset),n}},{key:"nextChunk",value:function(){return this.iter.pointerBeforeReferenceNode&&this.iter.nextNode(),this.iter.nextNode()?this.currentChunk:null}},{key:"previousChunk",value:function(){return this.iter.pointerBeforeReferenceNode||this.iter.previousNode(),this.iter.previousNode()?this.currentChunk:null}},{key:"precedesCurrentChunk",value:function(t){return this.currentChunk===null?!1:!!(this.currentChunk.node.compareDocumentPosition(t.node)&Node.DOCUMENT_POSITION_PRECEDING)}}]),e}();function y0(e){return e.nodeType===Node.TEXT_NODE}function q0(e,r){return _u.apply(this,arguments)}function _u(){return _u=ke(Ru.default.mark(function e(r,t){var n,i,a,o=arguments;return Ru.default.wrap(function(u){for(;;)switch(u.prev=u.next){case 0:return n=o.length>2&&o[2]!==void 0?o[2]:{},i=Me(t??ne(r)),a=new $e(i),u.next=5,ZS(a.rangeToChunkRange(r),function(){return new $e(i)},n);case 5:return u.abrupt("return",u.sent);case 6:case"end":return u.stop()}},e)})),_u.apply(this,arguments)}var Au=y(se(),1);function Nu(e){var r=Pi(e);return function(){var t=fe(Au.default.mark(function i(a){var o,l,u,c,f,v,p,d;return Au.default.wrap(function(m){for(;;)switch(m.prev=m.next){case 0:m.prev=0,o=new $e(a),m.next=11;break;case 4:if(m.prev=4,m.t0=m.catch(0),!(m.t0 instanceof Mi)){m.next=10;break}return m.abrupt("return");case 10:throw m.t0;case 11:l=!0,u=!1,m.prev=13,f=br(r(o));case 15:return m.next=17,me(f.next());case 17:return v=m.sent,l=v.done,m.next=21,me(v.value);case 21:if(p=m.sent,l){m.next=29;break}return d=p,m.next=26,o.chunkRangeToRange(d);case 26:l=!0,m.next=15;break;case 29:m.next=35;break;case 31:m.prev=31,m.t1=m.catch(13),u=!0,c=m.t1;case 35:if(m.prev=35,m.prev=36,!(!l&&f.return!=null)){m.next=40;break}return m.next=40,me(f.return());case 40:if(m.prev=40,!u){m.next=43;break}throw c;case 43:return m.finish(40);case 44:return m.finish(35);case 45:case"end":return m.stop()}},i,null,[[0,4],[13,31,35,45],[36,,40,44]])}));function n(i){return t.apply(this,arguments)}return n}()}var Mu=y(se(),1);function x0(e,r){return Lu.apply(this,arguments)}function Lu(){return Lu=ke(Mu.default.mark(function e(r,t){var n,i;return Mu.default.wrap(function(o){for(;;)switch(o.prev=o.next){case 0:if(t=Me((n=t)!==null&&n!==void 0?n:ne(r)),i=new $e(t),i.currentChunk!==null){o.next=4;break}throw new RangeError("Scope does not contain any Text nodes.");case 4:return o.next=6,Yw(i.rangeToChunkRange(r),i);case 6:return o.abrupt("return",o.sent);case 7:case"end":return o.stop()}},e)})),Lu.apply(this,arguments)}var ju=y(se(),1);function S0(e){var r=Qw(e);return function(){var t=fe(ju.default.mark(function i(a){var o,l,u,c,f,v,p,d,h;return ju.default.wrap(function(g){for(;;)switch(g.prev=g.next){case 0:o=new $e(a),l=r(o),u=!0,c=!1,g.prev=4,v=br(l);case 6:return g.next=8,me(v.next());case 8:return p=g.sent,u=p.done,g.next=12,me(p.value);case 12:if(d=g.sent,u){g.next=20;break}return h=d,g.next=17,o.chunkRangeToRange(h);case 17:u=!0,g.next=6;break;case 20:g.next=26;break;case 22:g.prev=22,g.t0=g.catch(4),c=!0,f=g.t0;case 26:if(g.prev=26,g.prev=27,!(!u&&v.return!=null)){g.next=31;break}return g.next=31,me(v.return());case 31:if(g.prev=31,!c){g.next=34;break}throw f;case 34:return g.finish(31);case 35:return g.finish(26);case 36:case"end":return g.stop()}},i,null,[[4,22,26,36],[27,,31,35]])}));function n(i){return t.apply(this,arguments)}return n}()}var B4=y(L0(),1),H4=y(Nr(),1),G4=y(Pn(),1),W4=y(Hn(),1),U4=y(Wn(),1),K4=y(Un(),1);var Fu=15,Du=32,j0=200;function H0(e){return e.tagName==="IMG"}function V4(e){return H0(e)?"":(e.textContent||"").replace(/\s+/g," ").trim()}function F0(e){return e.replace(/\s+/g," ").trim()}function z4(e,r){let t=F0(r.exact||"");if(!t)return!1;let n=e.toString(),i=F0(n);if(!i)return!1;let a=i.length>j0?i.slice(0,j0):i;return!!(a===t||a.includes(t)||t.includes(a))}function Y4(e){let r=e.alt||"",t=e.src||"";return{exact:`[IMG:${r||t.split("/").pop()?.split("?")[0]||"image"}]`,prefix:"",suffix:""}}function G0(e){let r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null),t=r.nextNode();for(;t;){if((t.textContent||"").trim().length>0)return t;t=r.nextNode()}return null}function Q4(e,r=Du){let t=e.textContent||"";if(!t)return null;let n=document.createRange(),i=Math.min(t.length,r);return n.setStart(e,0),n.setEnd(e,i),n}function W0(e,r=Du){if(!e.collapsed)return e;let t=e.startContainer,n=e.startOffset;if(t.nodeType!==Node.TEXT_NODE)if(t instanceof Element){let f=G0(t);if(!f)return null;t=f,n=0}else return null;let i=t,a=i.textContent||"";if(!a)return null;let o=Math.floor(r/2),l=Math.max(0,Math.min(n,a.length)-o),u=Math.min(a.length,l+r),c=document.createRange();return c.setStart(i,l),c.setEnd(i,u),c}async function J4(e){if(!e)return null;let r=W0(e);if(!r||r.toString().trim()==="")return null;try{let t=await q0(r);return{exact:t.exact,prefix:t.prefix,suffix:t.suffix}}catch(t){return console.warn("[Page Pins] Failed to describe text quote:",t),null}}async function X4(e,r){if(!e)return null;try{let t=await x0(e,r);return{type:t.type,start:t.start,end:t.end}}catch(t){return console.warn("[Page Pins] Failed to describe text position:",t),null}}function Z4(e){let r=G0(e);return r?Q4(r,Du):null}async function eG(e,r){if(!e||!e.exact||e.exact.startsWith("[IMG:"))return null;if(e.position){let l=await $u(e.position,r||document.body,e);if(l)return l}let t={type:"TextQuoteSelector",exact:e.exact,prefix:e.prefix,suffix:e.suffix},n={type:"TextQuoteSelector",exact:e.exact},i=async(l,u)=>{try{let f=await Nu(l)(u).next();return f.done?null:f.value}catch(c){return console.warn("[Page Pins] Failed to match text quote:",c),null}},a=r||document.body,o=await i(t,a);return o||(o=await i(n,a),o)?o:null}function rG(e,r){let t=e.getBoundingClientRect();if(!r||r===window)return window.scrollY+t.top;let n=r,i=n.getBoundingClientRect();return n.scrollTop+t.top-i.top}async function $0(e,r,t=50){try{let n=Nu(e)(r),i=[];for(let a=0;a<t;a+=1){let o=await n.next();if(o.done)break;i.push(o.value)}return i}catch(n){return console.warn("[Page Pins] Failed to match text quote:",n),[]}}async function $u(e,r,t){try{let i=await S0(e)(r).next();if(i.done)return null;let a=i.value;return z4(a,t)?a:null}catch(n){return console.warn("[Page Pins] Failed to match text position:",n),null}}function tG(e,r){let t=e.getBoundingClientRect();if(!r||r===window)return window.scrollX+t.left;let n=r,i=n.getBoundingClientRect();return n.scrollLeft+t.left-i.left}function D0(e,r,t,n){if(e.length===0)return null;if(r===null&&!n)return e[0];let i=e[0],a=Number.POSITIVE_INFINITY;for(let o of e){let l=rG(o,t),u=tG(o,t),c=0;l!==null&&r!==null&&(c+=Math.abs(l-r)),u!==null&&n!==null&&n!==void 0&&(c+=Math.abs(u-n)*2),c<a&&(a=c,i=o)}return i}async function U0(e,r,t,n=null,i,a,o){if(!e||!e.exact||e.exact.startsWith("[IMG:"))return null;let l={type:"TextQuoteSelector",exact:e.exact,prefix:e.prefix,suffix:e.suffix},u={type:"TextQuoteSelector",exact:e.exact},c=[];if(r&&c.push(r),t&&t!==r&&c.push(t),c.length===0&&c.push(document.body),e.position&&a){let f=await $u(e.position,a,e);if(f)return f}for(let f of c){if(e.position){let m=await $u(e.position,f,e);if(m)return m}let v=await $0(l,f),p=D0(v,n,i,o);if(p)return p;let d=await $0(u,f),h=D0(d,n,i,o);if(h)return h}return null}async function Bu(e,r){if(!e||!e.exact)return null;if(e.exact.startsWith("[IMG:")){let i=e.exact.slice(5,-1),a=[r||document];for(let o of a){let l=o.querySelectorAll("img");for(let u of l)if(u.alt===i||u.src.includes(i))return u}return null}let t=await eG(e,r);if(!t)return null;let n=t.commonAncestorContainer;return n instanceof Element?n:n.parentElement}function nG(e,r,t){if(t&&t.exact&&!t.exact.startsWith("[IMG:")){let n=t.exact.replace(/\s+/g," ").trim();if(n)return n.length<=Fu?n:n.slice(0,Fu)+"\u2026"}if(e){let n=V4(e);if(n){let i=n.slice(0,Fu);return i.length<n.length?i+"\u2026":i}if(e.tagName==="IMG"){let i=e;if(i.alt){let a=i.alt.slice(0,10);return"\u56FE\u7247\uFF1A"+(a.length<i.alt.length?a+"\u2026":a)}return"\u56FE\u7247"}}return`Page ${r}%`}function B0(e){if(e.id)return`#${e.id}`;let r=[],t=e;for(;t&&t!==document.body;){let n=t.tagName.toLowerCase();if(t.id){n=`#${t.id}`,r.unshift(n);break}let i=t.parentElement;if(i){let a=Array.from(i.children).filter(o=>o.tagName===t.tagName);if(a.length>1){let o=a.indexOf(t)+1;n+=`:nth-of-type(${o})`}}r.unshift(n),t=i}return r.length>0?r.join(" > "):null}async function Li(e,r){let t=window.getSelection(),n=t&&!t.isCollapsed?t.getRangeAt(0).cloneRange():null,i=n?.commonAncestorContainer,o=(i?i instanceof Element?e.contains(i):i.parentElement?e.contains(i.parentElement):!1:!1)?n:null;o&&t.removeAllRanges();let l=o?o.commonAncestorContainer instanceof Element?o.commonAncestorContainer:o.commonAncestorContainer.parentElement:e,u=Qu(l||e),{scrollY:c}=rr(u),f=Bi(u),v=null,p=o||r||null;if(p&&p.collapsed&&(p=W0(p)),(!p||p.toString().trim()==="")&&(p=Z4(e)),H0(e)?v=Y4(e):v=await J4(p),!v)throw new Error("No text anchor available for this element");let d=o||p,h=d?d.commonAncestorContainer instanceof Element?d.commonAncestorContainer:d.commonAncestorContainer.parentElement:e,m=h||e||document.body,g=await X4(d,m);g&&(v.position=g);let q=nG(e,f,v||void 0),x=null;u!==window&&u instanceof Element&&(x=B0(u));let k=h?B0(h):null,I=null;return p?I=p.getBoundingClientRect().left+window.scrollX:e&&(I=e.getBoundingClientRect().left+window.scrollX),{id:Fi(),label:q,defaultLabel:q,type:"element",anchor:v,scrollY:c,percent:f,createdAt:Date.now(),isInvalid:!1,containerSelector:x,textElementSelector:k,anchorX:I}}function Hu(e,r=2e3){let t=e.getClientRects();if(t.length===0)return;let n=[];for(let i=0;i<t.length;i++){let a=t[i];if(a.width===0||a.height===0)continue;let o=document.createElement("div");o.style.position="fixed",o.style.left=`${a.left}px`,o.style.top=`${a.top}px`,o.style.width=`${a.width}px`,o.style.height=`${a.height}px`,o.style.backgroundColor="rgba(255, 235, 59, 0.4)",o.style.pointerEvents="none",o.style.zIndex="2147483647",o.style.transition="opacity 0.3s ease",document.body.appendChild(o),n.push(o)}n.length!==0&&setTimeout(()=>{n.forEach(i=>i.style.opacity="0"),setTimeout(()=>{n.forEach(i=>i.remove())},300)},r)}function Gu(e,r=2e3){let t=e.style.outline,n=e.style.backgroundColor,i=e.style.transition;e.style.transition="background-color 0.3s ease, outline 0.3s ease",e.style.outline="2px solid #007bff",e.style.backgroundColor="rgba(0, 123, 255, 0.1)",setTimeout(()=>{e.style.backgroundColor="rgba(0, 123, 255, 0)",e.style.outline="transparent",setTimeout(()=>{e.style.outline=t,e.style.backgroundColor=n,e.style.transition=i},300)},r)}function Wu(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),a=n.scrollTop+t.top-i.top-100;n.scrollTo({top:a,behavior:"smooth"})}return iG(e)}function iG(e){return new Promise(r=>{let t=-99999,n=0,i=()=>{let o=e.getBoundingClientRect().top;Math.abs(o-t)<1?n++:n=0,t=o,n>=3?requestAnimationFrame(()=>r()):requestAnimationFrame(i)};setTimeout(i,50)})}function K0(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),a=n.scrollTop+t.top-i.top-100;n.scrollTo({top:a,behavior:"smooth"})}return aG(e)}function aG(e){return new Promise(r=>{let t=-99999,n=0,i=()=>{let o=e.getBoundingClientRect().top;Math.abs(o-t)<1?n++:n=0,t=o,n>=3?requestAnimationFrame(()=>r()):requestAnimationFrame(i)};setTimeout(i,50)})}var oG=new Set(["SCRIPT","STYLE","NOSCRIPT","TEMPLATE","IFRAME","SVG","CANVAS","VIDEO","AUDIO","OBJECT","EMBED"]);function sG(e){let r=window.getComputedStyle(e);if(r.display==="none"||r.visibility==="hidden")return!1;let t=e.getBoundingClientRect();return t.width>0&&t.height>0}function uG(e){let r=e.getBoundingClientRect();return window.scrollY+r.top}function V0(){let e=[],r=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{let i=n.parentElement;if(!i||oG.has(i.tagName))return NodeFilter.FILTER_REJECT;let a=n.textContent?.trim();return!a||a.length===0||!sG(i)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),t;for(;t=r.nextNode();){let n=t.textContent?.trim();if(!n)continue;let i=t.parentElement;if(!i)continue;let a=document.createRange();a.selectNodeContents(t),e.push({text:n,range:a,element:i,posHint:uG(i)})}return e}var z0=25;function lG(e,r,t){let n=t-r,i=Math.max(0,r-z0),a=Math.min(e.length,t+z0);if(i>0){let f=Math.max(0,i-10),p=e.substring(f,i).lastIndexOf(" ");p!==-1&&(i=f+p+1)}if(a<e.length){let v=e.substring(a,Math.min(e.length,a+10)).indexOf(" ");v!==-1&&(a=a+v)}let o=e.substring(i,a),l=i>0?"...":"",u=a<e.length?"...":"",c=l.length+(r-i);return{snippet:l+o+u,matchRanges:[{start:c,end:c+n}]}}function Y0(e,r){if(!e||e.trim().length===0)return[];let t=e.toLowerCase().trim(),n=[];for(let i of r){let a=i.text,o=a.toLowerCase(),l=0,u;for(;(u=o.indexOf(t,l))!==-1;){let c=u+t.length,{snippet:f,matchRanges:v}=lG(a,u,c);n.push({chunk:i,snippet:f,matchRanges:v,matchIndex:u}),l=u+1}}return n.sort((i,a)=>i.chunk.posHint-a.chunk.posHint),n}function Q0(e,r,t){try{let i=e.range.startContainer;if(i.nodeType!==Node.TEXT_NODE)return null;let a=i.textContent||"",o=a.indexOf(e.text);if(o===-1){let f=e.text.trim(),v=a.indexOf(f);if(v===-1)return null;let p=v+r,d=p+t;if(d>a.length||p<0)return null;let h=document.createRange();return h.setStart(i,p),h.setEnd(i,d),h}let l=o+r,u=l+t;if(u>a.length||l<0)return null;let c=document.createRange();return c.setStart(i,l),c.setEnd(i,u),c}catch(n){return console.warn("[Page Pins] Failed to create match range:",n),null}}function Uu(e,r){let t=r.toLowerCase(),n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null),i;for(;i=n.nextNode();){let l=(i.textContent||"").toLowerCase().indexOf(t);if(l!==-1)try{let u=document.createRange();return u.setStart(i,l),u.setEnd(i,l+r.length),u}catch{continue}}return null}function cG(){return`
    <style>${zu}</style>
    
    <div class="topbar" id="topbar">
      <div class="topbar-left">
        <div class="pin-list" id="pin-list">
          <span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>
        </div>
      </div>

      <div class="topbar-right">
        <div class="search-container" id="search-container">
          <input 
            type="text" 
            class="search-input" 
            id="search-input" 
            placeholder="\u67E5\u627E\u5B9A\u4F4D..."
          />
          <div class="search-results" id="search-results" style="display: none;"></div>
        </div>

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
  `}var ji=class{constructor(){this.isCollapsed=!1;this.pins=[];this.isSelecting=!1;this.rebindPinId=null;this.editingPinId=null;this.lastHighlightedElement=null;this.toastTimeout=null;this.previousCursor=null;this.pendingSelectionRange=null;this.pendingSelectionElement=null;this.pendingSelectionAt=0;this.pendingSelectionGraceMs=1e3;this.lastAddPinAt=0;this.searchResults=[];this.searchDebounceTimer=null;this.pageChunks=[];this.chunksInitialized=!1;this.currentSearchHighlight=null;this.hostElement=document.createElement("div"),this.hostElement.id="page-pins-root",this.shadowRoot=this.hostElement.attachShadow({mode:"closed"}),this.shadowRoot.innerHTML=cG(),this.setupEventListeners(),this.setupGlobalListeners()}setupGlobalListeners(){document.addEventListener("click",r=>this.handleGlobalClick(r),!0),document.addEventListener("mouseover",r=>{this.isSelecting&&!this.hostElement.contains(r.target)&&this.handleSelectionHover(r.target)},!0),document.addEventListener("mousedown",r=>{(this.isSelecting||r.altKey)&&this.hostElement.contains(r.target)},!0),document.addEventListener("keydown",r=>{r.key==="Escape"&&this.isSelecting&&(this.setSelectionMode(!1),this.showToast("\u5DF2\u53D6\u6D88\u91CD\u65B0\u7ED1\u5B9A"))})}handleSelectionHover(r){this.lastHighlightedElement&&this.lastHighlightedElement!==r&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null),r instanceof HTMLElement&&(r.style.outline="2px dashed #007bff",this.lastHighlightedElement=r)}clearHoverHighlight(){this.lastHighlightedElement&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null)}setSelectionMode(r){this.isSelecting=r,r?(this.previousCursor===null&&(this.previousCursor=document.body.style.cursor||""),document.body.style.cursor="crosshair"):this.previousCursor!==null&&(document.body.style.cursor=this.previousCursor,this.previousCursor=null),r||(this.clearHoverHighlight(),this.rebindPinId=null)}handleGlobalClick(r){if(this.hostElement.contains(r.target))return;let t=this.getEventTargetElement(r);if(t){if(r.altKey&&!this.isSelecting){r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,null);return}this.isSelecting&&(r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,this.rebindPinId),this.setSelectionMode(!1))}}getEventTargetElement(r){let t=r.target;return t?t instanceof Element?t:t.parentElement:null}getRangeFromPoint(r){let t=document;if(t.caretRangeFromPoint)return t.caretRangeFromPoint(r.clientX,r.clientY);let n=t.caretPositionFromPoint?.(r.clientX,r.clientY);if(n&&n.offsetNode){let i=document.createRange();return i.setStart(n.offsetNode,n.offset),i.collapse(!0),i}return null}isRangeWithinElement(r,t){let n=r.commonAncestorContainer;return n instanceof Element?t.contains(n):n.parentElement?t.contains(n.parentElement):!1}getRangeContainerElement(r){let t=r.commonAncestorContainer;return t instanceof Element?t:t.parentElement}isElementInTopBar(r){return this.hostElement.contains(r)?!0:this.shadowRoot.contains(r)}captureSelectionForPin(){let r=window.getSelection();if(!r||r.rangeCount===0||r.isCollapsed){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}if(!r.toString().trim()){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}let n=r.getRangeAt(0),i=this.getRangeContainerElement(n);if(!i||this.isElementInTopBar(i)){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}this.pendingSelectionRange=n.cloneRange(),this.pendingSelectionElement=i,this.pendingSelectionAt=Date.now()}triggerAddPinFromButton(){let r=Date.now();r-this.lastAddPinAt<400||(this.lastAddPinAt=r,this.handleAddPin(!0))}getSelectionContext(){return!this.pendingSelectionRange||!this.pendingSelectionElement?null:Date.now()-this.pendingSelectionAt>this.pendingSelectionGraceMs?(this.pendingSelectionRange=null,this.pendingSelectionElement=null,null):document.contains(this.pendingSelectionElement)?{element:this.pendingSelectionElement,range:this.pendingSelectionRange.cloneRange()}:(this.pendingSelectionRange=null,this.pendingSelectionElement=null,null)}showToast(r,t="info"){let n=this.shadowRoot.getElementById("toast");if(n){if(!r){this.hideToast();return}n.textContent=r,n.classList.remove("info","error"),n.classList.add("show"),t==="error"&&n.classList.add("error"),this.toastTimeout&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.hideToast()},2e3)}}hideToast(){let r=this.shadowRoot.getElementById("toast");r&&(r.classList.remove("show","info","error"),r.textContent="")}async handleElementSelection(r,t,n){try{let i=t?this.getRangeFromPoint(t):null,a=i&&this.isRangeWithinElement(i,r)?i:null;if(Gu(r),n){let o=this.pins.find(l=>l.id===n);if(o){let l=await Li(r,a);o.anchor=l.anchor,o.scrollY=l.scrollY,o.percent=l.percent,o.containerSelector=l.containerSelector,o.textElementSelector=l.textElementSelector,o.isInvalid=!1,await Be(o.id,{anchor:o.anchor,scrollY:o.scrollY,percent:o.percent,containerSelector:o.containerSelector,textElementSelector:o.textElementSelector,isInvalid:!1}),this.renderPinList(),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\u6210\u529F"),console.log(`[Page Pins] Pin rebound: ${o.label}`)}}else{let o=await Li(r,a);await tn(o),this.pins.push(o),this.renderPinList(o.id),console.log(`[Page Pins] Element Pin created: ${o.label}`)}}catch(i){console.error("[Page Pins] Failed to process element selection:",i),this.showToast("\u65E0\u6CD5\u521B\u5EFA\u8BE5\u4F4D\u7F6E\u7684 Pin","error")}}startRebind(r){this.rebindPinId=r,this.setSelectionMode(!0),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\uFF1A\u8BF7\u70B9\u51FB\u9875\u9762\u5143\u7D20"),console.log(`[Page Pins] Started rebinding for pin: ${r}. Please click on an element.`)}mount(){let r=async()=>{document.body?(document.body.prepend(this.hostElement),console.log("[Page Pins] Top bar mounted successfully"),this.injectSearchHighlightStyle(),await this.loadPins()):console.error("[Page Pins] document.body not available")};document.readyState==="loading"?(document.addEventListener("DOMContentLoaded",r),console.log("[Page Pins] Waiting for DOMContentLoaded...")):r()}injectSearchHighlightStyle(){if(document.getElementById("page-pins-search-style"))return;let r=document.createElement("style");r.id="page-pins-search-style",r.textContent=`
            .page-pins-search-highlight {
                background-color: #ffeb3b !important;
                outline: 2px solid #ff9800 !important;
                outline-offset: 1px;
                border-radius: 2px;
                animation: page-pins-search-pulse 0.3s ease-in-out;
            }
            
            @keyframes page-pins-search-pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.01); }
                100% { transform: scale(1); }
            }
        `,document.head.appendChild(r)}unmount(){this.hostElement.remove(),console.log("[Page Pins] Top bar unmounted")}getAnchorScope(r,t){if(r.textElementSelector)try{let n=document.querySelector(r.textElementSelector);if(n)return n}catch(n){console.warn("[Page Pins] Invalid text element selector:",r.textElementSelector,n)}if(t instanceof Element&&t!==document.body)return t}async isElementPinValid(r){if(!r.anchor)return!1;let t=Di(r.containerSelector),n=await this.resolveAnchorRange(r,t);if(r.anchor.exact.startsWith("[IMG:")){let i=this.getAnchorScope(r,t);return!!await Bu(r.anchor,i)}return!!n}async resolveAnchorRange(r,t){if(!r.anchor||r.anchor.exact.startsWith("[IMG:"))return null;let n=this.getAnchorScope(r,t),i=t instanceof Element?t:document.body,a=i!==n?i:void 0,o=n||i;return await U0(r.anchor,n,a,r.scrollY,t,o,r.anchorX)}async loadPins(){try{this.pins=await Xu();for(let r of this.pins)r.type==="element"&&r.anchor&&await this.isElementPinValid(r)&&r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}));this.renderPinList(),console.log(`[Page Pins] Loaded ${this.pins.length} pins for current URL`)}catch(r){console.error("[Page Pins] Failed to load pins:",r)}}renderPinList(r){let t=this.shadowRoot.getElementById("pin-list");if(t){if(this.pins.length===0){t.innerHTML='<span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>';return}t.innerHTML=this.pins.map(n=>{if(this.editingPinId===n.id)return`
                    <div class="pin-item editing" data-pin-id="${n.id}">
                        <input type="text" class="pin-input" value="${this.escapeHtml(n.label)}" data-pin-id="${n.id}" />
                    </div>
                `;let a=n.isInvalid?"invalid":"",o=n.isInvalid?`<button class="pin-rebind" data-pin-id="${n.id}" title="\u91CD\u65B0\u7ED1\u5B9A">\u21BB</button>`:"";return`
                <div class="pin-item ${a}" data-pin-id="${n.id}">
                    <span class="pin-label">${this.escapeHtml(n.label)}</span>
                    ${o}
                    <button class="pin-delete" data-pin-id="${n.id}" title="\u5220\u9664">\xD7</button>
                </div>
            `}).join(""),this.pins.forEach(n=>{let i=t.querySelector(`[data-pin-id="${n.id}"]`);if(!i)return;if(this.editingPinId===n.id){let o=i.querySelector(".pin-input");o&&(o.focus(),o.select(),o.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),this.saveRename(n.id,o.value)):l.key==="Escape"&&(l.preventDefault(),this.cancelRename(n))}),o.addEventListener("blur",()=>{setTimeout(()=>{this.editingPinId===n.id&&this.saveRename(n.id,o.value)},100)}),o.addEventListener("click",l=>l.stopPropagation()))}else{i.addEventListener("click",u=>{let c=u.target;if(c.classList.contains("pin-rebind")){u.stopPropagation(),this.startRebind(n.id);return}!c.classList.contains("pin-delete")&&!c.classList.contains("pin-rebind")&&!this.editingPinId&&this.navigateToPin(n)});let o=i.querySelector(".pin-label");o&&o.addEventListener("dblclick",u=>{u.stopPropagation(),this.startRename(n.id)});let l=i.querySelector(".pin-delete");l&&l.addEventListener("click",u=>{u.stopPropagation(),this.handleDeletePin(n.id)})}}),r&&this.startRename(r)}}startRename(r){this.editingPinId=r,this.renderPinList()}async saveRename(r,t){let n=this.pins.find(l=>l.id===r);if(!n)return;let a=t.trim()||n.defaultLabel,o=a.length>15?a.slice(0,15)+"\u2026":a;n.label=o,this.editingPinId=null;try{await Be(r,{label:o}),console.log(`[Page Pins] Pin renamed to: ${o}`)}catch(l){console.error("[Page Pins] Failed to save rename:",l)}this.renderPinList()}cancelRename(r){this.editingPinId=null,this.renderPinList()}escapeHtml(r){let t=document.createElement("div");return t.textContent=r,t.innerHTML}async navigateToPin(r){console.log(`[Page Pins] Navigating to pin: ${r.label}`);let t=Di(r.containerSelector);if(r.type==="element"&&r.anchor){let f=this.getAnchorScope(r,t);if(r.anchor.exact.startsWith("[IMG:")){let p=await Bu(r.anchor,f);if(p){await K0(p,t),Gu(p),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}let v=await this.resolveAnchorRange(r,t);if(v){await Wu(v,t),Hu(v),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}if(typeof r.scrollY=="number"&&(en(t,r.scrollY),await new Promise(p=>setTimeout(p,400)),v=await this.resolveAnchorRange(r,t),v)){await Wu(v,t),Hu(v),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}let n=t,{scrollHeight:i,clientHeight:a}=rr(n);if(i-a<=10){let f=Xr();f!==n&&(n=f)}let{scrollHeight:o,clientHeight:l}=rr(n),u=o-l,c=r.scrollY;if(u>10){let f=Math.round(r.percent/100*u);(c>u+10||c<0)&&(c=f)}en(n,c),n!==t&&t!==window&&en(t,c),this.showScrollMarker(c,n)}async markPinInvalid(r){r.isInvalid||(r.isInvalid=!0,await Be(r.id,{isInvalid:!0}),this.renderPinList()),this.showToast("\u5B9A\u4F4D\u5931\u8D25\uFF1A\u8BE5 Pin \u7684\u951A\u70B9\u5DF2\u5931\u6548\uFF08\u9875\u9762\u5185\u5BB9\u53EF\u80FD\u5DF2\u66F4\u65B0\uFF09","error")}showScrollMarker(r,t){let n=document.createElement("div");if(n.style.cssText=`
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
      `,document.head.appendChild(i)}document.body.appendChild(n),setTimeout(()=>n.remove(),2e3)}async handleDeletePin(r){try{await Zu(r),this.pins=this.pins.filter(t=>t.id!==r),this.renderPinList(),console.log(`[Page Pins] Pin deleted: ${r}`)}catch(t){console.error("[Page Pins] Failed to delete pin:",t)}}setupEventListeners(){let r=this.shadowRoot.getElementById("toggle-btn"),t=this.shadowRoot.getElementById("topbar");r&&t&&r.addEventListener("click",()=>{this.isCollapsed=!this.isCollapsed,t.classList.toggle("collapsed",this.isCollapsed),console.log(`[Page Pins] Top bar ${this.isCollapsed?"collapsed":"expanded"}`)});let n=this.shadowRoot.getElementById("add-pin-btn");n&&(n.addEventListener("mousedown",()=>{this.captureSelectionForPin(),this.triggerAddPinFromButton()}),n.addEventListener("click",()=>{this.triggerAddPinFromButton()}));let i=this.shadowRoot.getElementById("search-input");i&&(i.addEventListener("keydown",a=>{a.key==="Enter"?(a.preventDefault(),this.performSearch(i.value)):a.key==="Escape"&&(this.hideSearchResults(),i.blur())}),i.addEventListener("input",()=>{this.handleSearchInput(i.value)}),i.addEventListener("blur",()=>{setTimeout(()=>{this.hideSearchResults()},200)}),i.addEventListener("focus",()=>{i.value.trim()&&this.searchResults.length>0&&this.showSearchResults()}))}async handleAddPin(r){try{let t=r?this.getSelectionContext():null;if(this.pendingSelectionRange=null,this.pendingSelectionElement=null,t)try{let i=await Li(t.element,t.range);await tn(i),this.pins.push(i),this.renderPinList(i.id),console.log(`[Page Pins] Element Pin created from selection: ${i.label}`);return}catch(i){console.error("[Page Pins] Failed to create element pin from selection:",i)}let n=Ju();await tn(n),this.pins.push(n),this.renderPinList(n.id),console.log(`[Page Pins] Pin created: ${n.label} at scrollY=${n.scrollY}`)}catch(t){console.error("[Page Pins] Failed to create pin:",t)}}createPagePin(){this.handleAddPin(!1)}initializeChunks(){if(!this.chunksInitialized)try{this.pageChunks=V0(),this.chunksInitialized=!0,console.log(`[Page Pins] Initialized ${this.pageChunks.length} text chunks for search`)}catch(r){console.error("[Page Pins] Failed to initialize chunks:",r),this.pageChunks=[]}}handleSearchInput(r){if(this.searchDebounceTimer!==null&&window.clearTimeout(this.searchDebounceTimer),!r.trim()){this.hideSearchResults();return}this.searchDebounceTimer=window.setTimeout(()=>{this.performSearch(r)},300)}performSearch(r){let t=r.trim();if(!t){this.hideSearchResults();return}this.initializeChunks(),this.searchResults=Y0(t,this.pageChunks),console.log(`[Page Pins] Search "${t}": found ${this.searchResults.length} results`),this.renderSearchResults(t)}renderSearchResults(r){let t=this.shadowRoot.getElementById("search-results");if(t){if(this.searchResults.length===0)t.innerHTML=`
                <div class="search-no-result">\u65E0\u5339\u914D\u7ED3\u679C</div>
            `;else{let n=`<div class="search-result-count">\u627E\u5230 ${this.searchResults.length} \u4E2A\u7ED3\u679C</div>`,i=this.searchResults.slice(0,50).map((o,l)=>{let u=this.highlightMatches(o.snippet,o.matchRanges);return`
                    <div class="search-result-item" data-result-index="${l}">
                        ${u}
                    </div>
                `}).join("");t.innerHTML=n+i,t.querySelectorAll(".search-result-item").forEach((o,l)=>{o.addEventListener("mousedown",u=>{u.preventDefault(),u.stopPropagation();let c=this.searchResults[l];c&&this.navigateToSearchResult(c)})})}this.showSearchResults()}}highlightMatches(r,t){if(t.length===0)return this.escapeHtml(r);let n=[...t].sort((a,o)=>o.start-a.start),i=r;for(let a of n){let o=i.substring(0,a.start),l=i.substring(a.start,a.end),u=i.substring(a.end);i=o+`\0HIGHLIGHT_START\0${l}\0HIGHLIGHT_END\0`+u}return i=this.escapeHtml(i),i=i.replace(/\u0000HIGHLIGHT_START\u0000/g,'<span class="search-result-highlight">'),i=i.replace(/\u0000HIGHLIGHT_END\u0000/g,"</span>"),i}showSearchResults(){let r=this.shadowRoot.getElementById("search-results");r&&(r.style.display="block")}hideSearchResults(){let r=this.shadowRoot.getElementById("search-results");r&&(r.style.display="none"),this.clearSearchHighlight()}navigateToSearchResult(r){console.log("[Page Pins] Navigating to search result");try{let t=r.chunk.range;if(!t.commonAncestorContainer||!document.contains(t.commonAncestorContainer)){this.showToast("\u8BE5\u4F4D\u7F6E\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u641C\u7D22","error");return}let n=r.chunk.element;if(!document.contains(n)){this.showToast("\u8BE5\u4F4D\u7F6E\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u641C\u7D22","error");return}let a=this.shadowRoot.getElementById("search-input")?.value?.trim()||"";n.scrollIntoView({behavior:"smooth",block:"center",inline:"nearest"});let o=-99999,l=0,u=()=>{let f=n.getBoundingClientRect().top;Math.abs(f-o)<1?l++:l=0,o=f,l>=2?requestAnimationFrame(()=>{let v=Uu(n,a);if(v){let p=v.getBoundingClientRect();this.showSearchFlashAtRect(p)}else this.showSearchFlash(n)}):requestAnimationFrame(u)};setTimeout(u,100),setTimeout(()=>{this.hideSearchResults()},50)}catch(t){console.error("[Page Pins] Failed to navigate to search result:",t),this.showToast("\u8DF3\u8F6C\u5931\u8D25","error")}}showSearchFlashAtRect(r){let t=document.createElement("div");t.style.cssText=`
            position: fixed;
            left: 0;
            right: 0;
            top: ${r.top-2}px;
            height: ${Math.max(r.height+4,8)}px;
            background: linear-gradient(90deg, transparent, rgba(0, 123, 255, 0.5), rgba(0, 123, 255, 0.7), rgba(0, 123, 255, 0.5), transparent);
            z-index: 2147483646;
            pointer-events: none;
            animation: page-pins-search-flash 1.5s ease-out forwards;
        `,this.ensureFlashStyle(),document.body.appendChild(t),setTimeout(()=>t.remove(),1600)}ensureFlashStyle(){if(!document.getElementById("page-pins-search-flash-style")){let r=document.createElement("style");r.id="page-pins-search-flash-style",r.textContent=`
                @keyframes page-pins-search-flash {
                    0% { 
                        opacity: 1;
                        transform: scaleY(1.5);
                    }
                    30% {
                        opacity: 1;
                        transform: scaleY(1);
                    }
                    100% { 
                        opacity: 0;
                        transform: scaleY(0.5);
                    }
                }
            `,document.head.appendChild(r)}}showSearchFlash(r){let t=r.getBoundingClientRect();this.showSearchFlashAtRect(t)}highlightSearchTarget(r){this.clearSearchHighlight(),r instanceof HTMLElement&&(r.classList.add("page-pins-search-highlight"),this.currentSearchHighlight=r,setTimeout(()=>{this.clearSearchHighlight()},2e3))}highlightSearchKeyword(r){this.clearSearchHighlight();try{let n=this.shadowRoot.getElementById("search-input")?.value?.trim();if(!n){console.log("[Page Pins] No query, using element highlight"),this.highlightSearchTarget(r.chunk.element);return}console.log("[Page Pins] Trying to highlight keyword:",n);let i=Q0(r.chunk,r.matchIndex,n.length);if(i||(console.log("[Page Pins] createMatchRange failed, trying findQueryInElement"),i=Uu(r.chunk.element,n)),i){console.log("[Page Pins] Found match range, wrapping with mark");let a=document.createElement("mark");a.className="page-pins-search-highlight",a.style.cssText="background-color: #ffeb3b !important; outline: 2px solid #ff9800 !important; outline-offset: 1px; border-radius: 2px; padding: 0 2px;";try{i.surroundContents(a),this.currentSearchHighlight=a,console.log("[Page Pins] Successfully highlighted keyword"),setTimeout(()=>{this.clearSearchHighlight()},2e3);return}catch(o){console.warn("[Page Pins] Could not wrap text with mark:",o)}}console.log("[Page Pins] Falling back to element highlight"),this.highlightSearchTarget(r.chunk.element)}catch(t){console.error("[Page Pins] Failed to highlight keyword:",t),this.highlightSearchTarget(r.chunk.element)}}clearSearchHighlight(){if(this.currentSearchHighlight&&this.currentSearchHighlight.tagName==="MARK"){let r=this.currentSearchHighlight,t=r.parentNode;if(t){for(;r.firstChild;)t.insertBefore(r.firstChild,r);t.removeChild(r)}this.currentSearchHighlight=null}else this.currentSearchHighlight&&(this.currentSearchHighlight.classList.remove("page-pins-search-highlight"),this.currentSearchHighlight=null);document.querySelectorAll(".page-pins-search-highlight").forEach(r=>{r.classList.remove("page-pins-search-highlight")}),document.querySelectorAll("mark.page-pins-search-highlight").forEach(r=>{let t=r.parentNode;if(t){for(;r.firstChild;)t.insertBefore(r.firstChild,r);t.removeChild(r)}})}};var J0=new ji;J0.mount();chrome.runtime.onMessage.addListener((e,r,t)=>{e.type==="CREATE_PAGE_PIN"&&(console.log("[Page Pins] Received CREATE_PAGE_PIN command from keyboard shortcut"),J0.createPagePin())});console.log("[Page Pins] Content script loaded");})();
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
