"use strict";(()=>{var XP=Object.create;var Ku=Object.defineProperty;var ZP=Object.getOwnPropertyDescriptor;var e0=Object.getOwnPropertyNames;var r0=Object.getPrototypeOf,t0=Object.prototype.hasOwnProperty;var s=(e,r)=>()=>(r||e((r={exports:{}}).exports,r),r.exports);var n0=(e,r,t,n)=>{if(r&&typeof r=="object"||typeof r=="function")for(let i of e0(r))!t0.call(e,i)&&i!==t&&Ku(e,i,{get:()=>r[i],enumerable:!(n=ZP(r,i))||n.enumerable});return e};var y=(e,r,t)=>(t=e!=null?XP(r0(e)):{},n0(r||!e||!e.__esModule?Ku(t,"default",{value:e,enumerable:!0}):t,e));var C=s((dG,Zu)=>{"use strict";Zu.exports=function(e){try{return!!e()}catch{return!0}}});var wr=s((hG,el)=>{"use strict";var a0=C();el.exports=!a0(function(){var e=function(){}.bind();return typeof e!="function"||e.hasOwnProperty("prototype")})});var A=s((mG,nl)=>{"use strict";var rl=wr(),tl=Function.prototype,Ui=tl.call,o0=rl&&tl.bind.bind(Ui,Ui);nl.exports=rl?o0:function(e){return function(){return Ui.apply(e,arguments)}}});var B=s((gG,il)=>{"use strict";var s0=A();il.exports=s0({}.isPrototypeOf)});var R=s((Ki,al)=>{"use strict";var et=function(e){return e&&e.Math===Math&&e};al.exports=et(typeof globalThis=="object"&&globalThis)||et(typeof window=="object"&&window)||et(typeof self=="object"&&self)||et(typeof global=="object"&&global)||et(typeof Ki=="object"&&Ki)||function(){return this}()||Function("return this")()});var Er=s((yG,ll)=>{"use strict";var u0=wr(),ul=Function.prototype,ol=ul.apply,sl=ul.call;ll.exports=typeof Reflect=="object"&&Reflect.apply||(u0?sl.bind(ol):function(){return sl.apply(ol,arguments)})});var qe=s((bG,fl)=>{"use strict";var cl=A(),l0=cl({}.toString),c0=cl("".slice);fl.exports=function(e){return c0(l0(e),8,-1)}});var rt=s((qG,pl)=>{"use strict";var f0=qe(),p0=A();pl.exports=function(e){if(f0(e)==="Function")return p0(e)}});var N=s((xG,vl)=>{"use strict";var Vi=typeof document=="object"&&document.all;vl.exports=typeof Vi>"u"&&Vi!==void 0?function(e){return typeof e=="function"||e===Vi}:function(e){return typeof e=="function"}});var H=s((SG,dl)=>{"use strict";var v0=C();dl.exports=!v0(function(){return Object.defineProperty({},1,{get:function(){return 7}})[1]!==7})});var D=s((wG,hl)=>{"use strict";var d0=wr(),nn=Function.prototype.call;hl.exports=d0?nn.bind(nn):function(){return nn.apply(nn,arguments)}});var zi=s(yl=>{"use strict";var ml={}.propertyIsEnumerable,gl=Object.getOwnPropertyDescriptor,h0=gl&&!ml.call({1:2},1);yl.f=h0?function(r){var t=gl(this,r);return!!t&&t.enumerable}:ml});var He=s((TG,bl)=>{"use strict";bl.exports=function(e,r){return{enumerable:!(e&1),configurable:!(e&2),writable:!(e&4),value:r}}});var an=s((PG,ql)=>{"use strict";var m0=A(),g0=C(),y0=qe(),Yi=Object,b0=m0("".split);ql.exports=g0(function(){return!Yi("z").propertyIsEnumerable(0)})?function(e){return y0(e)==="String"?b0(e,""):Yi(e)}:Yi});var tr=s((OG,xl)=>{"use strict";xl.exports=function(e){return e==null}});var nr=s((IG,Sl)=>{"use strict";var q0=tr(),x0=TypeError;Sl.exports=function(e){if(q0(e))throw new x0("Can't call method on "+e);return e}});var Ee=s((CG,wl)=>{"use strict";var S0=an(),w0=nr();wl.exports=function(e){return S0(w0(e))}});var L=s((kG,El)=>{"use strict";var E0=N();El.exports=function(e){return typeof e=="object"?e!==null:E0(e)}});var K=s((RG,Tl)=>{"use strict";Tl.exports={}});var G=s((_G,Ol)=>{"use strict";var Qi=K(),Ji=R(),T0=N(),Pl=function(e){return T0(e)?e:void 0};Ol.exports=function(e,r){return arguments.length<2?Pl(Qi[e])||Pl(Ji[e]):Qi[e]&&Qi[e][r]||Ji[e]&&Ji[e][r]}});var Tr=s((AG,kl)=>{"use strict";var P0=R(),Il=P0.navigator,Cl=Il&&Il.userAgent;kl.exports=Cl?String(Cl):""});var Pr=s((NG,jl)=>{"use strict";var Ml=R(),Xi=Tr(),Rl=Ml.process,_l=Ml.Deno,Al=Rl&&Rl.versions||_l&&_l.version,Nl=Al&&Al.v8,ve,on;Nl&&(ve=Nl.split("."),on=ve[0]>0&&ve[0]<4?1:+(ve[0]+ve[1]));!on&&Xi&&(ve=Xi.match(/Edge\/(\d+)/),(!ve||ve[1]>=74)&&(ve=Xi.match(/Chrome\/(\d+)/),ve&&(on=+ve[1])));jl.exports=on});var ir=s((MG,$l)=>{"use strict";var Ll=Pr(),O0=C(),I0=R(),C0=I0.String;$l.exports=!!Object.getOwnPropertySymbols&&!O0(function(){var e=Symbol("symbol detection");return!C0(e)||!(Object(e)instanceof Symbol)||!Symbol.sham&&Ll&&Ll<41})});var Zi=s((jG,Fl)=>{"use strict";var k0=ir();Fl.exports=k0&&!Symbol.sham&&typeof Symbol.iterator=="symbol"});var Or=s((LG,Dl)=>{"use strict";var R0=G(),_0=N(),A0=B(),N0=Zi(),M0=Object;Dl.exports=N0?function(e){return typeof e=="symbol"}:function(e){var r=R0("Symbol");return _0(r)&&A0(r.prototype,M0(e))}});var Ge=s(($G,Bl)=>{"use strict";var j0=String;Bl.exports=function(e){try{return j0(e)}catch{return"Object"}}});var F=s((FG,Hl)=>{"use strict";var L0=N(),$0=Ge(),F0=TypeError;Hl.exports=function(e){if(L0(e))return e;throw new F0($0(e)+" is not a function")}});var sn=s((DG,Gl)=>{"use strict";var D0=F(),B0=tr();Gl.exports=function(e,r){var t=e[r];return B0(t)?void 0:D0(t)}});var Ul=s((BG,Wl)=>{"use strict";var ea=D(),ra=N(),ta=L(),H0=TypeError;Wl.exports=function(e,r){var t,n;if(r==="string"&&ra(t=e.toString)&&!ta(n=ea(t,e))||ra(t=e.valueOf)&&!ta(n=ea(t,e))||r!=="string"&&ra(t=e.toString)&&!ta(n=ea(t,e)))return n;throw new H0("Can't convert object to primitive value")}});var J=s((HG,Kl)=>{"use strict";Kl.exports=!0});var Yl=s((GG,zl)=>{"use strict";var Vl=R(),G0=Object.defineProperty;zl.exports=function(e,r){try{G0(Vl,e,{value:r,configurable:!0,writable:!0})}catch{Vl[e]=r}return r}});var tt=s((WG,Xl)=>{"use strict";var W0=J(),U0=R(),K0=Yl(),Ql="__core-js_shared__",Jl=Xl.exports=U0[Ql]||K0(Ql,{});(Jl.versions||(Jl.versions=[])).push({version:"3.48.0",mode:W0?"pure":"global",copyright:"\xA9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.",license:"https://github.com/zloirock/core-js/blob/v3.48.0/LICENSE",source:"https://github.com/zloirock/core-js"})});var ar=s((UG,ec)=>{"use strict";var Zl=tt();ec.exports=function(e,r){return Zl[e]||(Zl[e]=r||{})}});var Z=s((KG,rc)=>{"use strict";var V0=nr(),z0=Object;rc.exports=function(e){return z0(V0(e))}});var W=s((VG,tc)=>{"use strict";var Y0=A(),Q0=Z(),J0=Y0({}.hasOwnProperty);tc.exports=Object.hasOwn||function(r,t){return J0(Q0(r),t)}});var Ir=s((zG,nc)=>{"use strict";var X0=A(),Z0=0,eO=Math.random(),rO=X0(1.1.toString);nc.exports=function(e){return"Symbol("+(e===void 0?"":e)+")_"+rO(++Z0+eO,36)}});var _=s((YG,ac)=>{"use strict";var tO=R(),nO=ar(),ic=W(),iO=Ir(),aO=ir(),oO=Zi(),Cr=tO.Symbol,na=nO("wks"),sO=oO?Cr.for||Cr:Cr&&Cr.withoutSetter||iO;ac.exports=function(e){return ic(na,e)||(na[e]=aO&&ic(Cr,e)?Cr[e]:sO("Symbol."+e)),na[e]}});var lc=s((QG,uc)=>{"use strict";var uO=D(),oc=L(),sc=Or(),lO=sn(),cO=Ul(),fO=_(),pO=TypeError,vO=fO("toPrimitive");uc.exports=function(e,r){if(!oc(e)||sc(e))return e;var t=lO(e,vO),n;if(t){if(r===void 0&&(r="default"),n=uO(t,e,r),!oc(n)||sc(n))return n;throw new pO("Can't convert object to primitive value")}return r===void 0&&(r="number"),cO(e,r)}});var un=s((JG,cc)=>{"use strict";var dO=lc(),hO=Or();cc.exports=function(e){var r=dO(e,"string");return hO(r)?r:r+""}});var ln=s((XG,pc)=>{"use strict";var mO=R(),fc=L(),ia=mO.document,gO=fc(ia)&&fc(ia.createElement);pc.exports=function(e){return gO?ia.createElement(e):{}}});var aa=s((ZG,vc)=>{"use strict";var yO=H(),bO=C(),qO=ln();vc.exports=!yO&&!bO(function(){return Object.defineProperty(qO("div"),"a",{get:function(){return 7}}).a!==7})});var nt=s(hc=>{"use strict";var xO=H(),SO=D(),wO=zi(),EO=He(),TO=Ee(),PO=un(),OO=W(),IO=aa(),dc=Object.getOwnPropertyDescriptor;hc.f=xO?dc:function(r,t){if(r=TO(r),t=PO(t),IO)try{return dc(r,t)}catch{}if(OO(r,t))return EO(!SO(wO.f,r,t),r[t])}});var oa=s((r5,mc)=>{"use strict";var CO=C(),kO=N(),RO=/#|\.prototype\./,it=function(e,r){var t=AO[_O(e)];return t===MO?!0:t===NO?!1:kO(r)?CO(r):!!r},_O=it.normalize=function(e){return String(e).replace(RO,".").toLowerCase()},AO=it.data={},NO=it.NATIVE="N",MO=it.POLYFILL="P";mc.exports=it});var V=s((t5,yc)=>{"use strict";var gc=rt(),jO=F(),LO=wr(),$O=gc(gc.bind);yc.exports=function(e,r){return jO(e),r===void 0?e:LO?$O(e,r):function(){return e.apply(r,arguments)}}});var sa=s((n5,bc)=>{"use strict";var FO=H(),DO=C();bc.exports=FO&&DO(function(){return Object.defineProperty(function(){},"prototype",{value:42,writable:!1}).prototype!==42})});var Q=s((i5,qc)=>{"use strict";var BO=L(),HO=String,GO=TypeError;qc.exports=function(e){if(BO(e))return e;throw new GO(HO(e)+" is not an object")}});var ee=s(Sc=>{"use strict";var WO=H(),UO=aa(),KO=sa(),cn=Q(),xc=un(),VO=TypeError,ua=Object.defineProperty,zO=Object.getOwnPropertyDescriptor,la="enumerable",ca="configurable",fa="writable";Sc.f=WO?KO?function(r,t,n){if(cn(r),t=xc(t),cn(n),typeof r=="function"&&t==="prototype"&&"value"in n&&fa in n&&!n[fa]){var i=zO(r,t);i&&i[fa]&&(r[t]=n.value,n={configurable:ca in n?n[ca]:i[ca],enumerable:la in n?n[la]:i[la],writable:!1})}return ua(r,t,n)}:ua:function(r,t,n){if(cn(r),t=xc(t),cn(n),UO)try{return ua(r,t,n)}catch{}if("get"in n||"set"in n)throw new VO("Accessors not supported");return"value"in n&&(r[t]=n.value),r}});var xe=s((o5,wc)=>{"use strict";var YO=H(),QO=ee(),JO=He();wc.exports=YO?function(e,r,t){return QO.f(e,r,JO(1,t))}:function(e,r,t){return e[r]=t,e}});var b=s((s5,Tc)=>{"use strict";var at=R(),XO=Er(),ZO=rt(),eI=N(),rI=nt().f,tI=oa(),kr=K(),nI=V(),Rr=xe(),Ec=W();tt();var iI=function(e){var r=function(t,n,i){if(this instanceof r){switch(arguments.length){case 0:return new e;case 1:return new e(t);case 2:return new e(t,n)}return new e(t,n,i)}return XO(e,this,arguments)};return r.prototype=e.prototype,r};Tc.exports=function(e,r){var t=e.target,n=e.global,i=e.stat,a=e.proto,o=n?at:i?at[t]:at[t]&&at[t].prototype,l=n?kr:kr[t]||Rr(kr,t,{})[t],u=l.prototype,c,f,p,v,d,h,m,g,q;for(v in r)c=tI(n?v:t+(i?".":"#")+v,e.forced),f=!c&&o&&Ec(o,v),h=l[v],f&&(e.dontCallGetSet?(q=rI(o,v),m=q&&q.value):m=o[v]),d=f&&m?m:r[v],!(!c&&!a&&typeof h==typeof d)&&(e.bind&&f?g=nI(d,at):e.wrap&&f?g=iI(d):a&&eI(d)?g=ZO(d):g=d,(e.sham||d&&d.sham||h&&h.sham)&&Rr(g,"sham",!0),Rr(l,v,g),a&&(p=t+"Prototype",Ec(kr,p)||Rr(kr,p,{}),Rr(kr[p],v,d),e.real&&u&&(c||!u[v])&&Rr(u,v,d)))}});var Te=s((u5,Pc)=>{"use strict";var aI=qe();Pc.exports=Array.isArray||function(r){return aI(r)==="Array"}});var fn=s((l5,Ic)=>{"use strict";var oI=_(),sI=oI("toStringTag"),Oc={};Oc[sI]="z";Ic.exports=String(Oc)==="[object z]"});var ot=s((c5,Cc)=>{"use strict";var uI=fn(),lI=N(),pn=qe(),cI=_(),fI=cI("toStringTag"),pI=Object,vI=pn(function(){return arguments}())==="Arguments",dI=function(e,r){try{return e[r]}catch{}};Cc.exports=uI?pn:function(e){var r,t,n;return e===void 0?"Undefined":e===null?"Null":typeof(t=dI(r=pI(e),fI))=="string"?t:vI?pn(r):(n=pn(r))==="Object"&&lI(r.callee)?"Arguments":n}});var va=s((f5,kc)=>{"use strict";var hI=A(),mI=N(),pa=tt(),gI=hI(Function.toString);mI(pa.inspectSource)||(pa.inspectSource=function(e){return gI(e)});kc.exports=pa.inspectSource});var ut=s((p5,Mc)=>{"use strict";var yI=A(),bI=C(),Rc=N(),qI=ot(),xI=G(),SI=va(),_c=function(){},Ac=xI("Reflect","construct"),da=/^\s*(?:class|function)\b/,wI=yI(da.exec),EI=!da.test(_c),st=function(r){if(!Rc(r))return!1;try{return Ac(_c,[],r),!0}catch{return!1}},Nc=function(r){if(!Rc(r))return!1;switch(qI(r)){case"AsyncFunction":case"GeneratorFunction":case"AsyncGeneratorFunction":return!1}try{return EI||!!wI(da,SI(r))}catch{return!0}};Nc.sham=!0;Mc.exports=!Ac||bI(function(){var e;return st(st.call)||!st(Object)||!st(function(){e=!0})||e})?Nc:st});var Lc=s((v5,jc)=>{"use strict";var TI=Math.ceil,PI=Math.floor;jc.exports=Math.trunc||function(r){var t=+r;return(t>0?PI:TI)(t)}});var vn=s((d5,$c)=>{"use strict";var OI=Lc();$c.exports=function(e){var r=+e;return r!==r||r===0?0:OI(r)}});var ha=s((h5,Fc)=>{"use strict";var II=vn(),CI=Math.max,kI=Math.min;Fc.exports=function(e,r){var t=II(e);return t<0?CI(t+r,0):kI(t,r)}});var ma=s((m5,Dc)=>{"use strict";var RI=vn(),_I=Math.min;Dc.exports=function(e){var r=RI(e);return r>0?_I(r,9007199254740991):0}});var ue=s((g5,Bc)=>{"use strict";var AI=ma();Bc.exports=function(e){return AI(e.length)}});var _r=s((y5,Hc)=>{"use strict";var NI=H(),MI=ee(),jI=He();Hc.exports=function(e,r,t){NI?MI.f(e,r,jI(0,t)):e[r]=t}});var Ar=s((b5,Gc)=>{"use strict";var LI=H(),$I=Te(),FI=TypeError,DI=Object.getOwnPropertyDescriptor,BI=LI&&!function(){if(this!==void 0)return!0;try{Object.defineProperty([],"length",{writable:!1}).length=1}catch(e){return e instanceof TypeError}}();Gc.exports=BI?function(e,r){if($I(e)&&!DI(e,"length").writable)throw new FI("Cannot set read only .length");return e.length=r}:function(e,r){return e.length=r}});var lt=s((q5,Wc)=>{"use strict";var HI=C(),GI=_(),WI=Pr(),UI=GI("species");Wc.exports=function(e){return WI>=51||!HI(function(){var r=[],t=r.constructor={};return t[UI]=function(){return{foo:1}},r[e](Boolean).foo!==1})}});var or=s((x5,Uc)=>{"use strict";var KI=A();Uc.exports=KI([].slice)});var zc=s(()=>{"use strict";var VI=b(),Kc=Te(),zI=ut(),YI=L(),Vc=ha(),QI=ue(),JI=Ee(),XI=_r(),ZI=Ar(),eC=_(),rC=lt(),tC=or(),nC=rC("slice"),iC=eC("species"),ga=Array,aC=Math.max;VI({target:"Array",proto:!0,forced:!nC},{slice:function(r,t){var n=JI(this),i=QI(n),a=Vc(r,i),o=Vc(t===void 0?i:t,i),l,u,c;if(Kc(n)&&(l=n.constructor,zI(l)&&(l===ga||Kc(l.prototype))?l=void 0:YI(l)&&(l=l[iC],l===null&&(l=void 0)),l===ga||l===void 0))return tC(n,a,o);for(u=new(l===void 0?ga:l)(aC(o-a,0)),c=0;a<o;a++,c++)a in n&&XI(u,c,n[a]);return ZI(u,c),u}})});var ae=s((E5,Yc)=>{"use strict";var oC=R(),sC=K();Yc.exports=function(e,r){var t=sC[e+"Prototype"],n=t&&t[r];if(n)return n;var i=oC[e],a=i&&i.prototype;return a&&a[r]}});var Jc=s((T5,Qc)=>{"use strict";zc();var uC=ae();Qc.exports=uC("Array","slice")});var Zc=s((P5,Xc)=>{"use strict";var lC=B(),cC=Jc(),ya=Array.prototype;Xc.exports=function(e){var r=e.slice;return e===ya||lC(ya,e)&&r===ya.slice?cC:r}});var rf=s((O5,ef)=>{"use strict";var fC=Zc();ef.exports=fC});var nf=s((I5,tf)=>{"use strict";var pC=rf();tf.exports=pC});var of=s((C5,af)=>{"use strict";var vC=nf();af.exports=vC});var ba=s((k5,sf)=>{"use strict";sf.exports=of()});var Nr=s((R5,uf)=>{uf.exports=ba()});var We=s((_5,lf)=>{"use strict";var dC=ot(),hC=String;lf.exports=function(e){if(dC(e)==="Symbol")throw new TypeError("Cannot convert a Symbol value to a string");return hC(e)}});var vf=s((A5,pf)=>{"use strict";var qa=A(),mC=vn(),gC=We(),yC=nr(),bC=qa("".charAt),cf=qa("".charCodeAt),qC=qa("".slice),ff=function(e){return function(r,t){var n=gC(yC(r)),i=mC(t),a=n.length,o,l;return i<0||i>=a?e?"":void 0:(o=cf(n,i),o<55296||o>56319||i+1===a||(l=cf(n,i+1))<56320||l>57343?e?bC(n,i):o:e?qC(n,i,i+2):(o-55296<<10)+(l-56320)+65536)}};pf.exports={codeAt:ff(!1),charAt:ff(!0)}});var mf=s((N5,hf)=>{"use strict";var xC=R(),SC=N(),df=xC.WeakMap;hf.exports=SC(df)&&/native code/.test(String(df))});var ct=s((M5,yf)=>{"use strict";var wC=ar(),EC=Ir(),gf=wC("keys");yf.exports=function(e){return gf[e]||(gf[e]=EC(e))}});var Mr=s((j5,bf)=>{"use strict";bf.exports={}});var Ue=s((L5,Sf)=>{"use strict";var TC=mf(),xf=R(),PC=L(),OC=xe(),xa=W(),Sa=tt(),IC=ct(),CC=Mr(),qf="Object already initialized",wa=xf.TypeError,kC=xf.WeakMap,dn,ft,hn,RC=function(e){return hn(e)?ft(e):dn(e,{})},_C=function(e){return function(r){var t;if(!PC(r)||(t=ft(r)).type!==e)throw new wa("Incompatible receiver, "+e+" required");return t}};TC||Sa.state?(de=Sa.state||(Sa.state=new kC),de.get=de.get,de.has=de.has,de.set=de.set,dn=function(e,r){if(de.has(e))throw new wa(qf);return r.facade=e,de.set(e,r),r},ft=function(e){return de.get(e)||{}},hn=function(e){return de.has(e)}):(sr=IC("state"),CC[sr]=!0,dn=function(e,r){if(xa(e,sr))throw new wa(qf);return r.facade=e,OC(e,sr,r),r},ft=function(e){return xa(e,sr)?e[sr]:{}},hn=function(e){return xa(e,sr)});var de,sr;Sf.exports={set:dn,get:ft,has:hn,enforce:RC,getterFor:_C}});var Tf=s(($5,Ef)=>{"use strict";var Ea=H(),AC=W(),wf=Function.prototype,NC=Ea&&Object.getOwnPropertyDescriptor,Ta=AC(wf,"name"),MC=Ta&&function(){}.name==="something",jC=Ta&&(!Ea||Ea&&NC(wf,"name").configurable);Ef.exports={EXISTS:Ta,PROPER:MC,CONFIGURABLE:jC}});var Pa=s((F5,Of)=>{"use strict";var LC=Ee(),$C=ha(),FC=ue(),Pf=function(e){return function(r,t,n){var i=LC(r),a=FC(i);if(a===0)return!e&&-1;var o=$C(n,a),l;if(e&&t!==t){for(;a>o;)if(l=i[o++],l!==l)return!0}else for(;a>o;o++)if((e||o in i)&&i[o]===t)return e||o||0;return!e&&-1}};Of.exports={includes:Pf(!0),indexOf:Pf(!1)}});var Ia=s((D5,Cf)=>{"use strict";var DC=A(),Oa=W(),BC=Ee(),HC=Pa().indexOf,GC=Mr(),If=DC([].push);Cf.exports=function(e,r){var t=BC(e),n=0,i=[],a;for(a in t)!Oa(GC,a)&&Oa(t,a)&&If(i,a);for(;r.length>n;)Oa(t,a=r[n++])&&(~HC(i,a)||If(i,a));return i}});var mn=s((B5,kf)=>{"use strict";kf.exports=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"]});var gn=s((H5,Rf)=>{"use strict";var WC=Ia(),UC=mn();Rf.exports=Object.keys||function(r){return WC(r,UC)}});var Ca=s(_f=>{"use strict";var KC=H(),VC=sa(),zC=ee(),YC=Q(),QC=Ee(),JC=gn();_f.f=KC&&!VC?Object.defineProperties:function(r,t){YC(r);for(var n=QC(t),i=JC(t),a=i.length,o=0,l;a>o;)zC.f(r,l=i[o++],n[l]);return r}});var ka=s((W5,Af)=>{"use strict";var XC=G();Af.exports=XC("document","documentElement")});var Ke=s((U5,Df)=>{"use strict";var ZC=Q(),ek=Ca(),Nf=mn(),rk=Mr(),tk=ka(),nk=ln(),ik=ct(),Mf=">",jf="<",_a="prototype",Aa="script",$f=ik("IE_PROTO"),Ra=function(){},Ff=function(e){return jf+Aa+Mf+e+jf+"/"+Aa+Mf},Lf=function(e){e.write(Ff("")),e.close();var r=e.parentWindow.Object;return e=null,r},ak=function(){var e=nk("iframe"),r="java"+Aa+":",t;return e.style.display="none",tk.appendChild(e),e.src=String(r),t=e.contentWindow.document,t.open(),t.write(Ff("document.F=Object")),t.close(),t.F},yn,bn=function(){try{yn=new ActiveXObject("htmlfile")}catch{}bn=typeof document<"u"?document.domain&&yn?Lf(yn):ak():Lf(yn);for(var e=Nf.length;e--;)delete bn[_a][Nf[e]];return bn()};rk[$f]=!0;Df.exports=Object.create||function(r,t){var n;return r!==null?(Ra[_a]=ZC(r),n=new Ra,Ra[_a]=null,n[$f]=r):n=bn(),t===void 0?n:ek.f(n,t)}});var Na=s((K5,Bf)=>{"use strict";var ok=C();Bf.exports=!ok(function(){function e(){}return e.prototype.constructor=null,Object.getPrototypeOf(new e)!==e.prototype})});var pt=s((V5,Gf)=>{"use strict";var sk=W(),uk=N(),lk=Z(),ck=ct(),fk=Na(),Hf=ck("IE_PROTO"),Ma=Object,pk=Ma.prototype;Gf.exports=fk?Ma.getPrototypeOf:function(e){var r=lk(e);if(sk(r,Hf))return r[Hf];var t=r.constructor;return uk(t)&&r instanceof t?t.prototype:r instanceof Ma?pk:null}});var Pe=s((z5,Wf)=>{"use strict";var vk=xe();Wf.exports=function(e,r,t,n){return n&&n.enumerable?e[r]=t:vk(e,r,t),e}});var Fa=s((Y5,Vf)=>{"use strict";var dk=C(),hk=N(),mk=L(),gk=Ke(),Uf=pt(),yk=Pe(),bk=_(),qk=J(),$a=bk("iterator"),Kf=!1,Oe,ja,La;[].keys&&(La=[].keys(),"next"in La?(ja=Uf(Uf(La)),ja!==Object.prototype&&(Oe=ja)):Kf=!0);var xk=!mk(Oe)||dk(function(){var e={};return Oe[$a].call(e)!==e});xk?Oe={}:qk&&(Oe=gk(Oe));hk(Oe[$a])||yk(Oe,$a,function(){return this});Vf.exports={IteratorPrototype:Oe,BUGGY_SAFARI_ITERATORS:Kf}});var Yf=s((Q5,zf)=>{"use strict";var Sk=fn(),wk=ot();zf.exports=Sk?{}.toString:function(){return"[object "+wk(this)+"]"}});var Ie=s((J5,Jf)=>{"use strict";var Ek=fn(),Tk=ee().f,Pk=xe(),Ok=W(),Ik=Yf(),Ck=_(),Qf=Ck("toStringTag");Jf.exports=function(e,r,t,n){var i=t?e:e&&e.prototype;i&&(Ok(i,Qf)||Tk(i,Qf,{configurable:!0,value:r}),n&&!Ek&&Pk(i,"toString",Ik))}});var ur=s((X5,Xf)=>{"use strict";Xf.exports={}});var ep=s((Z5,Zf)=>{"use strict";var kk=Fa().IteratorPrototype,Rk=Ke(),_k=He(),Ak=Ie(),Nk=ur(),Mk=function(){return this};Zf.exports=function(e,r,t,n){var i=r+" Iterator";return e.prototype=Rk(kk,{next:_k(+!n,t)}),Ak(e,i,!1,!0),Nk[i]=Mk,e}});var tp=s((eW,rp)=>{"use strict";var jk=A(),Lk=F();rp.exports=function(e,r,t){try{return jk(Lk(Object.getOwnPropertyDescriptor(e,r)[t]))}catch{}}});var ip=s((rW,np)=>{"use strict";var $k=L();np.exports=function(e){return $k(e)||e===null}});var op=s((tW,ap)=>{"use strict";var Fk=ip(),Dk=String,Bk=TypeError;ap.exports=function(e){if(Fk(e))return e;throw new Bk("Can't set "+Dk(e)+" as a prototype")}});var vt=s((nW,sp)=>{"use strict";var Hk=tp(),Gk=L(),Wk=nr(),Uk=op();sp.exports=Object.setPrototypeOf||("__proto__"in{}?function(){var e=!1,r={},t;try{t=Hk(Object.prototype,"__proto__","set"),t(r,[]),e=r instanceof Array}catch{}return function(i,a){return Wk(i),Uk(a),Gk(i)&&(e?t(i,a):i.__proto__=a),i}}():void 0)});var Sn=s((iW,gp)=>{"use strict";var Kk=b(),Vk=D(),qn=J(),hp=Tf(),zk=N(),Yk=ep(),up=pt(),lp=vt(),Qk=Ie(),Jk=xe(),Da=Pe(),Xk=_(),cp=ur(),mp=Fa(),Zk=hp.PROPER,eR=hp.CONFIGURABLE,fp=mp.IteratorPrototype,xn=mp.BUGGY_SAFARI_ITERATORS,dt=Xk("iterator"),pp="keys",ht="values",vp="entries",dp=function(){return this};gp.exports=function(e,r,t,n,i,a,o){Yk(t,r,n);var l=function(q){if(q===i&&v)return v;if(!xn&&q&&q in f)return f[q];switch(q){case pp:return function(){return new t(this,q)};case ht:return function(){return new t(this,q)};case vp:return function(){return new t(this,q)}}return function(){return new t(this)}},u=r+" Iterator",c=!1,f=e.prototype,p=f[dt]||f["@@iterator"]||i&&f[i],v=!xn&&p||l(i),d=r==="Array"&&f.entries||p,h,m,g;if(d&&(h=up(d.call(new e)),h!==Object.prototype&&h.next&&(!qn&&up(h)!==fp&&(lp?lp(h,fp):zk(h[dt])||Da(h,dt,dp)),Qk(h,u,!0,!0),qn&&(cp[u]=dp))),Zk&&i===ht&&p&&p.name!==ht&&(!qn&&eR?Jk(f,"name",ht):(c=!0,v=function(){return Vk(p,this)})),i)if(m={values:l(ht),keys:a?v:l(pp),entries:l(vp)},o)for(g in m)(xn||c||!(g in f))&&Da(f,g,m[g]);else Kk({target:r,proto:!0,forced:xn||c},m);return(!qn||o)&&f[dt]!==v&&Da(f,dt,v,{name:i}),cp[r]=v,m}});var wn=s((aW,yp)=>{"use strict";yp.exports=function(e,r){return{value:e,done:r}}});var lr=s(()=>{"use strict";var rR=vf().charAt,tR=We(),qp=Ue(),nR=Sn(),bp=wn(),xp="String Iterator",iR=qp.set,aR=qp.getterFor(xp);nR(String,"String",function(e){iR(this,{type:xp,string:tR(e),index:0})},function(){var r=aR(this),t=r.string,n=r.index,i;return n>=t.length?bp(void 0,!0):(i=rR(t,n),r.index+=i.length,bp(i,!1))})});var Ba=s((uW,wp)=>{"use strict";var oR=D(),Sp=Q(),sR=sn();wp.exports=function(e,r,t){var n,i;Sp(e);try{if(n=sR(e,"return"),!n){if(r==="throw")throw t;return t}n=oR(n,e)}catch(a){i=!0,n=a}if(r==="throw")throw t;if(i)throw n;return Sp(n),t}});var Tp=s((lW,Ep)=>{"use strict";var uR=Q(),lR=Ba();Ep.exports=function(e,r,t,n){try{return n?r(uR(t)[0],t[1]):r(t)}catch(i){lR(e,"throw",i)}}});var Ha=s((cW,Pp)=>{"use strict";var cR=_(),fR=ur(),pR=cR("iterator"),vR=Array.prototype;Pp.exports=function(e){return e!==void 0&&(fR.Array===e||vR[pR]===e)}});var mt=s((fW,Ip)=>{"use strict";var dR=ot(),Op=sn(),hR=tr(),mR=ur(),gR=_(),yR=gR("iterator");Ip.exports=function(e){if(!hR(e))return Op(e,yR)||Op(e,"@@iterator")||mR[dR(e)]}});var En=s((pW,Cp)=>{"use strict";var bR=D(),qR=F(),xR=Q(),SR=Ge(),wR=mt(),ER=TypeError;Cp.exports=function(e,r){var t=arguments.length<2?wR(e):r;if(qR(t))return xR(bR(t,e));throw new ER(SR(e)+" is not iterable")}});var Ap=s((vW,_p)=>{"use strict";var TR=V(),PR=D(),OR=Z(),IR=Tp(),CR=Ha(),kR=ut(),RR=ue(),kp=_r(),_R=Ar(),AR=En(),NR=mt(),Rp=Array;_p.exports=function(r){var t=OR(r),n=kR(this),i=arguments.length,a=i>1?arguments[1]:void 0,o=a!==void 0;o&&(a=TR(a,i>2?arguments[2]:void 0));var l=NR(t),u=0,c,f,p,v,d,h;if(l&&!(this===Rp&&CR(l)))for(f=n?new this:[],v=AR(t,l),d=v.next;!(p=PR(d,v)).done;u++)h=o?IR(v,a,[p.value,u],!0):p.value,kp(f,u,h);else for(c=RR(t),f=n?new this(c):Rp(c);c>u;u++)h=o?a(t[u],u):t[u],kp(f,u,h);return _R(f,u),f}});var Wa=s((dW,Lp)=>{"use strict";var MR=_(),Mp=MR("iterator"),jp=!1;try{Np=0,Ga={next:function(){return{done:!!Np++}},return:function(){jp=!0}},Ga[Mp]=function(){return this},Array.from(Ga,function(){throw 2})}catch{}var Np,Ga;Lp.exports=function(e,r){try{if(!r&&!jp)return!1}catch{return!1}var t=!1;try{var n={};n[Mp]=function(){return{next:function(){return{done:t=!0}}}},e(n)}catch{}return t}});var $p=s(()=>{"use strict";var jR=b(),LR=Ap(),$R=Wa(),FR=!$R(function(e){Array.from(e)});jR({target:"Array",stat:!0,forced:FR},{from:LR})});var Dp=s((gW,Fp)=>{"use strict";lr();$p();var DR=K();Fp.exports=DR.Array.from});var Hp=s((yW,Bp)=>{"use strict";var BR=Dp();Bp.exports=BR});var Wp=s((bW,Gp)=>{"use strict";var HR=Hp();Gp.exports=HR});var Kp=s((qW,Up)=>{"use strict";var GR=Wp();Up.exports=GR});var Tn=s((xW,Vp)=>{"use strict";Vp.exports=Kp()});var Pn=s((SW,zp)=>{zp.exports=Tn()});var gt=s((wW,Yp)=>{"use strict";var WR=TypeError,UR=9007199254740991;Yp.exports=function(e){if(e>UR)throw WR("Maximum allowed index exceeded");return e}});var Zp=s((EW,Xp)=>{"use strict";var Qp=Te(),KR=ut(),VR=L(),zR=_(),YR=zR("species"),Jp=Array;Xp.exports=function(e){var r;return Qp(e)&&(r=e.constructor,KR(r)&&(r===Jp||Qp(r.prototype))?r=void 0:VR(r)&&(r=r[YR],r===null&&(r=void 0))),r===void 0?Jp:r}});var On=s((TW,ev)=>{"use strict";var QR=Zp();ev.exports=function(e,r){return new(QR(e))(r===0?0:r)}});var Ua=s(()=>{"use strict";var JR=b(),XR=C(),ZR=Te(),e_=L(),r_=Z(),t_=ue(),rv=gt(),tv=_r(),n_=Ar(),i_=On(),a_=lt(),o_=_(),s_=Pr(),nv=o_("isConcatSpreadable"),u_=s_>=51||!XR(function(){var e=[];return e[nv]=!1,e.concat()[0]!==e}),l_=function(e){if(!e_(e))return!1;var r=e[nv];return r!==void 0?!!r:ZR(e)},c_=!u_||!a_("concat");JR({target:"Array",proto:!0,arity:1,forced:c_},{concat:function(r){var t=r_(this),n=i_(t,0),i=0,a,o,l,u,c;for(a=-1,l=arguments.length;a<l;a++)if(c=a===-1?t:arguments[a],l_(c))for(u=t_(c),rv(i+u),o=0;o<u;o++,i++)o in c&&tv(n,i,c[o]);else rv(i+1),tv(n,i++,c);return n_(n,i),n}})});var yt=s(()=>{});var bt=s(iv=>{"use strict";var f_=Ia(),p_=mn(),v_=p_.concat("length","prototype");iv.f=Object.getOwnPropertyNames||function(r){return f_(r,v_)}});var Ka=s((RW,sv)=>{"use strict";var d_=qe(),h_=Ee(),av=bt().f,m_=or(),ov=typeof window=="object"&&window&&Object.getOwnPropertyNames?Object.getOwnPropertyNames(window):[],g_=function(e){try{return av(e)}catch{return m_(ov)}};sv.exports.f=function(r){return ov&&d_(r)==="Window"?g_(r):av(h_(r))}});var In=s(uv=>{"use strict";uv.f=Object.getOwnPropertySymbols});var Cn=s((AW,lv)=>{"use strict";var y_=ee();lv.exports=function(e,r,t){return y_.f(e,r,t)}});var jr=s(cv=>{"use strict";var b_=_();cv.f=b_});var M=s((MW,pv)=>{"use strict";var fv=K(),q_=W(),x_=jr(),S_=ee().f;pv.exports=function(e){var r=fv.Symbol||(fv.Symbol={});q_(r,e)||S_(r,e,{value:x_.f(e)})}});var Va=s((jW,vv)=>{"use strict";var w_=D(),E_=G(),T_=_(),P_=Pe();vv.exports=function(){var e=E_("Symbol"),r=e&&e.prototype,t=r&&r.valueOf,n=T_("toPrimitive");r&&!r[n]&&P_(r,n,function(i){return w_(t,this)},{arity:1})}});var qt=s((LW,hv)=>{"use strict";var O_=V(),I_=an(),C_=Z(),k_=ue(),dv=On(),za=_r(),Ve=function(e){var r=e===1,t=e===2,n=e===3,i=e===4,a=e===6,o=e===7,l=e===5||a;return function(u,c,f){for(var p=C_(u),v=I_(p),d=k_(v),h=O_(c,f),m=0,g=0,q=r?dv(u,d):t||o?dv(u,0):void 0,x,k;d>m;m++)if((l||m in v)&&(x=v[m],k=h(x,m,p),e))if(r)za(q,m,k);else if(k)switch(e){case 3:return!0;case 5:return x;case 6:return m;case 2:za(q,g++,x)}else switch(e){case 4:return!1;case 7:za(q,g++,x)}return a?-1:n||i?i:q}};hv.exports={forEach:Ve(0),map:Ve(1),filter:Ve(2),some:Ve(3),every:Ve(4),find:Ve(5),findIndex:Ve(6),filterReject:Ve(7)}});var _v=s(()=>{"use strict";var kn=b(),wt=R(),no=D(),R_=A(),__=J(),Lr=H(),$r=ir(),A_=C(),U=W(),N_=B(),Xa=Q(),Rn=Ee(),io=un(),M_=We(),Za=He(),Fr=Ke(),yv=gn(),j_=bt(),bv=Ka(),L_=In(),qv=nt(),xv=ee(),$_=Ca(),Sv=zi(),Ya=Pe(),F_=Cn(),ao=ar(),D_=ct(),wv=Mr(),mv=Ir(),B_=_(),H_=jr(),G_=M(),W_=Va(),U_=Ie(),Ev=Ue(),_n=qt().forEach,re=D_("hidden"),An="Symbol",St="prototype",K_=Ev.set,gv=Ev.getterFor(An),le=Object[St],cr=wt.Symbol,xt=cr&&cr[St],V_=wt.RangeError,z_=wt.TypeError,Qa=wt.QObject,Tv=qv.f,fr=xv.f,Pv=bv.f,Y_=Sv.f,Ov=R_([].push),Ce=ao("symbols"),Et=ao("op-symbols"),Q_=ao("wks"),eo=!Qa||!Qa[St]||!Qa[St].findChild,Iv=function(e,r,t){var n=Tv(le,r);n&&delete le[r],fr(e,r,t),n&&e!==le&&fr(le,r,n)},ro=Lr&&A_(function(){return Fr(fr({},"a",{get:function(){return fr(this,"a",{value:7}).a}})).a!==7})?Iv:fr,Ja=function(e,r){var t=Ce[e]=Fr(xt);return K_(t,{type:An,tag:e,description:r}),Lr||(t.description=r),t},Nn=function(r,t,n){r===le&&Nn(Et,t,n),Xa(r);var i=io(t);return Xa(n),U(Ce,i)?(n.enumerable?(U(r,re)&&r[re][i]&&(r[re][i]=!1),n=Fr(n,{enumerable:Za(0,!1)})):(U(r,re)||fr(r,re,Za(1,Fr(null))),r[re][i]=!0),ro(r,i,n)):fr(r,i,n)},oo=function(r,t){Xa(r);var n=Rn(t),i=yv(n).concat(Rv(n));return _n(i,function(a){(!Lr||no(to,n,a))&&Nn(r,a,n[a])}),r},J_=function(r,t){return t===void 0?Fr(r):oo(Fr(r),t)},to=function(r){var t=io(r),n=no(Y_,this,t);return this===le&&U(Ce,t)&&!U(Et,t)?!1:n||!U(this,t)||!U(Ce,t)||U(this,re)&&this[re][t]?n:!0},Cv=function(r,t){var n=Rn(r),i=io(t);if(!(n===le&&U(Ce,i)&&!U(Et,i))){var a=Tv(n,i);return a&&U(Ce,i)&&!(U(n,re)&&n[re][i])&&(a.enumerable=!0),a}},kv=function(r){var t=Pv(Rn(r)),n=[];return _n(t,function(i){!U(Ce,i)&&!U(wv,i)&&Ov(n,i)}),n},Rv=function(e){var r=e===le,t=Pv(r?Et:Rn(e)),n=[];return _n(t,function(i){U(Ce,i)&&(!r||U(le,i))&&Ov(n,Ce[i])}),n};$r||(cr=function(){if(N_(xt,this))throw new z_("Symbol is not a constructor");var r=!arguments.length||arguments[0]===void 0?void 0:M_(arguments[0]),t=mv(r),n=function(i){var a=this===void 0?wt:this;a===le&&no(n,Et,i),U(a,re)&&U(a[re],t)&&(a[re][t]=!1);var o=Za(1,i);try{ro(a,t,o)}catch(l){if(!(l instanceof V_))throw l;Iv(a,t,o)}};return Lr&&eo&&ro(le,t,{configurable:!0,set:n}),Ja(t,r)},xt=cr[St],Ya(xt,"toString",function(){return gv(this).tag}),Ya(cr,"withoutSetter",function(e){return Ja(mv(e),e)}),Sv.f=to,xv.f=Nn,$_.f=oo,qv.f=Cv,j_.f=bv.f=kv,L_.f=Rv,H_.f=function(e){return Ja(B_(e),e)},Lr&&(F_(xt,"description",{configurable:!0,get:function(){return gv(this).description}}),__||Ya(le,"propertyIsEnumerable",to,{unsafe:!0})));kn({global:!0,constructor:!0,wrap:!0,forced:!$r,sham:!$r},{Symbol:cr});_n(yv(Q_),function(e){G_(e)});kn({target:An,stat:!0,forced:!$r},{useSetter:function(){eo=!0},useSimple:function(){eo=!1}});kn({target:"Object",stat:!0,forced:!$r,sham:!Lr},{create:J_,defineProperty:Nn,defineProperties:oo,getOwnPropertyDescriptor:Cv});kn({target:"Object",stat:!0,forced:!$r},{getOwnPropertyNames:kv});W_();U_(cr,An);wv[re]=!0});var so=s((DW,Av)=>{"use strict";var X_=ir();Av.exports=X_&&!!Symbol.for&&!!Symbol.keyFor});var Mv=s(()=>{"use strict";var Z_=b(),e1=G(),r1=W(),t1=We(),Nv=ar(),n1=so(),uo=Nv("string-to-symbol-registry"),i1=Nv("symbol-to-string-registry");Z_({target:"Symbol",stat:!0,forced:!n1},{for:function(e){var r=t1(e);if(r1(uo,r))return uo[r];var t=e1("Symbol")(r);return uo[r]=t,i1[t]=r,t}})});var Lv=s(()=>{"use strict";var a1=b(),o1=W(),s1=Or(),u1=Ge(),l1=ar(),c1=so(),jv=l1("symbol-to-string-registry");a1({target:"Symbol",stat:!0,forced:!c1},{keyFor:function(r){if(!s1(r))throw new TypeError(u1(r)+" is not a symbol");if(o1(jv,r))return jv[r]}})});var Fv=s((UW,$v)=>{"use strict";var f1=L(),p1=Ue().get;$v.exports=function(r){if(!f1(r))return!1;var t=p1(r);return!!t&&t.type==="RawJSON"}});var Wv=s((KW,Gv)=>{"use strict";var lo=A(),v1=W(),Mn=SyntaxError,d1=parseInt,h1=String.fromCharCode,m1=lo("".charAt),Dv=lo("".slice),Bv=lo(/./.exec),Hv={'\\"':'"',"\\\\":"\\","\\/":"/","\\b":"\b","\\f":"\f","\\n":`
`,"\\r":"\r","\\t":"	"},g1=/^[\da-f]{4}$/i,y1=/^[\u0000-\u001F]$/;Gv.exports=function(e,r){for(var t=!0,n="";r<e.length;){var i=m1(e,r);if(i==="\\"){var a=Dv(e,r,r+2);if(v1(Hv,a))n+=Hv[a],r+=2;else if(a==="\\u"){r+=2;var o=Dv(e,r,r+4);if(!Bv(g1,o))throw new Mn("Bad Unicode escape at: "+r);n+=h1(d1(o,16)),r+=4}else throw new Mn('Unknown escape sequence: "'+a+'"')}else if(i==='"'){t=!1,r++;break}else{if(Bv(y1,i))throw new Mn("Bad control character in string literal at: "+r);n+=i,r++}}if(t)throw new Mn("Unterminated string at: "+r);return{value:n,end:r}}});var Kv=s((VW,Uv)=>{"use strict";var b1=C();Uv.exports=!b1(function(){var e="9007199254740993",r=JSON.rawJSON(e);return!JSON.isRawJSON(r)||JSON.stringify(r)!==e})});var od=s(()=>{"use strict";var q1=b(),ed=G(),x1=Er(),rd=D(),pr=A(),td=C(),Vv=Te(),Ln=N(),S1=Fv(),zv=Or(),Yv=qe(),w1=We(),E1=or(),T1=Wv(),P1=Ir(),O1=ir(),co=Kv(),nd=String,ze=ed("JSON","stringify"),jn=pr(/./.exec),po=pr("".charAt),I1=pr("".charCodeAt),C1=pr("".replace),fo=pr("".slice),vo=pr([].push),k1=pr(1.1.toString),R1=/[\uD800-\uDFFF]/g,Qv=/^[\uD800-\uDBFF]$/,Jv=/^[\uDC00-\uDFFF]$/,ho=P1(),Xv=ho.length,id=!O1||td(function(){var e=ed("Symbol")("stringify detection");return ze([e])!=="[null]"||ze({a:e})!=="{}"||ze(Object(e))!=="{}"}),Zv=td(function(){return ze("\uDF06\uD834")!=='"\\udf06\\ud834"'||ze("\uDEAD")!=='"\\udead"'}),_1=id?function(e,r){var t=E1(arguments),n=ad(r);if(!(!Ln(n)&&(e===void 0||zv(e))))return t[1]=function(i,a){if(Ln(n)&&(a=rd(n,this,nd(i),a)),!zv(a))return a},x1(ze,null,t)}:ze,A1=function(e,r,t){var n=po(t,r-1),i=po(t,r+1);return jn(Qv,e)&&!jn(Jv,i)||jn(Jv,e)&&!jn(Qv,n)?"\\u"+k1(I1(e,0),16):e},ad=function(e){if(Ln(e))return e;if(Vv(e)){for(var r=e.length,t=[],n=0;n<r;n++){var i=e[n];typeof i=="string"?vo(t,i):(typeof i=="number"||Yv(i)==="Number"||Yv(i)==="String")&&vo(t,w1(i))}var a=t.length,o=!0;return function(l,u){if(o)return o=!1,u;if(Vv(this))return u;for(var c=0;c<a;c++)if(t[c]===l)return u}}};ze&&q1({target:"JSON",stat:!0,arity:3,forced:id||Zv||!co},{stringify:function(r,t,n){var i=ad(t),a=[],o=_1(r,function(d,h){var m=Ln(i)?rd(i,this,nd(d),h):h;return!co&&S1(m)?ho+(vo(a,m.rawJSON)-1):m},n);if(typeof o!="string"||(Zv&&(o=C1(o,R1,A1)),co))return o;for(var l="",u=o.length,c=0;c<u;c++){var f=po(o,c);if(f==='"'){var p=T1(o,++c).end-1,v=fo(o,c,p);l+=fo(v,0,Xv)===ho?a[fo(v,Xv)]:'"'+v+'"',c=p}else l+=f}return l}})});var ud=s(()=>{"use strict";var N1=b(),M1=ir(),j1=C(),sd=In(),L1=Z(),$1=!M1||j1(function(){sd.f(1)});N1({target:"Object",stat:!0,forced:$1},{getOwnPropertySymbols:function(r){var t=sd.f;return t?t(L1(r)):[]}})});var ld=s(()=>{"use strict";_v();Mv();Lv();od();ud()});var mo=s(()=>{"use strict";var F1=M();F1("asyncDispose")});var go=s(()=>{"use strict";var D1=M();D1("asyncIterator")});var cd=s(()=>{});var yo=s(()=>{"use strict";var B1=M();B1("dispose")});var fd=s(()=>{"use strict";var H1=M();H1("hasInstance")});var pd=s(()=>{"use strict";var G1=M();G1("isConcatSpreadable")});var bo=s(()=>{"use strict";var W1=M();W1("iterator")});var vd=s(()=>{"use strict";var U1=M();U1("match")});var dd=s(()=>{"use strict";var K1=M();K1("matchAll")});var hd=s(()=>{"use strict";var V1=M();V1("replace")});var md=s(()=>{"use strict";var z1=M();z1("search")});var gd=s(()=>{"use strict";var Y1=M();Y1("species")});var yd=s(()=>{"use strict";var Q1=M();Q1("split")});var qo=s(()=>{"use strict";var J1=M(),X1=Va();J1("toPrimitive");X1()});var bd=s(()=>{"use strict";var Z1=G(),eA=M(),rA=Ie();eA("toStringTag");rA(Z1("Symbol"),"Symbol")});var qd=s(()=>{"use strict";var tA=M();tA("unscopables")});var xd=s(()=>{"use strict";var nA=R(),iA=Ie();iA(nA.JSON,"JSON",!0)});var Sd=s(()=>{});var wd=s(()=>{});var Td=s(($U,Ed)=>{"use strict";Ua();yt();ld();mo();go();cd();yo();fd();pd();bo();vd();dd();hd();md();gd();yd();qo();bd();qd();xd();Sd();wd();var aA=K();Ed.exports=aA.Symbol});var xo=s((FU,Pd)=>{"use strict";Pd.exports=function(){}});var vr=s((DU,Rd)=>{"use strict";var oA=Ee(),So=xo(),Od=ur(),Cd=Ue(),sA=ee().f,uA=Sn(),$n=wn(),lA=J(),cA=H(),kd="Array Iterator",fA=Cd.set,pA=Cd.getterFor(kd);Rd.exports=uA(Array,"Array",function(e,r){fA(this,{type:kd,target:oA(e),index:0,kind:r})},function(){var e=pA(this),r=e.target,t=e.index++;if(!r||t>=r.length)return e.target=null,$n(void 0,!0);switch(e.kind){case"keys":return $n(t,!1);case"values":return $n(r[t],!1)}return $n([t,r[t]],!1)},"values");var Id=Od.Arguments=Od.Array;So("keys");So("values");So("entries");if(!lA&&cA&&Id.name!=="values")try{sA(Id,"name",{value:"values"})}catch{}});var Ad=s((BU,_d)=>{"use strict";_d.exports={CSSRuleList:0,CSSStyleDeclaration:0,CSSValueList:0,ClientRectList:0,DOMRectList:0,DOMStringList:0,DOMTokenList:1,DataTransferItemList:0,FileList:0,HTMLAllCollection:0,HTMLCollection:0,HTMLFormElement:0,HTMLSelectElement:0,MediaList:0,MimeTypeArray:0,NamedNodeMap:0,NodeList:1,PaintRequestList:0,Plugin:0,PluginArray:0,SVGLengthList:0,SVGNumberList:0,SVGPathSegList:0,SVGPointList:0,SVGStringList:0,SVGTransformList:0,SourceBufferList:0,StyleSheetList:0,TextTrackCueList:0,TextTrackList:0,TouchList:0}});var dr=s(()=>{"use strict";vr();var vA=Ad(),dA=R(),hA=Ie(),Nd=ur();for(Fn in vA)hA(dA[Fn],Fn),Nd[Fn]=Nd.Array;var Fn});var jd=s((WU,Md)=>{"use strict";var mA=Td();dr();Md.exports=mA});var Fd=s(()=>{"use strict";var gA=_(),yA=ee().f,Ld=gA("metadata"),$d=Function.prototype;$d[Ld]===void 0&&yA($d,Ld,{value:null})});var Dd=s(()=>{"use strict";mo()});var Bd=s(()=>{"use strict";yo()});var Hd=s(()=>{"use strict";var bA=M();bA("metadata")});var Wd=s((ZU,Gd)=>{"use strict";var qA=jd();Fd();Dd();Bd();Hd();Gd.exports=qA});var Eo=s((eK,Ud)=>{"use strict";var xA=G(),SA=A(),wo=xA("Symbol"),wA=wo.keyFor,EA=SA(wo.prototype.valueOf);Ud.exports=wo.isRegisteredSymbol||function(r){try{return wA(EA(r))!==void 0}catch{return!1}}});var Kd=s(()=>{"use strict";var TA=b(),PA=Eo();TA({target:"Symbol",stat:!0},{isRegisteredSymbol:PA})});var Oo=s((nK,Xd)=>{"use strict";var OA=ar(),Qd=G(),IA=A(),CA=Or(),kA=_(),Bn=Qd("Symbol"),Vd=Bn.isWellKnownSymbol,Jd=Qd("Object","getOwnPropertyNames"),RA=IA(Bn.prototype.valueOf),zd=OA("wks");for(Dn=0,To=Jd(Bn),Yd=To.length;Dn<Yd;Dn++)try{Po=To[Dn],CA(Bn[Po])&&kA(Po)}catch{}var Po,Dn,To,Yd;Xd.exports=function(r){if(Vd&&Vd(r))return!0;try{for(var t=RA(r),n=0,i=Jd(zd),a=i.length;n<a;n++)if(zd[i[n]]==t)return!0}catch{}return!1}});var Zd=s(()=>{"use strict";var _A=b(),AA=Oo();_A({target:"Symbol",stat:!0,forced:!0},{isWellKnownSymbol:AA})});var eh=s(()=>{"use strict";var NA=M();NA("customMatcher")});var rh=s(()=>{"use strict";var MA=M();MA("observable")});var th=s(()=>{"use strict";var jA=b(),LA=Eo();jA({target:"Symbol",stat:!0,name:"isRegisteredSymbol"},{isRegistered:LA})});var nh=s(()=>{"use strict";var $A=b(),FA=Oo();$A({target:"Symbol",stat:!0,name:"isWellKnownSymbol",forced:!0},{isWellKnown:FA})});var ih=s(()=>{"use strict";var DA=M();DA("matcher")});var ah=s(()=>{"use strict";var BA=M();BA("metadataKey")});var oh=s(()=>{"use strict";var HA=M();HA("patternMatch")});var sh=s(()=>{"use strict";var GA=M();GA("replaceAll")});var lh=s((SK,uh)=>{"use strict";var WA=Wd();Kd();Zd();eh();rh();th();nh();ih();ah();oh();sh();uh.exports=WA});var he=s((wK,ch)=>{"use strict";ch.exports=lh()});var Hn=s((EK,fh)=>{fh.exports=he()});var vh=s((TK,ph)=>{"use strict";vr();lr();var UA=mt();ph.exports=UA});var hh=s((PK,dh)=>{"use strict";var KA=vh();dr();dh.exports=KA});var gh=s((OK,mh)=>{"use strict";var VA=hh();mh.exports=VA});var bh=s((IK,yh)=>{"use strict";var zA=gh();yh.exports=zA});var Gn=s((CK,qh)=>{"use strict";qh.exports=bh()});var Wn=s((kK,xh)=>{xh.exports=Gn()});var wh=s((RK,Sh)=>{"use strict";vr();lr();var YA=En();Sh.exports=YA});var Th=s((_K,Eh)=>{"use strict";var QA=wh();dr();Eh.exports=QA});var Oh=s((AK,Ph)=>{"use strict";var JA=Th();Ph.exports=JA});var Ch=s((NK,Ih)=>{"use strict";var XA=Oh();Ih.exports=XA});var Rh=s((MK,kh)=>{"use strict";kh.exports=Ch()});var Un=s((jK,_h)=>{_h.exports=Rh()});var Nh=s((LK,Ah)=>{"use strict";var ZA=G(),eN=A(),rN=bt(),tN=In(),nN=Q(),iN=eN([].concat);Ah.exports=ZA("Reflect","ownKeys")||function(r){var t=rN.f(nN(r)),n=tN.f;return n?iN(t,n(r)):t}});var Lh=s(($K,jh)=>{"use strict";var Mh=W(),aN=Nh(),oN=nt(),sN=ee();jh.exports=function(e,r,t){for(var n=aN(r),i=sN.f,a=oN.f,o=0;o<n.length;o++){var l=n[o];!Mh(e,l)&&!(t&&Mh(t,l))&&i(e,l,a(r,l))}}});var Fh=s((FK,$h)=>{"use strict";var uN=L(),lN=xe();$h.exports=function(e,r){uN(r)&&"cause"in r&&lN(e,"cause",r.cause)}});var Gh=s((DK,Hh)=>{"use strict";var cN=A(),Dh=Error,fN=cN("".replace),pN=function(e){return String(new Dh(e).stack)}("zxcasd"),Bh=/\n\s*at [^:]*:[^\n]*/,vN=Bh.test(pN);Hh.exports=function(e,r){if(vN&&typeof e=="string"&&!Dh.prepareStackTrace)for(;r--;)e=fN(e,Bh,"");return e}});var Uh=s((BK,Wh)=>{"use strict";var dN=C(),hN=He();Wh.exports=!dN(function(){var e=new Error("a");return"stack"in e?(Object.defineProperty(e,"stack",hN(1,7)),e.stack!==7):!0})});var zh=s((HK,Vh)=>{"use strict";var mN=xe(),gN=Gh(),yN=Uh(),Kh=Error.captureStackTrace;Vh.exports=function(e,r,t,n){yN&&(Kh?Kh(e,r):mN(e,"stack",gN(t,n)))}});var ce=s((GK,Xh)=>{"use strict";var bN=V(),qN=D(),xN=Q(),SN=Ge(),wN=Ha(),EN=ue(),Yh=B(),TN=En(),PN=mt(),Qh=Ba(),ON=TypeError,Kn=function(e,r){this.stopped=e,this.result=r},Jh=Kn.prototype;Xh.exports=function(e,r,t){var n=t&&t.that,i=!!(t&&t.AS_ENTRIES),a=!!(t&&t.IS_RECORD),o=!!(t&&t.IS_ITERATOR),l=!!(t&&t.INTERRUPTED),u=bN(r,n),c,f,p,v,d,h,m,g=function(x){return c&&Qh(c,"normal"),new Kn(!0,x)},q=function(x){return i?(xN(x),l?u(x[0],x[1],g):u(x[0],x[1])):l?u(x,g):u(x)};if(a)c=e.iterator;else if(o)c=e;else{if(f=PN(e),!f)throw new ON(SN(e)+" is not iterable");if(wN(f)){for(p=0,v=EN(e);v>p;p++)if(d=q(e[p]),d&&Yh(Jh,d))return d;return new Kn(!1)}c=TN(e,f)}for(h=a?e.next:c.next;!(m=qN(h,c)).done;){try{d=q(m.value)}catch(x){Qh(c,"throw",x)}if(typeof d=="object"&&d&&Yh(Jh,d))return d}return new Kn(!1)}});var em=s((WK,Zh)=>{"use strict";var IN=We();Zh.exports=function(e,r){return e===void 0?arguments.length<2?"":r:IN(e)}});var tm=s(()=>{"use strict";var CN=b(),kN=B(),RN=pt(),Vn=vt(),_N=Lh(),rm=Ke(),Io=xe(),Co=He(),AN=Fh(),NN=zh(),MN=ce(),jN=em(),LN=_(),$N=LN("toStringTag"),zn=Error,FN=[].push,Dr=function(r,t){var n=kN(ko,this),i;Vn?i=Vn(new zn,n?RN(this):ko):(i=n?this:rm(ko),Io(i,$N,"Error")),t!==void 0&&Io(i,"message",jN(t)),NN(i,Dr,i.stack,1),arguments.length>2&&AN(i,arguments[2]);var a=[];return MN(r,FN,{that:a}),Io(i,"errors",a),i};Vn?Vn(Dr,zn):_N(Dr,zn,{name:!0});var ko=Dr.prototype=rm(zn.prototype,{constructor:Co(1,Dr),message:Co(1,""),name:Co(1,"AggregateError")});CN({global:!0,constructor:!0,arity:2},{AggregateError:Dr})});var Ro=s(()=>{"use strict";tm()});var _o=s((YK,nm)=>{"use strict";var Tt=R(),DN=Tr(),BN=qe(),Yn=function(e){return DN.slice(0,e.length)===e};nm.exports=function(){return Yn("Bun/")?"BUN":Yn("Cloudflare-Workers")?"CLOUDFLARE":Yn("Deno/")?"DENO":Yn("Node.js/")?"NODE":Tt.Bun&&typeof Bun.version=="string"?"BUN":Tt.Deno&&typeof Deno.version=="object"?"DENO":BN(Tt.process)==="process"?"NODE":Tt.window&&Tt.document?"BROWSER":"REST"}()});var Pt=s((QK,im)=>{"use strict";var HN=_o();im.exports=HN==="NODE"});var Ao=s((JK,om)=>{"use strict";var GN=G(),WN=Cn(),UN=_(),KN=H(),am=UN("species");om.exports=function(e){var r=GN(e);KN&&r&&!r[am]&&WN(r,am,{configurable:!0,get:function(){return this}})}});var Qn=s((XK,sm)=>{"use strict";var VN=B(),zN=TypeError;sm.exports=function(e,r){if(VN(r,e))return e;throw new zN("Incorrect invocation")}});var No=s((ZK,um)=>{"use strict";var YN=ut(),QN=Ge(),JN=TypeError;um.exports=function(e){if(YN(e))return e;throw new JN(QN(e)+" is not a constructor")}});var Mo=s((e6,cm)=>{"use strict";var lm=Q(),XN=No(),ZN=tr(),eM=_(),rM=eM("species");cm.exports=function(e,r){var t=lm(e).constructor,n;return t===void 0||ZN(n=lm(t)[rM])?r:XN(n)}});var pm=s((r6,fm)=>{"use strict";var tM=TypeError;fm.exports=function(e,r){if(e<r)throw new tM("Not enough arguments");return e}});var jo=s((t6,vm)=>{"use strict";var nM=Tr();vm.exports=/(?:ipad|iphone|ipod).*applewebkit/i.test(nM)});var Uo=s((n6,Sm)=>{"use strict";var oe=R(),iM=Er(),aM=V(),dm=N(),oM=W(),xm=C(),hm=ka(),sM=or(),mm=ln(),uM=pm(),lM=jo(),cM=Pt(),Ho=oe.setImmediate,Go=oe.clearImmediate,fM=oe.process,Lo=oe.Dispatch,pM=oe.Function,gm=oe.MessageChannel,vM=oe.String,$o=0,Ot={},ym="onreadystatechange",It,hr,Fo,Do;xm(function(){It=oe.location});var Wo=function(e){if(oM(Ot,e)){var r=Ot[e];delete Ot[e],r()}},Bo=function(e){return function(){Wo(e)}},bm=function(e){Wo(e.data)},qm=function(e){oe.postMessage(vM(e),It.protocol+"//"+It.host)};(!Ho||!Go)&&(Ho=function(r){uM(arguments.length,1);var t=dm(r)?r:pM(r),n=sM(arguments,1);return Ot[++$o]=function(){iM(t,void 0,n)},hr($o),$o},Go=function(r){delete Ot[r]},cM?hr=function(e){fM.nextTick(Bo(e))}:Lo&&Lo.now?hr=function(e){Lo.now(Bo(e))}:gm&&!lM?(Fo=new gm,Do=Fo.port2,Fo.port1.onmessage=bm,hr=aM(Do.postMessage,Do)):oe.addEventListener&&dm(oe.postMessage)&&!oe.importScripts&&It&&It.protocol!=="file:"&&!xm(qm)?(hr=qm,oe.addEventListener("message",bm,!1)):ym in mm("script")?hr=function(e){hm.appendChild(mm("script"))[ym]=function(){hm.removeChild(this),Wo(e)}}:hr=function(e){setTimeout(Bo(e),0)});Sm.exports={set:Ho,clear:Go}});var Tm=s((i6,Em)=>{"use strict";var wm=R(),dM=H(),hM=Object.getOwnPropertyDescriptor;Em.exports=function(e){if(!dM)return wm[e];var r=hM(wm,e);return r&&r.value}});var Ko=s((a6,Om)=>{"use strict";var Pm=function(){this.head=null,this.tail=null};Pm.prototype={add:function(e){var r={item:e,next:null},t=this.tail;t?t.next=r:this.head=r,this.tail=r},get:function(){var e=this.head;if(e){var r=this.head=e.next;return r===null&&(this.tail=null),e.item}}};Om.exports=Pm});var Cm=s((o6,Im)=>{"use strict";var mM=Tr();Im.exports=/ipad|iphone|ipod/i.test(mM)&&typeof Pebble<"u"});var Rm=s((s6,km)=>{"use strict";var gM=Tr();km.exports=/web0s(?!.*chrome)/i.test(gM)});var $m=s((u6,Lm)=>{"use strict";var Hr=R(),yM=Tm(),_m=V(),Vo=Uo().set,bM=Ko(),qM=jo(),xM=Cm(),SM=Rm(),zo=Pt(),Am=Hr.MutationObserver||Hr.WebKitMutationObserver,Nm=Hr.document,Mm=Hr.process,Jn=Hr.Promise,Jo=yM("queueMicrotask"),Br,Yo,Qo,Xn,jm;Jo||(Ct=new bM,kt=function(){var e,r;for(zo&&(e=Mm.domain)&&e.exit();r=Ct.get();)try{r()}catch(t){throw Ct.head&&Br(),t}e&&e.enter()},!qM&&!zo&&!SM&&Am&&Nm?(Yo=!0,Qo=Nm.createTextNode(""),new Am(kt).observe(Qo,{characterData:!0}),Br=function(){Qo.data=Yo=!Yo}):!xM&&Jn&&Jn.resolve?(Xn=Jn.resolve(void 0),Xn.constructor=Jn,jm=_m(Xn.then,Xn),Br=function(){jm(kt)}):zo?Br=function(){Mm.nextTick(kt)}:(Vo=_m(Vo,Hr),Br=function(){Vo(kt)}),Jo=function(e){Ct.head||Br(),Ct.add(e)});var Ct,kt;Lm.exports=Jo});var Dm=s((l6,Fm)=>{"use strict";Fm.exports=function(e,r){try{arguments.length===1?console.error(e):console.error(e,r)}catch{}}});var mr=s((c6,Bm)=>{"use strict";Bm.exports=function(e){try{return{error:!1,value:e()}}catch(r){return{error:!0,value:r}}}});var gr=s((f6,Hm)=>{"use strict";var wM=R();Hm.exports=wM.Promise});var Gr=s((p6,Km)=>{"use strict";var EM=R(),Rt=gr(),TM=N(),PM=oa(),OM=va(),IM=_(),Gm=_o(),CM=J(),Xo=Pr(),Wm=Rt&&Rt.prototype,kM=IM("species"),Zo=!1,Um=TM(EM.PromiseRejectionEvent),RM=PM("Promise",function(){var e=OM(Rt),r=e!==String(Rt);if(!r&&Xo===66||CM&&!(Wm.catch&&Wm.finally))return!0;if(!Xo||Xo<51||!/native code/.test(e)){var t=new Rt(function(a){a(1)}),n=function(a){a(function(){},function(){})},i=t.constructor={};if(i[kM]=n,Zo=t.then(function(){})instanceof n,!Zo)return!0}return!r&&(Gm==="BROWSER"||Gm==="DENO")&&!Um});Km.exports={CONSTRUCTOR:RM,REJECTION_EVENT:Um,SUBCLASSING:Zo}});var Se=s((v6,zm)=>{"use strict";var Vm=F(),_M=TypeError,AM=function(e){var r,t;this.promise=new e(function(n,i){if(r!==void 0||t!==void 0)throw new _M("Bad Promise constructor");r=n,t=i}),this.resolve=Vm(r),this.reject=Vm(t)};zm.exports.f=function(e){return new AM(e)}});var dg=s(()=>{"use strict";var NM=b(),MM=J(),ti=Pt(),Ye=R(),jM=K(),Vr=D(),Ym=Pe(),Qm=vt(),LM=Ie(),$M=Ao(),FM=F(),ri=N(),DM=L(),BM=Qn(),HM=Mo(),rg=Uo().set,is=$m(),GM=Dm(),WM=mr(),UM=Ko(),tg=Ue(),ni=gr(),as=Gr(),ng=Se(),ii="Promise",ig=as.CONSTRUCTOR,KM=as.REJECTION_EVENT,VM=as.SUBCLASSING,es=tg.getterFor(ii),zM=tg.set,Wr=ni&&ni.prototype,yr=ni,Zn=Wr,ag=Ye.TypeError,rs=Ye.document,os=Ye.process,ts=ng.f,YM=ts,QM=!!(rs&&rs.createEvent&&Ye.dispatchEvent),og="unhandledrejection",JM="rejectionhandled",Jm=0,sg=1,XM=2,ss=1,ug=2,ei,Xm,lg,Zm,cg=function(e){var r;return DM(e)&&ri(r=e.then)?r:!1},fg=function(e,r){var t=r.value,n=r.state===sg,i=n?e.ok:e.fail,a=e.resolve,o=e.reject,l=e.domain,u,c,f;try{i?(n||(r.rejection===ug&&e2(r),r.rejection=ss),i===!0?u=t:(l&&l.enter(),u=i(t),l&&(l.exit(),f=!0)),u===e.promise?o(new ag("Promise-chain cycle")):(c=cg(u))?Vr(c,u,a,o):a(u)):o(t)}catch(p){l&&!f&&l.exit(),o(p)}},pg=function(e,r){e.notified||(e.notified=!0,is(function(){for(var t=e.reactions,n;n=t.get();)fg(n,e);e.notified=!1,r&&!e.rejection&&ZM(e)}))},vg=function(e,r,t){var n,i;QM?(n=rs.createEvent("Event"),n.promise=r,n.reason=t,n.initEvent(e,!1,!0),Ye.dispatchEvent(n)):n={promise:r,reason:t},!KM&&(i=Ye["on"+e])?i(n):e===og&&GM("Unhandled promise rejection",t)},ZM=function(e){Vr(rg,Ye,function(){var r=e.facade,t=e.value,n=eg(e),i;if(n&&(i=WM(function(){ti?os.emit("unhandledRejection",t,r):vg(og,r,t)}),e.rejection=ti||eg(e)?ug:ss,i.error))throw i.value})},eg=function(e){return e.rejection!==ss&&!e.parent},e2=function(e){Vr(rg,Ye,function(){var r=e.facade;ti?os.emit("rejectionHandled",r):vg(JM,r,e.value)})},Ur=function(e,r,t){return function(n){e(r,n,t)}},Kr=function(e,r,t){e.done||(e.done=!0,t&&(e=t),e.value=r,e.state=XM,pg(e,!0))},ns=function(e,r,t){if(!e.done){e.done=!0,t&&(e=t);try{if(e.facade===r)throw new ag("Promise can't be resolved itself");var n=cg(r);n?is(function(){var i={done:!1};try{Vr(n,r,Ur(ns,i,e),Ur(Kr,i,e))}catch(a){Kr(i,a,e)}}):(e.value=r,e.state=sg,pg(e,!1))}catch(i){Kr({done:!1},i,e)}}};if(ig&&(yr=function(r){BM(this,Zn),FM(r),Vr(ei,this);var t=es(this);try{r(Ur(ns,t),Ur(Kr,t))}catch(n){Kr(t,n)}},Zn=yr.prototype,ei=function(r){zM(this,{type:ii,done:!1,notified:!1,parent:!1,reactions:new UM,rejection:!1,state:Jm,value:null})},ei.prototype=Ym(Zn,"then",function(r,t){var n=es(this),i=ts(HM(this,yr));return n.parent=!0,i.ok=ri(r)?r:!0,i.fail=ri(t)&&t,i.domain=ti?os.domain:void 0,n.state===Jm?n.reactions.add(i):is(function(){fg(i,n)}),i.promise}),Xm=function(){var e=new ei,r=es(e);this.promise=e,this.resolve=Ur(ns,r),this.reject=Ur(Kr,r)},ng.f=ts=function(e){return e===yr||e===lg?new Xm(e):YM(e)},!MM&&ri(ni)&&Wr!==Object.prototype)){Zm=Wr.then,VM||Ym(Wr,"then",function(r,t){var n=this;return new yr(function(i,a){Vr(Zm,n,i,a)}).then(r,t)},{unsafe:!0});try{delete Wr.constructor}catch{}Qm&&Qm(Wr,Zn)}NM({global:!0,constructor:!0,wrap:!0,forced:ig},{Promise:yr});lg=jM.Promise;LM(yr,ii,!1,!0);$M(ii)});var _t=s((m6,hg)=>{"use strict";var r2=gr(),t2=Wa(),n2=Gr().CONSTRUCTOR;hg.exports=n2||!t2(function(e){r2.all(e).then(void 0,function(){})})});var mg=s(()=>{"use strict";var i2=b(),a2=D(),o2=F(),s2=Se(),u2=mr(),l2=ce(),c2=_t();i2({target:"Promise",stat:!0,forced:c2},{all:function(r){var t=this,n=s2.f(t),i=n.resolve,a=n.reject,o=u2(function(){var l=o2(t.resolve),u=[],c=0,f=1;l2(r,function(p){var v=c++,d=!1;f++,a2(l,t,p).then(function(h){d||(d=!0,u[v]=h,--f||i(u))},a)}),--f||i(u)});return o.error&&a(o.value),n.promise}})});var yg=s(()=>{"use strict";var f2=b(),p2=J(),v2=Gr().CONSTRUCTOR,ls=gr(),d2=G(),h2=N(),m2=Pe(),gg=ls&&ls.prototype;f2({target:"Promise",proto:!0,forced:v2,real:!0},{catch:function(e){return this.then(void 0,e)}});!p2&&h2(ls)&&(us=d2("Promise").prototype.catch,gg.catch!==us&&m2(gg,"catch",us,{unsafe:!0}));var us});var bg=s(()=>{"use strict";var g2=b(),y2=D(),b2=F(),q2=Se(),x2=mr(),S2=ce(),w2=_t();g2({target:"Promise",stat:!0,forced:w2},{race:function(r){var t=this,n=q2.f(t),i=n.reject,a=x2(function(){var o=b2(t.resolve);S2(r,function(l){y2(o,t,l).then(n.resolve,i)})});return a.error&&i(a.value),n.promise}})});var qg=s(()=>{"use strict";var E2=b(),T2=Se(),P2=Gr().CONSTRUCTOR;E2({target:"Promise",stat:!0,forced:P2},{reject:function(r){var t=T2.f(this),n=t.reject;return n(r),t.promise}})});var cs=s((T6,xg)=>{"use strict";var O2=Q(),I2=L(),C2=Se();xg.exports=function(e,r){if(O2(e),I2(r)&&r.constructor===e)return r;var t=C2.f(e),n=t.resolve;return n(r),t.promise}});var Eg=s(()=>{"use strict";var k2=b(),R2=G(),Sg=J(),_2=gr(),wg=Gr().CONSTRUCTOR,A2=cs(),N2=R2("Promise"),M2=Sg&&!wg;k2({target:"Promise",stat:!0,forced:Sg||wg},{resolve:function(r){return A2(M2&&this===N2?_2:this,r)}})});var Tg=s(()=>{"use strict";dg();mg();yg();bg();qg();Eg()});var fs=s(()=>{"use strict";var j2=b(),L2=D(),$2=F(),F2=Se(),D2=mr(),B2=ce(),H2=_t();j2({target:"Promise",stat:!0,forced:H2},{allSettled:function(r){var t=this,n=F2.f(t),i=n.resolve,a=n.reject,o=D2(function(){var l=$2(t.resolve),u=[],c=0,f=1;B2(r,function(p){var v=c++,d=!1;f++,L2(l,t,p).then(function(h){d||(d=!0,u[v]={status:"fulfilled",value:h},--f||i(u))},function(h){d||(d=!0,u[v]={status:"rejected",reason:h},--f||i(u))})}),--f||i(u)});return o.error&&a(o.value),n.promise}})});var ps=s(()=>{"use strict";var G2=b(),W2=D(),U2=F(),K2=G(),V2=Se(),z2=mr(),Y2=ce(),Q2=_t(),Pg="No one promise resolved";G2({target:"Promise",stat:!0,forced:Q2},{any:function(r){var t=this,n=K2("AggregateError"),i=V2.f(t),a=i.resolve,o=i.reject,l=z2(function(){var u=U2(t.resolve),c=[],f=0,p=1,v=!1;Y2(r,function(d){var h=f++,m=!1;p++,W2(u,t,d).then(function(g){m||v||(v=!0,a(g))},function(g){m||v||(m=!0,c[h]=g,--p||o(new n(c,Pg)))})}),--p||o(new n(c,Pg))});return l.error&&o(l.value),i.promise}})});var ds=s(()=>{"use strict";var J2=b(),X2=R(),Z2=Er(),ej=or(),rj=Se(),tj=F(),Ig=mr(),vs=X2.Promise,Og=!1,nj=!vs||!vs.try||Ig(function(){vs.try(function(e){Og=e===8},8)}).error||!Og;J2({target:"Promise",stat:!0,forced:nj},{try:function(e){var r=arguments.length>1?ej(arguments,1):[],t=rj.f(this),n=Ig(function(){return Z2(tj(e),void 0,r)});return(n.error?t.reject:t.resolve)(n.value),t.promise}})});var hs=s(()=>{"use strict";var ij=b(),aj=Se();ij({target:"Promise",stat:!0},{withResolvers:function(){var r=aj.f(this);return{promise:r.promise,resolve:r.resolve,reject:r.reject}}})});var _g=s(()=>{"use strict";var oj=b(),sj=J(),ai=gr(),uj=C(),kg=G(),Rg=N(),lj=Mo(),Cg=cs(),cj=Pe(),gs=ai&&ai.prototype,fj=!!ai&&uj(function(){gs.finally.call({then:function(){}},function(){})});oj({target:"Promise",proto:!0,real:!0,forced:fj},{finally:function(e){var r=lj(this,kg("Promise")),t=Rg(e);return this.then(t?function(n){return Cg(r,e()).then(function(){return n})}:e,t?function(n){return Cg(r,e()).then(function(){throw n})}:e)}});!sj&&Rg(ai)&&(ms=kg("Promise").prototype.finally,gs.finally!==ms&&cj(gs,"finally",ms,{unsafe:!0}));var ms});var Ng=s((D6,Ag)=>{"use strict";Ro();vr();yt();Tg();fs();ps();ds();hs();_g();lr();var pj=K();Ag.exports=pj.Promise});var jg=s((B6,Mg)=>{"use strict";var vj=Ng();dr();Mg.exports=vj});var Lg=s(()=>{"use strict";ds()});var $g=s(()=>{"use strict";hs()});var Dg=s((K6,Fg)=>{"use strict";var dj=jg();Lg();$g();Fg.exports=dj});var Bg=s(()=>{"use strict";Ro()});var Hg=s(()=>{"use strict";fs()});var Gg=s(()=>{"use strict";ps()});var Ug=s((Z6,Wg)=>{"use strict";var hj=Dg();Bg();Hg();Gg();Wg.exports=hj});var zr=s((e8,Kg)=>{"use strict";Kg.exports=Ug()});var Yg=s((a8,zg)=>{"use strict";go();var mj=jr();zg.exports=mj.f("asyncIterator")});var Jg=s((o8,Qg)=>{"use strict";var gj=Yg();Qg.exports=gj});var Zg=s((s8,Xg)=>{"use strict";var yj=Jg();Xg.exports=yj});var ry=s((u8,ey)=>{"use strict";var bj=Zg();ey.exports=bj});var oi=s((l8,ty)=>{"use strict";ty.exports=ry()});var oy=s(()=>{"use strict";var qj=b(),xj=C(),Sj=Z(),ay=pt(),wj=Na(),Ej=xj(function(){ay(1)});qj({target:"Object",stat:!0,forced:Ej,sham:!wj},{getPrototypeOf:function(r){return ay(Sj(r))}})});var uy=s((d8,sy)=>{"use strict";oy();var Tj=K();sy.exports=Tj.Object.getPrototypeOf});var cy=s((h8,ly)=>{"use strict";var Pj=uy();ly.exports=Pj});var py=s((m8,fy)=>{"use strict";var Oj=cy();fy.exports=Oj});var dy=s((g8,vy)=>{"use strict";var Ij=py();vy.exports=Ij});var si=s((y8,hy)=>{"use strict";hy.exports=dy()});var gy=s(()=>{"use strict";var Cj=b(),kj=A(),Rj=Te(),_j=kj([].reverse),my=[1,2];Cj({target:"Array",proto:!0,forced:String(my)===String(my.reverse())},{reverse:function(){return Rj(this)&&(this.length=this.length),_j(this)}})});var by=s((x8,yy)=>{"use strict";gy();var Aj=ae();yy.exports=Aj("Array","reverse")});var xy=s((S8,qy)=>{"use strict";var Nj=B(),Mj=by(),qs=Array.prototype;qy.exports=function(e){var r=e.reverse;return e===qs||Nj(qs,e)&&r===qs.reverse?Mj:r}});var wy=s((w8,Sy)=>{"use strict";var jj=xy();Sy.exports=jj});var Ty=s((E8,Ey)=>{"use strict";var Lj=wy();Ey.exports=Lj});var Oy=s((T8,Py)=>{"use strict";var $j=Ty();Py.exports=$j});var Cy=s((P8,Iy)=>{"use strict";Iy.exports=Oy()});var xs=s((O8,Mt)=>{function Fj(e,r){this.v=e,this.k=r}Mt.exports=Fj,Mt.exports.__esModule=!0,Mt.exports.default=Mt.exports});var ky=s(()=>{"use strict";var Dj=b(),Bj=H(),Hj=Ke();Dj({target:"Object",stat:!0,sham:!Bj},{create:Hj})});var _y=s((k8,Ry)=>{"use strict";ky();var Gj=K(),Wj=Gj.Object;Ry.exports=function(r,t){return Wj.create(r,t)}});var Ny=s((R8,Ay)=>{"use strict";var Uj=_y();Ay.exports=Uj});var jy=s((_8,My)=>{"use strict";var Kj=Ny();My.exports=Kj});var $y=s((A8,Ly)=>{"use strict";var Vj=jy();Ly.exports=Vj});var ui=s((N8,Fy)=>{"use strict";Fy.exports=$y()});var ws=s((M8,Gy)=>{"use strict";var By=A(),zj=F(),Yj=L(),Qj=W(),Dy=or(),Jj=wr(),Hy=Function,Xj=By([].concat),Zj=By([].join),Ss={},eL=function(e,r,t){if(!Qj(Ss,r)){for(var n=[],i=0;i<r;i++)n[i]="a["+i+"]";Ss[r]=Hy("C,a","return new C("+Zj(n,",")+")")}return Ss[r](e,t)};Gy.exports=Jj?Hy.bind:function(r){var t=zj(this),n=t.prototype,i=Dy(arguments,1),a=function(){var l=Xj(i,Dy(arguments));return this instanceof a?eL(t,l.length,l):t.apply(r,l)};return Yj(n)&&(a.prototype=n),a}});var Uy=s(()=>{"use strict";var rL=b(),Wy=ws();rL({target:"Function",proto:!0,forced:Function.bind!==Wy},{bind:Wy})});var Vy=s(($8,Ky)=>{"use strict";Uy();var tL=ae();Ky.exports=tL("Function","bind")});var Yy=s((F8,zy)=>{"use strict";var nL=B(),iL=Vy(),Es=Function.prototype;zy.exports=function(e){var r=e.bind;return e===Es||nL(Es,e)&&r===Es.bind?iL:r}});var Jy=s((D8,Qy)=>{"use strict";var aL=Yy();Qy.exports=aL});var Zy=s((B8,Xy)=>{"use strict";var oL=Jy();Xy.exports=oL});var rb=s((H8,eb)=>{"use strict";var sL=Zy();eb.exports=sL});var jt=s((G8,tb)=>{"use strict";tb.exports=rb()});var nb=s(()=>{"use strict";var uL=b(),lL=vt();uL({target:"Object",stat:!0},{setPrototypeOf:lL})});var ab=s((K8,ib)=>{"use strict";nb();var cL=K();ib.exports=cL.Object.setPrototypeOf});var sb=s((V8,ob)=>{"use strict";var fL=ab();ob.exports=fL});var lb=s((z8,ub)=>{"use strict";var pL=sb();ub.exports=pL});var fb=s((Y8,cb)=>{"use strict";var vL=lb();cb.exports=vL});var li=s((Q8,pb)=>{"use strict";pb.exports=fb()});var db=s(()=>{"use strict";var dL=b(),hL=H(),vb=ee().f;dL({target:"Object",stat:!0,forced:Object.defineProperty!==vb,sham:!hL},{defineProperty:vb})});var gb=s((Z8,mb)=>{"use strict";db();var mL=K(),hb=mL.Object,gL=mb.exports=function(r,t,n){return hb.defineProperty(r,t,n)};hb.defineProperty.sham&&(gL.sham=!0)});var bb=s((eV,yb)=>{"use strict";var yL=gb();yb.exports=yL});var xb=s((rV,qb)=>{"use strict";var bL=bb();qb.exports=bL});var wb=s((tV,Sb)=>{"use strict";var qL=xb();Sb.exports=qL});var Lt=s((nV,Eb)=>{"use strict";Eb.exports=wb()});var Ts=s((iV,Re)=>{var xL=Lt();function ci(e,r,t,n){var i=xL;try{i({},"",{})}catch{i=0}Re.exports=ci=function(o,l,u,c){function f(p,v){ci(o,p,function(d){return this._invoke(p,v,d)})}l?i?i(o,l,{value:u,enumerable:!c,configurable:!c,writable:!c}):o[l]=u:(f("next",0),f("throw",1),f("return",2))},Re.exports.__esModule=!0,Re.exports.default=Re.exports,ci(e,r,t,n)}Re.exports=ci,Re.exports.__esModule=!0,Re.exports.default=Re.exports});var Os=s((aV,_e)=>{var Tb=he(),Ps=ui(),SL=jt(),wL=si(),Pb=li(),we=Ts();function Ob(){var e,r,t=typeof Tb=="function"?Tb:{},n=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function a(d,h,m,g){var q=h&&h.prototype instanceof l?h:l,x=Ps(q.prototype);return we(x,"_invoke",function(k,O,S){var E,w,P,j=0,ye=S||[],I=!1,X={p:0,n:0,v:e,a:be,f:SL(be).call(be,e,4),d:function($,pe){return E=$,w=0,P=e,X.n=pe,o}};function be(Y,$){for(w=Y,P=$,r=0;!I&&j&&!pe&&r<ye.length;r++){var pe,T=ye[r],Sr=X.p,De=T[2];Y>3?(pe=De===$)&&(P=T[(w=T[4])?5:(w=3,3)],T[4]=T[5]=e):T[0]<=Sr&&((pe=Y<2&&Sr<T[1])?(w=0,X.v=$,X.n=T[1]):Sr<De&&(pe=Y<3||T[0]>$||$>De)&&(T[4]=Y,T[5]=$,X.n=De,w=0))}if(pe||Y>1)return o;throw I=!0,$}return function(Y,$,pe){if(j>1)throw TypeError("Generator is already running");for(I&&$===1&&be($,pe),w=$,P=pe;(r=w<2?e:P)||!I;){E||(w?w<3?(w>1&&(X.n=-1),be(w,P)):X.n=P:X.v=P);try{if(j=2,E){if(w||(Y="next"),r=E[Y]){if(!(r=r.call(E,P)))throw TypeError("iterator result is not an object");if(!r.done)return r;P=r.value,w<2&&(w=0)}else w===1&&(r=E.return)&&r.call(E),w<2&&(P=TypeError("The iterator does not provide a '"+Y+"' method"),w=1);E=e}else if((r=(I=X.n<0)?P:k.call(O,X))!==o)break}catch(T){E=e,w=1,P=T}finally{j=1}}return{value:r,done:I}}}(d,m,g),!0),x}var o={};function l(){}function u(){}function c(){}r=wL;var f=[][n]?r(r([][n]())):(we(r={},n,function(){return this}),r),p=c.prototype=l.prototype=Ps(f);function v(d){return Pb?Pb(d,c):(d.__proto__=c,we(d,i,"GeneratorFunction")),d.prototype=Ps(p),d}return u.prototype=c,we(p,"constructor",c),we(c,"constructor",u),u.displayName="GeneratorFunction",we(c,i,"GeneratorFunction"),we(p),we(p,i,"Generator"),we(p,n,function(){return this}),we(p,"toString",function(){return"[object Generator]"}),(_e.exports=Ob=function(){return{w:a,m:v}},_e.exports.__esModule=!0,_e.exports.default=_e.exports)()}_e.exports=Ob,_e.exports.__esModule=!0,_e.exports.default=_e.exports});var ks=s((oV,$t)=>{var EL=he(),TL=oi(),PL=xs(),Is=Ts();function Cs(e,r){function t(i,a,o,l){try{var u=e[i](a),c=u.value;return c instanceof PL?r.resolve(c.v).then(function(f){t("next",f,o,l)},function(f){t("throw",f,o,l)}):r.resolve(c).then(function(f){u.value=f,o(u)},function(f){return t("throw",f,o,l)})}catch(f){l(f)}}var n;this.next||(Is(Cs.prototype),Is(Cs.prototype,typeof EL=="function"&&TL||"@asyncIterator",function(){return this})),Is(this,"_invoke",function(i,a,o){function l(){return new r(function(u,c){t(i,o,u,c)})}return n=n?n.then(l,l):l()},!0)}$t.exports=Cs,$t.exports.__esModule=!0,$t.exports.default=$t.exports});var Rs=s((sV,Ft)=>{var OL=zr(),IL=Os(),CL=ks();function kL(e,r,t,n,i){return new CL(IL().w(e,r,t,n),i||OL)}Ft.exports=kL,Ft.exports.__esModule=!0,Ft.exports.default=Ft.exports});var Ib=s((uV,Dt)=>{var RL=Rs();function _L(e,r,t,n,i){var a=RL(e,r,t,n,i);return a.next().then(function(o){return o.done?o.value:a.next()})}Dt.exports=_L,Dt.exports.__esModule=!0,Dt.exports.default=Dt.exports});var Rb=s((lV,kb)=>{"use strict";var Cb=Ge(),AL=TypeError;kb.exports=function(e,r){if(!delete e[r])throw new AL("Cannot delete property "+Cb(r)+" of "+Cb(e))}});var _b=s(()=>{"use strict";var NL=b(),ML=Z(),jL=ue(),LL=Ar(),$L=Rb(),FL=gt(),DL=[].unshift(0)!==1,BL=function(){try{Object.defineProperty([],"length",{writable:!1}).unshift()}catch(e){return e instanceof TypeError}},HL=DL||!BL();NL({target:"Array",proto:!0,arity:1,forced:HL},{unshift:function(r){var t=ML(this),n=jL(t),i=arguments.length;if(i){FL(n+i);for(var a=n;a--;){var o=a+i;a in t?t[o]=t[a]:$L(t,o)}for(var l=0;l<i;l++)t[l]=arguments[l]}return LL(t,n+i)}})});var Nb=s((pV,Ab)=>{"use strict";_b();var GL=ae();Ab.exports=GL("Array","unshift")});var jb=s((vV,Mb)=>{"use strict";var WL=B(),UL=Nb(),_s=Array.prototype;Mb.exports=function(e){var r=e.unshift;return e===_s||WL(_s,e)&&r===_s.unshift?UL:r}});var $b=s((dV,Lb)=>{"use strict";var KL=jb();Lb.exports=KL});var Db=s((hV,Fb)=>{"use strict";var VL=$b();Fb.exports=VL});var Hb=s((mV,Bb)=>{"use strict";var zL=Db();Bb.exports=zL});var Wb=s((gV,Gb)=>{"use strict";Gb.exports=Hb()});var Ub=s((yV,Bt)=>{var YL=Wb();function QL(e){var r=Object(e),t=[];for(var n in r)YL(t).call(t,n);return function i(){for(;t.length;)if((n=t.pop())in r)return i.value=n,i.done=!1,i;return i.done=!0,i}}Bt.exports=QL,Bt.exports.__esModule=!0,Bt.exports.default=Bt.exports});var Vb=s((bV,Kb)=>{"use strict";vr();yt();lr();bo();var JL=jr();Kb.exports=JL.f("iterator")});var Yb=s((qV,zb)=>{"use strict";var XL=Vb();dr();zb.exports=XL});var Jb=s((xV,Qb)=>{"use strict";var ZL=Yb();Qb.exports=ZL});var Zb=s((SV,Xb)=>{"use strict";var e$=Jb();Xb.exports=e$});var Ht=s((wV,eq)=>{"use strict";eq.exports=Zb()});var rq=s((EV,Ae)=>{var fi=he(),r$=Ht();function As(e){"@babel/helpers - typeof";return Ae.exports=As=typeof fi=="function"&&typeof r$=="symbol"?function(r){return typeof r}:function(r){return r&&typeof fi=="function"&&r.constructor===fi&&r!==fi.prototype?"symbol":typeof r},Ae.exports.__esModule=!0,Ae.exports.default=Ae.exports,As(e)}Ae.exports=As,Ae.exports.__esModule=!0,Ae.exports.default=Ae.exports});var tq=s((TV,Gt)=>{var t$=rq().default,n$=he(),i$=Ht();function a$(e){if(e!=null){var r=e[typeof n$=="function"&&i$||"@@iterator"],t=0;if(r)return r.call(e);if(typeof e.next=="function")return e;if(!isNaN(e.length))return{next:function(){return e&&t>=e.length&&(e=void 0),{value:e&&e[t++],done:!e}}}}throw new TypeError(t$(e)+" is not iterable")}Gt.exports=a$,Gt.exports.__esModule=!0,Gt.exports.default=Gt.exports});var aq=s((PV,Ne)=>{var nq=si(),o$=Cy(),s$=xs(),u$=Os(),l$=Ib(),c$=Rs(),f$=ks(),p$=Ub(),iq=tq();function Ns(){"use strict";var e=u$(),r=e.m(Ns),t=(nq?nq(r):r.__proto__).constructor;function n(o){var l=typeof o=="function"&&o.constructor;return!!l&&(l===t||(l.displayName||l.name)==="GeneratorFunction")}var i={throw:1,return:2,break:3,continue:3};function a(o){var l,u;return function(c){l||(l={stop:function(){return u(c.a,2)},catch:function(){return c.v},abrupt:function(p,v){return u(c.a,i[p],v)},delegateYield:function(p,v,d){return l.resultName=v,u(c.d,iq(p),d)},finish:function(p){return u(c.f,p)}},u=function(p,v,d){c.p=l.prev,c.n=l.next;try{return p(v,d)}finally{l.next=c.n}}),l.resultName&&(l[l.resultName]=c.v,l.resultName=void 0),l.sent=c.v,l.next=c.n;try{return o.call(this,l)}finally{c.p=l.prev,c.n=l.next}}}return(Ne.exports=Ns=function(){return{wrap:function(u,c,f,p){return e.w(a(u),c,f,p&&o$(p).call(p))},isGeneratorFunction:n,mark:e.m,awrap:function(u,c){return new s$(u,c)},AsyncIterator:f$,async:function(u,c,f,p,v){return(n(c)?c$:l$)(a(u),c,f,p,v)},keys:p$,values:iq}},Ne.exports.__esModule=!0,Ne.exports.default=Ne.exports)()}Ne.exports=Ns,Ne.exports.__esModule=!0,Ne.exports.default=Ne.exports});var se=s((OV,oq)=>{var pi=aq()();oq.exports=pi;try{regeneratorRuntime=pi}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=pi:Function("r","regeneratorRuntime = r")(pi)}});var Ms=s((di,uq)=>{"use strict";Object.defineProperty(di,"__esModule",{value:!0});var vi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},sq=function(){function e(r,t){var n=[],i=!0,a=!1,o=void 0;try{for(var l=r[Symbol.iterator](),u;!(i=(u=l.next()).done)&&(n.push(u.value),!(t&&n.length===t));i=!0);}catch(c){a=!0,o=c}finally{try{!i&&l.return&&l.return()}finally{if(a)throw o}}return n}return function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return e(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();di.default=v$;function v$(e,r){if(global.document)return!1;global.document=r.context||function(){for(var n=e;n.parent;)n=n.parent;return n}();var t=Object.getPrototypeOf(global.document);return Object.getOwnPropertyDescriptor(t,"childTags")||Object.defineProperty(t,"childTags",{enumerable:!0,get:function(){return this.children.filter(function(i){return i.type==="tag"||i.type==="script"||i.type==="style"})}}),Object.getOwnPropertyDescriptor(t,"attributes")||Object.defineProperty(t,"attributes",{enumerable:!0,get:function(){var i=this.attribs,a=Object.keys(i),o=a.reduce(function(l,u,c){return l[c]={name:u,value:i[u]},l},{});return Object.defineProperty(o,"length",{enumerable:!1,configurable:!1,value:a.length}),o}}),t.getAttribute||(t.getAttribute=function(n){return this.attribs[n]||null}),t.getElementsByTagName||(t.getElementsByTagName=function(n){var i=[];return Qe(this.childTags,function(a){(a.name===n||n==="*")&&i.push(a)}),i}),t.getElementsByClassName||(t.getElementsByClassName=function(n){var i=n.trim().replace(/\s+/g," ").split(" "),a=[];return Qe([this],function(o){var l=o.attribs.class;l&&i.every(function(u){return l.indexOf(u)>-1})&&a.push(o)}),a}),t.querySelectorAll||(t.querySelectorAll=function(n){var i=this;n=n.replace(/(>)(\S)/g,"$1 $2").trim();var a=d$(n),o=a.shift(),l=a.length;return o(this).filter(function(u){for(var c=0;c<l;){if(u=a[c](u,i),!u)return!1;c+=1}return!0})}),t.contains||(t.contains=function(n){var i=!1;return Qe([this],function(a,o){a===n&&(i=!0,o())}),i}),!0}function d$(e){return e.split(" ").reverse().map(function(r,t){var n=t===0,i=r.split(":"),a=sq(i,2),o=a[0],l=a[1],u=null,c=null;if(function(){switch(!0){case/>/.test(o):c=function(S){return function(E){return E(S.parent)&&S.parent}};break;case/^\./.test(o):var h=o.substr(1).split(".");u=function(S){var E=S.attribs.class;return E&&h.every(function(w){return E.indexOf(w)>-1})},c=function(S,E){return n?S.getElementsByClassName(h.join(" ")):typeof S=="function"?S(u):Wt(S,E,u)};break;case/^\[/.test(o):var m=o.replace(/\[|\]|"/g,"").split("="),g=sq(m,2),q=g[0],x=g[1];u=function(S){var E=Object.keys(S.attribs).indexOf(q)>-1;return!!(E&&(!x||S.attribs[q]===x))},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j){u(j)&&P.push(j)}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)};break;case/^#/.test(o):var k=o.substr(1);u=function(S){return S.attribs.id===k},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j,ye){u(j)&&(P.push(j),ye())}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)};break;case/\*/.test(o):u=function(S){return!0},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j){return P.push(j)}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)};break;default:u=function(S){return S.name===o},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j){u(j)&&P.push(j)}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)}}}(),!l)return c;var f=l.match(/-(child|type)\((\d+)\)$/),p=f[1],v=parseInt(f[2],10)-1,d=function(m){if(m){var g=m.parent.childTags;p==="type"&&(g=g.filter(u));var q=g.findIndex(function(x){return x===m});if(q===v)return!0}return!1};return function(m){var g=c(m);return n?g.reduce(function(q,x){return d(x)&&q.push(x),q},[]):d(g)&&g}})}function Qe(e,r){e.forEach(function(t){var n=!0;r(t,function(){return n=!1}),t.childTags&&n&&Qe(t.childTags,r)})}function Wt(e,r,t){for(;e.parent;){if(e=e.parent,t(e))return e;if(e===r)break}return null}uq.exports=di.default});var mi=s(hi=>{"use strict";Object.defineProperty(hi,"__esModule",{value:!0});hi.convertNodeList=h$;hi.escapeValue=m$;function h$(e){for(var r=e.length,t=new Array(r),n=0;n<r;n++)t[n]=e[n];return t}function m$(e){return e&&e.replace(/['"`\\/:\?&!#$%^()[\]{|}*+;,.<=>@~]/g,"\\$&").replace(/\n/g,"A")}});var yq=s((gi,gq)=>{"use strict";Object.defineProperty(gi,"__esModule",{value:!0});gi.default=g$;var pq=mi(),lq={attribute:function(r){return["style","data-reactid","data-react-checksum"].indexOf(r)>-1}};function g$(e,r){var t=r.root,n=t===void 0?document:t,i=r.skip,a=i===void 0?null:i,o=r.priority,l=o===void 0?["id","class","href","src"]:o,u=r.ignore,c=u===void 0?{}:u,f=[],p=e,v=f.length,d=!1,h=a&&(Array.isArray(a)?a:[a]).map(function(q){return typeof q!="function"?function(x){return x===q}:q}),m=function(x){return a&&h.some(function(k){return k(x)})};for(Object.keys(c).forEach(function(q){q==="class"&&(d=!0);var x=c[q];typeof x!="function"&&(typeof x=="number"&&(x=x.toString()),typeof x=="string"&&(x=new RegExp((0,pq.escapeValue)(x).replace(/\\/g,"\\\\"))),typeof x=="boolean"&&(x=x?/(?:)/:/.^/),c[q]=function(k,O){return x.test(O)})}),d&&function(){var q=c.attribute;c.attribute=function(x,k,O){return c.class(k)||q&&q(x,k,O)}}();p!==n;){if(m(p)!==!0){if(cq(l,p,c,f,n)||fq(p,c,f,n))break;cq(l,p,c,f),f.length===v&&fq(p,c,f),f.length===v&&y$(l,p,c,f)}p=p.parentNode,v=f.length}if(p===n){var g=hq(l,p,c);f.unshift(g)}return f.join(" ")}function cq(e,r,t,n){var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:r.parentNode,a=vq(e,r,t);if(a){var o=i.querySelectorAll(a);if(o.length===1)return n.unshift(a),!0}return!1}function vq(e,r,t){for(var n=r.attributes,i=Object.keys(n).sort(function(m,g){var q=e.indexOf(n[m].name),x=e.indexOf(n[g].name);return x===-1?q===-1?0:-1:q-x}),a=0,o=i.length;a<o;a++){var l=i[a],u=n[l],c=u.name,f=(0,pq.escapeValue)(u.value),p=t[c]||t.attribute,v=lq[c]||lq.attribute;if(!mq(p,c,f,v)){var d="["+c+'="'+f+'"]';if(/\b\d/.test(f)===!1&&(c==="id"&&(d="#"+f),c==="class")){var h=f.trim().replace(/\s+/g,".");d="."+h}return d}}return null}function fq(e,r,t){var n=arguments.length>3&&arguments[3]!==void 0?arguments[3]:e.parentNode,i=dq(e,r);if(i){var a=n.getElementsByTagName(i);if(a.length===1)return t.unshift(i),!0}return!1}function dq(e,r){var t=e.tagName.toLowerCase();return mq(r.tag,null,t)?null:t}function y$(e,r,t,n){for(var i=r.parentNode,a=i.childTags||i.children,o=0,l=a.length;o<l;o++){var u=a[o];if(u===r){var c=hq(e,u,t);if(!c)return console.warn(`
          Element couldn't be matched through strict ignore pattern!
        `,u,t,c);var f="> "+c+":nth-child("+(o+1)+")";return n.unshift(f),!0}}return!1}function hq(e,r,t){var n=vq(e,r,t);return n||(n=dq(r,t)),n}function mq(e,r,t,n){if(!t)return!0;var i=e||n;return i?i(r,t,n):!1}gq.exports=gi.default});var js=s((bi,bq)=>{"use strict";Object.defineProperty(bi,"__esModule",{value:!0});bi.default=w$;var b$=Ms(),q$=S$(b$),x$=mi();function S$(e){return e&&e.__esModule?e:{default:e}}function w$(e,r){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(Array.isArray(r)||(r=r.length?(0,x$.convertNodeList)(r):[r]),!r.length||r.some(function(p){return p.nodeType!==1}))throw new Error('Invalid input - to compare HTMLElements its necessary to provide a reference of the selected node(s)! (missing "elements")');var n=(0,q$.default)(r[0],t),i=e.replace(/> /g,">").split(/\s+(?=(?:(?:[^"]*"){2})*[^"]*$)/);if(i.length<2)return yi("",e,"",r);for(var a=[i.pop()];i.length>1;){var o=i.pop(),l=i.join(" "),u=a.join(" "),c=l+" "+u,f=document.querySelectorAll(c);f.length!==r.length&&a.unshift(yi(l,o,u,r))}return a.unshift(i[0]),i=a,i[0]=yi("",i[0],i.slice(1).join(" "),r),i[i.length-1]=yi(i.slice(0,-1).join(" "),i[i.length-1],"",r),n&&delete global.document,i.join(" ").replace(/>/g,"> ").trim()}function yi(e,r,t,n){if(e.length&&(e=e+" "),t.length&&(t=" "+t),/\[*\]/.test(r)){var i=r.replace(/=.*$/,"]"),a=""+e+i+t,o=document.querySelectorAll(a);if(Yr(o,n))r=i;else for(var l=document.querySelectorAll(""+e+i),u=function(){var O=l[c];if(n.some(function(E){return O.contains(E)})){var S=O.tagName.toLowerCase();return a=""+e+S+t,o=document.querySelectorAll(a),Yr(o,n)&&(r=S),"break"}},c=0,f=l.length;c<f;c++){var a,o,p=u();if(p==="break")break}}if(/>/.test(r)){var v=r.replace(/>/,""),a=""+e+v+t,o=document.querySelectorAll(a);Yr(o,n)&&(r=v)}if(/:nth-child/.test(r)){var d=r.replace(/nth-child/g,"nth-of-type"),a=""+e+d+t,o=document.querySelectorAll(a);Yr(o,n)&&(r=d)}if(/\.\S+\.\S+/.test(r)){for(var h=r.trim().split(".").slice(1).map(function(k){return"."+k}).sort(function(k,O){return k.length-O.length});h.length;){var m=r.replace(h.shift(),"").trim(),a=(""+e+m+t).trim();if(!a.length||a.charAt(0)===">"||a.charAt(a.length-1)===">")break;var o=document.querySelectorAll(a);Yr(o,n)&&(r=m)}if(h=r&&r.match(/\./g),h&&h.length>2)for(var g=document.querySelectorAll(""+e+r),q=function(){var O=g[c];if(n.some(function(E){return O.contains(E)})){var S=O.tagName.toLowerCase();return a=""+e+S+t,o=document.querySelectorAll(a),Yr(o,n)&&(r=S),"break"}},c=0,f=g.length;c<f;c++){var a,o,x=q();if(x==="break")break}}return r}function Yr(e,r){var t=e.length;return t===r.length&&r.every(function(n){for(var i=0;i<t;i++)if(e[i]===n)return!0;return!1})}bq.exports=bi.default});var Ls=s(qi=>{"use strict";Object.defineProperty(qi,"__esModule",{value:!0});qi.getCommonAncestor=E$;qi.getCommonProperties=T$;function E$(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=r.root,n=t===void 0?document:t,i=[];e.forEach(function(p,v){for(var d=[];p!==n;)p=p.parentNode,d.unshift(p);i[v]=d}),i.sort(function(p,v){return p.length-v.length});for(var a=i.shift(),o=null,l=function(){var v=a[u],d=i.some(function(h){return!h.some(function(m){return m===v})});if(d)return"break";o=v},u=0,c=a.length;u<c;u++){var f=l();if(f==="break")break}return o}function T$(e){var r={classes:[],attributes:{},tag:null};return e.forEach(function(t){var n=r.classes,i=r.attributes,a=r.tag;if(n!==void 0){var o=t.getAttribute("class");o?(o=o.trim().split(" "),n.length?(n=n.filter(function(u){return o.some(function(c){return c===u})}),n.length?r.classes=n:delete r.classes):r.classes=o):delete r.classes}if(i!==void 0&&function(){var u=t.attributes,c=Object.keys(u).reduce(function(v,d){var h=u[d],m=h.name;return h&&m!=="class"&&(v[m]=h.value),v},{}),f=Object.keys(c),p=Object.keys(i);f.length?p.length?(i=p.reduce(function(v,d){var h=i[d];return h===c[d]&&(v[d]=h),v},{}),Object.keys(i).length?r.attributes=i:delete r.attributes):r.attributes=c:delete r.attributes}(),a!==void 0){var l=t.tagName.toLowerCase();a?l!==a&&delete r.tag:r.tag=l}}),r}});var Tq=s(Ut=>{"use strict";Object.defineProperty(Ut,"__esModule",{value:!0});var P$=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Ut.getSingleSelector=Fs;Ut.getMultiSelector=Eq;Ut.default=_$;var O$=Ms(),xq=$s(O$),I$=yq(),C$=$s(I$),k$=js(),Sq=$s(k$),qq=mi(),wq=Ls();function $s(e){return e&&e.__esModule?e:{default:e}}function Fs(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(e.nodeType===3&&(e=e.parentNode),e.nodeType!==1)throw new Error('Invalid input - only HTMLElements or representations of them are supported! (not "'+(typeof e>"u"?"undefined":P$(e))+'")');var t=(0,xq.default)(e,r),n=(0,C$.default)(e,r),i=(0,Sq.default)(n,e,r);return t&&delete global.document,i}function Eq(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(Array.isArray(e)||(e=(0,qq.convertNodeList)(e)),e.some(function(c){return c.nodeType!==1}))throw new Error("Invalid input - only an Array of HTMLElements or representations of them is supported!");var t=(0,xq.default)(e[0],r),n=(0,wq.getCommonAncestor)(e,r),i=Fs(n,r),a=R$(e),o=a[0],l=(0,Sq.default)(i+" "+o,e,r),u=(0,qq.convertNodeList)(document.querySelectorAll(l));return e.every(function(c){return u.some(function(f){return f===c})})?(t&&delete global.document,l):console.warn(`
      The selected elements can't be efficiently mapped.
      Its probably best to use multiple single selectors instead!
    `,e)}function R$(e){var r=(0,wq.getCommonProperties)(e),t=r.classes,n=r.attributes,i=r.tag,a=[];if(i&&a.push(i),t){var o=t.map(function(u){return"."+u}).join("");a.push(o)}if(n){var l=Object.keys(n).reduce(function(u,c){return u.push("["+c+'="'+n[c]+'"]'),u},[]).join("");a.push(l)}return a.length,[a.join("")]}function _$(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return e.length&&!e.name?Eq(e,r):Fs(e,r)}});var Iq=s(te=>{"use strict";Object.defineProperty(te,"__esModule",{value:!0});te.default=te.common=te.optimize=te.getMultiSelector=te.getSingleSelector=te.select=void 0;var Ds=Tq();Object.defineProperty(te,"getSingleSelector",{enumerable:!0,get:function(){return Ds.getSingleSelector}});Object.defineProperty(te,"getMultiSelector",{enumerable:!0,get:function(){return Ds.getMultiSelector}});var Pq=Oq(Ds),A$=js(),N$=Oq(A$),M$=Ls(),j$=L$(M$);function L$(e){if(e&&e.__esModule)return e;var r={};if(e!=null)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function Oq(e){return e&&e.__esModule?e:{default:e}}te.select=Pq.default;te.optimize=N$.default;te.common=j$;te.default=Pq.default});var Cq=s(()=>{"use strict";var V$=b(),z$=Te();V$({target:"Array",stat:!0},{isArray:z$})});var Rq=s((WV,kq)=>{"use strict";Cq();var Y$=K();kq.exports=Y$.Array.isArray});var Aq=s((UV,_q)=>{"use strict";var Q$=Rq();_q.exports=Q$});var Mq=s((KV,Nq)=>{"use strict";var J$=Aq();Nq.exports=J$});var Lq=s((VV,jq)=>{"use strict";var X$=Mq();jq.exports=X$});var Bs=s((zV,$q)=>{"use strict";$q.exports=Lq()});var Bq=s(()=>{"use strict";var Z$=b(),eF=Z(),rF=ue(),tF=Ar(),nF=gt(),iF=C(),aF=iF(function(){return[].push.call({length:4294967296},1)!==4294967297}),oF=function(){try{Object.defineProperty([],"length",{writable:!1}).push()}catch(e){return e instanceof TypeError}},sF=aF||!oF();Z$({target:"Array",proto:!0,arity:1,forced:sF},{push:function(r){var t=eF(this),n=rF(t),i=arguments.length;nF(n+i);for(var a=0;a<i;a++)t[n]=arguments[a],n++;return tF(t,n),n}})});var Gq=s((XV,Hq)=>{"use strict";Bq();var uF=ae();Hq.exports=uF("Array","push")});var Uq=s((ZV,Wq)=>{"use strict";var lF=B(),cF=Gq(),Hs=Array.prototype;Wq.exports=function(e){var r=e.push;return e===Hs||lF(Hs,e)&&r===Hs.push?cF:r}});var Vq=s((e9,Kq)=>{"use strict";var fF=Uq();Kq.exports=fF});var Yq=s((r9,zq)=>{"use strict";var pF=Vq();zq.exports=pF});var Jq=s((t9,Qq)=>{"use strict";var vF=Yq();Qq.exports=vF});var Gs=s((n9,Xq)=>{"use strict";Xq.exports=Jq()});var mx=s(()=>{"use strict";var dF=b(),hF=qt().map,mF=lt(),gF=mF("map");dF({target:"Array",proto:!0,forced:!gF},{map:function(r){return hF(this,r,arguments.length>1?arguments[1]:void 0)}})});var yx=s((I9,gx)=>{"use strict";mx();var yF=ae();gx.exports=yF("Array","map")});var qx=s((C9,bx)=>{"use strict";var bF=B(),qF=yx(),Ws=Array.prototype;bx.exports=function(e){var r=e.map;return e===Ws||bF(Ws,e)&&r===Ws.map?qF:r}});var Sx=s((k9,xx)=>{"use strict";var xF=qx();xx.exports=xF});var Ex=s((R9,wx)=>{"use strict";var SF=Sx();wx.exports=SF});var Px=s((_9,Tx)=>{"use strict";var wF=Ex();Tx.exports=wF});var Ix=s((A9,Ox)=>{"use strict";Ox.exports=Px()});var kx=s((N9,Cx)=>{Cx.exports=Ix()});var _x=s((M9,Rx)=>{Rx.exports=zr()});var Lx=s((j9,jx)=>{"use strict";var EF=F(),TF=Z(),PF=an(),OF=ue(),Ax=TypeError,Nx="Reduce of empty array with no initial value",Mx=function(e){return function(r,t,n,i){var a=TF(r),o=PF(a),l=OF(a);if(EF(t),l===0&&n<2)throw new Ax(Nx);var u=e?l-1:0,c=e?-1:1;if(n<2)for(;;){if(u in o){i=o[u],u+=c;break}if(u+=c,e?u<0:l<=u)throw new Ax(Nx)}for(;e?u>=0:l>u;u+=c)u in o&&(i=t(i,o[u],u,a));return i}};jx.exports={left:Mx(!1),right:Mx(!0)}});var Us=s((L9,$x)=>{"use strict";var IF=C();$x.exports=function(e,r){var t=[][e];return!!t&&IF(function(){t.call(null,r||function(){return 1},1)})}});var Dx=s(()=>{"use strict";var CF=b(),kF=Lx().left,RF=Us(),Fx=Pr(),_F=Pt(),AF=!_F&&Fx>79&&Fx<83,NF=AF||!RF("reduce");CF({target:"Array",proto:!0,forced:NF},{reduce:function(r){var t=arguments.length;return kF(this,r,t,t>1?arguments[1]:void 0)}})});var Hx=s((D9,Bx)=>{"use strict";Dx();var MF=ae();Bx.exports=MF("Array","reduce")});var Wx=s((B9,Gx)=>{"use strict";var jF=B(),LF=Hx(),Ks=Array.prototype;Gx.exports=function(e){var r=e.reduce;return e===Ks||jF(Ks,e)&&r===Ks.reduce?LF:r}});var Kx=s((H9,Ux)=>{"use strict";var $F=Wx();Ux.exports=$F});var zx=s((G9,Vx)=>{"use strict";var FF=Kx();Vx.exports=FF});var Qx=s((W9,Yx)=>{"use strict";var DF=zx();Yx.exports=DF});var Xx=s((U9,Jx)=>{"use strict";Jx.exports=Qx()});var eS=s((K9,Zx)=>{Zx.exports=Xx()});var nS=s((V9,tS)=>{"use strict";var BF=Te(),HF=ue(),GF=gt(),WF=V(),UF=_r(),rS=function(e,r,t,n,i,a,o,l){for(var u=i,c=0,f=o?WF(o,l):!1,p,v;c<n;)c in t&&(p=f?f(t[c],c,r):t[c],a>0&&BF(p)?(v=HF(p),u=rS(e,r,p,v,u,a-1)-1):(GF(u+1),UF(e,u,p)),u++),c++;return u};tS.exports=rS});var iS=s(()=>{"use strict";var KF=b(),VF=nS(),zF=F(),YF=Z(),QF=ue(),JF=On();KF({target:"Array",proto:!0},{flatMap:function(r){var t=YF(this),n=QF(t),i;return zF(r),i=JF(t,0),VF(i,t,t,n,0,1,r,arguments.length>1?arguments[1]:void 0),i}})});var aS=s(()=>{"use strict";var XF=xo();XF("flatMap")});var sS=s((X9,oS)=>{"use strict";iS();aS();var ZF=ae();oS.exports=ZF("Array","flatMap")});var lS=s((Z9,uS)=>{"use strict";var eD=B(),rD=sS(),Vs=Array.prototype;uS.exports=function(e){var r=e.flatMap;return e===Vs||eD(Vs,e)&&r===Vs.flatMap?rD:r}});var fS=s((ez,cS)=>{"use strict";var tD=lS();cS.exports=tD});var vS=s((rz,pS)=>{"use strict";var nD=fS();pS.exports=nD});var hS=s((tz,dS)=>{"use strict";var iD=vS();dS.exports=iD});var gS=s((nz,mS)=>{"use strict";mS.exports=hS()});var bS=s((iz,yS)=>{yS.exports=gS()});var xS=s((az,qS)=>{"use strict";Ua();var aD=ae();qS.exports=aD("Array","concat")});var wS=s((oz,SS)=>{"use strict";var oD=B(),sD=xS(),zs=Array.prototype;SS.exports=function(e){var r=e.concat;return e===zs||oD(zs,e)&&r===zs.concat?sD:r}});var TS=s((sz,ES)=>{"use strict";var uD=wS();ES.exports=uD});var OS=s((uz,PS)=>{"use strict";var lD=TS();PS.exports=lD});var CS=s((lz,IS)=>{"use strict";var cD=OS();IS.exports=cD});var RS=s((cz,kS)=>{"use strict";kS.exports=CS()});var Ys=s((fz,_S)=>{_S.exports=RS()});var MS=s(()=>{});var LS=s((Nz,jS)=>{"use strict";MS();qo();var bD=jr();jS.exports=bD.f("toPrimitive")});var FS=s((Mz,$S)=>{"use strict";var qD=LS();$S.exports=qD});var BS=s((jz,DS)=>{"use strict";var xD=FS();DS.exports=xD});var GS=s((Lz,HS)=>{"use strict";var SD=BS();HS.exports=SD});var US=s(($z,WS)=>{"use strict";WS.exports=GS()});var ew=s((aY,ZS)=>{"use strict";var ED=L(),TD=qe(),PD=_(),OD=PD("match");ZS.exports=function(e){var r;return ED(e)&&((r=e[OD])!==void 0?!!r:TD(e)==="RegExp")}});var tw=s((oY,rw)=>{"use strict";var ID=ew(),CD=TypeError;rw.exports=function(e){if(ID(e))throw new CD("The method doesn't accept regular expressions");return e}});var iw=s((sY,nw)=>{"use strict";var kD=_(),RD=kD("match");nw.exports=function(e){var r=/./;try{"/./"[e](r)}catch{try{return r[RD]=!1,"/./"[e](r)}catch{}}return!1}});var sw=s(()=>{"use strict";var _D=b(),AD=rt(),ND=nt().f,MD=ma(),aw=We(),jD=tw(),LD=nr(),$D=iw(),FD=J(),DD=AD("".slice),BD=Math.min,ow=$D("startsWith"),HD=!FD&&!ow&&!!function(){var e=ND(String.prototype,"startsWith");return e&&!e.writable}();_D({target:"String",proto:!0,forced:!HD&&!ow},{startsWith:function(r){var t=aw(LD(this));jD(r);var n=MD(BD(arguments.length>1?arguments[1]:void 0,t.length)),i=aw(r);return DD(t,n,n+i.length)===i}})});var lw=s((cY,uw)=>{"use strict";sw();var GD=ae();uw.exports=GD("String","startsWith")});var fw=s((fY,cw)=>{"use strict";var WD=B(),UD=lw(),Zs=String.prototype;cw.exports=function(e){var r=e.startsWith;return typeof e=="string"||e===Zs||WD(Zs,e)&&r===Zs.startsWith?UD:r}});var vw=s((pY,pw)=>{"use strict";var KD=fw();pw.exports=KD});var hw=s((vY,dw)=>{"use strict";var VD=vw();dw.exports=VD});var gw=s((dY,mw)=>{"use strict";var zD=hw();mw.exports=zD});var bw=s((hY,yw)=>{"use strict";yw.exports=gw()});var xw=s((mY,qw)=>{qw.exports=bw()});var Sw=s(()=>{"use strict";var YD=b(),QD=qt().filter,JD=lt(),XD=JD("filter");YD({target:"Array",proto:!0,forced:!XD},{filter:function(r){return QD(this,r,arguments.length>1?arguments[1]:void 0)}})});var Ew=s((bY,ww)=>{"use strict";Sw();var ZD=ae();ww.exports=ZD("Array","filter")});var Pw=s((qY,Tw)=>{"use strict";var eB=B(),rB=Ew(),eu=Array.prototype;Tw.exports=function(e){var r=e.filter;return e===eu||eB(eu,e)&&r===eu.filter?rB:r}});var Iw=s((xY,Ow)=>{"use strict";var tB=Pw();Ow.exports=tB});var kw=s((SY,Cw)=>{"use strict";var nB=Iw();Cw.exports=nB});var _w=s((wY,Rw)=>{"use strict";var iB=kw();Rw.exports=iB});var Nw=s((EY,Aw)=>{"use strict";Aw.exports=_w()});var jw=s((TY,Mw)=>{Mw.exports=Nw()});var tE=s(()=>{"use strict";var sB=b(),uB=G(),ou=Er(),lB=ws(),Qw=No(),cB=Q(),Jw=L(),fB=Ke(),Zw=C(),su=uB("Reflect","construct"),pB=Object.prototype,vB=[].push,eE=Zw(function(){function e(){}return!(su(function(){},[],e)instanceof e)}),rE=!Zw(function(){su(function(){})}),Xw=eE||rE;sB({target:"Reflect",stat:!0,forced:Xw,sham:Xw},{construct:function(r,t){Qw(r),cB(t);var n=arguments.length<3?r:Qw(arguments[2]);if(rE&&!eE)return su(r,t,n);if(r===n){switch(t.length){case 0:return new r;case 1:return new r(t[0]);case 2:return new r(t[0],t[1]);case 3:return new r(t[0],t[1],t[2]);case 4:return new r(t[0],t[1],t[2],t[3])}var i=[null];return ou(vB,i,t),new(ou(lB,r,i))}var a=n.prototype,o=fB(Jw(a)?a:pB),l=ou(r,o,t);return Jw(l)?l:o}})});var iE=s((a7,nE)=>{"use strict";tE();var dB=K();nE.exports=dB.Reflect.construct});var oE=s((o7,aE)=>{"use strict";var hB=iE();aE.exports=hB});var uE=s((s7,sE)=>{"use strict";var mB=oE();sE.exports=mB});var cE=s((u7,lE)=>{"use strict";var gB=uE();lE.exports=gB});var Ii=s((l7,fE)=>{"use strict";fE.exports=cE()});var vE=s((c7,pE)=>{pE.exports=Ii()});var SE=s((b7,xE)=>{"use strict";var yB=C();xE.exports=yB(function(){if(typeof ArrayBuffer=="function"){var e=new ArrayBuffer(8);Object.isExtensible(e)&&Object.defineProperty(e,"a",{value:8})}})});var TE=s((q7,EE)=>{"use strict";var bB=C(),qB=L(),xB=qe(),wE=SE(),Ci=Object.isExtensible,SB=bB(function(){Ci(1)});EE.exports=SB||wE?function(r){return!qB(r)||wE&&xB(r)==="ArrayBuffer"?!1:Ci?Ci(r):!0}:Ci});var OE=s((x7,PE)=>{"use strict";var wB=C();PE.exports=!wB(function(){return Object.isExtensible(Object.preventExtensions({}))})});var du=s((S7,kE)=>{"use strict";var EB=b(),TB=A(),PB=Mr(),OB=L(),fu=W(),IB=ee().f,IE=bt(),CB=Ka(),pu=TE(),kB=Ir(),RB=OE(),CE=!1,$e=kB("meta"),_B=0,vu=function(e){IB(e,$e,{value:{objectID:"O"+_B++,weakData:{}}})},AB=function(e,r){if(!OB(e))return typeof e=="symbol"?e:(typeof e=="string"?"S":"P")+e;if(!fu(e,$e)){if(!pu(e))return"F";if(!r)return"E";vu(e)}return e[$e].objectID},NB=function(e,r){if(!fu(e,$e)){if(!pu(e))return!0;if(!r)return!1;vu(e)}return e[$e].weakData},MB=function(e){return RB&&CE&&pu(e)&&!fu(e,$e)&&vu(e),e},jB=function(){LB.enable=function(){},CE=!0;var e=IE.f,r=TB([].splice),t={};t[$e]=1,e(t).length&&(IE.f=function(n){for(var i=e(n),a=0,o=i.length;a<o;a++)if(i[a]===$e){r(i,a,1);break}return i},EB({target:"Object",stat:!0,forced:!0},{getOwnPropertyNames:CB.f}))},LB=kE.exports={enable:jB,fastKey:AB,getWeakData:NB,onFreeze:MB};PB[$e]=!0});var AE=s((w7,_E)=>{"use strict";var $B=b(),FB=R(),DB=du(),BB=C(),HB=xe(),GB=ce(),WB=Qn(),UB=N(),KB=L(),VB=tr(),zB=Ie(),YB=ee().f,QB=qt().forEach,JB=H(),RE=Ue(),XB=RE.set,ZB=RE.getterFor;_E.exports=function(e,r,t){var n=e.indexOf("Map")!==-1,i=e.indexOf("Weak")!==-1,a=n?"set":"add",o=FB[e],l=o&&o.prototype,u={},c;if(!JB||!UB(o)||!(i||l.forEach&&!BB(function(){new o().entries().next()})))c=t.getConstructor(r,e,n,a),DB.enable();else{c=r(function(v,d){XB(WB(v,f),{type:e,collection:new o}),VB(d)||GB(d,v[a],{that:v,AS_ENTRIES:n})});var f=c.prototype,p=ZB(e);QB(["add","clear","delete","forEach","get","has","set","keys","values","entries"],function(v){var d=v==="add"||v==="set";v in l&&!(i&&v==="clear")&&HB(f,v,function(h,m){var g=p(this).collection;if(!d&&i&&!KB(h))return v==="get"?void 0:!1;var q=g[v](h===0?0:h,m);return d?this:q})}),i||YB(f,"size",{configurable:!0,get:function(){return p(this).collection.size}})}return zB(c,e,!1,!0),u[e]=c,$B({global:!0,forced:!0},u),i||t.setStrong(c,e,n),c}});var ME=s((E7,NE)=>{"use strict";var eH=Pe();NE.exports=function(e,r,t){for(var n in r)t&&t.unsafe&&e[n]?e[n]=r[n]:eH(e,n,r[n],t);return e}});var HE=s((T7,BE)=>{"use strict";var jE=Ke(),rH=Cn(),LE=ME(),tH=V(),nH=Qn(),iH=tr(),aH=ce(),oH=Sn(),ki=wn(),sH=Ao(),Jt=H(),$E=du().fastKey,DE=Ue(),FE=DE.set,hu=DE.getterFor;BE.exports={getConstructor:function(e,r,t,n){var i=e(function(c,f){nH(c,a),FE(c,{type:r,index:jE(null),first:null,last:null,size:0}),Jt||(c.size=0),iH(f)||aH(f,c[n],{that:c,AS_ENTRIES:t})}),a=i.prototype,o=hu(r),l=function(c,f,p){var v=o(c),d=u(c,f),h,m;return d?d.value=p:(v.last=d={index:m=$E(f,!0),key:f,value:p,previous:h=v.last,next:null,removed:!1},v.first||(v.first=d),h&&(h.next=d),Jt?v.size++:c.size++,m!=="F"&&(v.index[m]=d)),c},u=function(c,f){var p=o(c),v=$E(f),d;if(v!=="F")return p.index[v];for(d=p.first;d;d=d.next)if(d.key===f)return d};return LE(a,{clear:function(){for(var f=this,p=o(f),v=p.first;v;)v.removed=!0,v.previous&&(v.previous=v.previous.next=null),v=v.next;p.first=p.last=null,p.index=jE(null),Jt?p.size=0:f.size=0},delete:function(c){var f=this,p=o(f),v=u(f,c);if(v){var d=v.next,h=v.previous;delete p.index[v.index],v.removed=!0,h&&(h.next=d),d&&(d.previous=h),p.first===v&&(p.first=d),p.last===v&&(p.last=h),Jt?p.size--:f.size--}return!!v},forEach:function(f){for(var p=o(this),v=tH(f,arguments.length>1?arguments[1]:void 0),d;d=d?d.next:p.first;)for(v(d.value,d.key,this);d&&d.removed;)d=d.previous},has:function(f){return!!u(this,f)}}),LE(a,t?{get:function(f){var p=u(this,f);return p&&p.value},set:function(f,p){return l(this,f===0?0:f,p)}}:{add:function(f){return l(this,f=f===0?0:f,f)}}),Jt&&rH(a,"size",{configurable:!0,get:function(){return o(this).size}}),i},setStrong:function(e,r,t){var n=r+" Iterator",i=hu(r),a=hu(n);oH(e,r,function(o,l){FE(this,{type:n,target:o,state:i(o),kind:l,last:null})},function(){for(var o=a(this),l=o.kind,u=o.last;u&&u.removed;)u=u.previous;return!o.target||!(o.last=u=u?u.next:o.state.first)?(o.target=null,ki(void 0,!0)):ki(l==="keys"?u.key:l==="values"?u.value:[u.key,u.value],!1)},t?"entries":"values",!t,!0),sH(r)}}});var GE=s(()=>{"use strict";var uH=AE(),lH=HE();uH("Map",function(e){return function(){return e(this,arguments.length?arguments[0]:void 0)}},lH)});var WE=s(()=>{"use strict";GE()});var KE=s((k7,UE)=>{"use strict";UE.exports=function(e,r){return r===1?function(t,n){return t[e](n)}:function(t,n,i){return t[e](n,i)}}});var ie=s((R7,zE)=>{"use strict";var cH=G(),Ri=KE(),VE=cH("Map");zE.exports={Map:VE,set:Ri("set",2),get:Ri("get",1),has:Ri("has",1),remove:Ri("delete",1),proto:VE.prototype}});var mu=s(()=>{"use strict";var fH=b(),pH=A(),vH=F(),dH=nr(),hH=ce(),_i=ie(),YE=J(),mH=C(),QE=_i.Map,gH=_i.has,yH=_i.get,bH=_i.set,qH=pH([].push),xH=YE||mH(function(){return QE.groupBy("ab",function(e){return e}).get("a").length!==1});fH({target:"Map",stat:!0,forced:YE||xH},{groupBy:function(r,t){dH(r),vH(t);var n=new QE,i=0;return hH(r,function(a){var o=t(a,i++);gH(n,o)?qH(yH(n,o),a):bH(n,o,[a])}),n}})});var z=s((N7,JE)=>{"use strict";var SH=Ge(),wH=TypeError;JE.exports=function(e){if(typeof e=="object"&&"size"in e&&"has"in e&&"get"in e&&"set"in e&&"delete"in e&&"entries"in e)return e;throw new wH(SH(e)+" is not a map")}});var yu=s(()=>{"use strict";var EH=b(),TH=z(),gu=ie(),PH=J(),OH=gu.get,IH=gu.has,CH=gu.set;EH({target:"Map",proto:!0,real:!0,forced:PH},{getOrInsert:function(r,t){return IH(TH(this),r)?OH(this,r):(CH(this,r,t),t)}})});var qu=s(()=>{"use strict";var kH=b(),RH=F(),_H=z(),bu=ie(),AH=J(),NH=bu.get,MH=bu.has,jH=bu.set;kH({target:"Map",proto:!0,real:!0,forced:AH},{getOrInsertComputed:function(r,t){if(_H(this),RH(t),MH(this,r))return NH(this,r);r===0&&1/r===-1/0&&(r=0);var n=t(r);return jH(this,r,n),n}})});var ZE=s((F7,XE)=>{"use strict";vr();WE();mu();yu();qu();yt();lr();var LH=K();XE.exports=LH.Map});var rT=s((D7,eT)=>{"use strict";var $H=ZE();dr();eT.exports=$H});var xu=s(()=>{"use strict";yu()});var Su=s(()=>{"use strict";qu()});var tT=s(()=>{"use strict";mu()});var iT=s((V7,nT)=>{"use strict";var FH=rT();xu();Su();tT();nT.exports=FH});var oT=s((z7,aT)=>{"use strict";var DH=V(),BH=Q(),HH=Z(),GH=ce();aT.exports=function(e,r,t){return function(i){var a=HH(i),o=arguments.length,l=o>1?arguments[1]:void 0,u=l!==void 0,c=u?DH(l,o>2?arguments[2]:void 0):void 0,f=new e,p=0;return GH(a,function(v){var d=u?c(v,p++):v;t?r(f,BH(d)[0],d[1]):r(f,d)}),f}}});var uT=s(()=>{"use strict";var WH=b(),sT=ie(),UH=oT();WH({target:"Map",stat:!0,forced:!0},{from:UH(sT.Map,sT.set,!0)})});var cT=s((J7,lT)=>{"use strict";var KH=Q();lT.exports=function(e,r,t){return function(){for(var i=new e,a=arguments.length,o=0;o<a;o++){var l=arguments[o];t?r(i,KH(l)[0],l[1]):r(i,l)}return i}}});var pT=s(()=>{"use strict";var VH=b(),fT=ie(),zH=cT();VH({target:"Map",stat:!0,forced:!0},{of:zH(fT.Map,fT.set,!0)})});var dT=s(()=>{"use strict";var YH=b(),QH=D(),JH=ce(),XH=N(),vT=F(),ZH=ie().Map;YH({target:"Map",stat:!0,forced:!0},{keyBy:function(r,t){var n=XH(this)?this:ZH,i=new n;vT(t);var a=vT(i.set);return JH(r,function(o){QH(a,i,t(o),o)}),i}})});var hT=s(()=>{"use strict";var e3=b(),r3=z(),t3=ie().remove;e3({target:"Map",proto:!0,real:!0,forced:!0},{deleteAll:function(){for(var r=r3(this),t=!0,n,i=0,a=arguments.length;i<a;i++)n=t3(r,arguments[i]),t=t&&n;return!!t}})});var gT=s(()=>{"use strict";var n3=b(),i3=z(),wu=ie(),a3=wu.get,o3=wu.has,mT=wu.set;n3({target:"Map",proto:!0,real:!0,forced:!0},{emplace:function(r,t){var n=i3(this),i,a;return o3(n,r)?(i=a3(n,r),"update"in t&&(i=t.update(i,r,n),mT(n,r,i)),i):(a=t.insert(r,n),mT(n,r,a),a)}})});var bT=s((oQ,yT)=>{"use strict";var s3=D();yT.exports=function(e,r,t){for(var n=t?e:e.iterator,i=e.next,a,o;!(a=s3(i,n)).done;)if(o=r(a.value),o!==void 0)return o}});var ge=s((sQ,qT)=>{"use strict";var u3=bT();qT.exports=function(e,r,t){return t?u3(e.entries(),function(n){return r(n[1],n[0])},!0):e.forEach(r)}});var xT=s(()=>{"use strict";var l3=b(),c3=V(),f3=z(),p3=ge();l3({target:"Map",proto:!0,real:!0,forced:!0},{every:function(r){var t=f3(this),n=c3(r,arguments.length>1?arguments[1]:void 0);return p3(t,function(i,a){if(!n(i,a,t))return!1},!0)!==!1}})});var wT=s(()=>{"use strict";var v3=b(),d3=V(),h3=z(),ST=ie(),m3=ge(),g3=ST.Map,y3=ST.set;v3({target:"Map",proto:!0,real:!0,forced:!0},{filter:function(r){var t=h3(this),n=d3(r,arguments.length>1?arguments[1]:void 0),i=new g3;return m3(t,function(a,o){n(a,o,t)&&y3(i,o,a)}),i}})});var ET=s(()=>{"use strict";var b3=b(),q3=V(),x3=z(),S3=ge();b3({target:"Map",proto:!0,real:!0,forced:!0},{find:function(r){var t=x3(this),n=q3(r,arguments.length>1?arguments[1]:void 0),i=S3(t,function(a,o){if(n(a,o,t))return{value:a}},!0);return i&&i.value}})});var TT=s(()=>{"use strict";var w3=b(),E3=V(),T3=z(),P3=ge();w3({target:"Map",proto:!0,real:!0,forced:!0},{findKey:function(r){var t=T3(this),n=E3(r,arguments.length>1?arguments[1]:void 0),i=P3(t,function(a,o){if(n(a,o,t))return{key:o}},!0);return i&&i.key}})});var OT=s((mQ,PT)=>{"use strict";PT.exports=function(e,r){return e===r||e!==e&&r!==r}});var IT=s(()=>{"use strict";var O3=b(),I3=OT(),C3=z(),k3=ge();O3({target:"Map",proto:!0,real:!0,forced:!0},{includes:function(r){return k3(C3(this),function(t){if(I3(t,r))return!0},!0)===!0}})});var CT=s(()=>{"use strict";var R3=b(),_3=z(),A3=ge();R3({target:"Map",proto:!0,real:!0,forced:!0},{keyOf:function(r){var t=A3(_3(this),function(n,i){if(n===r)return{key:i}},!0);return t&&t.key}})});var RT=s(()=>{"use strict";var N3=b(),M3=V(),j3=z(),kT=ie(),L3=ge(),$3=kT.Map,F3=kT.set;N3({target:"Map",proto:!0,real:!0,forced:!0},{mapKeys:function(r){var t=j3(this),n=M3(r,arguments.length>1?arguments[1]:void 0),i=new $3;return L3(t,function(a,o){F3(i,n(a,o,t),a)}),i}})});var AT=s(()=>{"use strict";var D3=b(),B3=V(),H3=z(),_T=ie(),G3=ge(),W3=_T.Map,U3=_T.set;D3({target:"Map",proto:!0,real:!0,forced:!0},{mapValues:function(r){var t=H3(this),n=B3(r,arguments.length>1?arguments[1]:void 0),i=new W3;return G3(t,function(a,o){U3(i,o,n(a,o,t))}),i}})});var NT=s(()=>{"use strict";var K3=b(),V3=z(),z3=ce(),Y3=ie().set;K3({target:"Map",proto:!0,real:!0,arity:1,forced:!0},{merge:function(r){for(var t=V3(this),n=arguments.length,i=0;i<n;)z3(arguments[i++],function(a,o){Y3(t,a,o)},{AS_ENTRIES:!0});return t}})});var MT=s(()=>{"use strict";var Q3=b(),J3=F(),X3=z(),Z3=ge(),e4=TypeError;Q3({target:"Map",proto:!0,real:!0,forced:!0},{reduce:function(r){var t=X3(this),n=arguments.length<2,i=n?void 0:arguments[1];if(J3(r),Z3(t,function(a,o){n?(n=!1,i=a):i=r(i,a,o,t)}),n)throw new e4("Reduce of empty map with no initial value");return i}})});var jT=s(()=>{"use strict";var r4=b(),t4=V(),n4=z(),i4=ge();r4({target:"Map",proto:!0,real:!0,forced:!0},{some:function(r){var t=n4(this),n=t4(r,arguments.length>1?arguments[1]:void 0);return i4(t,function(i,a){if(n(i,a,t))return!0},!0)===!0}})});var $T=s(()=>{"use strict";var a4=b(),LT=F(),o4=z(),Eu=ie(),s4=TypeError,u4=Eu.get,l4=Eu.has,c4=Eu.set;a4({target:"Map",proto:!0,real:!0,forced:!0},{update:function(r,t){var n=o4(this),i=arguments.length;LT(t);var a=l4(n,r);if(!a&&i<3)throw new s4("Updating absent value");var o=a?u4(n,r):LT(i>2?arguments[2]:void 0)(r,n);return c4(n,r,t(o,r,n)),n}})});var Pu=s((AQ,FT)=>{"use strict";var Ai=D(),Tu=F(),Ni=N(),f4=Q(),p4=TypeError;FT.exports=function(r,t){var n=f4(this),i=Tu(n.get),a=Tu(n.has),o=Tu(n.set),l=arguments.length>2?arguments[2]:void 0,u;if(!Ni(t)&&!Ni(l))throw new p4("At least one callback required");return Ai(a,n,r)?(u=Ai(i,n,r),Ni(t)&&(u=t(u),Ai(o,n,r,u))):Ni(l)&&(u=l(),Ai(o,n,r,u)),u}});var DT=s(()=>{"use strict";var v4=b(),d4=Pu();v4({target:"Map",proto:!0,real:!0,forced:!0},{upsert:d4})});var BT=s(()=>{"use strict";var h4=b(),m4=Pu();h4({target:"Map",proto:!0,real:!0,name:"upsert",forced:!0},{updateOrInsert:m4})});var GT=s(($Q,HT)=>{"use strict";var g4=iT();uT();pT();dT();hT();gT();xT();wT();ET();TT();IT();xu();Su();CT();RT();AT();NT();MT();jT();$T();DT();BT();HT.exports=g4});var UT=s((FQ,WT)=>{"use strict";WT.exports=GT()});var VT=s(()=>{"use strict";var y4=b(),b4=rt(),q4=Pa().indexOf,x4=Us(),Ou=b4([].indexOf),KT=!!Ou&&1/Ou([1],1,-0)<0,S4=KT||!x4("indexOf");y4({target:"Array",proto:!0,forced:S4},{indexOf:function(r){var t=arguments.length>1?arguments[1]:void 0;return KT?Ou(this,r,t)||0:q4(this,r,t)}})});var YT=s((HQ,zT)=>{"use strict";VT();var w4=ae();zT.exports=w4("Array","indexOf")});var JT=s((GQ,QT)=>{"use strict";var E4=B(),T4=YT(),Iu=Array.prototype;QT.exports=function(e){var r=e.indexOf;return e===Iu||E4(Iu,e)&&r===Iu.indexOf?T4:r}});var ZT=s((WQ,XT)=>{"use strict";var P4=JT();XT.exports=P4});var rP=s((UQ,eP)=>{"use strict";var O4=ZT();eP.exports=O4});var nP=s((KQ,tP)=>{"use strict";var I4=rP();tP.exports=I4});var aP=s((VQ,iP)=>{"use strict";iP.exports=nP()});var wP=s(()=>{"use strict";var _4=b(),A4=Z(),SP=gn(),N4=C(),M4=N4(function(){SP(1)});_4({target:"Object",stat:!0,forced:M4},{keys:function(r){return SP(A4(r))}})});var TP=s((QJ,EP)=>{"use strict";wP();var j4=K();EP.exports=j4.Object.keys});var OP=s((JJ,PP)=>{"use strict";var L4=TP();PP.exports=L4});var CP=s((XJ,IP)=>{"use strict";var $4=OP();IP.exports=$4});var RP=s((ZJ,kP)=>{"use strict";var F4=CP();kP.exports=F4});var AP=s((eX,_P)=>{"use strict";_P.exports=RP()});var MP=s((rX,NP)=>{NP.exports=AP()});var Vu=`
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
`;function $i(){return`pin_${Date.now()}_${Math.random().toString(36).substr(2,9)}`}function Zr(e=window.location.href){let r=new URL(e);return r.hash="",r.href}function Jr(e){let t=window.getComputedStyle(e).overflowY;return t!=="auto"&&t!=="scroll"&&t!=="overlay"?!1:e.scrollHeight>e.clientHeight+10}function zu(e){let r=e,t=null,n=0;for(;r&&r!==document.body;){if(Jr(r)){let i=r.scrollHeight-r.clientHeight;i>n&&(n=i,t=r)}r=r.parentElement}if(document.body&&Jr(document.body)){let i=document.body.scrollHeight-document.body.clientHeight;i>n&&(n=i,t=document.body)}return t}function Fi(){if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let e=["[data-scroll-container]",".scroll-container",".main-content","main",'[role="main"]',".content-wrapper"];for(let i of e){let a=document.querySelector(i);if(a&&Jr(a))return a}let r=null,t=0,n=i=>{if(Jr(i)){let a=i.scrollHeight-i.clientHeight;a>50&&a>t&&(t=a,r=i)}};if(document.body){let i=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT),a=i.currentNode;for(;a;)n(a),a=i.nextNode()}return r&&t>100?r:window}function Xr(){if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let e=Math.floor(window.innerWidth/2),r=Math.floor(window.innerHeight/2),t=document.elementFromPoint(e,r),n=t instanceof Element?t:t?.parentElement||null,i=zu(n);return i||Fi()}function Yu(e){let r=zu(e);return r||Fi()}function i0(e){let r=i=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(i):i.replace(/([ !"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g,"\\$1");if(e.id)return`#${r(e.id)}`;let t=[],n=e;for(;n&&n!==document.body&&n!==document.documentElement;){let i=n.tagName.toLowerCase();if(n.id){i=`#${n.id}`,t.unshift(i);break}else{let a=n.parentElement;if(a){let o=Array.from(a.children).filter(l=>l.tagName.toLowerCase()===n.tagName.toLowerCase());if(o.length>1){let l=o.indexOf(n)+1;i+=`:nth-of-type(${l})`}}t.unshift(i),n=n.parentElement}}return t.join(" > ")}function rr(e){if(e===window)return{scrollY:window.scrollY,scrollHeight:document.documentElement.scrollHeight,clientHeight:window.innerHeight};{let r=e;return{scrollY:r.scrollTop,scrollHeight:r.scrollHeight,clientHeight:r.clientHeight}}}function en(e,r){e===window?window.scrollTo({top:r,behavior:"smooth"}):e.scrollTo({top:r,behavior:"smooth"})}function Di(e){if(!e)return Xr();try{let r=document.querySelector(e);if(r&&Jr(r))return r}catch(r){console.warn("[Page Pins] Invalid container selector:",e,r)}return Xr()}function Bi(e){let r=e||Fi(),{scrollY:t,scrollHeight:n,clientHeight:i}=rr(r),a=n-i;return a<=10?0:Math.round(t/a*100)}function Qu(){let e=Xr(),{scrollY:r}=rr(e),t=Bi(e),n=`Page ${t}%`,i=null;return e!==window&&e instanceof Element&&(i=i0(e)),{id:$i(),label:n,defaultLabel:n,type:"page",anchor:null,scrollY:r,percent:t,createdAt:Date.now(),isInvalid:!1,containerSelector:i}}var Gi="page_pins_data";async function rn(){let r=(await chrome.storage.local.get(Gi))[Gi];return r?r.version<1?{...r,version:1}:r:{version:1,pins:{}}}async function Wi(e){await chrome.storage.local.set({[Gi]:e})}async function Ju(){let e=Zr();return(await rn()).pins[e]||[]}async function tn(e){let r=Zr(),t=await rn();t.pins[r]||(t.pins[r]=[]),t.pins[r].push(e),await Wi(t),console.log(`[Page Pins] Pin added: ${e.label} (${e.id})`)}async function Be(e,r){let t=Zr(),n=await rn(),i=n.pins[t];if(!i)return;let a=i.findIndex(o=>o.id===e);a!==-1&&(n.pins[t][a]={...i[a],...r},await Wi(n),console.log(`[Page Pins] Pin updated: ${e}`))}async function Xu(e){let r=Zr(),t=await rn(),n=t.pins[r];n&&(t.pins[r]=n.filter(i=>i.id!==e),t.pins[r].length===0&&delete t.pins[r],await Wi(t),console.log(`[Page Pins] Pin deleted: ${e}`))}var D$=y(Nr(),1),B$=y(Pn(),1),H$=y(Hn(),1),G$=y(Wn(),1),W$=y(Un(),1);var ys=y(zr(),1);function Vg(e,r,t,n,i,a,o){try{var l=e[a](o),u=l.value}catch(c){return void t(c)}l.done?r(u):ys.default.resolve(u).then(n,i)}function ke(e){return function(){var r=this,t=arguments;return new ys.default(function(n,i){var a=e.apply(r,t);function o(u){Vg(a,n,i,o,l,"next",u)}function l(u){Vg(a,n,i,o,l,"throw",u)}o(void 0)})}}function At(e,r){this.v=e,this.k=r}function me(e){return new At(e,0)}var bs=y(zr(),1),ny=y(he(),1),iy=y(oi(),1);function fe(e){return function(){return new Nt(e.apply(this,arguments))}}function Nt(e){var r,t;function n(a,o){try{var l=e[a](o),u=l.value,c=u instanceof At;bs.default.resolve(c?u.v:u).then(function(f){if(c){var p=a==="return"?"return":"next";if(!u.k||f.done)return n(p,f);f=e[p](f).value}i(l.done?"return":"normal",f)},function(f){n("throw",f)})}catch(f){i("throw",f)}}function i(a,o){switch(a){case"return":r.resolve({value:o,done:!0});break;case"throw":r.reject(o);break;default:r.resolve({value:o,done:!1})}(r=r.next)?n(r.key,r.arg):t=null}this._invoke=function(a,o){return new bs.default(function(l,u){var c={key:a,arg:o,resolve:l,reject:u,next:null};t?t=t.next=c:(r=t=c,n(a,o))})},typeof e.return!="function"&&(this.return=void 0)}Nt.prototype[typeof ny.default=="function"&&iy.default||"@@asyncIterator"]=function(){return this},Nt.prototype.next=function(e){return this._invoke("next",e)},Nt.prototype.throw=function(e){return this._invoke("throw",e)},Nt.prototype.return=function(e){return this._invoke("return",e)};var U$=y(se(),1),K$=y(Iq(),1);function ne(e){var r,t=$$(e)?e.startContainer:e;return(r=t.ownerDocument)!==null&&r!==void 0?r:t}function $$(e){return"startContainer"in e}function Me(e){if(F$(e))return e;var r=e,t=ne(r).createRange();return t.selectNodeContents(r),t}function F$(e){return"startContainer"in e}var Fq=y(Bs(),1);function Dq(e){if((0,Fq.default)(e))return e}var Zq=y(he(),1),ex=y(Gn(),1),rx=y(Gs(),1);function tx(e,r){var t=e==null?null:typeof Zq.default<"u"&&(0,ex.default)(e)||e["@@iterator"];if(t!=null){var n,i,a,o,l=[],u=!0,c=!1;try{if(a=(t=t.call(e)).next,r===0){if(Object(t)!==t)return;u=!1}else for(;!(u=(n=a.call(t)).done)&&((0,rx.default)(l).call(l,n.value),l.length!==r);u=!0);}catch(f){c=!0,i=f}finally{try{if(!u&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(c)throw i}}return l}}var nx=y(ba(),1),ix=y(Tn(),1);function Kt(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=Array(r);t<r;t++)n[t]=e[t];return n}function xi(e,r){if(e){var t;if(typeof e=="string")return Kt(e,r);var n=(0,nx.default)(t={}.toString.call(e)).call(t,8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?(0,ix.default)(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Kt(e,r):void 0}}function ax(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function je(e,r){return Dq(e)||tx(e,r)||xi(e,r)||ax()}var ox=y(he(),1),sx=y(oi(),1),ux=y(Ht(),1),Vt=y(zr(),1);function br(e){var r,t,n,i=2;for(typeof ox.default<"u"&&(t=sx.default,n=ux.default);i--;){if(t&&(r=e[t])!=null)return r.call(e);if(n&&(r=e[n])!=null)return new Si(r.call(e));t="@@asyncIterator",n="@@iterator"}throw new TypeError("Object is not async iterable")}function Si(e){function r(t){if(Object(t)!==t)return Vt.default.reject(new TypeError(t+" is not an object."));var n=t.done;return Vt.default.resolve(t.value).then(function(i){return{value:i,done:n}})}return Si=function(n){this.s=n,this.n=n.next},Si.prototype={s:null,n:null,next:function(){return r(this.n.apply(this.s,arguments))},return:function(n){var i=this.s.return;return i===void 0?Vt.default.resolve({value:n,done:!0}):r(i.apply(this.s,arguments))},throw:function(n){var i=this.s.return;return i===void 0?Vt.default.reject(n):r(i.apply(this.s,arguments))}},new Si(e)}var yD=y(se(),1);var lx=y(Bs(),1);function cx(e){if((0,lx.default)(e))return Kt(e)}var fx=y(he(),1),px=y(Gn(),1),vx=y(Tn(),1);function dx(e){if(typeof fx.default<"u"&&(0,px.default)(e)!=null||e["@@iterator"]!=null)return(0,vx.default)(e)}function hx(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function zt(e){return cx(e)||dx(e)||xi(e)||hx()}var pD=y(se(),1),vD=y(kx(),1),dD=y(_x(),1),hD=y(eS(),1),mD=y(bS(),1),gD=y(Ys(),1);var Ru=y(se(),1);var oB=y(se(),1);var Js=y(se(),1);function Yt(e,r){return e.equals?e.equals(r):r.equals?r.equals(e):e===r}function AS(e,r){return Yt(e.startChunk,r.startChunk)&&Yt(e.endChunk,r.endChunk)&&e.startIndex===r.startIndex&&e.endIndex===r.endIndex}function Je(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}var Qs=y(Lt(),1);var Qt=y(he(),1),NS=y(Ht(),1);function Le(e){"@babel/helpers - typeof";return Le=typeof Qt.default=="function"&&typeof NS.default=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Qt.default=="function"&&r.constructor===Qt.default&&r!==Qt.default.prototype?"symbol":typeof r},Le(e)}var KS=y(US(),1);function VS(e,r){if(Le(e)!="object"||!e)return e;var t=e[KS.default];if(t!==void 0){var n=t.call(e,r||"default");if(Le(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(r==="string"?String:Number)(e)}function wi(e){var r=VS(e,"string");return Le(r)=="symbol"?r:r+""}function zS(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),(0,Qs.default)(e,wi(n.key),n)}}function Qr(e,r,t){return r&&zS(e.prototype,r),t&&zS(e,t),(0,Qs.default)(e,"prototype",{writable:!1}),e}var YS=y(Lt(),1);function Xe(e,r,t){return(r=wi(r))in e?(0,YS.default)(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var QS=y(Nr(),1);var Ei="Iterator exhausted before seek ended.",qr=function(){function e(r){Je(this,e),this.chunker=r,Xe(this,"currentChunkPosition",0),Xe(this,"offsetInChunk",0),this.seekTo(0)}return Qr(e,[{key:"currentChunk",get:function(){return this.chunker.currentChunk}},{key:"position",get:function(){return this.currentChunkPosition+this.offsetInChunk}},{key:"read",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;return this._readOrSeekTo(!0,this.position+t,n,i)}},{key:"readTo",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;return this._readOrSeekTo(!0,t,n)}},{key:"seekBy",value:function(t){this.seekTo(this.position+t)}},{key:"seekTo",value:function(t){this._readOrSeekTo(!1,t)}},{key:"seekToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._readOrSeekToChunk(!1,t,n)}},{key:"readToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._readOrSeekToChunk(!0,t,n)}},{key:"_readOrSeekToChunk",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,a=this.position,o="";if(this.chunker.precedesCurrentChunk(n))for(;!Yt(this.currentChunk,n);){var p=this._readToPreviousChunk(),v=je(p,2),d=v[0],h=v[1];if(t&&(o=d+o),h===null)throw new RangeError(Ei)}else for(;!Yt(this.currentChunk,n);){var l=this._readToNextChunk(),u=je(l,2),c=u[0],f=u[1];if(t&&(o+=c),f===null)throw new RangeError(Ei)}var m=this.currentChunkPosition+i;if(!t)this.seekTo(m);else return m>=this.position?o+=this.readTo(m):m>=a?(this.seekTo(m),o=(0,QS.default)(o).call(o,0,m-a)):(this.seekTo(a),o=this.readTo(m)),o}},{key:"_readOrSeekTo",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1,o="";if(this.position<=n)for(;;){var l=this.currentChunkPosition+this.currentChunk.data.length;if(l<=n){var u=this._readToNextChunk(),c=je(u,2),f=c[0],p=c[1];if(t&&(o+=f),p===null){if(this.position===n||a)break;throw new RangeError(Ei)}}else{var v=i?this.currentChunk.data.length:n-this.currentChunkPosition;t&&(o+=this.currentChunk.data.substring(this.offsetInChunk,v)),this.offsetInChunk=v,i&&this.seekBy(0);break}}else for(;this.position>n;)if(this.currentChunkPosition<=n){var d=i?0:n-this.currentChunkPosition;t&&(o=this.currentChunk.data.substring(d,this.offsetInChunk)+o),this.offsetInChunk=d;break}else{var h=this._readToPreviousChunk(),m=je(h,2),g=m[0],q=m[1];if(t&&(o=g+o),q===null){if(a)break;throw new RangeError(Ei)}}if(t)return o}},{key:"_readToNextChunk",value:function(){var t=this.currentChunk.data.substring(this.offsetInChunk),n=this.currentChunk.data.length,i=this.chunker.nextChunk();return i!==null?(this.currentChunkPosition+=n,this.offsetInChunk=0):this.offsetInChunk=n,[t,i]}},{key:"_readToPreviousChunk",value:function(){var t=this.currentChunk.data.substring(0,this.offsetInChunk),n=this.chunker.previousChunk();return n!==null?(this.currentChunkPosition-=this.currentChunk.data.length,this.offsetInChunk=this.currentChunk.data.length):this.offsetInChunk=0,[t,n]}}]),e}();function XS(e,r){return Xs.apply(this,arguments)}function Xs(){return Xs=ke(Js.default.mark(function e(r,t){var n,i,a,o,l,u,c,f,p,v,d,h,m,g,q,x,k,O,S,E,w,P,j=arguments;return Js.default.wrap(function(I){for(;;)switch(I.prev=I.next){case 0:n=j.length>2&&j[2]!==void 0?j[2]:{},i=n.minimalContext,a=i===void 0?!1:i,o=n.minimumQuoteLength,l=o===void 0?0:o,u=n.maxWordLength,c=u===void 0?50:u,f=new qr(t()),p=new qr(t()),f.seekToChunk(r.startChunk,r.startIndex),v=f.readToChunk(r.endChunk,r.endIndex),d="",h="",m=function(){return d.length+v.length+h.length},m()<l&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),g=Math.floor((l-m())/2),d=f.read(-g,!1,!0)+d,m()<l&&(f.seekToChunk(r.endChunk,r.endIndex+h.length),q=l-m(),h=h+f.read(q,!1,!0),m()<l&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),x=l-m(),d=f.read(-x,!1,!0)+d))),a||(f.seekToChunk(r.startChunk,r.startIndex-d.length),d=Ti(f,c,!0)+d,f.seekToChunk(r.endChunk,r.endIndex+h.length),h=h+Ti(f,c,!1));case 11:return k={type:"TextQuoteSelector",exact:v,prefix:d,suffix:h},O=Pi(k)(t()),I.next=16,O.next();case 16:if(S=I.sent,!(!S.done&&AS(S.value,r))){I.next=21;break}return I.next=20,O.next();case 20:S=I.sent;case 21:if(!S.done){I.next=23;break}return I.abrupt("return",k);case 23:if(E=S.value,f.seekToChunk(r.startChunk,r.startIndex-d.length),p.seekToChunk(E.startChunk,E.startIndex-d.length),w=JS(f,p,!0),w!==void 0&&!a&&(w=Ti(f,c,!0)+w),f.seekToChunk(r.endChunk,r.endIndex+h.length),p.seekToChunk(E.endChunk,E.endIndex+h.length),P=JS(f,p,!1),P!==void 0&&!a&&(P=P+Ti(f,c,!1)),!a){I.next=44;break}if(!(w!==void 0&&(P===void 0||w.length<=P.length))){I.next=37;break}d=w+d,I.next=42;break;case 37:if(P===void 0){I.next=41;break}h=h+P,I.next=42;break;case 41:throw new Error("Target cannot be disambiguated; how could that have happened\u203D");case 42:I.next=46;break;case 44:w!==void 0&&(d=w+d),P!==void 0&&(h=h+P);case 46:I.next=11;break;case 48:case"end":return I.stop()}},e)})),Xs.apply(this,arguments)}function JS(e,r,t){for(var n="";;){var i=void 0;try{i=e.read(t?-1:1)}catch{return}n=t?i+n:n+i;var a=void 0;try{a=r.read(t?-1:1)}catch(o){if(!(o instanceof RangeError))throw o}if(i!==a)return n}}function Ti(e){for(var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1/0,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,n="";n.length<r;){var i=void 0;try{i=e.read(t?-1:1)}catch(a){if(!(a instanceof RangeError))throw a;break}if(wD(i)){e.seekBy(t?1:-1);break}n=t?i+n:n+i}return n}function wD(e){return/^\s+$/.test(e)}var Fw=y(Nr(),1),Dw=y(Pn(),1),Bw=y(Hn(),1),Hw=y(Wn(),1),Gw=y(Un(),1);var ru=y(se(),1),Ww=y(xw(),1),Uw=y(jw(),1);function Lw(e,r){var t;if(typeof Bw.default>"u"||(0,Hw.default)(e)==null){if(Array.isArray(e)||(t=aB(e))||r&&e&&typeof e.length=="number"){t&&(e=t);var n=0,i=function(){};return{s:i,n:function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}},e:function(c){throw c},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var a=!0,o=!1,l;return{s:function(){t=(0,Gw.default)(e)},n:function(){var c=t.next();return a=c.done,c},e:function(c){o=!0,l=c},f:function(){try{!a&&t.return!=null&&t.return()}finally{if(o)throw l}}}}function aB(e,r){var t;if(e){if(typeof e=="string")return $w(e,r);var n=(0,Fw.default)(t=Object.prototype.toString.call(e)).call(t,8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return(0,Dw.default)(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return $w(e,r)}}function $w(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=new Array(r);t<r;t++)n[t]=e[t];return n}function Pi(e){return function(){var r=fe(ru.default.mark(function n(i){var a,o,l,u,c,f,p,v,d,h,m,g,q,x,k,O,S,E,w,P,j,ye,I,X,be,Y,$;return ru.default.wrap(function(T){for(;;)switch(T.prev=T.next){case 0:a=e.exact,o=e.prefix||"",l=e.suffix||"",u=o+a+l,c=[],f=!0;case 6:p=i.currentChunk,v=p.data,d=[],h=Lw(c),T.prev=10,h.s();case 12:if((m=h.n()).done){T.next=27;break}if(g=m.value,q=g.charactersMatched,g.endChunk===void 0&&(x=o.length+a.length-q,x<=v.length&&(g.endChunk=p,g.endIndex=x)),g.startChunk===void 0&&(k=o.length-q,(k<v.length||g.endChunk!==void 0)&&(g.startChunk=p,g.startIndex=k)),O=u.length-q,!(O<=v.length)){T.next=24;break}if(!(0,Ww.default)(v).call(v,u.substring(q))){T.next=22;break}return T.next=22,g;case 22:T.next=25;break;case 24:v===u.substring(q,q+v.length)&&(g.charactersMatched+=v.length,d.push(g));case 25:T.next=12;break;case 27:T.next=32;break;case 29:T.prev=29,T.t0=T.catch(10),h.e(T.t0);case 32:return T.prev=32,h.f(),T.finish(32);case 35:if(c=d,!(u.length<=v.length)){T.next=49;break}S=0;case 38:if(!(S<=v.length)){T.next=49;break}if(E=v.indexOf(u,S),E!==-1){T.next=42;break}return T.abrupt("break",49);case 42:if(S=E+1,!(E===0&&u.length===0&&!f)){T.next=45;break}return T.abrupt("continue",38);case 45:return T.next=47,{startChunk:p,startIndex:E+o.length,endChunk:p,endIndex:E+o.length+a.length};case 47:T.next=38;break;case 49:for(w=[],P=Math.max(v.length-u.length+1,0),j=function(De){var Uu=v[De];w=(0,Uw.default)(w).call(w,function(JP){return Uu===u[De-JP]}),Uu===u[0]&&w.push(De)},ye=P;ye<v.length;ye++)j(ye);I=Lw(w);try{for(I.s();!(X=I.n()).done;)be=X.value,Y=v.length-be,$={charactersMatched:Y},Y>=o.length+a.length&&($.endChunk=p,$.endIndex=be+o.length+a.length),(Y>o.length||$.endChunk!==void 0)&&($.startChunk=p,$.startIndex=be+o.length),c.push($)}catch(Sr){I.e(Sr)}finally{I.f()}f=!1;case 56:if(i.nextChunk()!==null){T.next=6;break}case 57:case"end":return T.stop()}},n,null,[[10,29,32,35]])}));function t(n){return r.apply(this,arguments)}return t}()}var nu=y(se(),1);var Ze=y(Nr(),1),tu=y(Ys(),1);var Oi=function(){function e(r){Je(this,e),this.raw=r,Xe(this,"position",0)}return Qr(e,[{key:"seekBy",value:function(t){this.seekTo(this.position+t)}},{key:"seekTo",value:function(t){this._readOrSeekTo(!1,t)}},{key:"read",value:function(t,n){return this.readTo(this.position+t,n)}},{key:"readTo",value:function(t,n){return this._readOrSeekTo(!0,t,n)}},{key:"currentChunk",get:function(){return this.raw.currentChunk}},{key:"offsetInChunk",get:function(){return this.raw.offsetInChunk}},{key:"seekToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._readOrSeekToChunk(!1,t,n)}},{key:"readToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._readOrSeekToChunk(!0,t,n)}},{key:"_readOrSeekToChunk",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,a=this.raw.position,o=this.raw.readToChunk(n,i),l=this.raw.position>=a;l&&Kw(o)?(this.raw.seekBy(-1),o=(0,Ze.default)(o).call(o,0,-1)):!l&&Vw(o)&&(this.raw.seekBy(1),o=(0,Ze.default)(o).call(o,1));var u=zt(o);if(this.position=l?this.position+u.length:this.position-u.length,t)return u}},{key:"_readOrSeekTo",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,a=[];if(this.position<n){for(var o="",l=[];this.position<n;){var u=o+this.raw.read(1,!0);Kw(u)?(o=(0,Ze.default)(u).call(u,-1),u=(0,Ze.default)(u).call(u,0,-1)):o="",l=zt(u),this.position+=l.length,t&&(a=(0,tu.default)(a).call(a,l))}if(o&&this.raw.seekBy(-1),!i&&this.position>n){var c=this.position-n,f=(0,Ze.default)(l).call(l,-c).join("").length;this.position-=c,this.raw.seekBy(-f)}}else{for(var p="",v=[];this.position>n;){var d=this.raw.read(-1,!0)+p;Vw(d)?(p=d[0],d=(0,Ze.default)(d).call(d,1)):p="",v=zt(d),this.position-=v.length,t&&(a=(0,tu.default)(v).call(v,a))}if(p&&this.raw.seekBy(1),!i&&this.position<n){var h=n-this.position,m=(0,Ze.default)(v).call(v,0,h).join("").length;this.position+=h,this.raw.seekBy(m)}}if(t)return a}}]),e}();function Kw(e){var r=e.charCodeAt(e.length-1);return 55296<=r&&r<=56319}function Vw(e){var r=e.charCodeAt(0);return 56320<=r&&r<=57343}function zw(e,r){return iu.apply(this,arguments)}function iu(){return iu=ke(nu.default.mark(function e(r,t){var n,i,a,o;return nu.default.wrap(function(u){for(;;)switch(u.prev=u.next){case 0:return n=new qr(t),i=new Oi(n),i.seekToChunk(r.startChunk,r.startIndex),a=i.position,i.seekToChunk(r.endChunk,r.endIndex),o=i.position,u.abrupt("return",{type:"TextPositionSelector",start:a,end:o});case 7:case"end":return u.stop()}},e)})),iu.apply(this,arguments)}var au=y(se(),1);function Yw(e){var r=e.start,t=e.end;return function(){var n=fe(au.default.mark(function a(o){var l,u,c,f,p,v;return au.default.wrap(function(h){for(;;)switch(h.prev=h.next){case 0:return l=new qr(o),u=new Oi(l),u.seekTo(r),c=l.currentChunk,f=l.offsetInChunk,u.seekTo(t),p=l.currentChunk,v=l.offsetInChunk,h.next=10,{startChunk:c,startIndex:f,endChunk:p,endIndex:v};case 10:case"end":return h.stop()}},a)}));function i(a){return n.apply(this,arguments)}return i}()}var Zt=y(vE(),1);var hE=y(ui(),1),mE=y(Lt(),1);var uu=y(li(),1),dE=y(jt(),1);function er(e,r){var t;return er=uu.default?(0,dE.default)(t=uu.default).call(t):function(n,i){return n.__proto__=i,n},er(e,r)}function lu(e,r){if(typeof r!="function"&&r!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=(0,hE.default)(r&&r.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),(0,mE.default)(e,"prototype",{writable:!1}),r&&er(e,r)}function gE(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function yE(e,r){if(r&&(Le(r)=="object"||typeof r=="function"))return r;if(r!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return gE(e)}var bE=y(li(),1),qE=y(jt(),1),cu=y(si(),1);function xr(e){var r;return xr=bE.default?(0,qE.default)(r=cu.default).call(r):function(t){return t.__proto__||(0,cu.default)(t)},xr(e)}var ku=y(UT(),1),vP=y(ui(),1);var oP=y(aP(),1);function sP(e){try{var r;return(0,oP.default)(r=Function.toString.call(e)).call(r,"[native code]")!==-1}catch{return typeof e=="function"}}var lP=y(Ii(),1),cP=y(Gs(),1),fP=y(jt(),1);var uP=y(Ii(),1);function Cu(){try{var e=!Boolean.prototype.valueOf.call((0,uP.default)(Boolean,[],function(){}))}catch{}return(Cu=function(){return!!e})()}function pP(e,r,t){if(Cu())return lP.default.apply(null,arguments);var n=[null];(0,cP.default)(n).apply(n,r);var i=new((0,fP.default)(e).apply(e,n));return t&&er(i,t.prototype),i}function Xt(e){var r=typeof ku.default=="function"?new ku.default:void 0;return Xt=function(n){if(n===null||!sP(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(r!==void 0){if(r.has(n))return r.get(n);r.set(n,i)}function i(){return pP(n,arguments,xr(this).constructor)}return i.prototype=(0,vP.default)(n.prototype,{constructor:{value:i,enumerable:!1,writable:!0,configurable:!0}}),er(i,n)},Xt(e)}function mP(e,r){var t=ne(e),n=t.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode:function(d){return!r||r.intersectsNode(d)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),i=dP(e.startContainer,e.startOffset),a=je(i,2),o=a[0],l=a[1];for(n.currentNode=o;l===o.length&&n.nextNode();)o=n.currentNode,l=0;e.setStart(o,l);var u=dP(e.endContainer,e.endOffset),c=je(u,2),f=c[0],p=c[1];for(n.currentNode=f;p===0&&n.previousNode();)f=n.currentNode,p=f.length;return e.setEnd(f,p),e}function dP(e,r){var t;if(hP(e))return[e,r];var n;if(C4(e))n=e;else if(r<e.childNodes.length)n=e.childNodes[r];else{for(n=e;n.nextSibling===null;){if(n.parentNode===null)throw new Error("not implemented");n=n.parentNode}n=n.nextSibling}if(hP(n))return[n,0];var i=(t=e.ownerDocument)!==null&&t!==void 0?t:e,a=i.createTreeWalker(i,NodeFilter.SHOW_TEXT);if(a.currentNode=n,a.nextNode()!==null)return[a.currentNode,0];if(a.previousNode()!==null)return[a.currentNode,a.currentNode.length];throw new Error("Document contains no text nodes.")}function hP(e){return e.nodeType===Node.TEXT_NODE}function C4(e){return e.nodeType===Node.PROCESSING_INSTRUCTION_NODE||e.nodeType===Node.COMMENT_NODE||e.nodeType===Node.TEXT_NODE}function yP(e){var r=k4();return function(){var n=xr(e),i;if(r){var a=xr(this).constructor;i=(0,Zt.default)(n,arguments,a)}else i=n.apply(this,arguments);return yE(this,i)}}function k4(){if(typeof Reflect>"u"||!Zt.default||Zt.default.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call((0,Zt.default)(Boolean,[],function(){})),!0}catch{return!1}}var Mi=function(e){lu(t,e);var r=yP(t);function t(n){return Je(this,t),r.call(this,n||"Scope contains no text nodes.")}return t}(Xt(TypeError)),R4=function(e){lu(t,e);var r=yP(t);function t(n){return Je(this,t),r.call(this,n||"Cannot convert node to chunk, as it falls outside of chunker\u2019s scope.")}return t}(Xt(TypeError)),Fe=function(){function e(r){var t=this;if(Je(this,e),Xe(this,"scope",void 0),Xe(this,"iter",void 0),this.scope=Me(r),this.iter=ne(r).createNodeIterator(this.scope.commonAncestorContainer,NodeFilter.SHOW_TEXT,{acceptNode:function(a){return t.scope.intersectsNode(a)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),this.iter.nextNode(),!gP(this.iter.referenceNode)){var n=this.iter.nextNode();if(n===null)throw new Mi}}return Qr(e,[{key:"currentChunk",get:function(){var t=this.iter.referenceNode;if(!gP(t))throw new Mi;return this.nodeToChunk(t)}},{key:"nodeToChunk",value:function(t){if(!this.scope.intersectsNode(t))throw new R4;var n=t===this.scope.startContainer?this.scope.startOffset:0,i=t===this.scope.endContainer?this.scope.endOffset:t.length;return{node:t,startOffset:n,endOffset:i,data:t.data.substring(n,i),equals:function(o){return o.node===this.node&&o.startOffset===this.startOffset&&o.endOffset===this.endOffset}}}},{key:"rangeToChunkRange",value:function(t){t=t.cloneRange(),t.compareBoundaryPoints(Range.START_TO_START,this.scope)===-1&&t.setStart(this.scope.startContainer,this.scope.startOffset),t.compareBoundaryPoints(Range.END_TO_END,this.scope)===1&&t.setEnd(this.scope.endContainer,this.scope.endOffset);var n=mP(t,this.scope),i=this.nodeToChunk(n.startContainer),a=n.startOffset-i.startOffset,o=this.nodeToChunk(n.endContainer),l=n.endOffset-o.startOffset;return{startChunk:i,startIndex:a,endChunk:o,endIndex:l}}},{key:"chunkRangeToRange",value:function(t){var n=ne(this.scope).createRange();return n.setStart(t.startChunk.node,t.startIndex+t.startChunk.startOffset),n.setEnd(t.endChunk.node,t.endIndex+t.endChunk.startOffset),n}},{key:"nextChunk",value:function(){return this.iter.pointerBeforeReferenceNode&&this.iter.nextNode(),this.iter.nextNode()?this.currentChunk:null}},{key:"previousChunk",value:function(){return this.iter.pointerBeforeReferenceNode||this.iter.previousNode(),this.iter.previousNode()?this.currentChunk:null}},{key:"precedesCurrentChunk",value:function(t){return this.currentChunk===null?!1:!!(this.currentChunk.node.compareDocumentPosition(t.node)&Node.DOCUMENT_POSITION_PRECEDING)}}]),e}();function gP(e){return e.nodeType===Node.TEXT_NODE}function bP(e,r){return _u.apply(this,arguments)}function _u(){return _u=ke(Ru.default.mark(function e(r,t){var n,i,a,o=arguments;return Ru.default.wrap(function(u){for(;;)switch(u.prev=u.next){case 0:return n=o.length>2&&o[2]!==void 0?o[2]:{},i=Me(t??ne(r)),a=new Fe(i),u.next=5,XS(a.rangeToChunkRange(r),function(){return new Fe(i)},n);case 5:return u.abrupt("return",u.sent);case 6:case"end":return u.stop()}},e)})),_u.apply(this,arguments)}var Au=y(se(),1);function Nu(e){var r=Pi(e);return function(){var t=fe(Au.default.mark(function i(a){var o,l,u,c,f,p,v,d;return Au.default.wrap(function(m){for(;;)switch(m.prev=m.next){case 0:m.prev=0,o=new Fe(a),m.next=11;break;case 4:if(m.prev=4,m.t0=m.catch(0),!(m.t0 instanceof Mi)){m.next=10;break}return m.abrupt("return");case 10:throw m.t0;case 11:l=!0,u=!1,m.prev=13,f=br(r(o));case 15:return m.next=17,me(f.next());case 17:return p=m.sent,l=p.done,m.next=21,me(p.value);case 21:if(v=m.sent,l){m.next=29;break}return d=v,m.next=26,o.chunkRangeToRange(d);case 26:l=!0,m.next=15;break;case 29:m.next=35;break;case 31:m.prev=31,m.t1=m.catch(13),u=!0,c=m.t1;case 35:if(m.prev=35,m.prev=36,!(!l&&f.return!=null)){m.next=40;break}return m.next=40,me(f.return());case 40:if(m.prev=40,!u){m.next=43;break}throw c;case 43:return m.finish(40);case 44:return m.finish(35);case 45:case"end":return m.stop()}},i,null,[[0,4],[13,31,35,45],[36,,40,44]])}));function n(i){return t.apply(this,arguments)}return n}()}var Mu=y(se(),1);function qP(e,r){return ju.apply(this,arguments)}function ju(){return ju=ke(Mu.default.mark(function e(r,t){var n,i;return Mu.default.wrap(function(o){for(;;)switch(o.prev=o.next){case 0:if(t=Me((n=t)!==null&&n!==void 0?n:ne(r)),i=new Fe(t),i.currentChunk!==null){o.next=4;break}throw new RangeError("Scope does not contain any Text nodes.");case 4:return o.next=6,zw(i.rangeToChunkRange(r),i);case 6:return o.abrupt("return",o.sent);case 7:case"end":return o.stop()}},e)})),ju.apply(this,arguments)}var Lu=y(se(),1);function xP(e){var r=Yw(e);return function(){var t=fe(Lu.default.mark(function i(a){var o,l,u,c,f,p,v,d,h;return Lu.default.wrap(function(g){for(;;)switch(g.prev=g.next){case 0:o=new Fe(a),l=r(o),u=!0,c=!1,g.prev=4,p=br(l);case 6:return g.next=8,me(p.next());case 8:return v=g.sent,u=v.done,g.next=12,me(v.value);case 12:if(d=g.sent,u){g.next=20;break}return h=d,g.next=17,o.chunkRangeToRange(h);case 17:u=!0,g.next=6;break;case 20:g.next=26;break;case 22:g.prev=22,g.t0=g.catch(4),c=!0,f=g.t0;case 26:if(g.prev=26,g.prev=27,!(!u&&p.return!=null)){g.next=31;break}return g.next=31,me(p.return());case 31:if(g.prev=31,!c){g.next=34;break}throw f;case 34:return g.finish(31);case 35:return g.finish(26);case 36:case"end":return g.stop()}},i,null,[[4,22,26,36],[27,,31,35]])}));function n(i){return t.apply(this,arguments)}return n}()}var D4=y(MP(),1),B4=y(Nr(),1),H4=y(Pn(),1),G4=y(Hn(),1),W4=y(Wn(),1),U4=y(Un(),1);var $u=15,Du=32,jP=200;function BP(e){return e.tagName==="IMG"}function K4(e){return BP(e)?"":(e.textContent||"").replace(/\s+/g," ").trim()}function LP(e){return e.replace(/\s+/g," ").trim()}function V4(e,r){let t=LP(r.exact||"");if(!t)return!1;let n=e.toString(),i=LP(n);if(!i)return!1;let a=i.length>jP?i.slice(0,jP):i;return!!(a===t||a.includes(t)||t.includes(a))}function z4(e){let r=e.alt||"",t=e.src||"";return{exact:`[IMG:${r||t.split("/").pop()?.split("?")[0]||"image"}]`,prefix:"",suffix:""}}function HP(e){let r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null),t=r.nextNode();for(;t;){if((t.textContent||"").trim().length>0)return t;t=r.nextNode()}return null}function Y4(e,r=Du){let t=e.textContent||"";if(!t)return null;let n=document.createRange(),i=Math.min(t.length,r);return n.setStart(e,0),n.setEnd(e,i),n}function GP(e,r=Du){if(!e.collapsed)return e;let t=e.startContainer,n=e.startOffset;if(t.nodeType!==Node.TEXT_NODE)if(t instanceof Element){let f=HP(t);if(!f)return null;t=f,n=0}else return null;let i=t,a=i.textContent||"";if(!a)return null;let o=Math.floor(r/2),l=Math.max(0,Math.min(n,a.length)-o),u=Math.min(a.length,l+r),c=document.createRange();return c.setStart(i,l),c.setEnd(i,u),c}async function Q4(e){if(!e)return null;let r=GP(e);if(!r||r.toString().trim()==="")return null;try{let t=await bP(r);return{exact:t.exact,prefix:t.prefix,suffix:t.suffix}}catch(t){return console.warn("[Page Pins] Failed to describe text quote:",t),null}}async function J4(e,r){if(!e)return null;try{let t=await qP(e,r);return{type:t.type,start:t.start,end:t.end}}catch(t){return console.warn("[Page Pins] Failed to describe text position:",t),null}}function X4(e){let r=HP(e);return r?Y4(r,Du):null}async function Z4(e,r){if(!e||!e.exact||e.exact.startsWith("[IMG:"))return null;if(e.position){let l=await Fu(e.position,r||document.body,e);if(l)return l}let t={type:"TextQuoteSelector",exact:e.exact,prefix:e.prefix,suffix:e.suffix},n={type:"TextQuoteSelector",exact:e.exact},i=async(l,u)=>{try{let f=await Nu(l)(u).next();return f.done?null:f.value}catch(c){return console.warn("[Page Pins] Failed to match text quote:",c),null}},a=r||document.body,o=await i(t,a);return o||(o=await i(n,a),o)?o:null}function eG(e,r){let t=e.getBoundingClientRect();if(!r||r===window)return window.scrollY+t.top;let n=r,i=n.getBoundingClientRect();return n.scrollTop+t.top-i.top}async function $P(e,r,t=50){try{let n=Nu(e)(r),i=[];for(let a=0;a<t;a+=1){let o=await n.next();if(o.done)break;i.push(o.value)}return i}catch(n){return console.warn("[Page Pins] Failed to match text quote:",n),[]}}async function Fu(e,r,t){try{let i=await xP(e)(r).next();if(i.done)return null;let a=i.value;return V4(a,t)?a:null}catch(n){return console.warn("[Page Pins] Failed to match text position:",n),null}}function FP(e,r,t){if(e.length===0)return null;if(r===null)return e[0];let n=e[0],i=Number.POSITIVE_INFINITY;for(let a of e){let o=eG(a,t);if(o===null)continue;let l=Math.abs(o-r);l<i&&(i=l,n=a)}return n}async function WP(e,r,t,n=null,i,a){if(!e||!e.exact||e.exact.startsWith("[IMG:"))return null;let o={type:"TextQuoteSelector",exact:e.exact,prefix:e.prefix,suffix:e.suffix},l={type:"TextQuoteSelector",exact:e.exact},u=[];if(r&&u.push(r),t&&t!==r&&u.push(t),u.length===0&&u.push(document.body),e.position&&a){let c=await Fu(e.position,a,e);if(c)return c}for(let c of u){if(e.position){let h=await Fu(e.position,c,e);if(h)return h}let f=await $P(o,c),p=FP(f,n,i);if(p)return p;let v=await $P(l,c),d=FP(v,n,i);if(d)return d}return null}async function Bu(e,r){if(!e||!e.exact)return null;if(e.exact.startsWith("[IMG:")){let i=e.exact.slice(5,-1),a=[r||document];for(let o of a){let l=o.querySelectorAll("img");for(let u of l)if(u.alt===i||u.src.includes(i))return u}return null}let t=await Z4(e,r);if(!t)return null;let n=t.commonAncestorContainer;return n instanceof Element?n:n.parentElement}function rG(e,r,t){if(t&&t.exact&&!t.exact.startsWith("[IMG:")){let n=t.exact.replace(/\s+/g," ").trim();if(n)return n.length<=$u?n:n.slice(0,$u)+"\u2026"}if(e){let n=K4(e);if(n){let i=n.slice(0,$u);return i.length<n.length?i+"\u2026":i}if(e.tagName==="IMG"){let i=e;if(i.alt){let a=i.alt.slice(0,10);return"\u56FE\u7247\uFF1A"+(a.length<i.alt.length?a+"\u2026":a)}return"\u56FE\u7247"}}return`Page ${r}%`}function DP(e){if(e.id)return`#${e.id}`;let r=[],t=e;for(;t&&t!==document.body;){let n=t.tagName.toLowerCase();if(t.id){n=`#${t.id}`,r.unshift(n);break}let i=t.parentElement;if(i){let a=Array.from(i.children).filter(o=>o.tagName===t.tagName);if(a.length>1){let o=a.indexOf(t)+1;n+=`:nth-of-type(${o})`}}r.unshift(n),t=i}return r.length>0?r.join(" > "):null}async function ji(e,r){let t=window.getSelection(),n=t&&!t.isCollapsed?t.getRangeAt(0).cloneRange():null,i=n?.commonAncestorContainer,o=(i?i instanceof Element?e.contains(i):i.parentElement?e.contains(i.parentElement):!1:!1)?n:null;o&&t.removeAllRanges();let l=o?o.commonAncestorContainer instanceof Element?o.commonAncestorContainer:o.commonAncestorContainer.parentElement:e,u=Yu(l||e),{scrollY:c}=rr(u),f=Bi(u),p=null,v=o||r||null;if(v&&v.collapsed&&(v=GP(v)),(!v||v.toString().trim()==="")&&(v=X4(e)),BP(e)?p=z4(e):p=await Q4(v),!p)throw new Error("No text anchor available for this element");let d=o||v,h=d?d.commonAncestorContainer instanceof Element?d.commonAncestorContainer:d.commonAncestorContainer.parentElement:e,m=h||e||document.body,g=await J4(d,m);g&&(p.position=g);let q=rG(e,f,p||void 0),x=null;u!==window&&u instanceof Element&&(x=DP(u));let k=h?DP(h):null;return{id:$i(),label:q,defaultLabel:q,type:"element",anchor:p,scrollY:c,percent:f,createdAt:Date.now(),isInvalid:!1,containerSelector:x,textElementSelector:k}}function Hu(e,r=2e3){let t=e.getClientRects();if(t.length===0)return;let n=[];for(let i=0;i<t.length;i++){let a=t[i];if(a.width===0||a.height===0)continue;let o=document.createElement("div");o.style.position="fixed",o.style.left=`${a.left}px`,o.style.top=`${a.top}px`,o.style.width=`${a.width}px`,o.style.height=`${a.height}px`,o.style.backgroundColor="rgba(255, 235, 59, 0.4)",o.style.pointerEvents="none",o.style.zIndex="2147483647",o.style.transition="opacity 0.3s ease",document.body.appendChild(o),n.push(o)}n.length!==0&&setTimeout(()=>{n.forEach(i=>i.style.opacity="0"),setTimeout(()=>{n.forEach(i=>i.remove())},300)},r)}function Gu(e,r=2e3){let t=e.style.outline,n=e.style.backgroundColor,i=e.style.transition;e.style.transition="background-color 0.3s ease, outline 0.3s ease",e.style.outline="2px solid #007bff",e.style.backgroundColor="rgba(0, 123, 255, 0.1)",setTimeout(()=>{e.style.backgroundColor="rgba(0, 123, 255, 0)",e.style.outline="transparent",setTimeout(()=>{e.style.outline=t,e.style.backgroundColor=n,e.style.transition=i},300)},r)}function Wu(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),a=n.scrollTop+t.top-i.top-100;n.scrollTo({top:a,behavior:"smooth"})}return new Promise(n=>setTimeout(n,600))}function UP(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),a=n.scrollTop+t.top-i.top-100;n.scrollTo({top:a,behavior:"smooth"})}return new Promise(n=>setTimeout(n,600))}var tG=new Set(["SCRIPT","STYLE","NOSCRIPT","TEMPLATE","IFRAME","SVG","CANVAS","VIDEO","AUDIO","OBJECT","EMBED"]);function nG(e){let r=window.getComputedStyle(e);if(r.display==="none"||r.visibility==="hidden")return!1;let t=e.getBoundingClientRect();return t.width>0&&t.height>0}function iG(e){let r=e.getBoundingClientRect();return window.scrollY+r.top}function KP(){let e=[],r=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{let i=n.parentElement;if(!i||tG.has(i.tagName))return NodeFilter.FILTER_REJECT;let a=n.textContent?.trim();return!a||a.length===0||!nG(i)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),t;for(;t=r.nextNode();){let n=t.textContent?.trim();if(!n)continue;let i=t.parentElement;if(!i)continue;let a=document.createRange();a.selectNodeContents(t),e.push({text:n,range:a,element:i,posHint:iG(i)})}return e}var VP=25;function aG(e,r,t){let n=t-r,i=Math.max(0,r-VP),a=Math.min(e.length,t+VP);if(i>0){let f=Math.max(0,i-10),v=e.substring(f,i).lastIndexOf(" ");v!==-1&&(i=f+v+1)}if(a<e.length){let p=e.substring(a,Math.min(e.length,a+10)).indexOf(" ");p!==-1&&(a=a+p)}let o=e.substring(i,a),l=i>0?"...":"",u=a<e.length?"...":"",c=l.length+(r-i);return{snippet:l+o+u,matchRanges:[{start:c,end:c+n}]}}function zP(e,r){if(!e||e.trim().length===0)return[];let t=e.toLowerCase().trim(),n=[];for(let i of r){let a=i.text,o=a.toLowerCase(),l=0,u;for(;(u=o.indexOf(t,l))!==-1;){let c=u+t.length,{snippet:f,matchRanges:p}=aG(a,u,c);n.push({chunk:i,snippet:f,matchRanges:p,matchIndex:u}),l=u+1}}return n.sort((i,a)=>i.chunk.posHint-a.chunk.posHint),n}function YP(e,r,t){try{let i=e.range.startContainer;if(i.nodeType!==Node.TEXT_NODE)return null;let a=i.textContent||"",o=a.toLowerCase(),l=e.text.toLowerCase(),u=a.indexOf(e.text.charAt(0)===a.charAt(0)?e.text:e.text.trimStart()),c=Math.max(0,u)+r,f=c+t;if(f>a.length)return null;let p=document.createRange();return p.setStart(i,c),p.setEnd(i,f),p}catch(n){return console.warn("[Page Pins] Failed to create match range:",n),null}}function oG(){return`
    <style>${Vu}</style>
    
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
  `}var Li=class{constructor(){this.isCollapsed=!1;this.pins=[];this.isSelecting=!1;this.rebindPinId=null;this.editingPinId=null;this.lastHighlightedElement=null;this.toastTimeout=null;this.previousCursor=null;this.pendingSelectionRange=null;this.pendingSelectionElement=null;this.pendingSelectionAt=0;this.pendingSelectionGraceMs=1e3;this.lastAddPinAt=0;this.searchResults=[];this.searchDebounceTimer=null;this.pageChunks=[];this.chunksInitialized=!1;this.currentSearchHighlight=null;this.hostElement=document.createElement("div"),this.hostElement.id="page-pins-root",this.shadowRoot=this.hostElement.attachShadow({mode:"closed"}),this.shadowRoot.innerHTML=oG(),this.setupEventListeners(),this.setupGlobalListeners()}setupGlobalListeners(){document.addEventListener("click",r=>this.handleGlobalClick(r),!0),document.addEventListener("mouseover",r=>{this.isSelecting&&!this.hostElement.contains(r.target)&&this.handleSelectionHover(r.target)},!0),document.addEventListener("mousedown",r=>{(this.isSelecting||r.altKey)&&this.hostElement.contains(r.target)},!0),document.addEventListener("keydown",r=>{r.key==="Escape"&&this.isSelecting&&(this.setSelectionMode(!1),this.showToast("\u5DF2\u53D6\u6D88\u91CD\u65B0\u7ED1\u5B9A"))})}handleSelectionHover(r){this.lastHighlightedElement&&this.lastHighlightedElement!==r&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null),r instanceof HTMLElement&&(r.style.outline="2px dashed #007bff",this.lastHighlightedElement=r)}clearHoverHighlight(){this.lastHighlightedElement&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null)}setSelectionMode(r){this.isSelecting=r,r?(this.previousCursor===null&&(this.previousCursor=document.body.style.cursor||""),document.body.style.cursor="crosshair"):this.previousCursor!==null&&(document.body.style.cursor=this.previousCursor,this.previousCursor=null),r||(this.clearHoverHighlight(),this.rebindPinId=null)}handleGlobalClick(r){if(this.hostElement.contains(r.target))return;let t=this.getEventTargetElement(r);if(t){if(r.altKey&&!this.isSelecting){r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,null);return}this.isSelecting&&(r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,this.rebindPinId),this.setSelectionMode(!1))}}getEventTargetElement(r){let t=r.target;return t?t instanceof Element?t:t.parentElement:null}getRangeFromPoint(r){let t=document;if(t.caretRangeFromPoint)return t.caretRangeFromPoint(r.clientX,r.clientY);let n=t.caretPositionFromPoint?.(r.clientX,r.clientY);if(n&&n.offsetNode){let i=document.createRange();return i.setStart(n.offsetNode,n.offset),i.collapse(!0),i}return null}isRangeWithinElement(r,t){let n=r.commonAncestorContainer;return n instanceof Element?t.contains(n):n.parentElement?t.contains(n.parentElement):!1}getRangeContainerElement(r){let t=r.commonAncestorContainer;return t instanceof Element?t:t.parentElement}isElementInTopBar(r){return this.hostElement.contains(r)?!0:this.shadowRoot.contains(r)}captureSelectionForPin(){let r=window.getSelection();if(!r||r.rangeCount===0||r.isCollapsed){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}if(!r.toString().trim()){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}let n=r.getRangeAt(0),i=this.getRangeContainerElement(n);if(!i||this.isElementInTopBar(i)){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}this.pendingSelectionRange=n.cloneRange(),this.pendingSelectionElement=i,this.pendingSelectionAt=Date.now()}triggerAddPinFromButton(){let r=Date.now();r-this.lastAddPinAt<400||(this.lastAddPinAt=r,this.handleAddPin(!0))}getSelectionContext(){return!this.pendingSelectionRange||!this.pendingSelectionElement?null:Date.now()-this.pendingSelectionAt>this.pendingSelectionGraceMs?(this.pendingSelectionRange=null,this.pendingSelectionElement=null,null):document.contains(this.pendingSelectionElement)?{element:this.pendingSelectionElement,range:this.pendingSelectionRange.cloneRange()}:(this.pendingSelectionRange=null,this.pendingSelectionElement=null,null)}showToast(r,t="info"){let n=this.shadowRoot.getElementById("toast");if(n){if(!r){this.hideToast();return}n.textContent=r,n.classList.remove("info","error"),n.classList.add("show"),t==="error"&&n.classList.add("error"),this.toastTimeout&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.hideToast()},2e3)}}hideToast(){let r=this.shadowRoot.getElementById("toast");r&&(r.classList.remove("show","info","error"),r.textContent="")}async handleElementSelection(r,t,n){try{let i=t?this.getRangeFromPoint(t):null,a=i&&this.isRangeWithinElement(i,r)?i:null;if(Gu(r),n){let o=this.pins.find(l=>l.id===n);if(o){let l=await ji(r,a);o.anchor=l.anchor,o.scrollY=l.scrollY,o.percent=l.percent,o.containerSelector=l.containerSelector,o.textElementSelector=l.textElementSelector,o.isInvalid=!1,await Be(o.id,{anchor:o.anchor,scrollY:o.scrollY,percent:o.percent,containerSelector:o.containerSelector,textElementSelector:o.textElementSelector,isInvalid:!1}),this.renderPinList(),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\u6210\u529F"),console.log(`[Page Pins] Pin rebound: ${o.label}`)}}else{let o=await ji(r,a);await tn(o),this.pins.push(o),this.renderPinList(o.id),console.log(`[Page Pins] Element Pin created: ${o.label}`)}}catch(i){console.error("[Page Pins] Failed to process element selection:",i),this.showToast("\u65E0\u6CD5\u521B\u5EFA\u8BE5\u4F4D\u7F6E\u7684 Pin","error")}}startRebind(r){this.rebindPinId=r,this.setSelectionMode(!0),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\uFF1A\u8BF7\u70B9\u51FB\u9875\u9762\u5143\u7D20"),console.log(`[Page Pins] Started rebinding for pin: ${r}. Please click on an element.`)}mount(){let r=async()=>{document.body?(document.body.prepend(this.hostElement),console.log("[Page Pins] Top bar mounted successfully"),this.injectSearchHighlightStyle(),await this.loadPins()):console.error("[Page Pins] document.body not available")};document.readyState==="loading"?(document.addEventListener("DOMContentLoaded",r),console.log("[Page Pins] Waiting for DOMContentLoaded...")):r()}injectSearchHighlightStyle(){if(document.getElementById("page-pins-search-style"))return;let r=document.createElement("style");r.id="page-pins-search-style",r.textContent=`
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
        `,document.head.appendChild(r)}unmount(){this.hostElement.remove(),console.log("[Page Pins] Top bar unmounted")}getAnchorScope(r,t){if(r.textElementSelector)try{let n=document.querySelector(r.textElementSelector);if(n)return n}catch(n){console.warn("[Page Pins] Invalid text element selector:",r.textElementSelector,n)}if(t instanceof Element&&t!==document.body)return t}async isElementPinValid(r){if(!r.anchor)return!1;let t=Di(r.containerSelector),n=await this.resolveAnchorRange(r,t);if(r.anchor.exact.startsWith("[IMG:")){let i=this.getAnchorScope(r,t);return!!await Bu(r.anchor,i)}return!!n}async resolveAnchorRange(r,t){if(!r.anchor||r.anchor.exact.startsWith("[IMG:"))return null;let n=this.getAnchorScope(r,t),i=t instanceof Element?t:document.body,a=i!==n?i:void 0,o=n||i;return await WP(r.anchor,n,a,r.scrollY,t,o)}async loadPins(){try{this.pins=await Ju();for(let r of this.pins)r.type==="element"&&r.anchor&&await this.isElementPinValid(r)&&r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}));this.renderPinList(),console.log(`[Page Pins] Loaded ${this.pins.length} pins for current URL`)}catch(r){console.error("[Page Pins] Failed to load pins:",r)}}renderPinList(r){let t=this.shadowRoot.getElementById("pin-list");if(t){if(this.pins.length===0){t.innerHTML='<span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>';return}t.innerHTML=this.pins.map(n=>{if(this.editingPinId===n.id)return`
                    <div class="pin-item editing" data-pin-id="${n.id}">
                        <input type="text" class="pin-input" value="${this.escapeHtml(n.label)}" data-pin-id="${n.id}" />
                    </div>
                `;let a=n.isInvalid?"invalid":"",o=n.isInvalid?`<button class="pin-rebind" data-pin-id="${n.id}" title="\u91CD\u65B0\u7ED1\u5B9A">\u21BB</button>`:"";return`
                <div class="pin-item ${a}" data-pin-id="${n.id}">
                    <span class="pin-label">${this.escapeHtml(n.label)}</span>
                    ${o}
                    <button class="pin-delete" data-pin-id="${n.id}" title="\u5220\u9664">\xD7</button>
                </div>
            `}).join(""),this.pins.forEach(n=>{let i=t.querySelector(`[data-pin-id="${n.id}"]`);if(!i)return;if(this.editingPinId===n.id){let o=i.querySelector(".pin-input");o&&(o.focus(),o.select(),o.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),this.saveRename(n.id,o.value)):l.key==="Escape"&&(l.preventDefault(),this.cancelRename(n))}),o.addEventListener("blur",()=>{setTimeout(()=>{this.editingPinId===n.id&&this.saveRename(n.id,o.value)},100)}),o.addEventListener("click",l=>l.stopPropagation()))}else{i.addEventListener("click",u=>{let c=u.target;if(c.classList.contains("pin-rebind")){u.stopPropagation(),this.startRebind(n.id);return}!c.classList.contains("pin-delete")&&!c.classList.contains("pin-rebind")&&!this.editingPinId&&this.navigateToPin(n)});let o=i.querySelector(".pin-label");o&&o.addEventListener("dblclick",u=>{u.stopPropagation(),this.startRename(n.id)});let l=i.querySelector(".pin-delete");l&&l.addEventListener("click",u=>{u.stopPropagation(),this.handleDeletePin(n.id)})}}),r&&this.startRename(r)}}startRename(r){this.editingPinId=r,this.renderPinList()}async saveRename(r,t){let n=this.pins.find(l=>l.id===r);if(!n)return;let a=t.trim()||n.defaultLabel,o=a.length>15?a.slice(0,15)+"\u2026":a;n.label=o,this.editingPinId=null;try{await Be(r,{label:o}),console.log(`[Page Pins] Pin renamed to: ${o}`)}catch(l){console.error("[Page Pins] Failed to save rename:",l)}this.renderPinList()}cancelRename(r){this.editingPinId=null,this.renderPinList()}escapeHtml(r){let t=document.createElement("div");return t.textContent=r,t.innerHTML}async navigateToPin(r){console.log(`[Page Pins] Navigating to pin: ${r.label}`);let t=Di(r.containerSelector);if(r.type==="element"&&r.anchor){let f=this.getAnchorScope(r,t);if(r.anchor.exact.startsWith("[IMG:")){let v=await Bu(r.anchor,f);if(v){await UP(v,t),Gu(v),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}let p=await this.resolveAnchorRange(r,t);if(p){await Wu(p,t),Hu(p),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}if(typeof r.scrollY=="number"&&(en(t,r.scrollY),await new Promise(v=>setTimeout(v,400)),p=await this.resolveAnchorRange(r,t),p)){await Wu(p,t),Hu(p),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}let n=t,{scrollHeight:i,clientHeight:a}=rr(n);if(i-a<=10){let f=Xr();f!==n&&(n=f)}let{scrollHeight:o,clientHeight:l}=rr(n),u=o-l,c=r.scrollY;if(u>10){let f=Math.round(r.percent/100*u);(c>u+10||c<0)&&(c=f)}en(n,c),n!==t&&t!==window&&en(t,c),this.showScrollMarker(c,n)}async markPinInvalid(r){r.isInvalid||(r.isInvalid=!0,await Be(r.id,{isInvalid:!0}),this.renderPinList()),this.showToast("\u5B9A\u4F4D\u5931\u8D25\uFF1A\u8BE5 Pin \u7684\u951A\u70B9\u5DF2\u5931\u6548\uFF08\u9875\u9762\u5185\u5BB9\u53EF\u80FD\u5DF2\u66F4\u65B0\uFF09","error")}showScrollMarker(r,t){let n=document.createElement("div");if(n.style.cssText=`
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
      `,document.head.appendChild(i)}document.body.appendChild(n),setTimeout(()=>n.remove(),2e3)}async handleDeletePin(r){try{await Xu(r),this.pins=this.pins.filter(t=>t.id!==r),this.renderPinList(),console.log(`[Page Pins] Pin deleted: ${r}`)}catch(t){console.error("[Page Pins] Failed to delete pin:",t)}}setupEventListeners(){let r=this.shadowRoot.getElementById("toggle-btn"),t=this.shadowRoot.getElementById("topbar");r&&t&&r.addEventListener("click",()=>{this.isCollapsed=!this.isCollapsed,t.classList.toggle("collapsed",this.isCollapsed),console.log(`[Page Pins] Top bar ${this.isCollapsed?"collapsed":"expanded"}`)});let n=this.shadowRoot.getElementById("add-pin-btn");n&&(n.addEventListener("mousedown",()=>{this.captureSelectionForPin(),this.triggerAddPinFromButton()}),n.addEventListener("click",()=>{this.triggerAddPinFromButton()}));let i=this.shadowRoot.getElementById("search-input");i&&(i.addEventListener("keydown",a=>{a.key==="Enter"?(a.preventDefault(),this.performSearch(i.value)):a.key==="Escape"&&(this.hideSearchResults(),i.blur())}),i.addEventListener("input",()=>{this.handleSearchInput(i.value)}),i.addEventListener("blur",()=>{setTimeout(()=>{this.hideSearchResults()},200)}),i.addEventListener("focus",()=>{i.value.trim()&&this.searchResults.length>0&&this.showSearchResults()}))}async handleAddPin(r){try{let t=r?this.getSelectionContext():null;if(this.pendingSelectionRange=null,this.pendingSelectionElement=null,t)try{let i=await ji(t.element,t.range);await tn(i),this.pins.push(i),this.renderPinList(i.id),console.log(`[Page Pins] Element Pin created from selection: ${i.label}`);return}catch(i){console.error("[Page Pins] Failed to create element pin from selection:",i)}let n=Qu();await tn(n),this.pins.push(n),this.renderPinList(n.id),console.log(`[Page Pins] Pin created: ${n.label} at scrollY=${n.scrollY}`)}catch(t){console.error("[Page Pins] Failed to create pin:",t)}}createPagePin(){this.handleAddPin(!1)}initializeChunks(){if(!this.chunksInitialized)try{this.pageChunks=KP(),this.chunksInitialized=!0,console.log(`[Page Pins] Initialized ${this.pageChunks.length} text chunks for search`)}catch(r){console.error("[Page Pins] Failed to initialize chunks:",r),this.pageChunks=[]}}handleSearchInput(r){if(this.searchDebounceTimer!==null&&window.clearTimeout(this.searchDebounceTimer),!r.trim()){this.hideSearchResults();return}this.searchDebounceTimer=window.setTimeout(()=>{this.performSearch(r)},300)}performSearch(r){let t=r.trim();if(!t){this.hideSearchResults();return}this.initializeChunks(),this.searchResults=zP(t,this.pageChunks),console.log(`[Page Pins] Search "${t}": found ${this.searchResults.length} results`),this.renderSearchResults(t)}renderSearchResults(r){let t=this.shadowRoot.getElementById("search-results");if(t){if(this.searchResults.length===0)t.innerHTML=`
                <div class="search-no-result">\u65E0\u5339\u914D\u7ED3\u679C</div>
            `;else{let n=`<div class="search-result-count">\u627E\u5230 ${this.searchResults.length} \u4E2A\u7ED3\u679C</div>`,i=this.searchResults.slice(0,50).map((o,l)=>{let u=this.highlightMatches(o.snippet,o.matchRanges);return`
                    <div class="search-result-item" data-result-index="${l}">
                        ${u}
                    </div>
                `}).join("");t.innerHTML=n+i,t.querySelectorAll(".search-result-item").forEach((o,l)=>{o.addEventListener("mousedown",u=>{u.preventDefault(),u.stopPropagation();let c=this.searchResults[l];c&&this.navigateToSearchResult(c)})})}this.showSearchResults()}}highlightMatches(r,t){if(t.length===0)return this.escapeHtml(r);let n=[...t].sort((a,o)=>o.start-a.start),i=r;for(let a of n){let o=i.substring(0,a.start),l=i.substring(a.start,a.end),u=i.substring(a.end);i=o+`\0HIGHLIGHT_START\0${l}\0HIGHLIGHT_END\0`+u}return i=this.escapeHtml(i),i=i.replace(/\u0000HIGHLIGHT_START\u0000/g,'<span class="search-result-highlight">'),i=i.replace(/\u0000HIGHLIGHT_END\u0000/g,"</span>"),i}showSearchResults(){let r=this.shadowRoot.getElementById("search-results");r&&(r.style.display="block")}hideSearchResults(){let r=this.shadowRoot.getElementById("search-results");r&&(r.style.display="none"),this.clearSearchHighlight()}navigateToSearchResult(r){console.log("[Page Pins] Navigating to search result");try{let t=r.chunk.range;if(!t.commonAncestorContainer||!document.contains(t.commonAncestorContainer)){this.showToast("\u8BE5\u4F4D\u7F6E\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u641C\u7D22","error");return}let n=r.chunk.element;if(!document.contains(n)){this.showToast("\u8BE5\u4F4D\u7F6E\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u641C\u7D22","error");return}n.scrollIntoView({behavior:"smooth",block:"center",inline:"nearest"}),this.highlightSearchKeyword(r),setTimeout(()=>{this.hideSearchResults()},50)}catch(t){console.error("[Page Pins] Failed to navigate to search result:",t),this.showToast("\u8DF3\u8F6C\u5931\u8D25","error")}}highlightSearchTarget(r){this.clearSearchHighlight(),r instanceof HTMLElement&&(r.classList.add("page-pins-search-highlight"),this.currentSearchHighlight=r,setTimeout(()=>{this.clearSearchHighlight()},2e3))}highlightSearchKeyword(r){this.clearSearchHighlight();try{let n=this.shadowRoot.getElementById("search-input")?.value?.trim();if(!n){this.highlightSearchTarget(r.chunk.element);return}let i=YP(r.chunk,r.matchIndex,n.length);if(i){let a=document.createElement("mark");a.className="page-pins-search-highlight",a.style.cssText="background-color: #ffeb3b !important; outline: 2px solid #ff9800 !important; outline-offset: 1px; border-radius: 2px; padding: 0 2px;";try{i.surroundContents(a),this.currentSearchHighlight=a,setTimeout(()=>{this.clearSearchHighlight()},2e3);return}catch{console.warn("[Page Pins] Could not wrap text with mark, falling back to element highlight")}}this.highlightSearchTarget(r.chunk.element)}catch(t){console.error("[Page Pins] Failed to highlight keyword:",t),this.highlightSearchTarget(r.chunk.element)}}clearSearchHighlight(){if(this.currentSearchHighlight&&this.currentSearchHighlight.tagName==="MARK"){let r=this.currentSearchHighlight,t=r.parentNode;if(t){for(;r.firstChild;)t.insertBefore(r.firstChild,r);t.removeChild(r)}this.currentSearchHighlight=null}else this.currentSearchHighlight&&(this.currentSearchHighlight.classList.remove("page-pins-search-highlight"),this.currentSearchHighlight=null);document.querySelectorAll(".page-pins-search-highlight").forEach(r=>{r.classList.remove("page-pins-search-highlight")}),document.querySelectorAll("mark.page-pins-search-highlight").forEach(r=>{let t=r.parentNode;if(t){for(;r.firstChild;)t.insertBefore(r.firstChild,r);t.removeChild(r)}})}};var QP=new Li;QP.mount();chrome.runtime.onMessage.addListener((e,r,t)=>{e.type==="CREATE_PAGE_PIN"&&(console.log("[Page Pins] Received CREATE_PAGE_PIN command from keyboard shortcut"),QP.createPagePin())});console.log("[Page Pins] Content script loaded");})();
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
