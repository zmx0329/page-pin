"use strict";(()=>{var Z0=Object.create;var Ku=Object.defineProperty;var eP=Object.getOwnPropertyDescriptor;var rP=Object.getOwnPropertyNames;var tP=Object.getPrototypeOf,nP=Object.prototype.hasOwnProperty;var s=(e,r)=>()=>(r||e((r={exports:{}}).exports,r),r.exports);var iP=(e,r,t,n)=>{if(r&&typeof r=="object"||typeof r=="function")for(let i of rP(r))!nP.call(e,i)&&i!==t&&Ku(e,i,{get:()=>r[i],enumerable:!(n=eP(r,i))||n.enumerable});return e};var y=(e,r,t)=>(t=e!=null?Z0(tP(e)):{},iP(r||!e||!e.__esModule?Ku(t,"default",{value:e,enumerable:!0}):t,e));var C=s((hG,Zu)=>{"use strict";Zu.exports=function(e){try{return!!e()}catch{return!0}}});var wr=s((mG,el)=>{"use strict";var oP=C();el.exports=!oP(function(){var e=function(){}.bind();return typeof e!="function"||e.hasOwnProperty("prototype")})});var A=s((gG,nl)=>{"use strict";var rl=wr(),tl=Function.prototype,Ui=tl.call,sP=rl&&tl.bind.bind(Ui,Ui);nl.exports=rl?sP:function(e){return function(){return Ui.apply(e,arguments)}}});var B=s((yG,il)=>{"use strict";var uP=A();il.exports=uP({}.isPrototypeOf)});var R=s((Ki,al)=>{"use strict";var et=function(e){return e&&e.Math===Math&&e};al.exports=et(typeof globalThis=="object"&&globalThis)||et(typeof window=="object"&&window)||et(typeof self=="object"&&self)||et(typeof global=="object"&&global)||et(typeof Ki=="object"&&Ki)||function(){return this}()||Function("return this")()});var Er=s((bG,ll)=>{"use strict";var lP=wr(),ul=Function.prototype,ol=ul.apply,sl=ul.call;ll.exports=typeof Reflect=="object"&&Reflect.apply||(lP?sl.bind(ol):function(){return sl.apply(ol,arguments)})});var qe=s((qG,fl)=>{"use strict";var cl=A(),cP=cl({}.toString),fP=cl("".slice);fl.exports=function(e){return fP(cP(e),8,-1)}});var rt=s((xG,pl)=>{"use strict";var pP=qe(),vP=A();pl.exports=function(e){if(pP(e)==="Function")return vP(e)}});var N=s((SG,vl)=>{"use strict";var Vi=typeof document=="object"&&document.all;vl.exports=typeof Vi>"u"&&Vi!==void 0?function(e){return typeof e=="function"||e===Vi}:function(e){return typeof e=="function"}});var H=s((wG,dl)=>{"use strict";var dP=C();dl.exports=!dP(function(){return Object.defineProperty({},1,{get:function(){return 7}})[1]!==7})});var D=s((EG,hl)=>{"use strict";var hP=wr(),nn=Function.prototype.call;hl.exports=hP?nn.bind(nn):function(){return nn.apply(nn,arguments)}});var zi=s(yl=>{"use strict";var ml={}.propertyIsEnumerable,gl=Object.getOwnPropertyDescriptor,mP=gl&&!ml.call({1:2},1);yl.f=mP?function(r){var t=gl(this,r);return!!t&&t.enumerable}:ml});var He=s((PG,bl)=>{"use strict";bl.exports=function(e,r){return{enumerable:!(e&1),configurable:!(e&2),writable:!(e&4),value:r}}});var an=s((OG,ql)=>{"use strict";var gP=A(),yP=C(),bP=qe(),Yi=Object,qP=gP("".split);ql.exports=yP(function(){return!Yi("z").propertyIsEnumerable(0)})?function(e){return bP(e)==="String"?qP(e,""):Yi(e)}:Yi});var tr=s((IG,xl)=>{"use strict";xl.exports=function(e){return e==null}});var nr=s((CG,Sl)=>{"use strict";var xP=tr(),SP=TypeError;Sl.exports=function(e){if(xP(e))throw new SP("Can't call method on "+e);return e}});var Ee=s((kG,wl)=>{"use strict";var wP=an(),EP=nr();wl.exports=function(e){return wP(EP(e))}});var L=s((RG,El)=>{"use strict";var TP=N();El.exports=function(e){return typeof e=="object"?e!==null:TP(e)}});var K=s((_G,Tl)=>{"use strict";Tl.exports={}});var G=s((AG,Ol)=>{"use strict";var Qi=K(),Ji=R(),PP=N(),Pl=function(e){return PP(e)?e:void 0};Ol.exports=function(e,r){return arguments.length<2?Pl(Qi[e])||Pl(Ji[e]):Qi[e]&&Qi[e][r]||Ji[e]&&Ji[e][r]}});var Tr=s((NG,kl)=>{"use strict";var OP=R(),Il=OP.navigator,Cl=Il&&Il.userAgent;kl.exports=Cl?String(Cl):""});var Pr=s((MG,jl)=>{"use strict";var Ml=R(),Xi=Tr(),Rl=Ml.process,_l=Ml.Deno,Al=Rl&&Rl.versions||_l&&_l.version,Nl=Al&&Al.v8,ve,on;Nl&&(ve=Nl.split("."),on=ve[0]>0&&ve[0]<4?1:+(ve[0]+ve[1]));!on&&Xi&&(ve=Xi.match(/Edge\/(\d+)/),(!ve||ve[1]>=74)&&(ve=Xi.match(/Chrome\/(\d+)/),ve&&(on=+ve[1])));jl.exports=on});var ir=s((jG,$l)=>{"use strict";var Ll=Pr(),IP=C(),CP=R(),kP=CP.String;$l.exports=!!Object.getOwnPropertySymbols&&!IP(function(){var e=Symbol("symbol detection");return!kP(e)||!(Object(e)instanceof Symbol)||!Symbol.sham&&Ll&&Ll<41})});var Zi=s((LG,Fl)=>{"use strict";var RP=ir();Fl.exports=RP&&!Symbol.sham&&typeof Symbol.iterator=="symbol"});var Or=s(($G,Dl)=>{"use strict";var _P=G(),AP=N(),NP=B(),MP=Zi(),jP=Object;Dl.exports=MP?function(e){return typeof e=="symbol"}:function(e){var r=_P("Symbol");return AP(r)&&NP(r.prototype,jP(e))}});var Ge=s((FG,Bl)=>{"use strict";var LP=String;Bl.exports=function(e){try{return LP(e)}catch{return"Object"}}});var F=s((DG,Hl)=>{"use strict";var $P=N(),FP=Ge(),DP=TypeError;Hl.exports=function(e){if($P(e))return e;throw new DP(FP(e)+" is not a function")}});var sn=s((BG,Gl)=>{"use strict";var BP=F(),HP=tr();Gl.exports=function(e,r){var t=e[r];return HP(t)?void 0:BP(t)}});var Ul=s((HG,Wl)=>{"use strict";var ea=D(),ra=N(),ta=L(),GP=TypeError;Wl.exports=function(e,r){var t,n;if(r==="string"&&ra(t=e.toString)&&!ta(n=ea(t,e))||ra(t=e.valueOf)&&!ta(n=ea(t,e))||r!=="string"&&ra(t=e.toString)&&!ta(n=ea(t,e)))return n;throw new GP("Can't convert object to primitive value")}});var J=s((GG,Kl)=>{"use strict";Kl.exports=!0});var Yl=s((WG,zl)=>{"use strict";var Vl=R(),WP=Object.defineProperty;zl.exports=function(e,r){try{WP(Vl,e,{value:r,configurable:!0,writable:!0})}catch{Vl[e]=r}return r}});var tt=s((UG,Xl)=>{"use strict";var UP=J(),KP=R(),VP=Yl(),Ql="__core-js_shared__",Jl=Xl.exports=KP[Ql]||VP(Ql,{});(Jl.versions||(Jl.versions=[])).push({version:"3.48.0",mode:UP?"pure":"global",copyright:"\xA9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.",license:"https://github.com/zloirock/core-js/blob/v3.48.0/LICENSE",source:"https://github.com/zloirock/core-js"})});var ar=s((KG,ec)=>{"use strict";var Zl=tt();ec.exports=function(e,r){return Zl[e]||(Zl[e]=r||{})}});var Z=s((VG,rc)=>{"use strict";var zP=nr(),YP=Object;rc.exports=function(e){return YP(zP(e))}});var W=s((zG,tc)=>{"use strict";var QP=A(),JP=Z(),XP=QP({}.hasOwnProperty);tc.exports=Object.hasOwn||function(r,t){return XP(JP(r),t)}});var Ir=s((YG,nc)=>{"use strict";var ZP=A(),eO=0,rO=Math.random(),tO=ZP(1.1.toString);nc.exports=function(e){return"Symbol("+(e===void 0?"":e)+")_"+tO(++eO+rO,36)}});var _=s((QG,ac)=>{"use strict";var nO=R(),iO=ar(),ic=W(),aO=Ir(),oO=ir(),sO=Zi(),Cr=nO.Symbol,na=iO("wks"),uO=sO?Cr.for||Cr:Cr&&Cr.withoutSetter||aO;ac.exports=function(e){return ic(na,e)||(na[e]=oO&&ic(Cr,e)?Cr[e]:uO("Symbol."+e)),na[e]}});var lc=s((JG,uc)=>{"use strict";var lO=D(),oc=L(),sc=Or(),cO=sn(),fO=Ul(),pO=_(),vO=TypeError,dO=pO("toPrimitive");uc.exports=function(e,r){if(!oc(e)||sc(e))return e;var t=cO(e,dO),n;if(t){if(r===void 0&&(r="default"),n=lO(t,e,r),!oc(n)||sc(n))return n;throw new vO("Can't convert object to primitive value")}return r===void 0&&(r="number"),fO(e,r)}});var un=s((XG,cc)=>{"use strict";var hO=lc(),mO=Or();cc.exports=function(e){var r=hO(e,"string");return mO(r)?r:r+""}});var ln=s((ZG,pc)=>{"use strict";var gO=R(),fc=L(),ia=gO.document,yO=fc(ia)&&fc(ia.createElement);pc.exports=function(e){return yO?ia.createElement(e):{}}});var aa=s((e5,vc)=>{"use strict";var bO=H(),qO=C(),xO=ln();vc.exports=!bO&&!qO(function(){return Object.defineProperty(xO("div"),"a",{get:function(){return 7}}).a!==7})});var nt=s(hc=>{"use strict";var SO=H(),wO=D(),EO=zi(),TO=He(),PO=Ee(),OO=un(),IO=W(),CO=aa(),dc=Object.getOwnPropertyDescriptor;hc.f=SO?dc:function(r,t){if(r=PO(r),t=OO(t),CO)try{return dc(r,t)}catch{}if(IO(r,t))return TO(!wO(EO.f,r,t),r[t])}});var oa=s((t5,mc)=>{"use strict";var kO=C(),RO=N(),_O=/#|\.prototype\./,it=function(e,r){var t=NO[AO(e)];return t===jO?!0:t===MO?!1:RO(r)?kO(r):!!r},AO=it.normalize=function(e){return String(e).replace(_O,".").toLowerCase()},NO=it.data={},MO=it.NATIVE="N",jO=it.POLYFILL="P";mc.exports=it});var V=s((n5,yc)=>{"use strict";var gc=rt(),LO=F(),$O=wr(),FO=gc(gc.bind);yc.exports=function(e,r){return LO(e),r===void 0?e:$O?FO(e,r):function(){return e.apply(r,arguments)}}});var sa=s((i5,bc)=>{"use strict";var DO=H(),BO=C();bc.exports=DO&&BO(function(){return Object.defineProperty(function(){},"prototype",{value:42,writable:!1}).prototype!==42})});var Q=s((a5,qc)=>{"use strict";var HO=L(),GO=String,WO=TypeError;qc.exports=function(e){if(HO(e))return e;throw new WO(GO(e)+" is not an object")}});var ee=s(Sc=>{"use strict";var UO=H(),KO=aa(),VO=sa(),cn=Q(),xc=un(),zO=TypeError,ua=Object.defineProperty,YO=Object.getOwnPropertyDescriptor,la="enumerable",ca="configurable",fa="writable";Sc.f=UO?VO?function(r,t,n){if(cn(r),t=xc(t),cn(n),typeof r=="function"&&t==="prototype"&&"value"in n&&fa in n&&!n[fa]){var i=YO(r,t);i&&i[fa]&&(r[t]=n.value,n={configurable:ca in n?n[ca]:i[ca],enumerable:la in n?n[la]:i[la],writable:!1})}return ua(r,t,n)}:ua:function(r,t,n){if(cn(r),t=xc(t),cn(n),KO)try{return ua(r,t,n)}catch{}if("get"in n||"set"in n)throw new zO("Accessors not supported");return"value"in n&&(r[t]=n.value),r}});var xe=s((s5,wc)=>{"use strict";var QO=H(),JO=ee(),XO=He();wc.exports=QO?function(e,r,t){return JO.f(e,r,XO(1,t))}:function(e,r,t){return e[r]=t,e}});var b=s((u5,Tc)=>{"use strict";var at=R(),ZO=Er(),eI=rt(),rI=N(),tI=nt().f,nI=oa(),kr=K(),iI=V(),Rr=xe(),Ec=W();tt();var aI=function(e){var r=function(t,n,i){if(this instanceof r){switch(arguments.length){case 0:return new e;case 1:return new e(t);case 2:return new e(t,n)}return new e(t,n,i)}return ZO(e,this,arguments)};return r.prototype=e.prototype,r};Tc.exports=function(e,r){var t=e.target,n=e.global,i=e.stat,a=e.proto,o=n?at:i?at[t]:at[t]&&at[t].prototype,l=n?kr:kr[t]||Rr(kr,t,{})[t],u=l.prototype,c,f,p,v,d,h,m,g,q;for(v in r)c=nI(n?v:t+(i?".":"#")+v,e.forced),f=!c&&o&&Ec(o,v),h=l[v],f&&(e.dontCallGetSet?(q=tI(o,v),m=q&&q.value):m=o[v]),d=f&&m?m:r[v],!(!c&&!a&&typeof h==typeof d)&&(e.bind&&f?g=iI(d,at):e.wrap&&f?g=aI(d):a&&rI(d)?g=eI(d):g=d,(e.sham||d&&d.sham||h&&h.sham)&&Rr(g,"sham",!0),Rr(l,v,g),a&&(p=t+"Prototype",Ec(kr,p)||Rr(kr,p,{}),Rr(kr[p],v,d),e.real&&u&&(c||!u[v])&&Rr(u,v,d)))}});var Te=s((l5,Pc)=>{"use strict";var oI=qe();Pc.exports=Array.isArray||function(r){return oI(r)==="Array"}});var fn=s((c5,Ic)=>{"use strict";var sI=_(),uI=sI("toStringTag"),Oc={};Oc[uI]="z";Ic.exports=String(Oc)==="[object z]"});var ot=s((f5,Cc)=>{"use strict";var lI=fn(),cI=N(),pn=qe(),fI=_(),pI=fI("toStringTag"),vI=Object,dI=pn(function(){return arguments}())==="Arguments",hI=function(e,r){try{return e[r]}catch{}};Cc.exports=lI?pn:function(e){var r,t,n;return e===void 0?"Undefined":e===null?"Null":typeof(t=hI(r=vI(e),pI))=="string"?t:dI?pn(r):(n=pn(r))==="Object"&&cI(r.callee)?"Arguments":n}});var va=s((p5,kc)=>{"use strict";var mI=A(),gI=N(),pa=tt(),yI=mI(Function.toString);gI(pa.inspectSource)||(pa.inspectSource=function(e){return yI(e)});kc.exports=pa.inspectSource});var ut=s((v5,Mc)=>{"use strict";var bI=A(),qI=C(),Rc=N(),xI=ot(),SI=G(),wI=va(),_c=function(){},Ac=SI("Reflect","construct"),da=/^\s*(?:class|function)\b/,EI=bI(da.exec),TI=!da.test(_c),st=function(r){if(!Rc(r))return!1;try{return Ac(_c,[],r),!0}catch{return!1}},Nc=function(r){if(!Rc(r))return!1;switch(xI(r)){case"AsyncFunction":case"GeneratorFunction":case"AsyncGeneratorFunction":return!1}try{return TI||!!EI(da,wI(r))}catch{return!0}};Nc.sham=!0;Mc.exports=!Ac||qI(function(){var e;return st(st.call)||!st(Object)||!st(function(){e=!0})||e})?Nc:st});var Lc=s((d5,jc)=>{"use strict";var PI=Math.ceil,OI=Math.floor;jc.exports=Math.trunc||function(r){var t=+r;return(t>0?OI:PI)(t)}});var vn=s((h5,$c)=>{"use strict";var II=Lc();$c.exports=function(e){var r=+e;return r!==r||r===0?0:II(r)}});var ha=s((m5,Fc)=>{"use strict";var CI=vn(),kI=Math.max,RI=Math.min;Fc.exports=function(e,r){var t=CI(e);return t<0?kI(t+r,0):RI(t,r)}});var ma=s((g5,Dc)=>{"use strict";var _I=vn(),AI=Math.min;Dc.exports=function(e){var r=_I(e);return r>0?AI(r,9007199254740991):0}});var ue=s((y5,Bc)=>{"use strict";var NI=ma();Bc.exports=function(e){return NI(e.length)}});var _r=s((b5,Hc)=>{"use strict";var MI=H(),jI=ee(),LI=He();Hc.exports=function(e,r,t){MI?jI.f(e,r,LI(0,t)):e[r]=t}});var Ar=s((q5,Gc)=>{"use strict";var $I=H(),FI=Te(),DI=TypeError,BI=Object.getOwnPropertyDescriptor,HI=$I&&!function(){if(this!==void 0)return!0;try{Object.defineProperty([],"length",{writable:!1}).length=1}catch(e){return e instanceof TypeError}}();Gc.exports=HI?function(e,r){if(FI(e)&&!BI(e,"length").writable)throw new DI("Cannot set read only .length");return e.length=r}:function(e,r){return e.length=r}});var lt=s((x5,Wc)=>{"use strict";var GI=C(),WI=_(),UI=Pr(),KI=WI("species");Wc.exports=function(e){return UI>=51||!GI(function(){var r=[],t=r.constructor={};return t[KI]=function(){return{foo:1}},r[e](Boolean).foo!==1})}});var or=s((S5,Uc)=>{"use strict";var VI=A();Uc.exports=VI([].slice)});var zc=s(()=>{"use strict";var zI=b(),Kc=Te(),YI=ut(),QI=L(),Vc=ha(),JI=ue(),XI=Ee(),ZI=_r(),eC=Ar(),rC=_(),tC=lt(),nC=or(),iC=tC("slice"),aC=rC("species"),ga=Array,oC=Math.max;zI({target:"Array",proto:!0,forced:!iC},{slice:function(r,t){var n=XI(this),i=JI(n),a=Vc(r,i),o=Vc(t===void 0?i:t,i),l,u,c;if(Kc(n)&&(l=n.constructor,YI(l)&&(l===ga||Kc(l.prototype))?l=void 0:QI(l)&&(l=l[aC],l===null&&(l=void 0)),l===ga||l===void 0))return nC(n,a,o);for(u=new(l===void 0?ga:l)(oC(o-a,0)),c=0;a<o;a++,c++)a in n&&ZI(u,c,n[a]);return eC(u,c),u}})});var ae=s((T5,Yc)=>{"use strict";var sC=R(),uC=K();Yc.exports=function(e,r){var t=uC[e+"Prototype"],n=t&&t[r];if(n)return n;var i=sC[e],a=i&&i.prototype;return a&&a[r]}});var Jc=s((P5,Qc)=>{"use strict";zc();var lC=ae();Qc.exports=lC("Array","slice")});var Zc=s((O5,Xc)=>{"use strict";var cC=B(),fC=Jc(),ya=Array.prototype;Xc.exports=function(e){var r=e.slice;return e===ya||cC(ya,e)&&r===ya.slice?fC:r}});var rf=s((I5,ef)=>{"use strict";var pC=Zc();ef.exports=pC});var nf=s((C5,tf)=>{"use strict";var vC=rf();tf.exports=vC});var of=s((k5,af)=>{"use strict";var dC=nf();af.exports=dC});var ba=s((R5,sf)=>{"use strict";sf.exports=of()});var Nr=s((_5,uf)=>{uf.exports=ba()});var We=s((A5,lf)=>{"use strict";var hC=ot(),mC=String;lf.exports=function(e){if(hC(e)==="Symbol")throw new TypeError("Cannot convert a Symbol value to a string");return mC(e)}});var vf=s((N5,pf)=>{"use strict";var qa=A(),gC=vn(),yC=We(),bC=nr(),qC=qa("".charAt),cf=qa("".charCodeAt),xC=qa("".slice),ff=function(e){return function(r,t){var n=yC(bC(r)),i=gC(t),a=n.length,o,l;return i<0||i>=a?e?"":void 0:(o=cf(n,i),o<55296||o>56319||i+1===a||(l=cf(n,i+1))<56320||l>57343?e?qC(n,i):o:e?xC(n,i,i+2):(o-55296<<10)+(l-56320)+65536)}};pf.exports={codeAt:ff(!1),charAt:ff(!0)}});var mf=s((M5,hf)=>{"use strict";var SC=R(),wC=N(),df=SC.WeakMap;hf.exports=wC(df)&&/native code/.test(String(df))});var ct=s((j5,yf)=>{"use strict";var EC=ar(),TC=Ir(),gf=EC("keys");yf.exports=function(e){return gf[e]||(gf[e]=TC(e))}});var Mr=s((L5,bf)=>{"use strict";bf.exports={}});var Ue=s(($5,Sf)=>{"use strict";var PC=mf(),xf=R(),OC=L(),IC=xe(),xa=W(),Sa=tt(),CC=ct(),kC=Mr(),qf="Object already initialized",wa=xf.TypeError,RC=xf.WeakMap,dn,ft,hn,_C=function(e){return hn(e)?ft(e):dn(e,{})},AC=function(e){return function(r){var t;if(!OC(r)||(t=ft(r)).type!==e)throw new wa("Incompatible receiver, "+e+" required");return t}};PC||Sa.state?(de=Sa.state||(Sa.state=new RC),de.get=de.get,de.has=de.has,de.set=de.set,dn=function(e,r){if(de.has(e))throw new wa(qf);return r.facade=e,de.set(e,r),r},ft=function(e){return de.get(e)||{}},hn=function(e){return de.has(e)}):(sr=CC("state"),kC[sr]=!0,dn=function(e,r){if(xa(e,sr))throw new wa(qf);return r.facade=e,IC(e,sr,r),r},ft=function(e){return xa(e,sr)?e[sr]:{}},hn=function(e){return xa(e,sr)});var de,sr;Sf.exports={set:dn,get:ft,has:hn,enforce:_C,getterFor:AC}});var Tf=s((F5,Ef)=>{"use strict";var Ea=H(),NC=W(),wf=Function.prototype,MC=Ea&&Object.getOwnPropertyDescriptor,Ta=NC(wf,"name"),jC=Ta&&function(){}.name==="something",LC=Ta&&(!Ea||Ea&&MC(wf,"name").configurable);Ef.exports={EXISTS:Ta,PROPER:jC,CONFIGURABLE:LC}});var Pa=s((D5,Of)=>{"use strict";var $C=Ee(),FC=ha(),DC=ue(),Pf=function(e){return function(r,t,n){var i=$C(r),a=DC(i);if(a===0)return!e&&-1;var o=FC(n,a),l;if(e&&t!==t){for(;a>o;)if(l=i[o++],l!==l)return!0}else for(;a>o;o++)if((e||o in i)&&i[o]===t)return e||o||0;return!e&&-1}};Of.exports={includes:Pf(!0),indexOf:Pf(!1)}});var Ia=s((B5,Cf)=>{"use strict";var BC=A(),Oa=W(),HC=Ee(),GC=Pa().indexOf,WC=Mr(),If=BC([].push);Cf.exports=function(e,r){var t=HC(e),n=0,i=[],a;for(a in t)!Oa(WC,a)&&Oa(t,a)&&If(i,a);for(;r.length>n;)Oa(t,a=r[n++])&&(~GC(i,a)||If(i,a));return i}});var mn=s((H5,kf)=>{"use strict";kf.exports=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"]});var gn=s((G5,Rf)=>{"use strict";var UC=Ia(),KC=mn();Rf.exports=Object.keys||function(r){return UC(r,KC)}});var Ca=s(_f=>{"use strict";var VC=H(),zC=sa(),YC=ee(),QC=Q(),JC=Ee(),XC=gn();_f.f=VC&&!zC?Object.defineProperties:function(r,t){QC(r);for(var n=JC(t),i=XC(t),a=i.length,o=0,l;a>o;)YC.f(r,l=i[o++],n[l]);return r}});var ka=s((U5,Af)=>{"use strict";var ZC=G();Af.exports=ZC("document","documentElement")});var Ke=s((K5,Df)=>{"use strict";var ek=Q(),rk=Ca(),Nf=mn(),tk=Mr(),nk=ka(),ik=ln(),ak=ct(),Mf=">",jf="<",_a="prototype",Aa="script",$f=ak("IE_PROTO"),Ra=function(){},Ff=function(e){return jf+Aa+Mf+e+jf+"/"+Aa+Mf},Lf=function(e){e.write(Ff("")),e.close();var r=e.parentWindow.Object;return e=null,r},ok=function(){var e=ik("iframe"),r="java"+Aa+":",t;return e.style.display="none",nk.appendChild(e),e.src=String(r),t=e.contentWindow.document,t.open(),t.write(Ff("document.F=Object")),t.close(),t.F},yn,bn=function(){try{yn=new ActiveXObject("htmlfile")}catch{}bn=typeof document<"u"?document.domain&&yn?Lf(yn):ok():Lf(yn);for(var e=Nf.length;e--;)delete bn[_a][Nf[e]];return bn()};tk[$f]=!0;Df.exports=Object.create||function(r,t){var n;return r!==null?(Ra[_a]=ek(r),n=new Ra,Ra[_a]=null,n[$f]=r):n=bn(),t===void 0?n:rk.f(n,t)}});var Na=s((V5,Bf)=>{"use strict";var sk=C();Bf.exports=!sk(function(){function e(){}return e.prototype.constructor=null,Object.getPrototypeOf(new e)!==e.prototype})});var pt=s((z5,Gf)=>{"use strict";var uk=W(),lk=N(),ck=Z(),fk=ct(),pk=Na(),Hf=fk("IE_PROTO"),Ma=Object,vk=Ma.prototype;Gf.exports=pk?Ma.getPrototypeOf:function(e){var r=ck(e);if(uk(r,Hf))return r[Hf];var t=r.constructor;return lk(t)&&r instanceof t?t.prototype:r instanceof Ma?vk:null}});var Pe=s((Y5,Wf)=>{"use strict";var dk=xe();Wf.exports=function(e,r,t,n){return n&&n.enumerable?e[r]=t:dk(e,r,t),e}});var Fa=s((Q5,Vf)=>{"use strict";var hk=C(),mk=N(),gk=L(),yk=Ke(),Uf=pt(),bk=Pe(),qk=_(),xk=J(),$a=qk("iterator"),Kf=!1,Oe,ja,La;[].keys&&(La=[].keys(),"next"in La?(ja=Uf(Uf(La)),ja!==Object.prototype&&(Oe=ja)):Kf=!0);var Sk=!gk(Oe)||hk(function(){var e={};return Oe[$a].call(e)!==e});Sk?Oe={}:xk&&(Oe=yk(Oe));mk(Oe[$a])||bk(Oe,$a,function(){return this});Vf.exports={IteratorPrototype:Oe,BUGGY_SAFARI_ITERATORS:Kf}});var Yf=s((J5,zf)=>{"use strict";var wk=fn(),Ek=ot();zf.exports=wk?{}.toString:function(){return"[object "+Ek(this)+"]"}});var Ie=s((X5,Jf)=>{"use strict";var Tk=fn(),Pk=ee().f,Ok=xe(),Ik=W(),Ck=Yf(),kk=_(),Qf=kk("toStringTag");Jf.exports=function(e,r,t,n){var i=t?e:e&&e.prototype;i&&(Ik(i,Qf)||Pk(i,Qf,{configurable:!0,value:r}),n&&!Tk&&Ok(i,"toString",Ck))}});var ur=s((Z5,Xf)=>{"use strict";Xf.exports={}});var ep=s((eW,Zf)=>{"use strict";var Rk=Fa().IteratorPrototype,_k=Ke(),Ak=He(),Nk=Ie(),Mk=ur(),jk=function(){return this};Zf.exports=function(e,r,t,n){var i=r+" Iterator";return e.prototype=_k(Rk,{next:Ak(+!n,t)}),Nk(e,i,!1,!0),Mk[i]=jk,e}});var tp=s((rW,rp)=>{"use strict";var Lk=A(),$k=F();rp.exports=function(e,r,t){try{return Lk($k(Object.getOwnPropertyDescriptor(e,r)[t]))}catch{}}});var ip=s((tW,np)=>{"use strict";var Fk=L();np.exports=function(e){return Fk(e)||e===null}});var op=s((nW,ap)=>{"use strict";var Dk=ip(),Bk=String,Hk=TypeError;ap.exports=function(e){if(Dk(e))return e;throw new Hk("Can't set "+Bk(e)+" as a prototype")}});var vt=s((iW,sp)=>{"use strict";var Gk=tp(),Wk=L(),Uk=nr(),Kk=op();sp.exports=Object.setPrototypeOf||("__proto__"in{}?function(){var e=!1,r={},t;try{t=Gk(Object.prototype,"__proto__","set"),t(r,[]),e=r instanceof Array}catch{}return function(i,a){return Uk(i),Kk(a),Wk(i)&&(e?t(i,a):i.__proto__=a),i}}():void 0)});var Sn=s((aW,gp)=>{"use strict";var Vk=b(),zk=D(),qn=J(),hp=Tf(),Yk=N(),Qk=ep(),up=pt(),lp=vt(),Jk=Ie(),Xk=xe(),Da=Pe(),Zk=_(),cp=ur(),mp=Fa(),eR=hp.PROPER,rR=hp.CONFIGURABLE,fp=mp.IteratorPrototype,xn=mp.BUGGY_SAFARI_ITERATORS,dt=Zk("iterator"),pp="keys",ht="values",vp="entries",dp=function(){return this};gp.exports=function(e,r,t,n,i,a,o){Qk(t,r,n);var l=function(q){if(q===i&&v)return v;if(!xn&&q&&q in f)return f[q];switch(q){case pp:return function(){return new t(this,q)};case ht:return function(){return new t(this,q)};case vp:return function(){return new t(this,q)}}return function(){return new t(this)}},u=r+" Iterator",c=!1,f=e.prototype,p=f[dt]||f["@@iterator"]||i&&f[i],v=!xn&&p||l(i),d=r==="Array"&&f.entries||p,h,m,g;if(d&&(h=up(d.call(new e)),h!==Object.prototype&&h.next&&(!qn&&up(h)!==fp&&(lp?lp(h,fp):Yk(h[dt])||Da(h,dt,dp)),Jk(h,u,!0,!0),qn&&(cp[u]=dp))),eR&&i===ht&&p&&p.name!==ht&&(!qn&&rR?Xk(f,"name",ht):(c=!0,v=function(){return zk(p,this)})),i)if(m={values:l(ht),keys:a?v:l(pp),entries:l(vp)},o)for(g in m)(xn||c||!(g in f))&&Da(f,g,m[g]);else Vk({target:r,proto:!0,forced:xn||c},m);return(!qn||o)&&f[dt]!==v&&Da(f,dt,v,{name:i}),cp[r]=v,m}});var wn=s((oW,yp)=>{"use strict";yp.exports=function(e,r){return{value:e,done:r}}});var lr=s(()=>{"use strict";var tR=vf().charAt,nR=We(),qp=Ue(),iR=Sn(),bp=wn(),xp="String Iterator",aR=qp.set,oR=qp.getterFor(xp);iR(String,"String",function(e){aR(this,{type:xp,string:nR(e),index:0})},function(){var r=oR(this),t=r.string,n=r.index,i;return n>=t.length?bp(void 0,!0):(i=tR(t,n),r.index+=i.length,bp(i,!1))})});var Ba=s((lW,wp)=>{"use strict";var sR=D(),Sp=Q(),uR=sn();wp.exports=function(e,r,t){var n,i;Sp(e);try{if(n=uR(e,"return"),!n){if(r==="throw")throw t;return t}n=sR(n,e)}catch(a){i=!0,n=a}if(r==="throw")throw t;if(i)throw n;return Sp(n),t}});var Tp=s((cW,Ep)=>{"use strict";var lR=Q(),cR=Ba();Ep.exports=function(e,r,t,n){try{return n?r(lR(t)[0],t[1]):r(t)}catch(i){cR(e,"throw",i)}}});var Ha=s((fW,Pp)=>{"use strict";var fR=_(),pR=ur(),vR=fR("iterator"),dR=Array.prototype;Pp.exports=function(e){return e!==void 0&&(pR.Array===e||dR[vR]===e)}});var mt=s((pW,Ip)=>{"use strict";var hR=ot(),Op=sn(),mR=tr(),gR=ur(),yR=_(),bR=yR("iterator");Ip.exports=function(e){if(!mR(e))return Op(e,bR)||Op(e,"@@iterator")||gR[hR(e)]}});var En=s((vW,Cp)=>{"use strict";var qR=D(),xR=F(),SR=Q(),wR=Ge(),ER=mt(),TR=TypeError;Cp.exports=function(e,r){var t=arguments.length<2?ER(e):r;if(xR(t))return SR(qR(t,e));throw new TR(wR(e)+" is not iterable")}});var Ap=s((dW,_p)=>{"use strict";var PR=V(),OR=D(),IR=Z(),CR=Tp(),kR=Ha(),RR=ut(),_R=ue(),kp=_r(),AR=Ar(),NR=En(),MR=mt(),Rp=Array;_p.exports=function(r){var t=IR(r),n=RR(this),i=arguments.length,a=i>1?arguments[1]:void 0,o=a!==void 0;o&&(a=PR(a,i>2?arguments[2]:void 0));var l=MR(t),u=0,c,f,p,v,d,h;if(l&&!(this===Rp&&kR(l)))for(f=n?new this:[],v=NR(t,l),d=v.next;!(p=OR(d,v)).done;u++)h=o?CR(v,a,[p.value,u],!0):p.value,kp(f,u,h);else for(c=_R(t),f=n?new this(c):Rp(c);c>u;u++)h=o?a(t[u],u):t[u],kp(f,u,h);return AR(f,u),f}});var Wa=s((hW,Lp)=>{"use strict";var jR=_(),Mp=jR("iterator"),jp=!1;try{Np=0,Ga={next:function(){return{done:!!Np++}},return:function(){jp=!0}},Ga[Mp]=function(){return this},Array.from(Ga,function(){throw 2})}catch{}var Np,Ga;Lp.exports=function(e,r){try{if(!r&&!jp)return!1}catch{return!1}var t=!1;try{var n={};n[Mp]=function(){return{next:function(){return{done:t=!0}}}},e(n)}catch{}return t}});var $p=s(()=>{"use strict";var LR=b(),$R=Ap(),FR=Wa(),DR=!FR(function(e){Array.from(e)});LR({target:"Array",stat:!0,forced:DR},{from:$R})});var Dp=s((yW,Fp)=>{"use strict";lr();$p();var BR=K();Fp.exports=BR.Array.from});var Hp=s((bW,Bp)=>{"use strict";var HR=Dp();Bp.exports=HR});var Wp=s((qW,Gp)=>{"use strict";var GR=Hp();Gp.exports=GR});var Kp=s((xW,Up)=>{"use strict";var WR=Wp();Up.exports=WR});var Tn=s((SW,Vp)=>{"use strict";Vp.exports=Kp()});var Pn=s((wW,zp)=>{zp.exports=Tn()});var gt=s((EW,Yp)=>{"use strict";var UR=TypeError,KR=9007199254740991;Yp.exports=function(e){if(e>KR)throw UR("Maximum allowed index exceeded");return e}});var Zp=s((TW,Xp)=>{"use strict";var Qp=Te(),VR=ut(),zR=L(),YR=_(),QR=YR("species"),Jp=Array;Xp.exports=function(e){var r;return Qp(e)&&(r=e.constructor,VR(r)&&(r===Jp||Qp(r.prototype))?r=void 0:zR(r)&&(r=r[QR],r===null&&(r=void 0))),r===void 0?Jp:r}});var On=s((PW,ev)=>{"use strict";var JR=Zp();ev.exports=function(e,r){return new(JR(e))(r===0?0:r)}});var Ua=s(()=>{"use strict";var XR=b(),ZR=C(),e1=Te(),r1=L(),t1=Z(),n1=ue(),rv=gt(),tv=_r(),i1=Ar(),a1=On(),o1=lt(),s1=_(),u1=Pr(),nv=s1("isConcatSpreadable"),l1=u1>=51||!ZR(function(){var e=[];return e[nv]=!1,e.concat()[0]!==e}),c1=function(e){if(!r1(e))return!1;var r=e[nv];return r!==void 0?!!r:e1(e)},f1=!l1||!o1("concat");XR({target:"Array",proto:!0,arity:1,forced:f1},{concat:function(r){var t=t1(this),n=a1(t,0),i=0,a,o,l,u,c;for(a=-1,l=arguments.length;a<l;a++)if(c=a===-1?t:arguments[a],c1(c))for(u=n1(c),rv(i+u),o=0;o<u;o++,i++)o in c&&tv(n,i,c[o]);else rv(i+1),tv(n,i++,c);return i1(n,i),n}})});var yt=s(()=>{});var bt=s(iv=>{"use strict";var p1=Ia(),v1=mn(),d1=v1.concat("length","prototype");iv.f=Object.getOwnPropertyNames||function(r){return p1(r,d1)}});var Ka=s((_W,sv)=>{"use strict";var h1=qe(),m1=Ee(),av=bt().f,g1=or(),ov=typeof window=="object"&&window&&Object.getOwnPropertyNames?Object.getOwnPropertyNames(window):[],y1=function(e){try{return av(e)}catch{return g1(ov)}};sv.exports.f=function(r){return ov&&h1(r)==="Window"?y1(r):av(m1(r))}});var In=s(uv=>{"use strict";uv.f=Object.getOwnPropertySymbols});var Cn=s((NW,lv)=>{"use strict";var b1=ee();lv.exports=function(e,r,t){return b1.f(e,r,t)}});var jr=s(cv=>{"use strict";var q1=_();cv.f=q1});var M=s((jW,pv)=>{"use strict";var fv=K(),x1=W(),S1=jr(),w1=ee().f;pv.exports=function(e){var r=fv.Symbol||(fv.Symbol={});x1(r,e)||w1(r,e,{value:S1.f(e)})}});var Va=s((LW,vv)=>{"use strict";var E1=D(),T1=G(),P1=_(),O1=Pe();vv.exports=function(){var e=T1("Symbol"),r=e&&e.prototype,t=r&&r.valueOf,n=P1("toPrimitive");r&&!r[n]&&O1(r,n,function(i){return E1(t,this)},{arity:1})}});var qt=s(($W,hv)=>{"use strict";var I1=V(),C1=an(),k1=Z(),R1=ue(),dv=On(),za=_r(),Ve=function(e){var r=e===1,t=e===2,n=e===3,i=e===4,a=e===6,o=e===7,l=e===5||a;return function(u,c,f){for(var p=k1(u),v=C1(p),d=R1(v),h=I1(c,f),m=0,g=0,q=r?dv(u,d):t||o?dv(u,0):void 0,x,k;d>m;m++)if((l||m in v)&&(x=v[m],k=h(x,m,p),e))if(r)za(q,m,k);else if(k)switch(e){case 3:return!0;case 5:return x;case 6:return m;case 2:za(q,g++,x)}else switch(e){case 4:return!1;case 7:za(q,g++,x)}return a?-1:n||i?i:q}};hv.exports={forEach:Ve(0),map:Ve(1),filter:Ve(2),some:Ve(3),every:Ve(4),find:Ve(5),findIndex:Ve(6),filterReject:Ve(7)}});var _v=s(()=>{"use strict";var kn=b(),wt=R(),no=D(),_1=A(),A1=J(),Lr=H(),$r=ir(),N1=C(),U=W(),M1=B(),Xa=Q(),Rn=Ee(),io=un(),j1=We(),Za=He(),Fr=Ke(),yv=gn(),L1=bt(),bv=Ka(),$1=In(),qv=nt(),xv=ee(),F1=Ca(),Sv=zi(),Ya=Pe(),D1=Cn(),ao=ar(),B1=ct(),wv=Mr(),mv=Ir(),H1=_(),G1=jr(),W1=M(),U1=Va(),K1=Ie(),Ev=Ue(),_n=qt().forEach,re=B1("hidden"),An="Symbol",St="prototype",V1=Ev.set,gv=Ev.getterFor(An),le=Object[St],cr=wt.Symbol,xt=cr&&cr[St],z1=wt.RangeError,Y1=wt.TypeError,Qa=wt.QObject,Tv=qv.f,fr=xv.f,Pv=bv.f,Q1=Sv.f,Ov=_1([].push),Ce=ao("symbols"),Et=ao("op-symbols"),J1=ao("wks"),eo=!Qa||!Qa[St]||!Qa[St].findChild,Iv=function(e,r,t){var n=Tv(le,r);n&&delete le[r],fr(e,r,t),n&&e!==le&&fr(le,r,n)},ro=Lr&&N1(function(){return Fr(fr({},"a",{get:function(){return fr(this,"a",{value:7}).a}})).a!==7})?Iv:fr,Ja=function(e,r){var t=Ce[e]=Fr(xt);return V1(t,{type:An,tag:e,description:r}),Lr||(t.description=r),t},Nn=function(r,t,n){r===le&&Nn(Et,t,n),Xa(r);var i=io(t);return Xa(n),U(Ce,i)?(n.enumerable?(U(r,re)&&r[re][i]&&(r[re][i]=!1),n=Fr(n,{enumerable:Za(0,!1)})):(U(r,re)||fr(r,re,Za(1,Fr(null))),r[re][i]=!0),ro(r,i,n)):fr(r,i,n)},oo=function(r,t){Xa(r);var n=Rn(t),i=yv(n).concat(Rv(n));return _n(i,function(a){(!Lr||no(to,n,a))&&Nn(r,a,n[a])}),r},X1=function(r,t){return t===void 0?Fr(r):oo(Fr(r),t)},to=function(r){var t=io(r),n=no(Q1,this,t);return this===le&&U(Ce,t)&&!U(Et,t)?!1:n||!U(this,t)||!U(Ce,t)||U(this,re)&&this[re][t]?n:!0},Cv=function(r,t){var n=Rn(r),i=io(t);if(!(n===le&&U(Ce,i)&&!U(Et,i))){var a=Tv(n,i);return a&&U(Ce,i)&&!(U(n,re)&&n[re][i])&&(a.enumerable=!0),a}},kv=function(r){var t=Pv(Rn(r)),n=[];return _n(t,function(i){!U(Ce,i)&&!U(wv,i)&&Ov(n,i)}),n},Rv=function(e){var r=e===le,t=Pv(r?Et:Rn(e)),n=[];return _n(t,function(i){U(Ce,i)&&(!r||U(le,i))&&Ov(n,Ce[i])}),n};$r||(cr=function(){if(M1(xt,this))throw new Y1("Symbol is not a constructor");var r=!arguments.length||arguments[0]===void 0?void 0:j1(arguments[0]),t=mv(r),n=function(i){var a=this===void 0?wt:this;a===le&&no(n,Et,i),U(a,re)&&U(a[re],t)&&(a[re][t]=!1);var o=Za(1,i);try{ro(a,t,o)}catch(l){if(!(l instanceof z1))throw l;Iv(a,t,o)}};return Lr&&eo&&ro(le,t,{configurable:!0,set:n}),Ja(t,r)},xt=cr[St],Ya(xt,"toString",function(){return gv(this).tag}),Ya(cr,"withoutSetter",function(e){return Ja(mv(e),e)}),Sv.f=to,xv.f=Nn,F1.f=oo,qv.f=Cv,L1.f=bv.f=kv,$1.f=Rv,G1.f=function(e){return Ja(H1(e),e)},Lr&&(D1(xt,"description",{configurable:!0,get:function(){return gv(this).description}}),A1||Ya(le,"propertyIsEnumerable",to,{unsafe:!0})));kn({global:!0,constructor:!0,wrap:!0,forced:!$r,sham:!$r},{Symbol:cr});_n(yv(J1),function(e){W1(e)});kn({target:An,stat:!0,forced:!$r},{useSetter:function(){eo=!0},useSimple:function(){eo=!1}});kn({target:"Object",stat:!0,forced:!$r,sham:!Lr},{create:X1,defineProperty:Nn,defineProperties:oo,getOwnPropertyDescriptor:Cv});kn({target:"Object",stat:!0,forced:!$r},{getOwnPropertyNames:kv});U1();K1(cr,An);wv[re]=!0});var so=s((BW,Av)=>{"use strict";var Z1=ir();Av.exports=Z1&&!!Symbol.for&&!!Symbol.keyFor});var Mv=s(()=>{"use strict";var e_=b(),r_=G(),t_=W(),n_=We(),Nv=ar(),i_=so(),uo=Nv("string-to-symbol-registry"),a_=Nv("symbol-to-string-registry");e_({target:"Symbol",stat:!0,forced:!i_},{for:function(e){var r=n_(e);if(t_(uo,r))return uo[r];var t=r_("Symbol")(r);return uo[r]=t,a_[t]=r,t}})});var Lv=s(()=>{"use strict";var o_=b(),s_=W(),u_=Or(),l_=Ge(),c_=ar(),f_=so(),jv=c_("symbol-to-string-registry");o_({target:"Symbol",stat:!0,forced:!f_},{keyFor:function(r){if(!u_(r))throw new TypeError(l_(r)+" is not a symbol");if(s_(jv,r))return jv[r]}})});var Fv=s((KW,$v)=>{"use strict";var p_=L(),v_=Ue().get;$v.exports=function(r){if(!p_(r))return!1;var t=v_(r);return!!t&&t.type==="RawJSON"}});var Wv=s((VW,Gv)=>{"use strict";var lo=A(),d_=W(),Mn=SyntaxError,h_=parseInt,m_=String.fromCharCode,g_=lo("".charAt),Dv=lo("".slice),Bv=lo(/./.exec),Hv={'\\"':'"',"\\\\":"\\","\\/":"/","\\b":"\b","\\f":"\f","\\n":`
`,"\\r":"\r","\\t":"	"},y_=/^[\da-f]{4}$/i,b_=/^[\u0000-\u001F]$/;Gv.exports=function(e,r){for(var t=!0,n="";r<e.length;){var i=g_(e,r);if(i==="\\"){var a=Dv(e,r,r+2);if(d_(Hv,a))n+=Hv[a],r+=2;else if(a==="\\u"){r+=2;var o=Dv(e,r,r+4);if(!Bv(y_,o))throw new Mn("Bad Unicode escape at: "+r);n+=m_(h_(o,16)),r+=4}else throw new Mn('Unknown escape sequence: "'+a+'"')}else if(i==='"'){t=!1,r++;break}else{if(Bv(b_,i))throw new Mn("Bad control character in string literal at: "+r);n+=i,r++}}if(t)throw new Mn("Unterminated string at: "+r);return{value:n,end:r}}});var Kv=s((zW,Uv)=>{"use strict";var q_=C();Uv.exports=!q_(function(){var e="9007199254740993",r=JSON.rawJSON(e);return!JSON.isRawJSON(r)||JSON.stringify(r)!==e})});var od=s(()=>{"use strict";var x_=b(),ed=G(),S_=Er(),rd=D(),pr=A(),td=C(),Vv=Te(),Ln=N(),w_=Fv(),zv=Or(),Yv=qe(),E_=We(),T_=or(),P_=Wv(),O_=Ir(),I_=ir(),co=Kv(),nd=String,ze=ed("JSON","stringify"),jn=pr(/./.exec),po=pr("".charAt),C_=pr("".charCodeAt),k_=pr("".replace),fo=pr("".slice),vo=pr([].push),R_=pr(1.1.toString),__=/[\uD800-\uDFFF]/g,Qv=/^[\uD800-\uDBFF]$/,Jv=/^[\uDC00-\uDFFF]$/,ho=O_(),Xv=ho.length,id=!I_||td(function(){var e=ed("Symbol")("stringify detection");return ze([e])!=="[null]"||ze({a:e})!=="{}"||ze(Object(e))!=="{}"}),Zv=td(function(){return ze("\uDF06\uD834")!=='"\\udf06\\ud834"'||ze("\uDEAD")!=='"\\udead"'}),A_=id?function(e,r){var t=T_(arguments),n=ad(r);if(!(!Ln(n)&&(e===void 0||zv(e))))return t[1]=function(i,a){if(Ln(n)&&(a=rd(n,this,nd(i),a)),!zv(a))return a},S_(ze,null,t)}:ze,N_=function(e,r,t){var n=po(t,r-1),i=po(t,r+1);return jn(Qv,e)&&!jn(Jv,i)||jn(Jv,e)&&!jn(Qv,n)?"\\u"+R_(C_(e,0),16):e},ad=function(e){if(Ln(e))return e;if(Vv(e)){for(var r=e.length,t=[],n=0;n<r;n++){var i=e[n];typeof i=="string"?vo(t,i):(typeof i=="number"||Yv(i)==="Number"||Yv(i)==="String")&&vo(t,E_(i))}var a=t.length,o=!0;return function(l,u){if(o)return o=!1,u;if(Vv(this))return u;for(var c=0;c<a;c++)if(t[c]===l)return u}}};ze&&x_({target:"JSON",stat:!0,arity:3,forced:id||Zv||!co},{stringify:function(r,t,n){var i=ad(t),a=[],o=A_(r,function(d,h){var m=Ln(i)?rd(i,this,nd(d),h):h;return!co&&w_(m)?ho+(vo(a,m.rawJSON)-1):m},n);if(typeof o!="string"||(Zv&&(o=k_(o,__,N_)),co))return o;for(var l="",u=o.length,c=0;c<u;c++){var f=po(o,c);if(f==='"'){var p=P_(o,++c).end-1,v=fo(o,c,p);l+=fo(v,0,Xv)===ho?a[fo(v,Xv)]:'"'+v+'"',c=p}else l+=f}return l}})});var ud=s(()=>{"use strict";var M_=b(),j_=ir(),L_=C(),sd=In(),$_=Z(),F_=!j_||L_(function(){sd.f(1)});M_({target:"Object",stat:!0,forced:F_},{getOwnPropertySymbols:function(r){var t=sd.f;return t?t($_(r)):[]}})});var ld=s(()=>{"use strict";_v();Mv();Lv();od();ud()});var mo=s(()=>{"use strict";var D_=M();D_("asyncDispose")});var go=s(()=>{"use strict";var B_=M();B_("asyncIterator")});var cd=s(()=>{});var yo=s(()=>{"use strict";var H_=M();H_("dispose")});var fd=s(()=>{"use strict";var G_=M();G_("hasInstance")});var pd=s(()=>{"use strict";var W_=M();W_("isConcatSpreadable")});var bo=s(()=>{"use strict";var U_=M();U_("iterator")});var vd=s(()=>{"use strict";var K_=M();K_("match")});var dd=s(()=>{"use strict";var V_=M();V_("matchAll")});var hd=s(()=>{"use strict";var z_=M();z_("replace")});var md=s(()=>{"use strict";var Y_=M();Y_("search")});var gd=s(()=>{"use strict";var Q_=M();Q_("species")});var yd=s(()=>{"use strict";var J_=M();J_("split")});var qo=s(()=>{"use strict";var X_=M(),Z_=Va();X_("toPrimitive");Z_()});var bd=s(()=>{"use strict";var eA=G(),rA=M(),tA=Ie();rA("toStringTag");tA(eA("Symbol"),"Symbol")});var qd=s(()=>{"use strict";var nA=M();nA("unscopables")});var xd=s(()=>{"use strict";var iA=R(),aA=Ie();aA(iA.JSON,"JSON",!0)});var Sd=s(()=>{});var wd=s(()=>{});var Td=s((FU,Ed)=>{"use strict";Ua();yt();ld();mo();go();cd();yo();fd();pd();bo();vd();dd();hd();md();gd();yd();qo();bd();qd();xd();Sd();wd();var oA=K();Ed.exports=oA.Symbol});var xo=s((DU,Pd)=>{"use strict";Pd.exports=function(){}});var vr=s((BU,Rd)=>{"use strict";var sA=Ee(),So=xo(),Od=ur(),Cd=Ue(),uA=ee().f,lA=Sn(),$n=wn(),cA=J(),fA=H(),kd="Array Iterator",pA=Cd.set,vA=Cd.getterFor(kd);Rd.exports=lA(Array,"Array",function(e,r){pA(this,{type:kd,target:sA(e),index:0,kind:r})},function(){var e=vA(this),r=e.target,t=e.index++;if(!r||t>=r.length)return e.target=null,$n(void 0,!0);switch(e.kind){case"keys":return $n(t,!1);case"values":return $n(r[t],!1)}return $n([t,r[t]],!1)},"values");var Id=Od.Arguments=Od.Array;So("keys");So("values");So("entries");if(!cA&&fA&&Id.name!=="values")try{uA(Id,"name",{value:"values"})}catch{}});var Ad=s((HU,_d)=>{"use strict";_d.exports={CSSRuleList:0,CSSStyleDeclaration:0,CSSValueList:0,ClientRectList:0,DOMRectList:0,DOMStringList:0,DOMTokenList:1,DataTransferItemList:0,FileList:0,HTMLAllCollection:0,HTMLCollection:0,HTMLFormElement:0,HTMLSelectElement:0,MediaList:0,MimeTypeArray:0,NamedNodeMap:0,NodeList:1,PaintRequestList:0,Plugin:0,PluginArray:0,SVGLengthList:0,SVGNumberList:0,SVGPathSegList:0,SVGPointList:0,SVGStringList:0,SVGTransformList:0,SourceBufferList:0,StyleSheetList:0,TextTrackCueList:0,TextTrackList:0,TouchList:0}});var dr=s(()=>{"use strict";vr();var dA=Ad(),hA=R(),mA=Ie(),Nd=ur();for(Fn in dA)mA(hA[Fn],Fn),Nd[Fn]=Nd.Array;var Fn});var jd=s((UU,Md)=>{"use strict";var gA=Td();dr();Md.exports=gA});var Fd=s(()=>{"use strict";var yA=_(),bA=ee().f,Ld=yA("metadata"),$d=Function.prototype;$d[Ld]===void 0&&bA($d,Ld,{value:null})});var Dd=s(()=>{"use strict";mo()});var Bd=s(()=>{"use strict";yo()});var Hd=s(()=>{"use strict";var qA=M();qA("metadata")});var Wd=s((e6,Gd)=>{"use strict";var xA=jd();Fd();Dd();Bd();Hd();Gd.exports=xA});var Eo=s((r6,Ud)=>{"use strict";var SA=G(),wA=A(),wo=SA("Symbol"),EA=wo.keyFor,TA=wA(wo.prototype.valueOf);Ud.exports=wo.isRegisteredSymbol||function(r){try{return EA(TA(r))!==void 0}catch{return!1}}});var Kd=s(()=>{"use strict";var PA=b(),OA=Eo();PA({target:"Symbol",stat:!0},{isRegisteredSymbol:OA})});var Oo=s((i6,Xd)=>{"use strict";var IA=ar(),Qd=G(),CA=A(),kA=Or(),RA=_(),Bn=Qd("Symbol"),Vd=Bn.isWellKnownSymbol,Jd=Qd("Object","getOwnPropertyNames"),_A=CA(Bn.prototype.valueOf),zd=IA("wks");for(Dn=0,To=Jd(Bn),Yd=To.length;Dn<Yd;Dn++)try{Po=To[Dn],kA(Bn[Po])&&RA(Po)}catch{}var Po,Dn,To,Yd;Xd.exports=function(r){if(Vd&&Vd(r))return!0;try{for(var t=_A(r),n=0,i=Jd(zd),a=i.length;n<a;n++)if(zd[i[n]]==t)return!0}catch{}return!1}});var Zd=s(()=>{"use strict";var AA=b(),NA=Oo();AA({target:"Symbol",stat:!0,forced:!0},{isWellKnownSymbol:NA})});var eh=s(()=>{"use strict";var MA=M();MA("customMatcher")});var rh=s(()=>{"use strict";var jA=M();jA("observable")});var th=s(()=>{"use strict";var LA=b(),$A=Eo();LA({target:"Symbol",stat:!0,name:"isRegisteredSymbol"},{isRegistered:$A})});var nh=s(()=>{"use strict";var FA=b(),DA=Oo();FA({target:"Symbol",stat:!0,name:"isWellKnownSymbol",forced:!0},{isWellKnown:DA})});var ih=s(()=>{"use strict";var BA=M();BA("matcher")});var ah=s(()=>{"use strict";var HA=M();HA("metadataKey")});var oh=s(()=>{"use strict";var GA=M();GA("patternMatch")});var sh=s(()=>{"use strict";var WA=M();WA("replaceAll")});var lh=s((w6,uh)=>{"use strict";var UA=Wd();Kd();Zd();eh();rh();th();nh();ih();ah();oh();sh();uh.exports=UA});var he=s((E6,ch)=>{"use strict";ch.exports=lh()});var Hn=s((T6,fh)=>{fh.exports=he()});var vh=s((P6,ph)=>{"use strict";vr();lr();var KA=mt();ph.exports=KA});var hh=s((O6,dh)=>{"use strict";var VA=vh();dr();dh.exports=VA});var gh=s((I6,mh)=>{"use strict";var zA=hh();mh.exports=zA});var bh=s((C6,yh)=>{"use strict";var YA=gh();yh.exports=YA});var Gn=s((k6,qh)=>{"use strict";qh.exports=bh()});var Wn=s((R6,xh)=>{xh.exports=Gn()});var wh=s((_6,Sh)=>{"use strict";vr();lr();var QA=En();Sh.exports=QA});var Th=s((A6,Eh)=>{"use strict";var JA=wh();dr();Eh.exports=JA});var Oh=s((N6,Ph)=>{"use strict";var XA=Th();Ph.exports=XA});var Ch=s((M6,Ih)=>{"use strict";var ZA=Oh();Ih.exports=ZA});var Rh=s((j6,kh)=>{"use strict";kh.exports=Ch()});var Un=s((L6,_h)=>{_h.exports=Rh()});var Nh=s(($6,Ah)=>{"use strict";var eN=G(),rN=A(),tN=bt(),nN=In(),iN=Q(),aN=rN([].concat);Ah.exports=eN("Reflect","ownKeys")||function(r){var t=tN.f(iN(r)),n=nN.f;return n?aN(t,n(r)):t}});var Lh=s((F6,jh)=>{"use strict";var Mh=W(),oN=Nh(),sN=nt(),uN=ee();jh.exports=function(e,r,t){for(var n=oN(r),i=uN.f,a=sN.f,o=0;o<n.length;o++){var l=n[o];!Mh(e,l)&&!(t&&Mh(t,l))&&i(e,l,a(r,l))}}});var Fh=s((D6,$h)=>{"use strict";var lN=L(),cN=xe();$h.exports=function(e,r){lN(r)&&"cause"in r&&cN(e,"cause",r.cause)}});var Gh=s((B6,Hh)=>{"use strict";var fN=A(),Dh=Error,pN=fN("".replace),vN=function(e){return String(new Dh(e).stack)}("zxcasd"),Bh=/\n\s*at [^:]*:[^\n]*/,dN=Bh.test(vN);Hh.exports=function(e,r){if(dN&&typeof e=="string"&&!Dh.prepareStackTrace)for(;r--;)e=pN(e,Bh,"");return e}});var Uh=s((H6,Wh)=>{"use strict";var hN=C(),mN=He();Wh.exports=!hN(function(){var e=new Error("a");return"stack"in e?(Object.defineProperty(e,"stack",mN(1,7)),e.stack!==7):!0})});var zh=s((G6,Vh)=>{"use strict";var gN=xe(),yN=Gh(),bN=Uh(),Kh=Error.captureStackTrace;Vh.exports=function(e,r,t,n){bN&&(Kh?Kh(e,r):gN(e,"stack",yN(t,n)))}});var ce=s((W6,Xh)=>{"use strict";var qN=V(),xN=D(),SN=Q(),wN=Ge(),EN=Ha(),TN=ue(),Yh=B(),PN=En(),ON=mt(),Qh=Ba(),IN=TypeError,Kn=function(e,r){this.stopped=e,this.result=r},Jh=Kn.prototype;Xh.exports=function(e,r,t){var n=t&&t.that,i=!!(t&&t.AS_ENTRIES),a=!!(t&&t.IS_RECORD),o=!!(t&&t.IS_ITERATOR),l=!!(t&&t.INTERRUPTED),u=qN(r,n),c,f,p,v,d,h,m,g=function(x){return c&&Qh(c,"normal"),new Kn(!0,x)},q=function(x){return i?(SN(x),l?u(x[0],x[1],g):u(x[0],x[1])):l?u(x,g):u(x)};if(a)c=e.iterator;else if(o)c=e;else{if(f=ON(e),!f)throw new IN(wN(e)+" is not iterable");if(EN(f)){for(p=0,v=TN(e);v>p;p++)if(d=q(e[p]),d&&Yh(Jh,d))return d;return new Kn(!1)}c=PN(e,f)}for(h=a?e.next:c.next;!(m=xN(h,c)).done;){try{d=q(m.value)}catch(x){Qh(c,"throw",x)}if(typeof d=="object"&&d&&Yh(Jh,d))return d}return new Kn(!1)}});var em=s((U6,Zh)=>{"use strict";var CN=We();Zh.exports=function(e,r){return e===void 0?arguments.length<2?"":r:CN(e)}});var tm=s(()=>{"use strict";var kN=b(),RN=B(),_N=pt(),Vn=vt(),AN=Lh(),rm=Ke(),Io=xe(),Co=He(),NN=Fh(),MN=zh(),jN=ce(),LN=em(),$N=_(),FN=$N("toStringTag"),zn=Error,DN=[].push,Dr=function(r,t){var n=RN(ko,this),i;Vn?i=Vn(new zn,n?_N(this):ko):(i=n?this:rm(ko),Io(i,FN,"Error")),t!==void 0&&Io(i,"message",LN(t)),MN(i,Dr,i.stack,1),arguments.length>2&&NN(i,arguments[2]);var a=[];return jN(r,DN,{that:a}),Io(i,"errors",a),i};Vn?Vn(Dr,zn):AN(Dr,zn,{name:!0});var ko=Dr.prototype=rm(zn.prototype,{constructor:Co(1,Dr),message:Co(1,""),name:Co(1,"AggregateError")});kN({global:!0,constructor:!0,arity:2},{AggregateError:Dr})});var Ro=s(()=>{"use strict";tm()});var _o=s((Q6,nm)=>{"use strict";var Tt=R(),BN=Tr(),HN=qe(),Yn=function(e){return BN.slice(0,e.length)===e};nm.exports=function(){return Yn("Bun/")?"BUN":Yn("Cloudflare-Workers")?"CLOUDFLARE":Yn("Deno/")?"DENO":Yn("Node.js/")?"NODE":Tt.Bun&&typeof Bun.version=="string"?"BUN":Tt.Deno&&typeof Deno.version=="object"?"DENO":HN(Tt.process)==="process"?"NODE":Tt.window&&Tt.document?"BROWSER":"REST"}()});var Pt=s((J6,im)=>{"use strict";var GN=_o();im.exports=GN==="NODE"});var Ao=s((X6,om)=>{"use strict";var WN=G(),UN=Cn(),KN=_(),VN=H(),am=KN("species");om.exports=function(e){var r=WN(e);VN&&r&&!r[am]&&UN(r,am,{configurable:!0,get:function(){return this}})}});var Qn=s((Z6,sm)=>{"use strict";var zN=B(),YN=TypeError;sm.exports=function(e,r){if(zN(r,e))return e;throw new YN("Incorrect invocation")}});var No=s((eK,um)=>{"use strict";var QN=ut(),JN=Ge(),XN=TypeError;um.exports=function(e){if(QN(e))return e;throw new XN(JN(e)+" is not a constructor")}});var Mo=s((rK,cm)=>{"use strict";var lm=Q(),ZN=No(),eM=tr(),rM=_(),tM=rM("species");cm.exports=function(e,r){var t=lm(e).constructor,n;return t===void 0||eM(n=lm(t)[tM])?r:ZN(n)}});var pm=s((tK,fm)=>{"use strict";var nM=TypeError;fm.exports=function(e,r){if(e<r)throw new nM("Not enough arguments");return e}});var jo=s((nK,vm)=>{"use strict";var iM=Tr();vm.exports=/(?:ipad|iphone|ipod).*applewebkit/i.test(iM)});var Uo=s((iK,Sm)=>{"use strict";var oe=R(),aM=Er(),oM=V(),dm=N(),sM=W(),xm=C(),hm=ka(),uM=or(),mm=ln(),lM=pm(),cM=jo(),fM=Pt(),Ho=oe.setImmediate,Go=oe.clearImmediate,pM=oe.process,Lo=oe.Dispatch,vM=oe.Function,gm=oe.MessageChannel,dM=oe.String,$o=0,Ot={},ym="onreadystatechange",It,hr,Fo,Do;xm(function(){It=oe.location});var Wo=function(e){if(sM(Ot,e)){var r=Ot[e];delete Ot[e],r()}},Bo=function(e){return function(){Wo(e)}},bm=function(e){Wo(e.data)},qm=function(e){oe.postMessage(dM(e),It.protocol+"//"+It.host)};(!Ho||!Go)&&(Ho=function(r){lM(arguments.length,1);var t=dm(r)?r:vM(r),n=uM(arguments,1);return Ot[++$o]=function(){aM(t,void 0,n)},hr($o),$o},Go=function(r){delete Ot[r]},fM?hr=function(e){pM.nextTick(Bo(e))}:Lo&&Lo.now?hr=function(e){Lo.now(Bo(e))}:gm&&!cM?(Fo=new gm,Do=Fo.port2,Fo.port1.onmessage=bm,hr=oM(Do.postMessage,Do)):oe.addEventListener&&dm(oe.postMessage)&&!oe.importScripts&&It&&It.protocol!=="file:"&&!xm(qm)?(hr=qm,oe.addEventListener("message",bm,!1)):ym in mm("script")?hr=function(e){hm.appendChild(mm("script"))[ym]=function(){hm.removeChild(this),Wo(e)}}:hr=function(e){setTimeout(Bo(e),0)});Sm.exports={set:Ho,clear:Go}});var Tm=s((aK,Em)=>{"use strict";var wm=R(),hM=H(),mM=Object.getOwnPropertyDescriptor;Em.exports=function(e){if(!hM)return wm[e];var r=mM(wm,e);return r&&r.value}});var Ko=s((oK,Om)=>{"use strict";var Pm=function(){this.head=null,this.tail=null};Pm.prototype={add:function(e){var r={item:e,next:null},t=this.tail;t?t.next=r:this.head=r,this.tail=r},get:function(){var e=this.head;if(e){var r=this.head=e.next;return r===null&&(this.tail=null),e.item}}};Om.exports=Pm});var Cm=s((sK,Im)=>{"use strict";var gM=Tr();Im.exports=/ipad|iphone|ipod/i.test(gM)&&typeof Pebble<"u"});var Rm=s((uK,km)=>{"use strict";var yM=Tr();km.exports=/web0s(?!.*chrome)/i.test(yM)});var $m=s((lK,Lm)=>{"use strict";var Hr=R(),bM=Tm(),_m=V(),Vo=Uo().set,qM=Ko(),xM=jo(),SM=Cm(),wM=Rm(),zo=Pt(),Am=Hr.MutationObserver||Hr.WebKitMutationObserver,Nm=Hr.document,Mm=Hr.process,Jn=Hr.Promise,Jo=bM("queueMicrotask"),Br,Yo,Qo,Xn,jm;Jo||(Ct=new qM,kt=function(){var e,r;for(zo&&(e=Mm.domain)&&e.exit();r=Ct.get();)try{r()}catch(t){throw Ct.head&&Br(),t}e&&e.enter()},!xM&&!zo&&!wM&&Am&&Nm?(Yo=!0,Qo=Nm.createTextNode(""),new Am(kt).observe(Qo,{characterData:!0}),Br=function(){Qo.data=Yo=!Yo}):!SM&&Jn&&Jn.resolve?(Xn=Jn.resolve(void 0),Xn.constructor=Jn,jm=_m(Xn.then,Xn),Br=function(){jm(kt)}):zo?Br=function(){Mm.nextTick(kt)}:(Vo=_m(Vo,Hr),Br=function(){Vo(kt)}),Jo=function(e){Ct.head||Br(),Ct.add(e)});var Ct,kt;Lm.exports=Jo});var Dm=s((cK,Fm)=>{"use strict";Fm.exports=function(e,r){try{arguments.length===1?console.error(e):console.error(e,r)}catch{}}});var mr=s((fK,Bm)=>{"use strict";Bm.exports=function(e){try{return{error:!1,value:e()}}catch(r){return{error:!0,value:r}}}});var gr=s((pK,Hm)=>{"use strict";var EM=R();Hm.exports=EM.Promise});var Gr=s((vK,Km)=>{"use strict";var TM=R(),Rt=gr(),PM=N(),OM=oa(),IM=va(),CM=_(),Gm=_o(),kM=J(),Xo=Pr(),Wm=Rt&&Rt.prototype,RM=CM("species"),Zo=!1,Um=PM(TM.PromiseRejectionEvent),_M=OM("Promise",function(){var e=IM(Rt),r=e!==String(Rt);if(!r&&Xo===66||kM&&!(Wm.catch&&Wm.finally))return!0;if(!Xo||Xo<51||!/native code/.test(e)){var t=new Rt(function(a){a(1)}),n=function(a){a(function(){},function(){})},i=t.constructor={};if(i[RM]=n,Zo=t.then(function(){})instanceof n,!Zo)return!0}return!r&&(Gm==="BROWSER"||Gm==="DENO")&&!Um});Km.exports={CONSTRUCTOR:_M,REJECTION_EVENT:Um,SUBCLASSING:Zo}});var Se=s((dK,zm)=>{"use strict";var Vm=F(),AM=TypeError,NM=function(e){var r,t;this.promise=new e(function(n,i){if(r!==void 0||t!==void 0)throw new AM("Bad Promise constructor");r=n,t=i}),this.resolve=Vm(r),this.reject=Vm(t)};zm.exports.f=function(e){return new NM(e)}});var dg=s(()=>{"use strict";var MM=b(),jM=J(),ti=Pt(),Ye=R(),LM=K(),Vr=D(),Ym=Pe(),Qm=vt(),$M=Ie(),FM=Ao(),DM=F(),ri=N(),BM=L(),HM=Qn(),GM=Mo(),rg=Uo().set,is=$m(),WM=Dm(),UM=mr(),KM=Ko(),tg=Ue(),ni=gr(),as=Gr(),ng=Se(),ii="Promise",ig=as.CONSTRUCTOR,VM=as.REJECTION_EVENT,zM=as.SUBCLASSING,es=tg.getterFor(ii),YM=tg.set,Wr=ni&&ni.prototype,yr=ni,Zn=Wr,ag=Ye.TypeError,rs=Ye.document,os=Ye.process,ts=ng.f,QM=ts,JM=!!(rs&&rs.createEvent&&Ye.dispatchEvent),og="unhandledrejection",XM="rejectionhandled",Jm=0,sg=1,ZM=2,ss=1,ug=2,ei,Xm,lg,Zm,cg=function(e){var r;return BM(e)&&ri(r=e.then)?r:!1},fg=function(e,r){var t=r.value,n=r.state===sg,i=n?e.ok:e.fail,a=e.resolve,o=e.reject,l=e.domain,u,c,f;try{i?(n||(r.rejection===ug&&r2(r),r.rejection=ss),i===!0?u=t:(l&&l.enter(),u=i(t),l&&(l.exit(),f=!0)),u===e.promise?o(new ag("Promise-chain cycle")):(c=cg(u))?Vr(c,u,a,o):a(u)):o(t)}catch(p){l&&!f&&l.exit(),o(p)}},pg=function(e,r){e.notified||(e.notified=!0,is(function(){for(var t=e.reactions,n;n=t.get();)fg(n,e);e.notified=!1,r&&!e.rejection&&e2(e)}))},vg=function(e,r,t){var n,i;JM?(n=rs.createEvent("Event"),n.promise=r,n.reason=t,n.initEvent(e,!1,!0),Ye.dispatchEvent(n)):n={promise:r,reason:t},!VM&&(i=Ye["on"+e])?i(n):e===og&&WM("Unhandled promise rejection",t)},e2=function(e){Vr(rg,Ye,function(){var r=e.facade,t=e.value,n=eg(e),i;if(n&&(i=UM(function(){ti?os.emit("unhandledRejection",t,r):vg(og,r,t)}),e.rejection=ti||eg(e)?ug:ss,i.error))throw i.value})},eg=function(e){return e.rejection!==ss&&!e.parent},r2=function(e){Vr(rg,Ye,function(){var r=e.facade;ti?os.emit("rejectionHandled",r):vg(XM,r,e.value)})},Ur=function(e,r,t){return function(n){e(r,n,t)}},Kr=function(e,r,t){e.done||(e.done=!0,t&&(e=t),e.value=r,e.state=ZM,pg(e,!0))},ns=function(e,r,t){if(!e.done){e.done=!0,t&&(e=t);try{if(e.facade===r)throw new ag("Promise can't be resolved itself");var n=cg(r);n?is(function(){var i={done:!1};try{Vr(n,r,Ur(ns,i,e),Ur(Kr,i,e))}catch(a){Kr(i,a,e)}}):(e.value=r,e.state=sg,pg(e,!1))}catch(i){Kr({done:!1},i,e)}}};if(ig&&(yr=function(r){HM(this,Zn),DM(r),Vr(ei,this);var t=es(this);try{r(Ur(ns,t),Ur(Kr,t))}catch(n){Kr(t,n)}},Zn=yr.prototype,ei=function(r){YM(this,{type:ii,done:!1,notified:!1,parent:!1,reactions:new KM,rejection:!1,state:Jm,value:null})},ei.prototype=Ym(Zn,"then",function(r,t){var n=es(this),i=ts(GM(this,yr));return n.parent=!0,i.ok=ri(r)?r:!0,i.fail=ri(t)&&t,i.domain=ti?os.domain:void 0,n.state===Jm?n.reactions.add(i):is(function(){fg(i,n)}),i.promise}),Xm=function(){var e=new ei,r=es(e);this.promise=e,this.resolve=Ur(ns,r),this.reject=Ur(Kr,r)},ng.f=ts=function(e){return e===yr||e===lg?new Xm(e):QM(e)},!jM&&ri(ni)&&Wr!==Object.prototype)){Zm=Wr.then,zM||Ym(Wr,"then",function(r,t){var n=this;return new yr(function(i,a){Vr(Zm,n,i,a)}).then(r,t)},{unsafe:!0});try{delete Wr.constructor}catch{}Qm&&Qm(Wr,Zn)}MM({global:!0,constructor:!0,wrap:!0,forced:ig},{Promise:yr});lg=LM.Promise;$M(yr,ii,!1,!0);FM(ii)});var _t=s((gK,hg)=>{"use strict";var t2=gr(),n2=Wa(),i2=Gr().CONSTRUCTOR;hg.exports=i2||!n2(function(e){t2.all(e).then(void 0,function(){})})});var mg=s(()=>{"use strict";var a2=b(),o2=D(),s2=F(),u2=Se(),l2=mr(),c2=ce(),f2=_t();a2({target:"Promise",stat:!0,forced:f2},{all:function(r){var t=this,n=u2.f(t),i=n.resolve,a=n.reject,o=l2(function(){var l=s2(t.resolve),u=[],c=0,f=1;c2(r,function(p){var v=c++,d=!1;f++,o2(l,t,p).then(function(h){d||(d=!0,u[v]=h,--f||i(u))},a)}),--f||i(u)});return o.error&&a(o.value),n.promise}})});var yg=s(()=>{"use strict";var p2=b(),v2=J(),d2=Gr().CONSTRUCTOR,ls=gr(),h2=G(),m2=N(),g2=Pe(),gg=ls&&ls.prototype;p2({target:"Promise",proto:!0,forced:d2,real:!0},{catch:function(e){return this.then(void 0,e)}});!v2&&m2(ls)&&(us=h2("Promise").prototype.catch,gg.catch!==us&&g2(gg,"catch",us,{unsafe:!0}));var us});var bg=s(()=>{"use strict";var y2=b(),b2=D(),q2=F(),x2=Se(),S2=mr(),w2=ce(),E2=_t();y2({target:"Promise",stat:!0,forced:E2},{race:function(r){var t=this,n=x2.f(t),i=n.reject,a=S2(function(){var o=q2(t.resolve);w2(r,function(l){b2(o,t,l).then(n.resolve,i)})});return a.error&&i(a.value),n.promise}})});var qg=s(()=>{"use strict";var T2=b(),P2=Se(),O2=Gr().CONSTRUCTOR;T2({target:"Promise",stat:!0,forced:O2},{reject:function(r){var t=P2.f(this),n=t.reject;return n(r),t.promise}})});var cs=s((PK,xg)=>{"use strict";var I2=Q(),C2=L(),k2=Se();xg.exports=function(e,r){if(I2(e),C2(r)&&r.constructor===e)return r;var t=k2.f(e),n=t.resolve;return n(r),t.promise}});var Eg=s(()=>{"use strict";var R2=b(),_2=G(),Sg=J(),A2=gr(),wg=Gr().CONSTRUCTOR,N2=cs(),M2=_2("Promise"),j2=Sg&&!wg;R2({target:"Promise",stat:!0,forced:Sg||wg},{resolve:function(r){return N2(j2&&this===M2?A2:this,r)}})});var Tg=s(()=>{"use strict";dg();mg();yg();bg();qg();Eg()});var fs=s(()=>{"use strict";var L2=b(),$2=D(),F2=F(),D2=Se(),B2=mr(),H2=ce(),G2=_t();L2({target:"Promise",stat:!0,forced:G2},{allSettled:function(r){var t=this,n=D2.f(t),i=n.resolve,a=n.reject,o=B2(function(){var l=F2(t.resolve),u=[],c=0,f=1;H2(r,function(p){var v=c++,d=!1;f++,$2(l,t,p).then(function(h){d||(d=!0,u[v]={status:"fulfilled",value:h},--f||i(u))},function(h){d||(d=!0,u[v]={status:"rejected",reason:h},--f||i(u))})}),--f||i(u)});return o.error&&a(o.value),n.promise}})});var ps=s(()=>{"use strict";var W2=b(),U2=D(),K2=F(),V2=G(),z2=Se(),Y2=mr(),Q2=ce(),J2=_t(),Pg="No one promise resolved";W2({target:"Promise",stat:!0,forced:J2},{any:function(r){var t=this,n=V2("AggregateError"),i=z2.f(t),a=i.resolve,o=i.reject,l=Y2(function(){var u=K2(t.resolve),c=[],f=0,p=1,v=!1;Q2(r,function(d){var h=f++,m=!1;p++,U2(u,t,d).then(function(g){m||v||(v=!0,a(g))},function(g){m||v||(m=!0,c[h]=g,--p||o(new n(c,Pg)))})}),--p||o(new n(c,Pg))});return l.error&&o(l.value),i.promise}})});var ds=s(()=>{"use strict";var X2=b(),Z2=R(),ej=Er(),rj=or(),tj=Se(),nj=F(),Ig=mr(),vs=Z2.Promise,Og=!1,ij=!vs||!vs.try||Ig(function(){vs.try(function(e){Og=e===8},8)}).error||!Og;X2({target:"Promise",stat:!0,forced:ij},{try:function(e){var r=arguments.length>1?rj(arguments,1):[],t=tj.f(this),n=Ig(function(){return ej(nj(e),void 0,r)});return(n.error?t.reject:t.resolve)(n.value),t.promise}})});var hs=s(()=>{"use strict";var aj=b(),oj=Se();aj({target:"Promise",stat:!0},{withResolvers:function(){var r=oj.f(this);return{promise:r.promise,resolve:r.resolve,reject:r.reject}}})});var _g=s(()=>{"use strict";var sj=b(),uj=J(),ai=gr(),lj=C(),kg=G(),Rg=N(),cj=Mo(),Cg=cs(),fj=Pe(),gs=ai&&ai.prototype,pj=!!ai&&lj(function(){gs.finally.call({then:function(){}},function(){})});sj({target:"Promise",proto:!0,real:!0,forced:pj},{finally:function(e){var r=cj(this,kg("Promise")),t=Rg(e);return this.then(t?function(n){return Cg(r,e()).then(function(){return n})}:e,t?function(n){return Cg(r,e()).then(function(){throw n})}:e)}});!uj&&Rg(ai)&&(ms=kg("Promise").prototype.finally,gs.finally!==ms&&fj(gs,"finally",ms,{unsafe:!0}));var ms});var Ng=s((BK,Ag)=>{"use strict";Ro();vr();yt();Tg();fs();ps();ds();hs();_g();lr();var vj=K();Ag.exports=vj.Promise});var jg=s((HK,Mg)=>{"use strict";var dj=Ng();dr();Mg.exports=dj});var Lg=s(()=>{"use strict";ds()});var $g=s(()=>{"use strict";hs()});var Dg=s((VK,Fg)=>{"use strict";var hj=jg();Lg();$g();Fg.exports=hj});var Bg=s(()=>{"use strict";Ro()});var Hg=s(()=>{"use strict";fs()});var Gg=s(()=>{"use strict";ps()});var Ug=s((e8,Wg)=>{"use strict";var mj=Dg();Bg();Hg();Gg();Wg.exports=mj});var zr=s((r8,Kg)=>{"use strict";Kg.exports=Ug()});var Yg=s((o8,zg)=>{"use strict";go();var gj=jr();zg.exports=gj.f("asyncIterator")});var Jg=s((s8,Qg)=>{"use strict";var yj=Yg();Qg.exports=yj});var Zg=s((u8,Xg)=>{"use strict";var bj=Jg();Xg.exports=bj});var ry=s((l8,ey)=>{"use strict";var qj=Zg();ey.exports=qj});var oi=s((c8,ty)=>{"use strict";ty.exports=ry()});var oy=s(()=>{"use strict";var xj=b(),Sj=C(),wj=Z(),ay=pt(),Ej=Na(),Tj=Sj(function(){ay(1)});xj({target:"Object",stat:!0,forced:Tj,sham:!Ej},{getPrototypeOf:function(r){return ay(wj(r))}})});var uy=s((h8,sy)=>{"use strict";oy();var Pj=K();sy.exports=Pj.Object.getPrototypeOf});var cy=s((m8,ly)=>{"use strict";var Oj=uy();ly.exports=Oj});var py=s((g8,fy)=>{"use strict";var Ij=cy();fy.exports=Ij});var dy=s((y8,vy)=>{"use strict";var Cj=py();vy.exports=Cj});var si=s((b8,hy)=>{"use strict";hy.exports=dy()});var gy=s(()=>{"use strict";var kj=b(),Rj=A(),_j=Te(),Aj=Rj([].reverse),my=[1,2];kj({target:"Array",proto:!0,forced:String(my)===String(my.reverse())},{reverse:function(){return _j(this)&&(this.length=this.length),Aj(this)}})});var by=s((S8,yy)=>{"use strict";gy();var Nj=ae();yy.exports=Nj("Array","reverse")});var xy=s((w8,qy)=>{"use strict";var Mj=B(),jj=by(),qs=Array.prototype;qy.exports=function(e){var r=e.reverse;return e===qs||Mj(qs,e)&&r===qs.reverse?jj:r}});var wy=s((E8,Sy)=>{"use strict";var Lj=xy();Sy.exports=Lj});var Ty=s((T8,Ey)=>{"use strict";var $j=wy();Ey.exports=$j});var Oy=s((P8,Py)=>{"use strict";var Fj=Ty();Py.exports=Fj});var Cy=s((O8,Iy)=>{"use strict";Iy.exports=Oy()});var xs=s((I8,Mt)=>{function Dj(e,r){this.v=e,this.k=r}Mt.exports=Dj,Mt.exports.__esModule=!0,Mt.exports.default=Mt.exports});var ky=s(()=>{"use strict";var Bj=b(),Hj=H(),Gj=Ke();Bj({target:"Object",stat:!0,sham:!Hj},{create:Gj})});var _y=s((R8,Ry)=>{"use strict";ky();var Wj=K(),Uj=Wj.Object;Ry.exports=function(r,t){return Uj.create(r,t)}});var Ny=s((_8,Ay)=>{"use strict";var Kj=_y();Ay.exports=Kj});var jy=s((A8,My)=>{"use strict";var Vj=Ny();My.exports=Vj});var $y=s((N8,Ly)=>{"use strict";var zj=jy();Ly.exports=zj});var ui=s((M8,Fy)=>{"use strict";Fy.exports=$y()});var ws=s((j8,Gy)=>{"use strict";var By=A(),Yj=F(),Qj=L(),Jj=W(),Dy=or(),Xj=wr(),Hy=Function,Zj=By([].concat),eL=By([].join),Ss={},rL=function(e,r,t){if(!Jj(Ss,r)){for(var n=[],i=0;i<r;i++)n[i]="a["+i+"]";Ss[r]=Hy("C,a","return new C("+eL(n,",")+")")}return Ss[r](e,t)};Gy.exports=Xj?Hy.bind:function(r){var t=Yj(this),n=t.prototype,i=Dy(arguments,1),a=function(){var l=Zj(i,Dy(arguments));return this instanceof a?rL(t,l.length,l):t.apply(r,l)};return Qj(n)&&(a.prototype=n),a}});var Uy=s(()=>{"use strict";var tL=b(),Wy=ws();tL({target:"Function",proto:!0,forced:Function.bind!==Wy},{bind:Wy})});var Vy=s((F8,Ky)=>{"use strict";Uy();var nL=ae();Ky.exports=nL("Function","bind")});var Yy=s((D8,zy)=>{"use strict";var iL=B(),aL=Vy(),Es=Function.prototype;zy.exports=function(e){var r=e.bind;return e===Es||iL(Es,e)&&r===Es.bind?aL:r}});var Jy=s((B8,Qy)=>{"use strict";var oL=Yy();Qy.exports=oL});var Zy=s((H8,Xy)=>{"use strict";var sL=Jy();Xy.exports=sL});var rb=s((G8,eb)=>{"use strict";var uL=Zy();eb.exports=uL});var jt=s((W8,tb)=>{"use strict";tb.exports=rb()});var nb=s(()=>{"use strict";var lL=b(),cL=vt();lL({target:"Object",stat:!0},{setPrototypeOf:cL})});var ab=s((V8,ib)=>{"use strict";nb();var fL=K();ib.exports=fL.Object.setPrototypeOf});var sb=s((z8,ob)=>{"use strict";var pL=ab();ob.exports=pL});var lb=s((Y8,ub)=>{"use strict";var vL=sb();ub.exports=vL});var fb=s((Q8,cb)=>{"use strict";var dL=lb();cb.exports=dL});var li=s((J8,pb)=>{"use strict";pb.exports=fb()});var db=s(()=>{"use strict";var hL=b(),mL=H(),vb=ee().f;hL({target:"Object",stat:!0,forced:Object.defineProperty!==vb,sham:!mL},{defineProperty:vb})});var gb=s((e9,mb)=>{"use strict";db();var gL=K(),hb=gL.Object,yL=mb.exports=function(r,t,n){return hb.defineProperty(r,t,n)};hb.defineProperty.sham&&(yL.sham=!0)});var bb=s((r9,yb)=>{"use strict";var bL=gb();yb.exports=bL});var xb=s((t9,qb)=>{"use strict";var qL=bb();qb.exports=qL});var wb=s((n9,Sb)=>{"use strict";var xL=xb();Sb.exports=xL});var Lt=s((i9,Eb)=>{"use strict";Eb.exports=wb()});var Ts=s((a9,Re)=>{var SL=Lt();function ci(e,r,t,n){var i=SL;try{i({},"",{})}catch{i=0}Re.exports=ci=function(o,l,u,c){function f(p,v){ci(o,p,function(d){return this._invoke(p,v,d)})}l?i?i(o,l,{value:u,enumerable:!c,configurable:!c,writable:!c}):o[l]=u:(f("next",0),f("throw",1),f("return",2))},Re.exports.__esModule=!0,Re.exports.default=Re.exports,ci(e,r,t,n)}Re.exports=ci,Re.exports.__esModule=!0,Re.exports.default=Re.exports});var Os=s((o9,_e)=>{var Tb=he(),Ps=ui(),wL=jt(),EL=si(),Pb=li(),we=Ts();function Ob(){var e,r,t=typeof Tb=="function"?Tb:{},n=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function a(d,h,m,g){var q=h&&h.prototype instanceof l?h:l,x=Ps(q.prototype);return we(x,"_invoke",function(k,O,S){var E,w,P,j=0,ye=S||[],I=!1,X={p:0,n:0,v:e,a:be,f:wL(be).call(be,e,4),d:function($,pe){return E=$,w=0,P=e,X.n=pe,o}};function be(Y,$){for(w=Y,P=$,r=0;!I&&j&&!pe&&r<ye.length;r++){var pe,T=ye[r],Sr=X.p,De=T[2];Y>3?(pe=De===$)&&(P=T[(w=T[4])?5:(w=3,3)],T[4]=T[5]=e):T[0]<=Sr&&((pe=Y<2&&Sr<T[1])?(w=0,X.v=$,X.n=T[1]):Sr<De&&(pe=Y<3||T[0]>$||$>De)&&(T[4]=Y,T[5]=$,X.n=De,w=0))}if(pe||Y>1)return o;throw I=!0,$}return function(Y,$,pe){if(j>1)throw TypeError("Generator is already running");for(I&&$===1&&be($,pe),w=$,P=pe;(r=w<2?e:P)||!I;){E||(w?w<3?(w>1&&(X.n=-1),be(w,P)):X.n=P:X.v=P);try{if(j=2,E){if(w||(Y="next"),r=E[Y]){if(!(r=r.call(E,P)))throw TypeError("iterator result is not an object");if(!r.done)return r;P=r.value,w<2&&(w=0)}else w===1&&(r=E.return)&&r.call(E),w<2&&(P=TypeError("The iterator does not provide a '"+Y+"' method"),w=1);E=e}else if((r=(I=X.n<0)?P:k.call(O,X))!==o)break}catch(T){E=e,w=1,P=T}finally{j=1}}return{value:r,done:I}}}(d,m,g),!0),x}var o={};function l(){}function u(){}function c(){}r=EL;var f=[][n]?r(r([][n]())):(we(r={},n,function(){return this}),r),p=c.prototype=l.prototype=Ps(f);function v(d){return Pb?Pb(d,c):(d.__proto__=c,we(d,i,"GeneratorFunction")),d.prototype=Ps(p),d}return u.prototype=c,we(p,"constructor",c),we(c,"constructor",u),u.displayName="GeneratorFunction",we(c,i,"GeneratorFunction"),we(p),we(p,i,"Generator"),we(p,n,function(){return this}),we(p,"toString",function(){return"[object Generator]"}),(_e.exports=Ob=function(){return{w:a,m:v}},_e.exports.__esModule=!0,_e.exports.default=_e.exports)()}_e.exports=Ob,_e.exports.__esModule=!0,_e.exports.default=_e.exports});var ks=s((s9,$t)=>{var TL=he(),PL=oi(),OL=xs(),Is=Ts();function Cs(e,r){function t(i,a,o,l){try{var u=e[i](a),c=u.value;return c instanceof OL?r.resolve(c.v).then(function(f){t("next",f,o,l)},function(f){t("throw",f,o,l)}):r.resolve(c).then(function(f){u.value=f,o(u)},function(f){return t("throw",f,o,l)})}catch(f){l(f)}}var n;this.next||(Is(Cs.prototype),Is(Cs.prototype,typeof TL=="function"&&PL||"@asyncIterator",function(){return this})),Is(this,"_invoke",function(i,a,o){function l(){return new r(function(u,c){t(i,o,u,c)})}return n=n?n.then(l,l):l()},!0)}$t.exports=Cs,$t.exports.__esModule=!0,$t.exports.default=$t.exports});var Rs=s((u9,Ft)=>{var IL=zr(),CL=Os(),kL=ks();function RL(e,r,t,n,i){return new kL(CL().w(e,r,t,n),i||IL)}Ft.exports=RL,Ft.exports.__esModule=!0,Ft.exports.default=Ft.exports});var Ib=s((l9,Dt)=>{var _L=Rs();function AL(e,r,t,n,i){var a=_L(e,r,t,n,i);return a.next().then(function(o){return o.done?o.value:a.next()})}Dt.exports=AL,Dt.exports.__esModule=!0,Dt.exports.default=Dt.exports});var Rb=s((c9,kb)=>{"use strict";var Cb=Ge(),NL=TypeError;kb.exports=function(e,r){if(!delete e[r])throw new NL("Cannot delete property "+Cb(r)+" of "+Cb(e))}});var _b=s(()=>{"use strict";var ML=b(),jL=Z(),LL=ue(),$L=Ar(),FL=Rb(),DL=gt(),BL=[].unshift(0)!==1,HL=function(){try{Object.defineProperty([],"length",{writable:!1}).unshift()}catch(e){return e instanceof TypeError}},GL=BL||!HL();ML({target:"Array",proto:!0,arity:1,forced:GL},{unshift:function(r){var t=jL(this),n=LL(t),i=arguments.length;if(i){DL(n+i);for(var a=n;a--;){var o=a+i;a in t?t[o]=t[a]:FL(t,o)}for(var l=0;l<i;l++)t[l]=arguments[l]}return $L(t,n+i)}})});var Nb=s((v9,Ab)=>{"use strict";_b();var WL=ae();Ab.exports=WL("Array","unshift")});var jb=s((d9,Mb)=>{"use strict";var UL=B(),KL=Nb(),_s=Array.prototype;Mb.exports=function(e){var r=e.unshift;return e===_s||UL(_s,e)&&r===_s.unshift?KL:r}});var $b=s((h9,Lb)=>{"use strict";var VL=jb();Lb.exports=VL});var Db=s((m9,Fb)=>{"use strict";var zL=$b();Fb.exports=zL});var Hb=s((g9,Bb)=>{"use strict";var YL=Db();Bb.exports=YL});var Wb=s((y9,Gb)=>{"use strict";Gb.exports=Hb()});var Ub=s((b9,Bt)=>{var QL=Wb();function JL(e){var r=Object(e),t=[];for(var n in r)QL(t).call(t,n);return function i(){for(;t.length;)if((n=t.pop())in r)return i.value=n,i.done=!1,i;return i.done=!0,i}}Bt.exports=JL,Bt.exports.__esModule=!0,Bt.exports.default=Bt.exports});var Vb=s((q9,Kb)=>{"use strict";vr();yt();lr();bo();var XL=jr();Kb.exports=XL.f("iterator")});var Yb=s((x9,zb)=>{"use strict";var ZL=Vb();dr();zb.exports=ZL});var Jb=s((S9,Qb)=>{"use strict";var e$=Yb();Qb.exports=e$});var Zb=s((w9,Xb)=>{"use strict";var r$=Jb();Xb.exports=r$});var Ht=s((E9,eq)=>{"use strict";eq.exports=Zb()});var rq=s((T9,Ae)=>{var fi=he(),t$=Ht();function As(e){"@babel/helpers - typeof";return Ae.exports=As=typeof fi=="function"&&typeof t$=="symbol"?function(r){return typeof r}:function(r){return r&&typeof fi=="function"&&r.constructor===fi&&r!==fi.prototype?"symbol":typeof r},Ae.exports.__esModule=!0,Ae.exports.default=Ae.exports,As(e)}Ae.exports=As,Ae.exports.__esModule=!0,Ae.exports.default=Ae.exports});var tq=s((P9,Gt)=>{var n$=rq().default,i$=he(),a$=Ht();function o$(e){if(e!=null){var r=e[typeof i$=="function"&&a$||"@@iterator"],t=0;if(r)return r.call(e);if(typeof e.next=="function")return e;if(!isNaN(e.length))return{next:function(){return e&&t>=e.length&&(e=void 0),{value:e&&e[t++],done:!e}}}}throw new TypeError(n$(e)+" is not iterable")}Gt.exports=o$,Gt.exports.__esModule=!0,Gt.exports.default=Gt.exports});var aq=s((O9,Ne)=>{var nq=si(),s$=Cy(),u$=xs(),l$=Os(),c$=Ib(),f$=Rs(),p$=ks(),v$=Ub(),iq=tq();function Ns(){"use strict";var e=l$(),r=e.m(Ns),t=(nq?nq(r):r.__proto__).constructor;function n(o){var l=typeof o=="function"&&o.constructor;return!!l&&(l===t||(l.displayName||l.name)==="GeneratorFunction")}var i={throw:1,return:2,break:3,continue:3};function a(o){var l,u;return function(c){l||(l={stop:function(){return u(c.a,2)},catch:function(){return c.v},abrupt:function(p,v){return u(c.a,i[p],v)},delegateYield:function(p,v,d){return l.resultName=v,u(c.d,iq(p),d)},finish:function(p){return u(c.f,p)}},u=function(p,v,d){c.p=l.prev,c.n=l.next;try{return p(v,d)}finally{l.next=c.n}}),l.resultName&&(l[l.resultName]=c.v,l.resultName=void 0),l.sent=c.v,l.next=c.n;try{return o.call(this,l)}finally{c.p=l.prev,c.n=l.next}}}return(Ne.exports=Ns=function(){return{wrap:function(u,c,f,p){return e.w(a(u),c,f,p&&s$(p).call(p))},isGeneratorFunction:n,mark:e.m,awrap:function(u,c){return new u$(u,c)},AsyncIterator:p$,async:function(u,c,f,p,v){return(n(c)?f$:c$)(a(u),c,f,p,v)},keys:v$,values:iq}},Ne.exports.__esModule=!0,Ne.exports.default=Ne.exports)()}Ne.exports=Ns,Ne.exports.__esModule=!0,Ne.exports.default=Ne.exports});var se=s((I9,oq)=>{var pi=aq()();oq.exports=pi;try{regeneratorRuntime=pi}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=pi:Function("r","regeneratorRuntime = r")(pi)}});var Ms=s((di,uq)=>{"use strict";Object.defineProperty(di,"__esModule",{value:!0});var vi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},sq=function(){function e(r,t){var n=[],i=!0,a=!1,o=void 0;try{for(var l=r[Symbol.iterator](),u;!(i=(u=l.next()).done)&&(n.push(u.value),!(t&&n.length===t));i=!0);}catch(c){a=!0,o=c}finally{try{!i&&l.return&&l.return()}finally{if(a)throw o}}return n}return function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return e(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();di.default=d$;function d$(e,r){if(global.document)return!1;global.document=r.context||function(){for(var n=e;n.parent;)n=n.parent;return n}();var t=Object.getPrototypeOf(global.document);return Object.getOwnPropertyDescriptor(t,"childTags")||Object.defineProperty(t,"childTags",{enumerable:!0,get:function(){return this.children.filter(function(i){return i.type==="tag"||i.type==="script"||i.type==="style"})}}),Object.getOwnPropertyDescriptor(t,"attributes")||Object.defineProperty(t,"attributes",{enumerable:!0,get:function(){var i=this.attribs,a=Object.keys(i),o=a.reduce(function(l,u,c){return l[c]={name:u,value:i[u]},l},{});return Object.defineProperty(o,"length",{enumerable:!1,configurable:!1,value:a.length}),o}}),t.getAttribute||(t.getAttribute=function(n){return this.attribs[n]||null}),t.getElementsByTagName||(t.getElementsByTagName=function(n){var i=[];return Qe(this.childTags,function(a){(a.name===n||n==="*")&&i.push(a)}),i}),t.getElementsByClassName||(t.getElementsByClassName=function(n){var i=n.trim().replace(/\s+/g," ").split(" "),a=[];return Qe([this],function(o){var l=o.attribs.class;l&&i.every(function(u){return l.indexOf(u)>-1})&&a.push(o)}),a}),t.querySelectorAll||(t.querySelectorAll=function(n){var i=this;n=n.replace(/(>)(\S)/g,"$1 $2").trim();var a=h$(n),o=a.shift(),l=a.length;return o(this).filter(function(u){for(var c=0;c<l;){if(u=a[c](u,i),!u)return!1;c+=1}return!0})}),t.contains||(t.contains=function(n){var i=!1;return Qe([this],function(a,o){a===n&&(i=!0,o())}),i}),!0}function h$(e){return e.split(" ").reverse().map(function(r,t){var n=t===0,i=r.split(":"),a=sq(i,2),o=a[0],l=a[1],u=null,c=null;if(function(){switch(!0){case/>/.test(o):c=function(S){return function(E){return E(S.parent)&&S.parent}};break;case/^\./.test(o):var h=o.substr(1).split(".");u=function(S){var E=S.attribs.class;return E&&h.every(function(w){return E.indexOf(w)>-1})},c=function(S,E){return n?S.getElementsByClassName(h.join(" ")):typeof S=="function"?S(u):Wt(S,E,u)};break;case/^\[/.test(o):var m=o.replace(/\[|\]|"/g,"").split("="),g=sq(m,2),q=g[0],x=g[1];u=function(S){var E=Object.keys(S.attribs).indexOf(q)>-1;return!!(E&&(!x||S.attribs[q]===x))},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j){u(j)&&P.push(j)}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)};break;case/^#/.test(o):var k=o.substr(1);u=function(S){return S.attribs.id===k},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j,ye){u(j)&&(P.push(j),ye())}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)};break;case/\*/.test(o):u=function(S){return!0},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j){return P.push(j)}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)};break;default:u=function(S){return S.name===o},c=function(S,E){if(n){var w=function(){var P=[];return Qe([S],function(j){u(j)&&P.push(j)}),{v:P}}();if((typeof w>"u"?"undefined":vi(w))==="object")return w.v}return typeof S=="function"?S(u):Wt(S,E,u)}}}(),!l)return c;var f=l.match(/-(child|type)\((\d+)\)$/),p=f[1],v=parseInt(f[2],10)-1,d=function(m){if(m){var g=m.parent.childTags;p==="type"&&(g=g.filter(u));var q=g.findIndex(function(x){return x===m});if(q===v)return!0}return!1};return function(m){var g=c(m);return n?g.reduce(function(q,x){return d(x)&&q.push(x),q},[]):d(g)&&g}})}function Qe(e,r){e.forEach(function(t){var n=!0;r(t,function(){return n=!1}),t.childTags&&n&&Qe(t.childTags,r)})}function Wt(e,r,t){for(;e.parent;){if(e=e.parent,t(e))return e;if(e===r)break}return null}uq.exports=di.default});var mi=s(hi=>{"use strict";Object.defineProperty(hi,"__esModule",{value:!0});hi.convertNodeList=m$;hi.escapeValue=g$;function m$(e){for(var r=e.length,t=new Array(r),n=0;n<r;n++)t[n]=e[n];return t}function g$(e){return e&&e.replace(/['"`\\/:\?&!#$%^()[\]{|}*+;,.<=>@~]/g,"\\$&").replace(/\n/g,"A")}});var yq=s((gi,gq)=>{"use strict";Object.defineProperty(gi,"__esModule",{value:!0});gi.default=y$;var pq=mi(),lq={attribute:function(r){return["style","data-reactid","data-react-checksum"].indexOf(r)>-1}};function y$(e,r){var t=r.root,n=t===void 0?document:t,i=r.skip,a=i===void 0?null:i,o=r.priority,l=o===void 0?["id","class","href","src"]:o,u=r.ignore,c=u===void 0?{}:u,f=[],p=e,v=f.length,d=!1,h=a&&(Array.isArray(a)?a:[a]).map(function(q){return typeof q!="function"?function(x){return x===q}:q}),m=function(x){return a&&h.some(function(k){return k(x)})};for(Object.keys(c).forEach(function(q){q==="class"&&(d=!0);var x=c[q];typeof x!="function"&&(typeof x=="number"&&(x=x.toString()),typeof x=="string"&&(x=new RegExp((0,pq.escapeValue)(x).replace(/\\/g,"\\\\"))),typeof x=="boolean"&&(x=x?/(?:)/:/.^/),c[q]=function(k,O){return x.test(O)})}),d&&function(){var q=c.attribute;c.attribute=function(x,k,O){return c.class(k)||q&&q(x,k,O)}}();p!==n;){if(m(p)!==!0){if(cq(l,p,c,f,n)||fq(p,c,f,n))break;cq(l,p,c,f),f.length===v&&fq(p,c,f),f.length===v&&b$(l,p,c,f)}p=p.parentNode,v=f.length}if(p===n){var g=hq(l,p,c);f.unshift(g)}return f.join(" ")}function cq(e,r,t,n){var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:r.parentNode,a=vq(e,r,t);if(a){var o=i.querySelectorAll(a);if(o.length===1)return n.unshift(a),!0}return!1}function vq(e,r,t){for(var n=r.attributes,i=Object.keys(n).sort(function(m,g){var q=e.indexOf(n[m].name),x=e.indexOf(n[g].name);return x===-1?q===-1?0:-1:q-x}),a=0,o=i.length;a<o;a++){var l=i[a],u=n[l],c=u.name,f=(0,pq.escapeValue)(u.value),p=t[c]||t.attribute,v=lq[c]||lq.attribute;if(!mq(p,c,f,v)){var d="["+c+'="'+f+'"]';if(/\b\d/.test(f)===!1&&(c==="id"&&(d="#"+f),c==="class")){var h=f.trim().replace(/\s+/g,".");d="."+h}return d}}return null}function fq(e,r,t){var n=arguments.length>3&&arguments[3]!==void 0?arguments[3]:e.parentNode,i=dq(e,r);if(i){var a=n.getElementsByTagName(i);if(a.length===1)return t.unshift(i),!0}return!1}function dq(e,r){var t=e.tagName.toLowerCase();return mq(r.tag,null,t)?null:t}function b$(e,r,t,n){for(var i=r.parentNode,a=i.childTags||i.children,o=0,l=a.length;o<l;o++){var u=a[o];if(u===r){var c=hq(e,u,t);if(!c)return console.warn(`
          Element couldn't be matched through strict ignore pattern!
        `,u,t,c);var f="> "+c+":nth-child("+(o+1)+")";return n.unshift(f),!0}}return!1}function hq(e,r,t){var n=vq(e,r,t);return n||(n=dq(r,t)),n}function mq(e,r,t,n){if(!t)return!0;var i=e||n;return i?i(r,t,n):!1}gq.exports=gi.default});var js=s((bi,bq)=>{"use strict";Object.defineProperty(bi,"__esModule",{value:!0});bi.default=E$;var q$=Ms(),x$=w$(q$),S$=mi();function w$(e){return e&&e.__esModule?e:{default:e}}function E$(e,r){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(Array.isArray(r)||(r=r.length?(0,S$.convertNodeList)(r):[r]),!r.length||r.some(function(p){return p.nodeType!==1}))throw new Error('Invalid input - to compare HTMLElements its necessary to provide a reference of the selected node(s)! (missing "elements")');var n=(0,x$.default)(r[0],t),i=e.replace(/> /g,">").split(/\s+(?=(?:(?:[^"]*"){2})*[^"]*$)/);if(i.length<2)return yi("",e,"",r);for(var a=[i.pop()];i.length>1;){var o=i.pop(),l=i.join(" "),u=a.join(" "),c=l+" "+u,f=document.querySelectorAll(c);f.length!==r.length&&a.unshift(yi(l,o,u,r))}return a.unshift(i[0]),i=a,i[0]=yi("",i[0],i.slice(1).join(" "),r),i[i.length-1]=yi(i.slice(0,-1).join(" "),i[i.length-1],"",r),n&&delete global.document,i.join(" ").replace(/>/g,"> ").trim()}function yi(e,r,t,n){if(e.length&&(e=e+" "),t.length&&(t=" "+t),/\[*\]/.test(r)){var i=r.replace(/=.*$/,"]"),a=""+e+i+t,o=document.querySelectorAll(a);if(Yr(o,n))r=i;else for(var l=document.querySelectorAll(""+e+i),u=function(){var O=l[c];if(n.some(function(E){return O.contains(E)})){var S=O.tagName.toLowerCase();return a=""+e+S+t,o=document.querySelectorAll(a),Yr(o,n)&&(r=S),"break"}},c=0,f=l.length;c<f;c++){var a,o,p=u();if(p==="break")break}}if(/>/.test(r)){var v=r.replace(/>/,""),a=""+e+v+t,o=document.querySelectorAll(a);Yr(o,n)&&(r=v)}if(/:nth-child/.test(r)){var d=r.replace(/nth-child/g,"nth-of-type"),a=""+e+d+t,o=document.querySelectorAll(a);Yr(o,n)&&(r=d)}if(/\.\S+\.\S+/.test(r)){for(var h=r.trim().split(".").slice(1).map(function(k){return"."+k}).sort(function(k,O){return k.length-O.length});h.length;){var m=r.replace(h.shift(),"").trim(),a=(""+e+m+t).trim();if(!a.length||a.charAt(0)===">"||a.charAt(a.length-1)===">")break;var o=document.querySelectorAll(a);Yr(o,n)&&(r=m)}if(h=r&&r.match(/\./g),h&&h.length>2)for(var g=document.querySelectorAll(""+e+r),q=function(){var O=g[c];if(n.some(function(E){return O.contains(E)})){var S=O.tagName.toLowerCase();return a=""+e+S+t,o=document.querySelectorAll(a),Yr(o,n)&&(r=S),"break"}},c=0,f=g.length;c<f;c++){var a,o,x=q();if(x==="break")break}}return r}function Yr(e,r){var t=e.length;return t===r.length&&r.every(function(n){for(var i=0;i<t;i++)if(e[i]===n)return!0;return!1})}bq.exports=bi.default});var Ls=s(qi=>{"use strict";Object.defineProperty(qi,"__esModule",{value:!0});qi.getCommonAncestor=T$;qi.getCommonProperties=P$;function T$(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=r.root,n=t===void 0?document:t,i=[];e.forEach(function(p,v){for(var d=[];p!==n;)p=p.parentNode,d.unshift(p);i[v]=d}),i.sort(function(p,v){return p.length-v.length});for(var a=i.shift(),o=null,l=function(){var v=a[u],d=i.some(function(h){return!h.some(function(m){return m===v})});if(d)return"break";o=v},u=0,c=a.length;u<c;u++){var f=l();if(f==="break")break}return o}function P$(e){var r={classes:[],attributes:{},tag:null};return e.forEach(function(t){var n=r.classes,i=r.attributes,a=r.tag;if(n!==void 0){var o=t.getAttribute("class");o?(o=o.trim().split(" "),n.length?(n=n.filter(function(u){return o.some(function(c){return c===u})}),n.length?r.classes=n:delete r.classes):r.classes=o):delete r.classes}if(i!==void 0&&function(){var u=t.attributes,c=Object.keys(u).reduce(function(v,d){var h=u[d],m=h.name;return h&&m!=="class"&&(v[m]=h.value),v},{}),f=Object.keys(c),p=Object.keys(i);f.length?p.length?(i=p.reduce(function(v,d){var h=i[d];return h===c[d]&&(v[d]=h),v},{}),Object.keys(i).length?r.attributes=i:delete r.attributes):r.attributes=c:delete r.attributes}(),a!==void 0){var l=t.tagName.toLowerCase();a?l!==a&&delete r.tag:r.tag=l}}),r}});var Tq=s(Ut=>{"use strict";Object.defineProperty(Ut,"__esModule",{value:!0});var O$=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Ut.getSingleSelector=Fs;Ut.getMultiSelector=Eq;Ut.default=A$;var I$=Ms(),xq=$s(I$),C$=yq(),k$=$s(C$),R$=js(),Sq=$s(R$),qq=mi(),wq=Ls();function $s(e){return e&&e.__esModule?e:{default:e}}function Fs(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(e.nodeType===3&&(e=e.parentNode),e.nodeType!==1)throw new Error('Invalid input - only HTMLElements or representations of them are supported! (not "'+(typeof e>"u"?"undefined":O$(e))+'")');var t=(0,xq.default)(e,r),n=(0,k$.default)(e,r),i=(0,Sq.default)(n,e,r);return t&&delete global.document,i}function Eq(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(Array.isArray(e)||(e=(0,qq.convertNodeList)(e)),e.some(function(c){return c.nodeType!==1}))throw new Error("Invalid input - only an Array of HTMLElements or representations of them is supported!");var t=(0,xq.default)(e[0],r),n=(0,wq.getCommonAncestor)(e,r),i=Fs(n,r),a=_$(e),o=a[0],l=(0,Sq.default)(i+" "+o,e,r),u=(0,qq.convertNodeList)(document.querySelectorAll(l));return e.every(function(c){return u.some(function(f){return f===c})})?(t&&delete global.document,l):console.warn(`
      The selected elements can't be efficiently mapped.
      Its probably best to use multiple single selectors instead!
    `,e)}function _$(e){var r=(0,wq.getCommonProperties)(e),t=r.classes,n=r.attributes,i=r.tag,a=[];if(i&&a.push(i),t){var o=t.map(function(u){return"."+u}).join("");a.push(o)}if(n){var l=Object.keys(n).reduce(function(u,c){return u.push("["+c+'="'+n[c]+'"]'),u},[]).join("");a.push(l)}return a.length,[a.join("")]}function A$(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return e.length&&!e.name?Eq(e,r):Fs(e,r)}});var Iq=s(te=>{"use strict";Object.defineProperty(te,"__esModule",{value:!0});te.default=te.common=te.optimize=te.getMultiSelector=te.getSingleSelector=te.select=void 0;var Ds=Tq();Object.defineProperty(te,"getSingleSelector",{enumerable:!0,get:function(){return Ds.getSingleSelector}});Object.defineProperty(te,"getMultiSelector",{enumerable:!0,get:function(){return Ds.getMultiSelector}});var Pq=Oq(Ds),N$=js(),M$=Oq(N$),j$=Ls(),L$=$$(j$);function $$(e){if(e&&e.__esModule)return e;var r={};if(e!=null)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function Oq(e){return e&&e.__esModule?e:{default:e}}te.select=Pq.default;te.optimize=M$.default;te.common=L$;te.default=Pq.default});var Cq=s(()=>{"use strict";var z$=b(),Y$=Te();z$({target:"Array",stat:!0},{isArray:Y$})});var Rq=s((U9,kq)=>{"use strict";Cq();var Q$=K();kq.exports=Q$.Array.isArray});var Aq=s((K9,_q)=>{"use strict";var J$=Rq();_q.exports=J$});var Mq=s((V9,Nq)=>{"use strict";var X$=Aq();Nq.exports=X$});var Lq=s((z9,jq)=>{"use strict";var Z$=Mq();jq.exports=Z$});var Bs=s((Y9,$q)=>{"use strict";$q.exports=Lq()});var Bq=s(()=>{"use strict";var eF=b(),rF=Z(),tF=ue(),nF=Ar(),iF=gt(),aF=C(),oF=aF(function(){return[].push.call({length:4294967296},1)!==4294967297}),sF=function(){try{Object.defineProperty([],"length",{writable:!1}).push()}catch(e){return e instanceof TypeError}},uF=oF||!sF();eF({target:"Array",proto:!0,arity:1,forced:uF},{push:function(r){var t=rF(this),n=tF(t),i=arguments.length;iF(n+i);for(var a=0;a<i;a++)t[n]=arguments[a],n++;return nF(t,n),n}})});var Gq=s((Z9,Hq)=>{"use strict";Bq();var lF=ae();Hq.exports=lF("Array","push")});var Uq=s((eV,Wq)=>{"use strict";var cF=B(),fF=Gq(),Hs=Array.prototype;Wq.exports=function(e){var r=e.push;return e===Hs||cF(Hs,e)&&r===Hs.push?fF:r}});var Vq=s((rV,Kq)=>{"use strict";var pF=Uq();Kq.exports=pF});var Yq=s((tV,zq)=>{"use strict";var vF=Vq();zq.exports=vF});var Jq=s((nV,Qq)=>{"use strict";var dF=Yq();Qq.exports=dF});var Gs=s((iV,Xq)=>{"use strict";Xq.exports=Jq()});var mx=s(()=>{"use strict";var hF=b(),mF=qt().map,gF=lt(),yF=gF("map");hF({target:"Array",proto:!0,forced:!yF},{map:function(r){return mF(this,r,arguments.length>1?arguments[1]:void 0)}})});var yx=s((CV,gx)=>{"use strict";mx();var bF=ae();gx.exports=bF("Array","map")});var qx=s((kV,bx)=>{"use strict";var qF=B(),xF=yx(),Ws=Array.prototype;bx.exports=function(e){var r=e.map;return e===Ws||qF(Ws,e)&&r===Ws.map?xF:r}});var Sx=s((RV,xx)=>{"use strict";var SF=qx();xx.exports=SF});var Ex=s((_V,wx)=>{"use strict";var wF=Sx();wx.exports=wF});var Px=s((AV,Tx)=>{"use strict";var EF=Ex();Tx.exports=EF});var Ix=s((NV,Ox)=>{"use strict";Ox.exports=Px()});var kx=s((MV,Cx)=>{Cx.exports=Ix()});var _x=s((jV,Rx)=>{Rx.exports=zr()});var Lx=s((LV,jx)=>{"use strict";var TF=F(),PF=Z(),OF=an(),IF=ue(),Ax=TypeError,Nx="Reduce of empty array with no initial value",Mx=function(e){return function(r,t,n,i){var a=PF(r),o=OF(a),l=IF(a);if(TF(t),l===0&&n<2)throw new Ax(Nx);var u=e?l-1:0,c=e?-1:1;if(n<2)for(;;){if(u in o){i=o[u],u+=c;break}if(u+=c,e?u<0:l<=u)throw new Ax(Nx)}for(;e?u>=0:l>u;u+=c)u in o&&(i=t(i,o[u],u,a));return i}};jx.exports={left:Mx(!1),right:Mx(!0)}});var Us=s(($V,$x)=>{"use strict";var CF=C();$x.exports=function(e,r){var t=[][e];return!!t&&CF(function(){t.call(null,r||function(){return 1},1)})}});var Dx=s(()=>{"use strict";var kF=b(),RF=Lx().left,_F=Us(),Fx=Pr(),AF=Pt(),NF=!AF&&Fx>79&&Fx<83,MF=NF||!_F("reduce");kF({target:"Array",proto:!0,forced:MF},{reduce:function(r){var t=arguments.length;return RF(this,r,t,t>1?arguments[1]:void 0)}})});var Hx=s((BV,Bx)=>{"use strict";Dx();var jF=ae();Bx.exports=jF("Array","reduce")});var Wx=s((HV,Gx)=>{"use strict";var LF=B(),$F=Hx(),Ks=Array.prototype;Gx.exports=function(e){var r=e.reduce;return e===Ks||LF(Ks,e)&&r===Ks.reduce?$F:r}});var Kx=s((GV,Ux)=>{"use strict";var FF=Wx();Ux.exports=FF});var zx=s((WV,Vx)=>{"use strict";var DF=Kx();Vx.exports=DF});var Qx=s((UV,Yx)=>{"use strict";var BF=zx();Yx.exports=BF});var Xx=s((KV,Jx)=>{"use strict";Jx.exports=Qx()});var eS=s((VV,Zx)=>{Zx.exports=Xx()});var nS=s((zV,tS)=>{"use strict";var HF=Te(),GF=ue(),WF=gt(),UF=V(),KF=_r(),rS=function(e,r,t,n,i,a,o,l){for(var u=i,c=0,f=o?UF(o,l):!1,p,v;c<n;)c in t&&(p=f?f(t[c],c,r):t[c],a>0&&HF(p)?(v=GF(p),u=rS(e,r,p,v,u,a-1)-1):(WF(u+1),KF(e,u,p)),u++),c++;return u};tS.exports=rS});var iS=s(()=>{"use strict";var VF=b(),zF=nS(),YF=F(),QF=Z(),JF=ue(),XF=On();VF({target:"Array",proto:!0},{flatMap:function(r){var t=QF(this),n=JF(t),i;return YF(r),i=XF(t,0),zF(i,t,t,n,0,1,r,arguments.length>1?arguments[1]:void 0),i}})});var aS=s(()=>{"use strict";var ZF=xo();ZF("flatMap")});var sS=s((ZV,oS)=>{"use strict";iS();aS();var eD=ae();oS.exports=eD("Array","flatMap")});var lS=s((ez,uS)=>{"use strict";var rD=B(),tD=sS(),Vs=Array.prototype;uS.exports=function(e){var r=e.flatMap;return e===Vs||rD(Vs,e)&&r===Vs.flatMap?tD:r}});var fS=s((rz,cS)=>{"use strict";var nD=lS();cS.exports=nD});var vS=s((tz,pS)=>{"use strict";var iD=fS();pS.exports=iD});var hS=s((nz,dS)=>{"use strict";var aD=vS();dS.exports=aD});var gS=s((iz,mS)=>{"use strict";mS.exports=hS()});var bS=s((az,yS)=>{yS.exports=gS()});var xS=s((oz,qS)=>{"use strict";Ua();var oD=ae();qS.exports=oD("Array","concat")});var wS=s((sz,SS)=>{"use strict";var sD=B(),uD=xS(),zs=Array.prototype;SS.exports=function(e){var r=e.concat;return e===zs||sD(zs,e)&&r===zs.concat?uD:r}});var TS=s((uz,ES)=>{"use strict";var lD=wS();ES.exports=lD});var OS=s((lz,PS)=>{"use strict";var cD=TS();PS.exports=cD});var CS=s((cz,IS)=>{"use strict";var fD=OS();IS.exports=fD});var RS=s((fz,kS)=>{"use strict";kS.exports=CS()});var Ys=s((pz,_S)=>{_S.exports=RS()});var MS=s(()=>{});var LS=s((Mz,jS)=>{"use strict";MS();qo();var qD=jr();jS.exports=qD.f("toPrimitive")});var FS=s((jz,$S)=>{"use strict";var xD=LS();$S.exports=xD});var BS=s((Lz,DS)=>{"use strict";var SD=FS();DS.exports=SD});var GS=s(($z,HS)=>{"use strict";var wD=BS();HS.exports=wD});var US=s((Fz,WS)=>{"use strict";WS.exports=GS()});var ew=s((oY,ZS)=>{"use strict";var TD=L(),PD=qe(),OD=_(),ID=OD("match");ZS.exports=function(e){var r;return TD(e)&&((r=e[ID])!==void 0?!!r:PD(e)==="RegExp")}});var tw=s((sY,rw)=>{"use strict";var CD=ew(),kD=TypeError;rw.exports=function(e){if(CD(e))throw new kD("The method doesn't accept regular expressions");return e}});var iw=s((uY,nw)=>{"use strict";var RD=_(),_D=RD("match");nw.exports=function(e){var r=/./;try{"/./"[e](r)}catch{try{return r[_D]=!1,"/./"[e](r)}catch{}}return!1}});var sw=s(()=>{"use strict";var AD=b(),ND=rt(),MD=nt().f,jD=ma(),aw=We(),LD=tw(),$D=nr(),FD=iw(),DD=J(),BD=ND("".slice),HD=Math.min,ow=FD("startsWith"),GD=!DD&&!ow&&!!function(){var e=MD(String.prototype,"startsWith");return e&&!e.writable}();AD({target:"String",proto:!0,forced:!GD&&!ow},{startsWith:function(r){var t=aw($D(this));LD(r);var n=jD(HD(arguments.length>1?arguments[1]:void 0,t.length)),i=aw(r);return BD(t,n,n+i.length)===i}})});var lw=s((fY,uw)=>{"use strict";sw();var WD=ae();uw.exports=WD("String","startsWith")});var fw=s((pY,cw)=>{"use strict";var UD=B(),KD=lw(),Zs=String.prototype;cw.exports=function(e){var r=e.startsWith;return typeof e=="string"||e===Zs||UD(Zs,e)&&r===Zs.startsWith?KD:r}});var vw=s((vY,pw)=>{"use strict";var VD=fw();pw.exports=VD});var hw=s((dY,dw)=>{"use strict";var zD=vw();dw.exports=zD});var gw=s((hY,mw)=>{"use strict";var YD=hw();mw.exports=YD});var bw=s((mY,yw)=>{"use strict";yw.exports=gw()});var xw=s((gY,qw)=>{qw.exports=bw()});var Sw=s(()=>{"use strict";var QD=b(),JD=qt().filter,XD=lt(),ZD=XD("filter");QD({target:"Array",proto:!0,forced:!ZD},{filter:function(r){return JD(this,r,arguments.length>1?arguments[1]:void 0)}})});var Ew=s((qY,ww)=>{"use strict";Sw();var eB=ae();ww.exports=eB("Array","filter")});var Pw=s((xY,Tw)=>{"use strict";var rB=B(),tB=Ew(),eu=Array.prototype;Tw.exports=function(e){var r=e.filter;return e===eu||rB(eu,e)&&r===eu.filter?tB:r}});var Iw=s((SY,Ow)=>{"use strict";var nB=Pw();Ow.exports=nB});var kw=s((wY,Cw)=>{"use strict";var iB=Iw();Cw.exports=iB});var _w=s((EY,Rw)=>{"use strict";var aB=kw();Rw.exports=aB});var Nw=s((TY,Aw)=>{"use strict";Aw.exports=_w()});var jw=s((PY,Mw)=>{Mw.exports=Nw()});var tE=s(()=>{"use strict";var uB=b(),lB=G(),ou=Er(),cB=ws(),Qw=No(),fB=Q(),Jw=L(),pB=Ke(),Zw=C(),su=lB("Reflect","construct"),vB=Object.prototype,dB=[].push,eE=Zw(function(){function e(){}return!(su(function(){},[],e)instanceof e)}),rE=!Zw(function(){su(function(){})}),Xw=eE||rE;uB({target:"Reflect",stat:!0,forced:Xw,sham:Xw},{construct:function(r,t){Qw(r),fB(t);var n=arguments.length<3?r:Qw(arguments[2]);if(rE&&!eE)return su(r,t,n);if(r===n){switch(t.length){case 0:return new r;case 1:return new r(t[0]);case 2:return new r(t[0],t[1]);case 3:return new r(t[0],t[1],t[2]);case 4:return new r(t[0],t[1],t[2],t[3])}var i=[null];return ou(dB,i,t),new(ou(cB,r,i))}var a=n.prototype,o=pB(Jw(a)?a:vB),l=ou(r,o,t);return Jw(l)?l:o}})});var iE=s((o7,nE)=>{"use strict";tE();var hB=K();nE.exports=hB.Reflect.construct});var oE=s((s7,aE)=>{"use strict";var mB=iE();aE.exports=mB});var uE=s((u7,sE)=>{"use strict";var gB=oE();sE.exports=gB});var cE=s((l7,lE)=>{"use strict";var yB=uE();lE.exports=yB});var Ii=s((c7,fE)=>{"use strict";fE.exports=cE()});var vE=s((f7,pE)=>{pE.exports=Ii()});var SE=s((q7,xE)=>{"use strict";var bB=C();xE.exports=bB(function(){if(typeof ArrayBuffer=="function"){var e=new ArrayBuffer(8);Object.isExtensible(e)&&Object.defineProperty(e,"a",{value:8})}})});var TE=s((x7,EE)=>{"use strict";var qB=C(),xB=L(),SB=qe(),wE=SE(),Ci=Object.isExtensible,wB=qB(function(){Ci(1)});EE.exports=wB||wE?function(r){return!xB(r)||wE&&SB(r)==="ArrayBuffer"?!1:Ci?Ci(r):!0}:Ci});var OE=s((S7,PE)=>{"use strict";var EB=C();PE.exports=!EB(function(){return Object.isExtensible(Object.preventExtensions({}))})});var du=s((w7,kE)=>{"use strict";var TB=b(),PB=A(),OB=Mr(),IB=L(),fu=W(),CB=ee().f,IE=bt(),kB=Ka(),pu=TE(),RB=Ir(),_B=OE(),CE=!1,$e=RB("meta"),AB=0,vu=function(e){CB(e,$e,{value:{objectID:"O"+AB++,weakData:{}}})},NB=function(e,r){if(!IB(e))return typeof e=="symbol"?e:(typeof e=="string"?"S":"P")+e;if(!fu(e,$e)){if(!pu(e))return"F";if(!r)return"E";vu(e)}return e[$e].objectID},MB=function(e,r){if(!fu(e,$e)){if(!pu(e))return!0;if(!r)return!1;vu(e)}return e[$e].weakData},jB=function(e){return _B&&CE&&pu(e)&&!fu(e,$e)&&vu(e),e},LB=function(){$B.enable=function(){},CE=!0;var e=IE.f,r=PB([].splice),t={};t[$e]=1,e(t).length&&(IE.f=function(n){for(var i=e(n),a=0,o=i.length;a<o;a++)if(i[a]===$e){r(i,a,1);break}return i},TB({target:"Object",stat:!0,forced:!0},{getOwnPropertyNames:kB.f}))},$B=kE.exports={enable:LB,fastKey:NB,getWeakData:MB,onFreeze:jB};OB[$e]=!0});var AE=s((E7,_E)=>{"use strict";var FB=b(),DB=R(),BB=du(),HB=C(),GB=xe(),WB=ce(),UB=Qn(),KB=N(),VB=L(),zB=tr(),YB=Ie(),QB=ee().f,JB=qt().forEach,XB=H(),RE=Ue(),ZB=RE.set,eH=RE.getterFor;_E.exports=function(e,r,t){var n=e.indexOf("Map")!==-1,i=e.indexOf("Weak")!==-1,a=n?"set":"add",o=DB[e],l=o&&o.prototype,u={},c;if(!XB||!KB(o)||!(i||l.forEach&&!HB(function(){new o().entries().next()})))c=t.getConstructor(r,e,n,a),BB.enable();else{c=r(function(v,d){ZB(UB(v,f),{type:e,collection:new o}),zB(d)||WB(d,v[a],{that:v,AS_ENTRIES:n})});var f=c.prototype,p=eH(e);JB(["add","clear","delete","forEach","get","has","set","keys","values","entries"],function(v){var d=v==="add"||v==="set";v in l&&!(i&&v==="clear")&&GB(f,v,function(h,m){var g=p(this).collection;if(!d&&i&&!VB(h))return v==="get"?void 0:!1;var q=g[v](h===0?0:h,m);return d?this:q})}),i||QB(f,"size",{configurable:!0,get:function(){return p(this).collection.size}})}return YB(c,e,!1,!0),u[e]=c,FB({global:!0,forced:!0},u),i||t.setStrong(c,e,n),c}});var ME=s((T7,NE)=>{"use strict";var rH=Pe();NE.exports=function(e,r,t){for(var n in r)t&&t.unsafe&&e[n]?e[n]=r[n]:rH(e,n,r[n],t);return e}});var HE=s((P7,BE)=>{"use strict";var jE=Ke(),tH=Cn(),LE=ME(),nH=V(),iH=Qn(),aH=tr(),oH=ce(),sH=Sn(),ki=wn(),uH=Ao(),Jt=H(),$E=du().fastKey,DE=Ue(),FE=DE.set,hu=DE.getterFor;BE.exports={getConstructor:function(e,r,t,n){var i=e(function(c,f){iH(c,a),FE(c,{type:r,index:jE(null),first:null,last:null,size:0}),Jt||(c.size=0),aH(f)||oH(f,c[n],{that:c,AS_ENTRIES:t})}),a=i.prototype,o=hu(r),l=function(c,f,p){var v=o(c),d=u(c,f),h,m;return d?d.value=p:(v.last=d={index:m=$E(f,!0),key:f,value:p,previous:h=v.last,next:null,removed:!1},v.first||(v.first=d),h&&(h.next=d),Jt?v.size++:c.size++,m!=="F"&&(v.index[m]=d)),c},u=function(c,f){var p=o(c),v=$E(f),d;if(v!=="F")return p.index[v];for(d=p.first;d;d=d.next)if(d.key===f)return d};return LE(a,{clear:function(){for(var f=this,p=o(f),v=p.first;v;)v.removed=!0,v.previous&&(v.previous=v.previous.next=null),v=v.next;p.first=p.last=null,p.index=jE(null),Jt?p.size=0:f.size=0},delete:function(c){var f=this,p=o(f),v=u(f,c);if(v){var d=v.next,h=v.previous;delete p.index[v.index],v.removed=!0,h&&(h.next=d),d&&(d.previous=h),p.first===v&&(p.first=d),p.last===v&&(p.last=h),Jt?p.size--:f.size--}return!!v},forEach:function(f){for(var p=o(this),v=nH(f,arguments.length>1?arguments[1]:void 0),d;d=d?d.next:p.first;)for(v(d.value,d.key,this);d&&d.removed;)d=d.previous},has:function(f){return!!u(this,f)}}),LE(a,t?{get:function(f){var p=u(this,f);return p&&p.value},set:function(f,p){return l(this,f===0?0:f,p)}}:{add:function(f){return l(this,f=f===0?0:f,f)}}),Jt&&tH(a,"size",{configurable:!0,get:function(){return o(this).size}}),i},setStrong:function(e,r,t){var n=r+" Iterator",i=hu(r),a=hu(n);sH(e,r,function(o,l){FE(this,{type:n,target:o,state:i(o),kind:l,last:null})},function(){for(var o=a(this),l=o.kind,u=o.last;u&&u.removed;)u=u.previous;return!o.target||!(o.last=u=u?u.next:o.state.first)?(o.target=null,ki(void 0,!0)):ki(l==="keys"?u.key:l==="values"?u.value:[u.key,u.value],!1)},t?"entries":"values",!t,!0),uH(r)}}});var GE=s(()=>{"use strict";var lH=AE(),cH=HE();lH("Map",function(e){return function(){return e(this,arguments.length?arguments[0]:void 0)}},cH)});var WE=s(()=>{"use strict";GE()});var KE=s((R7,UE)=>{"use strict";UE.exports=function(e,r){return r===1?function(t,n){return t[e](n)}:function(t,n,i){return t[e](n,i)}}});var ie=s((_7,zE)=>{"use strict";var fH=G(),Ri=KE(),VE=fH("Map");zE.exports={Map:VE,set:Ri("set",2),get:Ri("get",1),has:Ri("has",1),remove:Ri("delete",1),proto:VE.prototype}});var mu=s(()=>{"use strict";var pH=b(),vH=A(),dH=F(),hH=nr(),mH=ce(),_i=ie(),YE=J(),gH=C(),QE=_i.Map,yH=_i.has,bH=_i.get,qH=_i.set,xH=vH([].push),SH=YE||gH(function(){return QE.groupBy("ab",function(e){return e}).get("a").length!==1});pH({target:"Map",stat:!0,forced:YE||SH},{groupBy:function(r,t){hH(r),dH(t);var n=new QE,i=0;return mH(r,function(a){var o=t(a,i++);yH(n,o)?xH(bH(n,o),a):qH(n,o,[a])}),n}})});var z=s((M7,JE)=>{"use strict";var wH=Ge(),EH=TypeError;JE.exports=function(e){if(typeof e=="object"&&"size"in e&&"has"in e&&"get"in e&&"set"in e&&"delete"in e&&"entries"in e)return e;throw new EH(wH(e)+" is not a map")}});var yu=s(()=>{"use strict";var TH=b(),PH=z(),gu=ie(),OH=J(),IH=gu.get,CH=gu.has,kH=gu.set;TH({target:"Map",proto:!0,real:!0,forced:OH},{getOrInsert:function(r,t){return CH(PH(this),r)?IH(this,r):(kH(this,r,t),t)}})});var qu=s(()=>{"use strict";var RH=b(),_H=F(),AH=z(),bu=ie(),NH=J(),MH=bu.get,jH=bu.has,LH=bu.set;RH({target:"Map",proto:!0,real:!0,forced:NH},{getOrInsertComputed:function(r,t){if(AH(this),_H(t),jH(this,r))return MH(this,r);r===0&&1/r===-1/0&&(r=0);var n=t(r);return LH(this,r,n),n}})});var ZE=s((D7,XE)=>{"use strict";vr();WE();mu();yu();qu();yt();lr();var $H=K();XE.exports=$H.Map});var rT=s((B7,eT)=>{"use strict";var FH=ZE();dr();eT.exports=FH});var xu=s(()=>{"use strict";yu()});var Su=s(()=>{"use strict";qu()});var tT=s(()=>{"use strict";mu()});var iT=s((z7,nT)=>{"use strict";var DH=rT();xu();Su();tT();nT.exports=DH});var oT=s((Y7,aT)=>{"use strict";var BH=V(),HH=Q(),GH=Z(),WH=ce();aT.exports=function(e,r,t){return function(i){var a=GH(i),o=arguments.length,l=o>1?arguments[1]:void 0,u=l!==void 0,c=u?BH(l,o>2?arguments[2]:void 0):void 0,f=new e,p=0;return WH(a,function(v){var d=u?c(v,p++):v;t?r(f,HH(d)[0],d[1]):r(f,d)}),f}}});var uT=s(()=>{"use strict";var UH=b(),sT=ie(),KH=oT();UH({target:"Map",stat:!0,forced:!0},{from:KH(sT.Map,sT.set,!0)})});var cT=s((X7,lT)=>{"use strict";var VH=Q();lT.exports=function(e,r,t){return function(){for(var i=new e,a=arguments.length,o=0;o<a;o++){var l=arguments[o];t?r(i,VH(l)[0],l[1]):r(i,l)}return i}}});var pT=s(()=>{"use strict";var zH=b(),fT=ie(),YH=cT();zH({target:"Map",stat:!0,forced:!0},{of:YH(fT.Map,fT.set,!0)})});var dT=s(()=>{"use strict";var QH=b(),JH=D(),XH=ce(),ZH=N(),vT=F(),e3=ie().Map;QH({target:"Map",stat:!0,forced:!0},{keyBy:function(r,t){var n=ZH(this)?this:e3,i=new n;vT(t);var a=vT(i.set);return XH(r,function(o){JH(a,i,t(o),o)}),i}})});var hT=s(()=>{"use strict";var r3=b(),t3=z(),n3=ie().remove;r3({target:"Map",proto:!0,real:!0,forced:!0},{deleteAll:function(){for(var r=t3(this),t=!0,n,i=0,a=arguments.length;i<a;i++)n=n3(r,arguments[i]),t=t&&n;return!!t}})});var gT=s(()=>{"use strict";var i3=b(),a3=z(),wu=ie(),o3=wu.get,s3=wu.has,mT=wu.set;i3({target:"Map",proto:!0,real:!0,forced:!0},{emplace:function(r,t){var n=a3(this),i,a;return s3(n,r)?(i=o3(n,r),"update"in t&&(i=t.update(i,r,n),mT(n,r,i)),i):(a=t.insert(r,n),mT(n,r,a),a)}})});var bT=s((sQ,yT)=>{"use strict";var u3=D();yT.exports=function(e,r,t){for(var n=t?e:e.iterator,i=e.next,a,o;!(a=u3(i,n)).done;)if(o=r(a.value),o!==void 0)return o}});var ge=s((uQ,qT)=>{"use strict";var l3=bT();qT.exports=function(e,r,t){return t?l3(e.entries(),function(n){return r(n[1],n[0])},!0):e.forEach(r)}});var xT=s(()=>{"use strict";var c3=b(),f3=V(),p3=z(),v3=ge();c3({target:"Map",proto:!0,real:!0,forced:!0},{every:function(r){var t=p3(this),n=f3(r,arguments.length>1?arguments[1]:void 0);return v3(t,function(i,a){if(!n(i,a,t))return!1},!0)!==!1}})});var wT=s(()=>{"use strict";var d3=b(),h3=V(),m3=z(),ST=ie(),g3=ge(),y3=ST.Map,b3=ST.set;d3({target:"Map",proto:!0,real:!0,forced:!0},{filter:function(r){var t=m3(this),n=h3(r,arguments.length>1?arguments[1]:void 0),i=new y3;return g3(t,function(a,o){n(a,o,t)&&b3(i,o,a)}),i}})});var ET=s(()=>{"use strict";var q3=b(),x3=V(),S3=z(),w3=ge();q3({target:"Map",proto:!0,real:!0,forced:!0},{find:function(r){var t=S3(this),n=x3(r,arguments.length>1?arguments[1]:void 0),i=w3(t,function(a,o){if(n(a,o,t))return{value:a}},!0);return i&&i.value}})});var TT=s(()=>{"use strict";var E3=b(),T3=V(),P3=z(),O3=ge();E3({target:"Map",proto:!0,real:!0,forced:!0},{findKey:function(r){var t=P3(this),n=T3(r,arguments.length>1?arguments[1]:void 0),i=O3(t,function(a,o){if(n(a,o,t))return{key:o}},!0);return i&&i.key}})});var OT=s((gQ,PT)=>{"use strict";PT.exports=function(e,r){return e===r||e!==e&&r!==r}});var IT=s(()=>{"use strict";var I3=b(),C3=OT(),k3=z(),R3=ge();I3({target:"Map",proto:!0,real:!0,forced:!0},{includes:function(r){return R3(k3(this),function(t){if(C3(t,r))return!0},!0)===!0}})});var CT=s(()=>{"use strict";var _3=b(),A3=z(),N3=ge();_3({target:"Map",proto:!0,real:!0,forced:!0},{keyOf:function(r){var t=N3(A3(this),function(n,i){if(n===r)return{key:i}},!0);return t&&t.key}})});var RT=s(()=>{"use strict";var M3=b(),j3=V(),L3=z(),kT=ie(),$3=ge(),F3=kT.Map,D3=kT.set;M3({target:"Map",proto:!0,real:!0,forced:!0},{mapKeys:function(r){var t=L3(this),n=j3(r,arguments.length>1?arguments[1]:void 0),i=new F3;return $3(t,function(a,o){D3(i,n(a,o,t),a)}),i}})});var AT=s(()=>{"use strict";var B3=b(),H3=V(),G3=z(),_T=ie(),W3=ge(),U3=_T.Map,K3=_T.set;B3({target:"Map",proto:!0,real:!0,forced:!0},{mapValues:function(r){var t=G3(this),n=H3(r,arguments.length>1?arguments[1]:void 0),i=new U3;return W3(t,function(a,o){K3(i,o,n(a,o,t))}),i}})});var NT=s(()=>{"use strict";var V3=b(),z3=z(),Y3=ce(),Q3=ie().set;V3({target:"Map",proto:!0,real:!0,arity:1,forced:!0},{merge:function(r){for(var t=z3(this),n=arguments.length,i=0;i<n;)Y3(arguments[i++],function(a,o){Q3(t,a,o)},{AS_ENTRIES:!0});return t}})});var MT=s(()=>{"use strict";var J3=b(),X3=F(),Z3=z(),e4=ge(),r4=TypeError;J3({target:"Map",proto:!0,real:!0,forced:!0},{reduce:function(r){var t=Z3(this),n=arguments.length<2,i=n?void 0:arguments[1];if(X3(r),e4(t,function(a,o){n?(n=!1,i=a):i=r(i,a,o,t)}),n)throw new r4("Reduce of empty map with no initial value");return i}})});var jT=s(()=>{"use strict";var t4=b(),n4=V(),i4=z(),a4=ge();t4({target:"Map",proto:!0,real:!0,forced:!0},{some:function(r){var t=i4(this),n=n4(r,arguments.length>1?arguments[1]:void 0);return a4(t,function(i,a){if(n(i,a,t))return!0},!0)===!0}})});var $T=s(()=>{"use strict";var o4=b(),LT=F(),s4=z(),Eu=ie(),u4=TypeError,l4=Eu.get,c4=Eu.has,f4=Eu.set;o4({target:"Map",proto:!0,real:!0,forced:!0},{update:function(r,t){var n=s4(this),i=arguments.length;LT(t);var a=c4(n,r);if(!a&&i<3)throw new u4("Updating absent value");var o=a?l4(n,r):LT(i>2?arguments[2]:void 0)(r,n);return f4(n,r,t(o,r,n)),n}})});var Pu=s((NQ,FT)=>{"use strict";var Ai=D(),Tu=F(),Ni=N(),p4=Q(),v4=TypeError;FT.exports=function(r,t){var n=p4(this),i=Tu(n.get),a=Tu(n.has),o=Tu(n.set),l=arguments.length>2?arguments[2]:void 0,u;if(!Ni(t)&&!Ni(l))throw new v4("At least one callback required");return Ai(a,n,r)?(u=Ai(i,n,r),Ni(t)&&(u=t(u),Ai(o,n,r,u))):Ni(l)&&(u=l(),Ai(o,n,r,u)),u}});var DT=s(()=>{"use strict";var d4=b(),h4=Pu();d4({target:"Map",proto:!0,real:!0,forced:!0},{upsert:h4})});var BT=s(()=>{"use strict";var m4=b(),g4=Pu();m4({target:"Map",proto:!0,real:!0,name:"upsert",forced:!0},{updateOrInsert:g4})});var GT=s((FQ,HT)=>{"use strict";var y4=iT();uT();pT();dT();hT();gT();xT();wT();ET();TT();IT();xu();Su();CT();RT();AT();NT();MT();jT();$T();DT();BT();HT.exports=y4});var UT=s((DQ,WT)=>{"use strict";WT.exports=GT()});var VT=s(()=>{"use strict";var b4=b(),q4=rt(),x4=Pa().indexOf,S4=Us(),Ou=q4([].indexOf),KT=!!Ou&&1/Ou([1],1,-0)<0,w4=KT||!S4("indexOf");b4({target:"Array",proto:!0,forced:w4},{indexOf:function(r){var t=arguments.length>1?arguments[1]:void 0;return KT?Ou(this,r,t)||0:x4(this,r,t)}})});var YT=s((GQ,zT)=>{"use strict";VT();var E4=ae();zT.exports=E4("Array","indexOf")});var JT=s((WQ,QT)=>{"use strict";var T4=B(),P4=YT(),Iu=Array.prototype;QT.exports=function(e){var r=e.indexOf;return e===Iu||T4(Iu,e)&&r===Iu.indexOf?P4:r}});var ZT=s((UQ,XT)=>{"use strict";var O4=JT();XT.exports=O4});var r0=s((KQ,e0)=>{"use strict";var I4=ZT();e0.exports=I4});var n0=s((VQ,t0)=>{"use strict";var C4=r0();t0.exports=C4});var a0=s((zQ,i0)=>{"use strict";i0.exports=n0()});var w0=s(()=>{"use strict";var A4=b(),N4=Z(),S0=gn(),M4=C(),j4=M4(function(){S0(1)});A4({target:"Object",stat:!0,forced:j4},{keys:function(r){return S0(N4(r))}})});var T0=s((JJ,E0)=>{"use strict";w0();var L4=K();E0.exports=L4.Object.keys});var O0=s((XJ,P0)=>{"use strict";var $4=T0();P0.exports=$4});var C0=s((ZJ,I0)=>{"use strict";var F4=O0();I0.exports=F4});var R0=s((eX,k0)=>{"use strict";var D4=C0();k0.exports=D4});var A0=s((rX,_0)=>{"use strict";_0.exports=R0()});var M0=s((tX,N0)=>{N0.exports=A0()});var Vu=`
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
`;function $i(){return`pin_${Date.now()}_${Math.random().toString(36).substr(2,9)}`}function Zr(e=window.location.href){let r=new URL(e);return r.hash="",r.href}function Jr(e){let t=window.getComputedStyle(e).overflowY;return t!=="auto"&&t!=="scroll"&&t!=="overlay"?!1:e.scrollHeight>e.clientHeight+10}function zu(e){let r=e,t=null,n=0;for(;r&&r!==document.body;){if(Jr(r)){let i=r.scrollHeight-r.clientHeight;i>n&&(n=i,t=r)}r=r.parentElement}if(document.body&&Jr(document.body)){let i=document.body.scrollHeight-document.body.clientHeight;i>n&&(n=i,t=document.body)}return t}function Fi(){if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let e=["[data-scroll-container]",".scroll-container",".main-content","main",'[role="main"]',".content-wrapper"];for(let i of e){let a=document.querySelector(i);if(a&&Jr(a))return a}let r=null,t=0,n=i=>{if(Jr(i)){let a=i.scrollHeight-i.clientHeight;a>50&&a>t&&(t=a,r=i)}};if(document.body){let i=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT),a=i.currentNode;for(;a;)n(a),a=i.nextNode()}return r&&t>100?r:window}function Xr(){if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let e=Math.floor(window.innerWidth/2),r=Math.floor(window.innerHeight/2),t=document.elementFromPoint(e,r),n=t instanceof Element?t:t?.parentElement||null,i=zu(n);return i||Fi()}function Yu(e){let r=zu(e);return r||Fi()}function aP(e){let r=i=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(i):i.replace(/([ !"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g,"\\$1");if(e.id)return`#${r(e.id)}`;let t=[],n=e;for(;n&&n!==document.body&&n!==document.documentElement;){let i=n.tagName.toLowerCase();if(n.id){i=`#${n.id}`,t.unshift(i);break}else{let a=n.parentElement;if(a){let o=Array.from(a.children).filter(l=>l.tagName.toLowerCase()===n.tagName.toLowerCase());if(o.length>1){let l=o.indexOf(n)+1;i+=`:nth-of-type(${l})`}}t.unshift(i),n=n.parentElement}}return t.join(" > ")}function rr(e){if(e===window)return{scrollY:window.scrollY,scrollHeight:document.documentElement.scrollHeight,clientHeight:window.innerHeight};{let r=e;return{scrollY:r.scrollTop,scrollHeight:r.scrollHeight,clientHeight:r.clientHeight}}}function en(e,r){e===window?window.scrollTo({top:r,behavior:"smooth"}):e.scrollTo({top:r,behavior:"smooth"})}function Di(e){if(!e)return Xr();try{let r=document.querySelector(e);if(r&&Jr(r))return r}catch(r){console.warn("[Page Pins] Invalid container selector:",e,r)}return Xr()}function Bi(e){let r=e||Fi(),{scrollY:t,scrollHeight:n,clientHeight:i}=rr(r),a=n-i;return a<=10?0:Math.round(t/a*100)}function Qu(){let e=Xr(),{scrollY:r}=rr(e),t=Bi(e),n=`Page ${t}%`,i=null;return e!==window&&e instanceof Element&&(i=aP(e)),{id:$i(),label:n,defaultLabel:n,type:"page",anchor:null,scrollY:r,percent:t,createdAt:Date.now(),isInvalid:!1,containerSelector:i}}var Gi="page_pins_data";async function rn(){let r=(await chrome.storage.local.get(Gi))[Gi];return r?r.version<1?{...r,version:1}:r:{version:1,pins:{}}}async function Wi(e){await chrome.storage.local.set({[Gi]:e})}async function Ju(){let e=Zr();return(await rn()).pins[e]||[]}async function tn(e){let r=Zr(),t=await rn();t.pins[r]||(t.pins[r]=[]),t.pins[r].push(e),await Wi(t),console.log(`[Page Pins] Pin added: ${e.label} (${e.id})`)}async function Be(e,r){let t=Zr(),n=await rn(),i=n.pins[t];if(!i)return;let a=i.findIndex(o=>o.id===e);a!==-1&&(n.pins[t][a]={...i[a],...r},await Wi(n),console.log(`[Page Pins] Pin updated: ${e}`))}async function Xu(e){let r=Zr(),t=await rn(),n=t.pins[r];n&&(t.pins[r]=n.filter(i=>i.id!==e),t.pins[r].length===0&&delete t.pins[r],await Wi(t),console.log(`[Page Pins] Pin deleted: ${e}`))}var B$=y(Nr(),1),H$=y(Pn(),1),G$=y(Hn(),1),W$=y(Wn(),1),U$=y(Un(),1);var ys=y(zr(),1);function Vg(e,r,t,n,i,a,o){try{var l=e[a](o),u=l.value}catch(c){return void t(c)}l.done?r(u):ys.default.resolve(u).then(n,i)}function ke(e){return function(){var r=this,t=arguments;return new ys.default(function(n,i){var a=e.apply(r,t);function o(u){Vg(a,n,i,o,l,"next",u)}function l(u){Vg(a,n,i,o,l,"throw",u)}o(void 0)})}}function At(e,r){this.v=e,this.k=r}function me(e){return new At(e,0)}var bs=y(zr(),1),ny=y(he(),1),iy=y(oi(),1);function fe(e){return function(){return new Nt(e.apply(this,arguments))}}function Nt(e){var r,t;function n(a,o){try{var l=e[a](o),u=l.value,c=u instanceof At;bs.default.resolve(c?u.v:u).then(function(f){if(c){var p=a==="return"?"return":"next";if(!u.k||f.done)return n(p,f);f=e[p](f).value}i(l.done?"return":"normal",f)},function(f){n("throw",f)})}catch(f){i("throw",f)}}function i(a,o){switch(a){case"return":r.resolve({value:o,done:!0});break;case"throw":r.reject(o);break;default:r.resolve({value:o,done:!1})}(r=r.next)?n(r.key,r.arg):t=null}this._invoke=function(a,o){return new bs.default(function(l,u){var c={key:a,arg:o,resolve:l,reject:u,next:null};t?t=t.next=c:(r=t=c,n(a,o))})},typeof e.return!="function"&&(this.return=void 0)}Nt.prototype[typeof ny.default=="function"&&iy.default||"@@asyncIterator"]=function(){return this},Nt.prototype.next=function(e){return this._invoke("next",e)},Nt.prototype.throw=function(e){return this._invoke("throw",e)},Nt.prototype.return=function(e){return this._invoke("return",e)};var K$=y(se(),1),V$=y(Iq(),1);function ne(e){var r,t=F$(e)?e.startContainer:e;return(r=t.ownerDocument)!==null&&r!==void 0?r:t}function F$(e){return"startContainer"in e}function Me(e){if(D$(e))return e;var r=e,t=ne(r).createRange();return t.selectNodeContents(r),t}function D$(e){return"startContainer"in e}var Fq=y(Bs(),1);function Dq(e){if((0,Fq.default)(e))return e}var Zq=y(he(),1),ex=y(Gn(),1),rx=y(Gs(),1);function tx(e,r){var t=e==null?null:typeof Zq.default<"u"&&(0,ex.default)(e)||e["@@iterator"];if(t!=null){var n,i,a,o,l=[],u=!0,c=!1;try{if(a=(t=t.call(e)).next,r===0){if(Object(t)!==t)return;u=!1}else for(;!(u=(n=a.call(t)).done)&&((0,rx.default)(l).call(l,n.value),l.length!==r);u=!0);}catch(f){c=!0,i=f}finally{try{if(!u&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(c)throw i}}return l}}var nx=y(ba(),1),ix=y(Tn(),1);function Kt(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=Array(r);t<r;t++)n[t]=e[t];return n}function xi(e,r){if(e){var t;if(typeof e=="string")return Kt(e,r);var n=(0,nx.default)(t={}.toString.call(e)).call(t,8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?(0,ix.default)(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Kt(e,r):void 0}}function ax(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function je(e,r){return Dq(e)||tx(e,r)||xi(e,r)||ax()}var ox=y(he(),1),sx=y(oi(),1),ux=y(Ht(),1),Vt=y(zr(),1);function br(e){var r,t,n,i=2;for(typeof ox.default<"u"&&(t=sx.default,n=ux.default);i--;){if(t&&(r=e[t])!=null)return r.call(e);if(n&&(r=e[n])!=null)return new Si(r.call(e));t="@@asyncIterator",n="@@iterator"}throw new TypeError("Object is not async iterable")}function Si(e){function r(t){if(Object(t)!==t)return Vt.default.reject(new TypeError(t+" is not an object."));var n=t.done;return Vt.default.resolve(t.value).then(function(i){return{value:i,done:n}})}return Si=function(n){this.s=n,this.n=n.next},Si.prototype={s:null,n:null,next:function(){return r(this.n.apply(this.s,arguments))},return:function(n){var i=this.s.return;return i===void 0?Vt.default.resolve({value:n,done:!0}):r(i.apply(this.s,arguments))},throw:function(n){var i=this.s.return;return i===void 0?Vt.default.reject(n):r(i.apply(this.s,arguments))}},new Si(e)}var bD=y(se(),1);var lx=y(Bs(),1);function cx(e){if((0,lx.default)(e))return Kt(e)}var fx=y(he(),1),px=y(Gn(),1),vx=y(Tn(),1);function dx(e){if(typeof fx.default<"u"&&(0,px.default)(e)!=null||e["@@iterator"]!=null)return(0,vx.default)(e)}function hx(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function zt(e){return cx(e)||dx(e)||xi(e)||hx()}var vD=y(se(),1),dD=y(kx(),1),hD=y(_x(),1),mD=y(eS(),1),gD=y(bS(),1),yD=y(Ys(),1);var Ru=y(se(),1);var sB=y(se(),1);var Js=y(se(),1);function Yt(e,r){return e.equals?e.equals(r):r.equals?r.equals(e):e===r}function AS(e,r){return Yt(e.startChunk,r.startChunk)&&Yt(e.endChunk,r.endChunk)&&e.startIndex===r.startIndex&&e.endIndex===r.endIndex}function Je(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}var Qs=y(Lt(),1);var Qt=y(he(),1),NS=y(Ht(),1);function Le(e){"@babel/helpers - typeof";return Le=typeof Qt.default=="function"&&typeof NS.default=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Qt.default=="function"&&r.constructor===Qt.default&&r!==Qt.default.prototype?"symbol":typeof r},Le(e)}var KS=y(US(),1);function VS(e,r){if(Le(e)!="object"||!e)return e;var t=e[KS.default];if(t!==void 0){var n=t.call(e,r||"default");if(Le(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(r==="string"?String:Number)(e)}function wi(e){var r=VS(e,"string");return Le(r)=="symbol"?r:r+""}function zS(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),(0,Qs.default)(e,wi(n.key),n)}}function Qr(e,r,t){return r&&zS(e.prototype,r),t&&zS(e,t),(0,Qs.default)(e,"prototype",{writable:!1}),e}var YS=y(Lt(),1);function Xe(e,r,t){return(r=wi(r))in e?(0,YS.default)(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var QS=y(Nr(),1);var Ei="Iterator exhausted before seek ended.",qr=function(){function e(r){Je(this,e),this.chunker=r,Xe(this,"currentChunkPosition",0),Xe(this,"offsetInChunk",0),this.seekTo(0)}return Qr(e,[{key:"currentChunk",get:function(){return this.chunker.currentChunk}},{key:"position",get:function(){return this.currentChunkPosition+this.offsetInChunk}},{key:"read",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;return this._readOrSeekTo(!0,this.position+t,n,i)}},{key:"readTo",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;return this._readOrSeekTo(!0,t,n)}},{key:"seekBy",value:function(t){this.seekTo(this.position+t)}},{key:"seekTo",value:function(t){this._readOrSeekTo(!1,t)}},{key:"seekToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._readOrSeekToChunk(!1,t,n)}},{key:"readToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._readOrSeekToChunk(!0,t,n)}},{key:"_readOrSeekToChunk",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,a=this.position,o="";if(this.chunker.precedesCurrentChunk(n))for(;!Yt(this.currentChunk,n);){var p=this._readToPreviousChunk(),v=je(p,2),d=v[0],h=v[1];if(t&&(o=d+o),h===null)throw new RangeError(Ei)}else for(;!Yt(this.currentChunk,n);){var l=this._readToNextChunk(),u=je(l,2),c=u[0],f=u[1];if(t&&(o+=c),f===null)throw new RangeError(Ei)}var m=this.currentChunkPosition+i;if(!t)this.seekTo(m);else return m>=this.position?o+=this.readTo(m):m>=a?(this.seekTo(m),o=(0,QS.default)(o).call(o,0,m-a)):(this.seekTo(a),o=this.readTo(m)),o}},{key:"_readOrSeekTo",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1,o="";if(this.position<=n)for(;;){var l=this.currentChunkPosition+this.currentChunk.data.length;if(l<=n){var u=this._readToNextChunk(),c=je(u,2),f=c[0],p=c[1];if(t&&(o+=f),p===null){if(this.position===n||a)break;throw new RangeError(Ei)}}else{var v=i?this.currentChunk.data.length:n-this.currentChunkPosition;t&&(o+=this.currentChunk.data.substring(this.offsetInChunk,v)),this.offsetInChunk=v,i&&this.seekBy(0);break}}else for(;this.position>n;)if(this.currentChunkPosition<=n){var d=i?0:n-this.currentChunkPosition;t&&(o=this.currentChunk.data.substring(d,this.offsetInChunk)+o),this.offsetInChunk=d;break}else{var h=this._readToPreviousChunk(),m=je(h,2),g=m[0],q=m[1];if(t&&(o=g+o),q===null){if(a)break;throw new RangeError(Ei)}}if(t)return o}},{key:"_readToNextChunk",value:function(){var t=this.currentChunk.data.substring(this.offsetInChunk),n=this.currentChunk.data.length,i=this.chunker.nextChunk();return i!==null?(this.currentChunkPosition+=n,this.offsetInChunk=0):this.offsetInChunk=n,[t,i]}},{key:"_readToPreviousChunk",value:function(){var t=this.currentChunk.data.substring(0,this.offsetInChunk),n=this.chunker.previousChunk();return n!==null?(this.currentChunkPosition-=this.currentChunk.data.length,this.offsetInChunk=this.currentChunk.data.length):this.offsetInChunk=0,[t,n]}}]),e}();function XS(e,r){return Xs.apply(this,arguments)}function Xs(){return Xs=ke(Js.default.mark(function e(r,t){var n,i,a,o,l,u,c,f,p,v,d,h,m,g,q,x,k,O,S,E,w,P,j=arguments;return Js.default.wrap(function(I){for(;;)switch(I.prev=I.next){case 0:n=j.length>2&&j[2]!==void 0?j[2]:{},i=n.minimalContext,a=i===void 0?!1:i,o=n.minimumQuoteLength,l=o===void 0?0:o,u=n.maxWordLength,c=u===void 0?50:u,f=new qr(t()),p=new qr(t()),f.seekToChunk(r.startChunk,r.startIndex),v=f.readToChunk(r.endChunk,r.endIndex),d="",h="",m=function(){return d.length+v.length+h.length},m()<l&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),g=Math.floor((l-m())/2),d=f.read(-g,!1,!0)+d,m()<l&&(f.seekToChunk(r.endChunk,r.endIndex+h.length),q=l-m(),h=h+f.read(q,!1,!0),m()<l&&(f.seekToChunk(r.startChunk,r.startIndex-d.length),x=l-m(),d=f.read(-x,!1,!0)+d))),a||(f.seekToChunk(r.startChunk,r.startIndex-d.length),d=Ti(f,c,!0)+d,f.seekToChunk(r.endChunk,r.endIndex+h.length),h=h+Ti(f,c,!1));case 11:return k={type:"TextQuoteSelector",exact:v,prefix:d,suffix:h},O=Pi(k)(t()),I.next=16,O.next();case 16:if(S=I.sent,!(!S.done&&AS(S.value,r))){I.next=21;break}return I.next=20,O.next();case 20:S=I.sent;case 21:if(!S.done){I.next=23;break}return I.abrupt("return",k);case 23:if(E=S.value,f.seekToChunk(r.startChunk,r.startIndex-d.length),p.seekToChunk(E.startChunk,E.startIndex-d.length),w=JS(f,p,!0),w!==void 0&&!a&&(w=Ti(f,c,!0)+w),f.seekToChunk(r.endChunk,r.endIndex+h.length),p.seekToChunk(E.endChunk,E.endIndex+h.length),P=JS(f,p,!1),P!==void 0&&!a&&(P=P+Ti(f,c,!1)),!a){I.next=44;break}if(!(w!==void 0&&(P===void 0||w.length<=P.length))){I.next=37;break}d=w+d,I.next=42;break;case 37:if(P===void 0){I.next=41;break}h=h+P,I.next=42;break;case 41:throw new Error("Target cannot be disambiguated; how could that have happened\u203D");case 42:I.next=46;break;case 44:w!==void 0&&(d=w+d),P!==void 0&&(h=h+P);case 46:I.next=11;break;case 48:case"end":return I.stop()}},e)})),Xs.apply(this,arguments)}function JS(e,r,t){for(var n="";;){var i=void 0;try{i=e.read(t?-1:1)}catch{return}n=t?i+n:n+i;var a=void 0;try{a=r.read(t?-1:1)}catch(o){if(!(o instanceof RangeError))throw o}if(i!==a)return n}}function Ti(e){for(var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1/0,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,n="";n.length<r;){var i=void 0;try{i=e.read(t?-1:1)}catch(a){if(!(a instanceof RangeError))throw a;break}if(ED(i)){e.seekBy(t?1:-1);break}n=t?i+n:n+i}return n}function ED(e){return/^\s+$/.test(e)}var Fw=y(Nr(),1),Dw=y(Pn(),1),Bw=y(Hn(),1),Hw=y(Wn(),1),Gw=y(Un(),1);var ru=y(se(),1),Ww=y(xw(),1),Uw=y(jw(),1);function Lw(e,r){var t;if(typeof Bw.default>"u"||(0,Hw.default)(e)==null){if(Array.isArray(e)||(t=oB(e))||r&&e&&typeof e.length=="number"){t&&(e=t);var n=0,i=function(){};return{s:i,n:function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}},e:function(c){throw c},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var a=!0,o=!1,l;return{s:function(){t=(0,Gw.default)(e)},n:function(){var c=t.next();return a=c.done,c},e:function(c){o=!0,l=c},f:function(){try{!a&&t.return!=null&&t.return()}finally{if(o)throw l}}}}function oB(e,r){var t;if(e){if(typeof e=="string")return $w(e,r);var n=(0,Fw.default)(t=Object.prototype.toString.call(e)).call(t,8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return(0,Dw.default)(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return $w(e,r)}}function $w(e,r){(r==null||r>e.length)&&(r=e.length);for(var t=0,n=new Array(r);t<r;t++)n[t]=e[t];return n}function Pi(e){return function(){var r=fe(ru.default.mark(function n(i){var a,o,l,u,c,f,p,v,d,h,m,g,q,x,k,O,S,E,w,P,j,ye,I,X,be,Y,$;return ru.default.wrap(function(T){for(;;)switch(T.prev=T.next){case 0:a=e.exact,o=e.prefix||"",l=e.suffix||"",u=o+a+l,c=[],f=!0;case 6:p=i.currentChunk,v=p.data,d=[],h=Lw(c),T.prev=10,h.s();case 12:if((m=h.n()).done){T.next=27;break}if(g=m.value,q=g.charactersMatched,g.endChunk===void 0&&(x=o.length+a.length-q,x<=v.length&&(g.endChunk=p,g.endIndex=x)),g.startChunk===void 0&&(k=o.length-q,(k<v.length||g.endChunk!==void 0)&&(g.startChunk=p,g.startIndex=k)),O=u.length-q,!(O<=v.length)){T.next=24;break}if(!(0,Ww.default)(v).call(v,u.substring(q))){T.next=22;break}return T.next=22,g;case 22:T.next=25;break;case 24:v===u.substring(q,q+v.length)&&(g.charactersMatched+=v.length,d.push(g));case 25:T.next=12;break;case 27:T.next=32;break;case 29:T.prev=29,T.t0=T.catch(10),h.e(T.t0);case 32:return T.prev=32,h.f(),T.finish(32);case 35:if(c=d,!(u.length<=v.length)){T.next=49;break}S=0;case 38:if(!(S<=v.length)){T.next=49;break}if(E=v.indexOf(u,S),E!==-1){T.next=42;break}return T.abrupt("break",49);case 42:if(S=E+1,!(E===0&&u.length===0&&!f)){T.next=45;break}return T.abrupt("continue",38);case 45:return T.next=47,{startChunk:p,startIndex:E+o.length,endChunk:p,endIndex:E+o.length+a.length};case 47:T.next=38;break;case 49:for(w=[],P=Math.max(v.length-u.length+1,0),j=function(De){var Uu=v[De];w=(0,Uw.default)(w).call(w,function(X0){return Uu===u[De-X0]}),Uu===u[0]&&w.push(De)},ye=P;ye<v.length;ye++)j(ye);I=Lw(w);try{for(I.s();!(X=I.n()).done;)be=X.value,Y=v.length-be,$={charactersMatched:Y},Y>=o.length+a.length&&($.endChunk=p,$.endIndex=be+o.length+a.length),(Y>o.length||$.endChunk!==void 0)&&($.startChunk=p,$.startIndex=be+o.length),c.push($)}catch(Sr){I.e(Sr)}finally{I.f()}f=!1;case 56:if(i.nextChunk()!==null){T.next=6;break}case 57:case"end":return T.stop()}},n,null,[[10,29,32,35]])}));function t(n){return r.apply(this,arguments)}return t}()}var nu=y(se(),1);var Ze=y(Nr(),1),tu=y(Ys(),1);var Oi=function(){function e(r){Je(this,e),this.raw=r,Xe(this,"position",0)}return Qr(e,[{key:"seekBy",value:function(t){this.seekTo(this.position+t)}},{key:"seekTo",value:function(t){this._readOrSeekTo(!1,t)}},{key:"read",value:function(t,n){return this.readTo(this.position+t,n)}},{key:"readTo",value:function(t,n){return this._readOrSeekTo(!0,t,n)}},{key:"currentChunk",get:function(){return this.raw.currentChunk}},{key:"offsetInChunk",get:function(){return this.raw.offsetInChunk}},{key:"seekToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._readOrSeekToChunk(!1,t,n)}},{key:"readToChunk",value:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._readOrSeekToChunk(!0,t,n)}},{key:"_readOrSeekToChunk",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,a=this.raw.position,o=this.raw.readToChunk(n,i),l=this.raw.position>=a;l&&Kw(o)?(this.raw.seekBy(-1),o=(0,Ze.default)(o).call(o,0,-1)):!l&&Vw(o)&&(this.raw.seekBy(1),o=(0,Ze.default)(o).call(o,1));var u=zt(o);if(this.position=l?this.position+u.length:this.position-u.length,t)return u}},{key:"_readOrSeekTo",value:function(t,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,a=[];if(this.position<n){for(var o="",l=[];this.position<n;){var u=o+this.raw.read(1,!0);Kw(u)?(o=(0,Ze.default)(u).call(u,-1),u=(0,Ze.default)(u).call(u,0,-1)):o="",l=zt(u),this.position+=l.length,t&&(a=(0,tu.default)(a).call(a,l))}if(o&&this.raw.seekBy(-1),!i&&this.position>n){var c=this.position-n,f=(0,Ze.default)(l).call(l,-c).join("").length;this.position-=c,this.raw.seekBy(-f)}}else{for(var p="",v=[];this.position>n;){var d=this.raw.read(-1,!0)+p;Vw(d)?(p=d[0],d=(0,Ze.default)(d).call(d,1)):p="",v=zt(d),this.position-=v.length,t&&(a=(0,tu.default)(v).call(v,a))}if(p&&this.raw.seekBy(1),!i&&this.position<n){var h=n-this.position,m=(0,Ze.default)(v).call(v,0,h).join("").length;this.position+=h,this.raw.seekBy(m)}}if(t)return a}}]),e}();function Kw(e){var r=e.charCodeAt(e.length-1);return 55296<=r&&r<=56319}function Vw(e){var r=e.charCodeAt(0);return 56320<=r&&r<=57343}function zw(e,r){return iu.apply(this,arguments)}function iu(){return iu=ke(nu.default.mark(function e(r,t){var n,i,a,o;return nu.default.wrap(function(u){for(;;)switch(u.prev=u.next){case 0:return n=new qr(t),i=new Oi(n),i.seekToChunk(r.startChunk,r.startIndex),a=i.position,i.seekToChunk(r.endChunk,r.endIndex),o=i.position,u.abrupt("return",{type:"TextPositionSelector",start:a,end:o});case 7:case"end":return u.stop()}},e)})),iu.apply(this,arguments)}var au=y(se(),1);function Yw(e){var r=e.start,t=e.end;return function(){var n=fe(au.default.mark(function a(o){var l,u,c,f,p,v;return au.default.wrap(function(h){for(;;)switch(h.prev=h.next){case 0:return l=new qr(o),u=new Oi(l),u.seekTo(r),c=l.currentChunk,f=l.offsetInChunk,u.seekTo(t),p=l.currentChunk,v=l.offsetInChunk,h.next=10,{startChunk:c,startIndex:f,endChunk:p,endIndex:v};case 10:case"end":return h.stop()}},a)}));function i(a){return n.apply(this,arguments)}return i}()}var Zt=y(vE(),1);var hE=y(ui(),1),mE=y(Lt(),1);var uu=y(li(),1),dE=y(jt(),1);function er(e,r){var t;return er=uu.default?(0,dE.default)(t=uu.default).call(t):function(n,i){return n.__proto__=i,n},er(e,r)}function lu(e,r){if(typeof r!="function"&&r!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=(0,hE.default)(r&&r.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),(0,mE.default)(e,"prototype",{writable:!1}),r&&er(e,r)}function gE(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function yE(e,r){if(r&&(Le(r)=="object"||typeof r=="function"))return r;if(r!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return gE(e)}var bE=y(li(),1),qE=y(jt(),1),cu=y(si(),1);function xr(e){var r;return xr=bE.default?(0,qE.default)(r=cu.default).call(r):function(t){return t.__proto__||(0,cu.default)(t)},xr(e)}var ku=y(UT(),1),v0=y(ui(),1);var o0=y(a0(),1);function s0(e){try{var r;return(0,o0.default)(r=Function.toString.call(e)).call(r,"[native code]")!==-1}catch{return typeof e=="function"}}var l0=y(Ii(),1),c0=y(Gs(),1),f0=y(jt(),1);var u0=y(Ii(),1);function Cu(){try{var e=!Boolean.prototype.valueOf.call((0,u0.default)(Boolean,[],function(){}))}catch{}return(Cu=function(){return!!e})()}function p0(e,r,t){if(Cu())return l0.default.apply(null,arguments);var n=[null];(0,c0.default)(n).apply(n,r);var i=new((0,f0.default)(e).apply(e,n));return t&&er(i,t.prototype),i}function Xt(e){var r=typeof ku.default=="function"?new ku.default:void 0;return Xt=function(n){if(n===null||!s0(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(r!==void 0){if(r.has(n))return r.get(n);r.set(n,i)}function i(){return p0(n,arguments,xr(this).constructor)}return i.prototype=(0,v0.default)(n.prototype,{constructor:{value:i,enumerable:!1,writable:!0,configurable:!0}}),er(i,n)},Xt(e)}function m0(e,r){var t=ne(e),n=t.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode:function(d){return!r||r.intersectsNode(d)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),i=d0(e.startContainer,e.startOffset),a=je(i,2),o=a[0],l=a[1];for(n.currentNode=o;l===o.length&&n.nextNode();)o=n.currentNode,l=0;e.setStart(o,l);var u=d0(e.endContainer,e.endOffset),c=je(u,2),f=c[0],p=c[1];for(n.currentNode=f;p===0&&n.previousNode();)f=n.currentNode,p=f.length;return e.setEnd(f,p),e}function d0(e,r){var t;if(h0(e))return[e,r];var n;if(k4(e))n=e;else if(r<e.childNodes.length)n=e.childNodes[r];else{for(n=e;n.nextSibling===null;){if(n.parentNode===null)throw new Error("not implemented");n=n.parentNode}n=n.nextSibling}if(h0(n))return[n,0];var i=(t=e.ownerDocument)!==null&&t!==void 0?t:e,a=i.createTreeWalker(i,NodeFilter.SHOW_TEXT);if(a.currentNode=n,a.nextNode()!==null)return[a.currentNode,0];if(a.previousNode()!==null)return[a.currentNode,a.currentNode.length];throw new Error("Document contains no text nodes.")}function h0(e){return e.nodeType===Node.TEXT_NODE}function k4(e){return e.nodeType===Node.PROCESSING_INSTRUCTION_NODE||e.nodeType===Node.COMMENT_NODE||e.nodeType===Node.TEXT_NODE}function y0(e){var r=R4();return function(){var n=xr(e),i;if(r){var a=xr(this).constructor;i=(0,Zt.default)(n,arguments,a)}else i=n.apply(this,arguments);return yE(this,i)}}function R4(){if(typeof Reflect>"u"||!Zt.default||Zt.default.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call((0,Zt.default)(Boolean,[],function(){})),!0}catch{return!1}}var Mi=function(e){lu(t,e);var r=y0(t);function t(n){return Je(this,t),r.call(this,n||"Scope contains no text nodes.")}return t}(Xt(TypeError)),_4=function(e){lu(t,e);var r=y0(t);function t(n){return Je(this,t),r.call(this,n||"Cannot convert node to chunk, as it falls outside of chunker\u2019s scope.")}return t}(Xt(TypeError)),Fe=function(){function e(r){var t=this;if(Je(this,e),Xe(this,"scope",void 0),Xe(this,"iter",void 0),this.scope=Me(r),this.iter=ne(r).createNodeIterator(this.scope.commonAncestorContainer,NodeFilter.SHOW_TEXT,{acceptNode:function(a){return t.scope.intersectsNode(a)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),this.iter.nextNode(),!g0(this.iter.referenceNode)){var n=this.iter.nextNode();if(n===null)throw new Mi}}return Qr(e,[{key:"currentChunk",get:function(){var t=this.iter.referenceNode;if(!g0(t))throw new Mi;return this.nodeToChunk(t)}},{key:"nodeToChunk",value:function(t){if(!this.scope.intersectsNode(t))throw new _4;var n=t===this.scope.startContainer?this.scope.startOffset:0,i=t===this.scope.endContainer?this.scope.endOffset:t.length;return{node:t,startOffset:n,endOffset:i,data:t.data.substring(n,i),equals:function(o){return o.node===this.node&&o.startOffset===this.startOffset&&o.endOffset===this.endOffset}}}},{key:"rangeToChunkRange",value:function(t){t=t.cloneRange(),t.compareBoundaryPoints(Range.START_TO_START,this.scope)===-1&&t.setStart(this.scope.startContainer,this.scope.startOffset),t.compareBoundaryPoints(Range.END_TO_END,this.scope)===1&&t.setEnd(this.scope.endContainer,this.scope.endOffset);var n=m0(t,this.scope),i=this.nodeToChunk(n.startContainer),a=n.startOffset-i.startOffset,o=this.nodeToChunk(n.endContainer),l=n.endOffset-o.startOffset;return{startChunk:i,startIndex:a,endChunk:o,endIndex:l}}},{key:"chunkRangeToRange",value:function(t){var n=ne(this.scope).createRange();return n.setStart(t.startChunk.node,t.startIndex+t.startChunk.startOffset),n.setEnd(t.endChunk.node,t.endIndex+t.endChunk.startOffset),n}},{key:"nextChunk",value:function(){return this.iter.pointerBeforeReferenceNode&&this.iter.nextNode(),this.iter.nextNode()?this.currentChunk:null}},{key:"previousChunk",value:function(){return this.iter.pointerBeforeReferenceNode||this.iter.previousNode(),this.iter.previousNode()?this.currentChunk:null}},{key:"precedesCurrentChunk",value:function(t){return this.currentChunk===null?!1:!!(this.currentChunk.node.compareDocumentPosition(t.node)&Node.DOCUMENT_POSITION_PRECEDING)}}]),e}();function g0(e){return e.nodeType===Node.TEXT_NODE}function b0(e,r){return _u.apply(this,arguments)}function _u(){return _u=ke(Ru.default.mark(function e(r,t){var n,i,a,o=arguments;return Ru.default.wrap(function(u){for(;;)switch(u.prev=u.next){case 0:return n=o.length>2&&o[2]!==void 0?o[2]:{},i=Me(t??ne(r)),a=new Fe(i),u.next=5,XS(a.rangeToChunkRange(r),function(){return new Fe(i)},n);case 5:return u.abrupt("return",u.sent);case 6:case"end":return u.stop()}},e)})),_u.apply(this,arguments)}var Au=y(se(),1);function Nu(e){var r=Pi(e);return function(){var t=fe(Au.default.mark(function i(a){var o,l,u,c,f,p,v,d;return Au.default.wrap(function(m){for(;;)switch(m.prev=m.next){case 0:m.prev=0,o=new Fe(a),m.next=11;break;case 4:if(m.prev=4,m.t0=m.catch(0),!(m.t0 instanceof Mi)){m.next=10;break}return m.abrupt("return");case 10:throw m.t0;case 11:l=!0,u=!1,m.prev=13,f=br(r(o));case 15:return m.next=17,me(f.next());case 17:return p=m.sent,l=p.done,m.next=21,me(p.value);case 21:if(v=m.sent,l){m.next=29;break}return d=v,m.next=26,o.chunkRangeToRange(d);case 26:l=!0,m.next=15;break;case 29:m.next=35;break;case 31:m.prev=31,m.t1=m.catch(13),u=!0,c=m.t1;case 35:if(m.prev=35,m.prev=36,!(!l&&f.return!=null)){m.next=40;break}return m.next=40,me(f.return());case 40:if(m.prev=40,!u){m.next=43;break}throw c;case 43:return m.finish(40);case 44:return m.finish(35);case 45:case"end":return m.stop()}},i,null,[[0,4],[13,31,35,45],[36,,40,44]])}));function n(i){return t.apply(this,arguments)}return n}()}var Mu=y(se(),1);function q0(e,r){return ju.apply(this,arguments)}function ju(){return ju=ke(Mu.default.mark(function e(r,t){var n,i;return Mu.default.wrap(function(o){for(;;)switch(o.prev=o.next){case 0:if(t=Me((n=t)!==null&&n!==void 0?n:ne(r)),i=new Fe(t),i.currentChunk!==null){o.next=4;break}throw new RangeError("Scope does not contain any Text nodes.");case 4:return o.next=6,zw(i.rangeToChunkRange(r),i);case 6:return o.abrupt("return",o.sent);case 7:case"end":return o.stop()}},e)})),ju.apply(this,arguments)}var Lu=y(se(),1);function x0(e){var r=Yw(e);return function(){var t=fe(Lu.default.mark(function i(a){var o,l,u,c,f,p,v,d,h;return Lu.default.wrap(function(g){for(;;)switch(g.prev=g.next){case 0:o=new Fe(a),l=r(o),u=!0,c=!1,g.prev=4,p=br(l);case 6:return g.next=8,me(p.next());case 8:return v=g.sent,u=v.done,g.next=12,me(v.value);case 12:if(d=g.sent,u){g.next=20;break}return h=d,g.next=17,o.chunkRangeToRange(h);case 17:u=!0,g.next=6;break;case 20:g.next=26;break;case 22:g.prev=22,g.t0=g.catch(4),c=!0,f=g.t0;case 26:if(g.prev=26,g.prev=27,!(!u&&p.return!=null)){g.next=31;break}return g.next=31,me(p.return());case 31:if(g.prev=31,!c){g.next=34;break}throw f;case 34:return g.finish(31);case 35:return g.finish(26);case 36:case"end":return g.stop()}},i,null,[[4,22,26,36],[27,,31,35]])}));function n(i){return t.apply(this,arguments)}return n}()}var B4=y(M0(),1),H4=y(Nr(),1),G4=y(Pn(),1),W4=y(Hn(),1),U4=y(Wn(),1),K4=y(Un(),1);var $u=15,Du=32,j0=200;function B0(e){return e.tagName==="IMG"}function V4(e){return B0(e)?"":(e.textContent||"").replace(/\s+/g," ").trim()}function L0(e){return e.replace(/\s+/g," ").trim()}function z4(e,r){let t=L0(r.exact||"");if(!t)return!1;let n=e.toString(),i=L0(n);if(!i)return!1;let a=i.length>j0?i.slice(0,j0):i;return!!(a===t||a.includes(t)||t.includes(a))}function Y4(e){let r=e.alt||"",t=e.src||"";return{exact:`[IMG:${r||t.split("/").pop()?.split("?")[0]||"image"}]`,prefix:"",suffix:""}}function H0(e){let r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null),t=r.nextNode();for(;t;){if((t.textContent||"").trim().length>0)return t;t=r.nextNode()}return null}function Q4(e,r=Du){let t=e.textContent||"";if(!t)return null;let n=document.createRange(),i=Math.min(t.length,r);return n.setStart(e,0),n.setEnd(e,i),n}function G0(e,r=Du){if(!e.collapsed)return e;let t=e.startContainer,n=e.startOffset;if(t.nodeType!==Node.TEXT_NODE)if(t instanceof Element){let f=H0(t);if(!f)return null;t=f,n=0}else return null;let i=t,a=i.textContent||"";if(!a)return null;let o=Math.floor(r/2),l=Math.max(0,Math.min(n,a.length)-o),u=Math.min(a.length,l+r),c=document.createRange();return c.setStart(i,l),c.setEnd(i,u),c}async function J4(e){if(!e)return null;let r=G0(e);if(!r||r.toString().trim()==="")return null;try{let t=await b0(r);return{exact:t.exact,prefix:t.prefix,suffix:t.suffix}}catch(t){return console.warn("[Page Pins] Failed to describe text quote:",t),null}}async function X4(e,r){if(!e)return null;try{let t=await q0(e,r);return{type:t.type,start:t.start,end:t.end}}catch(t){return console.warn("[Page Pins] Failed to describe text position:",t),null}}function Z4(e){let r=H0(e);return r?Q4(r,Du):null}async function eG(e,r){if(!e||!e.exact||e.exact.startsWith("[IMG:"))return null;if(e.position){let l=await Fu(e.position,r||document.body,e);if(l)return l}let t={type:"TextQuoteSelector",exact:e.exact,prefix:e.prefix,suffix:e.suffix},n={type:"TextQuoteSelector",exact:e.exact},i=async(l,u)=>{try{let f=await Nu(l)(u).next();return f.done?null:f.value}catch(c){return console.warn("[Page Pins] Failed to match text quote:",c),null}},a=r||document.body,o=await i(t,a);return o||(o=await i(n,a),o)?o:null}function rG(e,r){let t=e.getBoundingClientRect();if(!r||r===window)return window.scrollY+t.top;let n=r,i=n.getBoundingClientRect();return n.scrollTop+t.top-i.top}async function $0(e,r,t=50){try{let n=Nu(e)(r),i=[];for(let a=0;a<t;a+=1){let o=await n.next();if(o.done)break;i.push(o.value)}return i}catch(n){return console.warn("[Page Pins] Failed to match text quote:",n),[]}}async function Fu(e,r,t){try{let i=await x0(e)(r).next();if(i.done)return null;let a=i.value;return z4(a,t)?a:null}catch(n){return console.warn("[Page Pins] Failed to match text position:",n),null}}function F0(e,r,t){if(e.length===0)return null;if(r===null)return e[0];let n=e[0],i=Number.POSITIVE_INFINITY;for(let a of e){let o=rG(a,t);if(o===null)continue;let l=Math.abs(o-r);l<i&&(i=l,n=a)}return n}async function W0(e,r,t,n=null,i,a){if(!e||!e.exact||e.exact.startsWith("[IMG:"))return null;let o={type:"TextQuoteSelector",exact:e.exact,prefix:e.prefix,suffix:e.suffix},l={type:"TextQuoteSelector",exact:e.exact},u=[];if(r&&u.push(r),t&&t!==r&&u.push(t),u.length===0&&u.push(document.body),e.position&&a){let c=await Fu(e.position,a,e);if(c)return c}for(let c of u){if(e.position){let h=await Fu(e.position,c,e);if(h)return h}let f=await $0(o,c),p=F0(f,n,i);if(p)return p;let v=await $0(l,c),d=F0(v,n,i);if(d)return d}return null}async function Bu(e,r){if(!e||!e.exact)return null;if(e.exact.startsWith("[IMG:")){let i=e.exact.slice(5,-1),a=[r||document];for(let o of a){let l=o.querySelectorAll("img");for(let u of l)if(u.alt===i||u.src.includes(i))return u}return null}let t=await eG(e,r);if(!t)return null;let n=t.commonAncestorContainer;return n instanceof Element?n:n.parentElement}function tG(e,r,t){if(t&&t.exact&&!t.exact.startsWith("[IMG:")){let n=t.exact.replace(/\s+/g," ").trim();if(n)return n.length<=$u?n:n.slice(0,$u)+"\u2026"}if(e){let n=V4(e);if(n){let i=n.slice(0,$u);return i.length<n.length?i+"\u2026":i}if(e.tagName==="IMG"){let i=e;if(i.alt){let a=i.alt.slice(0,10);return"\u56FE\u7247\uFF1A"+(a.length<i.alt.length?a+"\u2026":a)}return"\u56FE\u7247"}}return`Page ${r}%`}function D0(e){if(e.id)return`#${e.id}`;let r=[],t=e;for(;t&&t!==document.body;){let n=t.tagName.toLowerCase();if(t.id){n=`#${t.id}`,r.unshift(n);break}let i=t.parentElement;if(i){let a=Array.from(i.children).filter(o=>o.tagName===t.tagName);if(a.length>1){let o=a.indexOf(t)+1;n+=`:nth-of-type(${o})`}}r.unshift(n),t=i}return r.length>0?r.join(" > "):null}async function ji(e,r){let t=window.getSelection(),n=t&&!t.isCollapsed?t.getRangeAt(0).cloneRange():null,i=n?.commonAncestorContainer,o=(i?i instanceof Element?e.contains(i):i.parentElement?e.contains(i.parentElement):!1:!1)?n:null;o&&t.removeAllRanges();let l=o?o.commonAncestorContainer instanceof Element?o.commonAncestorContainer:o.commonAncestorContainer.parentElement:e,u=Yu(l||e),{scrollY:c}=rr(u),f=Bi(u),p=null,v=o||r||null;if(v&&v.collapsed&&(v=G0(v)),(!v||v.toString().trim()==="")&&(v=Z4(e)),B0(e)?p=Y4(e):p=await J4(v),!p)throw new Error("No text anchor available for this element");let d=o||v,h=d?d.commonAncestorContainer instanceof Element?d.commonAncestorContainer:d.commonAncestorContainer.parentElement:e,m=h||e||document.body,g=await X4(d,m);g&&(p.position=g);let q=tG(e,f,p||void 0),x=null;u!==window&&u instanceof Element&&(x=D0(u));let k=h?D0(h):null;return{id:$i(),label:q,defaultLabel:q,type:"element",anchor:p,scrollY:c,percent:f,createdAt:Date.now(),isInvalid:!1,containerSelector:x,textElementSelector:k}}function Hu(e,r=2e3){let t=e.getClientRects();if(t.length===0)return;let n=[];for(let i=0;i<t.length;i++){let a=t[i];if(a.width===0||a.height===0)continue;let o=document.createElement("div");o.style.position="fixed",o.style.left=`${a.left}px`,o.style.top=`${a.top}px`,o.style.width=`${a.width}px`,o.style.height=`${a.height}px`,o.style.backgroundColor="rgba(255, 235, 59, 0.4)",o.style.pointerEvents="none",o.style.zIndex="2147483647",o.style.transition="opacity 0.3s ease",document.body.appendChild(o),n.push(o)}n.length!==0&&setTimeout(()=>{n.forEach(i=>i.style.opacity="0"),setTimeout(()=>{n.forEach(i=>i.remove())},300)},r)}function Gu(e,r=2e3){let t=e.style.outline,n=e.style.backgroundColor,i=e.style.transition;e.style.transition="background-color 0.3s ease, outline 0.3s ease",e.style.outline="2px solid #007bff",e.style.backgroundColor="rgba(0, 123, 255, 0.1)",setTimeout(()=>{e.style.backgroundColor="rgba(0, 123, 255, 0)",e.style.outline="transparent",setTimeout(()=>{e.style.outline=t,e.style.backgroundColor=n,e.style.transition=i},300)},r)}function Wu(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),a=n.scrollTop+t.top-i.top-100;n.scrollTo({top:a,behavior:"smooth"})}return new Promise(n=>setTimeout(n,600))}function U0(e,r){let t=e.getBoundingClientRect();if(r===window){let n=window.scrollY+t.top-100;window.scrollTo({top:n,behavior:"smooth"})}else{let n=r,i=n.getBoundingClientRect(),a=n.scrollTop+t.top-i.top-100;n.scrollTo({top:a,behavior:"smooth"})}return new Promise(n=>setTimeout(n,600))}var nG=new Set(["SCRIPT","STYLE","NOSCRIPT","TEMPLATE","IFRAME","SVG","CANVAS","VIDEO","AUDIO","OBJECT","EMBED"]);function iG(e){let r=window.getComputedStyle(e);if(r.display==="none"||r.visibility==="hidden")return!1;let t=e.getBoundingClientRect();return t.width>0&&t.height>0}function aG(e){let r=e.getBoundingClientRect();return window.scrollY+r.top}function K0(){let e=[],r=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{let i=n.parentElement;if(!i||nG.has(i.tagName))return NodeFilter.FILTER_REJECT;let a=n.textContent?.trim();return!a||a.length===0||!iG(i)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),t;for(;t=r.nextNode();){let n=t.textContent?.trim();if(!n)continue;let i=t.parentElement;if(!i)continue;let a=document.createRange();a.selectNodeContents(t),e.push({text:n,range:a,element:i,posHint:aG(i)})}return e}var V0=25;function oG(e,r,t){let n=t-r,i=Math.max(0,r-V0),a=Math.min(e.length,t+V0);if(i>0){let f=Math.max(0,i-10),v=e.substring(f,i).lastIndexOf(" ");v!==-1&&(i=f+v+1)}if(a<e.length){let p=e.substring(a,Math.min(e.length,a+10)).indexOf(" ");p!==-1&&(a=a+p)}let o=e.substring(i,a),l=i>0?"...":"",u=a<e.length?"...":"",c=l.length+(r-i);return{snippet:l+o+u,matchRanges:[{start:c,end:c+n}]}}function z0(e,r){if(!e||e.trim().length===0)return[];let t=e.toLowerCase().trim(),n=[];for(let i of r){let a=i.text,o=a.toLowerCase(),l=0,u;for(;(u=o.indexOf(t,l))!==-1;){let c=u+t.length,{snippet:f,matchRanges:p}=oG(a,u,c);n.push({chunk:i,snippet:f,matchRanges:p,matchIndex:u}),l=u+1}}return n.sort((i,a)=>i.chunk.posHint-a.chunk.posHint),n}function Y0(e,r,t){try{let i=e.range.startContainer;if(i.nodeType!==Node.TEXT_NODE)return null;let a=i.textContent||"",o=a.indexOf(e.text);if(o===-1){let f=e.text.trim(),p=a.indexOf(f);if(p===-1)return null;let v=p+r,d=v+t;if(d>a.length||v<0)return null;let h=document.createRange();return h.setStart(i,v),h.setEnd(i,d),h}let l=o+r,u=l+t;if(u>a.length||l<0)return null;let c=document.createRange();return c.setStart(i,l),c.setEnd(i,u),c}catch(n){return console.warn("[Page Pins] Failed to create match range:",n),null}}function Q0(e,r){let t=r.toLowerCase(),n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null),i;for(;i=n.nextNode();){let l=(i.textContent||"").toLowerCase().indexOf(t);if(l!==-1)try{let u=document.createRange();return u.setStart(i,l),u.setEnd(i,l+r.length),u}catch{continue}}return null}function sG(){return`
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
  `}var Li=class{constructor(){this.isCollapsed=!1;this.pins=[];this.isSelecting=!1;this.rebindPinId=null;this.editingPinId=null;this.lastHighlightedElement=null;this.toastTimeout=null;this.previousCursor=null;this.pendingSelectionRange=null;this.pendingSelectionElement=null;this.pendingSelectionAt=0;this.pendingSelectionGraceMs=1e3;this.lastAddPinAt=0;this.searchResults=[];this.searchDebounceTimer=null;this.pageChunks=[];this.chunksInitialized=!1;this.currentSearchHighlight=null;this.hostElement=document.createElement("div"),this.hostElement.id="page-pins-root",this.shadowRoot=this.hostElement.attachShadow({mode:"closed"}),this.shadowRoot.innerHTML=sG(),this.setupEventListeners(),this.setupGlobalListeners()}setupGlobalListeners(){document.addEventListener("click",r=>this.handleGlobalClick(r),!0),document.addEventListener("mouseover",r=>{this.isSelecting&&!this.hostElement.contains(r.target)&&this.handleSelectionHover(r.target)},!0),document.addEventListener("mousedown",r=>{(this.isSelecting||r.altKey)&&this.hostElement.contains(r.target)},!0),document.addEventListener("keydown",r=>{r.key==="Escape"&&this.isSelecting&&(this.setSelectionMode(!1),this.showToast("\u5DF2\u53D6\u6D88\u91CD\u65B0\u7ED1\u5B9A"))})}handleSelectionHover(r){this.lastHighlightedElement&&this.lastHighlightedElement!==r&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null),r instanceof HTMLElement&&(r.style.outline="2px dashed #007bff",this.lastHighlightedElement=r)}clearHoverHighlight(){this.lastHighlightedElement&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null)}setSelectionMode(r){this.isSelecting=r,r?(this.previousCursor===null&&(this.previousCursor=document.body.style.cursor||""),document.body.style.cursor="crosshair"):this.previousCursor!==null&&(document.body.style.cursor=this.previousCursor,this.previousCursor=null),r||(this.clearHoverHighlight(),this.rebindPinId=null)}handleGlobalClick(r){if(this.hostElement.contains(r.target))return;let t=this.getEventTargetElement(r);if(t){if(r.altKey&&!this.isSelecting){r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,null);return}this.isSelecting&&(r.preventDefault(),r.stopPropagation(),this.handleElementSelection(t,r,this.rebindPinId),this.setSelectionMode(!1))}}getEventTargetElement(r){let t=r.target;return t?t instanceof Element?t:t.parentElement:null}getRangeFromPoint(r){let t=document;if(t.caretRangeFromPoint)return t.caretRangeFromPoint(r.clientX,r.clientY);let n=t.caretPositionFromPoint?.(r.clientX,r.clientY);if(n&&n.offsetNode){let i=document.createRange();return i.setStart(n.offsetNode,n.offset),i.collapse(!0),i}return null}isRangeWithinElement(r,t){let n=r.commonAncestorContainer;return n instanceof Element?t.contains(n):n.parentElement?t.contains(n.parentElement):!1}getRangeContainerElement(r){let t=r.commonAncestorContainer;return t instanceof Element?t:t.parentElement}isElementInTopBar(r){return this.hostElement.contains(r)?!0:this.shadowRoot.contains(r)}captureSelectionForPin(){let r=window.getSelection();if(!r||r.rangeCount===0||r.isCollapsed){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}if(!r.toString().trim()){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}let n=r.getRangeAt(0),i=this.getRangeContainerElement(n);if(!i||this.isElementInTopBar(i)){this.pendingSelectionRange=null,this.pendingSelectionElement=null;return}this.pendingSelectionRange=n.cloneRange(),this.pendingSelectionElement=i,this.pendingSelectionAt=Date.now()}triggerAddPinFromButton(){let r=Date.now();r-this.lastAddPinAt<400||(this.lastAddPinAt=r,this.handleAddPin(!0))}getSelectionContext(){return!this.pendingSelectionRange||!this.pendingSelectionElement?null:Date.now()-this.pendingSelectionAt>this.pendingSelectionGraceMs?(this.pendingSelectionRange=null,this.pendingSelectionElement=null,null):document.contains(this.pendingSelectionElement)?{element:this.pendingSelectionElement,range:this.pendingSelectionRange.cloneRange()}:(this.pendingSelectionRange=null,this.pendingSelectionElement=null,null)}showToast(r,t="info"){let n=this.shadowRoot.getElementById("toast");if(n){if(!r){this.hideToast();return}n.textContent=r,n.classList.remove("info","error"),n.classList.add("show"),t==="error"&&n.classList.add("error"),this.toastTimeout&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.hideToast()},2e3)}}hideToast(){let r=this.shadowRoot.getElementById("toast");r&&(r.classList.remove("show","info","error"),r.textContent="")}async handleElementSelection(r,t,n){try{let i=t?this.getRangeFromPoint(t):null,a=i&&this.isRangeWithinElement(i,r)?i:null;if(Gu(r),n){let o=this.pins.find(l=>l.id===n);if(o){let l=await ji(r,a);o.anchor=l.anchor,o.scrollY=l.scrollY,o.percent=l.percent,o.containerSelector=l.containerSelector,o.textElementSelector=l.textElementSelector,o.isInvalid=!1,await Be(o.id,{anchor:o.anchor,scrollY:o.scrollY,percent:o.percent,containerSelector:o.containerSelector,textElementSelector:o.textElementSelector,isInvalid:!1}),this.renderPinList(),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\u6210\u529F"),console.log(`[Page Pins] Pin rebound: ${o.label}`)}}else{let o=await ji(r,a);await tn(o),this.pins.push(o),this.renderPinList(o.id),console.log(`[Page Pins] Element Pin created: ${o.label}`)}}catch(i){console.error("[Page Pins] Failed to process element selection:",i),this.showToast("\u65E0\u6CD5\u521B\u5EFA\u8BE5\u4F4D\u7F6E\u7684 Pin","error")}}startRebind(r){this.rebindPinId=r,this.setSelectionMode(!0),this.showToast("\u91CD\u65B0\u7ED1\u5B9A\uFF1A\u8BF7\u70B9\u51FB\u9875\u9762\u5143\u7D20"),console.log(`[Page Pins] Started rebinding for pin: ${r}. Please click on an element.`)}mount(){let r=async()=>{document.body?(document.body.prepend(this.hostElement),console.log("[Page Pins] Top bar mounted successfully"),this.injectSearchHighlightStyle(),await this.loadPins()):console.error("[Page Pins] document.body not available")};document.readyState==="loading"?(document.addEventListener("DOMContentLoaded",r),console.log("[Page Pins] Waiting for DOMContentLoaded...")):r()}injectSearchHighlightStyle(){if(document.getElementById("page-pins-search-style"))return;let r=document.createElement("style");r.id="page-pins-search-style",r.textContent=`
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
        `,document.head.appendChild(r)}unmount(){this.hostElement.remove(),console.log("[Page Pins] Top bar unmounted")}getAnchorScope(r,t){if(r.textElementSelector)try{let n=document.querySelector(r.textElementSelector);if(n)return n}catch(n){console.warn("[Page Pins] Invalid text element selector:",r.textElementSelector,n)}if(t instanceof Element&&t!==document.body)return t}async isElementPinValid(r){if(!r.anchor)return!1;let t=Di(r.containerSelector),n=await this.resolveAnchorRange(r,t);if(r.anchor.exact.startsWith("[IMG:")){let i=this.getAnchorScope(r,t);return!!await Bu(r.anchor,i)}return!!n}async resolveAnchorRange(r,t){if(!r.anchor||r.anchor.exact.startsWith("[IMG:"))return null;let n=this.getAnchorScope(r,t),i=t instanceof Element?t:document.body,a=i!==n?i:void 0,o=n||i;return await W0(r.anchor,n,a,r.scrollY,t,o)}async loadPins(){try{this.pins=await Ju();for(let r of this.pins)r.type==="element"&&r.anchor&&await this.isElementPinValid(r)&&r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}));this.renderPinList(),console.log(`[Page Pins] Loaded ${this.pins.length} pins for current URL`)}catch(r){console.error("[Page Pins] Failed to load pins:",r)}}renderPinList(r){let t=this.shadowRoot.getElementById("pin-list");if(t){if(this.pins.length===0){t.innerHTML='<span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>';return}t.innerHTML=this.pins.map(n=>{if(this.editingPinId===n.id)return`
                    <div class="pin-item editing" data-pin-id="${n.id}">
                        <input type="text" class="pin-input" value="${this.escapeHtml(n.label)}" data-pin-id="${n.id}" />
                    </div>
                `;let a=n.isInvalid?"invalid":"",o=n.isInvalid?`<button class="pin-rebind" data-pin-id="${n.id}" title="\u91CD\u65B0\u7ED1\u5B9A">\u21BB</button>`:"";return`
                <div class="pin-item ${a}" data-pin-id="${n.id}">
                    <span class="pin-label">${this.escapeHtml(n.label)}</span>
                    ${o}
                    <button class="pin-delete" data-pin-id="${n.id}" title="\u5220\u9664">\xD7</button>
                </div>
            `}).join(""),this.pins.forEach(n=>{let i=t.querySelector(`[data-pin-id="${n.id}"]`);if(!i)return;if(this.editingPinId===n.id){let o=i.querySelector(".pin-input");o&&(o.focus(),o.select(),o.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),this.saveRename(n.id,o.value)):l.key==="Escape"&&(l.preventDefault(),this.cancelRename(n))}),o.addEventListener("blur",()=>{setTimeout(()=>{this.editingPinId===n.id&&this.saveRename(n.id,o.value)},100)}),o.addEventListener("click",l=>l.stopPropagation()))}else{i.addEventListener("click",u=>{let c=u.target;if(c.classList.contains("pin-rebind")){u.stopPropagation(),this.startRebind(n.id);return}!c.classList.contains("pin-delete")&&!c.classList.contains("pin-rebind")&&!this.editingPinId&&this.navigateToPin(n)});let o=i.querySelector(".pin-label");o&&o.addEventListener("dblclick",u=>{u.stopPropagation(),this.startRename(n.id)});let l=i.querySelector(".pin-delete");l&&l.addEventListener("click",u=>{u.stopPropagation(),this.handleDeletePin(n.id)})}}),r&&this.startRename(r)}}startRename(r){this.editingPinId=r,this.renderPinList()}async saveRename(r,t){let n=this.pins.find(l=>l.id===r);if(!n)return;let a=t.trim()||n.defaultLabel,o=a.length>15?a.slice(0,15)+"\u2026":a;n.label=o,this.editingPinId=null;try{await Be(r,{label:o}),console.log(`[Page Pins] Pin renamed to: ${o}`)}catch(l){console.error("[Page Pins] Failed to save rename:",l)}this.renderPinList()}cancelRename(r){this.editingPinId=null,this.renderPinList()}escapeHtml(r){let t=document.createElement("div");return t.textContent=r,t.innerHTML}async navigateToPin(r){console.log(`[Page Pins] Navigating to pin: ${r.label}`);let t=Di(r.containerSelector);if(r.type==="element"&&r.anchor){let f=this.getAnchorScope(r,t);if(r.anchor.exact.startsWith("[IMG:")){let v=await Bu(r.anchor,f);if(v){await U0(v,t),Gu(v),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}let p=await this.resolveAnchorRange(r,t);if(p){await Wu(p,t),Hu(p),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}if(typeof r.scrollY=="number"&&(en(t,r.scrollY),await new Promise(v=>setTimeout(v,400)),p=await this.resolveAnchorRange(r,t),p)){await Wu(p,t),Hu(p),r.isInvalid&&(r.isInvalid=!1,await Be(r.id,{isInvalid:!1}),this.renderPinList());return}await this.markPinInvalid(r);return}let n=t,{scrollHeight:i,clientHeight:a}=rr(n);if(i-a<=10){let f=Xr();f!==n&&(n=f)}let{scrollHeight:o,clientHeight:l}=rr(n),u=o-l,c=r.scrollY;if(u>10){let f=Math.round(r.percent/100*u);(c>u+10||c<0)&&(c=f)}en(n,c),n!==t&&t!==window&&en(t,c),this.showScrollMarker(c,n)}async markPinInvalid(r){r.isInvalid||(r.isInvalid=!0,await Be(r.id,{isInvalid:!0}),this.renderPinList()),this.showToast("\u5B9A\u4F4D\u5931\u8D25\uFF1A\u8BE5 Pin \u7684\u951A\u70B9\u5DF2\u5931\u6548\uFF08\u9875\u9762\u5185\u5BB9\u53EF\u80FD\u5DF2\u66F4\u65B0\uFF09","error")}showScrollMarker(r,t){let n=document.createElement("div");if(n.style.cssText=`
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
      `,document.head.appendChild(i)}document.body.appendChild(n),setTimeout(()=>n.remove(),2e3)}async handleDeletePin(r){try{await Xu(r),this.pins=this.pins.filter(t=>t.id!==r),this.renderPinList(),console.log(`[Page Pins] Pin deleted: ${r}`)}catch(t){console.error("[Page Pins] Failed to delete pin:",t)}}setupEventListeners(){let r=this.shadowRoot.getElementById("toggle-btn"),t=this.shadowRoot.getElementById("topbar");r&&t&&r.addEventListener("click",()=>{this.isCollapsed=!this.isCollapsed,t.classList.toggle("collapsed",this.isCollapsed),console.log(`[Page Pins] Top bar ${this.isCollapsed?"collapsed":"expanded"}`)});let n=this.shadowRoot.getElementById("add-pin-btn");n&&(n.addEventListener("mousedown",()=>{this.captureSelectionForPin(),this.triggerAddPinFromButton()}),n.addEventListener("click",()=>{this.triggerAddPinFromButton()}));let i=this.shadowRoot.getElementById("search-input");i&&(i.addEventListener("keydown",a=>{a.key==="Enter"?(a.preventDefault(),this.performSearch(i.value)):a.key==="Escape"&&(this.hideSearchResults(),i.blur())}),i.addEventListener("input",()=>{this.handleSearchInput(i.value)}),i.addEventListener("blur",()=>{setTimeout(()=>{this.hideSearchResults()},200)}),i.addEventListener("focus",()=>{i.value.trim()&&this.searchResults.length>0&&this.showSearchResults()}))}async handleAddPin(r){try{let t=r?this.getSelectionContext():null;if(this.pendingSelectionRange=null,this.pendingSelectionElement=null,t)try{let i=await ji(t.element,t.range);await tn(i),this.pins.push(i),this.renderPinList(i.id),console.log(`[Page Pins] Element Pin created from selection: ${i.label}`);return}catch(i){console.error("[Page Pins] Failed to create element pin from selection:",i)}let n=Qu();await tn(n),this.pins.push(n),this.renderPinList(n.id),console.log(`[Page Pins] Pin created: ${n.label} at scrollY=${n.scrollY}`)}catch(t){console.error("[Page Pins] Failed to create pin:",t)}}createPagePin(){this.handleAddPin(!1)}initializeChunks(){if(!this.chunksInitialized)try{this.pageChunks=K0(),this.chunksInitialized=!0,console.log(`[Page Pins] Initialized ${this.pageChunks.length} text chunks for search`)}catch(r){console.error("[Page Pins] Failed to initialize chunks:",r),this.pageChunks=[]}}handleSearchInput(r){if(this.searchDebounceTimer!==null&&window.clearTimeout(this.searchDebounceTimer),!r.trim()){this.hideSearchResults();return}this.searchDebounceTimer=window.setTimeout(()=>{this.performSearch(r)},300)}performSearch(r){let t=r.trim();if(!t){this.hideSearchResults();return}this.initializeChunks(),this.searchResults=z0(t,this.pageChunks),console.log(`[Page Pins] Search "${t}": found ${this.searchResults.length} results`),this.renderSearchResults(t)}renderSearchResults(r){let t=this.shadowRoot.getElementById("search-results");if(t){if(this.searchResults.length===0)t.innerHTML=`
                <div class="search-no-result">\u65E0\u5339\u914D\u7ED3\u679C</div>
            `;else{let n=`<div class="search-result-count">\u627E\u5230 ${this.searchResults.length} \u4E2A\u7ED3\u679C</div>`,i=this.searchResults.slice(0,50).map((o,l)=>{let u=this.highlightMatches(o.snippet,o.matchRanges);return`
                    <div class="search-result-item" data-result-index="${l}">
                        ${u}
                    </div>
                `}).join("");t.innerHTML=n+i,t.querySelectorAll(".search-result-item").forEach((o,l)=>{o.addEventListener("mousedown",u=>{u.preventDefault(),u.stopPropagation();let c=this.searchResults[l];c&&this.navigateToSearchResult(c)})})}this.showSearchResults()}}highlightMatches(r,t){if(t.length===0)return this.escapeHtml(r);let n=[...t].sort((a,o)=>o.start-a.start),i=r;for(let a of n){let o=i.substring(0,a.start),l=i.substring(a.start,a.end),u=i.substring(a.end);i=o+`\0HIGHLIGHT_START\0${l}\0HIGHLIGHT_END\0`+u}return i=this.escapeHtml(i),i=i.replace(/\u0000HIGHLIGHT_START\u0000/g,'<span class="search-result-highlight">'),i=i.replace(/\u0000HIGHLIGHT_END\u0000/g,"</span>"),i}showSearchResults(){let r=this.shadowRoot.getElementById("search-results");r&&(r.style.display="block")}hideSearchResults(){let r=this.shadowRoot.getElementById("search-results");r&&(r.style.display="none"),this.clearSearchHighlight()}navigateToSearchResult(r){console.log("[Page Pins] Navigating to search result");try{let t=r.chunk.range;if(!t.commonAncestorContainer||!document.contains(t.commonAncestorContainer)){this.showToast("\u8BE5\u4F4D\u7F6E\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u641C\u7D22","error");return}let n=r.chunk.element;if(!document.contains(n)){this.showToast("\u8BE5\u4F4D\u7F6E\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u641C\u7D22","error");return}n.scrollIntoView({behavior:"smooth",block:"center",inline:"nearest"}),setTimeout(()=>{this.showSearchFlash(n)},300),setTimeout(()=>{this.hideSearchResults()},50)}catch(t){console.error("[Page Pins] Failed to navigate to search result:",t),this.showToast("\u8DF3\u8F6C\u5931\u8D25","error")}}showSearchFlash(r){let t=r.getBoundingClientRect(),n=document.createElement("div");if(n.style.cssText=`
            position: fixed;
            left: 0;
            right: 0;
            top: ${t.top-2}px;
            height: ${Math.max(t.height+4,8)}px;
            background: linear-gradient(90deg, transparent, rgba(0, 123, 255, 0.5), rgba(0, 123, 255, 0.7), rgba(0, 123, 255, 0.5), transparent);
            z-index: 2147483646;
            pointer-events: none;
            animation: page-pins-search-flash 1.5s ease-out forwards;
        `,!document.getElementById("page-pins-search-flash-style")){let i=document.createElement("style");i.id="page-pins-search-flash-style",i.textContent=`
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
            `,document.head.appendChild(i)}document.body.appendChild(n),setTimeout(()=>n.remove(),1600)}highlightSearchTarget(r){this.clearSearchHighlight(),r instanceof HTMLElement&&(r.classList.add("page-pins-search-highlight"),this.currentSearchHighlight=r,setTimeout(()=>{this.clearSearchHighlight()},2e3))}highlightSearchKeyword(r){this.clearSearchHighlight();try{let n=this.shadowRoot.getElementById("search-input")?.value?.trim();if(!n){console.log("[Page Pins] No query, using element highlight"),this.highlightSearchTarget(r.chunk.element);return}console.log("[Page Pins] Trying to highlight keyword:",n);let i=Y0(r.chunk,r.matchIndex,n.length);if(i||(console.log("[Page Pins] createMatchRange failed, trying findQueryInElement"),i=Q0(r.chunk.element,n)),i){console.log("[Page Pins] Found match range, wrapping with mark");let a=document.createElement("mark");a.className="page-pins-search-highlight",a.style.cssText="background-color: #ffeb3b !important; outline: 2px solid #ff9800 !important; outline-offset: 1px; border-radius: 2px; padding: 0 2px;";try{i.surroundContents(a),this.currentSearchHighlight=a,console.log("[Page Pins] Successfully highlighted keyword"),setTimeout(()=>{this.clearSearchHighlight()},2e3);return}catch(o){console.warn("[Page Pins] Could not wrap text with mark:",o)}}console.log("[Page Pins] Falling back to element highlight"),this.highlightSearchTarget(r.chunk.element)}catch(t){console.error("[Page Pins] Failed to highlight keyword:",t),this.highlightSearchTarget(r.chunk.element)}}clearSearchHighlight(){if(this.currentSearchHighlight&&this.currentSearchHighlight.tagName==="MARK"){let r=this.currentSearchHighlight,t=r.parentNode;if(t){for(;r.firstChild;)t.insertBefore(r.firstChild,r);t.removeChild(r)}this.currentSearchHighlight=null}else this.currentSearchHighlight&&(this.currentSearchHighlight.classList.remove("page-pins-search-highlight"),this.currentSearchHighlight=null);document.querySelectorAll(".page-pins-search-highlight").forEach(r=>{r.classList.remove("page-pins-search-highlight")}),document.querySelectorAll("mark.page-pins-search-highlight").forEach(r=>{let t=r.parentNode;if(t){for(;r.firstChild;)t.insertBefore(r.firstChild,r);t.removeChild(r)}})}};var J0=new Li;J0.mount();chrome.runtime.onMessage.addListener((e,r,t)=>{e.type==="CREATE_PAGE_PIN"&&(console.log("[Page Pins] Received CREATE_PAGE_PIN command from keyboard shortcut"),J0.createPagePin())});console.log("[Page Pins] Content script loaded");})();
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
