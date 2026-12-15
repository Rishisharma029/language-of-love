(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var _d={exports:{}},gl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vv;function sE(){if(vv)return gl;vv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return gl.Fragment=e,gl.jsx=i,gl.jsxs=i,gl}var Sv;function rE(){return Sv||(Sv=1,_d.exports=sE()),_d.exports}var ue=rE(),vd={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yv;function oE(){if(yv)return le;yv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(A){return A===null||typeof A!="object"?null:(A=M&&A[M]||A["@@iterator"],typeof A=="function"?A:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,y={};function z(A,W,ft){this.props=A,this.context=W,this.refs=y,this.updater=ft||C}z.prototype.isReactComponent={},z.prototype.setState=function(A,W){if(typeof A!="object"&&typeof A!="function"&&A!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,A,W,"setState")},z.prototype.forceUpdate=function(A){this.updater.enqueueForceUpdate(this,A,"forceUpdate")};function P(){}P.prototype=z.prototype;function D(A,W,ft){this.props=A,this.context=W,this.refs=y,this.updater=ft||C}var j=D.prototype=new P;j.constructor=D,x(j,z.prototype),j.isPureReactComponent=!0;var H=Array.isArray;function L(){}var q={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function R(A,W,ft){var at=ft.ref;return{$$typeof:o,type:A,key:W,ref:at!==void 0?at:null,props:ft}}function F(A,W){return R(A.type,W,A.props)}function ct(A){return typeof A=="object"&&A!==null&&A.$$typeof===o}function st(A){var W={"=":"=0",":":"=2"};return"$"+A.replace(/[=:]/g,function(ft){return W[ft]})}var k=/\/+/g;function G(A,W){return typeof A=="object"&&A!==null&&A.key!=null?st(""+A.key):W.toString(36)}function B(A){switch(A.status){case"fulfilled":return A.value;case"rejected":throw A.reason;default:switch(typeof A.status=="string"?A.then(L,L):(A.status="pending",A.then(function(W){A.status==="pending"&&(A.status="fulfilled",A.value=W)},function(W){A.status==="pending"&&(A.status="rejected",A.reason=W)})),A.status){case"fulfilled":return A.value;case"rejected":throw A.reason}}throw A}function tt(A,W,ft,at,yt){var wt=typeof A;(wt==="undefined"||wt==="boolean")&&(A=null);var Tt=!1;if(A===null)Tt=!0;else switch(wt){case"bigint":case"string":case"number":Tt=!0;break;case"object":switch(A.$$typeof){case o:case e:Tt=!0;break;case v:return Tt=A._init,tt(Tt(A._payload),W,ft,at,yt)}}if(Tt)return yt=yt(A),Tt=at===""?"."+G(A,0):at,H(yt)?(ft="",Tt!=null&&(ft=Tt.replace(k,"$&/")+"/"),tt(yt,W,ft,"",function(qt){return qt})):yt!=null&&(ct(yt)&&(yt=F(yt,ft+(yt.key==null||A&&A.key===yt.key?"":(""+yt.key).replace(k,"$&/")+"/")+Tt)),W.push(yt)),1;Tt=0;var xt=at===""?".":at+":";if(H(A))for(var Rt=0;Rt<A.length;Rt++)at=A[Rt],wt=xt+G(at,Rt),Tt+=tt(at,W,ft,wt,yt);else if(Rt=T(A),typeof Rt=="function")for(A=Rt.call(A),Rt=0;!(at=A.next()).done;)at=at.value,wt=xt+G(at,Rt++),Tt+=tt(at,W,ft,wt,yt);else if(wt==="object"){if(typeof A.then=="function")return tt(B(A),W,ft,at,yt);throw W=String(A),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(A).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Tt}function Y(A,W,ft){if(A==null)return A;var at=[],yt=0;return tt(A,at,"","",function(wt){return W.call(ft,wt,yt++)}),at}function ht(A){if(A._status===-1){var W=A._result,ft=W();ft.then(function(at){(A._status===0||A._status===-1)&&(A._status=1,A._result=at,ft.status===void 0&&(ft.status="fulfilled",ft.value=at))},function(at){(A._status===0||A._status===-1)&&(A._status=2,A._result=at,ft.status===void 0&&(ft.status="rejected",ft.reason=at))}),A._status===-1&&(A._status=0,A._result=ft)}if(A._status===1)return A._result.default;throw A._result}var pt=typeof reportError=="function"?reportError:function(A){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof A=="object"&&A!==null&&typeof A.message=="string"?String(A.message):String(A),error:A});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",A);return}console.error(A)};function Et(A){var W=q.T,ft={};ft.types=W!==null?W.types:null,q.T=ft;try{var at=A(),yt=q.S;yt!==null&&yt(ft,at),typeof at=="object"&&at!==null&&typeof at.then=="function"&&at.then(L,pt)}catch(wt){pt(wt)}finally{W!==null&&ft.types!==null&&(W.types=ft.types),q.T=W}}function Pt(A){var W=q.T;if(W!==null){var ft=W.types;ft===null?W.types=[A]:ft.indexOf(A)===-1&&ft.push(A)}else Et(Pt.bind(null,A))}var jt={map:Y,forEach:function(A,W,ft){Y(A,function(){W.apply(this,arguments)},ft)},count:function(A){var W=0;return Y(A,function(){W++}),W},toArray:function(A){return Y(A,function(W){return W})||[]},only:function(A){if(!ct(A))throw Error("React.Children.only expected to receive a single React element child.");return A}};return le.Activity=m,le.Children=jt,le.Component=z,le.Fragment=i,le.Profiler=l,le.PureComponent=D,le.StrictMode=s,le.Suspense=p,le.ViewTransition=S,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,le.__COMPILER_RUNTIME={__proto__:null,c:function(A){return q.H.useMemoCache(A)}},le.addTransitionType=Pt,le.cache=function(A){return function(){return A.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(A,W,ft){if(A==null)throw Error("The argument must be a React element, but you passed "+A+".");var at=x({},A.props),yt=A.key;if(W!=null)for(wt in W.key!==void 0&&(yt=""+W.key),W)!N.call(W,wt)||wt==="key"||wt==="__self"||wt==="__source"||wt==="ref"&&W.ref===void 0||(at[wt]=W[wt]);var wt=arguments.length-2;if(wt===1)at.children=ft;else if(1<wt){for(var Tt=Array(wt),xt=0;xt<wt;xt++)Tt[xt]=arguments[xt+2];at.children=Tt}return R(A.type,yt,at)},le.createContext=function(A){return A={$$typeof:h,_currentValue:A,_currentValue2:A,_threadCount:0,Provider:null,Consumer:null},A.Provider=A,A.Consumer={$$typeof:c,_context:A},A},le.createElement=function(A,W,ft){var at,yt={},wt=null;if(W!=null)for(at in W.key!==void 0&&(wt=""+W.key),W)N.call(W,at)&&at!=="key"&&at!=="__self"&&at!=="__source"&&(yt[at]=W[at]);var Tt=arguments.length-2;if(Tt===1)yt.children=ft;else if(1<Tt){for(var xt=Array(Tt),Rt=0;Rt<Tt;Rt++)xt[Rt]=arguments[Rt+2];yt.children=xt}if(A&&A.defaultProps)for(at in Tt=A.defaultProps,Tt)yt[at]===void 0&&(yt[at]=Tt[at]);return R(A,wt,yt)},le.createRef=function(){return{current:null}},le.forwardRef=function(A){return{$$typeof:d,render:A}},le.isValidElement=ct,le.lazy=function(A){return{$$typeof:v,_payload:{_status:-1,_result:A},_init:ht}},le.memo=function(A,W){return{$$typeof:g,type:A,compare:W===void 0?null:W}},le.startTransition=Et,le.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},le.use=function(A){return q.H.use(A)},le.useActionState=function(A,W,ft){return q.H.useActionState(A,W,ft)},le.useCallback=function(A,W){return q.H.useCallback(A,W)},le.useContext=function(A){return q.H.useContext(A)},le.useDebugValue=function(){},le.useDeferredValue=function(A,W){return q.H.useDeferredValue(A,W)},le.useEffect=function(A,W){return q.H.useEffect(A,W)},le.useEffectEvent=function(A){return q.H.useEffectEvent(A)},le.useId=function(){return q.H.useId()},le.useImperativeHandle=function(A,W,ft){return q.H.useImperativeHandle(A,W,ft)},le.useInsertionEffect=function(A,W){return q.H.useInsertionEffect(A,W)},le.useLayoutEffect=function(A,W){return q.H.useLayoutEffect(A,W)},le.useMemo=function(A,W){return q.H.useMemo(A,W)},le.useOptimistic=function(A,W){return q.H.useOptimistic(A,W)},le.useReducer=function(A,W,ft){return q.H.useReducer(A,W,ft)},le.useRef=function(A){return q.H.useRef(A)},le.useState=function(A){return q.H.useState(A)},le.useSyncExternalStore=function(A,W,ft){return q.H.useSyncExternalStore(A,W,ft)},le.useTransition=function(){return q.H.useTransition()},le.version="19.3.1",le}var xv;function Zp(){return xv||(xv=1,vd.exports=oE()),vd.exports}var ln=Zp(),Sd={exports:{}},_l={},yd={exports:{}},xd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mv;function lE(){return Mv||(Mv=1,(function(o){function e(B,tt){var Y=B.length;B.push(tt);t:for(;0<Y;){var ht=Y-1>>>1,pt=B[ht];if(0<l(pt,tt))B[ht]=tt,B[Y]=pt,Y=ht;else break t}}function i(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var tt=B[0],Y=B.pop();if(Y!==tt){B[0]=Y;t:for(var ht=0,pt=B.length,Et=pt>>>1;ht<Et;){var Pt=2*(ht+1)-1,jt=B[Pt],A=Pt+1,W=B[A];if(0>l(jt,Y))A<pt&&0>l(W,jt)?(B[ht]=W,B[A]=Y,ht=A):(B[ht]=jt,B[Pt]=Y,ht=Pt);else if(A<pt&&0>l(W,Y))B[ht]=W,B[A]=Y,ht=A;else break t}}return tt}function l(B,tt){var Y=B.sortIndex-tt.sortIndex;return Y!==0?Y:B.id-tt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],v=1,m=null,S=3,M=!1,T=!1,C=!1,x=!1,y=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function D(B){for(var tt=i(g);tt!==null;){if(tt.callback===null)s(g);else if(tt.startTime<=B)s(g),tt.sortIndex=tt.expirationTime,e(p,tt);else break;tt=i(g)}}function j(B){if(C=!1,D(B),!T)if(i(p)!==null)T=!0,H||(H=!0,ct());else{var tt=i(g);tt!==null&&G(j,tt.startTime-B)}}var H=!1,L=-1,q=5,N=-1;function R(){return x?!0:!(o.unstable_now()-N<q)}function F(){if(x=!1,H){var B=o.unstable_now();N=B;var tt=!0;try{t:{T=!1,C&&(C=!1,z(L),L=-1),M=!0;var Y=S;try{e:{for(D(B),m=i(p);m!==null&&!(m.expirationTime>B&&R());){var ht=m.callback;if(typeof ht=="function"){m.callback=null,S=m.priorityLevel;var pt=ht(m.expirationTime<=B);if(B=o.unstable_now(),typeof pt=="function"){m.callback=pt,D(B),tt=!0;break e}m===i(p)&&s(p),D(B)}else s(p);m=i(p)}if(m!==null)tt=!0;else{var Et=i(g);Et!==null&&G(j,Et.startTime-B),tt=!1}}break t}finally{m=null,S=Y,M=!1}tt=void 0}}finally{tt?ct():H=!1}}}var ct;if(typeof P=="function")ct=function(){P(F)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,k=st.port2;st.port1.onmessage=F,ct=function(){k.postMessage(null)}}else ct=function(){y(F,0)};function G(B,tt){L=y(function(){B(o.unstable_now())},tt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(B){switch(S){case 1:case 2:case 3:var tt=3;break;default:tt=S}var Y=S;S=tt;try{return B()}finally{S=Y}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(B,tt){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var Y=S;S=B;try{return tt()}finally{S=Y}},o.unstable_scheduleCallback=function(B,tt,Y){var ht=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?ht+Y:ht):Y=ht,B){case 1:var pt=-1;break;case 2:pt=250;break;case 5:pt=1073741823;break;case 4:pt=1e4;break;default:pt=5e3}return pt=Y+pt,B={id:v++,callback:tt,priorityLevel:B,startTime:Y,expirationTime:pt,sortIndex:-1},Y>ht?(B.sortIndex=Y,e(g,B),i(p)===null&&B===i(g)&&(C?(z(L),L=-1):C=!0,G(j,Y-ht))):(B.sortIndex=pt,e(p,B),T||M||(T=!0,H||(H=!0,ct()))),B},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(B){var tt=S;return function(){var Y=S;S=tt;try{return B.apply(this,arguments)}finally{S=Y}}}})(xd)),xd}var Ev;function uE(){return Ev||(Ev=1,yd.exports=lE()),yd.exports}var Md={exports:{}},zn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tv;function cE(){if(Tv)return zn;Tv=1;var o=Zp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:S}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,zn.browser=function(v){return{$$typeof:c,_reason:v}},zn.createPortal=function(v,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,S)},zn.flushSync=function(v){var m=p.T,S=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=S,s.d.f()}},zn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},zn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},zn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var S=m.as,M=g(S,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:C}):S==="script"&&s.d.X(v,{crossOrigin:M,integrity:T,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},zn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=g(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},zn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,M=g(S,m.crossOrigin);s.d.L(v,S,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},zn.preloadModule=function(v,m){if(typeof v=="string")if(m){var S=g(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},zn.requestFormReset=function(v){s.d.r(v)},zn.unstable_batchedUpdates=function(v,m){return v(m)},zn.useFormState=function(v,m,S){return p.H.useFormState(v,m,S)},zn.useFormStatus=function(){return p.H.useHostTransitionStatus()},zn.version="19.3.1",zn}var bv;function fE(){if(bv)return Md.exports;bv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Md.exports=cE(),Md.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Av;function hE(){if(Av)return _l;Av=1;var o=uE(),e=Zp(),i=fE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,E=u.child;E;){if(E===a){_=!0,a=u,r=f;break}if(E===r){_=!0,r=u,a=f;break}E=E.sibling}if(!_){for(E=f.child;E;){if(E===a){_=!0,a=f,r=u;break}if(E===r){_=!0,r=f,a=u;break}E=E.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,r))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,z=null;function P(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function D(t,n,a){return t===a?(z=t,!1):t===n?(z!==null&&(y=t),!0):!1}function j(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function H(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,q=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),ct=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),k=Symbol.for("react.consumer"),G=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),tt=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),ht=Symbol.for("react.memo"),pt=Symbol.for("react.lazy"),Et=Symbol.for("react.activity"),Pt=Symbol.for("react.legacy_hidden"),jt=Symbol.for("react.memo_cache_sentinel"),A=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),ft=Symbol.iterator;function at(t){return t===null||typeof t!="object"?null:(t=ft&&t[ft]||t["@@iterator"],typeof t=="function"?t:null)}var yt=Symbol.for("react.client.reference");function wt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===yt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case st:return"Profiler";case ct:return"StrictMode";case tt:return"Suspense";case Y:return"SuspenseList";case Et:return"Activity";case A:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case G:return t.displayName||"Context";case k:return(t._context.displayName||"Context")+".Consumer";case B:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ht:return n=t.displayName||null,n!==null?n:wt(t.type)||"Memo";case pt:n=t._payload,t=t._init;try{return wt(t(n))}catch{}}return null}var Tt=Array.isArray,xt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Rt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt={pending:!1,data:null,method:null,action:null},I=[],Pe=-1;function te(t){return{current:t}}function Wt(t){0>Pe||(t.current=I[Pe],I[Pe]=null,Pe--)}function Ct(t,n){Pe++,I[Pe]=t.current,t.current=n}var re=te(null),Lt=te(null),U=te(null),b=te(null);function rt(t,n){switch(Ct(U,n),Ct(Lt,t),Ct(re,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?R_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=R_(n),t=C_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Wt(re),Ct(re,t)}function vt(){Wt(re),Wt(Lt),Wt(U)}function Mt(t){var n=t.memoizedState;n!==null&&(kr._currentValue=n.memoizedState,Ct(b,t)),n=re.current;var a=C_(n,t.type);n!==a&&(Ct(Lt,t),Ct(re,a))}function _t(t){Lt.current===t&&(Wt(re),Wt(Lt)),b.current===t&&(Wt(b),kr._currentValue=qt)}var Zt,It;function Ht(t){if(Zt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Zt=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zt+t+It}var Me=!1;function At(t,n){if(!t||Me)return"";Me=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Nt){var K=Nt}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Nt){K=Nt}gt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Nt){K=Nt}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Nt){if(Nt&&K&&typeof Nt.stack=="string")return[Nt.stack,K.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],E=f[1];if(_&&E){var O=_.split(`
`),J=E.split(`
`);for(u=r=0;r<O.length&&!O[r].includes("DetermineComponentFrameRoot");)r++;for(;u<J.length&&!J[u].includes("DetermineComponentFrameRoot");)u++;if(r===O.length||u===J.length)for(r=O.length-1,u=J.length-1;1<=r&&0<=u&&O[r]!==J[u];)u--;for(;1<=r&&0<=u;r--,u--)if(O[r]!==J[u]){if(r!==1||u!==1)do if(r--,u--,0>u||O[r]!==J[u]){var ot=`
`+O[r].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=r&&0<=u);break}}}finally{Me=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ht(a):""}function kt(t,n){switch(t.tag){case 26:case 27:case 5:return Ht(t.type);case 16:return Ht("Lazy");case 13:return t.child!==n&&n!==null?Ht("Suspense Fallback"):Ht("Suspense");case 19:return Ht("SuspenseList");case 0:case 15:return At(t.type,!1);case 11:return At(t.type.render,!1);case 1:return At(t.type,!0);case 31:return Ht("Activity");case 30:return Ht("ViewTransition");default:return""}}function ie(t){try{var n="",a=null;do n+=kt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var se=Object.prototype.hasOwnProperty,Xt=o.unstable_scheduleCallback,ye=o.unstable_cancelCallback,fe=o.unstable_shouldYield,Ve=o.unstable_requestPaint,Z=o.unstable_now,Bt=o.unstable_getCurrentPriorityLevel,dt=o.unstable_ImmediatePriority,St=o.unstable_UserBlockingPriority,Ft=o.unstable_NormalPriority,Gt=o.unstable_LowPriority,ce=o.unstable_IdlePriority,tn=o.log,Mn=o.unstable_setDisableYieldValue,we=null,Qe=null;function En(t){if(typeof tn=="function"&&Mn(t),Qe&&typeof Qe.setStrictMode=="function")try{Qe.setStrictMode(we,t)}catch{}}var Bn=Math.clz32?Math.clz32:bo,Ll=Math.log,aa=Math.LN2;function bo(t){return t>>>=0,t===0?32:31-(Ll(t)/aa|0)|0}var bs=256,As=262144,sa=4194304;function ki(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ra(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~f,r!==0?u=ki(r):(_&=E,_!==0?u=ki(_):a||(a=E&~t,a!==0&&(u=ki(a))))):(E=r&~f,E!==0?u=ki(E):_!==0?u=ki(_):a||(a=r&~t,a!==0&&(u=ki(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ha(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ao(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Bn(a),u=1<<r;n|=t[r],a&=~u}return n}function kc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ol(){var t=sa;return sa<<=1,(sa&62914560)===0&&(sa=4194304),t}function Ro(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Rs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function qc(t,n,a,r,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,O=t.expirationTimes,J=t.hiddenUpdates;for(a=_&~a;0<a;){var ot=31-Bn(a),gt=1<<ot;E[ot]=0,O[ot]=-1;var K=J[ot];if(K!==null)for(J[ot]=null,ot=0;ot<K.length;ot++){var it=K[ot];it!==null&&(it.lane&=-536870913)}a&=~gt}r!==0&&Pl(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Pl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Bn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function w(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Bn(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function $(t,n){var a=n&-n;return a=(a&42)!==0?1:lt(a),(a&(t.suspendedLanes|n))!==0?0:a}function lt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ut(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function et(){var t=Rt.p;return t!==0?t:(t=window.event,t===void 0?32:fv(t.type))}function bt(t,n){var a=Rt.p;try{return Rt.p=t,n()}finally{Rt.p=a}}var Ut=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Ut,Ot="__reactProps$"+Ut,ee="__reactContainer$"+Ut,oe="__reactEvents$"+Ut,Jt="__reactListeners$"+Ut,De="__reactHandles$"+Ut,Ne="__reactResources$"+Ut,je="__reactMarker$"+Ut,qe="__reactLoad$"+Ut;function Ee(t){delete t[Dt],delete t[Ot],delete t[Jt],delete t[De]}function Kt(t){var n;if(n=t[Dt])return n;for(var a=t.parentNode;a;){if(n=a[ee]||a[Dt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=q_(t);t!==null;){if(a=t[Dt])return a;t=q_(t)}return n}t=a,a=t.parentNode}return null}function en(t){if(t=t[Dt]||t[ee]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ae(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Tn(t){var n=t[Ne];return n||(n=t[Ne]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Je(t){t[je]=!0}function Fn(t){t[qe]=void 0}var Ga=new Set,Ye={};function cn(t,n){gn(t,n),gn(t+"Capture",n)}function gn(t,n){for(Ye[t]=n,t=0;t<n.length;t++)Ga.add(n[t])}var wn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Dn={},or={};function oa(t){return se.call(or,t)?!0:se.call(Dn,t)?!1:wn.test(t)?or[t]=!0:(Dn[t]=!0,!1)}var Oe=!1;function dm(){var t=Oe;return Oe=!1,t}function zl(t,n,a){if(oa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Il(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function la(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ai(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function pm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function by(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Yc(t){if(!t._valueTracker){var n=pm(t)?"checked":"value";t._valueTracker=by(t,n,""+t[n])}}function mm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=pm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Ay=/[\n"\\]/g;function mi(t){return t.replace(Ay,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Wc(t,n,a,r,u,f,_,E){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ai(n)):t.value!==""+ai(n)&&(t.value=""+ai(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?jc(t,ai(t.value)):jc(t,ai(n)):a!=null?jc(t,ai(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ai(E):t.removeAttribute("name")}function gm(t,n,a,r,u,f,_,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Yc(t);return}a=a!=null?""+ai(a):"",n=n!=null?""+ai(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Yc(t)}function jc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function lr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ai(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function _m(t,n,a){if(n!=null&&(n=""+ai(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ai(a):""}function vm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Tt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ai(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Yc(t)}function ur(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ry=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Sm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Ry.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function ym(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Oe=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Sm(t,u,r),Oe=!0)}else for(var f in n)n.hasOwnProperty(f)&&Sm(t,f,n[f])}function Zc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Cy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),wy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bl(t){return wy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function qi(){}var Kc=null;function Qc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var cr=null,fr=null;function xm(t){var n=en(t);if(n&&(t=n.stateNode)){var a=t[Ot]||null;t:switch(t=n.stateNode,n.type){case"input":if(Wc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+mi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Ot]||null;if(!u)throw Error(s(90));Wc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&mm(r)}break t;case"textarea":_m(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&lr(t,!!a.multiple,n,!1)}}}var Jc=!1;function Mm(t,n,a){if(Jc)return t(n,a);Jc=!0;try{var r=t(n);return r}finally{if(Jc=!1,(cr!==null||fr!==null)&&(Bu(),cr&&(n=cr,t=fr,fr=cr=null,xm(n),t)))for(n=0;n<t.length;n++)xm(t[n])}}function Co(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ot]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ua=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$c=!1;if(ua)try{var wo={};Object.defineProperty(wo,"passive",{get:function(){$c=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{$c=!1}var Va=null,tf=null,Fl=null;function Em(){if(Fl)return Fl;var t,n=tf,a=n.length,r,u="value"in Va?Va.value:Va.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return Fl=u.slice(t,1<r?1-r:void 0)}function Hl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Gl(){return!0}function Tm(){return!1}function kn(t){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Gl:Tm,this.isPropagationStopped=Tm,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),n}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vl=kn(Xa),Do=L({},Xa,{view:0,detail:0}),Dy=kn(Do),ef,nf,Uo,Xl=L({},Do,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Uo&&(Uo&&t.type==="mousemove"?(ef=t.screenX-Uo.screenX,nf=t.screenY-Uo.screenY):nf=ef=0,Uo=t),ef)},movementY:function(t){return"movementY"in t?t.movementY:nf}}),bm=kn(Xl),Uy=L({},Xl,{dataTransfer:0}),Ny=kn(Uy),Ly=L({},Do,{relatedTarget:0}),af=kn(Ly),Oy=L({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),Py=kn(Oy),zy=L({},Xa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Iy=kn(zy),By=L({},Xa,{data:0}),Am=kn(By),Fy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Hy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Vy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Gy[t])?!!n[t]:!1}function sf(){return Vy}var Xy=L({},Do,{key:function(t){if(t.key){var n=Fy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Hy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sf,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ky=kn(Xy),qy=L({},Xl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rm=kn(qy),Yy=L({},Xa,{submitter:0}),Wy=kn(Yy),jy=L({},Do,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sf}),Zy=kn(jy),Ky=L({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qy=kn(Ky),Jy=L({},Xl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$y=kn(Jy),tx=L({},Xa,{newState:0,oldState:0,source:0}),ex=kn(tx),nx=[9,13,27,32],rf=ua&&"CompositionEvent"in window,No=null;ua&&"documentMode"in document&&(No=document.documentMode);var ix=ua&&"TextEvent"in window&&!No,Cm=ua&&(!rf||No&&8<No&&11>=No),wm=" ",Dm=!1;function Um(t,n){switch(t){case"keyup":return nx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var hr=!1;function ax(t,n){switch(t){case"compositionend":return Nm(n);case"keypress":return n.which!==32?null:(Dm=!0,wm);case"textInput":return t=n.data,t===wm&&Dm?null:t;default:return null}}function sx(t,n){if(hr)return t==="compositionend"||!rf&&Um(t,n)?(t=Em(),Fl=tf=Va=null,hr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Cm&&n.locale!=="ko"?null:n.data;default:return null}}var rx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!rx[t.type]:n==="textarea"}function Om(t,n,a,r){cr?fr?fr.push(r):fr=[r]:cr=r,n=ku(n,"onChange"),0<n.length&&(a=new Vl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Lo=null,Oo=null;function ox(t){x_(t,0)}function kl(t){var n=Ae(t);if(mm(n))return t}function Pm(t,n){if(t==="change")return n}var zm=!1;if(ua){var of;if(ua){var lf="oninput"in document;if(!lf){var Im=document.createElement("div");Im.setAttribute("oninput","return;"),lf=typeof Im.oninput=="function"}of=lf}else of=!1;zm=of&&(!document.documentMode||9<document.documentMode)}function Bm(){Lo&&(Lo.detachEvent("onpropertychange",Fm),Oo=Lo=null)}function Fm(t){if(t.propertyName==="value"&&kl(Oo)){var n=[];Om(n,Oo,t,Qc(t)),Mm(ox,n)}}function lx(t,n,a){t==="focusin"?(Bm(),Lo=n,Oo=a,Lo.attachEvent("onpropertychange",Fm)):t==="focusout"&&Bm()}function ux(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(Oo)}function cx(t,n){if(t==="click")return kl(n)}function fx(t,n){if(t==="input"||t==="change")return kl(n)}function hx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var si=typeof Object.is=="function"?Object.is:hx;function Po(t,n){if(si(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!se.call(n,u)||!si(t[u],n[u]))return!1}return!0}function uf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Hm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Gm(t,n){var a=Hm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Hm(a)}}function Vm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Vm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Xm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=uf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=uf(t.document)}return n}function cf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var dx=ua&&"documentMode"in document&&11>=document.documentMode,dr=null,ff=null,zo=null,hf=!1;function km(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hf||dr==null||dr!==uf(r)||(r=dr,"selectionStart"in r&&cf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),zo&&Po(zo,r)||(zo=r,r=ku(ff,"onSelect"),0<r.length&&(n=new Vl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=dr)))}function Cs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var pr={animationend:Cs("Animation","AnimationEnd"),animationiteration:Cs("Animation","AnimationIteration"),animationstart:Cs("Animation","AnimationStart"),transitionrun:Cs("Transition","TransitionRun"),transitionstart:Cs("Transition","TransitionStart"),transitioncancel:Cs("Transition","TransitionCancel"),transitionend:Cs("Transition","TransitionEnd")},df={},qm={};ua&&(qm=document.createElement("div").style,"AnimationEvent"in window||(delete pr.animationend.animation,delete pr.animationiteration.animation,delete pr.animationstart.animation),"TransitionEvent"in window||delete pr.transitionend.transition);function ws(t){if(df[t])return df[t];if(!pr[t])return t;var n=pr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in qm)return df[t]=n[a];return t}var Ym=ws("animationend"),Wm=ws("animationiteration"),jm=ws("animationstart"),px=ws("transitionrun"),mx=ws("transitionstart"),gx=ws("transitioncancel"),Zm=ws("transitionend"),Km=new Map,pf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");pf.push("scrollEnd");function wi(t,n){Km.set(t,n),cn(n,[t])}var _x=0;function ca(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Li.identifierPrefix;var a=_x++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Qm(t){if(t==null||typeof t=="string")return t;var n=null,a=Or;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function fa(t,n){return t=Qm(t),n=Qm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var ql=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},gi=[],mr=0,mf=0;function Yl(){for(var t=mr,n=mf=mr=0;n<t;){var a=gi[n];gi[n++]=null;var r=gi[n];gi[n++]=null;var u=gi[n];gi[n++]=null;var f=gi[n];if(gi[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&Jm(a,u,f)}}function Wl(t,n,a,r){gi[mr++]=t,gi[mr++]=n,gi[mr++]=a,gi[mr++]=r,mf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function gf(t,n,a,r){return Wl(t,n,a,r),jl(t)}function Ds(t,n){return Wl(t,null,null,n),jl(t)}function Jm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Bn(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function jl(t){if(50<al)throw al=0,Iu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var gr={};function vx(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,n,a,r){return new vx(t,n,a,r)}function _f(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ha(t,n){var a=t.alternate;return a===null?(a=Kn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function $m(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Zl(t,n,a,r,u,f){var _=0;if(r=t,typeof r=="function")_f(r)&&(_=1);else if(typeof r=="string")_=YM(t,a,re.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Et:return t=Kn(31,a,n,u),t.elementType=Et,t.lanes=f,t;case F:return Us(a.children,u,f,n);case ct:_=8,u|=24;break;case st:return t=Kn(12,a,n,u|2),t.elementType=st,t.lanes=f,t;case tt:return t=Kn(13,a,n,u),t.elementType=tt,t.lanes=f,t;case Y:return t=Kn(19,a,n,u),t.elementType=Y,t.lanes=f,t;case Pt:case A:return t=u|32,t=Kn(30,a,n,t),t.elementType=A,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case G:_=10;break t;case k:_=9;break t;case B:_=11;break t;case ht:_=14;break t;case pt:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Kn(_,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Us(t,n,a,r){return t=Kn(7,t,r,n),t.lanes=a,t}function vf(t,n,a){return t=Kn(6,t,null,n),t.lanes=a,t}function tg(t){var n=Kn(18,null,null,0);return n.stateNode=t,n}function Sf(t,n,a){return n=Kn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var eg=new WeakMap;function _i(t,n){if(typeof t=="object"&&t!==null){var a=eg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ie(n)},eg.set(t,n),n)}return{value:t,source:n,stack:ie(n)}}var _r=[],vr=0,Kl=null,Io=0,vi=[],Si=0,ka=null,Yi=1,Wi="";function da(t,n){_r[vr++]=Io,_r[vr++]=Kl,Kl=t,Io=n}function ng(t,n,a){vi[Si++]=Yi,vi[Si++]=Wi,vi[Si++]=ka,ka=t;var r=Yi;t=Wi;var u=32-Bn(r)-1;r&=~(1<<u),a+=1;var f=32-Bn(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Yi=1<<32-Bn(n)+u|a<<u|r,Wi=f+t}else Yi=1<<f|a<<u|r,Wi=t}function Ql(t){t.return!==null&&(da(t,1),ng(t,1,0))}function yf(t){for(;t===Kl;)Kl=_r[--vr],_r[vr]=null,Io=_r[--vr],_r[vr]=null;for(;t===ka;)ka=vi[--Si],vi[Si]=null,Wi=vi[--Si],vi[Si]=null,Yi=vi[--Si],vi[Si]=null}function ig(t,n){vi[Si++]=Yi,vi[Si++]=Wi,vi[Si++]=ka,Yi=n.id,Wi=n.overflow,ka=t}var bn=null,Ze=null,ve=!1,qa=null,yi=!1,xf=Error(s(519));function Ya(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Bo(_i(n,t)),xf}function ag(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Dt]=t,n[Ot]=r,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<rl.length;a++)be(rl[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),gm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),vm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||b_(n.textContent,a)?(r.popover!=null&&(be("beforetoggle",n),be("toggle",n)),r.onScroll!=null&&be("scroll",n),r.onScrollEnd!=null&&be("scrollend",n),r.onClick!=null&&(n.onclick=qi),n=!0):n=!1,n||Ya(t,!0)}function Jl(t){for(bn=t.return;bn;)switch(bn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:bn=bn.return}}function Sr(t){if(t!==bn)return!1;if(!ve)return Jl(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Qh(t.type,t.memoizedProps)),a=!a),a&&Ze&&Ya(t),Jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=k_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=k_(t)}else n===27?(n=Ze,ls(t.type)?(t=rd,rd=null,Ze=t):Ze=n):Ze=bn?Mi(t.stateNode.nextSibling):null;return!0}function Ns(){Ze=bn=null,ve=!1}function Mf(){var t=qa;return t!==null&&($n===null?$n=t:$n.push.apply($n,t),qa=null),t}function Bo(t){qa===null?qa=[t]:qa.push(t)}var Ef=te(null),Ls=null,pa=null;function Wa(t,n,a){Ct(Ef,n._currentValue),n._currentValue=a}function ma(t){t._currentValue=Ef.current,Wt(Ef)}function $l(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Tf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var E=f;f=u;for(var O=0;O<n.length;O++)if(E.context===n[O]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),$l(f.return,a,t),r||(_=null);break t}f=E.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),$l(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),$l(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Os(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var E=u.type;si(u.pendingProps.value,_.value)||(t!==null?t.push(E):t=[E])}}else if(u===b.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(kr):t=[kr])}u=u.return}return t!==null&&Tf(n,t,a,r),n.flags|=262144,t!==null}function tu(t){for(t=t.firstContext;t!==null;){if(!si(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ps(t){Ls=t,pa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return sg(Ls,t)}function eu(t,n){return Ls===null&&Ps(t),sg(t,n)}function sg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},pa===null){if(t===null)throw Error(s(308));pa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else pa=pa.next=n;return a}var Sx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},yx=o.unstable_scheduleCallback,xx=o.unstable_NormalPriority,fn={$$typeof:G,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bf(){return{controller:new Sx,data:new Map,refCount:0}}function Fo(t){t.refCount--,t.refCount===0&&yx(xx,function(){t.controller.abort()})}function rg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Ho=null;function Mx(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Go=null,Af=0,zs=0,yr=null;function Ex(t,n){if(Go===null){var a=Go=[];Af=0,zs=Vh(),yr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Af++,n.then(og,og),n}function og(){if(--Af===0&&(Ho=null,Go!==null)){yr!==null&&(yr.status="fulfilled");var t=Go;Go=null,zs=0,yr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Tx(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var lg=xt.S;xt.S=function(t,n){if(t_=Z(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ex(t,n),Ho!==null)for(var a=Br;a!==null;)rg(a,Ho),a=a.next;if(a=t.types,a!==null){for(var r=Br;r!==null;)rg(r,a),r=r.next;if(zs!==0){r=Ho,r===null&&(r=Ho=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}lg!==null&&lg(t,n)};var Is=te(null);function Rf(){var t=Is.current;return t!==null?t:We.pooledCache}function nu(t,n){n===null?Ct(Is,Is.current):Ct(Is,n.pool)}function ug(){var t=Rf();return t===null?null:{parent:fn._currentValue,pool:t}}var xr=Error(s(460)),Cf=Error(s(474)),iu=Error(s(542)),au={then:function(){}};function cg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function fg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(qi,qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,dg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(qi,qi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,dg(t),t}throw Fs=n,xr}}function Bs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fs=a,xr):a}}var Fs=null;function hg(){if(Fs===null)throw Error(s(459));var t=Fs;return Fs=null,t}function dg(t){if(t===xr||t===iu)throw Error(s(483))}var Mr=null,Vo=0;function su(t){var n=Vo;return Vo+=1,Mr===null&&(Mr=[]),fg(Mr,t,n)}function ja(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ru(t,n){throw n.$$typeof===q?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function pg(t){function n(Q,V){if(t){var nt=Q.deletions;nt===null?(Q.deletions=[V],Q.flags|=16):nt.push(V)}}function a(Q,V){if(!t)return null;for(;V!==null;)n(Q,V),V=V.sibling;return null}function r(Q){for(var V=new Map;Q!==null;)Q.key===null?V.set(Q.index,Q):V.set(Q.key,Q),Q=Q.sibling;return V}function u(Q,V){return Q=ha(Q,V),Q.index=0,Q.sibling=null,Q}function f(Q,V,nt){return Q.index=nt,t?(nt=Q.alternate,nt!==null?(nt=nt.index,nt<V?(Q.flags|=2,V):nt):(Q.flags|=134217730,V)):(Q.flags|=1048576,V)}function _(Q){return t&&Q.alternate===null&&(Q.flags|=134217730),Q}function E(Q,V,nt,mt){return V===null||V.tag!==6?(V=vf(nt,Q.mode,mt),V.return=Q,V):(V=u(V,nt),V.return=Q,V)}function O(Q,V,nt,mt){var Vt=nt.type;return Vt===F?(Q=ot(Q,V,nt.props.children,mt,nt.key),ja(Q,nt),Q):V!==null&&(V.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===pt&&Bs(Vt)===V.type)?(V=u(V,nt.props),ja(V,nt),V.return=Q,V):(V=Zl(nt.type,nt.key,nt.props,null,Q.mode,mt),ja(V,nt),V.return=Q,V)}function J(Q,V,nt,mt){return V===null||V.tag!==4||V.stateNode.containerInfo!==nt.containerInfo||V.stateNode.implementation!==nt.implementation?(V=Sf(nt,Q.mode,mt),V.return=Q,V):(V=u(V,nt.children||[]),V.return=Q,V)}function ot(Q,V,nt,mt,Vt){return V===null||V.tag!==7?(V=Us(nt,Q.mode,mt,Vt),V.return=Q,V):(V=u(V,nt),V.return=Q,V)}function gt(Q,V,nt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=vf(""+V,Q.mode,nt),V.return=Q,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case N:return nt=Zl(V.type,V.key,V.props,null,Q.mode,nt),ja(nt,V),nt.return=Q,nt;case R:return V=Sf(V,Q.mode,nt),V.return=Q,V;case pt:return V=Bs(V),gt(Q,V,nt)}if(Tt(V)||at(V))return V=Us(V,Q.mode,nt,null),V.return=Q,V;if(typeof V.then=="function")return gt(Q,su(V),nt);if(V.$$typeof===G)return gt(Q,eu(Q,V),nt);ru(Q,V)}return null}function K(Q,V,nt,mt){var Vt=V!==null?V.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Vt!==null?null:E(Q,V,""+nt,mt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case N:return nt.key===Vt?O(Q,V,nt,mt):null;case R:return nt.key===Vt?J(Q,V,nt,mt):null;case pt:return nt=Bs(nt),K(Q,V,nt,mt)}if(Tt(nt)||at(nt))return Vt!==null?null:ot(Q,V,nt,mt,null);if(typeof nt.then=="function")return K(Q,V,su(nt),mt);if(nt.$$typeof===G)return K(Q,V,eu(Q,nt),mt);ru(Q,nt)}return null}function it(Q,V,nt,mt,Vt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Q=Q.get(nt)||null,E(V,Q,""+mt,Vt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case N:return Q=Q.get(mt.key===null?nt:mt.key)||null,O(V,Q,mt,Vt);case R:return Q=Q.get(mt.key===null?nt:mt.key)||null,J(V,Q,mt,Vt);case pt:return mt=Bs(mt),it(Q,V,nt,mt,Vt)}if(Tt(mt)||at(mt))return Q=Q.get(nt)||null,ot(V,Q,mt,Vt,null);if(typeof mt.then=="function")return it(Q,V,nt,su(mt),Vt);if(mt.$$typeof===G)return it(Q,V,nt,eu(V,mt),Vt);ru(V,mt)}return null}function Nt(Q,V,nt,mt){for(var Vt=null,Ce=null,Qt=V,ae=V=0,pn=null;Qt!==null&&ae<nt.length;ae++){Qt.index>ae?(pn=Qt,Qt=null):pn=Qt.sibling;var Ue=K(Q,Qt,nt[ae],mt);if(Ue===null){Qt===null&&(Qt=pn);break}t&&Qt&&Ue.alternate===null&&n(Q,Qt),V=f(Ue,V,ae),Ce===null?Vt=Ue:Ce.sibling=Ue,Ce=Ue,Qt=pn}if(ae===nt.length)return a(Q,Qt),ve&&da(Q,ae),Vt;if(Qt===null){for(;ae<nt.length;ae++)Qt=gt(Q,nt[ae],mt),Qt!==null&&(V=f(Qt,V,ae),Ce===null?Vt=Qt:Ce.sibling=Qt,Ce=Qt);return ve&&da(Q,ae),Vt}for(Qt=r(Qt);ae<nt.length;ae++)pn=it(Qt,Q,ae,nt[ae],mt),pn!==null&&(t&&(Ue=pn.alternate,Ue!==null&&Qt.delete(Ue.key===null?ae:Ue.key)),V=f(pn,V,ae),Ce===null?Vt=pn:Ce.sibling=pn,Ce=pn);return t&&Qt.forEach(function(ds){return n(Q,ds)}),ve&&da(Q,ae),Vt}function Yt(Q,V,nt,mt){if(nt==null)throw Error(s(151));for(var Vt=null,Ce=null,Qt=V,ae=V=0,pn=null,Ue=nt.next();Qt!==null&&!Ue.done;ae++,Ue=nt.next()){Qt.index>ae?(pn=Qt,Qt=null):pn=Qt.sibling;var ds=K(Q,Qt,Ue.value,mt);if(ds===null){Qt===null&&(Qt=pn);break}t&&Qt&&ds.alternate===null&&n(Q,Qt),V=f(ds,V,ae),Ce===null?Vt=ds:Ce.sibling=ds,Ce=ds,Qt=pn}if(Ue.done)return a(Q,Qt),ve&&da(Q,ae),Vt;if(Qt===null){for(;!Ue.done;ae++,Ue=nt.next())Ue=gt(Q,Ue.value,mt),Ue!==null&&(V=f(Ue,V,ae),Ce===null?Vt=Ue:Ce.sibling=Ue,Ce=Ue);return ve&&da(Q,ae),Vt}for(Qt=r(Qt);!Ue.done;ae++,Ue=nt.next())Ue=it(Qt,Q,ae,Ue.value,mt),Ue!==null&&(t&&(pn=Ue.alternate,pn!==null&&Qt.delete(pn.key===null?ae:pn.key)),V=f(Ue,V,ae),Ce===null?Vt=Ue:Ce.sibling=Ue,Ce=Ue);return t&&Qt.forEach(function(aE){return n(Q,aE)}),ve&&da(Q,ae),Vt}function de(Q,V,nt,mt){if(typeof nt=="object"&&nt!==null&&nt.type===F&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case N:t:{for(var Vt=nt.key;V!==null;){if(V.key===Vt){if(Vt=nt.type,Vt===F){if(V.tag===7){a(Q,V.sibling),mt=u(V,nt.props.children),ja(mt,nt),mt.return=Q,Q=mt;break t}}else if(V.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===pt&&Bs(Vt)===V.type){a(Q,V.sibling),mt=u(V,nt.props),ja(mt,nt),mt.return=Q,Q=mt;break t}a(Q,V);break}else n(Q,V);V=V.sibling}nt.type===F?(mt=Us(nt.props.children,Q.mode,mt,nt.key),ja(mt,nt),mt.return=Q,Q=mt):(mt=Zl(nt.type,nt.key,nt.props,null,Q.mode,mt),ja(mt,nt),mt.return=Q,Q=mt)}return _(Q);case R:t:{for(Vt=nt.key;V!==null;){if(V.key===Vt)if(V.tag===4&&V.stateNode.containerInfo===nt.containerInfo&&V.stateNode.implementation===nt.implementation){a(Q,V.sibling),mt=u(V,nt.children||[]),mt.return=Q,Q=mt;break t}else{a(Q,V);break}else n(Q,V);V=V.sibling}mt=Sf(nt,Q.mode,mt),mt.return=Q,Q=mt}return _(Q);case pt:return nt=Bs(nt),de(Q,V,nt,mt)}if(Tt(nt))return Nt(Q,V,nt,mt);if(at(nt)){if(Vt=at(nt),typeof Vt!="function")throw Error(s(150));return nt=Vt.call(nt),Yt(Q,V,nt,mt)}if(typeof nt.then=="function")return de(Q,V,su(nt),mt);if(nt.$$typeof===G)return de(Q,V,eu(Q,nt),mt);ru(Q,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,V!==null&&V.tag===6?(a(Q,V.sibling),mt=u(V,nt),mt.return=Q,Q=mt):(a(Q,V),mt=vf(nt,Q.mode,mt),mt.return=Q,Q=mt),_(Q)):a(Q,V)}return function(Q,V,nt,mt){try{Vo=0;var Vt=de(Q,V,nt,mt);return Mr=null,Vt}catch(Qt){if(Qt===xr||Qt===iu)throw Qt;var Ce=Kn(29,Qt,null,Q.mode);return Ce.lanes=mt,Ce.return=Q,Ce}finally{}}}var Hs=pg(!0),mg=pg(!1),Za=!1;function wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ka(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Qa(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(ze&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=jl(t),Jm(t,null,a),n}return Wl(t,r,n,a),jl(t)}function Xo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,w(t,a)}}function Uf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Nf=!1;function ko(){if(Nf){var t=yr;if(t!==null)throw t}}function qo(t,n,a,r){Nf=!1;var u=t.updateQueue;Za=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var O=E,J=O.next;O.next=null,_===null?f=J:_.next=J,_=O;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,E=ot.lastBaseUpdate,E!==_&&(E===null?ot.firstBaseUpdate=J:E.next=J,ot.lastBaseUpdate=O))}if(f!==null){var gt=u.baseState;_=0,ot=J=O=null,E=f;do{var K=E.lane&-536870913,it=K!==E.lane;if(it?(Re&K)===K:(r&K)===K){K!==0&&K===zs&&(Nf=!0),ot!==null&&(ot=ot.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Nt=t,Yt=E;K=n;var de=a;switch(Yt.tag){case 1:if(Nt=Yt.payload,typeof Nt=="function"){gt=Nt.call(de,gt,K);break t}gt=Nt;break t;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=Yt.payload,K=typeof Nt=="function"?Nt.call(de,gt,K):Nt,K==null)break t;gt=L({},gt,K);break t;case 2:Za=!0}}K=E.callback,K!==null&&(t.flags|=64,it&&(t.flags|=8192),it=u.callbacks,it===null?u.callbacks=[K]:it.push(K))}else it={lane:K,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ot===null?(J=ot=it,O=gt):ot=ot.next=it,_|=K;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;it=E,E=it.next,it.next=null,u.lastBaseUpdate=it,u.shared.pending=null}}while(!0);ot===null&&(O=gt),u.baseState=O,u.firstBaseUpdate=J,u.lastBaseUpdate=ot,f===null&&(u.shared.lanes=0),as|=_,t.lanes=_,t.memoizedState=gt}}function gg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function _g(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)gg(a[t],n)}var Ja=te(null),ou=te(0);function vg(t,n){t=ya,Ct(ou,t),Ct(Ja,n),ya=t|n.baseLanes}function Lf(){Ct(ou,ya),Ct(Ja,Ja.current)}function Of(){ya=ou.current,Wt(Ja),Wt(ou)}var Nn=te(null),Hn=null;function $a(t){var n=t.alternate;Ct(Ln,Ln.current&1),Ct(Nn,t),Hn===null&&(n===null||Ja.current!==null||n.memoizedState!==null)&&(Hn=t)}function Pf(t){Ct(Ln,Ln.current),Ct(Nn,t),Hn===null&&(Hn=t)}function Sg(t){t.tag===22?(Ct(Ln,Ln.current),Ct(Nn,t),Hn===null&&(Hn=t)):ts()}function ts(){Ct(Ln,Ln.current),Ct(Nn,Nn.current)}function ri(t){Wt(Nn),Hn===t&&(Hn=null),Wt(Ln)}var Ln=te(0);function Yo(t,n){Ct(Nn,Nn.current),Ct(Ln,n)}function zf(t){Wt(Ln),Wt(Nn),Hn===t&&(Hn=null)}function lu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ad(a)||sd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ga=0,he=null,Xe=null,hn=null,uu=!1,Er=!1,Gs=!1,cu=0,Wo=0,Tr=null,bx=0;function sn(){throw Error(s(321))}function If(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!si(t[a],n[a]))return!1;return!0}function Bf(t,n,a,r,u,f){return ga=f,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,xt.H=t===null||t.memoizedState===null?n0:i0,Gs=!1,f=a(r,u),Gs=!1,Er&&(f=xg(n,a,r,u)),yg(t),f}function yg(t){xt.H=_u;var n=Xe!==null&&Xe.next!==null;if(ga=0,hn=Xe=he=null,uu=!1,Wo=0,Tr=null,n)throw Error(s(300));t===null||dn||(t=t.dependencies,t!==null&&tu(t)&&(dn=!0))}function xg(t,n,a,r){he=t;var u=0;do{if(Er&&(Tr=null),Wo=0,Er=!1,25<=u)throw Error(s(301));if(u+=1,hn=Xe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}xt.H=Lx,f=n(a,r)}while(Er);return f}function Ax(){var t=xt.H,n=t.useState()[0];return n=typeof n.then=="function"?jo(n):n,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(he.flags|=1024),n}function Ff(){var t=cu!==0;return cu=0,t}function Hf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Gf(t){if(uu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}uu=!1}ga=0,hn=Xe=he=null,Er=!1,Wo=cu=0,Tr=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?he.memoizedState=hn=t:hn=hn.next=t,hn}function on(){if(Xe===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var n=hn===null?he.memoizedState:hn.next;if(n!==null)hn=n,Xe=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},hn===null?he.memoizedState=hn=t:hn=hn.next=t}return hn}function fu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(t){var n=Wo;return Wo+=1,Tr===null&&(Tr=[]),t=fg(Tr,t,n),n=he,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,xt.H=n===null||n.memoizedState===null?n0:i0),t}function hu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return jo(t);if(t.$$typeof===W)return;if(t.$$typeof===G)return Un(t)}throw Error(s(438,String(t)))}function Vf(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=he.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=fu(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=jt;return n.index++,a}function _a(t,n){return typeof n=="function"?n(t):n}function du(t){var n=on();return Xf(n,Xe,t)}function Xf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var E=_=null,O=null,J=n,ot=!1;do{var gt=J.lane&-536870913;if(gt!==J.lane?(Re&gt)===gt:(ga&gt)===gt){var K=J.revertLane;if(K===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),gt===zs&&(ot=!0);else if((ga&K)===K){J=J.next,K===zs&&(ot=!0);continue}else gt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},O===null?(E=O=gt,_=f):O=O.next=gt,he.lanes|=K,as|=K;gt=J.action,Gs&&a(f,gt),f=J.hasEagerState?J.eagerState:a(f,gt)}else K={lane:gt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},O===null?(E=O=K,_=f):O=O.next=K,he.lanes|=gt,as|=gt;J=J.next}while(J!==null&&J!==n);if(O===null?_=f:O.next=E,!si(f,t.memoizedState)&&(dn=!0,ot&&(a=yr,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=O,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function kf(t){var n=on(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);si(f,n.memoizedState)||(dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Mg(t,n,a){var r=he,u=on(),f=ve;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!si((Xe||u).memoizedState,a);if(_&&(u.memoizedState=a,dn=!0),u=u.queue,Wf(bg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||_||hn!==null&&(hn.memoizedState.tag&1)!==0,br(t?9:8,{destroy:void 0},Tg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,We===null)throw Error(s(349));f||(ga&127)!==0||Eg(r,n,a)}return a}function Eg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=fu(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Tg(t,n,a,r){n.value=a,n.getSnapshot=r,Ag(n)&&Rg(t)}function bg(t,n,a){return a(function(){Ag(n)&&Rg(t)})}function Ag(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!si(t,a)}catch{return!0}}function Rg(t){var n=Ds(t,2);n!==null&&ti(n,t,2)}function qf(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Gs){En(!0);try{a()}finally{En(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:t},n}function Cg(t,n,a,r){return t.baseState=a,Xf(t,Xe,typeof r=="function"?r:_a)}function Rx(t,n,a,r,u){if(gu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};xt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,wg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function wg(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=xt.T,_={};_.types=f!==null?f.types:null,xt.T=_;try{var E=a(u,r),O=xt.S;O!==null&&O(_,E),Dg(t,n,E)}catch(J){Yf(t,n,J)}finally{f!==null&&_.types!==null&&(f.types=_.types),xt.T=f}}else try{f=a(u,r),Dg(t,n,f)}catch(J){Yf(t,n,J)}}function Dg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Ug(t,n,r)},function(r){return Yf(t,n,r)}):Ug(t,n,a)}function Ug(t,n,a){n.status="fulfilled",n.value=a,Ng(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,wg(t,a)))}function Yf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Ng(n),n=n.next;while(n!==r)}t.action=null}function Ng(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Lg(t,n){return n}function Og(t,n){if(ve){var a=We.formState;if(a!==null){t:{var r=he;if(ve){if(Ze){e:{for(var u=Ze,f=yi;u.nodeType!==8;){if(!f){u=null;break e}if(u=Mi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ze=Mi(u.nextSibling),r=u.data==="F!";break t}}Ya(r)}r=!1}r&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Lg,lastRenderedState:n},a.queue=r,a=$g.bind(null,he,r),r.dispatch=a,r=qf(!1),f=Jf.bind(null,he,!1,r.queue),r=qn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=Rx.bind(null,he,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function Pg(t){var n=on();return zg(n,Xe,t)}function zg(t,n,a){if(n=Xf(t,n,Lg)[0],t=du(_a)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=jo(n)}catch(_){throw _===xr?iu:_}else r=n;n=on();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(he.flags|=2048,br(9,{destroy:void 0},Cx.bind(null,u,a),null)),[r,f,t]}function Cx(t,n){t.action=n}function Ig(t){var n=on(),a=Xe;if(a!==null)return zg(n,a,t);on(),n=n.memoizedState,a=on();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function br(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=he.updateQueue,n===null&&(n=fu(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Bg(){return on().memoizedState}function pu(t,n,a,r){var u=qn();he.flags|=t,u.memoizedState=br(1|n,{destroy:void 0},a,r===void 0?null:r)}function mu(t,n,a,r){var u=on();r=r===void 0?null:r;var f=u.memoizedState.inst;Xe!==null&&r!==null&&If(r,Xe.memoizedState.deps)?u.memoizedState=br(n,f,a,r):(he.flags|=t,u.memoizedState=br(1|n,f,a,r))}function Fg(t,n){pu(8390656,8,t,n)}function Wf(t,n){mu(2048,8,t,n)}function wx(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=fu(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Hg(t){var n=on().memoizedState;return wx({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Gg(t,n){return mu(4,2,t,n)}function Vg(t,n){return mu(4,4,t,n)}function Xg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function kg(t,n,a){a=a!=null?a.concat([t]):null,mu(4,4,Xg.bind(null,n,t),a)}function jf(){}function qg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&If(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Yg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&If(n,r[1]))return r[0];if(r=t(),Gs){En(!0);try{t()}finally{En(!1)}}return a.memoizedState=[r,n],r}function Zf(t,n,a){return a===void 0||(ga&1073741824)!==0&&(Re&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=n_(),he.lanes|=t,as|=t,a)}function Wg(t,n,a,r){return si(a,n)?a:Ja.current!==null?(t=Zf(t,a,r),si(t,n)||(dn=!0),t):(ga&106)===0||(ga&1073741824)!==0&&(Re&261930)===0?(dn=!0,t.memoizedState=a):(t=n_(),he.lanes|=t,as|=t,n)}function jg(t,n,a,r,u){var f=Rt.p;Rt.p=f!==0&&8>f?f:8;var _=xt.T,E={};E.types=_!==null?_.types:null,xt.T=E,Jf(t,!1,n,a);try{var O=u(),J=xt.S;if(J!==null&&J(E,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var ot=Tx(O,r);Zo(t,n,ot,ci(t))}else Zo(t,n,r,ci(t))}catch(gt){Zo(t,n,{then:function(){},status:"rejected",reason:gt},ci())}finally{Rt.p=f,_!==null&&E.types!==null&&(_.types=E.types),xt.T=_}}function Dx(){}function Kf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=Zg(t).queue;jg(t,u,n,qt,a===null?Dx:function(){return Kg(t),a(r)})}function Zg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:qt,baseState:qt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:qt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Kg(t){var n=Zg(t);n.next===null&&(n=t.alternate.memoizedState),Zo(t,n.next.queue,{},ci())}function Qf(){return Un(kr)}function Qg(){return on().memoizedState}function Jg(){return on().memoizedState}function Ux(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ci();t=Ka(a);var r=Qa(n,t,a);r!==null&&(ti(r,n,a),Xo(r,n,a)),n={cache:bf()},t.payload=n;return}n=n.return}}function Nx(t,n,a){var r=ci();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gu(t)?t0(n,a):(a=gf(t,n,a,r),a!==null&&(ti(a,t,r),e0(a,n,r)))}function $g(t,n,a){var r=ci();Zo(t,n,a,r)}function Zo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gu(t))t0(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,E=f(_,a);if(u.hasEagerState=!0,u.eagerState=E,si(E,_))return Wl(t,n,u,0),We===null&&Yl(),!1}catch{}finally{}if(a=gf(t,n,u,r),a!==null)return ti(a,t,r),e0(a,n,r),!0}return!1}function Jf(t,n,a,r){if(r={lane:2,revertLane:Vh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},gu(t)){if(n)throw Error(s(479))}else n=gf(t,a,r,2),n!==null&&ti(n,t,2)}function gu(t){var n=t.alternate;return t===he||n!==null&&n===he}function t0(t,n){Er=uu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function e0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,w(t,a)}}var _u={readContext:Un,use:hu,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},n0={readContext:Un,use:hu,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:Un,useEffect:Fg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,pu(4194308,4,Xg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return pu(4194308,4,t,n)},useInsertionEffect:function(t,n){pu(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var r=t();if(Gs){En(!0);try{t()}finally{En(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=qn();if(a!==void 0){var u=a(n);if(Gs){En(!0);try{a(n)}finally{En(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=Nx.bind(null,he,t),[r.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=qf(t);var n=t.queue,a=$g.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:jf,useDeferredValue:function(t,n){var a=qn();return Zf(a,t,n)},useTransition:function(){var t=qf(!1);return t=jg.bind(null,he,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=he,u=qn();if(ve){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),We===null)throw Error(s(349));(Re&127)!==0||Eg(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Fg(bg.bind(null,r,f,t),[t]),r.flags|=2048,br(9,{destroy:void 0},Tg.bind(null,r,f,a,n),null),a},useId:function(){var t=qn(),n=We.identifierPrefix;if(ve){var a=Wi,r=Yi;a=(r&~(1<<32-Bn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=bx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Qf,useFormState:Og,useActionState:Og,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Jf.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:Vf,useCacheRefresh:function(){return qn().memoizedState=Ux.bind(null,he)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},i0={readContext:Un,use:hu,useCallback:qg,useContext:Un,useEffect:Wf,useImperativeHandle:kg,useInsertionEffect:Gg,useLayoutEffect:Vg,useMemo:Yg,useReducer:du,useRef:Bg,useState:function(){return du(_a)},useDebugValue:jf,useDeferredValue:function(t,n){var a=on();return Wg(a,Xe.memoizedState,t,n)},useTransition:function(){var t=du(_a)[0],n=on().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:Mg,useId:Qg,useHostTransitionStatus:Qf,useFormState:Pg,useActionState:Pg,useOptimistic:function(t,n){var a=on();return Cg(a,Xe,t,n)},useMemoCache:Vf,useCacheRefresh:Jg,useEffectEvent:Hg},Lx={readContext:Un,use:hu,useCallback:qg,useContext:Un,useEffect:Wf,useImperativeHandle:kg,useInsertionEffect:Gg,useLayoutEffect:Vg,useMemo:Yg,useReducer:kf,useRef:Bg,useState:function(){return kf(_a)},useDebugValue:jf,useDeferredValue:function(t,n){var a=on();return Xe===null?Zf(a,t,n):Wg(a,Xe.memoizedState,t,n)},useTransition:function(){var t=kf(_a)[0],n=on().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:Mg,useId:Qg,useHostTransitionStatus:Qf,useFormState:Ig,useActionState:Ig,useOptimistic:function(t,n){var a=on();return Xe!==null?Cg(a,Xe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Vf,useCacheRefresh:Jg,useEffectEvent:Hg};function $f(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var th={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ci(),u=Ka(r);u.payload=n,a!=null&&(u.callback=a),n=Qa(t,u,r),n!==null&&(ti(n,t,r),Xo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ci(),u=Ka(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Qa(t,u,r),n!==null&&(ti(n,t,r),Xo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ci(),r=Ka(a);r.tag=2,n!=null&&(r.callback=n),n=Qa(t,r,a),n!==null&&(ti(n,t,a),Xo(n,t,a))}};function a0(t,n,a,r,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!Po(a,r)||!Po(u,f):!0}function s0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&th.enqueueReplaceState(n,n.state,null)}function Vs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function r0(t){ql(t)}function o0(t){console.error(t)}function l0(t){ql(t)}function vu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function u0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function eh(t,n,a){return a=Ka(a),a.tag=3,a.payload={element:null},a.callback=function(){vu(t,n)},a}function c0(t){return t=Ka(t),t.tag=3,t}function f0(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){u0(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){u0(n,a,r),typeof u!="function"&&(ss===null?ss=new Set([this]):ss.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function Ox(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Os(n,a,u,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Hn===null?Fu():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===au?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Fh(t,r,u)),!1;case 22:return a.flags|=65536,r===au?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Fh(t,r,u)),!1}throw Error(s(435,a.tag))}return Fh(t,r,u),Fu(),!1}if(ve)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==xf&&(t=Error(s(422),{cause:r}),Bo(_i(t,a)))):(r!==xf&&(n=Error(s(423),{cause:r}),Bo(_i(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=_i(r,a),u=eh(t.stateNode,r,u),Uf(t,u),rn!==4&&(rn=2)),!1;var f=Error(s(520),{cause:r});if(f=_i(f,a),il===null?il=[f]:il.push(f),rn!==4&&(rn=2),n===null)return!0;r=_i(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=eh(a.stateNode,r,t),Uf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ss===null||!ss.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=c0(u),f0(u,t,a,r),Uf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var nh=Error(s(461)),dn=!1;function _n(t,n,a,r){n.child=t===null?mg(n,null,a,r):Hs(n,t.child,a,r)}function h0(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var E in r)E!=="ref"&&(_[E]=r[E])}else _=r;return Ps(n),r=Bf(t,n,a,_,f,u),E=Ff(),t!==null&&!dn?(Hf(t,n,u),va(t,n,u)):(ve&&E&&Ql(n),n.flags|=1,_n(t,n,r,u),n.child)}function d0(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!_f(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,p0(t,n,f,r,u)):(t=Zl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!ch(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Po,a(_,r)&&t.ref===n.ref)return va(t,n,u)}return n.flags|=1,t=ha(f,r),t.ref=n.ref,t.return=n,n.child=t}function p0(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(Po(f,r)&&t.ref===n.ref)if(dn=!1,n.pendingProps=r=f,ch(t,u))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,va(t,n,u)}return ih(t,n,a,r,u)}function m0(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return g0(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&nu(n,f!==null?f.cachePool:null),f!==null?vg(n,f):Lf(),Sg(n);else return r=n.lanes=536870912,g0(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(nu(n,f.cachePool),vg(n,f),ts(),n.memoizedState=null):(t!==null&&nu(n,null),Lf(),ts());return _n(t,n,u,a),n.child}function Ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function g0(t,n,a,r,u){var f=Rf();return f=f===null?null:{parent:fn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&nu(n,null),Lf(),Sg(n),t!==null&&Os(t,n,r,!0),n.childLanes=u,null}function Su(t,n){return n=yu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function _0(t,n,a){return Hs(n,t.child,null,a),t=Su(n,n.pendingProps),t.flags|=2,ri(n),n.memoizedState=null,t}function Px(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(r.mode==="hidden")return t=Su(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ko(null,t);if(Pf(n),(t=Ze)?(t=X_(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Yi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=tg(t),a.return=n,n.child=a,bn=n,Ze=null)):t=null,t===null)throw Ya(n);return n.lanes=536870912,null}return Su(n,r)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Pf(n),u)if(n.flags&256)n.flags&=-257,n=_0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(dn||Os(t,n,a,!1),u=(a&t.childLanes)!==0,dn||u){if(Ja.current===null){if(r=We,r!==null&&(_=$(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Ds(t,_),ti(r,t,_),nh;Fu()}n=_0(t,n,a)}else t=f.treeContext,Ze=Mi(_.nextSibling),bn=n,ve=!0,qa=null,yi=!1,t!==null&&ig(n,t),n=Su(n,r),n.flags|=134221824;return n}return t=ha(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ar(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ih(t,n,a,r,u){return Ps(n),a=Bf(t,n,a,r,void 0,u),r=Ff(),t!==null&&!dn?(Hf(t,n,u),va(t,n,u)):(ve&&r&&Ql(n),n.flags|=1,_n(t,n,a,u),n.child)}function v0(t,n,a,r,u,f){return Ps(n),n.updateQueue=null,a=xg(n,r,a,u),yg(t),r=Ff(),t!==null&&!dn?(Hf(t,n,f),va(t,n,f)):(ve&&r&&Ql(n),n.flags|=1,_n(t,n,a,f),n.child)}function S0(t,n,a,r,u){if(Ps(n),n.stateNode===null){var f=gr,_=a.contextType;typeof _=="object"&&_!==null&&(f=Un(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=th,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},wf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Un(_):gr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&($f(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&th.enqueueReplaceState(f,f.state,null),qo(n,r,f,u),ko(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var E=n.memoizedProps,O=Vs(a,E);f.props=O;var J=f.context,ot=a.contextType;_=gr,typeof ot=="object"&&ot!==null&&(_=Un(ot));var gt=a.getDerivedStateFromProps;ot=typeof gt=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ot||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||J!==_)&&s0(n,f,r,_),Za=!1;var K=n.memoizedState;f.state=K,qo(n,r,f,u),ko(),J=n.memoizedState,E||K!==J||Za?(typeof gt=="function"&&($f(n,a,gt,r),J=n.memoizedState),(O=Za||a0(n,a,O,r,K,J,_))?(ot||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=J),f.props=r,f.state=J,f.context=_,r=O):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Df(t,n),_=n.memoizedProps,ot=Vs(a,_),f.props=ot,gt=n.pendingProps,K=f.context,J=a.contextType,O=gr,typeof J=="object"&&J!==null&&(O=Un(J)),E=a.getDerivedStateFromProps,(J=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==gt||K!==O)&&s0(n,f,r,O),Za=!1,K=n.memoizedState,f.state=K,qo(n,r,f,u),ko();var it=n.memoizedState;_!==gt||K!==it||Za||t!==null&&t.dependencies!==null&&tu(t.dependencies)?(typeof E=="function"&&($f(n,a,E,r),it=n.memoizedState),(ot=Za||a0(n,a,ot,r,K,it,O)||t!==null&&t.dependencies!==null&&tu(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,it,O),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,it,O)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),f.props=r,f.state=it,f.context=O,r=ot):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Ar(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Hs(n,t.child,null,u),n.child=Hs(n,null,a,u)):_n(t,n,a,u),n.memoizedState=f.state,t=n.child):t=va(t,n,u),t}function y0(t,n,a,r){return Ns(),n.flags|=256,_n(t,n,a,r),n.child}var ah={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sh(t){return{baseLanes:t,cachePool:ug()}}function rh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ui),t}function x0(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(Ln.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(u?$a(n):ts(),(t=Ze)?(t=X_(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Yi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=tg(t),a.return=n,n.child=a,bn=n,Ze=null)):t=null,t===null)throw Ya(n);return sd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(ts(),u=n.mode,f=yu({mode:"hidden",children:f},u),r=Us(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=sh(a),r.childLanes=rh(t,_,a),n.memoizedState=ah,Ko(null,r)):($a(n),oh(n,f))}var E=t.memoizedState;if(E!==null){var O=E.dehydrated;if(O!==null)return zx(t,n,f,_,r,O,E,a)}return u?(ts(),u=r.fallback,f=n.mode,E=t.child,O=E.sibling,r=ha(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,O!==null?u=ha(O,u):(u=Us(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Ko(null,r),r=n.child,u=t.child.memoizedState,u===null?u=sh(a):(f=u.cachePool,f!==null?(E=fn._currentValue,f=f.parent!==E?{parent:E,pool:E}:f):f=ug(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=rh(t,_,a),n.memoizedState=ah,Ko(t.child,r)):($a(n),a=t.child,t=a.sibling,a=ha(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function oh(t,n){return n=yu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function yu(t,n){return t=Kn(22,t,null,n),t.lanes=0,t}function xu(t,n,a){return Hs(n,t.child,null,a),t=oh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function zx(t,n,a,r,u,f,_,E){if(a)return n.flags&256?($a(n),n.flags&=-257,xu(t,n,E)):n.memoizedState!==null?(ts(),n.child=t.child,n.flags|=128,null):(ts(),f=u.fallback,_=n.mode,u=yu({mode:"visible",children:u.children},_),f=Us(f,_,E,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Hs(n,t.child,null,E),u=n.child,u.memoizedState=sh(E),u.childLanes=rh(t,r,E),n.memoizedState=ah,Ko(null,u));if($a(n),sd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var O=r.dgst;return r=O,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Bo({value:u,source:null,stack:null})),xu(t,n,E)}if(dn||Os(t,n,E,!1),r=(E&t.childLanes)!==0,dn||r){if(Ja.current!==null)return xu(t,n,E);if(r=We,r!==null&&(u=$(r,E),u!==0&&u!==_.retryLane))throw _.retryLane=u,Ds(t,u),ti(r,t,u),nh;return ad(f)||Fu(),xu(t,n,E)}return ad(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ze=Mi(f.nextSibling),bn=n,ve=!0,qa=null,yi=!1,t!==null&&ig(n,t),n=oh(n,u.children),n.flags|=134221824,n)}function M0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),$l(t.return,n,a)}function E0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&lu(a)===null&&(n=t),t=t.sibling}return n}function Mu(t,n,a,r,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function lh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function uh(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=Ln.current;if(n.flags&128)return Yo(n,_),null;var E=(_&2)!==0;if(E?(_=_&1|2,n.flags|=128):_&=1,Yo(n,_),u==="backwards"&&t!==null?(lh(t),_n(t,n,r,a),lh(t)):_n(t,n,r,a),r=ve?Io:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&M0(t,a,n);else if(t.tag===19)M0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=E0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,lh(n)),Mu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&lu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Mu(n,!0,a,null,f,r);break;case"together":Mu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=E0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Mu(n,!1,u,a,f,r)}return n.child}function T0(t,n,a){var r=n.pendingProps;return Wa(n,n.type,r.value),_n(t,n,r.children,a),n.child}function va(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),as|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Os(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ha(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ha(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ch(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&tu(t)))}function Ix(t,n,a){switch(n.tag){case 3:rt(n,n.stateNode.containerInfo),Wa(n,fn,t.memoizedState.cache),Ns();break;case 27:case 5:Mt(n);break;case 4:rt(n,n.stateNode.containerInfo);break;case 10:Wa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Pf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return $a(n),n.flags|=128,null;r=Os(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?x0(t,n,a):($a(n),t=va(t,n,a),t!==null?t.sibling:null)}$a(n);break;case 19:if(n.flags&128)return uh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Os(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return uh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Yo(n,Ln.current),r)break;return null;case 22:return n.lanes=0,m0(t,n,a,n.pendingProps);case 24:Wa(n,fn,t.memoizedState.cache)}return va(t,n,a)}function b0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!ch(t,a)&&(n.flags&128)===0)return dn=!1,Ix(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,ve&&(n.flags&1048576)!==0&&ng(n,Io,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Bs(n.elementType),n.type=t,typeof t=="function")_f(t)?(r=Vs(t,r),n.tag=1,n=S0(null,n,t,r,a)):(n.tag=0,n=ih(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===B){n.tag=11,n=h0(null,n,t,r,a);break t}else if(u===ht){n.tag=14,n=d0(null,n,t,r,a);break t}else if(u===G){n.tag=10,n.type=t,n=T0(null,n,a);break t}}throw n=wt(t)||t,Error(s(306,n,""))}}return n;case 0:return ih(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Vs(r,n.pendingProps),S0(t,n,r,u,a);case 3:t:{if(rt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Df(t,n),qo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Wa(n,fn,r),r!==f.cache&&Tf(n,[fn],a,!0),ko(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=y0(t,n,r,a);break t}else if(r!==u){u=_i(Error(s(424)),n),Bo(u),n=y0(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ze=Mi(t.firstChild),bn=n,ve=!0,qa=null,yi=!0,a=mg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ns(),r===u){n=va(t,n,a);break t}_n(t,n,r,a)}n=n.child}return n;case 26:return Ar(t,n),t===null?(a=K_(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(n.stateNode=w_(n.type,n.pendingProps,U.current,n)):n.memoizedState=K_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Mt(n),t===null&&ve&&(r=n.stateNode=Y_(n.type,n.pendingProps,U.current),bn=n,yi=!0,u=Ze,ls(n.type)?(rd=u,Ze=Mi(r.firstChild)):Ze=u),_n(t,n,n.pendingProps.children,a),Ar(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((u=r=Ze)&&(r=UM(r,n.type,n.pendingProps,yi),r!==null?(n.stateNode=r,bn=n,Ze=Mi(r.firstChild),yi=!1,u=!0):u=!1),u||Ya(n)),Mt(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,r=f.children,Qh(u,f)?r=null:_!==null&&Qh(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Bf(t,n,Ax,null,null,a),kr._currentValue=u),Ar(t,n),_n(t,n,r,a),n.child;case 6:return t===null&&ve&&((t=a=Ze)&&(a=NM(a,n.pendingProps,yi),a!==null?(n.stateNode=a,bn=n,Ze=null,t=!0):t=!1),t||Ya(n)),null;case 13:return x0(t,n,a);case 4:return rt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Hs(n,null,r,a):_n(t,n,r,a),n.child;case 11:return h0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Ar(t,n),_n(t,n,r,a),n.child;case 8:return _n(t,n,n.pendingProps.children,a),n.child;case 12:return _n(t,n,n.pendingProps.children,a),n.child;case 10:return T0(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Ps(n),u=Un(u),r=r(u),n.flags|=1,_n(t,n,r,a),n.child;case 14:return d0(t,n,n.type,n.pendingProps,a);case 15:return p0(t,n,n.type,n.pendingProps,a);case 19:return uh(t,n,a);case 31:return Px(t,n,a);case 22:return m0(t,n,a,n.pendingProps);case 24:return Ps(n),r=Un(fn),t===null?(u=Rf(),u===null&&(u=We,f=bf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},wf(n),Wa(n,fn,u)):((t.lanes&a)!==0&&(Df(t,n),qo(n,null,null,a),ko()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Wa(n,fn,r)):(r=f.cache,Wa(n,fn,r),r!==u.cache&&Tf(n,[fn],a,!0))),_n(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&Ql(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Ar(t,n),_n(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Sa(t){t.flags|=4}function fh(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?tv(n,r):tv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(r_())t.flags|=8192;else throw Fs=au,Cf}else t.flags&=-16777217}function A0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!ev(n))if(r_())t.flags|=8192;else throw Fs=au,Cf}function Eu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ol():536870912,t.lanes|=n,Ur|=n)}function Qo(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ke(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Bx(t,n,a){var r=n.pendingProps;switch(yf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ma(fn),vt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Sr(n)?Sa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Mf())),Ke(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Sa(n),f!==null?(Ke(n),A0(n,f)):(Ke(n),fh(n,u,null,r,a))):f?f!==t.memoizedState?(Sa(n),Ke(n),A0(n,f)):(Ke(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Sa(n),Ke(n),fh(n,u,t,r,a)),null;case 27:if(_t(n),a=U.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Sa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),n.subtreeFlags&=-33554433,null}t=re.current,Sr(n)?ag(n):(t=Y_(u,r,a),n.stateNode=t,Sa(n))}return Ke(n),n.subtreeFlags&=-33554433,null;case 5:if(_t(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Sa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),n.subtreeFlags&=-33554433,null}if(f=re.current,Sr(n))ag(n);else{var _=ll(U.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[Dt]=n,f[Ot]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Pn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Sa(n)}}return Ke(n),n.subtreeFlags&=-33554433,fh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Sa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=U.current,Sr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=bn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Dt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||b_(t.nodeValue,a)),t||Ya(n,!0)}else t=ll(t).createTextNode(r),t[Dt]=n,n.stateNode=t}return Ke(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Sr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Dt]=n}else Ns(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),t=!1}else a=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ri(n),n):(ri(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ke(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Sr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Dt]=n}else Ns(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),u=!1}else u=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ri(n),n):(ri(n),null)}return ri(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Eu(n,n.updateQueue),Ke(n),null);case 4:return vt(),t===null&&Yh(n.stateNode.containerInfo),n.flags|=67108864,Ke(n),null;case 10:return ma(n.type),Ke(n),null;case 19:if(zf(n),r=n.memoizedState,r===null)return Ke(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)Qo(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=lu(t),f!==null){for(n.flags|=128,Qo(r,!1),t=f.updateQueue,n.updateQueue=t,Eu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)$m(a,t),a=a.sibling;return Yo(n,Ln.current&1|2),ve&&da(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Z()>Pu&&(n.flags|=128,u=!0,Qo(r,!1),n.lanes=4194304)}else{if(!u)if(t=lu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Eu(n,t),Qo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!ve)return Ke(n),null}else 2*Z()-r.renderingStartTime>Pu&&a!==536870912&&(n.flags|=128,u=!0,Qo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Z(),t.sibling=null,f=Ln.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ve?Yo(n,f):(a=f,Ct(Nn,n),Ct(Ln,a),Hn===null&&(Hn=n)),ve&&da(n,r.treeForkCount),t}return Ke(n),null;case 22:case 23:return ri(n),Of(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),a=n.updateQueue,a!==null&&Eu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Wt(Is),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ma(fn),Ke(n),null;case 25:return null;case 30:return n.flags|=33554432,Ke(n),null}throw Error(s(156,n.tag))}function Fx(t,n){switch(yf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ma(fn),vt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return _t(n),null;case 31:if(n.memoizedState!==null){if(ri(n),n.alternate===null)throw Error(s(340));Ns()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ri(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ns()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return zf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return vt(),null;case 10:return ma(n.type),null;case 22:case 23:return ri(n),Of(),t!==null&&Wt(Is),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ma(fn),null;case 25:return null;default:return null}}function R0(t,n){switch(yf(n),n.tag){case 3:ma(fn),vt();break;case 26:case 27:case 5:_t(n);break;case 4:vt();break;case 31:n.memoizedState!==null&&ri(n);break;case 13:ri(n);break;case 19:zf(n);break;case 10:ma(n.type);break;case 22:case 23:ri(n),Of(),t!==null&&Wt(Is);break;case 24:ma(fn)}}function Jo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(E){Fe(n,n.return,E)}}function es(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var _=r.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,u=n;var O=a,J=E;try{J()}catch(ot){Fe(u,O,ot)}}}r=r.next}while(r!==f)}}catch(ot){Fe(n,n.return,ot)}}function C0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{_g(n,a)}catch(r){Fe(t,t.return,r)}}}function w0(t,n,a){a.props=Vs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Fe(t,n,r)}}function ji(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=ca(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=z_(f)),r=u.ref;break;case 7:if(t.stateNode===null){var _=new fi(t);m(t.child,!1,wM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){Fe(t,n,E)}}function On(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Fe(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Fe(t,n,u)}else a.current=null}function Tu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)V_(t.stateNode,n[a])}function D0(t){for(var n=t.return;n!==null&&(dh(n)&&V_(t.stateNode,n.stateNode),!hh(n));)n=n.return}function $o(t){for(var n=t.return;n!==null&&(dh(n)&&DM(t.stateNode,n.stateNode),!hh(n));)n=n.return}function hh(t){return t.tag===5||t.tag===3||t.tag===27}function dh(t){return t&&t.tag===7&&t.stateNode!==null}function ph(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Fe(t,t.return,u)}}function mh(t,n,a){try{var r=t.stateNode;fM(r,t.type,a,n),r[Ot]=n}catch(u){Fe(t,t.return,u)}}function U0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ls(t.type)||t.tag===4}function gh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||U0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ls(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _h(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=qi)),Tu(t,r),Oe=!0;else if(u!==4&&(u===27&&(Tu(t,r),r=null,ls(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(_h(t,n,a,r),t=t.sibling;t!==null;)_h(t,n,a,r),t=t.sibling}function bu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Tu(t,r),Oe=!0;else if(u!==4&&(u===27&&(Tu(t,r),r=null,ls(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(bu(t,n,a,r),t=t.sibling;t!==null;)bu(t,n,a,r),t=t.sibling}function N0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Pn(n,r,a),n[Dt]=t,n[Ot]=a}catch(f){Fe(t,t.return,f)}}var Au=!1,oi=null;function L0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Au=!0)}var Zi=null;function O0(){var t=Zi;return Zi=null,t}var Qn=0;function Rr(t,n,a,r,u){return Qn=0,P0(t.child,n,a,r,u)}function P0(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var E=td(_);r.push(E),E.view&&(f=!0)}else f||td(_).view&&(f=!0);Au=!0,O_(_,Qn===0?n:n+"_"+Qn,a),Qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||P0(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function Ki(t,n){for(;t!==null;)t.tag===5?P_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Ki(t.child,n)),t=t.sibling}function Ru(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ru(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=fa(n.default,n.share),n!=="none"&&(Rr(t,a,n,null,!1)||Ki(t.child,!1))}t=t.sibling}}function vh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=ca(r,a),f=fa(r.default,a.paired?r.share:r.enter);f!=="none"?Rr(t,u,f,null,!1)?(Ru(t),a.paired||n||Pr(t,r.onEnter)):Ki(t.child,!1):Ru(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)vh(t,n),t=t.sibling;else Ru(t)}function Sh(t){if(oi!==null&&oi.size!==0){var n=oi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=fa(a.default,a.share);if(f!=="none"&&(Rr(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Pr(t,a.onShare)):Ki(t.child,!1)),n.delete(r),n.size===0)break}}}Sh(t)}t=t.sibling}}}function yh(t){if(t.tag===30){var n=t.memoizedProps,a=ca(n,t.stateNode),r=oi!==null?oi.get(a):void 0,u=fa(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Rr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,oi.delete(a),Pr(t,n.onShare)):Pr(t,n.onExit):Ki(t.child,!1)),oi!==null&&Sh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yh(t),t=t.sibling;else oi!==null&&Sh(t)}function z0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ca(n,t.stateNode);n=fa(n.default,n.update),t.flags&=-5,n!=="none"&&Rr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&z0(t);t=t.sibling}}function xh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Ki(t.child,!1))}xh(t)}t=t.sibling}}function Cu(t){if(t.tag===30)t.stateNode.paired=null,Ki(t.child,!1),xh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cu(t),t=t.sibling;else xh(t)}function I0(t){for(t=t.child;t!==null;)t.tag===30?Ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&I0(t),t=t.sibling}function Mh(t,n,a,r,u,f,_){for(var E=!1;n!==null;){if(n.tag===5){var O=n.stateNode;if(f!==null&&Qn<f.length){var J=f[Qn],ot=td(O);(J.view||ot.view)&&(E=!0);var gt;if(gt=(t.flags&4)===0)if(ot.clip)gt=!0;else{gt=J.rect;var K=ot.rect;gt=gt.y!==K.y||gt.x!==K.x||gt.height!==K.height||gt.width!==K.width}gt&&(t.flags|=4),ot.abs?ot=!J.abs:(J=J.rect,ot=ot.rect,ot=J.height!==ot.height||J.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&O_(O,Qn===0?a:a+"_"+Qn,u),E&&(t.flags&4)!==0||(Zi===null&&(Zi=[]),Zi.push(O,Qn===0?r:r+"_"+Qn,n.memoizedProps)),Qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Mh(t,n.child,a,r,u,f,_)&&(E=!0));n=n.sibling}return E}function B0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=ca(a,r),f=fa(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Qn=0,u=Mh(r,E,u,u,f,_,!1),(t.flags&4)!==0&&u&&Pr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&B0(t);t=t.sibling}}var An=!1,Ie=!1,Qi=!1,Eh=!1,F0=typeof WeakSet=="function"?WeakSet:Set,Rn=null,Ji=!1,tl=!1,wu=!1,Th=!1;function Hx(t,n,a){if(t=t.containerInfo,Zh=qr,t=Xm(t),cf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var E=0,O=-1,J=-1,ot=0,gt=0,K=t,it=null;e:for(;;){for(var Nt;K!==r||f!==0&&K.nodeType!==3||(O=E+f),K!==_||u!==0&&K.nodeType!==3||(J=E+u),K.nodeType===3&&(E+=K.nodeValue.length),(Nt=K.firstChild)!==null;)it=K,K=Nt;for(;;){if(K===t)break e;if(it===r&&++ot===f&&(O=E),it===_&&++gt===u&&(J=E),(Nt=K.nextSibling)!==null)break;K=it,it=K.parentNode}K=Nt}r=O===-1||J===-1?null:{start:O,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(Kh={focusedElem:t,selectionRange:r},qr=!1,a=(a&335544064)===a,Rn=n,n=a?9270:1024;Rn!==null;){if(t=Rn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&yh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&L0(t),Du(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&yh(r),Du(a);continue}else if(r!==null&&r.memoizedState!==null){a&&L0(t),Du(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Rn=r):(a&&z0(t),Du(a))}}oi=null}function Du(t){for(;Rn!==null;){var n=Rn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var _=Vs(n.type,u);a=f.getSnapshotBeforeUpdate(_,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(E){Fe(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)id(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":id(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ca(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=fa(u.default,u.update),u!=="none"&&Rr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Rn=r;break}Rn=n.return}}function H0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:$i(t,a),r&4&&Jo(5,a);break;case 1:if($i(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Fe(a,a.return,_)}else{var u=Vs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Fe(a,a.return,_)}}r&64&&C0(a),r&512&&ji(a,a.return);break;case 3:if($i(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{_g(t,n)}catch(_){Fe(a,a.return,_)}}break;case 27:n===null&&r&4&&N0(a);case 26:case 5:$i(t,a),n===null&&r&4&&ph(a),r&512&&ji(a,a.return);break;case 12:$i(t,a);break;case 31:$i(t,a),r&4&&k0(t,a);break;case 13:$i(t,a),r&4&&q0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Jx.bind(null,a),LM(t,a))));break;case 22:if(r=a.memoizedState!==null||An,!r){var f=n!==null&&n.memoizedState!==null||Ie;n=An,u=Ie,An=r,(Ie=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ni(t,a,r)):$i(t,a),An=n,Ie=u}break;case 30:$i(t,a),r&512&&ji(a,a.return);break;case 7:r&512&&ji(a,a.return);default:$i(t,a)}}function bh(t,n){for(t=t.child;t!==null;)G0(t,n),t=t.sibling}function G0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(O){Fe(t,t.return,O)}Ah(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Oe=!0}catch(O){Fe(t,t.return,O)}break;case 18:try{var E=t.stateNode;n?L_(E,!0):L_(t.stateNode,!1)}catch(O){Fe(t,t.return,O)}break;case 22:case 23:t.memoizedState===null&&bh(t,n);break;default:bh(t,n)}}function Ah(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:G0(a,r);break t;case 22:a.memoizedState===null&&Ah(a,r);break t;default:Ah(a,r)}}t=t.sibling}}function V0(t){var n=t.alternate;n!==null&&(t.alternate=null,V0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ee(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var nn=null,Jn=!1;function Di(t,n,a){for(a=a.child;a!==null;)X0(t,n,a),a=a.sibling}function X0(t,n,a){if(Qe&&typeof Qe.onCommitFiberUnmount=="function")try{Qe.onCommitFiberUnmount(we,a)}catch{}switch(a.tag){case 26:Ie||On(a,n),Di(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||On(a,n),$o(a);var r=nn,u=Jn;ls(a.type)&&(nn=a.stateNode,Jn=!1),Di(t,n,a),W_(a.stateNode,a.type,a.memoizedProps),nn=r,Jn=u;break;case 5:Ie||On(a,n),$o(a);case 6:if(a.tag===6&&$o(a),r=nn,u=Jn,nn=null,Di(t,n,a),nn=r,Jn=u,nn!==null)if(Jn)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),Oe=!0}catch(f){Fe(a,n,f)}else try{nn.removeChild(a.stateNode),Oe=!0}catch(f){Fe(a,n,f)}break;case 18:nn!==null&&(Jn?(t=nn,N_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Yr(t)):N_(nn,a.stateNode));break;case 4:r=nn,u=Jn,nn=a.stateNode.containerInfo,Jn=!0,Di(t,n,a),nn=r,Jn=u;break;case 0:case 11:case 14:case 15:es(2,a,n),Ie||es(4,a,n),Di(t,n,a);break;case 1:Ie||(On(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&w0(a,n,r)),Di(t,n,a);break;case 21:Di(t,n,a);break;case 22:Ie=(r=Ie)||a.memoizedState!==null,Di(t,n,a),Ie=r;break;case 30:On(a,n),Di(t,n,a);break;case 7:Ie||On(a,n),Di(t,n,a);break;default:Di(t,n,a)}}function k0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Yr(t)}catch(a){Fe(n,n.return,a)}}}function q0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Yr(t)}catch(a){Fe(n,n.return,a)}}function Gx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new F0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new F0),n;default:throw Error(s(435,t.tag))}}function Uu(t,n){var a=Gx(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=$x.bind(null,t,r);r.then(u,u)}})}function Yn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],_=t,E=n,O=E;t:for(;O!==null;){switch(O.tag){case 27:if(ls(O.type)){nn=O.stateNode,Jn=!1;break t}break;case 5:nn=O.stateNode,Jn=!1;break t;case 3:case 4:nn=O.stateNode.containerInfo,Jn=!0;break t}O=O.return}if(nn===null)throw Error(s(160));X0(_,E,f),nn=null,Jn=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Y0(n,t,a),n=n.sibling}var Ui=null;function Y0(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var _=r[f];_.ref.impl=_.nextImpl}Yn(n,t,a),Wn(t),u&4&&(es(3,t,t.return),Jo(3,t),es(5,t,t.return));break;case 1:Yn(n,t,a),Wn(t),u&512&&(Ie||r===null||On(r,r.return)),u&64&&An&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ui,Yn(n,t,a),Wn(t),u&512&&(Ie||r===null||On(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(An)t.stateNode=w_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[je]||r[Dt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Pn(r,n,a),r[Dt]=t,Je(r),n=r;break t;case"link":if(f=$_("link","href",u).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}r=u.createElement(n),Pn(r,n,a),u.head.appendChild(r);break;case"meta":if(f=$_("meta","content",u).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}r=u.createElement(n),Pn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Dt]=t,Je(r),n=r}t.stateNode=n}else An||cd(f,t.type,t.stateNode);else t.stateNode=J_(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Ie||n.parentNode.removeChild(n)):u.count--,a===null?An||cd(f,t.type,t.stateNode):J_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&mh(t,t.memoizedProps,r.memoizedProps);break;case 27:Yn(n,t,a),Wn(t),u&512&&(Ie||r===null||On(r,r.return)),r!==null&&u&4&&mh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=Qi,Qi=!1,Yn(n,t,a),Qi=f,Wn(t),u&512&&(Ie||r===null||On(r,r.return)),t.flags&32){n=t.stateNode;try{ur(n,""),Oe=!0}catch(ot){Fe(t,t.return,ot)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,mh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(Eh=!0);break;case 6:if(Yn(n,t,a),Wn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Oe=!0}catch(ot){Fe(t,t.return,ot)}}break;case 3:if(Oe=!1,Yu=null,f=Ui,Ui=ul(n.containerInfo),Yn(n,t,a),Ui=f,Wn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Yr(n.containerInfo)}catch(ot){Fe(t,t.return,ot)}Eh&&(Eh=!1,W0(t)),Oe=!1;break;case 4:u=Qi,Qi=An,r=dm(),f=Ui,Ui=ul(t.stateNode.containerInfo),Yn(n,t,a),Wn(t),Ui=f,Oe&&tl&&(wu=!0),Oe=r,Qi=u;break;case 12:Yn(n,t,a),Wn(t);break;case 31:Yn(n,t,a),Wn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Uu(t,n)));break;case 13:Yn(n,t,a),Wn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Ou=Z()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Uu(t,n)));break;case 22:f=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var E=An,O=Ie,J=Qi;An=E||f,Qi=J||f,Ie=O||_,Yn(n,t,a),Ie=O,Qi=J,An=E,Wn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||_||An||Ie||(n=_||Ie,a=An,r=Ie,An=f||An,Ie=n,ns(t,2),An=a,Ie=r),!f&&Qi||bh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Uu(t,a))));break;case 19:Yn(n,t,a),Wn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Uu(t,n)));break;case 30:u&512&&(Ie||r===null||On(r,r.return)),u=dm(),f=tl,_=(a&335544064)===a,E=t.memoizedProps,tl=_&&fa(E.default,E.update)!=="none",Yn(n,t,a),Wn(t),_&&r!==null&&Oe&&(t.flags|=4),tl=f,Oe=u;break;case 21:break;case 7:u&512&&(Ie||r===null||On(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Yn(n,t,a),Wn(t)}}function Wn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(U0(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(dh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(hh(u))break;u=u.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,O=gh(t);bu(t,O,E,_);break;case 5:var J=a.stateNode;a.flags&32&&(ur(J,""),a.flags&=-33);var ot=gh(t);bu(t,ot,J,_);break;case 3:case 4:var gt=a.stateNode.containerInfo,K=gh(t);_h(t,K,gt,_);break;default:throw Error(s(161))}}catch(it){Fe(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function W0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;W0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,qr=!0,n.reset(),qr=!1),t=t.sibling}}function Cr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)j0(n,t),n=n.sibling;else B0(n)}function j0(t,n){var a=t.alternate;if(a===null)vh(t,!1);else switch(t.tag){case 3:if(Th=Ji=!1,O0(),Cr(n,t),!Ji&&!wu){if(t=Zi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];P_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Th=!0}Zi=null;break;case 5:Cr(n,t);break;case 4:r=Ji,Ji=!1,Cr(n,t),Ji&&(wu=!0),Ji=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?vh(t,!1):Cr(n,t));break;case 30:r=Ji,u=O0(),Ji=!1,Cr(n,t),Ji&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=ca(f,_),_=ca(a.memoizedProps,_);var E=fa(f.default,f.update);E==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Qn=0,n=Mh(t,a,n,_,E,f,!0),Qn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Pr(t,t.memoizedProps.onUpdate),Zi=u):u!==null&&(u.push.apply(u,Zi),Zi=u),Ji=(t.flags&32)!==0?!0:r;break;default:Cr(n,t)}}function $i(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)H0(t,n.alternate,n),n=n.sibling}function ns(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:es(4,a,a.return),ns(a,r);break;case 1:On(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&w0(a,a.return,u),ns(a,r);break;case 27:(r&2)!==0&&W_(a.stateNode,a.type,a.memoizedProps);case 5:On(a,a.return),a.tag!==5&&a.tag!==27||$o(a),ns(a,r);break;case 6:$o(a);break;case 26:On(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ie||u.parentNode.removeChild(u),ns(a,r);break;case 22:a.memoizedState===null&&ns(a,r);break;case 30:On(a,a.return),ns(a,r);break;case 7:On(a,a.return);default:ns(a,r)}t=t.sibling}}function Ni(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,_=f.flags,E=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ni(u,f,a),Jo(4,f);break;case 1:if(Ni(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ot){Fe(r,r.return,ot)}if(r=f,u=r.updateQueue,u!==null){var O=r.stateNode;try{var J=u.shared.hiddenCallbacks;if(J!==null)for(u.shared.hiddenCallbacks=null,u=0;u<J.length;u++)gg(J[u],O)}catch(ot){Fe(r,r.return,ot)}}E&&_&64&&C0(f),ji(f,f.return);break;case 27:(a&2)!==0&&N0(f);case 5:f.tag!==5&&f.tag!==27||D0(f),Ni(u,f,a),E&&r===null&&_&4&&ph(f),ji(f,f.return);break;case 6:D0(f);break;case 26:O=f.stateNode,f.memoizedState!==null||O===null||An||cd(ul(O.ownerDocument),f.type,O),Ni(u,f,a),E&&r===null&&_&4&&ph(f),ji(f,f.return);break;case 12:Ni(u,f,a);break;case 31:Ni(u,f,a),E&&_&4&&k0(u,f);break;case 13:Ni(u,f,a),E&&_&4&&q0(u,f);break;case 22:f.memoizedState===null&&Ni(u,f,a),ji(f,f.return);break;case 30:Ni(u,f,a),ji(f,f.return);break;case 7:ji(f,f.return);default:Ni(u,f,a)}n=n.sibling}}function Rh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Fo(a))}function Ch(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Fo(t))}function xi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Z0(t,n,a,r),n=n.sibling;else u&&I0(n)}function Z0(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Cu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:xi(t,n,a,r),f&2048&&Jo(9,n);break;case 1:xi(t,n,a,r);break;case 3:xi(t,n,a,r),u&&Th&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Fo(f)));break;case 12:if(f&2048){xi(t,n,a,r),f=n.stateNode;try{var _=n.memoizedProps,E=_.id,O=_.onPostCommit;typeof O=="function"&&O(E,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(J){Fe(n,n.return,J)}}else xi(t,n,a,r);break;case 31:xi(t,n,a,r);break;case 13:xi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&Cu(E),_._visibility&2?xi(t,n,a,r):el(t,n)):(u&&E!==null&&E.memoizedState!==null&&Cu(n),_._visibility&2?xi(t,n,a,r):(_._visibility|=2,wr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Rh(E,n);break;case 24:xi(t,n,a,r),f&2048&&Ch(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Ki(f.child,!0),Ki(n.child,!0))),xi(t,n,a,r);break;default:xi(t,n,a,r)}}function wr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,E=a,O=r,J=_.flags;switch(_.tag){case 0:case 11:case 15:wr(f,_,E,O,u),Jo(8,_);break;case 23:break;case 22:var ot=_.stateNode;_.memoizedState!==null?ot._visibility&2?wr(f,_,E,O,u):el(f,_):(ot._visibility|=2,wr(f,_,E,O,u)),u&&J&2048&&Rh(_.alternate,_);break;case 24:wr(f,_,E,O,u),u&&J&2048&&Ch(_.alternate,_);break;default:wr(f,_,E,O,u)}n=n.sibling}}function el(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:el(a,r),u&2048&&Rh(r.alternate,r);break;case 24:el(a,r),u&2048&&Ch(r.alternate,r);break;default:el(a,r)}n=n.sibling}}var Xs=8192;function ks(t,n,a){if(t.subtreeFlags&Xs)for(t=t.child;t!==null;)K0(t,n,a),t=t.sibling}function K0(t,n,a){switch(t.tag){case 26:ks(t,n,a),t.flags&Xs&&(t.memoizedState!==null?WM(a,Ui,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&iv(a,t)));break;case 5:ks(t,n,a),t.flags&Xs&&(t=t.stateNode,(n&335544128)===n&&iv(a,t));break;case 3:case 4:var r=Ui;Ui=ul(t.stateNode.containerInfo),ks(t,n,a),Ui=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Xs,Xs=16777216,ks(t,n,a),Xs=r):ks(t,n,a));break;case 30:if((t.flags&Xs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,oi===null&&(oi=new Map),oi.set(r,u)}ks(t,n,a);break;default:ks(t,n,a)}}function Q0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function nl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Rn=r,$0(r,t)}Q0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)J0(t),t=t.sibling}function J0(t){switch(t.tag){case 0:case 11:case 15:nl(t),t.flags&2048&&es(9,t,t.return);break;case 3:nl(t);break;case 12:nl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Nu(t)):nl(t);break;default:nl(t)}}function Nu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Rn=r,$0(r,t)}Q0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:es(8,n,n.return),Nu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Nu(n));break;default:Nu(n)}t=t.sibling}}function $0(t,n){for(;Rn!==null;){var a=Rn;switch(a.tag){case 0:case 11:case 15:es(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Fo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Rn=r;else t:for(a=t;Rn!==null;){r=Rn;var u=r.sibling,f=r.return;if(V0(r),r===a){Rn=null;break t}if(u!==null){u.return=f,Rn=u;break t}Rn=f}}}var Vx={getCacheForType:function(t){var n=Un(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Un(fn).controller.signal}},Xx=typeof WeakMap=="function"?WeakMap:Map,ze=0,We=null,Te=null,Re=0,Be=0,li=null,is=!1,Dr=!1,wh=!1,ya=0,rn=0,as=0,qs=0,Lu=0,ui=0,Ur=0,il=null,$n=null,Dh=!1,Ou=0,t_=0,Pu=1/0,zu=null,ss=null,an=0,Li=null,Ys=null,ta=0,Uh=0,Nh=null,e_=null,Nr=null,Lr=null,Or=null,al=0,Iu=null;function ci(){return(ze&2)!==0&&Re!==0?Re&-Re:xt.T!==null?Vh():et()}function n_(){if(ui===0)if((Re&536870912)===0||ve){var t=As;As<<=1,(As&3932160)===0&&(As=262144),ui=t}else ui=536870912;return t=Nn.current,t!==null&&(t.flags|=32),ui}function Pr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=z_(ca(t.memoizedProps,a))),Lr===null&&(Lr=[]),Lr.push(n.bind(null,r))}}function ti(t,n,a){(t===We&&(Be===2||Be===9)||t.cancelPendingCommit!==null)&&(zr(t,0),rs(t,Re,ui,!1)),Rs(t,a),((ze&2)===0||t!==We)&&(t===We&&((ze&2)===0&&(qs|=a),rn===4&&rs(t,Re,ui,!1)),ea(t))}function i_(t,n,a){if((ze&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ha(t,n),u=r?Yx(t,n):Oh(t,n,!0),f=r;do{if(u===0){Dr&&!r&&rs(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!kx(a)){u=Oh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var E=t;u=il;var O=E.current.memoizedState.isDehydrated;if(O&&(zr(E,_).flags|=256),_=Oh(E,_,!1),_!==2&&_!==6){if(wh&&!O){E.errorRecoveryDisabledLanes|=f,qs|=f,u=4;break t}f=$n,$n=u,f!==null&&($n===null?$n=f:$n.push.apply($n,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){zr(t,0),rs(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:rs(r,n,ui,!is);break t;case 2:$n=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Ou+300-Z(),10<u)){if(rs(r,n,ui,!is),ra(r,0,!0)!==0)break t;ta=n,r.timeoutHandle=$h(a_.bind(null,r,a,$n,zu,Dh,n,ui,qs,Ur,is,f,"Throttled",-0,0),u);break t}a_(r,a,$n,zu,Dh,n,ui,qs,Ur,is,f,null,-0,0)}}break}while(!0);ea(t)}function a_(t,n,a,r,u,f,_,E,O,J,ot,gt,K,it){t.timeoutHandle=-1;var Nt=n.subtreeFlags,Yt=(f&335544064)===f;if(gt=null,(Yt||Nt&8192||(Nt&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},oi=null,K0(n,f,gt),Yt&&(Nt=gt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Nt.count++,Nt.waitingForViewTransition=!0,Nt=hl.bind(Nt),Yt.finished.then(Nt,Nt))),Nt=(f&62914560)===f?Ou-Z():(f&4194048)===f?t_-Z():0,Nt=jM(gt,Nt),Nt!==null)){ta=f,t.cancelPendingCommit=Nt(h_.bind(null,t,n,f,a,r,u,_,E,O,J,ot,gt,null,K,it)),rs(t,f,_,!J);return}h_(t,n,f,a,r,u,_,E,O,J,ot,gt)}function kx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!si(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function rs(t,n,a,r){n=Ao(t,n),n&=~Lu,n&=~qs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-Bn(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&Pl(t,a,n)}function Bu(){return(ze&6)===0?(sl(0),!1):!0}function Lh(){if(Te!==null){if(Be===0)var t=Te.return;else t=Te,pa=Ls=null,Gf(t),Mr=null,Vo=0,t=Te;for(;t!==null;)R0(t.alternate,t),t=t.return;Te=null}}function zr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,pM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ta=0,Lh(),We=t,Te=a=ha(t.current,null),Re=n,Be=0,li=null,is=!1,Dr=Ha(t,n),wh=!1,Ur=ui=Lu=qs=as=rn=0,$n=il=null,Dh=!1,ya=Ao(t,n),Yl(),a}function s_(t,n){he=null,xt.H=_u,n===xr||n===iu?(n=hg(),Be=3):n===Cf?(n=hg(),Be=4):Be=n===nh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,li=n,Te===null&&(rn=1,vu(t,_i(n,t.current)))}function r_(){var t=Nn.current;return t===null?!0:(Re&4194048)===Re?Hn===null:(Re&62914560)===Re||(Re&536870912)!==0?t===Hn:!1}function o_(){var t=xt.H;return xt.H=_u,t===null?_u:t}function l_(){var t=xt.A;return xt.A=Vx,t}function Fu(){rn=4,is||(Re&4194048)!==Re&&Nn.current!==null||(Dr=!0),(as&134217727)===0&&(qs&134217727)===0||We===null||rs(We,Re,ui,!1)}function Oh(t,n,a){var r=ze;ze|=2;var u=o_(),f=l_();(We!==t||Re!==n)&&(zu=null,zr(t,n)),n=!1;var _=rn;t:do try{if(Be!==0&&Te!==null){var E=Te,O=li;switch(Be){case 8:Lh(),_=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var J=Be;if(Be=0,li=null,Ir(t,E,O,J),a&&Dr){_=0;break t}break;default:J=Be,Be=0,li=null,Ir(t,E,O,J)}}qx(),_=rn;break}catch(ot){s_(t,ot)}while(!0);return n&&t.shellSuspendCounter++,pa=Ls=null,ze=r,xt.H=u,xt.A=f,Te===null&&(We=null,Re=0,Yl()),_}function qx(){for(;Te!==null;)u_(Te)}function Yx(t,n){var a=ze;ze|=2;var r=o_(),u=l_();We!==t||Re!==n?(zu=null,Pu=Z()+500,zr(t,n)):Dr=Ha(t,n);t:do try{if(Be!==0&&Te!==null){n=Te;var f=li;e:switch(Be){case 1:Be=0,li=null,Ir(t,n,f,1);break;case 2:case 9:if(cg(f)){Be=0,li=null,c_(n);break}n=function(){Be!==2&&Be!==9||We!==t||(Be=7),ea(t)},f.then(n,n);break t;case 3:Be=7;break t;case 4:Be=5;break t;case 7:cg(f)?(Be=0,li=null,c_(n)):(Be=0,li=null,Ir(t,n,f,7));break;case 5:var _=null;switch(Te.tag){case 26:_=Te.memoizedState;case 5:case 27:var E=Te;if(_?ev(_):E.stateNode.complete){Be=0,li=null;var O=E.sibling;if(O!==null)Te=O;else{var J=E.return;J!==null?(Te=J,Hu(J)):Te=null}break e}}Be=0,li=null,Ir(t,n,f,5);break;case 6:Be=0,li=null,Ir(t,n,f,6);break;case 8:Lh(),rn=6;break t;default:throw Error(s(462))}}Wx();break}catch(ot){s_(t,ot)}while(!0);return pa=Ls=null,xt.H=r,xt.A=u,ze=a,Te!==null?0:(We=null,Re=0,Yl(),rn)}function Wx(){for(;Te!==null&&!fe();)u_(Te)}function u_(t){var n=b0(t.alternate,t,ya);t.memoizedProps=t.pendingProps,n===null?Hu(t):Te=n}function c_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=v0(a,n,n.pendingProps,n.type,void 0,Re);break;case 11:n=v0(a,n,n.pendingProps,n.type.render,n.ref,Re);break;case 5:Gf(n);var r=n;r===bn&&(ve?(Jl(r),r.tag===5&&r.stateNode!=null&&(Ze=r.stateNode)):(Jl(r),ve=!0));default:R0(a,n),n=Te=$m(n,ya),n=b0(a,n,ya)}t.memoizedProps=t.pendingProps,n===null?Hu(t):Te=n}function Ir(t,n,a,r){pa=Ls=null,Gf(n),Mr=null,Vo=0;var u=n.return;try{if(Ox(t,u,n,a,Re)){rn=1,vu(t,_i(a,t.current)),Te=null;return}}catch(f){if(u!==null)throw Te=u,f;rn=1,vu(t,_i(a,t.current)),Te=null;return}n.flags&32768?(ve||r===1?t=!0:Dr||(Re&536870912)!==0?t=!1:(is=t=!0,(r===2||r===9||r===3||r===6)&&(r=Nn.current,r!==null&&r.tag===13&&(r.flags|=16384))),f_(n,t)):Hu(n)}function Hu(t){var n=t;do{if((n.flags&32768)!==0){f_(n,is);return}t=n.return;var a=Bx(n.alternate,n,ya);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=t}while(n!==null);rn===0&&(rn=5)}function f_(t,n){do{var a=Fx(t.alternate,t);if(a!==null){a.flags&=32767,Te=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Te=t;return}Te=t=a}while(t!==null);rn=6,Te=null}function h_(t,n,a,r,u,f,_,E,O,J,ot,gt){t.cancelPendingCommit=null;do Gu();while(an!==0);if((ze&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===We&&(Te=We=null,Re=0),Ys=n,Li=t,ta=a,Nh=u,e_=r,jx(t,n,a,_,E,O,gt)}}function jx(t,n,a,r,u,f,_){var E=n.lanes|n.childLanes;if(Uh=E,E|=mf,qc(t,a,E,r,u,f),Lr=null,(a&335544064)===a?(Or=Mx(t),r=10262):(Or=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,tM(Ft,function(){return Bh(),null})):(t.callbackNode=null,t.callbackPriority=0),Au=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=xt.T,xt.T=null,u=Rt.p,Rt.p=2,f=ze,ze|=4;try{Hx(t,n,a)}finally{ze=f,Rt.p=u,xt.T=r}}an=1,Au?Nr=yM(_,t.containerInfo,Or,Ph,zh,Kx,Ih,Bh,Zx):(Ph(),zh(),Ih())}function Zx(t){if(an!==0){var n=Li.onRecoverableError;n(t,{componentStack:null})}}function Kx(){an===3&&(an=0,j0(Ys,Li),an=4)}function Ph(){if(an===1){an=0;var t=Li,n=Ys,a=ta,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=xt.T,xt.T=null;var u=Rt.p;Rt.p=2;var f=ze;ze|=4;try{tl=wu=!1,Y0(n,t,a),a=Kh;var _=Xm(t.containerInfo),E=a.focusedElem,O=a.selectionRange;if(_!==E&&E&&E.ownerDocument&&Vm(E.ownerDocument.documentElement,E)){if(O!==null&&cf(E)){var J=O.start,ot=O.end;if(ot===void 0&&(ot=J),"selectionStart"in E)E.selectionStart=J,E.selectionEnd=Math.min(ot,E.value.length);else{var gt=E.ownerDocument||document,K=gt&&gt.defaultView||window;if(K.getSelection){var it=K.getSelection(),Nt=E.textContent.length,Yt=Math.min(O.start,Nt),de=O.end===void 0?Yt:Math.min(O.end,Nt);!it.extend&&Yt>de&&(_=de,de=Yt,Yt=_);var Q=Gm(E,Yt),V=Gm(E,de);if(Q&&V&&(it.rangeCount!==1||it.anchorNode!==Q.node||it.anchorOffset!==Q.offset||it.focusNode!==V.node||it.focusOffset!==V.offset)){var nt=gt.createRange();nt.setStart(Q.node,Q.offset),it.removeAllRanges(),Yt>de?(it.addRange(nt),it.extend(V.node,V.offset)):(nt.setEnd(V.node,V.offset),it.addRange(nt))}}}}for(gt=[],it=E;it=it.parentNode;)it.nodeType===1&&gt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<gt.length;E++){var mt=gt[E];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}qr=!!Zh,Kh=Zh=null}finally{ze=f,Rt.p=u,xt.T=r}}t.current=n,an=2}}function zh(){if(an===2){an=0;var t=Li,n=Ys,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=xt.T,xt.T=null;var r=Rt.p;Rt.p=2;var u=ze;ze|=4;try{H0(t,n.alternate,n)}finally{ze=u,Rt.p=r,xt.T=a}}an=3}}function Ih(){if(an===4||an===3){an=0;var t=Nr;Nr=null,Ve();var n=Li,a=Ys,r=ta,u=e_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?an=5:(an=0,Ys=Li=null,d_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ss=null),ut(r),a=a.stateNode,Qe&&typeof Qe.onCommitFiberRoot=="function")try{Qe.onCommitFiberRoot(we,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=xt.T,f=Rt.p,Rt.p=2,xt.T=null;try{for(var _=n.onRecoverableError,E=0;E<u.length;E++){var O=u[E];_(O.value,{componentStack:O.stack})}}finally{xt.T=a,Rt.p=f}}if(u=Lr,_=Or,Or=null,u!==null&&(Lr=null,_===null&&(_=[]),t!==null))for(O=0;O<u.length;O++)a=(0,u[O])(_),a!==void 0&&t.finished.finally(a);(ta&3)!==0&&Gu(),ea(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Iu?al++:(al=0,Iu=n):(al=0,Iu=null),sl(0)}}function d_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Fo(n)))}function Gu(){return Nr!==null&&(Nr.skipTransition(),Nr=null),Ph(),zh(),Ih(),Bh()}function Bh(){if(an!==5)return!1;var t=Li,n=Uh;Uh=0;var a=ut(ta),r=xt.T,u=Rt.p;try{Rt.p=32>a?32:a,xt.T=null,a=Nh,Nh=null;var f=Li,_=ta;if(an=0,Ys=Li=null,ta=0,(ze&6)!==0)throw Error(s(331));var E=ze;if(ze|=4,J0(f.current),Z0(f,f.current,_,a),ze=E,sl(0,!1),Qe&&typeof Qe.onPostCommitFiberRoot=="function")try{Qe.onPostCommitFiberRoot(we,f)}catch{}return!0}finally{Rt.p=u,xt.T=r,d_(t,n)}}function p_(t,n,a){n=_i(a,n),n=eh(t.stateNode,n,2),t=Qa(t,n,2),t!==null&&(Rs(t,2),ea(t))}function Fe(t,n,a){if(t.tag===3)p_(t,t,a);else for(;n!==null;){if(n.tag===3){p_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ss===null||!ss.has(r))){t=_i(a,t),a=c0(2),r=Qa(n,a,2),r!==null&&(f0(a,r,n,t),Rs(r,2),ea(r));break}}n=n.return}}function Fh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Xx;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(wh=!0,u.add(a),t=Qx.bind(null,t,n,a),n.then(t,t))}function Qx(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(Re&a)===a&&((rn===4||rn===3&&(Re&62914560)===Re&&300>Z()-Ou)&&(ze&2)===0?zr(t,0):Lu|=a,Ur===Re&&(Ur=0)),ea(t)}function m_(t,n){n===0&&(n=Ol()),t=Ds(t,n),t!==null&&(Rs(t,n),ea(t))}function Jx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),m_(t,a)}function $x(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),m_(t,a)}function tM(t,n){return Xt(t,n)}var Br=null,Fr=null,Hh=!1,Vu=!1,Gh=!1,os=0;function ea(t){t!==Fr&&t.next===null&&(Fr===null?Br=Fr=t:Fr=Fr.next=t),Vu=!0,Hh||(Hh=!0,nM())}function sl(t,n){if(!Gh&&Vu){Gh=!0;do for(var a=!1,r=Br;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,E=r.pingedLanes;f=(1<<31-Bn(42|t)+1)-1,f&=u&~(_&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,S_(r,f))}else f=Re,f=ra(r,r===We?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ha(r,f)||(a=!0,S_(r,f));r=r.next}while(a);Gh=!1}}function eM(){g_()}function g_(){Vu=Hh=!1;var t=0;os!==0&&dM()&&(t=os);for(var n=Z(),a=null,r=Br;r!==null;){var u=r.next,f=__(r,n);f===0?(r.next=null,a===null?Br=u:a.next=u,u===null&&(Fr=a)):(a=r,(t!==0||(f&3)!==0)&&(Vu=!0)),r=u}an!==0&&an!==5||sl(t),os!==0&&(os=0)}function __(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-Bn(f),E=1<<_,O=u[_];O===-1?((E&a)===0||(E&r)!==0)&&(u[_]=kc(E,n)):O<=n&&(t.expiredLanes|=E),f&=~E}if(n=We,a=Re,a=ra(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Be===2||Be===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ye(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ha(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ye(r),ut(a)){case 2:case 8:a=St;break;case 32:a=Ft;break;case 268435456:a=ce;break;default:a=Ft}return r=v_.bind(null,t),a=Xt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ye(r),t.callbackPriority=2,t.callbackNode=null,2}function v_(t,n){if(an!==0&&an!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Gu()&&t.callbackNode!==a)return null;var r=Re;return r=ra(t,t===We?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(i_(t,r,n),__(t,Z()),t.callbackNode!=null&&t.callbackNode===a?v_.bind(null,t):null)}function S_(t,n){if(Gu())return null;i_(t,n,!0)}function nM(){mM(function(){(ze&6)!==0?Xt(dt,eM):g_()})}function Vh(){if(os===0){var t=zs;t===0&&(t=bs,bs<<=1,(bs&261888)===0&&(bs=256)),os=t}return os}function y_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Bl(t)}function iM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=y_((u[Ot]||null).action),_=r.submitter;_&&(n=(n=_[Ot]||null)?y_(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var E=new Vl("action","action",null,r,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(os!==0){var O=new FormData(u,_);Kf(a,{pending:!0,data:O,method:u.method,action:f},null,O)}}else typeof f=="function"&&(E.preventDefault(),O=new FormData(u,_),Kf(a,{pending:!0,data:O,method:u.method,action:f},f,O))},currentTarget:u}]})}}for(var Xh=0;Xh<pf.length;Xh++){var kh=pf[Xh],aM=kh.toLowerCase(),sM=kh[0].toUpperCase()+kh.slice(1);wi(aM,"on"+sM)}wi(Ym,"onAnimationEnd"),wi(Wm,"onAnimationIteration"),wi(jm,"onAnimationStart"),wi("dblclick","onDoubleClick"),wi("focusin","onFocus"),wi("focusout","onBlur"),wi(px,"onTransitionRun"),wi(mx,"onTransitionStart"),wi(gx,"onTransitionCancel"),wi(Zm,"onTransitionEnd"),gn("onMouseEnter",["mouseout","mouseover"]),gn("onMouseLeave",["mouseout","mouseover"]),gn("onPointerEnter",["pointerout","pointerover"]),gn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rl));function x_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var E=r[_],O=E.instance,J=E.currentTarget;if(E=E.listener,O!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=J;try{f(u)}catch(ot){ql(ot)}u.currentTarget=null,f=O}else for(_=0;_<r.length;_++){if(E=r[_],O=E.instance,J=E.currentTarget,E=E.listener,O!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=J;try{f(u)}catch(ot){ql(ot)}u.currentTarget=null,f=O}}}}function be(t,n){var a=n[oe];a===void 0&&(a=n[oe]=new Set);var r=t+"__bubble";a.has(r)||(M_(n,t,2,!1),a.add(r))}function qh(t,n,a){var r=0;n&&(r|=4),M_(a,t,r,n)}var Xu="_reactListening"+Math.random().toString(36).slice(2);function Yh(t){if(!t[Xu]){t[Xu]=!0,Ga.forEach(function(a){a!=="selectionchange"&&(rM.has(a)||qh(a,!1,t),qh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Xu]||(n[Xu]=!0,qh("selectionchange",!1,n))}}function M_(t,n,a,r){switch(fv(n)){case 2:var u=JM;break;case 8:u=$M;break;default:u=hd}a=u.bind(null,n,a,t),u=void 0,!$c||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Wh(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var E=r.stateNode.containerInfo;if(E===u)break;if(_===4)for(_=r.return;_!==null;){var O=_.tag;if((O===3||O===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;E!==null;){if(_=Kt(E),_===null)return;if(O=_.tag,O===5||O===6||O===26||O===27){r=f=_;continue t}E=E.parentNode}}r=r.return}Mm(function(){var J=f,ot=Qc(a),gt=[];t:{var K=Km.get(t);if(K!==void 0){var it=Vl,Nt=t;switch(t){case"keypress":if(Hl(a)===0)break t;case"keydown":case"keyup":it=ky;break;case"focusin":Nt="focus",it=af;break;case"focusout":Nt="blur",it=af;break;case"beforeblur":case"afterblur":it=af;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=Ny;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=Zy;break;case Ym:case Wm:case jm:it=Py;break;case Zm:it=Qy;break;case"scroll":case"scrollend":it=Dy;break;case"wheel":it=$y;break;case"copy":case"cut":case"paste":it=Iy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=Rm;break;case"submit":it=Wy;break;case"toggle":case"beforetoggle":it=ex}var Yt=(n&4)!==0,de=!Yt&&(t==="scroll"||t==="scrollend"),Q=Yt?K!==null?K+"Capture":null:K;Yt=[];for(var V=J,nt;V!==null;){var mt=V;if(nt=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||nt===null||Q===null||(mt=Co(V,Q),mt!=null&&Yt.push(ol(V,mt,nt))),de)break;V=V.return}0<Yt.length&&(K=new it(K,Nt,null,a,ot),gt.push({event:K,listeners:Yt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",K=t==="mouseout"||t==="pointerout",it&&a!==Kc&&(Nt=a.relatedTarget||a.fromElement)&&(Kt(Nt)||Nt[ee]))break t;(K||it)&&(Nt=ot.window===ot?ot:(it=ot.ownerDocument)?it.defaultView||it.parentWindow:window,K?(it=a.relatedTarget||a.toElement,K=J,it=it?Kt(it):null,it!==null&&(de=c(it),Yt=it.tag,it!==de||Yt!==5&&Yt!==27&&Yt!==6)&&(it=null)):(K=null,it=J),K!==it&&(Yt=bm,mt="onMouseLeave",Q="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=Rm,mt="onPointerLeave",Q="onPointerEnter",V="pointer"),de=K==null?Nt:Ae(K),nt=it==null?Nt:Ae(it),Nt=new Yt(mt,V+"leave",K,a,ot),Nt.target=de,Nt.relatedTarget=nt,mt=null,Kt(ot)===J&&(Yt=new Yt(Q,V+"enter",it,a,ot),Yt.target=nt,Yt.relatedTarget=de,mt=Yt),de=mt,Yt=K&&it?H(K,it,oM):null,K!==null&&E_(gt,Nt,K,Yt,!1),it!==null&&de!==null&&E_(gt,de,it,Yt,!0)))}t:{if(K=J?Ae(J):window,it=K.nodeName&&K.nodeName.toLowerCase(),it==="select"||it==="input"&&K.type==="file")var Vt=Pm;else if(Lm(K))if(zm)Vt=fx;else{Vt=ux;var Ce=lx}else it=K.nodeName,!it||it.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?J&&Zc(J.elementType)&&(Vt=Pm):Vt=cx;if(Vt&&(Vt=Vt(t,J))){Om(gt,Vt,a,ot);break t}Ce&&Ce(t,K,J)}switch(Ce=J?Ae(J):window,t){case"focusin":(Lm(Ce)||Ce.contentEditable==="true")&&(dr=Ce,ff=J,zo=null);break;case"focusout":zo=ff=dr=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,km(gt,a,ot);break;case"selectionchange":if(dx)break;case"keydown":case"keyup":km(gt,a,ot)}var Qt;if(rf)t:{switch(t){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else hr?Um(t,a)&&(ae="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ae="onCompositionStart");ae&&(Cm&&a.locale!=="ko"&&(hr||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&hr&&(Qt=Em()):(Va=ot,tf="value"in Va?Va.value:Va.textContent,hr=!0)),Ce=ku(J,ae),0<Ce.length&&(ae=new Am(ae,t,null,a,ot),gt.push({event:ae,listeners:Ce}),Qt?ae.data=Qt:(Qt=Nm(a),Qt!==null&&(ae.data=Qt)))),(Qt=ix?ax(t,a):sx(t,a))&&(ae=ku(J,"onBeforeInput"),0<ae.length&&(Ce=new Am("onBeforeInput","beforeinput",null,a,ot),gt.push({event:Ce,listeners:ae}),Ce.data=Qt)),iM(gt,t,J,a,ot)}x_(gt,n)})}function ol(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ku(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Co(t,a),u!=null&&r.unshift(ol(t,u,f)),u=Co(t,n),u!=null&&r.push(ol(t,u,f))),t.tag===3)return r;t=t.return}return[]}function oM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function E_(t,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var E=a,O=E.alternate,J=E.stateNode;if(E=E.tag,O!==null&&O===r)break;E!==5&&E!==26&&E!==27||J===null||(O=J,u?(J=Co(a,f),J!=null&&_.unshift(ol(a,J,O))):u||(J=Co(a,f),J!=null&&_.push(ol(a,J,O)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var lM=/\r\n?/g,uM=/\u0000|\uFFFD/g;function T_(t){return(typeof t=="string"?t:""+t).replace(lM,`
`).replace(uM,"")}function b_(t,n){return n=T_(n),T_(t)===n}function He(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ur(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ur(t,""+r);else return;break;case"className":Il(t,"class",r);break;case"tabIndex":Il(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Il(t,a,r);break;case"style":ym(t,r,f);return;case"data":if(n!=="object"){Il(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&He(t,n,"name",u.name,u,null),He(t,n,"formEncType",u.formEncType,u,null),He(t,n,"formMethod",u.formMethod,u,null),He(t,n,"formTarget",u.formTarget,u,null)):(He(t,n,"encType",u.encType,u,null),He(t,n,"method",u.method,u,null),He(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=qi);return;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Bl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":be("beforetoggle",t),be("toggle",t),zl(t,"popover",r);break;case"xlinkActuate":la(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":la(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":la(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":la(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":la(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":la(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":la(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":la(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":la(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":zl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Cy.get(a)||a,zl(t,a,r);else return}Oe=!0}function jh(t,n,a,r,u,f){switch(a){case"style":ym(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ur(t,r);else if(typeof r=="number"||typeof r=="bigint")ur(t,""+r);else return;break;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"onClick":r!=null&&(t.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ye.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Ot]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}Oe=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):zl(t,a,r)}return}Oe=!0}function Pn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(t,n,f,_,a,null)}}u&&He(t,n,"srcSet",a.srcSet,a,null),r&&He(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var E=f=_=u=null,O=null,J=null;for(r in a)if(a.hasOwnProperty(r)){var ot=a[r];if(ot!=null)switch(r){case"name":u=ot;break;case"type":_=ot;break;case"checked":O=ot;break;case"defaultChecked":J=ot;break;case"value":f=ot;break;case"defaultValue":E=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:He(t,n,r,ot,a,null)}}gm(t,f,E,O,J,_,u,!1);return;case"select":be("invalid",t),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":f=E;break;case"defaultValue":_=E;break;case"multiple":r=E;default:He(t,n,u,E,a,null)}n=f,a=_,t.multiple=!!r,n!=null?lr(t,!!r,n,!1):a!=null&&lr(t,!!r,a,!0);return;case"textarea":be("invalid",t),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(E=a[_],E!=null))switch(_){case"value":r=E;break;case"defaultValue":u=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:He(t,n,_,E,a,null)}vm(t,r,u,f);return;case"option":for(O in a)if(a.hasOwnProperty(O)&&(r=a[O],r!=null))switch(O){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:He(t,n,O,r,a,null)}return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(r=0;r<rl.length;r++)be(rl[r],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(r=a[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(t,n,J,r,a,null)}return;default:if(Zc(n)){for(ot in a)a.hasOwnProperty(ot)&&(r=a[ot],r!==void 0&&jh(t,n,ot,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&He(t,n,E,r,a,null))}var cM={};function fM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,E=null,O=null,J=null,ot=null;for(it in a){var gt=a[it];if(a.hasOwnProperty(it)&&gt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":O=gt;default:r.hasOwnProperty(it)||He(t,n,it,null,r,gt)}}for(var K in r){var it=r[K];if(gt=a[K],r.hasOwnProperty(K)&&(it!=null||gt!=null))switch(K){case"type":it!==gt&&(Oe=!0),f=it;break;case"name":it!==gt&&(Oe=!0),u=it;break;case"checked":it!==gt&&(Oe=!0),J=it;break;case"defaultChecked":it!==gt&&(Oe=!0),ot=it;break;case"value":it!==gt&&(Oe=!0),_=it;break;case"defaultValue":it!==gt&&(Oe=!0),E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==gt&&He(t,n,K,it,r,gt)}}Wc(t,_,E,O,J,ot,f,u);return;case"select":it=_=E=K=null;for(f in a)if(O=a[f],a.hasOwnProperty(f)&&O!=null)switch(f){case"value":break;case"multiple":it=O;default:r.hasOwnProperty(f)||He(t,n,f,null,r,O)}for(u in r)if(f=r[u],O=a[u],r.hasOwnProperty(u)&&(f!=null||O!=null))switch(u){case"value":f!==O&&(Oe=!0),K=f;break;case"defaultValue":f!==O&&(Oe=!0),E=f;break;case"multiple":f!==O&&(Oe=!0),_=f;default:f!==O&&He(t,n,u,f,r,O)}n=E,a=_,r=it,K!=null?lr(t,!!a,K,!1):!!r!=!!a&&(n!=null?lr(t,!!a,n,!0):lr(t,!!a,a?[]:"",!1));return;case"textarea":it=K=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:He(t,n,E,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":u!==f&&(Oe=!0),K=u;break;case"defaultValue":u!==f&&(Oe=!0),it=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&He(t,n,_,u,r,f)}_m(t,K,it);return;case"option":for(var Nt in a)if(K=a[Nt],a.hasOwnProperty(Nt)&&K!=null&&!r.hasOwnProperty(Nt))switch(Nt){case"selected":t.selected=!1;break;default:He(t,n,Nt,null,r,K)}for(O in r)if(K=r[O],it=a[O],r.hasOwnProperty(O)&&K!==it&&(K!=null||it!=null))switch(O){case"selected":K!==it&&(Oe=!0),t.selected=K&&typeof K!="function"&&typeof K!="symbol";break;default:He(t,n,O,K,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)K=a[Yt],a.hasOwnProperty(Yt)&&K!=null&&!r.hasOwnProperty(Yt)&&He(t,n,Yt,null,r,K);for(J in r)if(K=r[J],it=a[J],r.hasOwnProperty(J)&&K!==it&&(K!=null||it!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(s(137,n));break;default:He(t,n,J,K,r,it)}return;default:if(Zc(n)){for(var de in a)K=a[de],a.hasOwnProperty(de)&&K!==void 0&&!r.hasOwnProperty(de)&&jh(t,n,de,void 0,r,K);for(ot in r)K=r[ot],it=a[ot],!r.hasOwnProperty(ot)||K===it||K===void 0&&it===void 0||jh(t,n,ot,K,r,it);return}}for(var Q in a)K=a[Q],a.hasOwnProperty(Q)&&K!=null&&!r.hasOwnProperty(Q)&&He(t,n,Q,null,r,K);for(gt in r)K=r[gt],it=a[gt],!r.hasOwnProperty(gt)||K===it||K==null&&it==null||He(t,n,gt,K,r,it)}function A_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,E=u.duration;if(f&&E&&A_(_)){for(_=0,E=u.responseEnd,r+=1;r<a.length;r++){var O=a[r],J=O.startTime;if(J>E)break;var ot=O.transferSize,gt=O.initiatorType;ot&&A_(gt)&&(O=O.responseEnd,_+=ot*(O<E?1:(E-J)/(O-J)))}if(--r,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Zh=null,Kh=null;function ll(t){return t.nodeType===9?t:t.ownerDocument}function R_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function C_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function w_(t,n,a,r){return a=ll(a).createElement(t),a[Dt]=r,a[Ot]=n,Pn(a,t,n),Je(a),a}function Qh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Jh=null;function dM(){var t=window.event;return t&&t.type==="popstate"?t===Jh?!1:(Jh=t,!0):(Jh=null,!1)}var $h=typeof setTimeout=="function"?setTimeout:void 0,pM=typeof clearTimeout=="function"?clearTimeout:void 0,D_=typeof Promise=="function"?Promise:void 0,U_=typeof requestAnimationFrame=="function"?requestAnimationFrame:$h,mM=typeof queueMicrotask=="function"?queueMicrotask:typeof D_<"u"?function(t){return D_.resolve(null).then(t).catch(gM)}:$h;function gM(t){setTimeout(function(){throw t})}function ls(t){return t==="head"}function N_(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Yr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")od(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,od(a);for(var f=a.firstChild;f;){var _=f.nextSibling,E=f.nodeName;f[je]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&od(t.ownerDocument.body);a=u}while(a);Yr(n)}function L_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function O_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function P_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function _M(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function td(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return _M(n,a,t)}function vM(t){return t.documentElement.clientHeight}function SM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function yM(t,n,a,r,u,f,_,E,O){var J=n.nodeType===9?n:n.ownerDocument;try{var ot=J.startViewTransition({update:function(){var K=J.defaultView,it=K.navigation&&K.navigation.transition,Nt=J.fonts.status;r();var Yt=[];if(Nt==="loaded"&&(vM(J),J.fonts.status==="loading"&&Yt.push(J.fonts.ready)),Nt=Yt.length,t!==null)for(var de=t.suspenseyImages,Q=0,V=0;V<de.length;V++){var nt=de[V];if(!nt.complete){var mt=nt.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<K.innerHeight&&mt.left<K.innerWidth){if(Q+=nv(nt),Q>Wu){Yt.length=Nt;break}nt=new Promise(SM.bind(nt)),Yt.push(nt)}}}if(0<Yt.length)return K=Promise.race([Promise.all(Yt),new Promise(function(Vt){return setTimeout(Vt,500)})]).then(u,u),(it?Promise.allSettled([it.finished,K]):K).then(f,f);if(u(),it)return it.finished.then(f,f);f()},types:a});J.__reactViewTransition=ot;var gt=[];return ot.ready.then(function(){for(var K=J.documentElement.getAnimations({subtree:!0}),it=0;it<K.length;it++){var Nt=K[it],Yt=Nt.effect,de=Yt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){gt.push(Nt),Nt=Yt.getKeyframes();for(var Q=de=void 0,V=!0,nt=0;nt<Nt.length;nt++){var mt=Nt[nt],Vt=mt.width;if(de===void 0)de=Vt;else if(de!==Vt){V=!1;break}if(Vt=mt.height,Q===void 0)Q=Vt;else if(Q!==Vt){V=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}V&&de!==void 0&&Q!==void 0&&(Yt.setKeyframes(Nt),V=getComputedStyle(Yt.target,Yt.pseudoElement),V.width!==de||V.height!==Q)&&(V=Nt[0],V.width=de,V.height=Q,V=Nt[Nt.length-1],V.width=de,V.height=Q,Yt.setKeyframes(Nt))}}_()},function(K){J.__reactViewTransition===ot&&(J.__reactViewTransition=null);try{if(typeof K=="object"&&K!==null)switch(K.name){case"InvalidStateError":(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null)}K!==null&&O(K)}finally{r(),u(),_()}}),ot.finished.finally(function(){for(var K=0;K<gt.length;K++)gt[K].cancel();J.__reactViewTransition===ot&&(J.__reactViewTransition=null),E()}),ot}catch{return r(),u(),_(),null}}function Ws(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ws.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ws.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},Ws.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function z_(t){return{name:t,group:new Ws("group",t),imagePair:new Ws("image-pair",t),old:new Ws("old",t),new:new Ws("new",t)}}function fi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}fi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(B_(f,t,n,a)===-1){var _=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(O){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,O):n.handleEvent(O)}),r!==null&&(u=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Hr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),m(this._fragmentFiber.child,!1,xM,t,E,r)}this._eventListeners=f}};function xM(t,n,a,r){return x(t).addEventListener(n,a,r),!1}fi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=B_(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Hr(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,MM,t,a,u),r.splice(n,1),f!==null&&f()}};function MM(t,n,a,r){return x(t).removeEventListener(n,a,r),!1}function Hr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function I_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function B_(t,n,a,r){if(t.length===0)return-1;r=I_(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&I_(f.optionsOrUseCapture)===r)return u}return-1}fi.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Hr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Hr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},fi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,F_,t,void 0,void 0)};function F_(t,n){return t.tag===6?!1:(t=x(t),OM(t,n))}fi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,ed,n,void 0,void 0);for(var a=n.length-1;0<=a&&!F_(n[a],t);a--);};function ed(t,n){return n.push(t),!1}fi.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=x(t),t=ll(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,EM,t,void 0,void 0))};function EM(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}fi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,TM,t,void 0,void 0)};function TM(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}fi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,bM,t,void 0,void 0);for(var a=n=0;a<Oi.length;a++){var r=Oi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Oi[n++]=r}Oi.length=n}};function bM(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var Oi=[],nd=!1;function AM(t,n,a){Oi.push({fragmentInstance:t,observer:n,instance:a}),nd||(nd=!0,PM(function(){nd=!1;var r=Oi;Oi=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}fi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,RM,t,void 0,void 0),t};function RM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}fi.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},fi.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,ed,a,void 0,void 0);var r=x(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),u=x(a[a.length-1]);var f=M(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),O=_&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||O||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||CM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function CM(t,n,a,r,u){var f=Kt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=S(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=H(a,f,j),n===null?n=!1:(m(n,!0,P,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=H(r,f,j),n===null?n=!1:(m(n,!0,D,f,r),f=y,z=y=null,n=f!==null)),n):!1}function H_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}fi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,ed,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=x(r),H_(t,a);return}if(r=x(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=x(u),H_(u,a)):x(u).scrollIntoView(t),r+=a?-1:1}};function wM(t,n){return t=x(t),G_(t,n),!1}function G_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function V_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Hr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,E=0;E<Oi.length;E++){var O=Oi[E];(O.fragmentInstance!==n||O.observer!==f||O.instance!==t)&&(Oi[_++]=O)}Oi.length=_,f.observe(t)}),G_(t,n))}function DM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Hr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?AM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function id(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":id(a),Ee(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function UM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[je])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function NM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mi(t.nextSibling),t===null))return null;return t}function X_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function ad(t){return t.data==="$?"||t.data==="$~"}function sd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function LM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var rd=null;function k_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function q_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function OM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function PM(t){U_(function(){U_(function(n){return t(n)})})}function Y_(t,n,a){switch(n=ll(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function W_(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&He(t,n,r,null,cM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===qi&&(t.onclick=null),Ee(t)}function od(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ee(t)}var Ei=new Map,j_=new Set;function ul(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var xa=Rt.d;Rt.d={f:zM,r:IM,D:BM,C:FM,L:HM,m:GM,X:XM,S:VM,M:kM};function zM(){var t=xa.f(),n=Bu();return t||n}function IM(t){var n=en(t);n!==null&&n.tag===5&&n.type==="form"?Kg(n):xa.r(t)}var Gr=typeof document>"u"?null:document;function Z_(t,n,a){var r=Gr;if(r&&typeof n=="string"&&n){var u=mi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),j_.has(u)||(j_.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Pn(n,"link",t),Je(n),r.head.appendChild(n)))}}function BM(t){xa.D(t),Z_("dns-prefetch",t,null)}function FM(t,n){xa.C(t,n),Z_("preconnect",t,n)}function HM(t,n,a){xa.L(t,n,a);var r=Gr;if(r&&t&&n){var u='link[rel="preload"][as="'+mi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+mi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+mi(a.imageSizes)+'"]')):u+='[href="'+mi(t)+'"]';var f=u;switch(n){case"style":f=Vr(t);break;case"script":f=Xr(t)}if(!(Ei.has(f)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ei.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(cl(f))||n==="script"&&r.querySelector(fl(f))))){var _=r.createElement("link");Pn(_,"link",t),n==="style"&&(_[qe]=!0,_.onload=_.onerror=function(){Fn(_)}),Je(_),r.head.appendChild(_)}}}function GM(t,n){xa.m(t,n);var a=Gr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+mi(r)+'"][href="'+mi(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Xr(t)}if(!Ei.has(f)&&(t=L({rel:"modulepreload",href:t},n),Ei.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fl(f)))return}r=a.createElement("link"),Pn(r,"link",t),Je(r),a.head.appendChild(r)}}}function VM(t,n,a){xa.S(t,n,a);var r=Gr;if(r&&t){var u=Tn(r).hoistableStyles,f=Vr(t);n=n||"default";var _=u.get(f);if(!_){var E={loading:0,preload:null};if(_=r.querySelector(cl(f)))E.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ei.get(f))&&ld(t,a);var O=_=r.createElement("link");Je(O),Pn(O,"link",t),O._p=new Promise(function(J,ot){O.onload=J,O.onerror=ot}),O.addEventListener("load",function(){E.loading|=1}),O.addEventListener("error",function(){E.loading|=2}),E.loading|=4,qu(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:E},u.set(f,_)}}}function XM(t,n){xa.X(t,n);var a=Gr;if(a&&t){var r=Tn(a).hoistableScripts,u=Xr(t),f=r.get(u);f||(f=a.querySelector(fl(u)),f||(t=L({src:t,async:!0},n),(n=Ei.get(u))&&ud(t,n),f=a.createElement("script"),Je(f),Pn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function kM(t,n){xa.M(t,n);var a=Gr;if(a&&t){var r=Tn(a).hoistableScripts,u=Xr(t),f=r.get(u);f||(f=a.querySelector(fl(u)),f||(t=L({src:t,async:!0,type:"module"},n),(n=Ei.get(u))&&ud(t,n),f=a.createElement("script"),Je(f),Pn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function K_(t,n,a,r){var u=(u=U.current)?ul(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Vr(a.href),n=Tn(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Vr(a.href);var f=Tn(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(cl(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Ei.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ei.set(t,f)),qM(u,t,f,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Xr(a),n=Tn(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Vr(t){return'href="'+mi(t)+'"'}function cl(t){return'link[rel="stylesheet"]['+t+"]"}function Q_(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function qM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[qe]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[qe]=!0,n.onload=n.onerror=Fn.bind(null,n),Pn(n,"link",a),Je(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Xr(t){return'[src="'+mi(t)+'"]'}function fl(t){return"script[async]"+t}function J_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+mi(a.href)+'"]');if(r)return n.instance=r,Je(r),r;var u=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Je(r),Pn(r,"style",u),qu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Vr(a.href);var f=t.querySelector(cl(u));if(f)return n.state.loading|=4,n.instance=f,Je(f),f;r=Q_(a),(u=Ei.get(u))&&ld(r,u),f=(t.ownerDocument||t).createElement("link"),Je(f);var _=f;return _._p=new Promise(function(E,O){_.onload=E,_.onerror=O}),Pn(f,"link",r),n.state.loading|=4,qu(f,a.precedence,t),n.instance=f;case"script":return f=Xr(a.src),(u=t.querySelector(fl(f)))?(n.instance=u,Je(u),u):(r=a,(u=Ei.get(f))&&(r=L({},a),ud(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Je(u),Pn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,qu(r,a.precedence,t));return n.instance}function qu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var E=r[_];if(E.dataset.precedence===n)f=E;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ld(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ud(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Yu=null;function $_(t,n,a){if(Yu===null){var r=new Map,u=Yu=new Map;u.set(a,r)}else u=Yu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[je]||f[Dt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var E=r.get(_);E?E.push(f):r.set(_,[f])}}return r}function cd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function YM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function tv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function ev(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function nv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function iv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=nv(n),t.suspenseyImages.push(n)),t=ZM.bind(t),n.decode().then(t,t))}function WM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Vr(r.href),f=n.querySelector(cl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=hl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Je(f);return}f=n.ownerDocument||n,r=Q_(r),(u=Ei.get(u))&&ld(r,u),f=f.createElement("link"),Je(f);var _=f;_._p=new Promise(function(E,O){_.onload=E,_.onerror=O}),Pn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=hl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Wu=0;function jM(t,n){return t.stylesheets&&t.count===0&&Zu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Zu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Wu===0&&(Wu=62500*hM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Zu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Wu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function av(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Zu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function hl(){this.count--,av(this)}function ZM(){this.imgCount--,av(this)}var ju=null;function Zu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ju=new Map,n.forEach(KM,t),ju=null,hl.call(t))}function KM(t,n){if(!(n.state.loading&4)){var a=ju.get(t);if(a)var r=a.get(null);else{a=new Map,ju.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=hl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var kr={$$typeof:G,Provider:null,Consumer:null,_currentValue:qt,_currentValue2:qt,_threadCount:0};function QM(t,n,a,r,u,f,_,E,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ro(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ro(0),this.hiddenUpdates=Ro(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.transitionTypes=null,this.incompleteTransitions=new Map}function sv(t,n,a,r,u,f,_,E,O,J,ot,gt){return t=new QM(t,n,a,_,O,J,ot,gt,E),n=1,f===!0&&(n|=24),f=Kn(3,null,null,n),t.current=f,f.stateNode=t,n=bf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},wf(f),t}function rv(t){return t?(t=gr,t):gr}function ov(t,n,a,r,u,f){u=rv(u),r.context===null?r.context=u:r.pendingContext=u,r=Ka(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Qa(t,r,n),a!==null&&(ti(a,t,n),Xo(a,t,n))}function lv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function fd(t,n){lv(t,n),(t=t.alternate)&&lv(t,n)}function uv(t){if(t.tag===13||t.tag===31){var n=Ds(t,67108864);n!==null&&ti(n,t,67108864),fd(t,67108864)}}function cv(t){if(t.tag===13||t.tag===31){var n=ci();n=lt(n);var a=Ds(t,n);a!==null&&ti(a,t,n),fd(t,n)}}var qr=!0;function JM(t,n,a,r){var u=xt.T;xt.T=null;var f=Rt.p;try{Rt.p=2,hd(t,n,a,r)}finally{Rt.p=f,xt.T=u}}function $M(t,n,a,r){var u=xt.T;xt.T=null;var f=Rt.p;try{Rt.p=8,hd(t,n,a,r)}finally{Rt.p=f,xt.T=u}}function hd(t,n,a,r){if(qr){var u=dd(r);if(u===null)Wh(t,n,r,Ku,a),hv(t,r);else if(eE(u,t,n,a,r))r.stopPropagation();else if(hv(t,r),n&4&&-1<tE.indexOf(t)){for(;u!==null;){var f=en(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=ki(f.pendingLanes);if(_!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var O=1<<31-Bn(_);E.entanglements[1]|=O,_&=~O}ea(f),(ze&6)===0&&(Pu=Z()+500,sl(0))}}break;case 31:case 13:E=Ds(f,2),E!==null&&ti(E,f,2),Bu(),fd(f,2)}if(f=dd(r),f===null&&Wh(t,n,r,Ku,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Wh(t,n,r,null,a)}}function dd(t){return t=Qc(t),pd(t)}var Ku=null;function pd(t){if(Ku=null,t=Kt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Ku=t,null}function fv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Bt()){case dt:return 2;case St:return 8;case Ft:case Gt:return 32;case ce:return 268435456;default:return 32}default:return 32}}var md=!1,us=null,cs=null,fs=null,dl=new Map,pl=new Map,hs=[],tE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function hv(t,n){switch(t){case"focusin":case"focusout":us=null;break;case"dragenter":case"dragleave":cs=null;break;case"mouseover":case"mouseout":fs=null;break;case"pointerover":case"pointerout":dl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(n.pointerId)}}function ml(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=en(n),n!==null&&uv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function eE(t,n,a,r,u){switch(n){case"focusin":return us=ml(us,t,n,a,r,u),!0;case"dragenter":return cs=ml(cs,t,n,a,r,u),!0;case"mouseover":return fs=ml(fs,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return dl.set(f,ml(dl.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,pl.set(f,ml(pl.get(f)||null,t,n,a,r,u)),!0}return!1}function dv(t){var n=Kt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,bt(t.priority,function(){cv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,bt(t.priority,function(){cv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Qu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=dd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Kc=r,a.target.dispatchEvent(r),Kc=null}else return n=en(a),n!==null&&uv(n),t.blockedOn=a,!1;n.shift()}return!0}function pv(t,n,a){Qu(t)&&a.delete(n)}function nE(){md=!1,us!==null&&Qu(us)&&(us=null),cs!==null&&Qu(cs)&&(cs=null),fs!==null&&Qu(fs)&&(fs=null),dl.forEach(pv),pl.forEach(pv)}function Ju(t,n){t.blockedOn===n&&(t.blockedOn=null,md||(md=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,nE)))}var $u=null;function mv(t){$u!==t&&($u=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){$u===t&&($u=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(pd(r||a)===null)continue;break}var f=en(a);f!==null&&(t.splice(n,3),n-=3,Kf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Yr(t){function n(O){return Ju(O,t)}us!==null&&Ju(us,t),cs!==null&&Ju(cs,t),fs!==null&&Ju(fs,t),dl.forEach(n),pl.forEach(n);for(var a=0;a<hs.length;a++){var r=hs[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<hs.length&&(a=hs[0],a.blockedOn===null);)dv(a),a.blockedOn===null&&hs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[Ot]||null;if(typeof f=="function")_||mv(a);else if(_){var E=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[Ot]||null)E=_.formAction;else if(pd(u)!==null)continue}else E=_.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),mv(a)}}}function gv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function gd(t){this._internalRoot=t}tc.prototype.render=gd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ci();ov(a,r,t,n,null,null)},tc.prototype.unmount=gd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;ov(t.current,2,null,t,null,null),Bu(),n[ee]=null}};function tc(t){this._internalRoot=t}tc.prototype.unstable_scheduleHydration=function(t){if(t){var n=et();t={blockedOn:null,target:t,priority:n};for(var a=0;a<hs.length&&n!==0&&n<hs[a].priority;a++);hs.splice(a,0,t),a===0&&dv(t)}};var _v=e.version;if(_v!=="19.3.1")throw Error(s(527,_v,"19.3.1"));Rt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var iE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:xt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ec=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ec.isDisabled&&ec.supportsFiber)try{we=ec.inject(iE),Qe=ec}catch{}}return _l.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=r0,f=o0,_=l0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=sv(t,1,!1,null,null,a,r,null,u,f,_,gv),t[ee]=n.current,Yh(t),new gd(n)},_l.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=r0,_=o0,E=l0,O=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(O=a.formState)),n=sv(t,1,!0,n,a??null,r,u,O,f,_,E,gv),n.context=rv(null),a=n.current,r=ci(),r=lt(r),u=Ka(r),u.callback=null,Qa(a,u,r),a=r,n.current.lanes=a,Rs(n,a),ea(n),t[ee]=n.current,Yh(t),new tc(n)},_l.version="19.3.1",_l}var Rv;function dE(){if(Rv)return Sd.exports;Rv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Sd.exports=hE(),Sd.exports}var pE=dE();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kp="174",fo={ROTATE:0,DOLLY:1,PAN:2},uo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mE=0,Cv=1,gE=2,BS=1,_E=2,Ca=3,Ts=0,ii=1,ia=2,Na=0,ar=1,sp=2,wv=3,Dv=4,vE=5,nr=100,SE=101,yE=102,xE=103,ME=104,EE=200,TE=201,bE=202,AE=203,rp=204,op=205,RE=206,CE=207,wE=208,DE=209,UE=210,NE=211,LE=212,OE=213,PE=214,lp=0,up=1,cp=2,mo=3,fp=4,hp=5,dp=6,pp=7,FS=0,zE=1,IE=2,Es=0,HS=1,GS=2,VS=3,Qp=4,XS=5,kS=6,qS=7,YS=300,go=301,_o=302,mp=303,gp=304,Fc=306,_p=1e3,wa=1001,vp=1002,Gi=1003,BE=1004,nc=1005,Fi=1006,Ed=1007,Ms=1008,za=1009,WS=1010,jS=1011,Rl=1012,Jp=1013,sr=1014,Da=1015,La=1016,$p=1017,tm=1018,vo=1020,ZS=35902,KS=1021,QS=1022,Hi=1023,JS=1024,$S=1025,ho=1026,So=1027,ty=1028,em=1029,ey=1030,nm=1031,im=1033,Rc=33776,Cc=33777,wc=33778,Dc=33779,Sp=35840,yp=35841,xp=35842,Mp=35843,Ep=36196,Tp=37492,bp=37496,Ap=37808,Rp=37809,Cp=37810,wp=37811,Dp=37812,Up=37813,Np=37814,Lp=37815,Op=37816,Pp=37817,zp=37818,Ip=37819,Bp=37820,Fp=37821,Uc=36492,Hp=36494,Gp=36495,ny=36283,Vp=36284,Xp=36285,kp=36286,FE=3200,HE=3201,GE=0,VE=1,xs="",bi="srgb",yo="srgb-linear",zc="linear",Ge="srgb",Wr=7680,Uv=519,XE=512,kE=513,qE=514,iy=515,YE=516,WE=517,jE=518,ZE=519,Nv=35044,Lv="300 es",Ua=2e3,Ic=2001;class rr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nc=Math.PI/180,qp=180/Math.PI;function wl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Gn[o&255]+Gn[o>>8&255]+Gn[o>>16&255]+Gn[o>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[i&63|128]+Gn[i>>8&255]+"-"+Gn[i>>16&255]+Gn[i>>24&255]+Gn[s&255]+Gn[s>>8&255]+Gn[s>>16&255]+Gn[s>>24&255]).toLowerCase()}function Se(o,e,i){return Math.max(e,Math.min(i,o))}function KE(o,e){return(o%e+e)%e}function Td(o,e,i){return(1-i)*o+i*e}function vl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ei(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const QE={DEG2RAD:Nc};class ne{constructor(e=0,i=0){ne.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Se(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(e,i,s,l,c,h,d,p,g){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,p,g)}set(e,i,s,l,c,h,d,p,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],g=s[1],v=s[4],m=s[7],S=s[2],M=s[5],T=s[8],C=l[0],x=l[3],y=l[6],z=l[1],P=l[4],D=l[7],j=l[2],H=l[5],L=l[8];return c[0]=h*C+d*z+p*j,c[3]=h*x+d*P+p*H,c[6]=h*y+d*D+p*L,c[1]=g*C+v*z+m*j,c[4]=g*x+v*P+m*H,c[7]=g*y+v*D+m*L,c[2]=S*C+M*z+T*j,c[5]=S*x+M*P+T*H,c[8]=S*y+M*D+T*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8];return i*h*v-i*d*g-s*c*v+s*d*p+l*c*g-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=v*h-d*g,S=d*p-v*c,M=g*c-h*p,T=i*m+s*S+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=m*C,e[1]=(l*g-v*s)*C,e[2]=(d*s-l*h)*C,e[3]=S*C,e[4]=(v*i-l*p)*C,e[5]=(l*c-d*i)*C,e[6]=M*C,e[7]=(s*p-g*i)*C,e[8]=(h*i-s*c)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const p=Math.cos(c),g=Math.sin(c);return this.set(s*p,s*g,-s*(p*h+g*d)+h+e,-l*g,l*p,-l*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(bd.makeScale(e,i)),this}rotate(e){return this.premultiply(bd.makeRotation(-e)),this}translate(e,i){return this.premultiply(bd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bd=new me;function ay(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Bc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function JE(){const o=Bc("canvas");return o.style.display="block",o}const Ov={};function tr(o){o in Ov||(Ov[o]=!0,console.warn(o))}function $E(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function tT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function eT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Pv=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zv=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nT(){const o={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Ge&&(l.r=Oa(l.r),l.g=Oa(l.g),l.b=Oa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ge&&(l.r=po(l.r),l.g=po(l.g),l.b=po(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===xs?zc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[yo]:{primaries:e,whitePoint:s,transfer:zc,toXYZ:Pv,fromXYZ:zv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:bi},outputColorSpaceConfig:{drawingBufferColorSpace:bi}},[bi]:{primaries:e,whitePoint:s,transfer:Ge,toXYZ:Pv,fromXYZ:zv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:bi}}}),o}const Le=nT();function Oa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function po(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let jr;class iT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{jr===void 0&&(jr=Bc("canvas")),jr.width=e.width,jr.height=e.height;const s=jr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=jr}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Oa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Oa(i[s]/255)*255):i[s]=Oa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let aT=0;class am{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:aT++}),this.uuid=wl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Ad(l[h].image)):c.push(Ad(l[h]))}else c=Ad(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Ad(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?iT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sT=0;class Zn extends rr{constructor(e=Zn.DEFAULT_IMAGE,i=Zn.DEFAULT_MAPPING,s=wa,l=wa,c=Fi,h=Ms,d=Hi,p=za,g=Zn.DEFAULT_ANISOTROPY,v=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sT++}),this.uuid=wl(),this.name="",this.source=new am(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==YS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _p:e.x=e.x-Math.floor(e.x);break;case wa:e.x=e.x<0?0:1;break;case vp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _p:e.y=e.y-Math.floor(e.y);break;case wa:e.y=e.y<0?0:1;break;case vp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=YS;Zn.DEFAULT_ANISOTROPY=1;class un{constructor(e=0,i=0,s=0,l=1){un.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,g=p[0],v=p[4],m=p[8],S=p[1],M=p[5],T=p[9],C=p[2],x=p[6],y=p[10];if(Math.abs(v-S)<.01&&Math.abs(m-C)<.01&&Math.abs(T-x)<.01){if(Math.abs(v+S)<.1&&Math.abs(m+C)<.1&&Math.abs(T+x)<.1&&Math.abs(g+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(g+1)/2,D=(M+1)/2,j=(y+1)/2,H=(v+S)/4,L=(m+C)/4,q=(T+x)/4;return P>D&&P>j?P<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(P),l=H/s,c=L/s):D>j?D<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),s=H/l,c=q/l):j<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(j),s=L/c,l=q/c),this.set(s,l,c,i),this}let z=Math.sqrt((x-T)*(x-T)+(m-C)*(m-C)+(S-v)*(S-v));return Math.abs(z)<.001&&(z=1),this.x=(x-T)/z,this.y=(m-C)/z,this.z=(S-v)/z,this.w=Math.acos((g+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this.w=Se(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this.w=Se(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rT extends rr{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new un(0,0,e,i),this.scissorTest=!1,this.viewport=new un(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Zn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new am(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends rT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class sy extends Zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Gi,this.minFilter=Gi,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class oT extends Zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Gi,this.minFilter=Gi,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ia{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let p=s[l+0],g=s[l+1],v=s[l+2],m=s[l+3];const S=c[h+0],M=c[h+1],T=c[h+2],C=c[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=S,e[i+1]=M,e[i+2]=T,e[i+3]=C;return}if(m!==C||p!==S||g!==M||v!==T){let x=1-d;const y=p*S+g*M+v*T+m*C,z=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const j=Math.sqrt(P),H=Math.atan2(j,y*z);x=Math.sin(x*H)/j,d=Math.sin(d*H)/j}const D=d*z;if(p=p*x+S*D,g=g*x+M*D,v=v*x+T*D,m=m*x+C*D,x===1-d){const j=1/Math.sqrt(p*p+g*g+v*v+m*m);p*=j,g*=j,v*=j,m*=j}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],p=s[l+1],g=s[l+2],v=s[l+3],m=c[h],S=c[h+1],M=c[h+2],T=c[h+3];return e[i]=d*T+v*m+p*M-g*S,e[i+1]=p*T+v*S+g*m-d*M,e[i+2]=g*T+v*M+d*S-p*m,e[i+3]=v*T-d*m-p*S-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(s/2),v=d(l/2),m=d(c/2),S=p(s/2),M=p(l/2),T=p(c/2);switch(h){case"XYZ":this._x=S*v*m+g*M*T,this._y=g*M*m-S*v*T,this._z=g*v*T+S*M*m,this._w=g*v*m-S*M*T;break;case"YXZ":this._x=S*v*m+g*M*T,this._y=g*M*m-S*v*T,this._z=g*v*T-S*M*m,this._w=g*v*m+S*M*T;break;case"ZXY":this._x=S*v*m-g*M*T,this._y=g*M*m+S*v*T,this._z=g*v*T+S*M*m,this._w=g*v*m-S*M*T;break;case"ZYX":this._x=S*v*m-g*M*T,this._y=g*M*m+S*v*T,this._z=g*v*T-S*M*m,this._w=g*v*m+S*M*T;break;case"YZX":this._x=S*v*m+g*M*T,this._y=g*M*m+S*v*T,this._z=g*v*T-S*M*m,this._w=g*v*m-S*M*T;break;case"XZY":this._x=S*v*m-g*M*T,this._y=g*M*m-S*v*T,this._z=g*v*T+S*M*m,this._w=g*v*m+S*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],g=i[2],v=i[6],m=i[10],S=s+d+m;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(v-p)*M,this._y=(c-g)*M,this._z=(h-l)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(c+g)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(c-g)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-l)/M,this._x=(c+g)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,p=i._y,g=i._z,v=i._w;return this._x=s*v+h*d+l*g-c*p,this._y=l*v+h*p+c*d-s*g,this._z=c*v+h*g+s*p-l*d,this._w=h*v-s*d-l*p-c*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*c+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,d),m=Math.sin((1-i)*v)/g,S=Math.sin(i*v)/g;return this._w=h*m+this._w*S,this._x=s*m+this._x*S,this._y=l*m+this._y*S,this._z=c*m+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,i=0,s=0){X.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Iv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Iv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*l-d*s),v=2*(d*i-c*l),m=2*(c*s-h*i);return this.x=i+p*g+h*m-d*v,this.y=s+p*v+d*g-c*m,this.z=l+p*m+c*v-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Rd.copy(this).projectOnVector(e),this.sub(Rd)}reflect(e){return this.sub(Rd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Se(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rd=new X,Iv=new Ia;class Dl{constructor(e=new X(1/0,1/0,1/0),i=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Pi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Pi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Pi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Pi):Pi.fromBufferAttribute(c,h),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ic.copy(s.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),ac.subVectors(this.max,Sl),Zr.subVectors(e.a,Sl),Kr.subVectors(e.b,Sl),Qr.subVectors(e.c,Sl),ps.subVectors(Kr,Zr),ms.subVectors(Qr,Kr),js.subVectors(Zr,Qr);let i=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-js.z,js.y,ps.z,0,-ps.x,ms.z,0,-ms.x,js.z,0,-js.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-js.y,js.x,0];return!Cd(i,Zr,Kr,Qr,ac)||(i=[1,0,0,0,1,0,0,0,1],!Cd(i,Zr,Kr,Qr,ac))?!1:(sc.crossVectors(ps,ms),i=[sc.x,sc.y,sc.z],Cd(i,Zr,Kr,Qr,ac))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ma=[new X,new X,new X,new X,new X,new X,new X,new X],Pi=new X,ic=new Dl,Zr=new X,Kr=new X,Qr=new X,ps=new X,ms=new X,js=new X,Sl=new X,ac=new X,sc=new X,Zs=new X;function Cd(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){Zs.fromArray(o,c);const d=l.x*Math.abs(Zs.x)+l.y*Math.abs(Zs.y)+l.z*Math.abs(Zs.z),p=e.dot(Zs),g=i.dot(Zs),v=s.dot(Zs);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>d)return!1}return!0}const lT=new Dl,yl=new X,wd=new X;class sm{constructor(e=new X,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):lT.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yl.subVectors(e,this.center);const i=yl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(yl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yl.copy(e.center).add(wd)),this.expandByPoint(yl.copy(e.center).sub(wd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ea=new X,Dd=new X,rc=new X,gs=new X,Ud=new X,oc=new X,Nd=new X;class Hc{constructor(e=new X,i=new X(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ea)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ea.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ea.copy(this.origin).addScaledVector(this.direction,i),Ea.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Dd.copy(e).add(i).multiplyScalar(.5),rc.copy(i).sub(e).normalize(),gs.copy(this.origin).sub(Dd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(rc),d=gs.dot(this.direction),p=-gs.dot(rc),g=gs.lengthSq(),v=Math.abs(1-h*h);let m,S,M,T;if(v>0)if(m=h*p-d,S=h*d-p,T=c*v,m>=0)if(S>=-T)if(S<=T){const C=1/v;m*=C,S*=C,M=m*(m+h*S+2*d)+S*(h*m+S+2*p)+g}else S=c,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;else S=-c,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;else S<=-T?(m=Math.max(0,-(-h*c+d)),S=m>0?-c:Math.min(Math.max(-c,-p),c),M=-m*m+S*(S+2*p)+g):S<=T?(m=0,S=Math.min(Math.max(-c,-p),c),M=S*(S+2*p)+g):(m=Math.max(0,-(h*c+d)),S=m>0?c:Math.min(Math.max(-c,-p),c),M=-m*m+S*(S+2*p)+g);else S=h>0?-c:c,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Dd).addScaledVector(rc,S),M}intersectSphere(e,i){Ea.subVectors(e.center,this.origin);const s=Ea.dot(this.direction),l=Ea.dot(Ea)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,p;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,S=this.origin;return g>=0?(s=(e.min.x-S.x)*g,l=(e.max.x-S.x)*g):(s=(e.max.x-S.x)*g,l=(e.min.x-S.x)*g),v>=0?(c=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(c=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-S.z)*m,p=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,p=(e.min.z-S.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Ea)!==null}intersectTriangle(e,i,s,l,c){Ud.subVectors(i,e),oc.subVectors(s,e),Nd.crossVectors(Ud,oc);let h=this.direction.dot(Nd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;gs.subVectors(this.origin,e);const p=d*this.direction.dot(oc.crossVectors(gs,oc));if(p<0)return null;const g=d*this.direction.dot(Ud.cross(gs));if(g<0||p+g>h)return null;const v=-d*gs.dot(Nd);return v<0?null:this.at(v/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e{constructor(e,i,s,l,c,h,d,p,g,v,m,S,M,T,C,x){$e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,p,g,v,m,S,M,T,C,x)}set(e,i,s,l,c,h,d,p,g,v,m,S,M,T,C,x){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=c,y[5]=h,y[9]=d,y[13]=p,y[2]=g,y[6]=v,y[10]=m,y[14]=S,y[3]=M,y[7]=T,y[11]=C,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Jr.setFromMatrixColumn(e,0).length(),c=1/Jr.setFromMatrixColumn(e,1).length(),h=1/Jr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),g=Math.sin(l),v=Math.cos(c),m=Math.sin(c);if(e.order==="XYZ"){const S=h*v,M=h*m,T=d*v,C=d*m;i[0]=p*v,i[4]=-p*m,i[8]=g,i[1]=M+T*g,i[5]=S-C*g,i[9]=-d*p,i[2]=C-S*g,i[6]=T+M*g,i[10]=h*p}else if(e.order==="YXZ"){const S=p*v,M=p*m,T=g*v,C=g*m;i[0]=S+C*d,i[4]=T*d-M,i[8]=h*g,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-T,i[6]=C+S*d,i[10]=h*p}else if(e.order==="ZXY"){const S=p*v,M=p*m,T=g*v,C=g*m;i[0]=S-C*d,i[4]=-h*m,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*v,i[9]=C-S*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const S=h*v,M=h*m,T=d*v,C=d*m;i[0]=p*v,i[4]=T*g-M,i[8]=S*g+C,i[1]=p*m,i[5]=C*g+S,i[9]=M*g-T,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const S=h*p,M=h*g,T=d*p,C=d*g;i[0]=p*v,i[4]=C-S*m,i[8]=T*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-g*v,i[6]=M*m+T,i[10]=S-C*m}else if(e.order==="XZY"){const S=h*p,M=h*g,T=d*p,C=d*g;i[0]=p*v,i[4]=-m,i[8]=g*v,i[1]=S*m+C,i[5]=h*v,i[9]=M*m-T,i[2]=T*m-M,i[6]=d*v,i[10]=C*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uT,e,cT)}lookAt(e,i,s){const l=this.elements;return hi.subVectors(e,i),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),_s.crossVectors(s,hi),_s.lengthSq()===0&&(Math.abs(s.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),_s.crossVectors(s,hi)),_s.normalize(),lc.crossVectors(hi,_s),l[0]=_s.x,l[4]=lc.x,l[8]=hi.x,l[1]=_s.y,l[5]=lc.y,l[9]=hi.y,l[2]=_s.z,l[6]=lc.z,l[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],g=s[12],v=s[1],m=s[5],S=s[9],M=s[13],T=s[2],C=s[6],x=s[10],y=s[14],z=s[3],P=s[7],D=s[11],j=s[15],H=l[0],L=l[4],q=l[8],N=l[12],R=l[1],F=l[5],ct=l[9],st=l[13],k=l[2],G=l[6],B=l[10],tt=l[14],Y=l[3],ht=l[7],pt=l[11],Et=l[15];return c[0]=h*H+d*R+p*k+g*Y,c[4]=h*L+d*F+p*G+g*ht,c[8]=h*q+d*ct+p*B+g*pt,c[12]=h*N+d*st+p*tt+g*Et,c[1]=v*H+m*R+S*k+M*Y,c[5]=v*L+m*F+S*G+M*ht,c[9]=v*q+m*ct+S*B+M*pt,c[13]=v*N+m*st+S*tt+M*Et,c[2]=T*H+C*R+x*k+y*Y,c[6]=T*L+C*F+x*G+y*ht,c[10]=T*q+C*ct+x*B+y*pt,c[14]=T*N+C*st+x*tt+y*Et,c[3]=z*H+P*R+D*k+j*Y,c[7]=z*L+P*F+D*G+j*ht,c[11]=z*q+P*ct+D*B+j*pt,c[15]=z*N+P*st+D*tt+j*Et,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],p=e[9],g=e[13],v=e[2],m=e[6],S=e[10],M=e[14],T=e[3],C=e[7],x=e[11],y=e[15];return T*(+c*p*m-l*g*m-c*d*S+s*g*S+l*d*M-s*p*M)+C*(+i*p*M-i*g*S+c*h*S-l*h*M+l*g*v-c*p*v)+x*(+i*g*m-i*d*M-c*h*m+s*h*M+c*d*v-s*g*v)+y*(-l*d*v-i*p*m+i*d*S+l*h*m-s*h*S+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=e[9],S=e[10],M=e[11],T=e[12],C=e[13],x=e[14],y=e[15],z=m*x*g-C*S*g+C*p*M-d*x*M-m*p*y+d*S*y,P=T*S*g-v*x*g-T*p*M+h*x*M+v*p*y-h*S*y,D=v*C*g-T*m*g+T*d*M-h*C*M-v*d*y+h*m*y,j=T*m*p-v*C*p-T*d*S+h*C*S+v*d*x-h*m*x,H=i*z+s*P+l*D+c*j;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/H;return e[0]=z*L,e[1]=(C*S*c-m*x*c-C*l*M+s*x*M+m*l*y-s*S*y)*L,e[2]=(d*x*c-C*p*c+C*l*g-s*x*g-d*l*y+s*p*y)*L,e[3]=(m*p*c-d*S*c-m*l*g+s*S*g+d*l*M-s*p*M)*L,e[4]=P*L,e[5]=(v*x*c-T*S*c+T*l*M-i*x*M-v*l*y+i*S*y)*L,e[6]=(T*p*c-h*x*c-T*l*g+i*x*g+h*l*y-i*p*y)*L,e[7]=(h*S*c-v*p*c+v*l*g-i*S*g-h*l*M+i*p*M)*L,e[8]=D*L,e[9]=(T*m*c-v*C*c-T*s*M+i*C*M+v*s*y-i*m*y)*L,e[10]=(h*C*c-T*d*c+T*s*g-i*C*g-h*s*y+i*d*y)*L,e[11]=(v*d*c-h*m*c-v*s*g+i*m*g+h*s*M-i*d*M)*L,e[12]=j*L,e[13]=(v*C*l-T*m*l+T*s*S-i*C*S-v*s*x+i*m*x)*L,e[14]=(T*d*l-h*C*l-T*s*p+i*C*p+h*s*x-i*d*x)*L,e[15]=(h*m*l-v*d*l+v*s*p-i*m*p-h*s*S+i*d*S)*L,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,p=e.z,g=c*h,v=c*d;return this.set(g*h+s,g*d-l*p,g*p+l*d,0,g*d+l*p,v*d+s,v*p-l*h,0,g*p-l*d,v*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,g=c+c,v=h+h,m=d+d,S=c*g,M=c*v,T=c*m,C=h*v,x=h*m,y=d*m,z=p*g,P=p*v,D=p*m,j=s.x,H=s.y,L=s.z;return l[0]=(1-(C+y))*j,l[1]=(M+D)*j,l[2]=(T-P)*j,l[3]=0,l[4]=(M-D)*H,l[5]=(1-(S+y))*H,l[6]=(x+z)*H,l[7]=0,l[8]=(T+P)*L,l[9]=(x-z)*L,l[10]=(1-(S+C))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=Jr.set(l[0],l[1],l[2]).length();const h=Jr.set(l[4],l[5],l[6]).length(),d=Jr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],zi.copy(this);const g=1/c,v=1/h,m=1/d;return zi.elements[0]*=g,zi.elements[1]*=g,zi.elements[2]*=g,zi.elements[4]*=v,zi.elements[5]*=v,zi.elements[6]*=v,zi.elements[8]*=m,zi.elements[9]*=m,zi.elements[10]*=m,i.setFromRotationMatrix(zi),s.x=c,s.y=h,s.z=d,this}makePerspective(e,i,s,l,c,h,d=Ua){const p=this.elements,g=2*c/(i-e),v=2*c/(s-l),m=(i+e)/(i-e),S=(s+l)/(s-l);let M,T;if(d===Ua)M=-(h+c)/(h-c),T=-2*h*c/(h-c);else if(d===Ic)M=-h/(h-c),T=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=Ua){const p=this.elements,g=1/(i-e),v=1/(s-l),m=1/(h-c),S=(i+e)*g,M=(s+l)*v;let T,C;if(d===Ua)T=(h+c)*m,C=-2*m;else if(d===Ic)T=c*m,C=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=C,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Jr=new X,zi=new $e,uT=new X(0,0,0),cT=new X(1,1,1),_s=new X,lc=new X,hi=new X,Bv=new $e,Fv=new Ia;class Ba{constructor(e=0,i=0,s=0,l=Ba.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],g=l[5],v=l[9],m=l[2],S=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,c),this._z=0);break;case"ZXY":this._x=Math.asin(Se(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Se(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,c)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Bv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Fv.setFromEuler(this),this.setFromQuaternion(Fv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ba.DEFAULT_ORDER="XYZ";class rm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fT=0;const Hv=new X,$r=new Ia,Ta=new $e,uc=new X,xl=new X,hT=new X,dT=new Ia,Gv=new X(1,0,0),Vv=new X(0,1,0),Xv=new X(0,0,1),kv={type:"added"},pT={type:"removed"},to={type:"childadded",child:null},Ld={type:"childremoved",child:null};class pi extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fT++}),this.uuid=wl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pi.DEFAULT_UP.clone();const e=new X,i=new Ba,s=new Ia,l=new X(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new $e},normalMatrix:{value:new me}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=pi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return $r.setFromAxisAngle(e,i),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,i){return $r.setFromAxisAngle(e,i),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(Gv,e)}rotateY(e){return this.rotateOnAxis(Vv,e)}rotateZ(e){return this.rotateOnAxis(Xv,e)}translateOnAxis(e,i){return Hv.copy(e).applyQuaternion(this.quaternion),this.position.add(Hv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Gv,e)}translateY(e){return this.translateOnAxis(Vv,e)}translateZ(e){return this.translateOnAxis(Xv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ta.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?uc.copy(e):uc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ta.lookAt(xl,uc,this.up):Ta.lookAt(uc,xl,this.up),this.quaternion.setFromRotationMatrix(Ta),l&&(Ta.extractRotation(l.matrixWorld),$r.setFromRotationMatrix(Ta),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kv),to.child=e,this.dispatchEvent(to),to.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(pT),Ld.child=e,this.dispatchEvent(Ld),Ld.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kv),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,e,hT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,dT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const m=p[g];c(e.shapes,m)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(c(e.materials,this.material[p]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),v=h(e.images),m=h(e.shapes),S=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const p=[];for(const g in d){const v=d[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}pi.DEFAULT_UP=new X(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ii=new X,ba=new X,Od=new X,Aa=new X,eo=new X,no=new X,qv=new X,Pd=new X,zd=new X,Id=new X,Bd=new un,Fd=new un,Hd=new un;class Bi{constructor(e=new X,i=new X,s=new X){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ii.subVectors(e,i),l.cross(Ii);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Ii.subVectors(l,i),ba.subVectors(s,i),Od.subVectors(e,i);const h=Ii.dot(Ii),d=Ii.dot(ba),p=Ii.dot(Od),g=ba.dot(ba),v=ba.dot(Od),m=h*g-d*d;if(m===0)return c.set(0,0,0),null;const S=1/m,M=(g*p-d*v)*S,T=(h*v-d*p)*S;return c.set(1-M-T,T,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Aa)===null?!1:Aa.x>=0&&Aa.y>=0&&Aa.x+Aa.y<=1}static getInterpolation(e,i,s,l,c,h,d,p){return this.getBarycoord(e,i,s,l,Aa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Aa.x),p.addScaledVector(h,Aa.y),p.addScaledVector(d,Aa.z),p)}static getInterpolatedAttribute(e,i,s,l,c,h){return Bd.setScalar(0),Fd.setScalar(0),Hd.setScalar(0),Bd.fromBufferAttribute(e,i),Fd.fromBufferAttribute(e,s),Hd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Bd,c.x),h.addScaledVector(Fd,c.y),h.addScaledVector(Hd,c.z),h}static isFrontFacing(e,i,s,l){return Ii.subVectors(s,i),ba.subVectors(e,i),Ii.cross(ba).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),ba.subVectors(this.a,this.b),Ii.cross(ba).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Bi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Bi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;eo.subVectors(l,s),no.subVectors(c,s),Pd.subVectors(e,s);const p=eo.dot(Pd),g=no.dot(Pd);if(p<=0&&g<=0)return i.copy(s);zd.subVectors(e,l);const v=eo.dot(zd),m=no.dot(zd);if(v>=0&&m<=v)return i.copy(l);const S=p*m-v*g;if(S<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(eo,h);Id.subVectors(e,c);const M=eo.dot(Id),T=no.dot(Id);if(T>=0&&M<=T)return i.copy(c);const C=M*g-p*T;if(C<=0&&g>=0&&T<=0)return d=g/(g-T),i.copy(s).addScaledVector(no,d);const x=v*T-M*m;if(x<=0&&m-v>=0&&M-T>=0)return qv.subVectors(c,l),d=(m-v)/(m-v+(M-T)),i.copy(l).addScaledVector(qv,d);const y=1/(x+C+S);return h=C*y,d=S*y,i.copy(s).addScaledVector(eo,h).addScaledVector(no,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ry={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},cc={h:0,s:0,l:0};function Gd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class $t{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Le.workingColorSpace){if(e=KE(e,1),i=Se(i,0,1),s=Se(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Gd(h,c,e+1/3),this.g=Gd(h,c,e),this.b=Gd(h,c,e-1/3)}return Le.toWorkingColorSpace(this,l),this}setStyle(e,i=bi){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=bi){const s=ry[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bi){return Le.fromWorkingColorSpace(Vn.copy(this),e),Math.round(Se(Vn.r*255,0,255))*65536+Math.round(Se(Vn.g*255,0,255))*256+Math.round(Se(Vn.b*255,0,255))}getHexString(e=bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.fromWorkingColorSpace(Vn.copy(this),i);const s=Vn.r,l=Vn.g,c=Vn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,g;const v=(d+h)/2;if(d===h)p=0,g=0;else{const m=h-d;switch(g=v<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-c)/m+(l<c?6:0);break;case l:p=(c-s)/m+2;break;case c:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Le.workingColorSpace){return Le.fromWorkingColorSpace(Vn.copy(this),i),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=bi){Le.fromWorkingColorSpace(Vn.copy(this),e);const i=Vn.r,s=Vn.g,l=Vn.b;return e!==bi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+i,vs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(vs),e.getHSL(cc);const s=Td(vs.h,cc.h,i),l=Td(vs.s,cc.s,i),c=Td(vs.l,cc.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new $t;$t.NAMES=ry;let mT=0;class Gc extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mT++}),this.uuid=wl(),this.name="",this.type="Material",this.blending=ar,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rp,this.blendDst=op,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(s.blending=this.blending),this.side!==Ts&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==rp&&(s.blendSrc=this.blendSrc),this.blendDst!==op&&(s.blendDst=this.blendDst),this.blendEquation!==nr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class om extends Gc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ba,this.combine=FS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new X,fc=new ne;let gT=0;class Xi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Nv,this.updateRanges=[],this.gpuType=Da,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)fc.fromBufferAttribute(this,i),fc.applyMatrix3(e),this.setXY(i,fc.x,fc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=vl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=ei(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=vl(i,this.array)),i}setX(e,i){return this.normalized&&(i=ei(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=vl(i,this.array)),i}setY(e,i){return this.normalized&&(i=ei(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=vl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ei(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=vl(i,this.array)),i}setW(e,i){return this.normalized&&(i=ei(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=ei(i,this.array),s=ei(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=ei(i,this.array),s=ei(s,this.array),l=ei(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=ei(i,this.array),s=ei(s,this.array),l=ei(l,this.array),c=ei(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nv&&(e.usage=this.usage),e}}class oy extends Xi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class ly extends Xi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Pa extends Xi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let _T=0;const Ti=new $e,Vd=new pi,io=new X,di=new Dl,Ml=new Dl,Cn=new X;class Fa extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_T++}),this.uuid=wl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ay(e)?ly:oy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new me().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,i,s){return Ti.makeTranslation(e,i,s),this.applyMatrix4(Ti),this}scale(e,i,s){return Ti.makeScale(e,i,s),this.applyMatrix4(Ti),this}lookAt(e){return Vd.lookAt(e),Vd.updateMatrix(),this.applyMatrix4(Vd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Pa(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];di.setFromBufferAttribute(c),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const s=this.boundingSphere.center;if(di.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Ml.setFromBufferAttribute(d),this.morphTargetsRelative?(Cn.addVectors(di.min,Ml.min),di.expandByPoint(Cn),Cn.addVectors(di.max,Ml.max),di.expandByPoint(Cn)):(di.expandByPoint(Ml.min),di.expandByPoint(Ml.max))}di.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)Cn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Cn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)Cn.fromBufferAttribute(d,g),p&&(io.fromBufferAttribute(e,g),Cn.add(io)),l=Math.max(l,s.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let q=0;q<s.count;q++)d[q]=new X,p[q]=new X;const g=new X,v=new X,m=new X,S=new ne,M=new ne,T=new ne,C=new X,x=new X;function y(q,N,R){g.fromBufferAttribute(s,q),v.fromBufferAttribute(s,N),m.fromBufferAttribute(s,R),S.fromBufferAttribute(c,q),M.fromBufferAttribute(c,N),T.fromBufferAttribute(c,R),v.sub(g),m.sub(g),M.sub(S),T.sub(S);const F=1/(M.x*T.y-T.x*M.y);isFinite(F)&&(C.copy(v).multiplyScalar(T.y).addScaledVector(m,-M.y).multiplyScalar(F),x.copy(m).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(F),d[q].add(C),d[N].add(C),d[R].add(C),p[q].add(x),p[N].add(x),p[R].add(x))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let q=0,N=z.length;q<N;++q){const R=z[q],F=R.start,ct=R.count;for(let st=F,k=F+ct;st<k;st+=3)y(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const P=new X,D=new X,j=new X,H=new X;function L(q){j.fromBufferAttribute(l,q),H.copy(j);const N=d[q];P.copy(N),P.sub(j.multiplyScalar(j.dot(N))).normalize(),D.crossVectors(H,N);const F=D.dot(p[q])<0?-1:1;h.setXYZW(q,P.x,P.y,P.z,F)}for(let q=0,N=z.length;q<N;++q){const R=z[q],F=R.start,ct=R.count;for(let st=F,k=F+ct;st<k;st+=3)L(e.getX(st+0)),L(e.getX(st+1)),L(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Xi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const l=new X,c=new X,h=new X,d=new X,p=new X,g=new X,v=new X,m=new X;if(e)for(let S=0,M=e.count;S<M;S+=3){const T=e.getX(S+0),C=e.getX(S+1),x=e.getX(S+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,x),v.subVectors(h,c),m.subVectors(l,c),v.cross(m),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,C),g.fromBufferAttribute(s,x),d.add(v),p.add(v),g.add(v),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(C,p.x,p.y,p.z),s.setXYZ(x,g.x,g.y,g.z)}else for(let S=0,M=i.count;S<M;S+=3)l.fromBufferAttribute(i,S+0),c.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,c),m.subVectors(l,c),v.cross(m),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Cn.fromBufferAttribute(e,i),Cn.normalize(),e.setXYZ(i,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(d,p){const g=d.array,v=d.itemSize,m=d.normalized,S=new g.constructor(p.length*v);let M=0,T=0;for(let C=0,x=p.length;C<x;C++){d.isInterleavedBufferAttribute?M=p[C]*d.data.stride+d.offset:M=p[C]*v;for(let y=0;y<v;y++)S[T++]=g[M++]}return new Xi(S,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Fa,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],g=e(p,s);i.setAttribute(d,g)}const c=this.morphAttributes;for(const d in c){const p=[],g=c[d];for(let v=0,m=g.length;v<m;v++){const S=g[v],M=e(S,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let m=0,S=g.length;m<S;m++){const M=g[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const c=e.morphAttributes;for(const g in c){const v=[],m=c[g];for(let S=0,M=m.length;S<M;S++)v.push(m[S].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,v=h.length;g<v;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yv=new $e,Ks=new Hc,hc=new sm,Wv=new X,dc=new X,pc=new X,mc=new X,Xd=new X,gc=new X,jv=new X,_c=new X;class Ci extends pi{constructor(e=new Fa,i=new om){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){gc.set(0,0,0);for(let p=0,g=c.length;p<g;p++){const v=d[p],m=c[p];v!==0&&(Xd.fromBufferAttribute(m,e),h?gc.addScaledVector(Xd,v):gc.addScaledVector(Xd.sub(i),v))}i.add(gc)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),hc.copy(s.boundingSphere),hc.applyMatrix4(c),Ks.copy(e.ray).recast(e.near),!(hc.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(hc,Wv)===null||Ks.origin.distanceToSquared(Wv)>(e.far-e.near)**2))&&(Yv.copy(c).invert(),Ks.copy(e.ray).applyMatrix4(Yv),!(s.boundingBox!==null&&Ks.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Ks)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,g=c.attributes.uv,v=c.attributes.uv1,m=c.attributes.normal,S=c.groups,M=c.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,C=S.length;T<C;T++){const x=S[T],y=h[x.materialIndex],z=Math.max(x.start,M.start),P=Math.min(d.count,Math.min(x.start+x.count,M.start+M.count));for(let D=z,j=P;D<j;D+=3){const H=d.getX(D),L=d.getX(D+1),q=d.getX(D+2);l=vc(this,y,e,s,g,v,m,H,L,q),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let x=T,y=C;x<y;x+=3){const z=d.getX(x),P=d.getX(x+1),D=d.getX(x+2);l=vc(this,h,e,s,g,v,m,z,P,D),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,C=S.length;T<C;T++){const x=S[T],y=h[x.materialIndex],z=Math.max(x.start,M.start),P=Math.min(p.count,Math.min(x.start+x.count,M.start+M.count));for(let D=z,j=P;D<j;D+=3){const H=D,L=D+1,q=D+2;l=vc(this,y,e,s,g,v,m,H,L,q),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),C=Math.min(p.count,M.start+M.count);for(let x=T,y=C;x<y;x+=3){const z=x,P=x+1,D=x+2;l=vc(this,h,e,s,g,v,m,z,P,D),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function vT(o,e,i,s,l,c,h,d){let p;if(e.side===ii?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,e.side===Ts,d),p===null)return null;_c.copy(d),_c.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(_c);return g<i.near||g>i.far?null:{distance:g,point:_c.clone(),object:o}}function vc(o,e,i,s,l,c,h,d,p,g){o.getVertexPosition(d,dc),o.getVertexPosition(p,pc),o.getVertexPosition(g,mc);const v=vT(o,e,i,s,dc,pc,mc,jv);if(v){const m=new X;Bi.getBarycoord(jv,dc,pc,mc,m),l&&(v.uv=Bi.getInterpolatedAttribute(l,d,p,g,m,new ne)),c&&(v.uv1=Bi.getInterpolatedAttribute(c,d,p,g,m,new ne)),h&&(v.normal=Bi.getInterpolatedAttribute(h,d,p,g,m,new X),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:p,c:g,normal:new X,materialIndex:0};Bi.getNormal(dc,pc,mc,S.normal),v.face=S,v.barycoord=m}return v}class Ul extends Fa{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],g=[],v=[],m=[];let S=0,M=0;T("z","y","x",-1,-1,s,i,e,h,c,0),T("z","y","x",1,-1,s,i,-e,h,c,1),T("x","z","y",1,1,e,s,i,l,h,2),T("x","z","y",1,-1,e,s,-i,l,h,3),T("x","y","z",1,-1,e,i,s,l,c,4),T("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new Pa(g,3)),this.setAttribute("normal",new Pa(v,3)),this.setAttribute("uv",new Pa(m,2));function T(C,x,y,z,P,D,j,H,L,q,N){const R=D/L,F=j/q,ct=D/2,st=j/2,k=H/2,G=L+1,B=q+1;let tt=0,Y=0;const ht=new X;for(let pt=0;pt<B;pt++){const Et=pt*F-st;for(let Pt=0;Pt<G;Pt++){const jt=Pt*R-ct;ht[C]=jt*z,ht[x]=Et*P,ht[y]=k,g.push(ht.x,ht.y,ht.z),ht[C]=0,ht[x]=0,ht[y]=H>0?1:-1,v.push(ht.x,ht.y,ht.z),m.push(Pt/L),m.push(1-pt/q),tt+=1}}for(let pt=0;pt<q;pt++)for(let Et=0;Et<L;Et++){const Pt=S+Et+G*pt,jt=S+Et+G*(pt+1),A=S+(Et+1)+G*(pt+1),W=S+(Et+1)+G*pt;p.push(Pt,jt,W),p.push(jt,A,W),Y+=6}d.addGroup(M,Y,N),M+=Y,S+=tt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function jn(o){const e={};for(let i=0;i<o.length;i++){const s=xo(o[i]);for(const l in s)e[l]=s[l]}return e}function ST(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function uy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const Cl={clone:xo,merge:jn};var yT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xn extends Gc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yT,this.fragmentShader=xT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=ST(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class cy extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Ua}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new X,Zv=new ne,Kv=new ne;class Ai extends cy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=qp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qp*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,i){return this.getViewBounds(e,Zv,Kv),i.subVectors(Kv,Zv)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Nc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/g,l*=h.width/p,s*=h.height/g}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ao=-90,so=1;class MT extends pi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ai(ao,so,e,i);l.layers=this.layers,this.add(l);const c=new Ai(ao,so,e,i);c.layers=this.layers,this.add(c);const h=new Ai(ao,so,e,i);h.layers=this.layers,this.add(h);const d=new Ai(ao,so,e,i);d.layers=this.layers,this.add(d);const p=new Ai(ao,so,e,i);p.layers=this.layers,this.add(p);const g=new Ai(ao,so,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const g of i)this.remove(g);if(e===Ua)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ic)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,g,v]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=C,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(m,S,M),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class fy extends Zn{constructor(e,i,s,l,c,h,d,p,g,v){e=e!==void 0?e:[],i=i!==void 0?i:go,super(e,i,s,l,c,h,d,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ET extends Vi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new fy(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Fi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Ul(5,5,5),c=new Xn({name:"CubemapFromEquirect",uniforms:xo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ii,blending:Na});c.uniforms.tEquirect.value=i;const h=new Ci(l,c),d=i.minFilter;return i.minFilter===Ms&&(i.minFilter=Fi),new MT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}class Tl extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const TT={type:"move"};class kd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const C of e.hand.values()){const x=i.getJointPose(C,s),y=this._getHandJoint(g,C);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],S=v.position.distanceTo(m.position),M=.02,T=.005;g.inputState.pinching&&S>M+T?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&S<=M-T&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(TT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Tl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class bT extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ba,this.environmentIntensity=1,this.environmentRotation=new Ba,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Ra extends Xi{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qd=new X,AT=new X,RT=new me;class ys{constructor(e=new X(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=qd.subVectors(s,i).cross(AT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(qd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||RT.getNormalMatrix(e),l=this.coplanarPoint(qd).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qs=new sm,Sc=new X;class hy{constructor(e=new ys,i=new ys,s=new ys,l=new ys,c=new ys,h=new ys){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ua){const s=this.planes,l=e.elements,c=l[0],h=l[1],d=l[2],p=l[3],g=l[4],v=l[5],m=l[6],S=l[7],M=l[8],T=l[9],C=l[10],x=l[11],y=l[12],z=l[13],P=l[14],D=l[15];if(s[0].setComponents(p-c,S-g,x-M,D-y).normalize(),s[1].setComponents(p+c,S+g,x+M,D+y).normalize(),s[2].setComponents(p+h,S+v,x+T,D+z).normalize(),s[3].setComponents(p-h,S-v,x-T,D-z).normalize(),s[4].setComponents(p-d,S-m,x-C,D-P).normalize(),i===Ua)s[5].setComponents(p+d,S+m,x+C,D+P).normalize();else if(i===Ic)s[5].setComponents(d,m,C,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){return Qs.center.set(0,0,0),Qs.radius=.7071067811865476,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Sc.x=l.normal.x>0?e.max.x:e.min.x,Sc.y=l.normal.y>0?e.max.y:e.min.y,Sc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class CT extends Zn{constructor(e,i,s,l,c,h,d,p,g){super(e,i,s,l,c,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dy extends Zn{constructor(e,i,s,l,c,h,d,p,g,v=ho){if(v!==ho&&v!==So)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===ho&&(s=sr),s===void 0&&v===So&&(s=vo),super(null,l,c,h,d,p,v,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Gi,this.minFilter=p!==void 0?p:Gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new am(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class wT{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=e;h++)s=this.getPoint(h/e),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const s=this.getLengths();let l=0;const c=s.length;let h;i?h=i:h=e*s[c-1];let d=0,p=c-1,g;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),g=s[l]-h,g<0)d=l+1;else if(g>0)p=l-1;else{p=l;break}if(l=p,s[l]===h)return l/(c-1);const v=s[l],S=s[l+1]-v,M=(h-v)/S;return(l+M)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),p=i||(h.isVector2?new ne:new X);return p.copy(d).sub(h).normalize(),p}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i=!1){const s=new X,l=[],c=[],h=[],d=new X,p=new $e;for(let M=0;M<=e;M++){const T=M/e;l[M]=this.getTangentAt(T,new X)}c[0]=new X,h[0]=new X;let g=Number.MAX_VALUE;const v=Math.abs(l[0].x),m=Math.abs(l[0].y),S=Math.abs(l[0].z);v<=g&&(g=v,s.set(1,0,0)),m<=g&&(g=m,s.set(0,1,0)),S<=g&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let M=1;M<=e;M++){if(c[M]=c[M-1].clone(),h[M]=h[M-1].clone(),d.crossVectors(l[M-1],l[M]),d.length()>Number.EPSILON){d.normalize();const T=Math.acos(Se(l[M-1].dot(l[M]),-1,1));c[M].applyMatrix4(p.makeRotationAxis(d,T))}h[M].crossVectors(l[M],c[M])}if(i===!0){let M=Math.acos(Se(c[0].dot(c[e]),-1,1));M/=e,l[0].dot(d.crossVectors(c[0],c[e]))>0&&(M=-M);for(let T=1;T<=e;T++)c[T].applyMatrix4(p.makeRotationAxis(l[T],M*T)),h[T].crossVectors(l[T],c[T])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function lm(){let o=0,e=0,i=0,s=0;function l(c,h,d,p){o=c,e=d,i=-3*c+3*h-2*d-p,s=2*c-2*h+d+p}return{initCatmullRom:function(c,h,d,p,g){l(h,d,g*(d-c),g*(p-h))},initNonuniformCatmullRom:function(c,h,d,p,g,v,m){let S=(h-c)/g-(d-c)/(g+v)+(d-h)/v,M=(d-h)/v-(p-h)/(v+m)+(p-d)/m;S*=v,M*=v,l(h,d,S,M)},calc:function(c){const h=c*c,d=h*c;return o+e*c+i*h+s*d}}}const yc=new X,Yd=new lm,Wd=new lm,jd=new lm;class um extends wT{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new X){const s=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*e;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:p===0&&d===c-1&&(d=c-2,p=1);let g,v;this.closed||d>0?g=l[(d-1)%c]:(yc.subVectors(l[0],l[1]).add(l[0]),g=yc);const m=l[d%c],S=l[(d+1)%c];if(this.closed||d+2<c?v=l[(d+2)%c]:(yc.subVectors(l[c-1],l[c-2]).add(l[c-1]),v=yc),this.curveType==="centripetal"||this.curveType==="chordal"){const M=this.curveType==="chordal"?.5:.25;let T=Math.pow(g.distanceToSquared(m),M),C=Math.pow(m.distanceToSquared(S),M),x=Math.pow(S.distanceToSquared(v),M);C<1e-4&&(C=1),T<1e-4&&(T=C),x<1e-4&&(x=C),Yd.initNonuniformCatmullRom(g.x,m.x,S.x,v.x,T,C,x),Wd.initNonuniformCatmullRom(g.y,m.y,S.y,v.y,T,C,x),jd.initNonuniformCatmullRom(g.z,m.z,S.z,v.z,T,C,x)}else this.curveType==="catmullrom"&&(Yd.initCatmullRom(g.x,m.x,S.x,v.x,this.tension),Wd.initCatmullRom(g.y,m.y,S.y,v.y,this.tension),jd.initCatmullRom(g.z,m.z,S.z,v.z,this.tension));return s.set(Yd.calc(p),Wd.calc(p),jd.calc(p)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new X().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Nl extends Fa{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),g=d+1,v=p+1,m=e/d,S=i/p,M=[],T=[],C=[],x=[];for(let y=0;y<v;y++){const z=y*S-h;for(let P=0;P<g;P++){const D=P*m-c;T.push(D,-z,0),C.push(0,0,1),x.push(P/d),x.push(1-y/p)}}for(let y=0;y<p;y++)for(let z=0;z<d;z++){const P=z+g*y,D=z+g*(y+1),j=z+1+g*(y+1),H=z+1+g*y;M.push(P,D,H),M.push(D,j,H)}this.setIndex(M),this.setAttribute("position",new Pa(T,3)),this.setAttribute("normal",new Pa(C,3)),this.setAttribute("uv",new Pa(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.width,e.height,e.widthSegments,e.heightSegments)}}class DT extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class UT extends Gc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=FE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class NT extends Gc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class py extends cy{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=g*this.view.offsetX,h=c+g*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class LT extends Fa{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class OT extends Ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class PT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=Qv();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function Qv(){return performance.now()}const Jv=new $e;class zT{constructor(e,i,s=0,l=1/0){this.ray=new Hc(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new rm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Jv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jv),this}intersectObject(e,i=!0,s=[]){return Yp(e,this,s,i),s.sort($v),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)Yp(e[l],this,s,i);return s.sort($v),s}}function $v(o,e){return o.distance-e.distance}function Yp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)Yp(c[h],e,i,!0)}}class tS{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Se(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class IT extends rr{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function eS(o,e,i,s){const l=BT(s);switch(i){case KS:return o*e;case JS:return o*e;case $S:return o*e*2;case ty:return o*e/l.components*l.byteLength;case em:return o*e/l.components*l.byteLength;case ey:return o*e*2/l.components*l.byteLength;case nm:return o*e*2/l.components*l.byteLength;case QS:return o*e*3/l.components*l.byteLength;case Hi:return o*e*4/l.components*l.byteLength;case im:return o*e*4/l.components*l.byteLength;case Rc:case Cc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case wc:case Dc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case yp:case Mp:return Math.max(o,16)*Math.max(e,8)/4;case Sp:case xp:return Math.max(o,8)*Math.max(e,8)/2;case Ep:case Tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Rp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Cp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Up:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Np:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Lp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case zp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ip:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Bp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Fp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Hp:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case ny:case Vp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Xp:case kp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function BT(o){switch(o){case za:case WS:return{byteLength:1,components:1};case Rl:case jS:case La:return{byteLength:2,components:1};case $p:case tm:return{byteLength:2,components:4};case sr:case Jp:case Da:return{byteLength:4,components:1};case ZS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function my(){let o=null,e=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function FT(o){const e=new WeakMap;function i(d,p){const g=d.array,v=d.usage,m=g.byteLength,S=o.createBuffer();o.bindBuffer(p,S),o.bufferData(p,g,v),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,g){const v=p.array,m=p.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,v);else{m.sort((M,T)=>M.start-T.start);let S=0;for(let M=1;M<m.length;M++){const T=m[S],C=m[M];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++S,m[S]=C)}m.length=S+1;for(let M=0,T=m.length;M<T;M++){const C=m[M];o.bufferSubData(g,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,p),g.version=d.version}}return{get:l,remove:c,update:h}}var HT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,VT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,XT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,WT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ZT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,QT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$T=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ob=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ub=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,db=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gb="gl_FragColor = linearToOutputTexel( gl_FragColor );",_b=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Eb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ab=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Db=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ub=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Nb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Lb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ob=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ib=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Zb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$b=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,a1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,u1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,E1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,T1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,R1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,w1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,L1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,O1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,B1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Y1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,W1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,j1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,J1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,aA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,oA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_A=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_e={alphahash_fragment:HT,alphahash_pars_fragment:GT,alphamap_fragment:VT,alphamap_pars_fragment:XT,alphatest_fragment:kT,alphatest_pars_fragment:qT,aomap_fragment:YT,aomap_pars_fragment:WT,batching_pars_vertex:jT,batching_vertex:ZT,begin_vertex:KT,beginnormal_vertex:QT,bsdfs:JT,iridescence_fragment:$T,bumpmap_pars_fragment:tb,clipping_planes_fragment:eb,clipping_planes_pars_fragment:nb,clipping_planes_pars_vertex:ib,clipping_planes_vertex:ab,color_fragment:sb,color_pars_fragment:rb,color_pars_vertex:ob,color_vertex:lb,common:ub,cube_uv_reflection_fragment:cb,defaultnormal_vertex:fb,displacementmap_pars_vertex:hb,displacementmap_vertex:db,emissivemap_fragment:pb,emissivemap_pars_fragment:mb,colorspace_fragment:gb,colorspace_pars_fragment:_b,envmap_fragment:vb,envmap_common_pars_fragment:Sb,envmap_pars_fragment:yb,envmap_pars_vertex:xb,envmap_physical_pars_fragment:Nb,envmap_vertex:Mb,fog_vertex:Eb,fog_pars_vertex:Tb,fog_fragment:bb,fog_pars_fragment:Ab,gradientmap_pars_fragment:Rb,lightmap_pars_fragment:Cb,lights_lambert_fragment:wb,lights_lambert_pars_fragment:Db,lights_pars_begin:Ub,lights_toon_fragment:Lb,lights_toon_pars_fragment:Ob,lights_phong_fragment:Pb,lights_phong_pars_fragment:zb,lights_physical_fragment:Ib,lights_physical_pars_fragment:Bb,lights_fragment_begin:Fb,lights_fragment_maps:Hb,lights_fragment_end:Gb,logdepthbuf_fragment:Vb,logdepthbuf_pars_fragment:Xb,logdepthbuf_pars_vertex:kb,logdepthbuf_vertex:qb,map_fragment:Yb,map_pars_fragment:Wb,map_particle_fragment:jb,map_particle_pars_fragment:Zb,metalnessmap_fragment:Kb,metalnessmap_pars_fragment:Qb,morphinstance_vertex:Jb,morphcolor_vertex:$b,morphnormal_vertex:t1,morphtarget_pars_vertex:e1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:a1,normal_pars_fragment:s1,normal_pars_vertex:r1,normal_vertex:o1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:u1,clearcoat_normal_fragment_maps:c1,clearcoat_pars_fragment:f1,iridescence_pars_fragment:h1,opaque_fragment:d1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:_1,dithering_pars_fragment:v1,roughnessmap_fragment:S1,roughnessmap_pars_fragment:y1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:M1,shadowmap_vertex:E1,shadowmask_pars_fragment:T1,skinbase_vertex:b1,skinning_pars_vertex:A1,skinning_vertex:R1,skinnormal_vertex:C1,specularmap_fragment:w1,specularmap_pars_fragment:D1,tonemapping_fragment:U1,tonemapping_pars_fragment:N1,transmission_fragment:L1,transmission_pars_fragment:O1,uv_pars_fragment:P1,uv_pars_vertex:z1,uv_vertex:I1,worldpos_vertex:B1,background_vert:F1,background_frag:H1,backgroundCube_vert:G1,backgroundCube_frag:V1,cube_vert:X1,cube_frag:k1,depth_vert:q1,depth_frag:Y1,distanceRGBA_vert:W1,distanceRGBA_frag:j1,equirect_vert:Z1,equirect_frag:K1,linedashed_vert:Q1,linedashed_frag:J1,meshbasic_vert:$1,meshbasic_frag:tA,meshlambert_vert:eA,meshlambert_frag:nA,meshmatcap_vert:iA,meshmatcap_frag:aA,meshnormal_vert:sA,meshnormal_frag:rA,meshphong_vert:oA,meshphong_frag:lA,meshphysical_vert:uA,meshphysical_frag:cA,meshtoon_vert:fA,meshtoon_frag:hA,points_vert:dA,points_frag:pA,shadow_vert:mA,shadow_frag:gA,sprite_vert:_A,sprite_frag:vA},zt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},na={basic:{uniforms:jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new $t(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:jn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:jn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new $t(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:jn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:jn([zt.points,zt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:jn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:jn([zt.common,zt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:jn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:jn([zt.sprite,zt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:jn([zt.common,zt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:jn([zt.lights,zt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};na.physical={uniforms:jn([na.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const xc={r:0,b:0,g:0},Js=new Ba,SA=new $e;function yA(o,e,i,s,l,c,h){const d=new $t(0);let p=c===!0?0:1,g,v,m=null,S=0,M=null;function T(P){let D=P.isScene===!0?P.background:null;return D&&D.isTexture&&(D=(P.backgroundBlurriness>0?i:e).get(D)),D}function C(P){let D=!1;const j=T(P);j===null?y(d,p):j&&j.isColor&&(y(j,1),D=!0);const H=o.xr.getEnvironmentBlendMode();H==="additive"?s.buffers.color.setClear(0,0,0,1,h):H==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function x(P,D){const j=T(D);j&&(j.isCubeTexture||j.mapping===Fc)?(v===void 0&&(v=new Ci(new Ul(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:xo(na.backgroundCube.uniforms),vertexShader:na.backgroundCube.vertexShader,fragmentShader:na.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(H,L,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Js.copy(D.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),v.material.uniforms.envMap.value=j,v.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(SA.makeRotationFromEuler(Js)),v.material.toneMapped=Le.getTransfer(j.colorSpace)!==Ge,(m!==j||S!==j.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=j,S=j.version,M=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):j&&j.isTexture&&(g===void 0&&(g=new Ci(new Nl(2,2),new Xn({name:"BackgroundMaterial",uniforms:xo(na.background.uniforms),vertexShader:na.background.vertexShader,fragmentShader:na.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=j,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=Le.getTransfer(j.colorSpace)!==Ge,j.matrixAutoUpdate===!0&&j.updateMatrix(),g.material.uniforms.uvTransform.value.copy(j.matrix),(m!==j||S!==j.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,m=j,S=j.version,M=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function y(P,D){P.getRGB(xc,uy(o)),s.buffers.color.setClear(xc.r,xc.g,xc.b,D,h)}function z(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(P,D=1){d.set(P),p=D,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,y(d,p)},render:C,addToRenderList:x,dispose:z}}function xA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let c=l,h=!1;function d(R,F,ct,st,k){let G=!1;const B=m(st,ct,F);c!==B&&(c=B,g(c.object)),G=M(R,st,ct,k),G&&T(R,st,ct,k),k!==null&&e.update(k,o.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,D(R,F,ct,st),k!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function p(){return o.createVertexArray()}function g(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function m(R,F,ct){const st=ct.wireframe===!0;let k=s[R.id];k===void 0&&(k={},s[R.id]=k);let G=k[F.id];G===void 0&&(G={},k[F.id]=G);let B=G[st];return B===void 0&&(B=S(p()),G[st]=B),B}function S(R){const F=[],ct=[],st=[];for(let k=0;k<i;k++)F[k]=0,ct[k]=0,st[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:ct,attributeDivisors:st,object:R,attributes:{},index:null}}function M(R,F,ct,st){const k=c.attributes,G=F.attributes;let B=0;const tt=ct.getAttributes();for(const Y in tt)if(tt[Y].location>=0){const pt=k[Y];let Et=G[Y];if(Et===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(Et=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(Et=R.instanceColor)),pt===void 0||pt.attribute!==Et||Et&&pt.data!==Et.data)return!0;B++}return c.attributesNum!==B||c.index!==st}function T(R,F,ct,st){const k={},G=F.attributes;let B=0;const tt=ct.getAttributes();for(const Y in tt)if(tt[Y].location>=0){let pt=G[Y];pt===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(pt=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(pt=R.instanceColor));const Et={};Et.attribute=pt,pt&&pt.data&&(Et.data=pt.data),k[Y]=Et,B++}c.attributes=k,c.attributesNum=B,c.index=st}function C(){const R=c.newAttributes;for(let F=0,ct=R.length;F<ct;F++)R[F]=0}function x(R){y(R,0)}function y(R,F){const ct=c.newAttributes,st=c.enabledAttributes,k=c.attributeDivisors;ct[R]=1,st[R]===0&&(o.enableVertexAttribArray(R),st[R]=1),k[R]!==F&&(o.vertexAttribDivisor(R,F),k[R]=F)}function z(){const R=c.newAttributes,F=c.enabledAttributes;for(let ct=0,st=F.length;ct<st;ct++)F[ct]!==R[ct]&&(o.disableVertexAttribArray(ct),F[ct]=0)}function P(R,F,ct,st,k,G,B){B===!0?o.vertexAttribIPointer(R,F,ct,k,G):o.vertexAttribPointer(R,F,ct,st,k,G)}function D(R,F,ct,st){C();const k=st.attributes,G=ct.getAttributes(),B=F.defaultAttributeValues;for(const tt in G){const Y=G[tt];if(Y.location>=0){let ht=k[tt];if(ht===void 0&&(tt==="instanceMatrix"&&R.instanceMatrix&&(ht=R.instanceMatrix),tt==="instanceColor"&&R.instanceColor&&(ht=R.instanceColor)),ht!==void 0){const pt=ht.normalized,Et=ht.itemSize,Pt=e.get(ht);if(Pt===void 0)continue;const jt=Pt.buffer,A=Pt.type,W=Pt.bytesPerElement,ft=A===o.INT||A===o.UNSIGNED_INT||ht.gpuType===Jp;if(ht.isInterleavedBufferAttribute){const at=ht.data,yt=at.stride,wt=ht.offset;if(at.isInstancedInterleavedBuffer){for(let Tt=0;Tt<Y.locationSize;Tt++)y(Y.location+Tt,at.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Tt=0;Tt<Y.locationSize;Tt++)x(Y.location+Tt);o.bindBuffer(o.ARRAY_BUFFER,jt);for(let Tt=0;Tt<Y.locationSize;Tt++)P(Y.location+Tt,Et/Y.locationSize,A,pt,yt*W,(wt+Et/Y.locationSize*Tt)*W,ft)}else{if(ht.isInstancedBufferAttribute){for(let at=0;at<Y.locationSize;at++)y(Y.location+at,ht.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let at=0;at<Y.locationSize;at++)x(Y.location+at);o.bindBuffer(o.ARRAY_BUFFER,jt);for(let at=0;at<Y.locationSize;at++)P(Y.location+at,Et/Y.locationSize,A,pt,Et*W,Et/Y.locationSize*at*W,ft)}}else if(B!==void 0){const pt=B[tt];if(pt!==void 0)switch(pt.length){case 2:o.vertexAttrib2fv(Y.location,pt);break;case 3:o.vertexAttrib3fv(Y.location,pt);break;case 4:o.vertexAttrib4fv(Y.location,pt);break;default:o.vertexAttrib1fv(Y.location,pt)}}}}z()}function j(){q();for(const R in s){const F=s[R];for(const ct in F){const st=F[ct];for(const k in st)v(st[k].object),delete st[k];delete F[ct]}delete s[R]}}function H(R){if(s[R.id]===void 0)return;const F=s[R.id];for(const ct in F){const st=F[ct];for(const k in st)v(st[k].object),delete st[k];delete F[ct]}delete s[R.id]}function L(R){for(const F in s){const ct=s[F];if(ct[R.id]===void 0)continue;const st=ct[R.id];for(const k in st)v(st[k].object),delete st[k];delete ct[R.id]}}function q(){N(),h=!0,c!==l&&(c=l,g(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:q,resetDefaultState:N,dispose:j,releaseStatesOfGeometry:H,releaseStatesOfProgram:L,initAttributes:C,enableAttribute:x,disableUnusedAttributes:z}}function MA(o,e,i){let s;function l(g){s=g}function c(g,v){o.drawArrays(s,g,v),i.update(v,s,1)}function h(g,v,m){m!==0&&(o.drawArraysInstanced(s,g,v,m),i.update(v,s,m))}function d(g,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,m);let M=0;for(let T=0;T<m;T++)M+=v[T];i.update(M,s,1)}function p(g,v,m,S){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<g.length;T++)h(g[T],v[T],S[T]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,v,0,S,0,m);let T=0;for(let C=0;C<m;C++)T+=v[C]*S[C];i.update(T,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function EA(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(L){return!(L!==Hi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const q=L===La&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==za&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Da&&!q)}function p(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=i.logarithmicDepthBuffer===!0,S=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),j=T>0,H=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:S,maxTextures:M,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:z,maxVaryings:P,maxFragmentUniforms:D,vertexTextures:j,maxSamples:H}}function TA(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new ys,d=new me,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const M=m.length!==0||S||s!==0||l;return l=S,s=m.length,M},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(m,S){i=v(m,S,0)},this.setState=function(m,S,M){const T=m.clippingPlanes,C=m.clipIntersection,x=m.clipShadows,y=o.get(m);if(!l||T===null||T.length===0||c&&!x)c?v(null):g();else{const z=c?0:s,P=z*4;let D=y.clippingState||null;p.value=D,D=v(T,S,P,M);for(let j=0;j!==P;++j)D[j]=i[j];y.clippingState=D,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=z}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,S,M,T){const C=m!==null?m.length:0;let x=null;if(C!==0){if(x=p.value,T!==!0||x===null){const y=M+C*4,z=S.matrixWorldInverse;d.getNormalMatrix(z),(x===null||x.length<y)&&(x=new Float32Array(y));for(let P=0,D=M;P!==C;++P,D+=4)h.copy(m[P]).applyMatrix4(z,d),h.normal.toArray(x,D),x[D+3]=h.constant}p.value=x,p.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,x}}function bA(o){let e=new WeakMap;function i(h,d){return d===mp?h.mapping=go:d===gp&&(h.mapping=_o),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===mp||d===gp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new ET(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const co=4,nS=[.125,.215,.35,.446,.526,.582],ir=20,Zd=new py,iS=new $t;let Kd=null,Qd=0,Jd=0,$d=!1;const er=(1+Math.sqrt(5))/2,ro=1/er,aS=[new X(-er,ro,0),new X(er,ro,0),new X(-ro,0,er),new X(ro,0,er),new X(0,er,-ro),new X(0,er,ro),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],AA=new X;class sS{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=AA}=c;Kd=this._renderer.getRenderTarget(),Qd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kd,Qd,Jd),this._renderer.xr.enabled=$d,e.scissorTest=!1,Mc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===go||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kd=this._renderer.getRenderTarget(),Qd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:La,format:Hi,colorSpace:yo,depthBuffer:!1},l=rS(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rS(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=RA(c)),this._blurMaterial=CA(c,e,i)}return l}_compileMaterial(e){const i=new Ci(this._lodPlanes[0],e);this._renderer.compile(i,Zd)}_sceneToCubeUV(e,i,s,l,c){const p=new Ai(90,1,i,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,M=m.toneMapping;m.getClearColor(iS),m.toneMapping=Es,m.autoClear=!1;const T=new om({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),C=new Ci(new Ul,T);let x=!1;const y=e.background;y?y.isColor&&(T.color.copy(y),e.background=null,x=!0):(T.color.copy(iS),x=!0);for(let z=0;z<6;z++){const P=z%3;P===0?(p.up.set(0,g[z],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+v[z],c.y,c.z)):P===1?(p.up.set(0,0,g[z]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+v[z],c.z)):(p.up.set(0,g[z],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+v[z]));const D=this._cubeSize;Mc(l,P*D,z>2?D:0,D,D),m.setRenderTarget(l),x&&m.render(C,p),m.render(e,p)}C.geometry.dispose(),C.material.dispose(),m.toneMapping=M,m.autoClear=S,e.background=y}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===go||e.mapping===_o;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=lS()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oS());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Ci(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const p=this._cubeSize;Mc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Zd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=aS[(l-c-1)%aS.length];this._blur(e,c-1,c,h,d)}i.autoClear=s}_blur(e,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",c),this._halfBlur(h,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Ci(this._lodPlanes[l],g),S=g.uniforms,M=this._sizeLods[s]-1,T=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*ir-1),C=c/T,x=isFinite(c)?1+Math.floor(v*C):ir;x>ir&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ir}`);const y=[];let z=0;for(let L=0;L<ir;++L){const q=L/C,N=Math.exp(-q*q/2);y.push(N),L===0?z+=N:L<x&&(z+=2*N)}for(let L=0;L<y.length;L++)y[L]=y[L]/z;S.envMap.value=e.texture,S.samples.value=x,S.weights.value=y,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:P}=this;S.dTheta.value=T,S.mipInt.value=P-s;const D=this._sizeLods[l],j=3*D*(l>P-co?l-P+co:0),H=4*(this._cubeSize-D);Mc(i,j,H,3*D,2*D),p.setRenderTarget(i),p.render(m,Zd)}}function RA(o){const e=[],i=[],s=[];let l=o;const c=o-co+1+nS.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-co?p=nS[h-o+co-1]:h===0&&(p=0),s.push(p);const g=1/(d-2),v=-g,m=1+g,S=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,T=6,C=3,x=2,y=1,z=new Float32Array(C*T*M),P=new Float32Array(x*T*M),D=new Float32Array(y*T*M);for(let H=0;H<M;H++){const L=H%3*2/3-1,q=H>2?0:-1,N=[L,q,0,L+2/3,q,0,L+2/3,q+1,0,L,q,0,L+2/3,q+1,0,L,q+1,0];z.set(N,C*T*H),P.set(S,x*T*H);const R=[H,H,H,H,H,H];D.set(R,y*T*H)}const j=new Fa;j.setAttribute("position",new Xi(z,C)),j.setAttribute("uv",new Xi(P,x)),j.setAttribute("faceIndex",new Xi(D,y)),e.push(j),l>co&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function rS(o,e,i){const s=new Vi(o,e,i);return s.texture.mapping=Fc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Mc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function CA(o,e,i){const s=new Float32Array(ir),l=new X(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Na,depthTest:!1,depthWrite:!1})}function oS(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Na,depthTest:!1,depthWrite:!1})}function lS(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Na,depthTest:!1,depthWrite:!1})}function cm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function wA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,g=p===mp||p===gp,v=p===go||p===_o;if(g||v){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new sS(o)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return g&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new sS(o)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function l(d){let p=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function DA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&tr("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function UA(o,e,i,s){const l={},c=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete l[S.id];const M=c.get(S);M&&(e.remove(M),c.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function p(m){const S=m.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function g(m){const S=[],M=m.index,T=m.attributes.position;let C=0;if(M!==null){const z=M.array;C=M.version;for(let P=0,D=z.length;P<D;P+=3){const j=z[P+0],H=z[P+1],L=z[P+2];S.push(j,H,H,L,L,j)}}else if(T!==void 0){const z=T.array;C=T.version;for(let P=0,D=z.length/3-1;P<D;P+=3){const j=P+0,H=P+1,L=P+2;S.push(j,H,H,L,L,j)}}else return;const x=new(ay(S)?ly:oy)(S,1);x.version=C;const y=c.get(m);y&&e.remove(y),c.set(m,x)}function v(m){const S=c.get(m);if(S){const M=m.index;M!==null&&S.version<M.version&&g(m)}else g(m);return c.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function NA(o,e,i){let s;function l(S){s=S}let c,h;function d(S){c=S.type,h=S.bytesPerElement}function p(S,M){o.drawElements(s,M,c,S*h),i.update(M,s,1)}function g(S,M,T){T!==0&&(o.drawElementsInstanced(s,M,c,S*h,T),i.update(M,s,T))}function v(S,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,c,S,0,T);let x=0;for(let y=0;y<T;y++)x+=M[y];i.update(x,s,1)}function m(S,M,T,C){if(T===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<S.length;y++)g(S[y]/h,M[y],C[y]);else{x.multiDrawElementsInstancedWEBGL(s,M,0,c,S,0,C,0,T);let y=0;for(let z=0;z<T;z++)y+=M[z]*C[z];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function LA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function OA(o,e,i){const s=new WeakMap,l=new un;function c(h,d,p){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let S=s.get(d);if(S===void 0||S.count!==m){let R=function(){q.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var M=R;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],z=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let D=0;T===!0&&(D=1),C===!0&&(D=2),x===!0&&(D=3);let j=d.attributes.position.count*D,H=1;j>e.maxTextureSize&&(H=Math.ceil(j/e.maxTextureSize),j=e.maxTextureSize);const L=new Float32Array(j*H*4*m),q=new sy(L,j,H,m);q.type=Da,q.needsUpdate=!0;const N=D*4;for(let F=0;F<m;F++){const ct=y[F],st=z[F],k=P[F],G=j*H*4*F;for(let B=0;B<ct.count;B++){const tt=B*N;T===!0&&(l.fromBufferAttribute(ct,B),L[G+tt+0]=l.x,L[G+tt+1]=l.y,L[G+tt+2]=l.z,L[G+tt+3]=0),C===!0&&(l.fromBufferAttribute(st,B),L[G+tt+4]=l.x,L[G+tt+5]=l.y,L[G+tt+6]=l.z,L[G+tt+7]=0),x===!0&&(l.fromBufferAttribute(k,B),L[G+tt+8]=l.x,L[G+tt+9]=l.y,L[G+tt+10]=l.z,L[G+tt+11]=k.itemSize===4?l.w:1)}}S={count:m,texture:q,size:new ne(j,H)},s.set(d,S),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let x=0;x<g.length;x++)T+=g[x];const C=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",C),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:c}}function PA(o,e,i,s){let l=new WeakMap;function c(p){const g=s.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const S=p.skeleton;l.get(S)!==g&&(S.update(),l.set(S,g))}return m}function h(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:c,dispose:h}}const gy=new Zn,uS=new dy(1,1),_y=new sy,vy=new oT,Sy=new fy,cS=[],fS=[],hS=new Float32Array(16),dS=new Float32Array(9),pS=new Float32Array(4);function Eo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=cS[l];if(c===void 0&&(c=new Float32Array(l),cS[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function yn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function xn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Vc(o,e){let i=fS[e];i===void 0&&(i=new Int32Array(e),fS[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function zA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function IA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;o.uniform2fv(this.addr,e),xn(i,e)}}function BA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(yn(i,e))return;o.uniform3fv(this.addr,e),xn(i,e)}}function FA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;o.uniform4fv(this.addr,e),xn(i,e)}}function HA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(yn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(yn(i,s))return;pS.set(s),o.uniformMatrix2fv(this.addr,!1,pS),xn(i,s)}}function GA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(yn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(yn(i,s))return;dS.set(s),o.uniformMatrix3fv(this.addr,!1,dS),xn(i,s)}}function VA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(yn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(yn(i,s))return;hS.set(s),o.uniformMatrix4fv(this.addr,!1,hS),xn(i,s)}}function XA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function kA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;o.uniform2iv(this.addr,e),xn(i,e)}}function qA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;o.uniform3iv(this.addr,e),xn(i,e)}}function YA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;o.uniform4iv(this.addr,e),xn(i,e)}}function WA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function jA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;o.uniform2uiv(this.addr,e),xn(i,e)}}function ZA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;o.uniform3uiv(this.addr,e),xn(i,e)}}function KA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;o.uniform4uiv(this.addr,e),xn(i,e)}}function QA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(uS.compareFunction=iy,c=uS):c=gy,i.setTexture2D(e||c,l)}function JA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||vy,l)}function $A(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Sy,l)}function tR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||_y,l)}function eR(o){switch(o){case 5126:return zA;case 35664:return IA;case 35665:return BA;case 35666:return FA;case 35674:return HA;case 35675:return GA;case 35676:return VA;case 5124:case 35670:return XA;case 35667:case 35671:return kA;case 35668:case 35672:return qA;case 35669:case 35673:return YA;case 5125:return WA;case 36294:return jA;case 36295:return ZA;case 36296:return KA;case 35678:case 36198:case 36298:case 36306:case 35682:return QA;case 35679:case 36299:case 36307:return JA;case 35680:case 36300:case 36308:case 36293:return $A;case 36289:case 36303:case 36311:case 36292:return tR}}function nR(o,e){o.uniform1fv(this.addr,e)}function iR(o,e){const i=Eo(e,this.size,2);o.uniform2fv(this.addr,i)}function aR(o,e){const i=Eo(e,this.size,3);o.uniform3fv(this.addr,i)}function sR(o,e){const i=Eo(e,this.size,4);o.uniform4fv(this.addr,i)}function rR(o,e){const i=Eo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function oR(o,e){const i=Eo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function lR(o,e){const i=Eo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function uR(o,e){o.uniform1iv(this.addr,e)}function cR(o,e){o.uniform2iv(this.addr,e)}function fR(o,e){o.uniform3iv(this.addr,e)}function hR(o,e){o.uniform4iv(this.addr,e)}function dR(o,e){o.uniform1uiv(this.addr,e)}function pR(o,e){o.uniform2uiv(this.addr,e)}function mR(o,e){o.uniform3uiv(this.addr,e)}function gR(o,e){o.uniform4uiv(this.addr,e)}function _R(o,e,i){const s=this.cache,l=e.length,c=Vc(i,l);yn(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||gy,c[h])}function vR(o,e,i){const s=this.cache,l=e.length,c=Vc(i,l);yn(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||vy,c[h])}function SR(o,e,i){const s=this.cache,l=e.length,c=Vc(i,l);yn(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Sy,c[h])}function yR(o,e,i){const s=this.cache,l=e.length,c=Vc(i,l);yn(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||_y,c[h])}function xR(o){switch(o){case 5126:return nR;case 35664:return iR;case 35665:return aR;case 35666:return sR;case 35674:return rR;case 35675:return oR;case 35676:return lR;case 5124:case 35670:return uR;case 35667:case 35671:return cR;case 35668:case 35672:return fR;case 35669:case 35673:return hR;case 5125:return dR;case 36294:return pR;case 36295:return mR;case 36296:return gR;case 35678:case 36198:case 36298:case 36306:case 35682:return _R;case 35679:case 36299:case 36307:return vR;case 35680:case 36300:case 36308:case 36293:return SR;case 36289:case 36303:case 36311:case 36292:return yR}}class MR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=eR(i.type)}}class ER{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=xR(i.type)}}class TR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const tp=/(\w+)(\])?(\[|\.)?/g;function mS(o,e){o.seq.push(e),o.map[e.id]=e}function bR(o,e,i){const s=o.name,l=s.length;for(tp.lastIndex=0;;){const c=tp.exec(s),h=tp.lastIndex;let d=c[1];const p=c[2]==="]",g=c[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===l){mS(i,g===void 0?new MR(d,o,e):new ER(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new TR(d),mS(i,m)),i=m}}}class Lc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);bR(c,h,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function gS(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const AR=37297;let RR=0;function CR(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const _S=new me;function wR(o){Le._getMatrix(_S,Le.workingColorSpace,o);const e=`mat3( ${_S.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case zc:return[e,"LinearTransferOETF"];case Ge:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function vS(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+CR(o.getShaderSource(e),h)}else return l}function DR(o,e){const i=wR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function UR(o,e){let i;switch(e){case HS:i="Linear";break;case GS:i="Reinhard";break;case VS:i="Cineon";break;case Qp:i="ACESFilmic";break;case kS:i="AgX";break;case qS:i="Neutral";break;case XS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ec=new X;function NR(){Le.getLuminanceCoefficients(Ec);const o=Ec.x.toFixed(4),e=Ec.y.toFixed(4),i=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function OR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function PR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function bl(o){return o!==""}function SS(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yS(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wp(o){return o.replace(zR,BR)}const IR=new Map;function BR(o,e){let i=_e[e];if(i===void 0){const s=IR.get(e);if(s!==void 0)i=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Wp(i)}const FR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xS(o){return o.replace(FR,HR)}function HR(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function MS(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function GR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===BS?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===_E?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ca&&(e="SHADOWMAP_TYPE_VSM"),e}function VR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case go:case _o:e="ENVMAP_TYPE_CUBE";break;case Fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function XR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function kR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case FS:e="ENVMAP_BLENDING_MULTIPLY";break;case zE:e="ENVMAP_BLENDING_MIX";break;case IE:e="ENVMAP_BLENDING_ADD";break}return e}function qR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function YR(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=GR(i),g=VR(i),v=XR(i),m=kR(i),S=qR(i),M=LR(i),T=OR(c),C=l.createProgram();let x,y,z=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(bl).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(bl).join(`
`),y.length>0&&(y+=`
`)):(x=[MS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),y=[MS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Es?"#define TONE_MAPPING":"",i.toneMapping!==Es?_e.tonemapping_pars_fragment:"",i.toneMapping!==Es?UR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,DR("linearToOutputTexel",i.outputColorSpace),NR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(bl).join(`
`)),h=Wp(h),h=SS(h,i),h=yS(h,i),d=Wp(d),d=SS(d,i),d=yS(d,i),h=xS(h),d=xS(d),i.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,x=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",i.glslVersion===Lv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Lv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=z+x+h,D=z+y+d,j=gS(l,l.VERTEX_SHADER,P),H=gS(l,l.FRAGMENT_SHADER,D);l.attachShader(C,j),l.attachShader(C,H),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function L(F){if(o.debug.checkShaderErrors){const ct=l.getProgramInfoLog(C).trim(),st=l.getShaderInfoLog(j).trim(),k=l.getShaderInfoLog(H).trim();let G=!0,B=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(G=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,C,j,H);else{const tt=vS(l,j,"vertex"),Y=vS(l,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ct+`
`+tt+`
`+Y)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(st===""||k==="")&&(B=!1);B&&(F.diagnostics={runnable:G,programLog:ct,vertexShader:{log:st,prefix:x},fragmentShader:{log:k,prefix:y}})}l.deleteShader(j),l.deleteShader(H),q=new Lc(l,C),N=PR(l,C)}let q;this.getUniforms=function(){return q===void 0&&L(this),q};let N;this.getAttributes=function(){return N===void 0&&L(this),N};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=l.getProgramParameter(C,AR)),R},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=RR++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=j,this.fragmentShader=H,this}let WR=0;class jR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new ZR(e),i.set(e,s)),s}}class ZR{constructor(e){this.id=WR++,this.code=e,this.usedTimes=0}}function KR(o,e,i,s,l,c,h){const d=new rm,p=new jR,g=new Set,v=[],m=l.logarithmicDepthBuffer,S=l.vertexTextures;let M=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(N){return g.add(N),N===0?"uv":`uv${N}`}function x(N,R,F,ct,st){const k=ct.fog,G=st.geometry,B=N.isMeshStandardMaterial?ct.environment:null,tt=(N.isMeshStandardMaterial?i:e).get(N.envMap||B),Y=tt&&tt.mapping===Fc?tt.image.height:null,ht=T[N.type];N.precision!==null&&(M=l.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));const pt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Et=pt!==void 0?pt.length:0;let Pt=0;G.morphAttributes.position!==void 0&&(Pt=1),G.morphAttributes.normal!==void 0&&(Pt=2),G.morphAttributes.color!==void 0&&(Pt=3);let jt,A,W,ft;if(ht){const we=na[ht];jt=we.vertexShader,A=we.fragmentShader}else jt=N.vertexShader,A=N.fragmentShader,p.update(N),W=p.getVertexShaderID(N),ft=p.getFragmentShaderID(N);const at=o.getRenderTarget(),yt=o.state.buffers.depth.getReversed(),wt=st.isInstancedMesh===!0,Tt=st.isBatchedMesh===!0,xt=!!N.map,Rt=!!N.matcap,qt=!!tt,I=!!N.aoMap,Pe=!!N.lightMap,te=!!N.bumpMap,Wt=!!N.normalMap,Ct=!!N.displacementMap,re=!!N.emissiveMap,Lt=!!N.metalnessMap,U=!!N.roughnessMap,b=N.anisotropy>0,rt=N.clearcoat>0,vt=N.dispersion>0,Mt=N.iridescence>0,_t=N.sheen>0,Zt=N.transmission>0,It=b&&!!N.anisotropyMap,Ht=rt&&!!N.clearcoatMap,Me=rt&&!!N.clearcoatNormalMap,At=rt&&!!N.clearcoatRoughnessMap,kt=Mt&&!!N.iridescenceMap,ie=Mt&&!!N.iridescenceThicknessMap,se=_t&&!!N.sheenColorMap,Xt=_t&&!!N.sheenRoughnessMap,ye=!!N.specularMap,fe=!!N.specularColorMap,Ve=!!N.specularIntensityMap,Z=Zt&&!!N.transmissionMap,Bt=Zt&&!!N.thicknessMap,dt=!!N.gradientMap,St=!!N.alphaMap,Ft=N.alphaTest>0,Gt=!!N.alphaHash,ce=!!N.extensions;let tn=Es;N.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(tn=o.toneMapping);const Mn={shaderID:ht,shaderType:N.type,shaderName:N.name,vertexShader:jt,fragmentShader:A,defines:N.defines,customVertexShaderID:W,customFragmentShaderID:ft,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:Tt,batchingColor:Tt&&st._colorsTexture!==null,instancing:wt,instancingColor:wt&&st.instanceColor!==null,instancingMorph:wt&&st.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:at===null?o.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:yo,alphaToCoverage:!!N.alphaToCoverage,map:xt,matcap:Rt,envMap:qt,envMapMode:qt&&tt.mapping,envMapCubeUVHeight:Y,aoMap:I,lightMap:Pe,bumpMap:te,normalMap:Wt,displacementMap:S&&Ct,emissiveMap:re,normalMapObjectSpace:Wt&&N.normalMapType===VE,normalMapTangentSpace:Wt&&N.normalMapType===GE,metalnessMap:Lt,roughnessMap:U,anisotropy:b,anisotropyMap:It,clearcoat:rt,clearcoatMap:Ht,clearcoatNormalMap:Me,clearcoatRoughnessMap:At,dispersion:vt,iridescence:Mt,iridescenceMap:kt,iridescenceThicknessMap:ie,sheen:_t,sheenColorMap:se,sheenRoughnessMap:Xt,specularMap:ye,specularColorMap:fe,specularIntensityMap:Ve,transmission:Zt,transmissionMap:Z,thicknessMap:Bt,gradientMap:dt,opaque:N.transparent===!1&&N.blending===ar&&N.alphaToCoverage===!1,alphaMap:St,alphaTest:Ft,alphaHash:Gt,combine:N.combine,mapUv:xt&&C(N.map.channel),aoMapUv:I&&C(N.aoMap.channel),lightMapUv:Pe&&C(N.lightMap.channel),bumpMapUv:te&&C(N.bumpMap.channel),normalMapUv:Wt&&C(N.normalMap.channel),displacementMapUv:Ct&&C(N.displacementMap.channel),emissiveMapUv:re&&C(N.emissiveMap.channel),metalnessMapUv:Lt&&C(N.metalnessMap.channel),roughnessMapUv:U&&C(N.roughnessMap.channel),anisotropyMapUv:It&&C(N.anisotropyMap.channel),clearcoatMapUv:Ht&&C(N.clearcoatMap.channel),clearcoatNormalMapUv:Me&&C(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&C(N.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&C(N.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&C(N.iridescenceThicknessMap.channel),sheenColorMapUv:se&&C(N.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&C(N.sheenRoughnessMap.channel),specularMapUv:ye&&C(N.specularMap.channel),specularColorMapUv:fe&&C(N.specularColorMap.channel),specularIntensityMapUv:Ve&&C(N.specularIntensityMap.channel),transmissionMapUv:Z&&C(N.transmissionMap.channel),thicknessMapUv:Bt&&C(N.thicknessMap.channel),alphaMapUv:St&&C(N.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Wt||b),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!G.attributes.uv&&(xt||St),fog:!!k,useFog:N.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:yt,skinning:st.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Pt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:tn,decodeVideoTexture:xt&&N.map.isVideoTexture===!0&&Le.getTransfer(N.map.colorSpace)===Ge,decodeVideoTextureEmissive:re&&N.emissiveMap.isVideoTexture===!0&&Le.getTransfer(N.emissiveMap.colorSpace)===Ge,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===ia,flipSided:N.side===ii,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:ce&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&N.extensions.multiDraw===!0||Tt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Mn.vertexUv1s=g.has(1),Mn.vertexUv2s=g.has(2),Mn.vertexUv3s=g.has(3),g.clear(),Mn}function y(N){const R=[];if(N.shaderID?R.push(N.shaderID):(R.push(N.customVertexShaderID),R.push(N.customFragmentShaderID)),N.defines!==void 0)for(const F in N.defines)R.push(F),R.push(N.defines[F]);return N.isRawShaderMaterial===!1&&(z(R,N),P(R,N),R.push(o.outputColorSpace)),R.push(N.customProgramCacheKey),R.join()}function z(N,R){N.push(R.precision),N.push(R.outputColorSpace),N.push(R.envMapMode),N.push(R.envMapCubeUVHeight),N.push(R.mapUv),N.push(R.alphaMapUv),N.push(R.lightMapUv),N.push(R.aoMapUv),N.push(R.bumpMapUv),N.push(R.normalMapUv),N.push(R.displacementMapUv),N.push(R.emissiveMapUv),N.push(R.metalnessMapUv),N.push(R.roughnessMapUv),N.push(R.anisotropyMapUv),N.push(R.clearcoatMapUv),N.push(R.clearcoatNormalMapUv),N.push(R.clearcoatRoughnessMapUv),N.push(R.iridescenceMapUv),N.push(R.iridescenceThicknessMapUv),N.push(R.sheenColorMapUv),N.push(R.sheenRoughnessMapUv),N.push(R.specularMapUv),N.push(R.specularColorMapUv),N.push(R.specularIntensityMapUv),N.push(R.transmissionMapUv),N.push(R.thicknessMapUv),N.push(R.combine),N.push(R.fogExp2),N.push(R.sizeAttenuation),N.push(R.morphTargetsCount),N.push(R.morphAttributeCount),N.push(R.numDirLights),N.push(R.numPointLights),N.push(R.numSpotLights),N.push(R.numSpotLightMaps),N.push(R.numHemiLights),N.push(R.numRectAreaLights),N.push(R.numDirLightShadows),N.push(R.numPointLightShadows),N.push(R.numSpotLightShadows),N.push(R.numSpotLightShadowsWithMaps),N.push(R.numLightProbes),N.push(R.shadowMapType),N.push(R.toneMapping),N.push(R.numClippingPlanes),N.push(R.numClipIntersection),N.push(R.depthPacking)}function P(N,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),N.push(d.mask)}function D(N){const R=T[N.type];let F;if(R){const ct=na[R];F=Cl.clone(ct.uniforms)}else F=N.uniforms;return F}function j(N,R){let F;for(let ct=0,st=v.length;ct<st;ct++){const k=v[ct];if(k.cacheKey===R){F=k,++F.usedTimes;break}}return F===void 0&&(F=new YR(o,R,N,c),v.push(F)),F}function H(N){if(--N.usedTimes===0){const R=v.indexOf(N);v[R]=v[v.length-1],v.pop(),N.destroy()}}function L(N){p.remove(N)}function q(){p.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:D,acquireProgram:j,releaseProgram:H,releaseShaderCache:L,programs:v,dispose:q}}function QR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function JR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ES(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function TS(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(m,S,M,T,C,x){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:S,material:M,groupOrder:T,renderOrder:m.renderOrder,z:C,group:x},o[e]=y):(y.id=m.id,y.object=m,y.geometry=S,y.material=M,y.groupOrder=T,y.renderOrder=m.renderOrder,y.z=C,y.group=x),e++,y}function d(m,S,M,T,C,x){const y=h(m,S,M,T,C,x);M.transmission>0?s.push(y):M.transparent===!0?l.push(y):i.push(y)}function p(m,S,M,T,C,x){const y=h(m,S,M,T,C,x);M.transmission>0?s.unshift(y):M.transparent===!0?l.unshift(y):i.unshift(y)}function g(m,S){i.length>1&&i.sort(m||JR),s.length>1&&s.sort(S||ES),l.length>1&&l.sort(S||ES)}function v(){for(let m=e,S=o.length;m<S;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:p,finish:v,sort:g}}function $R(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new TS,o.set(s,[h])):l>=c.length?(h=new TS,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function tC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new X,color:new $t};break;case"SpotLight":i={position:new X,direction:new X,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new X,color:new $t,distance:0,decay:0};break;case"HemisphereLight":i={direction:new X,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":i={color:new $t,position:new X,halfWidth:new X,halfHeight:new X};break}return o[e.id]=i,i}}}function eC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let nC=0;function iC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function aC(o){const e=new tC,i=eC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new X);const l=new X,c=new $e,h=new $e;function d(g){let v=0,m=0,S=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let M=0,T=0,C=0,x=0,y=0,z=0,P=0,D=0,j=0,H=0,L=0;g.sort(iC);for(let N=0,R=g.length;N<R;N++){const F=g[N],ct=F.color,st=F.intensity,k=F.distance,G=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=ct.r*st,m+=ct.g*st,S+=ct.b*st;else if(F.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(F.sh.coefficients[B],st);L++}else if(F.isDirectionalLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const tt=F.shadow,Y=i.get(F);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,s.directionalShadow[M]=Y,s.directionalShadowMap[M]=G,s.directionalShadowMatrix[M]=F.shadow.matrix,z++}s.directional[M]=B,M++}else if(F.isSpotLight){const B=e.get(F);B.position.setFromMatrixPosition(F.matrixWorld),B.color.copy(ct).multiplyScalar(st),B.distance=k,B.coneCos=Math.cos(F.angle),B.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),B.decay=F.decay,s.spot[C]=B;const tt=F.shadow;if(F.map&&(s.spotLightMap[j]=F.map,j++,tt.updateMatrices(F),F.castShadow&&H++),s.spotLightMatrix[C]=tt.matrix,F.castShadow){const Y=i.get(F);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,s.spotShadow[C]=Y,s.spotShadowMap[C]=G,D++}C++}else if(F.isRectAreaLight){const B=e.get(F);B.color.copy(ct).multiplyScalar(st),B.halfWidth.set(F.width*.5,0,0),B.halfHeight.set(0,F.height*.5,0),s.rectArea[x]=B,x++}else if(F.isPointLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),B.distance=F.distance,B.decay=F.decay,F.castShadow){const tt=F.shadow,Y=i.get(F);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,Y.shadowCameraNear=tt.camera.near,Y.shadowCameraFar=tt.camera.far,s.pointShadow[T]=Y,s.pointShadowMap[T]=G,s.pointShadowMatrix[T]=F.shadow.matrix,P++}s.point[T]=B,T++}else if(F.isHemisphereLight){const B=e.get(F);B.skyColor.copy(F.color).multiplyScalar(st),B.groundColor.copy(F.groundColor).multiplyScalar(st),s.hemi[y]=B,y++}}x>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=zt.LTC_FLOAT_1,s.rectAreaLTC2=zt.LTC_FLOAT_2):(s.rectAreaLTC1=zt.LTC_HALF_1,s.rectAreaLTC2=zt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=S;const q=s.hash;(q.directionalLength!==M||q.pointLength!==T||q.spotLength!==C||q.rectAreaLength!==x||q.hemiLength!==y||q.numDirectionalShadows!==z||q.numPointShadows!==P||q.numSpotShadows!==D||q.numSpotMaps!==j||q.numLightProbes!==L)&&(s.directional.length=M,s.spot.length=C,s.rectArea.length=x,s.point.length=T,s.hemi.length=y,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=z,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=D+j-H,s.spotLightMap.length=j,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=L,q.directionalLength=M,q.pointLength=T,q.spotLength=C,q.rectAreaLength=x,q.hemiLength=y,q.numDirectionalShadows=z,q.numPointShadows=P,q.numSpotShadows=D,q.numSpotMaps=j,q.numLightProbes=L,s.version=nC++)}function p(g,v){let m=0,S=0,M=0,T=0,C=0;const x=v.matrixWorldInverse;for(let y=0,z=g.length;y<z;y++){const P=g[y];if(P.isDirectionalLight){const D=s.directional[m];D.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(x),m++}else if(P.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(x),M++}else if(P.isRectAreaLight){const D=s.rectArea[T];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(x),h.identity(),c.copy(P.matrixWorld),c.premultiply(x),h.extractRotation(c),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),T++}else if(P.isPointLight){const D=s.point[S];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(x),S++}else if(P.isHemisphereLight){const D=s.hemi[C];D.direction.setFromMatrixPosition(P.matrixWorld),D.direction.transformDirection(x),C++}}}return{setup:d,setupView:p,state:s}}function bS(o){const e=new aC(o),i=[],s=[];function l(v){g.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function sC(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new bS(o),e.set(l,[d])):c>=h.length?(d=new bS(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const rC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function lC(o,e,i){let s=new hy;const l=new ne,c=new ne,h=new un,d=new UT({depthPacking:HE}),p=new NT,g={},v=i.maxTextureSize,m={[Ts]:ii,[ii]:Ts,[ia]:ia},S=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:rC,fragmentShader:oC}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const T=new Fa;T.setAttribute("position",new Xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Ci(T,S),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=BS;let y=this.type;this.render=function(H,L,q){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||H.length===0)return;const N=o.getRenderTarget(),R=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),ct=o.state;ct.setBlending(Na),ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);const st=y!==Ca&&this.type===Ca,k=y===Ca&&this.type!==Ca;for(let G=0,B=H.length;G<B;G++){const tt=H[G],Y=tt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;l.copy(Y.mapSize);const ht=Y.getFrameExtents();if(l.multiply(ht),c.copy(Y.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/ht.x),l.x=c.x*ht.x,Y.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/ht.y),l.y=c.y*ht.y,Y.mapSize.y=c.y)),Y.map===null||st===!0||k===!0){const Et=this.type!==Ca?{minFilter:Gi,magFilter:Gi}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Vi(l.x,l.y,Et),Y.map.texture.name=tt.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const pt=Y.getViewportCount();for(let Et=0;Et<pt;Et++){const Pt=Y.getViewport(Et);h.set(c.x*Pt.x,c.y*Pt.y,c.x*Pt.z,c.y*Pt.w),ct.viewport(h),Y.updateMatrices(tt,Et),s=Y.getFrustum(),D(L,q,Y.camera,tt,this.type)}Y.isPointLightShadow!==!0&&this.type===Ca&&z(Y,q),Y.needsUpdate=!1}y=this.type,x.needsUpdate=!1,o.setRenderTarget(N,R,F)};function z(H,L){const q=e.update(C);S.defines.VSM_SAMPLES!==H.blurSamples&&(S.defines.VSM_SAMPLES=H.blurSamples,M.defines.VSM_SAMPLES=H.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new Vi(l.x,l.y)),S.uniforms.shadow_pass.value=H.map.texture,S.uniforms.resolution.value=H.mapSize,S.uniforms.radius.value=H.radius,o.setRenderTarget(H.mapPass),o.clear(),o.renderBufferDirect(L,null,q,S,C,null),M.uniforms.shadow_pass.value=H.mapPass.texture,M.uniforms.resolution.value=H.mapSize,M.uniforms.radius.value=H.radius,o.setRenderTarget(H.map),o.clear(),o.renderBufferDirect(L,null,q,M,C,null)}function P(H,L,q,N){let R=null;const F=q.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(F!==void 0)R=F;else if(R=q.isPointLight===!0?p:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const ct=R.uuid,st=L.uuid;let k=g[ct];k===void 0&&(k={},g[ct]=k);let G=k[st];G===void 0&&(G=R.clone(),k[st]=G,L.addEventListener("dispose",j)),R=G}if(R.visible=L.visible,R.wireframe=L.wireframe,N===Ca?R.side=L.shadowSide!==null?L.shadowSide:L.side:R.side=L.shadowSide!==null?L.shadowSide:m[L.side],R.alphaMap=L.alphaMap,R.alphaTest=L.alphaTest,R.map=L.map,R.clipShadows=L.clipShadows,R.clippingPlanes=L.clippingPlanes,R.clipIntersection=L.clipIntersection,R.displacementMap=L.displacementMap,R.displacementScale=L.displacementScale,R.displacementBias=L.displacementBias,R.wireframeLinewidth=L.wireframeLinewidth,R.linewidth=L.linewidth,q.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ct=o.properties.get(R);ct.light=q}return R}function D(H,L,q,N,R){if(H.visible===!1)return;if(H.layers.test(L.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&R===Ca)&&(!H.frustumCulled||s.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,H.matrixWorld);const st=e.update(H),k=H.material;if(Array.isArray(k)){const G=st.groups;for(let B=0,tt=G.length;B<tt;B++){const Y=G[B],ht=k[Y.materialIndex];if(ht&&ht.visible){const pt=P(H,ht,N,R);H.onBeforeShadow(o,H,L,q,st,pt,Y),o.renderBufferDirect(q,null,st,pt,H,Y),H.onAfterShadow(o,H,L,q,st,pt,Y)}}}else if(k.visible){const G=P(H,k,N,R);H.onBeforeShadow(o,H,L,q,st,G,null),o.renderBufferDirect(q,null,st,G,H,null),H.onAfterShadow(o,H,L,q,st,G,null)}}const ct=H.children;for(let st=0,k=ct.length;st<k;st++)D(ct[st],L,q,N,R)}function j(H){H.target.removeEventListener("dispose",j);for(const q in g){const N=g[q],R=H.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}const uC={[lp]:up,[cp]:dp,[fp]:pp,[mo]:hp,[up]:lp,[dp]:cp,[pp]:fp,[hp]:mo};function cC(o,e){function i(){let Z=!1;const Bt=new un;let dt=null;const St=new un(0,0,0,0);return{setMask:function(Ft){dt!==Ft&&!Z&&(o.colorMask(Ft,Ft,Ft,Ft),dt=Ft)},setLocked:function(Ft){Z=Ft},setClear:function(Ft,Gt,ce,tn,Mn){Mn===!0&&(Ft*=tn,Gt*=tn,ce*=tn),Bt.set(Ft,Gt,ce,tn),St.equals(Bt)===!1&&(o.clearColor(Ft,Gt,ce,tn),St.copy(Bt))},reset:function(){Z=!1,dt=null,St.set(-1,0,0,0)}}}function s(){let Z=!1,Bt=!1,dt=null,St=null,Ft=null;return{setReversed:function(Gt){if(Bt!==Gt){const ce=e.get("EXT_clip_control");Bt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);const tn=Ft;Ft=null,this.setClear(tn)}Bt=Gt},getReversed:function(){return Bt},setTest:function(Gt){Gt?at(o.DEPTH_TEST):yt(o.DEPTH_TEST)},setMask:function(Gt){dt!==Gt&&!Z&&(o.depthMask(Gt),dt=Gt)},setFunc:function(Gt){if(Bt&&(Gt=uC[Gt]),St!==Gt){switch(Gt){case lp:o.depthFunc(o.NEVER);break;case up:o.depthFunc(o.ALWAYS);break;case cp:o.depthFunc(o.LESS);break;case mo:o.depthFunc(o.LEQUAL);break;case fp:o.depthFunc(o.EQUAL);break;case hp:o.depthFunc(o.GEQUAL);break;case dp:o.depthFunc(o.GREATER);break;case pp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}St=Gt}},setLocked:function(Gt){Z=Gt},setClear:function(Gt){Ft!==Gt&&(Bt&&(Gt=1-Gt),o.clearDepth(Gt),Ft=Gt)},reset:function(){Z=!1,dt=null,St=null,Ft=null,Bt=!1}}}function l(){let Z=!1,Bt=null,dt=null,St=null,Ft=null,Gt=null,ce=null,tn=null,Mn=null;return{setTest:function(we){Z||(we?at(o.STENCIL_TEST):yt(o.STENCIL_TEST))},setMask:function(we){Bt!==we&&!Z&&(o.stencilMask(we),Bt=we)},setFunc:function(we,Qe,En){(dt!==we||St!==Qe||Ft!==En)&&(o.stencilFunc(we,Qe,En),dt=we,St=Qe,Ft=En)},setOp:function(we,Qe,En){(Gt!==we||ce!==Qe||tn!==En)&&(o.stencilOp(we,Qe,En),Gt=we,ce=Qe,tn=En)},setLocked:function(we){Z=we},setClear:function(we){Mn!==we&&(o.clearStencil(we),Mn=we)},reset:function(){Z=!1,Bt=null,dt=null,St=null,Ft=null,Gt=null,ce=null,tn=null,Mn=null}}}const c=new i,h=new s,d=new l,p=new WeakMap,g=new WeakMap;let v={},m={},S=new WeakMap,M=[],T=null,C=!1,x=null,y=null,z=null,P=null,D=null,j=null,H=null,L=new $t(0,0,0),q=0,N=!1,R=null,F=null,ct=null,st=null,k=null;const G=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,tt=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=tt>=2);let ht=null,pt={};const Et=o.getParameter(o.SCISSOR_BOX),Pt=o.getParameter(o.VIEWPORT),jt=new un().fromArray(Et),A=new un().fromArray(Pt);function W(Z,Bt,dt,St){const Ft=new Uint8Array(4),Gt=o.createTexture();o.bindTexture(Z,Gt),o.texParameteri(Z,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Z,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ce=0;ce<dt;ce++)Z===o.TEXTURE_3D||Z===o.TEXTURE_2D_ARRAY?o.texImage3D(Bt,0,o.RGBA,1,1,St,0,o.RGBA,o.UNSIGNED_BYTE,Ft):o.texImage2D(Bt+ce,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ft);return Gt}const ft={};ft[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),ft[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ft[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),at(o.DEPTH_TEST),h.setFunc(mo),te(!1),Wt(Cv),at(o.CULL_FACE),I(Na);function at(Z){v[Z]!==!0&&(o.enable(Z),v[Z]=!0)}function yt(Z){v[Z]!==!1&&(o.disable(Z),v[Z]=!1)}function wt(Z,Bt){return m[Z]!==Bt?(o.bindFramebuffer(Z,Bt),m[Z]=Bt,Z===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Bt),Z===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Bt),!0):!1}function Tt(Z,Bt){let dt=M,St=!1;if(Z){dt=S.get(Bt),dt===void 0&&(dt=[],S.set(Bt,dt));const Ft=Z.textures;if(dt.length!==Ft.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let Gt=0,ce=Ft.length;Gt<ce;Gt++)dt[Gt]=o.COLOR_ATTACHMENT0+Gt;dt.length=Ft.length,St=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,St=!0);St&&o.drawBuffers(dt)}function xt(Z){return T!==Z?(o.useProgram(Z),T=Z,!0):!1}const Rt={[nr]:o.FUNC_ADD,[SE]:o.FUNC_SUBTRACT,[yE]:o.FUNC_REVERSE_SUBTRACT};Rt[xE]=o.MIN,Rt[ME]=o.MAX;const qt={[EE]:o.ZERO,[TE]:o.ONE,[bE]:o.SRC_COLOR,[rp]:o.SRC_ALPHA,[UE]:o.SRC_ALPHA_SATURATE,[wE]:o.DST_COLOR,[RE]:o.DST_ALPHA,[AE]:o.ONE_MINUS_SRC_COLOR,[op]:o.ONE_MINUS_SRC_ALPHA,[DE]:o.ONE_MINUS_DST_COLOR,[CE]:o.ONE_MINUS_DST_ALPHA,[NE]:o.CONSTANT_COLOR,[LE]:o.ONE_MINUS_CONSTANT_COLOR,[OE]:o.CONSTANT_ALPHA,[PE]:o.ONE_MINUS_CONSTANT_ALPHA};function I(Z,Bt,dt,St,Ft,Gt,ce,tn,Mn,we){if(Z===Na){C===!0&&(yt(o.BLEND),C=!1);return}if(C===!1&&(at(o.BLEND),C=!0),Z!==vE){if(Z!==x||we!==N){if((y!==nr||D!==nr)&&(o.blendEquation(o.FUNC_ADD),y=nr,D=nr),we)switch(Z){case ar:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case sp:o.blendFunc(o.ONE,o.ONE);break;case wv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Dv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case ar:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case sp:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case wv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Dv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}z=null,P=null,j=null,H=null,L.set(0,0,0),q=0,x=Z,N=we}return}Ft=Ft||Bt,Gt=Gt||dt,ce=ce||St,(Bt!==y||Ft!==D)&&(o.blendEquationSeparate(Rt[Bt],Rt[Ft]),y=Bt,D=Ft),(dt!==z||St!==P||Gt!==j||ce!==H)&&(o.blendFuncSeparate(qt[dt],qt[St],qt[Gt],qt[ce]),z=dt,P=St,j=Gt,H=ce),(tn.equals(L)===!1||Mn!==q)&&(o.blendColor(tn.r,tn.g,tn.b,Mn),L.copy(tn),q=Mn),x=Z,N=!1}function Pe(Z,Bt){Z.side===ia?yt(o.CULL_FACE):at(o.CULL_FACE);let dt=Z.side===ii;Bt&&(dt=!dt),te(dt),Z.blending===ar&&Z.transparent===!1?I(Na):I(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),h.setFunc(Z.depthFunc),h.setTest(Z.depthTest),h.setMask(Z.depthWrite),c.setMask(Z.colorWrite);const St=Z.stencilWrite;d.setTest(St),St&&(d.setMask(Z.stencilWriteMask),d.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),d.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),re(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?at(o.SAMPLE_ALPHA_TO_COVERAGE):yt(o.SAMPLE_ALPHA_TO_COVERAGE)}function te(Z){R!==Z&&(Z?o.frontFace(o.CW):o.frontFace(o.CCW),R=Z)}function Wt(Z){Z!==mE?(at(o.CULL_FACE),Z!==F&&(Z===Cv?o.cullFace(o.BACK):Z===gE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):yt(o.CULL_FACE),F=Z}function Ct(Z){Z!==ct&&(B&&o.lineWidth(Z),ct=Z)}function re(Z,Bt,dt){Z?(at(o.POLYGON_OFFSET_FILL),(st!==Bt||k!==dt)&&(o.polygonOffset(Bt,dt),st=Bt,k=dt)):yt(o.POLYGON_OFFSET_FILL)}function Lt(Z){Z?at(o.SCISSOR_TEST):yt(o.SCISSOR_TEST)}function U(Z){Z===void 0&&(Z=o.TEXTURE0+G-1),ht!==Z&&(o.activeTexture(Z),ht=Z)}function b(Z,Bt,dt){dt===void 0&&(ht===null?dt=o.TEXTURE0+G-1:dt=ht);let St=pt[dt];St===void 0&&(St={type:void 0,texture:void 0},pt[dt]=St),(St.type!==Z||St.texture!==Bt)&&(ht!==dt&&(o.activeTexture(dt),ht=dt),o.bindTexture(Z,Bt||ft[Z]),St.type=Z,St.texture=Bt)}function rt(){const Z=pt[ht];Z!==void 0&&Z.type!==void 0&&(o.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function vt(){try{o.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Mt(){try{o.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function _t(){try{o.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Zt(){try{o.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function It(){try{o.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ht(){try{o.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Me(){try{o.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function At(){try{o.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function kt(){try{o.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ie(){try{o.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function se(Z){jt.equals(Z)===!1&&(o.scissor(Z.x,Z.y,Z.z,Z.w),jt.copy(Z))}function Xt(Z){A.equals(Z)===!1&&(o.viewport(Z.x,Z.y,Z.z,Z.w),A.copy(Z))}function ye(Z,Bt){let dt=g.get(Bt);dt===void 0&&(dt=new WeakMap,g.set(Bt,dt));let St=dt.get(Z);St===void 0&&(St=o.getUniformBlockIndex(Bt,Z.name),dt.set(Z,St))}function fe(Z,Bt){const St=g.get(Bt).get(Z);p.get(Bt)!==St&&(o.uniformBlockBinding(Bt,St,Z.__bindingPointIndex),p.set(Bt,St))}function Ve(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},ht=null,pt={},m={},S=new WeakMap,M=[],T=null,C=!1,x=null,y=null,z=null,P=null,D=null,j=null,H=null,L=new $t(0,0,0),q=0,N=!1,R=null,F=null,ct=null,st=null,k=null,jt.set(0,0,o.canvas.width,o.canvas.height),A.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:at,disable:yt,bindFramebuffer:wt,drawBuffers:Tt,useProgram:xt,setBlending:I,setMaterial:Pe,setFlipSided:te,setCullFace:Wt,setLineWidth:Ct,setPolygonOffset:re,setScissorTest:Lt,activeTexture:U,bindTexture:b,unbindTexture:rt,compressedTexImage2D:vt,compressedTexImage3D:Mt,texImage2D:kt,texImage3D:ie,updateUBOMapping:ye,uniformBlockBinding:fe,texStorage2D:Me,texStorage3D:At,texSubImage2D:_t,texSubImage3D:Zt,compressedTexSubImage2D:It,compressedTexSubImage3D:Ht,scissor:se,viewport:Xt,reset:Ve}}function fC(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new ne,v=new WeakMap;let m;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(U,b){return M?new OffscreenCanvas(U,b):Bc("canvas")}function C(U,b,rt){let vt=1;const Mt=Lt(U);if((Mt.width>rt||Mt.height>rt)&&(vt=rt/Math.max(Mt.width,Mt.height)),vt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const _t=Math.floor(vt*Mt.width),Zt=Math.floor(vt*Mt.height);m===void 0&&(m=T(_t,Zt));const It=b?T(_t,Zt):m;return It.width=_t,It.height=Zt,It.getContext("2d").drawImage(U,0,0,_t,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+_t+"x"+Zt+")."),It}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),U;return U}function x(U){return U.generateMipmaps}function y(U){o.generateMipmap(U)}function z(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(U,b,rt,vt,Mt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let _t=b;if(b===o.RED&&(rt===o.FLOAT&&(_t=o.R32F),rt===o.HALF_FLOAT&&(_t=o.R16F),rt===o.UNSIGNED_BYTE&&(_t=o.R8)),b===o.RED_INTEGER&&(rt===o.UNSIGNED_BYTE&&(_t=o.R8UI),rt===o.UNSIGNED_SHORT&&(_t=o.R16UI),rt===o.UNSIGNED_INT&&(_t=o.R32UI),rt===o.BYTE&&(_t=o.R8I),rt===o.SHORT&&(_t=o.R16I),rt===o.INT&&(_t=o.R32I)),b===o.RG&&(rt===o.FLOAT&&(_t=o.RG32F),rt===o.HALF_FLOAT&&(_t=o.RG16F),rt===o.UNSIGNED_BYTE&&(_t=o.RG8)),b===o.RG_INTEGER&&(rt===o.UNSIGNED_BYTE&&(_t=o.RG8UI),rt===o.UNSIGNED_SHORT&&(_t=o.RG16UI),rt===o.UNSIGNED_INT&&(_t=o.RG32UI),rt===o.BYTE&&(_t=o.RG8I),rt===o.SHORT&&(_t=o.RG16I),rt===o.INT&&(_t=o.RG32I)),b===o.RGB_INTEGER&&(rt===o.UNSIGNED_BYTE&&(_t=o.RGB8UI),rt===o.UNSIGNED_SHORT&&(_t=o.RGB16UI),rt===o.UNSIGNED_INT&&(_t=o.RGB32UI),rt===o.BYTE&&(_t=o.RGB8I),rt===o.SHORT&&(_t=o.RGB16I),rt===o.INT&&(_t=o.RGB32I)),b===o.RGBA_INTEGER&&(rt===o.UNSIGNED_BYTE&&(_t=o.RGBA8UI),rt===o.UNSIGNED_SHORT&&(_t=o.RGBA16UI),rt===o.UNSIGNED_INT&&(_t=o.RGBA32UI),rt===o.BYTE&&(_t=o.RGBA8I),rt===o.SHORT&&(_t=o.RGBA16I),rt===o.INT&&(_t=o.RGBA32I)),b===o.RGB&&rt===o.UNSIGNED_INT_5_9_9_9_REV&&(_t=o.RGB9_E5),b===o.RGBA){const Zt=Mt?zc:Le.getTransfer(vt);rt===o.FLOAT&&(_t=o.RGBA32F),rt===o.HALF_FLOAT&&(_t=o.RGBA16F),rt===o.UNSIGNED_BYTE&&(_t=Zt===Ge?o.SRGB8_ALPHA8:o.RGBA8),rt===o.UNSIGNED_SHORT_4_4_4_4&&(_t=o.RGBA4),rt===o.UNSIGNED_SHORT_5_5_5_1&&(_t=o.RGB5_A1)}return(_t===o.R16F||_t===o.R32F||_t===o.RG16F||_t===o.RG32F||_t===o.RGBA16F||_t===o.RGBA32F)&&e.get("EXT_color_buffer_float"),_t}function D(U,b){let rt;return U?b===null||b===sr||b===vo?rt=o.DEPTH24_STENCIL8:b===Da?rt=o.DEPTH32F_STENCIL8:b===Rl&&(rt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===sr||b===vo?rt=o.DEPTH_COMPONENT24:b===Da?rt=o.DEPTH_COMPONENT32F:b===Rl&&(rt=o.DEPTH_COMPONENT16),rt}function j(U,b){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==Gi&&U.minFilter!==Fi?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function H(U){const b=U.target;b.removeEventListener("dispose",H),q(b),b.isVideoTexture&&v.delete(b)}function L(U){const b=U.target;b.removeEventListener("dispose",L),R(b)}function q(U){const b=s.get(U);if(b.__webglInit===void 0)return;const rt=U.source,vt=S.get(rt);if(vt){const Mt=vt[b.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&N(U),Object.keys(vt).length===0&&S.delete(rt)}s.remove(U)}function N(U){const b=s.get(U);o.deleteTexture(b.__webglTexture);const rt=U.source,vt=S.get(rt);delete vt[b.__cacheKey],h.memory.textures--}function R(U){const b=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(b.__webglFramebuffer[vt]))for(let Mt=0;Mt<b.__webglFramebuffer[vt].length;Mt++)o.deleteFramebuffer(b.__webglFramebuffer[vt][Mt]);else o.deleteFramebuffer(b.__webglFramebuffer[vt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[vt])}else{if(Array.isArray(b.__webglFramebuffer))for(let vt=0;vt<b.__webglFramebuffer.length;vt++)o.deleteFramebuffer(b.__webglFramebuffer[vt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let vt=0;vt<b.__webglColorRenderbuffer.length;vt++)b.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[vt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const rt=U.textures;for(let vt=0,Mt=rt.length;vt<Mt;vt++){const _t=s.get(rt[vt]);_t.__webglTexture&&(o.deleteTexture(_t.__webglTexture),h.memory.textures--),s.remove(rt[vt])}s.remove(U)}let F=0;function ct(){F=0}function st(){const U=F;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),F+=1,U}function k(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function G(U,b){const rt=s.get(U);if(U.isVideoTexture&&Ct(U),U.isRenderTargetTexture===!1&&U.version>0&&rt.__version!==U.version){const vt=U.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(rt,U,b);return}}i.bindTexture(o.TEXTURE_2D,rt.__webglTexture,o.TEXTURE0+b)}function B(U,b){const rt=s.get(U);if(U.version>0&&rt.__version!==U.version){A(rt,U,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,rt.__webglTexture,o.TEXTURE0+b)}function tt(U,b){const rt=s.get(U);if(U.version>0&&rt.__version!==U.version){A(rt,U,b);return}i.bindTexture(o.TEXTURE_3D,rt.__webglTexture,o.TEXTURE0+b)}function Y(U,b){const rt=s.get(U);if(U.version>0&&rt.__version!==U.version){W(rt,U,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture,o.TEXTURE0+b)}const ht={[_p]:o.REPEAT,[wa]:o.CLAMP_TO_EDGE,[vp]:o.MIRRORED_REPEAT},pt={[Gi]:o.NEAREST,[BE]:o.NEAREST_MIPMAP_NEAREST,[nc]:o.NEAREST_MIPMAP_LINEAR,[Fi]:o.LINEAR,[Ed]:o.LINEAR_MIPMAP_NEAREST,[Ms]:o.LINEAR_MIPMAP_LINEAR},Et={[XE]:o.NEVER,[ZE]:o.ALWAYS,[kE]:o.LESS,[iy]:o.LEQUAL,[qE]:o.EQUAL,[jE]:o.GEQUAL,[YE]:o.GREATER,[WE]:o.NOTEQUAL};function Pt(U,b){if(b.type===Da&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Fi||b.magFilter===Ed||b.magFilter===nc||b.magFilter===Ms||b.minFilter===Fi||b.minFilter===Ed||b.minFilter===nc||b.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,ht[b.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,ht[b.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,ht[b.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,pt[b.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,pt[b.minFilter]),b.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Gi||b.minFilter!==nc&&b.minFilter!==Ms||b.type===Da&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const rt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function jt(U,b){let rt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",H));const vt=b.source;let Mt=S.get(vt);Mt===void 0&&(Mt={},S.set(vt,Mt));const _t=k(b);if(_t!==U.__cacheKey){Mt[_t]===void 0&&(Mt[_t]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,rt=!0),Mt[_t].usedTimes++;const Zt=Mt[U.__cacheKey];Zt!==void 0&&(Mt[U.__cacheKey].usedTimes--,Zt.usedTimes===0&&N(b)),U.__cacheKey=_t,U.__webglTexture=Mt[_t].texture}return rt}function A(U,b,rt){let vt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(vt=o.TEXTURE_3D);const Mt=jt(U,b),_t=b.source;i.bindTexture(vt,U.__webglTexture,o.TEXTURE0+rt);const Zt=s.get(_t);if(_t.version!==Zt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+rt);const It=Le.getPrimaries(Le.workingColorSpace),Ht=b.colorSpace===xs?null:Le.getPrimaries(b.colorSpace),Me=b.colorSpace===xs||It===Ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let At=C(b.image,!1,l.maxTextureSize);At=re(b,At);const kt=c.convert(b.format,b.colorSpace),ie=c.convert(b.type);let se=P(b.internalFormat,kt,ie,b.colorSpace,b.isVideoTexture);Pt(vt,b);let Xt;const ye=b.mipmaps,fe=b.isVideoTexture!==!0,Ve=Zt.__version===void 0||Mt===!0,Z=_t.dataReady,Bt=j(b,At);if(b.isDepthTexture)se=D(b.format===So,b.type),Ve&&(fe?i.texStorage2D(o.TEXTURE_2D,1,se,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,se,At.width,At.height,0,kt,ie,null));else if(b.isDataTexture)if(ye.length>0){fe&&Ve&&i.texStorage2D(o.TEXTURE_2D,Bt,se,ye[0].width,ye[0].height);for(let dt=0,St=ye.length;dt<St;dt++)Xt=ye[dt],fe?Z&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Xt.width,Xt.height,kt,ie,Xt.data):i.texImage2D(o.TEXTURE_2D,dt,se,Xt.width,Xt.height,0,kt,ie,Xt.data);b.generateMipmaps=!1}else fe?(Ve&&i.texStorage2D(o.TEXTURE_2D,Bt,se,At.width,At.height),Z&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,kt,ie,At.data)):i.texImage2D(o.TEXTURE_2D,0,se,At.width,At.height,0,kt,ie,At.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){fe&&Ve&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Bt,se,ye[0].width,ye[0].height,At.depth);for(let dt=0,St=ye.length;dt<St;dt++)if(Xt=ye[dt],b.format!==Hi)if(kt!==null)if(fe){if(Z)if(b.layerUpdates.size>0){const Ft=eS(Xt.width,Xt.height,b.format,b.type);for(const Gt of b.layerUpdates){const ce=Xt.data.subarray(Gt*Ft/Xt.data.BYTES_PER_ELEMENT,(Gt+1)*Ft/Xt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,Gt,Xt.width,Xt.height,1,kt,ce)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,Xt.width,Xt.height,At.depth,kt,Xt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,dt,se,Xt.width,Xt.height,At.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Z&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,Xt.width,Xt.height,At.depth,kt,ie,Xt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,dt,se,Xt.width,Xt.height,At.depth,0,kt,ie,Xt.data)}else{fe&&Ve&&i.texStorage2D(o.TEXTURE_2D,Bt,se,ye[0].width,ye[0].height);for(let dt=0,St=ye.length;dt<St;dt++)Xt=ye[dt],b.format!==Hi?kt!==null?fe?Z&&i.compressedTexSubImage2D(o.TEXTURE_2D,dt,0,0,Xt.width,Xt.height,kt,Xt.data):i.compressedTexImage2D(o.TEXTURE_2D,dt,se,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Z&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Xt.width,Xt.height,kt,ie,Xt.data):i.texImage2D(o.TEXTURE_2D,dt,se,Xt.width,Xt.height,0,kt,ie,Xt.data)}else if(b.isDataArrayTexture)if(fe){if(Ve&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Bt,se,At.width,At.height,At.depth),Z)if(b.layerUpdates.size>0){const dt=eS(At.width,At.height,b.format,b.type);for(const St of b.layerUpdates){const Ft=At.data.subarray(St*dt/At.data.BYTES_PER_ELEMENT,(St+1)*dt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,At.width,At.height,1,kt,ie,Ft)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,kt,ie,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,se,At.width,At.height,At.depth,0,kt,ie,At.data);else if(b.isData3DTexture)fe?(Ve&&i.texStorage3D(o.TEXTURE_3D,Bt,se,At.width,At.height,At.depth),Z&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,kt,ie,At.data)):i.texImage3D(o.TEXTURE_3D,0,se,At.width,At.height,At.depth,0,kt,ie,At.data);else if(b.isFramebufferTexture){if(Ve)if(fe)i.texStorage2D(o.TEXTURE_2D,Bt,se,At.width,At.height);else{let dt=At.width,St=At.height;for(let Ft=0;Ft<Bt;Ft++)i.texImage2D(o.TEXTURE_2D,Ft,se,dt,St,0,kt,ie,null),dt>>=1,St>>=1}}else if(ye.length>0){if(fe&&Ve){const dt=Lt(ye[0]);i.texStorage2D(o.TEXTURE_2D,Bt,se,dt.width,dt.height)}for(let dt=0,St=ye.length;dt<St;dt++)Xt=ye[dt],fe?Z&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,kt,ie,Xt):i.texImage2D(o.TEXTURE_2D,dt,se,kt,ie,Xt);b.generateMipmaps=!1}else if(fe){if(Ve){const dt=Lt(At);i.texStorage2D(o.TEXTURE_2D,Bt,se,dt.width,dt.height)}Z&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,kt,ie,At)}else i.texImage2D(o.TEXTURE_2D,0,se,kt,ie,At);x(b)&&y(vt),Zt.__version=_t.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function W(U,b,rt){if(b.image.length!==6)return;const vt=jt(U,b),Mt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+rt);const _t=s.get(Mt);if(Mt.version!==_t.__version||vt===!0){i.activeTexture(o.TEXTURE0+rt);const Zt=Le.getPrimaries(Le.workingColorSpace),It=b.colorSpace===xs?null:Le.getPrimaries(b.colorSpace),Ht=b.colorSpace===xs||Zt===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);const Me=b.isCompressedTexture||b.image[0].isCompressedTexture,At=b.image[0]&&b.image[0].isDataTexture,kt=[];for(let St=0;St<6;St++)!Me&&!At?kt[St]=C(b.image[St],!0,l.maxCubemapSize):kt[St]=At?b.image[St].image:b.image[St],kt[St]=re(b,kt[St]);const ie=kt[0],se=c.convert(b.format,b.colorSpace),Xt=c.convert(b.type),ye=P(b.internalFormat,se,Xt,b.colorSpace),fe=b.isVideoTexture!==!0,Ve=_t.__version===void 0||vt===!0,Z=Mt.dataReady;let Bt=j(b,ie);Pt(o.TEXTURE_CUBE_MAP,b);let dt;if(Me){fe&&Ve&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Bt,ye,ie.width,ie.height);for(let St=0;St<6;St++){dt=kt[St].mipmaps;for(let Ft=0;Ft<dt.length;Ft++){const Gt=dt[Ft];b.format!==Hi?se!==null?fe?Z&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,0,0,Gt.width,Gt.height,se,Gt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,ye,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?Z&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,0,0,Gt.width,Gt.height,se,Xt,Gt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,ye,Gt.width,Gt.height,0,se,Xt,Gt.data)}}}else{if(dt=b.mipmaps,fe&&Ve){dt.length>0&&Bt++;const St=Lt(kt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Bt,ye,St.width,St.height)}for(let St=0;St<6;St++)if(At){fe?Z&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,kt[St].width,kt[St].height,se,Xt,kt[St].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ye,kt[St].width,kt[St].height,0,se,Xt,kt[St].data);for(let Ft=0;Ft<dt.length;Ft++){const ce=dt[Ft].image[St].image;fe?Z&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,0,0,ce.width,ce.height,se,Xt,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,ye,ce.width,ce.height,0,se,Xt,ce.data)}}else{fe?Z&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,se,Xt,kt[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ye,se,Xt,kt[St]);for(let Ft=0;Ft<dt.length;Ft++){const Gt=dt[Ft];fe?Z&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,0,0,se,Xt,Gt.image[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,ye,se,Xt,Gt.image[St])}}}x(b)&&y(o.TEXTURE_CUBE_MAP),_t.__version=Mt.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function ft(U,b,rt,vt,Mt,_t){const Zt=c.convert(rt.format,rt.colorSpace),It=c.convert(rt.type),Ht=P(rt.internalFormat,Zt,It,rt.colorSpace),Me=s.get(b),At=s.get(rt);if(At.__renderTarget=b,!Me.__hasExternalTextures){const kt=Math.max(1,b.width>>_t),ie=Math.max(1,b.height>>_t);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,_t,Ht,kt,ie,b.depth,0,Zt,It,null):i.texImage2D(Mt,_t,Ht,kt,ie,0,Zt,It,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Wt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,Mt,At.__webglTexture,0,te(b)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,Mt,At.__webglTexture,_t),i.bindFramebuffer(o.FRAMEBUFFER,null)}function at(U,b,rt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),b.depthBuffer){const vt=b.depthTexture,Mt=vt&&vt.isDepthTexture?vt.type:null,_t=D(b.stencilBuffer,Mt),Zt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=te(b);Wt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,It,_t,b.width,b.height):rt?o.renderbufferStorageMultisample(o.RENDERBUFFER,It,_t,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,_t,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Zt,o.RENDERBUFFER,U)}else{const vt=b.textures;for(let Mt=0;Mt<vt.length;Mt++){const _t=vt[Mt],Zt=c.convert(_t.format,_t.colorSpace),It=c.convert(_t.type),Ht=P(_t.internalFormat,Zt,It,_t.colorSpace),Me=te(b);rt&&Wt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Me,Ht,b.width,b.height):Wt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Me,Ht,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Ht,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function yt(U,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=s.get(b.depthTexture);vt.__renderTarget=b,(!vt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);const Mt=vt.__webglTexture,_t=te(b);if(b.depthTexture.format===ho)Wt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(b.depthTexture.format===So)Wt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function wt(U){const b=s.get(U),rt=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){const vt=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),vt){const Mt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,vt.removeEventListener("dispose",Mt)};vt.addEventListener("dispose",Mt),b.__depthDisposeCallback=Mt}b.__boundDepthTexture=vt}if(U.depthTexture&&!b.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");yt(b.__webglFramebuffer,U)}else if(rt){b.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[vt]),b.__webglDepthbuffer[vt]===void 0)b.__webglDepthbuffer[vt]=o.createRenderbuffer(),at(b.__webglDepthbuffer[vt],U,!1);else{const Mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,_t)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),at(b.__webglDepthbuffer,U,!1);else{const vt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,Mt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Tt(U,b,rt){const vt=s.get(U);b!==void 0&&ft(vt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),rt!==void 0&&wt(U)}function xt(U){const b=U.texture,rt=s.get(U),vt=s.get(b);U.addEventListener("dispose",L);const Mt=U.textures,_t=U.isWebGLCubeRenderTarget===!0,Zt=Mt.length>1;if(Zt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=b.version,h.memory.textures++),_t){rt.__webglFramebuffer=[];for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0){rt.__webglFramebuffer[It]=[];for(let Ht=0;Ht<b.mipmaps.length;Ht++)rt.__webglFramebuffer[It][Ht]=o.createFramebuffer()}else rt.__webglFramebuffer[It]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){rt.__webglFramebuffer=[];for(let It=0;It<b.mipmaps.length;It++)rt.__webglFramebuffer[It]=o.createFramebuffer()}else rt.__webglFramebuffer=o.createFramebuffer();if(Zt)for(let It=0,Ht=Mt.length;It<Ht;It++){const Me=s.get(Mt[It]);Me.__webglTexture===void 0&&(Me.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Wt(U)===!1){rt.__webglMultisampledFramebuffer=o.createFramebuffer(),rt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let It=0;It<Mt.length;It++){const Ht=Mt[It];rt.__webglColorRenderbuffer[It]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,rt.__webglColorRenderbuffer[It]);const Me=c.convert(Ht.format,Ht.colorSpace),At=c.convert(Ht.type),kt=P(Ht.internalFormat,Me,At,Ht.colorSpace,U.isXRRenderTarget===!0),ie=te(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,kt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,rt.__webglColorRenderbuffer[It])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(rt.__webglDepthRenderbuffer=o.createRenderbuffer(),at(rt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(_t){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),Pt(o.TEXTURE_CUBE_MAP,b);for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ht=0;Ht<b.mipmaps.length;Ht++)ft(rt.__webglFramebuffer[It][Ht],U,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ht);else ft(rt.__webglFramebuffer[It],U,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);x(b)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Zt){for(let It=0,Ht=Mt.length;It<Ht;It++){const Me=Mt[It],At=s.get(Me);i.bindTexture(o.TEXTURE_2D,At.__webglTexture),Pt(o.TEXTURE_2D,Me),ft(rt.__webglFramebuffer,U,Me,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,0),x(Me)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let It=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(It=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,vt.__webglTexture),Pt(It,b),b.mipmaps&&b.mipmaps.length>0)for(let Ht=0;Ht<b.mipmaps.length;Ht++)ft(rt.__webglFramebuffer[Ht],U,b,o.COLOR_ATTACHMENT0,It,Ht);else ft(rt.__webglFramebuffer,U,b,o.COLOR_ATTACHMENT0,It,0);x(b)&&y(It),i.unbindTexture()}U.depthBuffer&&wt(U)}function Rt(U){const b=U.textures;for(let rt=0,vt=b.length;rt<vt;rt++){const Mt=b[rt];if(x(Mt)){const _t=z(U),Zt=s.get(Mt).__webglTexture;i.bindTexture(_t,Zt),y(_t),i.unbindTexture()}}}const qt=[],I=[];function Pe(U){if(U.samples>0){if(Wt(U)===!1){const b=U.textures,rt=U.width,vt=U.height;let Mt=o.COLOR_BUFFER_BIT;const _t=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Zt=s.get(U),It=b.length>1;if(It)for(let Ht=0;Ht<b.length;Ht++)i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Ht=0;Ht<b.length;Ht++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),It){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Ht]);const Me=s.get(b[Ht]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Me,0)}o.blitFramebuffer(0,0,rt,vt,0,0,rt,vt,Mt,o.NEAREST),p===!0&&(qt.length=0,I.length=0,qt.push(o.COLOR_ATTACHMENT0+Ht),U.depthBuffer&&U.resolveDepthBuffer===!1&&(qt.push(_t),I.push(_t),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,I)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,qt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),It)for(let Ht=0;Ht<b.length;Ht++){i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Ht]);const Me=s.get(b[Ht]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.TEXTURE_2D,Me,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&p){const b=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function te(U){return Math.min(l.maxSamples,U.samples)}function Wt(U){const b=s.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(U){const b=h.render.frame;v.get(U)!==b&&(v.set(U,b),U.update())}function re(U,b){const rt=U.colorSpace,vt=U.format,Mt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||rt!==yo&&rt!==xs&&(Le.getTransfer(rt)===Ge?(vt!==Hi||Mt!==za)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),b}function Lt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(g.width=U.naturalWidth||U.width,g.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(g.width=U.displayWidth,g.height=U.displayHeight):(g.width=U.width,g.height=U.height),g}this.allocateTextureUnit=st,this.resetTextureUnits=ct,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=tt,this.setTextureCube=Y,this.rebindTextures=Tt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Wt}function hC(o,e){function i(s,l=xs){let c;const h=Le.getTransfer(l);if(s===za)return o.UNSIGNED_BYTE;if(s===$p)return o.UNSIGNED_SHORT_4_4_4_4;if(s===tm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===ZS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===WS)return o.BYTE;if(s===jS)return o.SHORT;if(s===Rl)return o.UNSIGNED_SHORT;if(s===Jp)return o.INT;if(s===sr)return o.UNSIGNED_INT;if(s===Da)return o.FLOAT;if(s===La)return o.HALF_FLOAT;if(s===KS)return o.ALPHA;if(s===QS)return o.RGB;if(s===Hi)return o.RGBA;if(s===JS)return o.LUMINANCE;if(s===$S)return o.LUMINANCE_ALPHA;if(s===ho)return o.DEPTH_COMPONENT;if(s===So)return o.DEPTH_STENCIL;if(s===ty)return o.RED;if(s===em)return o.RED_INTEGER;if(s===ey)return o.RG;if(s===nm)return o.RG_INTEGER;if(s===im)return o.RGBA_INTEGER;if(s===Rc||s===Cc||s===wc||s===Dc)if(h===Ge)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Rc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Cc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===wc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Dc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Rc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Cc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===wc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Dc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Sp||s===yp||s===xp||s===Mp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Sp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===yp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===xp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Mp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ep||s===Tp||s===bp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Ep||s===Tp)return h===Ge?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===bp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Up||s===Np||s===Lp||s===Op||s===Pp||s===zp||s===Ip||s===Bp||s===Fp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Ap)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Rp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Cp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===wp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Dp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Up)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Np)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Lp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Op)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Pp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===zp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ip)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Bp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Fp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Uc||s===Hp||s===Gp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Uc)return h===Ge?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Hp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Gp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===ny||s===Vp||s===Xp||s===kp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Uc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Vp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Xp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===kp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===vo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const dC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class mC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Zn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Xn({vertexShader:dC,fragmentShader:pC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ci(new Nl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gC extends rr{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,g=null,v=null,m=null,S=null,M=null,T=null;const C=new mC,x=i.getContextAttributes();let y=null,z=null;const P=[],D=[],j=new ne;let H=null;const L=new Ai;L.viewport=new un;const q=new Ai;q.viewport=new un;const N=[L,q],R=new OT;let F=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let W=P[A];return W===void 0&&(W=new kd,P[A]=W),W.getTargetRaySpace()},this.getControllerGrip=function(A){let W=P[A];return W===void 0&&(W=new kd,P[A]=W),W.getGripSpace()},this.getHand=function(A){let W=P[A];return W===void 0&&(W=new kd,P[A]=W),W.getHandSpace()};function st(A){const W=D.indexOf(A.inputSource);if(W===-1)return;const ft=P[W];ft!==void 0&&(ft.update(A.inputSource,A.frame,g||h),ft.dispatchEvent({type:A.type,data:A.inputSource}))}function k(){l.removeEventListener("select",st),l.removeEventListener("selectstart",st),l.removeEventListener("selectend",st),l.removeEventListener("squeeze",st),l.removeEventListener("squeezestart",st),l.removeEventListener("squeezeend",st),l.removeEventListener("end",k),l.removeEventListener("inputsourceschange",G);for(let A=0;A<P.length;A++){const W=D[A];W!==null&&(D[A]=null,P[A].disconnect(W))}F=null,ct=null,C.reset(),e.setRenderTarget(y),M=null,S=null,m=null,l=null,z=null,jt.stop(),s.isPresenting=!1,e.setPixelRatio(H),e.setSize(j.width,j.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){c=A,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){d=A,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(A){g=A},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return m},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(A){if(l=A,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",st),l.addEventListener("selectstart",st),l.addEventListener("selectend",st),l.addEventListener("squeeze",st),l.addEventListener("squeezestart",st),l.addEventListener("squeezeend",st),l.addEventListener("end",k),l.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await i.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(j),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,at=null,yt=null;x.depth&&(yt=x.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ft=x.stencil?So:ho,at=x.stencil?vo:sr);const wt={colorFormat:i.RGBA8,depthFormat:yt,scaleFactor:c};m=new XRWebGLBinding(l,i),S=m.createProjectionLayer(wt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),z=new Vi(S.textureWidth,S.textureHeight,{format:Hi,type:za,depthTexture:new dy(S.textureWidth,S.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const ft={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,ft),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),z=new Vi(M.framebufferWidth,M.framebufferHeight,{format:Hi,type:za,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(d),jt.setContext(l),jt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function G(A){for(let W=0;W<A.removed.length;W++){const ft=A.removed[W],at=D.indexOf(ft);at>=0&&(D[at]=null,P[at].disconnect(ft))}for(let W=0;W<A.added.length;W++){const ft=A.added[W];let at=D.indexOf(ft);if(at===-1){for(let wt=0;wt<P.length;wt++)if(wt>=D.length){D.push(ft),at=wt;break}else if(D[wt]===null){D[wt]=ft,at=wt;break}if(at===-1)break}const yt=P[at];yt&&yt.connect(ft)}}const B=new X,tt=new X;function Y(A,W,ft){B.setFromMatrixPosition(W.matrixWorld),tt.setFromMatrixPosition(ft.matrixWorld);const at=B.distanceTo(tt),yt=W.projectionMatrix.elements,wt=ft.projectionMatrix.elements,Tt=yt[14]/(yt[10]-1),xt=yt[14]/(yt[10]+1),Rt=(yt[9]+1)/yt[5],qt=(yt[9]-1)/yt[5],I=(yt[8]-1)/yt[0],Pe=(wt[8]+1)/wt[0],te=Tt*I,Wt=Tt*Pe,Ct=at/(-I+Pe),re=Ct*-I;if(W.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(re),A.translateZ(Ct),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),yt[10]===-1)A.projectionMatrix.copy(W.projectionMatrix),A.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Lt=Tt+Ct,U=xt+Ct,b=te-re,rt=Wt+(at-re),vt=Rt*xt/U*Lt,Mt=qt*xt/U*Lt;A.projectionMatrix.makePerspective(b,rt,vt,Mt,Lt,U),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function ht(A,W){W===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(W.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(l===null)return;let W=A.near,ft=A.far;C.texture!==null&&(C.depthNear>0&&(W=C.depthNear),C.depthFar>0&&(ft=C.depthFar)),R.near=q.near=L.near=W,R.far=q.far=L.far=ft,(F!==R.near||ct!==R.far)&&(l.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,ct=R.far),L.layers.mask=A.layers.mask|2,q.layers.mask=A.layers.mask|4,R.layers.mask=L.layers.mask|q.layers.mask;const at=A.parent,yt=R.cameras;ht(R,at);for(let wt=0;wt<yt.length;wt++)ht(yt[wt],at);yt.length===2?Y(R,L,q):R.projectionMatrix.copy(L.projectionMatrix),pt(A,R,at)};function pt(A,W,ft){ft===null?A.matrix.copy(W.matrixWorld):(A.matrix.copy(ft.matrixWorld),A.matrix.invert(),A.matrix.multiply(W.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(W.projectionMatrix),A.projectionMatrixInverse.copy(W.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=qp*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(S===null&&M===null))return p},this.setFoveation=function(A){p=A,S!==null&&(S.fixedFoveation=A),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=A)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(R)};let Et=null;function Pt(A,W){if(v=W.getViewerPose(g||h),T=W,v!==null){const ft=v.views;M!==null&&(e.setRenderTargetFramebuffer(z,M.framebuffer),e.setRenderTarget(z));let at=!1;ft.length!==R.cameras.length&&(R.cameras.length=0,at=!0);for(let Tt=0;Tt<ft.length;Tt++){const xt=ft[Tt];let Rt=null;if(M!==null)Rt=M.getViewport(xt);else{const I=m.getViewSubImage(S,xt);Rt=I.viewport,Tt===0&&(e.setRenderTargetTextures(z,I.colorTexture,S.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(z))}let qt=N[Tt];qt===void 0&&(qt=new Ai,qt.layers.enable(Tt),qt.viewport=new un,N[Tt]=qt),qt.matrix.fromArray(xt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(xt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Tt===0&&(R.matrix.copy(qt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),at===!0&&R.cameras.push(qt)}const yt=l.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const Tt=m.getDepthInformation(ft[0]);Tt&&Tt.isValid&&Tt.texture&&C.init(e,Tt,l.renderState)}}for(let ft=0;ft<P.length;ft++){const at=D[ft],yt=P[ft];at!==null&&yt!==void 0&&yt.update(at,W,g||h)}Et&&Et(A,W),W.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:W}),T=null}const jt=new my;jt.setAnimationLoop(Pt),this.setAnimationLoop=function(A){Et=A},this.dispose=function(){}}}const $s=new Ba,_C=new $e;function vC(o,e){function i(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function s(x,y){y.color.getRGB(x.fogColor.value,uy(o)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function l(x,y,z,P,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?c(x,y):y.isMeshToonMaterial?(c(x,y),m(x,y)):y.isMeshPhongMaterial?(c(x,y),v(x,y)):y.isMeshStandardMaterial?(c(x,y),S(x,y),y.isMeshPhysicalMaterial&&M(x,y,D)):y.isMeshMatcapMaterial?(c(x,y),T(x,y)):y.isMeshDepthMaterial?c(x,y):y.isMeshDistanceMaterial?(c(x,y),C(x,y)):y.isMeshNormalMaterial?c(x,y):y.isLineBasicMaterial?(h(x,y),y.isLineDashedMaterial&&d(x,y)):y.isPointsMaterial?p(x,y,z,P):y.isSpriteMaterial?g(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,i(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===ii&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,i(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===ii&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,i(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,i(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const z=e.get(y),P=z.envMap,D=z.envMapRotation;P&&(x.envMap.value=P,$s.copy(D),$s.x*=-1,$s.y*=-1,$s.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),x.envMapRotation.value.setFromMatrix4(_C.makeRotationFromEuler($s)),x.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,x.aoMapTransform))}function h(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform))}function d(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function p(x,y,z,P){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*z,x.scale.value=P*.5,y.map&&(x.map.value=y.map,i(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function g(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function v(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function m(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function S(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function M(x,y,z){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ii&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=z.texture,x.transmissionSamplerSize.value.set(z.width,z.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,x.specularIntensityMapTransform))}function T(x,y){y.matcap&&(x.matcap.value=y.matcap)}function C(x,y){const z=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(z.matrixWorld),x.nearDistance.value=z.shadow.camera.near,x.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function SC(o,e,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(z,P){const D=P.program;s.uniformBlockBinding(z,D)}function g(z,P){let D=l[z.id];D===void 0&&(T(z),D=v(z),l[z.id]=D,z.addEventListener("dispose",x));const j=P.program;s.updateUBOMapping(z,j);const H=e.render.frame;c[z.id]!==H&&(S(z),c[z.id]=H)}function v(z){const P=m();z.__bindingPointIndex=P;const D=o.createBuffer(),j=z.__size,H=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,j,H),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,D),D}function m(){for(let z=0;z<d;z++)if(h.indexOf(z)===-1)return h.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(z){const P=l[z.id],D=z.uniforms,j=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let H=0,L=D.length;H<L;H++){const q=Array.isArray(D[H])?D[H]:[D[H]];for(let N=0,R=q.length;N<R;N++){const F=q[N];if(M(F,H,N,j)===!0){const ct=F.__offset,st=Array.isArray(F.value)?F.value:[F.value];let k=0;for(let G=0;G<st.length;G++){const B=st[G],tt=C(B);typeof B=="number"||typeof B=="boolean"?(F.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,ct+k,F.__data)):B.isMatrix3?(F.__data[0]=B.elements[0],F.__data[1]=B.elements[1],F.__data[2]=B.elements[2],F.__data[3]=0,F.__data[4]=B.elements[3],F.__data[5]=B.elements[4],F.__data[6]=B.elements[5],F.__data[7]=0,F.__data[8]=B.elements[6],F.__data[9]=B.elements[7],F.__data[10]=B.elements[8],F.__data[11]=0):(B.toArray(F.__data,k),k+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ct,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(z,P,D,j){const H=z.value,L=P+"_"+D;if(j[L]===void 0)return typeof H=="number"||typeof H=="boolean"?j[L]=H:j[L]=H.clone(),!0;{const q=j[L];if(typeof H=="number"||typeof H=="boolean"){if(q!==H)return j[L]=H,!0}else if(q.equals(H)===!1)return q.copy(H),!0}return!1}function T(z){const P=z.uniforms;let D=0;const j=16;for(let L=0,q=P.length;L<q;L++){const N=Array.isArray(P[L])?P[L]:[P[L]];for(let R=0,F=N.length;R<F;R++){const ct=N[R],st=Array.isArray(ct.value)?ct.value:[ct.value];for(let k=0,G=st.length;k<G;k++){const B=st[k],tt=C(B),Y=D%j,ht=Y%tt.boundary,pt=Y+ht;D+=ht,pt!==0&&j-pt<tt.storage&&(D+=j-pt),ct.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=D,D+=tt.storage}}}const H=D%j;return H>0&&(D+=j-H),z.__size=D,z.__cache={},this}function C(z){const P={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(P.boundary=4,P.storage=4):z.isVector2?(P.boundary=8,P.storage=8):z.isVector3||z.isColor?(P.boundary=16,P.storage=12):z.isVector4?(P.boundary=16,P.storage=16):z.isMatrix3?(P.boundary=48,P.storage=48):z.isMatrix4?(P.boundary=64,P.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),P}function x(z){const P=z.target;P.removeEventListener("dispose",x);const D=h.indexOf(P.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[P.id]),delete l[P.id],delete c[P.id]}function y(){for(const z in l)o.deleteBuffer(l[z]);h=[],l={},c={}}return{bind:p,update:g,dispose:y}}class yC{constructor(e={}){const{canvas:i=JE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const T=new Uint32Array(4),C=new Int32Array(4);let x=null,y=null;const z=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bi,this.toneMapping=Es,this.toneMappingExposure=1;const D=this;let j=!1,H=0,L=0,q=null,N=-1,R=null;const F=new un,ct=new un;let st=null;const k=new $t(0);let G=0,B=i.width,tt=i.height,Y=1,ht=null,pt=null;const Et=new un(0,0,B,tt),Pt=new un(0,0,B,tt);let jt=!1;const A=new hy;let W=!1,ft=!1;this.transmissionResolutionScale=1;const at=new $e,yt=new $e,wt=new X,Tt=new un,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function qt(){return q===null?Y:1}let I=s;function Pe(w,$){return i.getContext(w,$)}try{const w={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Kp}`),i.addEventListener("webglcontextlost",St,!1),i.addEventListener("webglcontextrestored",Ft,!1),i.addEventListener("webglcontextcreationerror",Gt,!1),I===null){const $="webgl2";if(I=Pe($,w),I===null)throw Pe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,Wt,Ct,re,Lt,U,b,rt,vt,Mt,_t,Zt,It,Ht,Me,At,kt,ie,se,Xt,ye,fe,Ve,Z;function Bt(){te=new DA(I),te.init(),fe=new hC(I,te),Wt=new EA(I,te,e,fe),Ct=new cC(I,te),Wt.reverseDepthBuffer&&S&&Ct.buffers.depth.setReversed(!0),re=new LA(I),Lt=new QR,U=new fC(I,te,Ct,Lt,Wt,fe,re),b=new bA(D),rt=new wA(D),vt=new FT(I),Ve=new xA(I,vt),Mt=new UA(I,vt,re,Ve),_t=new PA(I,Mt,vt,re),se=new OA(I,Wt,U),At=new TA(Lt),Zt=new KR(D,b,rt,te,Wt,Ve,At),It=new vC(D,Lt),Ht=new $R,Me=new sC(te),ie=new yA(D,b,rt,Ct,_t,M,p),kt=new lC(D,_t,Wt),Z=new SC(I,re,Wt,Ct),Xt=new MA(I,te,re),ye=new NA(I,te,re),re.programs=Zt.programs,D.capabilities=Wt,D.extensions=te,D.properties=Lt,D.renderLists=Ht,D.shadowMap=kt,D.state=Ct,D.info=re}Bt();const dt=new gC(D,I);this.xr=dt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(B,tt,!1))},this.getSize=function(w){return w.set(B,tt)},this.setSize=function(w,$,lt=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,tt=$,i.width=Math.floor(w*Y),i.height=Math.floor($*Y),lt===!0&&(i.style.width=w+"px",i.style.height=$+"px"),this.setViewport(0,0,w,$)},this.getDrawingBufferSize=function(w){return w.set(B*Y,tt*Y).floor()},this.setDrawingBufferSize=function(w,$,lt){B=w,tt=$,Y=lt,i.width=Math.floor(w*lt),i.height=Math.floor($*lt),this.setViewport(0,0,w,$)},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(Et)},this.setViewport=function(w,$,lt,ut){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,$,lt,ut),Ct.viewport(F.copy(Et).multiplyScalar(Y).round())},this.getScissor=function(w){return w.copy(Pt)},this.setScissor=function(w,$,lt,ut){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,$,lt,ut),Ct.scissor(ct.copy(Pt).multiplyScalar(Y).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(w){Ct.setScissorTest(jt=w)},this.setOpaqueSort=function(w){ht=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(w=!0,$=!0,lt=!0){let ut=0;if(w){let et=!1;if(q!==null){const bt=q.texture.format;et=bt===im||bt===nm||bt===em}if(et){const bt=q.texture.type,Ut=bt===za||bt===sr||bt===Rl||bt===vo||bt===$p||bt===tm,Dt=ie.getClearColor(),Ot=ie.getClearAlpha(),ee=Dt.r,oe=Dt.g,Jt=Dt.b;Ut?(T[0]=ee,T[1]=oe,T[2]=Jt,T[3]=Ot,I.clearBufferuiv(I.COLOR,0,T)):(C[0]=ee,C[1]=oe,C[2]=Jt,C[3]=Ot,I.clearBufferiv(I.COLOR,0,C))}else ut|=I.COLOR_BUFFER_BIT}$&&(ut|=I.DEPTH_BUFFER_BIT),lt&&(ut|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",St,!1),i.removeEventListener("webglcontextrestored",Ft,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),ie.dispose(),Ht.dispose(),Me.dispose(),Lt.dispose(),b.dispose(),rt.dispose(),_t.dispose(),Ve.dispose(),Z.dispose(),Zt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Bn),dt.removeEventListener("sessionend",Ll),aa.stop()};function St(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const w=re.autoReset,$=kt.enabled,lt=kt.autoUpdate,ut=kt.needsUpdate,et=kt.type;Bt(),re.autoReset=w,kt.enabled=$,kt.autoUpdate=lt,kt.needsUpdate=ut,kt.type=et}function Gt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ce(w){const $=w.target;$.removeEventListener("dispose",ce),tn($)}function tn(w){Mn(w),Lt.remove(w)}function Mn(w){const $=Lt.get(w).programs;$!==void 0&&($.forEach(function(lt){Zt.releaseProgram(lt)}),w.isShaderMaterial&&Zt.releaseShaderCache(w))}this.renderBufferDirect=function(w,$,lt,ut,et,bt){$===null&&($=xt);const Ut=et.isMesh&&et.matrixWorld.determinant()<0,Dt=kc(w,$,lt,ut,et);Ct.setMaterial(ut,Ut);let Ot=lt.index,ee=1;if(ut.wireframe===!0){if(Ot=Mt.getWireframeAttribute(lt),Ot===void 0)return;ee=2}const oe=lt.drawRange,Jt=lt.attributes.position;let De=oe.start*ee,Ne=(oe.start+oe.count)*ee;bt!==null&&(De=Math.max(De,bt.start*ee),Ne=Math.min(Ne,(bt.start+bt.count)*ee)),Ot!==null?(De=Math.max(De,0),Ne=Math.min(Ne,Ot.count)):Jt!=null&&(De=Math.max(De,0),Ne=Math.min(Ne,Jt.count));const je=Ne-De;if(je<0||je===1/0)return;Ve.setup(et,ut,Dt,lt,Ot);let qe,Ee=Xt;if(Ot!==null&&(qe=vt.get(Ot),Ee=ye,Ee.setIndex(qe)),et.isMesh)ut.wireframe===!0?(Ct.setLineWidth(ut.wireframeLinewidth*qt()),Ee.setMode(I.LINES)):Ee.setMode(I.TRIANGLES);else if(et.isLine){let Kt=ut.linewidth;Kt===void 0&&(Kt=1),Ct.setLineWidth(Kt*qt()),et.isLineSegments?Ee.setMode(I.LINES):et.isLineLoop?Ee.setMode(I.LINE_LOOP):Ee.setMode(I.LINE_STRIP)}else et.isPoints?Ee.setMode(I.POINTS):et.isSprite&&Ee.setMode(I.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Ee.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Kt=et._multiDrawStarts,en=et._multiDrawCounts,Ae=et._multiDrawCount,Tn=Ot?vt.get(Ot).bytesPerElement:1,Je=Lt.get(ut).currentProgram.getUniforms();for(let Fn=0;Fn<Ae;Fn++)Je.setValue(I,"_gl_DrawID",Fn),Ee.render(Kt[Fn]/Tn,en[Fn])}else if(et.isInstancedMesh)Ee.renderInstances(De,je,et.count);else if(lt.isInstancedBufferGeometry){const Kt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,en=Math.min(lt.instanceCount,Kt);Ee.renderInstances(De,je,en)}else Ee.render(De,je)};function we(w,$,lt){w.transparent===!0&&w.side===ia&&w.forceSinglePass===!1?(w.side=ii,w.needsUpdate=!0,ra(w,$,lt),w.side=Ts,w.needsUpdate=!0,ra(w,$,lt),w.side=ia):ra(w,$,lt)}this.compile=function(w,$,lt=null){lt===null&&(lt=w),y=Me.get(lt),y.init($),P.push(y),lt.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(y.pushLight(et),et.castShadow&&y.pushShadow(et))}),w!==lt&&w.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(y.pushLight(et),et.castShadow&&y.pushShadow(et))}),y.setupLights();const ut=new Set;return w.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const bt=et.material;if(bt)if(Array.isArray(bt))for(let Ut=0;Ut<bt.length;Ut++){const Dt=bt[Ut];we(Dt,lt,et),ut.add(Dt)}else we(bt,lt,et),ut.add(bt)}),y=P.pop(),ut},this.compileAsync=function(w,$,lt=null){const ut=this.compile(w,$,lt);return new Promise(et=>{function bt(){if(ut.forEach(function(Ut){Lt.get(Ut).currentProgram.isReady()&&ut.delete(Ut)}),ut.size===0){et(w);return}setTimeout(bt,10)}te.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Qe=null;function En(w){Qe&&Qe(w)}function Bn(){aa.stop()}function Ll(){aa.start()}const aa=new my;aa.setAnimationLoop(En),typeof self<"u"&&aa.setContext(self),this.setAnimationLoop=function(w){Qe=w,dt.setAnimationLoop(w),w===null?aa.stop():aa.start()},dt.addEventListener("sessionstart",Bn),dt.addEventListener("sessionend",Ll),this.render=function(w,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera($),$=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,$,q),y=Me.get(w,P.length),y.init($),P.push(y),yt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),A.setFromProjectionMatrix(yt),ft=this.localClippingEnabled,W=At.init(this.clippingPlanes,ft),x=Ht.get(w,z.length),x.init(),z.push(x),dt.enabled===!0&&dt.isPresenting===!0){const bt=D.xr.getDepthSensingMesh();bt!==null&&bo(bt,$,-1/0,D.sortObjects)}bo(w,$,0,D.sortObjects),x.finish(),D.sortObjects===!0&&x.sort(ht,pt),Rt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Rt&&ie.addToRenderList(x,w),this.info.render.frame++,W===!0&&At.beginShadows();const lt=y.state.shadowsArray;kt.render(lt,w,$),W===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=x.opaque,et=x.transmissive;if(y.setupLights(),$.isArrayCamera){const bt=$.cameras;if(et.length>0)for(let Ut=0,Dt=bt.length;Ut<Dt;Ut++){const Ot=bt[Ut];As(ut,et,w,Ot)}Rt&&ie.render(w);for(let Ut=0,Dt=bt.length;Ut<Dt;Ut++){const Ot=bt[Ut];bs(x,w,Ot,Ot.viewport)}}else et.length>0&&As(ut,et,w,$),Rt&&ie.render(w),bs(x,w,$);q!==null&&L===0&&(U.updateMultisampleRenderTarget(q),U.updateRenderTargetMipmap(q)),w.isScene===!0&&w.onAfterRender(D,w,$),Ve.resetDefaultState(),N=-1,R=null,P.pop(),P.length>0?(y=P[P.length-1],W===!0&&At.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,z.pop(),z.length>0?x=z[z.length-1]:x=null};function bo(w,$,lt,ut){if(w.visible===!1)return;if(w.layers.test($.layers)){if(w.isGroup)lt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update($);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||A.intersectsSprite(w)){ut&&Tt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(yt);const Ut=_t.update(w),Dt=w.material;Dt.visible&&x.push(w,Ut,Dt,lt,Tt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||A.intersectsObject(w))){const Ut=_t.update(w),Dt=w.material;if(ut&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Tt.copy(w.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Tt.copy(Ut.boundingSphere.center)),Tt.applyMatrix4(w.matrixWorld).applyMatrix4(yt)),Array.isArray(Dt)){const Ot=Ut.groups;for(let ee=0,oe=Ot.length;ee<oe;ee++){const Jt=Ot[ee],De=Dt[Jt.materialIndex];De&&De.visible&&x.push(w,Ut,De,lt,Tt.z,Jt)}}else Dt.visible&&x.push(w,Ut,Dt,lt,Tt.z,null)}}const bt=w.children;for(let Ut=0,Dt=bt.length;Ut<Dt;Ut++)bo(bt[Ut],$,lt,ut)}function bs(w,$,lt,ut){const et=w.opaque,bt=w.transmissive,Ut=w.transparent;y.setupLightsView(lt),W===!0&&At.setGlobalState(D.clippingPlanes,lt),ut&&Ct.viewport(F.copy(ut)),et.length>0&&sa(et,$,lt),bt.length>0&&sa(bt,$,lt),Ut.length>0&&sa(Ut,$,lt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function As(w,$,lt,ut){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ut.id]===void 0&&(y.state.transmissionRenderTarget[ut.id]=new Vi(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?La:za,minFilter:Ms,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const bt=y.state.transmissionRenderTarget[ut.id],Ut=ut.viewport||F;bt.setSize(Ut.z*D.transmissionResolutionScale,Ut.w*D.transmissionResolutionScale);const Dt=D.getRenderTarget();D.setRenderTarget(bt),D.getClearColor(k),G=D.getClearAlpha(),G<1&&D.setClearColor(16777215,.5),D.clear(),Rt&&ie.render(lt);const Ot=D.toneMapping;D.toneMapping=Es;const ee=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),y.setupLightsView(ut),W===!0&&At.setGlobalState(D.clippingPlanes,ut),sa(w,lt,ut),U.updateMultisampleRenderTarget(bt),U.updateRenderTargetMipmap(bt),te.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Jt=0,De=$.length;Jt<De;Jt++){const Ne=$[Jt],je=Ne.object,qe=Ne.geometry,Ee=Ne.material,Kt=Ne.group;if(Ee.side===ia&&je.layers.test(ut.layers)){const en=Ee.side;Ee.side=ii,Ee.needsUpdate=!0,ki(je,lt,ut,qe,Ee,Kt),Ee.side=en,Ee.needsUpdate=!0,oe=!0}}oe===!0&&(U.updateMultisampleRenderTarget(bt),U.updateRenderTargetMipmap(bt))}D.setRenderTarget(Dt),D.setClearColor(k,G),ee!==void 0&&(ut.viewport=ee),D.toneMapping=Ot}function sa(w,$,lt){const ut=$.isScene===!0?$.overrideMaterial:null;for(let et=0,bt=w.length;et<bt;et++){const Ut=w[et],Dt=Ut.object,Ot=Ut.geometry,ee=ut===null?Ut.material:ut,oe=Ut.group;Dt.layers.test(lt.layers)&&ki(Dt,$,lt,Ot,ee,oe)}}function ki(w,$,lt,ut,et,bt){w.onBeforeRender(D,$,lt,ut,et,bt),w.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),et.onBeforeRender(D,$,lt,ut,w,bt),et.transparent===!0&&et.side===ia&&et.forceSinglePass===!1?(et.side=ii,et.needsUpdate=!0,D.renderBufferDirect(lt,$,ut,et,w,bt),et.side=Ts,et.needsUpdate=!0,D.renderBufferDirect(lt,$,ut,et,w,bt),et.side=ia):D.renderBufferDirect(lt,$,ut,et,w,bt),w.onAfterRender(D,$,lt,ut,et,bt)}function ra(w,$,lt){$.isScene!==!0&&($=xt);const ut=Lt.get(w),et=y.state.lights,bt=y.state.shadowsArray,Ut=et.state.version,Dt=Zt.getParameters(w,et.state,bt,$,lt),Ot=Zt.getProgramCacheKey(Dt);let ee=ut.programs;ut.environment=w.isMeshStandardMaterial?$.environment:null,ut.fog=$.fog,ut.envMap=(w.isMeshStandardMaterial?rt:b).get(w.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&w.envMap===null?$.environmentRotation:w.envMapRotation,ee===void 0&&(w.addEventListener("dispose",ce),ee=new Map,ut.programs=ee);let oe=ee.get(Ot);if(oe!==void 0){if(ut.currentProgram===oe&&ut.lightsStateVersion===Ut)return Ao(w,Dt),oe}else Dt.uniforms=Zt.getUniforms(w),w.onBeforeCompile(Dt,D),oe=Zt.acquireProgram(Dt,Ot),ee.set(Ot,oe),ut.uniforms=Dt.uniforms;const Jt=ut.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Jt.clippingPlanes=At.uniform),Ao(w,Dt),ut.needsLights=Ro(w),ut.lightsStateVersion=Ut,ut.needsLights&&(Jt.ambientLightColor.value=et.state.ambient,Jt.lightProbe.value=et.state.probe,Jt.directionalLights.value=et.state.directional,Jt.directionalLightShadows.value=et.state.directionalShadow,Jt.spotLights.value=et.state.spot,Jt.spotLightShadows.value=et.state.spotShadow,Jt.rectAreaLights.value=et.state.rectArea,Jt.ltc_1.value=et.state.rectAreaLTC1,Jt.ltc_2.value=et.state.rectAreaLTC2,Jt.pointLights.value=et.state.point,Jt.pointLightShadows.value=et.state.pointShadow,Jt.hemisphereLights.value=et.state.hemi,Jt.directionalShadowMap.value=et.state.directionalShadowMap,Jt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Jt.spotShadowMap.value=et.state.spotShadowMap,Jt.spotLightMatrix.value=et.state.spotLightMatrix,Jt.spotLightMap.value=et.state.spotLightMap,Jt.pointShadowMap.value=et.state.pointShadowMap,Jt.pointShadowMatrix.value=et.state.pointShadowMatrix),ut.currentProgram=oe,ut.uniformsList=null,oe}function Ha(w){if(w.uniformsList===null){const $=w.currentProgram.getUniforms();w.uniformsList=Lc.seqWithValue($.seq,w.uniforms)}return w.uniformsList}function Ao(w,$){const lt=Lt.get(w);lt.outputColorSpace=$.outputColorSpace,lt.batching=$.batching,lt.batchingColor=$.batchingColor,lt.instancing=$.instancing,lt.instancingColor=$.instancingColor,lt.instancingMorph=$.instancingMorph,lt.skinning=$.skinning,lt.morphTargets=$.morphTargets,lt.morphNormals=$.morphNormals,lt.morphColors=$.morphColors,lt.morphTargetsCount=$.morphTargetsCount,lt.numClippingPlanes=$.numClippingPlanes,lt.numIntersection=$.numClipIntersection,lt.vertexAlphas=$.vertexAlphas,lt.vertexTangents=$.vertexTangents,lt.toneMapping=$.toneMapping}function kc(w,$,lt,ut,et){$.isScene!==!0&&($=xt),U.resetTextureUnits();const bt=$.fog,Ut=ut.isMeshStandardMaterial?$.environment:null,Dt=q===null?D.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:yo,Ot=(ut.isMeshStandardMaterial?rt:b).get(ut.envMap||Ut),ee=ut.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,oe=!!lt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Jt=!!lt.morphAttributes.position,De=!!lt.morphAttributes.normal,Ne=!!lt.morphAttributes.color;let je=Es;ut.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(je=D.toneMapping);const qe=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ee=qe!==void 0?qe.length:0,Kt=Lt.get(ut),en=y.state.lights;if(W===!0&&(ft===!0||w!==R)){const wn=w===R&&ut.id===N;At.setState(ut,w,wn)}let Ae=!1;ut.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==en.state.version||Kt.outputColorSpace!==Dt||et.isBatchedMesh&&Kt.batching===!1||!et.isBatchedMesh&&Kt.batching===!0||et.isBatchedMesh&&Kt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Kt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Kt.instancing===!1||!et.isInstancedMesh&&Kt.instancing===!0||et.isSkinnedMesh&&Kt.skinning===!1||!et.isSkinnedMesh&&Kt.skinning===!0||et.isInstancedMesh&&Kt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Kt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Kt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Kt.instancingMorph===!1&&et.morphTexture!==null||Kt.envMap!==Ot||ut.fog===!0&&Kt.fog!==bt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==At.numPlanes||Kt.numIntersection!==At.numIntersection)||Kt.vertexAlphas!==ee||Kt.vertexTangents!==oe||Kt.morphTargets!==Jt||Kt.morphNormals!==De||Kt.morphColors!==Ne||Kt.toneMapping!==je||Kt.morphTargetsCount!==Ee)&&(Ae=!0):(Ae=!0,Kt.__version=ut.version);let Tn=Kt.currentProgram;Ae===!0&&(Tn=ra(ut,$,et));let Je=!1,Fn=!1,Ga=!1;const Ye=Tn.getUniforms(),cn=Kt.uniforms;if(Ct.useProgram(Tn.program)&&(Je=!0,Fn=!0,Ga=!0),ut.id!==N&&(N=ut.id,Fn=!0),Je||R!==w){Ct.buffers.depth.getReversed()?(at.copy(w.projectionMatrix),tT(at),eT(at),Ye.setValue(I,"projectionMatrix",at)):Ye.setValue(I,"projectionMatrix",w.projectionMatrix),Ye.setValue(I,"viewMatrix",w.matrixWorldInverse);const Dn=Ye.map.cameraPosition;Dn!==void 0&&Dn.setValue(I,wt.setFromMatrixPosition(w.matrixWorld)),Wt.logarithmicDepthBuffer&&Ye.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Ye.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),R!==w&&(R=w,Fn=!0,Ga=!0)}if(et.isSkinnedMesh){Ye.setOptional(I,et,"bindMatrix"),Ye.setOptional(I,et,"bindMatrixInverse");const wn=et.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Ye.setValue(I,"boneTexture",wn.boneTexture,U))}et.isBatchedMesh&&(Ye.setOptional(I,et,"batchingTexture"),Ye.setValue(I,"batchingTexture",et._matricesTexture,U),Ye.setOptional(I,et,"batchingIdTexture"),Ye.setValue(I,"batchingIdTexture",et._indirectTexture,U),Ye.setOptional(I,et,"batchingColorTexture"),et._colorsTexture!==null&&Ye.setValue(I,"batchingColorTexture",et._colorsTexture,U));const gn=lt.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&se.update(et,lt,Tn),(Fn||Kt.receiveShadow!==et.receiveShadow)&&(Kt.receiveShadow=et.receiveShadow,Ye.setValue(I,"receiveShadow",et.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(cn.envMap.value=Ot,cn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&$.environment!==null&&(cn.envMapIntensity.value=$.environmentIntensity),Fn&&(Ye.setValue(I,"toneMappingExposure",D.toneMappingExposure),Kt.needsLights&&Ol(cn,Ga),bt&&ut.fog===!0&&It.refreshFogUniforms(cn,bt),It.refreshMaterialUniforms(cn,ut,Y,tt,y.state.transmissionRenderTarget[w.id]),Lc.upload(I,Ha(Kt),cn,U)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Lc.upload(I,Ha(Kt),cn,U),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Ye.setValue(I,"center",et.center),Ye.setValue(I,"modelViewMatrix",et.modelViewMatrix),Ye.setValue(I,"normalMatrix",et.normalMatrix),Ye.setValue(I,"modelMatrix",et.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const wn=ut.uniformsGroups;for(let Dn=0,or=wn.length;Dn<or;Dn++){const oa=wn[Dn];Z.update(oa,Tn),Z.bind(oa,Tn)}}return Tn}function Ol(w,$){w.ambientLightColor.needsUpdate=$,w.lightProbe.needsUpdate=$,w.directionalLights.needsUpdate=$,w.directionalLightShadows.needsUpdate=$,w.pointLights.needsUpdate=$,w.pointLightShadows.needsUpdate=$,w.spotLights.needsUpdate=$,w.spotLightShadows.needsUpdate=$,w.rectAreaLights.needsUpdate=$,w.hemisphereLights.needsUpdate=$}function Ro(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,$,lt){Lt.get(w.texture).__webglTexture=$,Lt.get(w.depthTexture).__webglTexture=lt;const ut=Lt.get(w);ut.__hasExternalTextures=!0,ut.__autoAllocateDepthBuffer=lt===void 0,ut.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ut.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,$){const lt=Lt.get(w);lt.__webglFramebuffer=$,lt.__useDefaultFramebuffer=$===void 0};const Rs=I.createFramebuffer();this.setRenderTarget=function(w,$=0,lt=0){q=w,H=$,L=lt;let ut=!0,et=null,bt=!1,Ut=!1;if(w){const Ot=Lt.get(w);if(Ot.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(I.FRAMEBUFFER,null),ut=!1;else if(Ot.__webglFramebuffer===void 0)U.setupRenderTarget(w);else if(Ot.__hasExternalTextures)U.rebindTextures(w,Lt.get(w.texture).__webglTexture,Lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Jt=w.depthTexture;if(Ot.__boundDepthTexture!==Jt){if(Jt!==null&&Lt.has(Jt)&&(w.width!==Jt.image.width||w.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(w)}}const ee=w.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ut=!0);const oe=Lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(oe[$])?et=oe[$][lt]:et=oe[$],bt=!0):w.samples>0&&U.useMultisampledRTT(w)===!1?et=Lt.get(w).__webglMultisampledFramebuffer:Array.isArray(oe)?et=oe[lt]:et=oe,F.copy(w.viewport),ct.copy(w.scissor),st=w.scissorTest}else F.copy(Et).multiplyScalar(Y).floor(),ct.copy(Pt).multiplyScalar(Y).floor(),st=jt;if(lt!==0&&(et=Rs),Ct.bindFramebuffer(I.FRAMEBUFFER,et)&&ut&&Ct.drawBuffers(w,et),Ct.viewport(F),Ct.scissor(ct),Ct.setScissorTest(st),bt){const Ot=Lt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ot.__webglTexture,lt)}else if(Ut){const Ot=Lt.get(w.texture),ee=$;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ot.__webglTexture,lt,ee)}else if(w!==null&&lt!==0){const Ot=Lt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ot.__webglTexture,lt)}N=-1},this.readRenderTargetPixels=function(w,$,lt,ut,et,bt,Ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Dt){Ct.bindFramebuffer(I.FRAMEBUFFER,Dt);try{const Ot=w.texture,ee=Ot.format,oe=Ot.type;if(!Wt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=w.width-ut&&lt>=0&&lt<=w.height-et&&I.readPixels($,lt,ut,et,fe.convert(ee),fe.convert(oe),bt)}finally{const Ot=q!==null?Lt.get(q).__webglFramebuffer:null;Ct.bindFramebuffer(I.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,$,lt,ut,et,bt,Ut){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Dt){const Ot=w.texture,ee=Ot.format,oe=Ot.type;if(!Wt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=w.width-ut&&lt>=0&&lt<=w.height-et){Ct.bindFramebuffer(I.FRAMEBUFFER,Dt);const Jt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Jt),I.bufferData(I.PIXEL_PACK_BUFFER,bt.byteLength,I.STREAM_READ),I.readPixels($,lt,ut,et,fe.convert(ee),fe.convert(oe),0);const De=q!==null?Lt.get(q).__webglFramebuffer:null;Ct.bindFramebuffer(I.FRAMEBUFFER,De);const Ne=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $E(I,Ne,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Jt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,bt),I.deleteBuffer(Jt),I.deleteSync(Ne),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,$=null,lt=0){w.isTexture!==!0&&(tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1]);const ut=Math.pow(2,-lt),et=Math.floor(w.image.width*ut),bt=Math.floor(w.image.height*ut),Ut=$!==null?$.x:0,Dt=$!==null?$.y:0;U.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,lt,0,0,Ut,Dt,et,bt),Ct.unbindTexture()};const qc=I.createFramebuffer(),Pl=I.createFramebuffer();this.copyTextureToTexture=function(w,$,lt=null,ut=null,et=0,bt=null){w.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture function signature has changed."),ut=arguments[0]||null,w=arguments[1],$=arguments[2],bt=arguments[3]||0,lt=null),bt===null&&(et!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=et,et=0):bt=0);let Ut,Dt,Ot,ee,oe,Jt,De,Ne,je;const qe=w.isCompressedTexture?w.mipmaps[bt]:w.image;if(lt!==null)Ut=lt.max.x-lt.min.x,Dt=lt.max.y-lt.min.y,Ot=lt.isBox3?lt.max.z-lt.min.z:1,ee=lt.min.x,oe=lt.min.y,Jt=lt.isBox3?lt.min.z:0;else{const gn=Math.pow(2,-et);Ut=Math.floor(qe.width*gn),Dt=Math.floor(qe.height*gn),w.isDataArrayTexture?Ot=qe.depth:w.isData3DTexture?Ot=Math.floor(qe.depth*gn):Ot=1,ee=0,oe=0,Jt=0}ut!==null?(De=ut.x,Ne=ut.y,je=ut.z):(De=0,Ne=0,je=0);const Ee=fe.convert($.format),Kt=fe.convert($.type);let en;$.isData3DTexture?(U.setTexture3D($,0),en=I.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(U.setTexture2DArray($,0),en=I.TEXTURE_2D_ARRAY):(U.setTexture2D($,0),en=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,$.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,$.unpackAlignment);const Ae=I.getParameter(I.UNPACK_ROW_LENGTH),Tn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Je=I.getParameter(I.UNPACK_SKIP_PIXELS),Fn=I.getParameter(I.UNPACK_SKIP_ROWS),Ga=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,qe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,qe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ee),I.pixelStorei(I.UNPACK_SKIP_ROWS,oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Jt);const Ye=w.isDataArrayTexture||w.isData3DTexture,cn=$.isDataArrayTexture||$.isData3DTexture;if(w.isDepthTexture){const gn=Lt.get(w),wn=Lt.get($),Dn=Lt.get(gn.__renderTarget),or=Lt.get(wn.__renderTarget);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,or.__webglFramebuffer);for(let oa=0;oa<Ot;oa++)Ye&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.get(w).__webglTexture,et,Jt+oa),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.get($).__webglTexture,bt,je+oa)),I.blitFramebuffer(ee,oe,Ut,Dt,De,Ne,Ut,Dt,I.DEPTH_BUFFER_BIT,I.NEAREST);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(et!==0||w.isRenderTargetTexture||Lt.has(w)){const gn=Lt.get(w),wn=Lt.get($);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,qc),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,Pl);for(let Dn=0;Dn<Ot;Dn++)Ye?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gn.__webglTexture,et,Jt+Dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gn.__webglTexture,et),cn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wn.__webglTexture,bt,je+Dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,wn.__webglTexture,bt),et!==0?I.blitFramebuffer(ee,oe,Ut,Dt,De,Ne,Ut,Dt,I.COLOR_BUFFER_BIT,I.NEAREST):cn?I.copyTexSubImage3D(en,bt,De,Ne,je+Dn,ee,oe,Ut,Dt):I.copyTexSubImage2D(en,bt,De,Ne,ee,oe,Ut,Dt);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else cn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(en,bt,De,Ne,je,Ut,Dt,Ot,Ee,Kt,qe.data):$.isCompressedArrayTexture?I.compressedTexSubImage3D(en,bt,De,Ne,je,Ut,Dt,Ot,Ee,qe.data):I.texSubImage3D(en,bt,De,Ne,je,Ut,Dt,Ot,Ee,Kt,qe):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,bt,De,Ne,Ut,Dt,Ee,Kt,qe.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,bt,De,Ne,qe.width,qe.height,Ee,qe.data):I.texSubImage2D(I.TEXTURE_2D,bt,De,Ne,Ut,Dt,Ee,Kt,qe);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ae),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Je),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ga),bt===0&&$.generateMipmaps&&I.generateMipmap(en),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,$,lt=null,ut=null,et=0){return w.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ut=arguments[1]||null,w=arguments[2],$=arguments[3],et=arguments[4]||0),tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,$,lt,ut,et)},this.initRenderTarget=function(w){Lt.get(w).__webglFramebuffer===void 0&&U.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?U.setTextureCube(w,0):w.isData3DTexture?U.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?U.setTexture2DArray(w,0):U.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){H=0,L=0,q=null,Ct.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ua}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}const AS={type:"change"},fm={type:"start"},yy={type:"end"},Tc=new Hc,RS=new ys,xC=Math.cos(70*QE.DEG2RAD),vn=new X,ni=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ep=1e-6;class MC extends IT{constructor(e,i=null){super(e,i),this.state=ke.NONE,this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fo.ROTATE,MIDDLE:fo.DOLLY,RIGHT:fo.PAN},this.touches={ONE:uo.ROTATE,TWO:uo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Ia,this._lastTargetPosition=new X,this._quat=new Ia().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tS,this._sphericalDelta=new tS,this._scale=1,this._panOffset=new X,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new X,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=TC.bind(this),this._onPointerDown=EC.bind(this),this._onPointerUp=bC.bind(this),this._onContextMenu=NC.bind(this),this._onMouseWheel=CC.bind(this),this._onKeyDown=wC.bind(this),this._onTouchStart=DC.bind(this),this._onTouchMove=UC.bind(this),this._onMouseDown=AC.bind(this),this._onMouseMove=RC.bind(this),this._interceptControlDown=LC.bind(this),this._interceptControlUp=OC.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(AS),this.update(),this.state=ke.NONE}update(e=null){const i=this.object.position;vn.copy(i).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ni:s>Math.PI&&(s-=ni),l<-Math.PI?l+=ni:l>Math.PI&&(l-=ni),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=h!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),i.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=vn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const d=new X(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const g=new X(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Tc.origin.copy(this.object.position),Tc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tc.direction))<xC?this.object.lookAt(this.target):(RS.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tc.intersectPlane(RS,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>ep||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ep||this._lastTargetPosition.distanceToSquared(this.target)>ep?(this.dispatchEvent(AS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ni/60*this.autoRotateSpeed*e:ni/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){vn.setFromMatrixColumn(i,0),vn.multiplyScalar(-e),this._panOffset.add(vn)}_panUp(e,i){this.screenSpacePanning===!0?vn.setFromMatrixColumn(i,1):(vn.setFromMatrixColumn(i,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(e),this._panOffset.add(vn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;vn.copy(l).sub(this.target);let c=vn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/s.clientHeight,this.object.matrix),this._panUp(2*i*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,c=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/i.clientHeight),this._rotateUp(ni*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),c=.5*(e.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/i.clientHeight),this._rotateUp(ni*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ne,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function EC(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function TC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function bC(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yy),this.state=ke.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function AC(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case fo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=ke.DOLLY;break;case fo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=ke.ROTATE}break;case fo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(fm)}function RC(o){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function CC(o){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(o.preventDefault(),this.dispatchEvent(fm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(yy))}function wC(o){this.enabled!==!1&&this._handleKeyDown(o)}function DC(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case uo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=ke.TOUCH_ROTATE;break;case uo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case uo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=ke.TOUCH_DOLLY_PAN;break;case uo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(fm)}function UC(o){switch(this._trackPointer(o),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=ke.NONE}}function NC(o){this.enabled!==!1&&o.preventDefault()}function LC(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function OC(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const xy={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class To{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const PC=new py(-1,1,1,-1,0,1);class zC extends Fa{constructor(){super(),this.setAttribute("position",new Pa([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pa([0,2,0,0,2,0],2))}}const IC=new zC;class hm{constructor(e){this._mesh=new Ci(IC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,PC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class BC extends To{constructor(e,i){super(),this.textureID=i!==void 0?i:"tDiffuse",e instanceof Xn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Cl.clone(e.uniforms),this.material=new Xn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new hm(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class CS extends To{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const l=e.getContext(),c=e.state;c.buffers.color.setMask(!1),c.buffers.depth.setMask(!1),c.buffers.color.setLocked(!0),c.buffers.depth.setLocked(!0);let h,d;this.inverse?(h=0,d=1):(h=1,d=0),c.buffers.stencil.setTest(!0),c.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),c.buffers.stencil.setFunc(l.ALWAYS,h,4294967295),c.buffers.stencil.setClear(d),c.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),c.buffers.color.setLocked(!1),c.buffers.depth.setLocked(!1),c.buffers.color.setMask(!0),c.buffers.depth.setMask(!0),c.buffers.stencil.setLocked(!1),c.buffers.stencil.setFunc(l.EQUAL,1,4294967295),c.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),c.buffers.stencil.setLocked(!0)}}class FC extends To{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class HC{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new ne);this._width=s.width,this._height=s.height,i=new Vi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:La}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new BC(xy),this.copyPass.material.blending=Na,this.clock=new PT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,c=this.passes.length;l<c;l++){const h=this.passes[l];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),h.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),h.needsSwap){if(s){const d=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),p.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}CS!==void 0&&(h instanceof CS?s=!0:h instanceof FC&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let c=0;c<this.passes.length;c++)this.passes[c].setSize(s,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class GC extends To{constructor(e,i,s=null,l=null,c=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=c,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $t}render(e,i,s){const l=e.autoClear;e.autoClear=!1;let c,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(c=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(c),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),e.autoClear=l}}const VC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Mo extends To{constructor(e,i,s,l){super(),this.strength=i!==void 0?i:1,this.radius=s,this.threshold=l,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new $t(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let c=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new Vi(c,h,{type:La}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){const S=new Vi(c,h,{type:La});S.texture.name="UnrealBloomPass.h"+m,S.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(S);const M=new Vi(c,h,{type:La});M.texture.name="UnrealBloomPass.v"+m,M.texture.generateMipmaps=!1,this.renderTargetsVertical.push(M),c=Math.round(c/2),h=Math.round(h/2)}const d=VC;this.highPassUniforms=Cl.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xn({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const p=[3,5,7,9,11];c=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(p[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new ne(1/c,1/h),c=Math.round(c/2),h=Math.round(h/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const g=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=g,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const v=xy;this.copyUniforms=Cl.clone(v.uniforms),this.blendMaterial=new Xn({uniforms:this.copyUniforms,vertexShader:v.vertexShader,fragmentShader:v.fragmentShader,blending:sp,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new $t,this.oldClearAlpha=1,this.basic=new om,this.fsQuad=new hm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let c=0;c<this.nMips;c++)this.renderTargetsHorizontal[c].setSize(s,l),this.renderTargetsVertical[c].setSize(s,l),this.separableBlurMaterials[c].uniforms.invSize.value=new ne(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(e,i,s,l,c){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const h=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),c&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let d=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this.fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[p].uniforms.direction.value=Mo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[p]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=Mo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[p]),e.clear(),this.fsQuad.render(e),d=this.renderTargetsVertical[p];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,c&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=h}getSeparableBlurMaterial(e){const i=[];for(let s=0;s<e;s++)i.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new Xn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Xn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Mo.BlurDirectionX=new ne(1,0);Mo.BlurDirectionY=new ne(0,1);const XC={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class kC extends To{constructor(){super();const e=XC;this.uniforms=Cl.clone(e.uniforms),this.material=new DT({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new hm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Le.getTransfer(this._outputColorSpace)===Ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===HS?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===GS?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===VS?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qp?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===kS?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qS?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===XS&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ge='"Noto Serif", "Cormorant Garamond", Georgia, serif',pe='"Noto Sans", "Segoe UI", system-ui, sans-serif',Oc=[{id:1,name:"English",phrase:"I Love You",fontFamily:ge},{id:2,name:"Hindi",phrase:"मैं तुमसे प्यार करता हूँ",fontFamily:'"Noto Sans Devanagari", "Nirmala UI", sans-serif'},{id:3,name:"Bengali",phrase:"আমি তোমাকে ভালোবাসি",fontFamily:'"Noto Sans Bengali", "Vrinda", sans-serif'},{id:4,name:"Korean",phrase:"사랑해",fontFamily:'"Noto Sans KR", "Malgun Gothic", sans-serif'},{id:5,name:"Japanese",phrase:"愛してる",fontFamily:'"Noto Sans JP", "Meiryo", sans-serif'},{id:6,name:"Chinese (Simplified)",phrase:"我爱你",fontFamily:'"Noto Sans SC", "Microsoft YaHei", sans-serif'},{id:7,name:"Spanish",phrase:"Te amo",fontFamily:ge},{id:8,name:"French",phrase:"Je t'aime",fontFamily:ge},{id:9,name:"German",phrase:"Ich liebe dich",fontFamily:ge},{id:10,name:"Italian",phrase:"Ti amo",fontFamily:ge},{id:11,name:"Portuguese",phrase:"Eu te amo",fontFamily:ge},{id:12,name:"Russian",phrase:"Я люблю тебя",fontFamily:ge},{id:13,name:"Arabic",phrase:"أحبك",fontFamily:'"Noto Sans Arabic", "Segoe UI", sans-serif',rtl:!0},{id:14,name:"Urdu",phrase:"میں تم سے محبت کرتا ہوں",fontFamily:'"Noto Sans Arabic", "Segoe UI", sans-serif',rtl:!0},{id:15,name:"Persian",phrase:"دوستت دارم",fontFamily:'"Noto Sans Arabic", "Segoe UI", sans-serif',rtl:!0},{id:16,name:"Hebrew",phrase:"אני אוהב אותך",fontFamily:'"Noto Sans Hebrew", "Segoe UI", sans-serif',rtl:!0},{id:17,name:"Turkish",phrase:"Seni seviyorum",fontFamily:pe},{id:18,name:"Greek",phrase:"Σ' αγαπώ",fontFamily:ge},{id:19,name:"Dutch",phrase:"Ik hou van jou",fontFamily:ge},{id:20,name:"Polish",phrase:"Kocham cię",fontFamily:ge},{id:21,name:"Czech",phrase:"Miluji tě",fontFamily:ge},{id:22,name:"Romanian",phrase:"Te iubesc",fontFamily:ge},{id:23,name:"Swedish",phrase:"Jag älskar dig",fontFamily:ge},{id:24,name:"Norwegian",phrase:"Jeg elsker deg",fontFamily:ge},{id:25,name:"Danish",phrase:"Jeg elsker dig",fontFamily:ge},{id:26,name:"Finnish",phrase:"Minä rakastan sinua",fontFamily:pe},{id:27,name:"Icelandic",phrase:"Ég elska þig",fontFamily:ge},{id:28,name:"Irish",phrase:"Tá grá agam duit",fontFamily:ge},{id:29,name:"Scottish Gaelic",phrase:"Tha gaol agam ort",fontFamily:ge},{id:30,name:"Welsh",phrase:"Rwy'n dy garu di",fontFamily:ge},{id:31,name:"Catalan",phrase:"T'estimo",fontFamily:ge},{id:32,name:"Basque",phrase:"Maite zaitut",fontFamily:pe},{id:33,name:"Esperanto",phrase:"Mi amas vin",fontFamily:ge},{id:34,name:"Sanskrit",phrase:"अहं त्वयि स्निह्यामि",fontFamily:'"Noto Sans Devanagari", "Nirmala UI", sans-serif'},{id:35,name:"Nepali",phrase:"म तिमीलाई माया गर्छु",fontFamily:'"Noto Sans Devanagari", "Nirmala UI", sans-serif'},{id:36,name:"Tamil",phrase:"நான் உன்னை காதலிக்கிறேன்",fontFamily:'"Noto Sans Tamil", "Nirmala UI", sans-serif'},{id:37,name:"Telugu",phrase:"నేను నిన్ను ప్రేమిస్తున్నాను",fontFamily:'"Noto Sans Telugu", "Nirmala UI", sans-serif'},{id:38,name:"Malayalam",phrase:"ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു",fontFamily:'"Noto Sans Malayalam", "Nirmala UI", sans-serif'},{id:39,name:"Kannada",phrase:"ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ",fontFamily:'"Noto Sans Kannada", "Nirmala UI", sans-serif'},{id:40,name:"Odia",phrase:"ମୁଁ ତୁମକୁ ଭଲ ପାଏ",fontFamily:'"Noto Sans Oriya", "Nirmala UI", sans-serif'},{id:41,name:"Punjabi",phrase:"ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ",fontFamily:'"Noto Sans Gurmukhi", "Raavi", sans-serif'},{id:42,name:"Gujarati",phrase:"હું તને પ્રેમ કરું છું",fontFamily:'"Noto Sans Gujarati", "Shruti", sans-serif'},{id:43,name:"Georgian",phrase:"მიყვარხარ",fontFamily:'"Noto Sans Georgian", "Sylfaen", sans-serif'},{id:44,name:"Armenian",phrase:"Ես քեզ սիրում եմ",fontFamily:'"Noto Sans Armenian", "Sylfaen", sans-serif'},{id:45,name:"Amharic",phrase:"አፈቅርሃለሁ",fontFamily:'"Noto Sans Ethiopic", "Nyala", sans-serif'},{id:46,name:"Thai",phrase:"ฉันรักคุณ",fontFamily:'"Noto Sans Thai", "Leelawadee UI", sans-serif'},{id:47,name:"Vietnamese",phrase:"Anh yêu em",fontFamily:pe},{id:48,name:"Indonesian",phrase:"Aku cinta kamu",fontFamily:pe},{id:49,name:"Malay",phrase:"Saya cintakan awak",fontFamily:pe},{id:50,name:"Filipino",phrase:"Mahal kita",fontFamily:pe},{id:51,name:"Sundanese",phrase:"Abdi bogoh ka anjeun",fontFamily:pe},{id:52,name:"Cebuano",phrase:"Gihigugma tika",fontFamily:pe},{id:53,name:"Swahili",phrase:"Nakupenda",fontFamily:ge},{id:54,name:"Zulu",phrase:"Ngiyakuthanda",fontFamily:pe},{id:55,name:"Ukrainian",phrase:"Я тебе кохаю",fontFamily:ge},{id:56,name:"Bulgarian",phrase:"Обичам те",fontFamily:ge},{id:57,name:"Serbian",phrase:"Волим те",fontFamily:ge},{id:58,name:"Croatian",phrase:"Volim te",fontFamily:ge},{id:59,name:"Uzbek",phrase:"Men seni sevaman",fontFamily:pe},{id:60,name:"Kazakh",phrase:"Мен сені жақсы көремін",fontFamily:pe},{id:61,name:"Khmer",phrase:"ខ្ញុំស្រឡាញ់អ្នក",fontFamily:'"Noto Sans Khmer", "Leelawadee UI", sans-serif'},{id:62,name:"Lao",phrase:"ຂ້ອຍຮັກເຈົ້າ",fontFamily:'"Noto Sans Lao", "Leelawadee UI", sans-serif'},{id:63,name:"Burmese",phrase:"မင်းကိုချစ်တယ်",fontFamily:'"Noto Sans Myanmar", "Myanmar Text", sans-serif'},{id:64,name:"Hawaiian",phrase:"Aloha au iā ʻoe",fontFamily:ge},{id:65,name:"Maori",phrase:"Kei te aroha au ki a koe",fontFamily:ge},{id:66,name:"Samoan",phrase:"Ou te alofa ia te oe",fontFamily:pe},{id:67,name:"Tongan",phrase:"Oku ou ofa atu",fontFamily:pe},{id:68,name:"Guarani",phrase:"Rohayhu",fontFamily:pe},{id:69,name:"Quechua",phrase:"Kuyayki",fontFamily:pe},{id:70,name:"Haitian Creole",phrase:"Mwen renmen ou",fontFamily:pe},{id:71,name:"Chinese (Traditional)",phrase:"我愛你",fontFamily:'"Noto Sans TC", "Microsoft JhengHei", sans-serif'},{id:72,name:"Cantonese",phrase:"我鍾意你",fontFamily:'"Noto Sans TC", "Microsoft JhengHei", sans-serif'},{id:73,name:"Marathi",phrase:"मी तुझ्यावर प्रेम करतो",fontFamily:'"Noto Sans Devanagari", "Nirmala UI", sans-serif'},{id:74,name:"Assamese",phrase:"মই তোমাক ভাল পাওঁ",fontFamily:'"Noto Sans Bengali", "Vrinda", sans-serif'},{id:75,name:"Sinhala",phrase:"මම ඔයාට ආදරෙයි",fontFamily:'"Noto Sans Sinhala", "Nirmala UI", sans-serif'},{id:76,name:"Pashto",phrase:"زه تا سره مینه لرم",fontFamily:'"Noto Sans Arabic", "Segoe UI", sans-serif',rtl:!0},{id:77,name:"Sindhi",phrase:"مان توسان پيار ڪريان ٿو",fontFamily:'"Noto Sans Arabic", "Segoe UI", sans-serif',rtl:!0},{id:78,name:"Uyghur",phrase:"مەن سىزنى سۆيىمەن",fontFamily:'"Noto Sans Arabic", "Segoe UI", sans-serif',rtl:!0},{id:79,name:"Kurdish (Sorani)",phrase:"خۆشم دەوێیت",fontFamily:'"Noto Sans Arabic", "Segoe UI", sans-serif',rtl:!0},{id:80,name:"Kurdish (Kurmanji)",phrase:"Ez ji te hez dikim",fontFamily:pe},{id:81,name:"Yiddish",phrase:"איך האָב דיך ליב",fontFamily:'"Noto Sans Hebrew", "Segoe UI", sans-serif',rtl:!0},{id:82,name:"Belarusian",phrase:"Я цябе кахаю",fontFamily:ge},{id:83,name:"Macedonian",phrase:"Те сакам",fontFamily:ge},{id:84,name:"Kyrgyz",phrase:"Мен сени сүйөм",fontFamily:pe},{id:85,name:"Tajik",phrase:"Ман туро дӯст медорам",fontFamily:pe},{id:86,name:"Mongolian",phrase:"Би чамд хайртай",fontFamily:pe},{id:87,name:"Hungarian",phrase:"Szeretlek",fontFamily:ge},{id:88,name:"Slovak",phrase:"Ľúbim ťa",fontFamily:ge},{id:89,name:"Slovenian",phrase:"Ljubim te",fontFamily:ge},{id:90,name:"Estonian",phrase:"Ma armastan sind",fontFamily:pe},{id:91,name:"Latvian",phrase:"Es tevi mīlu",fontFamily:ge},{id:92,name:"Lithuanian",phrase:"Aš tave myliu",fontFamily:ge},{id:93,name:"Albanian",phrase:"Të dua",fontFamily:ge},{id:94,name:"Maltese",phrase:"Inħobbok",fontFamily:pe},{id:95,name:"Luxembourgish",phrase:"Ech hunn dech gär",fontFamily:pe},{id:96,name:"Afrikaans",phrase:"Ek het jou lief",fontFamily:ge},{id:97,name:"Breton",phrase:"Da garout a ran",fontFamily:ge},{id:98,name:"Galician",phrase:"Quérote",fontFamily:ge},{id:99,name:"Corsican",phrase:"Ti tengu caru",fontFamily:ge},{id:100,name:"Frisian",phrase:"Ik hâld fan dy",fontFamily:pe},{id:101,name:"Azerbaijani",phrase:"Mən səni sevirəm",fontFamily:pe},{id:102,name:"Turkmen",phrase:"Men seni söýýärin",fontFamily:pe},{id:103,name:"Tatar",phrase:"Мин сине яратам",fontFamily:pe},{id:104,name:"Yoruba",phrase:"Mo ni ife re",fontFamily:pe},{id:105,name:"Igbo",phrase:"A hụrụ m gị n'anya",fontFamily:pe},{id:106,name:"Hausa",phrase:"Ina son ki",fontFamily:pe},{id:107,name:"Somali",phrase:"Waan ku jeclahay",fontFamily:pe},{id:108,name:"Oromo",phrase:"Si jaalladha",fontFamily:pe},{id:109,name:"Tigrinya",phrase:"የፍቅረካ እየ",fontFamily:'"Noto Sans Ethiopic", "Nyala", sans-serif'},{id:110,name:"Malagasy",phrase:"Tiako ianao",fontFamily:pe},{id:111,name:"Xhosa",phrase:"Ndiyakuthanda",fontFamily:pe},{id:112,name:"Shona",phrase:"Ndinokuda",fontFamily:pe},{id:113,name:"Kinyarwanda",phrase:"Ndagukunda",fontFamily:pe},{id:114,name:"Luganda",phrase:"Nkwagala",fontFamily:pe},{id:115,name:"Chichewa",phrase:"Ndikukonda",fontFamily:pe},{id:116,name:"Lingala",phrase:"Nalingi yo",fontFamily:pe},{id:117,name:"Fijian",phrase:"Au domoni iko",fontFamily:pe}];async function qC(o){if(typeof document>"u"||!("fonts"in document))return;const e=[],i=new Set;for(const l of o){const c=l.fontFamily.split(",")[0].trim(),h=`${c}|${l.phrase.slice(0,4)}`;i.has(h)||(i.add(h),e.push(document.fonts.load(`500 48px ${c}`,l.phrase).catch(()=>{})))}e.push(document.fonts.load('italic 400 32px "Cormorant Garamond"',"Love has no language").catch(()=>{}),document.fonts.load('400 16px "JetBrains Mono"',"0123456789 bud stem bloom quote").catch(()=>{}));const s=new Promise(l=>setTimeout(l,4500));await Promise.race([Promise.allSettled(e).then(()=>document.fonts.ready),s])}async function YC(o){await qC(Oc);const e=o.capabilities.maxTextureSize||4096,i=Math.min(4096,e),s=i/4096,l=document.createElement("canvas");l.width=i,l.height=i;const c=l.getContext("2d",{alpha:!0});if(!c)throw new Error("Could not initialize 2D context for language atlas");c.clearRect(0,0,i,i);const h=Math.round(78*s),d=Math.round(22*s),p=Math.round(26*s),g=Math.round(16*s),v=Math.round(142*s),m=[];for(let x=0;x<Oc.length;x++){const y=Oc[x];c.font=`500 ${h}px ${y.fontFamily}`;const z=c.measureText(y.phrase),P=z.actualBoundingBoxLeft??0,D=z.actualBoundingBoxRight??z.width,j=Math.max(z.width,P+D),H=Math.ceil(j+d*2),L=v;m.push({index:x,lang:y,drawWidth:j,cellWidth:H,cellHeight:L})}let S=g,M=g;const T=[];for(const x of m){if(S+x.cellWidth+g>i&&(S=g,M+=v+g),M+x.cellHeight+g>i){console.warn("Language atlas overflow at item",x.index);break}const y=S,z=M,P=x.cellWidth,D=x.cellHeight;c.save(),c.font=`500 ${h}px ${x.lang.fontFamily}`,c.textBaseline="middle",c.textAlign="center",c.direction=x.lang.rtl?"rtl":"ltr",c.fillStyle="#ffffff";const j=y+P*.5,H=z+D*.52;c.fillText(x.lang.phrase,j,H),c.restore();const L=d*.45,q=p*.35,N=(y+L)/i,R=(y+P-L)/i,F=1-(z+q)/i,ct=1-(z+D-q)/i,st=P-L*2,k=D-q*2,G=Math.max(.8,st/k);T.push({index:x.index,language:x.lang,uvRect:[N,ct,R,F],aspect:G}),S+=P+g}const C=new CT(l);return C.flipY=!0,C.generateMipmaps=!0,C.minFilter=Ms,C.magFilter=Fi,C.anisotropy=o.capabilities.getMaxAnisotropy(),C.wrapS=wa,C.wrapT=wa,C.needsUpdate=!0,{texture:C,entries:T,dispose:()=>{C.dispose()}}}const Pc=19200,My=650,WC=1236,Ey=1100,Ty=My+WC+Ey,jC=Pc+Ty,np=0,ZC=1,KC=2,QC=3;function wS(o){return{count:o,uvRect:new Float32Array(o*4),scatterPosScale:new Float32Array(o*4),budPosAspect:new Float32Array(o*4),budRot:new Float32Array(o*4),bloomPosLayer:new Float32Array(o*4),bloomRot:new Float32Array(o*4),colorPart:new Float32Array(o*4),budColorSeed:new Float32Array(o*4),timing:new Float32Array(o*2)}}function JC(o=137508){let e=o>>>0;return function(){e|=0,e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function In(o,e,i){return Math.max(e,Math.min(i,o))}function xe(o,e,i){return o+(e-o)*i}function Sn(o,e,i){const s=In((i-o)/(e-o),0,1);return s*s*(3-2*s)}const $C=new $t("#6b0c2c"),DS=new $t("#8c143d"),US=new $t("#b52154"),t2=new $t("#c83e6b"),NS=new $t("#d9467a"),e2=new $t("#e86a92"),ip=new $t("#ffb3cb"),n2=new $t("#ffd6e4"),LS=new $t("#fff0f5"),i2=new $t("#8f114b"),a2=new $t("#f74799"),s2=new $t("#ff85c0"),r2=new $t("#065f46"),bc=new $t("#10b981"),El=new $t("#34d399"),Ac=new $t("#6ee7b7"),o2=new $t("#a7f3d0");function OS(o,e,i,s,l){const c=Math.abs(e),h=Math.sin(In(i,.04,.99)*Math.PI*.9)*(1-.36*i),d=Math.pow(Math.sin(In(i,.02,1)*Math.PI*.74),.68)*(.32+.78*Sn(0,.5,i)),p=xe(h,d,s),g=1+.03*Math.cos(e*Math.PI)-.045*Math.exp(-e*e*18)*Sn(.75,1,i),v=Sn(.55,1,i)*s,m=Math.sin(e*Math.PI*o.ruffleFreq+o.seed*6.283)*o.ruffleAmp*v,S=o.width*.5*p*xe(.52,1,s),M=e*S+o.asymBias*Math.sin(i*Math.PI)*.06*s,T=Math.sin(i*Math.PI)*(.14+.11*o.layerNorm),C=-Math.pow(i,1.52)*(.38+.34*o.layerNorm),x=(1-s)*(T+C-.09*c*c*i),y=-o.cupDepth*(1-e*e*.85)*Math.sin(i*Math.PI*.88),z=Math.pow(Sn(.62,1,i),1.65),P=Sn(.42,.96,c)*Sn(.58,.98,i),D=s*(o.curlBack*z*(.72+.28*(1-c))+o.cornerCurl*P),H=o.height*xe(.84,1,s)*i*g-D*.18,L=y+D+x+m,q=xe(o.budTilt,o.bloomTilt,s),N=Math.cos(q),R=Math.sin(q),F=H*N-L*R,ct=H*R+L*N,st=o.spiralTwist*xe(1,.65,s)*i,k=Math.cos(st),G=Math.sin(st),B=M*k-ct*G,tt=M*G+ct*k,Y=xe(o.baseRadius*.36,o.baseRadius,s),ht=B,pt=o.baseY+F,Et=Y+tt,Pt=Math.cos(o.angle),jt=Math.sin(o.angle);return l.set(ht*Pt+Et*jt,pt,-ht*jt+Et*Pt),l}function oo(o,e,i,s,l,c=!1){const d=o(e,i,s),p=o(e+.004,i,new X),g=o(e,i+.004,new X),v=p.sub(d),m=g.sub(d);v.lengthSq()<1e-9&&v.set(1,0,0),m.lengthSq()<1e-9&&m.set(0,1,0),v.normalize(),m.normalize();const S=new X().crossVectors(v,m).normalize(),M=c?m:v,T=new X().crossVectors(S,M).normalize(),C=new $e().makeBasis(M,T,S);l.setFromRotationMatrix(C)}function l2(){return new um([new X(0,-.24,0),new X(.04,-.88,.03),new X(-.1,-1.65,.07),new X(-.05,-2.48,-.02),new X(.1,-3.32,-.06)])}function PS(o,e,i,s,l,c){const h=Math.sin(Math.pow(In(s,.01,1),.78)*Math.PI)*(1-.16*s),d=1+.035*Math.sin(s*24)*Sn(.15,.9,s),p=1.52,v=i*.56*h*d*(.2+.8*l),m=s*p,S=-.36*Math.pow(s,1.95)+.18*Math.sin(s*Math.PI),M=Math.abs(i)*.11*h,T=Math.sin(i*Math.PI*1.4+s*3.5)*.02*Sn(.2,1,s),C=S+M+T,x=v,y=o===1?-.42:Math.PI-.62,z=xe(-1.05,.28,l),P=Math.cos(z),D=Math.sin(z),j=m*P-C*D,H=m*D+C*P,L=x,q=o*.16,N=Math.cos(q),R=Math.sin(q),F=H*N-L*R,ct=H*R+L*N,st=Math.cos(y),k=Math.sin(y);return c.set(e.x+j*st+ct*k,e.y+F,e.z-j*k+ct*st),c}function zS(o,e,i,s,l){const c=o/5*Math.PI*2+.25,d=.22*(Math.pow(1-i,.72)*Math.sin(In(i*.85+.15,0,1)*Math.PI))+.015*(1-i),p=1.12,g=e*d,S=xe(.28,1.64,s),M=xe(-.22*i*i,.22*Math.sin(i*Math.PI)-.25*i*i*i,s),T=i*p,C=M-(1-e*e)*.04,x=Math.cos(S),y=Math.sin(S),z=T*x-C*y,P=T*y+C*x,D=xe(.26,.24,s),j=g,H=-.24+z,L=D+P,q=Math.cos(c),N=Math.sin(c);return l.set(j*q+L*N,H,-j*N+L*q),l}function u2(o){const e=JC(22186),i=o.length,s=wS(Ty),l=wS(Pc),c=new Array(jC);let h=0,d=0,p=0;const g=new X,v=new X,m=new Ia,S=new Ia,M=new $t,T=new $t,C=k=>{const G=(k*73+Math.floor(e()*19))%i;return o[G]},x=(k,G,B,tt,Y,ht,pt,Et,Pt,jt,A,W,ft,at)=>{if(k.uvRect[G*4]=B.uvRect[0],k.uvRect[G*4+1]=B.uvRect[1],k.uvRect[G*4+2]=B.uvRect[2],k.uvRect[G*4+3]=B.uvRect[3],e()<.055){const wt=e()<.5?-1:1;k.scatterPosScale[G*4]=wt*xe(3.2,11.2,e()),k.scatterPosScale[G*4+1]=xe(-2.2,2.8,e()),k.scatterPosScale[G*4+2]=xe(3.4,5.8,e())}else{const wt=Math.atan2(Y.z,Y.x)+(e()-.5)*2.4,Tt=xe(4,15.5,Math.pow(e(),.72));k.scatterPosScale[G*4]=Math.cos(wt)*Tt*1.35+(e()-.5)*2.8,k.scatterPosScale[G*4+1]=Y.y*.7+(e()-.5)*(at===np?4.8:5.5)+(at===np?.35:-.8),k.scatterPosScale[G*4+2]=Math.sin(wt)*Tt*.95}k.scatterPosScale[G*4+3]=tt,k.budPosAspect[G*4]=Y.x,k.budPosAspect[G*4+1]=Y.y,k.budPosAspect[G*4+2]=Y.z,k.budPosAspect[G*4+3]=B.aspect,k.budRot[G*4]=ht.x,k.budRot[G*4+1]=ht.y,k.budRot[G*4+2]=ht.z,k.budRot[G*4+3]=ht.w,k.bloomPosLayer[G*4]=pt.x,k.bloomPosLayer[G*4+1]=pt.y,k.bloomPosLayer[G*4+2]=pt.z,k.bloomPosLayer[G*4+3]=A,k.bloomRot[G*4]=Et.x,k.bloomRot[G*4+1]=Et.y,k.bloomRot[G*4+2]=Et.z,k.bloomRot[G*4+3]=Et.w,k.colorPart[G*4]=Pt.r,k.colorPart[G*4+1]=Pt.g,k.colorPart[G*4+2]=Pt.b,k.colorPart[G*4+3]=at,k.budColorSeed[G*4]=jt.r,k.budColorSeed[G*4+1]=jt.g,k.budColorSeed[G*4+2]=jt.b,k.budColorSeed[G*4+3]=e(),k.timing[G*2]=W,k.timing[G*2+1]=ft,c[p++]={languageIndex:B.index,partType:at,bloomPos:pt.clone()}},y=52,z=137.50776405*(Math.PI/180),P=[],D=[];for(let k=0;k<y;k++){const G=k/(y-1),B=k*z,tt=xe(.04,.46,Math.pow(G,1.15)),Y=xe(.16,-.16,Math.pow(G,.88)),ht=xe(.44,1.78,Math.pow(G,.66)),pt=xe(1.02,1.88,Math.pow(G,.56)),Et=xe(.04,.22,G),Pt=xe(.12,.98,Math.pow(G,.86)),jt=xe(.16,.3,Math.sin(G*Math.PI*.85)),A=xe(.03,.24,Sn(.25,1,G)),W=xe(.01,.16,Sn(.3,1,G)),ft=xe(.8,1.4,G),at=xe(.005,.028,Sn(.35,1,G)),yt=xe(.55,.04,Sn(0,.42,G)),wt=(e()-.5)*1.4,Tt={index:k,layerNorm:G,angle:B,baseRadius:tt,baseY:Y,width:ht,height:pt,budTilt:Et,bloomTilt:Pt,cupDepth:jt,curlBack:A,cornerCurl:W,ruffleFreq:ft,ruffleAmp:at,spiralTwist:yt,asymBias:wt,seed:e()};P.push(Tt),D.push((.46+.54*G)*ht*pt)}const j=D.reduce((k,G)=>k+G,0),H=D.map(k=>Math.floor(k/j*Pc));let L=Pc-H.reduce((k,G)=>k+G,0);for(let k=y-1;L>0;k=(k-1+y)%y)H[k]++,L--;for(let k=0;k<y;k++){const G=P[k],B=H[k],tt=G.layerNorm,Y=(y-1-k)/(y-1)*.78,ht=Math.max(18,Math.round(B*.16)),pt=B-ht,Et=(A,W,ft)=>{const at=C(d);oo((qt,I,Pe)=>OS(G,qt,I,0,Pe),A,W,g,m),oo((qt,I,Pe)=>OS(G,qt,I,1,Pe),A,W,v,S);const yt=Sn(.05,.55,W),wt=ft?1:Sn(.62,1,W)*(.5+.5*Math.abs(A));if(tt<.3)M.copy($C).lerp(DS,yt*.82).lerp(US,tt/.3*yt).lerp(NS,wt*.72);else if(tt<.66){const qt=(tt-.3)/.36;M.copy(DS).lerp(t2,.32+.68*yt).lerp(e2,qt*yt).lerp(ip,wt*.78)}else{const qt=(tt-.66)/.34;M.copy(US).lerp(NS,.38+.62*yt).lerp(ip,(.42+.58*qt)*yt).lerp(n2,wt*.78).lerp(LS,ft?.65*qt:Sn(.84,1,W)*qt*.48)}ft&&M.lerp(tt<.32?ip:LS,.38+.35*tt),T.copy(i2).lerp(a2,(.3+.7*tt)*yt).lerp(s2,wt*.62);const Tt=ft?xe(.03,.044,tt)*(.9+.2*e()):xe(.036,.052,tt)*(.85+.3*e()),Rt=tt<.25&&e()<.55?e()*.08:xe(.06,.76,Math.pow(e(),.9));x(l,d++,at,Tt,g,m,v,S,M,T,tt,In(Rt,0,.85),Y,np)};for(let A=0;A<ht;A++){const W=(A+.5)/ht;if(W<.68){const ft=xe(-.95,.95,W/.68)+(e()-.5)*.02,at=xe(.92,.985,e());Et(In(ft,-.96,.96),at,!0)}else{const ft=A%2===0?-1:1,at=xe(.35,.94,(W-.68)/.32),yt=ft*xe(.87,.95,e());Et(yt,at,!0)}}const Pt=Math.max(9,Math.round(Math.sqrt(pt*.82)));let jt=0;for(let A=0;A<Pt&&jt<pt;A++){const W=Pt-A,ft=pt-jt,at=(A+.5)/Pt,yt=.45+.55*Math.sin(In(at,.05,.95)*Math.PI*.78),wt=ft/W,Tt=A===Pt-1?ft:Math.max(2,Math.min(ft-(W-1)*2,Math.round(wt*(.75+.45*yt))));for(let xt=0;xt<Tt&&jt<pt;xt++){const Rt=Tt===1?.5:(xt+.5)/Tt,qt=In((Rt*2-1)*.9+(e()-.5)*.06,-.94,.94),I=(xt%2*.45-.22+(e()-.5)*.65)/Pt,Pe=In(at*.92+.04+I,.04,.93);Et(qt,Pe,!1),jt++}}}const q=My/5;for(let k=0;k<5;k++)for(let G=0;G<q;G++){const B=In((G+e())/q,.04,.98),tt=In((e()*2-1)*.92,-.94,.94),Y=C(h);oo((ht,pt,Et)=>zS(k,ht,pt,0,Et),tt,B,g,m,!0),oo((ht,pt,Et)=>zS(k,ht,pt,1,Et),tt,B,v,S,!0),M.copy(r2).lerp(bc,.35+.65*Sn(0,.45,B)).lerp(El,.25+.45*B).lerp(Ac,Sn(.6,1,B)*.58),T.copy(bc).lerp(El,B*.6),x(s,h++,Y,xe(.034,.024,B)*(.86+.25*e()),g,m,v,S,M,T,.95,xe(.55,.85,B*.6+e()*.4),.08+B*.14,ZC)}const N=l2(),R=103,F=12;for(let k=0;k<R;k++){const G=(k+.5)/R,B=N.getPoint(G),tt=N.getTangent(G).normalize(),Y=new X(0,0,1),ht=new X().crossVectors(tt,Y).normalize(),pt=new X().crossVectors(ht,tt).normalize(),Et=.095*Math.exp(-Math.pow((G-.04)/.045,2)),Pt=xe(.118,.082,G)+Et;for(let jt=0;jt<F;jt++){const A=(jt+k%2*.5)/F*Math.PI*2+G*4.2+(e()-.5)*.14,W=Math.cos(A),ft=Math.sin(A),at=new X().addScaledVector(pt,W).addScaledVector(ht,ft).normalize();v.copy(B).addScaledVector(at,Pt);const yt=new X().crossVectors(at,tt).normalize(),wt=new X().crossVectors(at,yt).normalize(),Tt=new $e().makeBasis(yt,wt,at);S.setFromRotationMatrix(Tt),g.set(at.x*.06,-.16-G*.25,at.z*.06),m.copy(S),M.copy(bc).lerp(El,.35+.45*(Math.sin(A*2+G*6)*.5+.35)).lerp(Ac,(1-G)*.32+e()*.16),T.copy(M).lerp(Ac,.3);const xt=C(h);x(s,h++,xt,xe(.036,.029,G)*(.9+.22*e()),g,m,v,S,M,T,1,In(.45+G*.45+(e()-.5)*.06,.35,.96),G*.25,KC)}}const ct=Ey/2,st=[{side:1,stemT:.36},{side:-1,stemT:.6}];for(const k of st){const G=N.getPoint(k.stemT),B=11,tt=ct/B;for(let Y=0;Y<B;Y++){const ht=(Y+.5)/B*2-1,pt=Y===0||Y===B-1||Y===Math.floor(B/2);for(let Et=0;Et<tt;Et++){const Pt=In((Et+Y%2*.5+(e()-.5)*.5)/tt,.03,.98),jt=In(ht+(e()-.5)*(pt?.5/B:1.5/B),-.96,.96),A=C(h);oo((ft,at,yt)=>PS(k.side,G,ft,at,0,yt),jt,Pt,g,m,!0),oo((ft,at,yt)=>PS(k.side,G,ft,at,1,yt),jt,Pt,v,S,!0);const W=Math.exp(-Math.abs(jt)*3.5)*.5+Sn(.55,1,Pt)*.5;M.copy(bc).lerp(El,.42+.35*Pt).lerp(Ac,W*.65).lerp(o2,pt?.55:Sn(.72,1,Pt)*.4),T.copy(M).lerp(El,.3),x(s,h++,A,xe(.035,.025,Pt*.65)*(.88+.24*e()),g,m,v,S,M,T,1,In(.58+k.stemT*.28+Pt*.14,.5,.98),In(.08+k.stemT*.18+Pt*.22,.05,.55),QC)}}}return{base:s,petals:l,metadata:c}}const c2=`
  attribute vec4 aUvRect;
  attribute vec4 aScatterPosScale;
  attribute vec4 aBudPosAspect;
  attribute vec4 aBudRot;
  attribute vec4 aBloomPosLayer;
  attribute vec4 aBloomRot;
  attribute vec4 aColorPart;
  attribute vec4 aBudColorSeed;
  attribute vec2 aTiming;

  uniform float uTime;
  uniform float uGatherProgress;
  uniform float uStemProgress;
  uniform float uBloomProgress;

  varying vec2 vUv;
  varying vec2 vUvFlip;
  varying vec3 vColor;
  varying vec3 vBudColor;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vAlpha;
  varying float vLayerIndex;
  varying float vPartType;
  varying float vGatherFactor;

  float quintic(float t) {
    t = clamp(t, 0.0, 1.0);
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  }

  vec3 rotateByQuat(vec3 v, vec4 q) {
    vec3 t = 2.0 * cross(q.xyz, v);
    return v + q.w * t + cross(q.xyz, t);
  }

  vec4 slerpQuat(vec4 q1, vec4 q2, float t) {
    float dotVal = dot(q1, q2);
    vec4 q2Adj = dotVal < 0.0 ? -q2 : q2;
    dotVal = abs(dotVal);
    if (dotVal > 0.9995) {
      return normalize(mix(q1, q2Adj, t));
    }
    float theta0 = acos(clamp(dotVal, -1.0, 1.0));
    float theta = theta0 * t;
    float sinTheta = sin(theta);
    float sinTheta0 = sin(theta0);
    float s0 = cos(theta) - dotVal * sinTheta / sinTheta0;
    float s1 = sinTheta / sinTheta0;
    return normalize(s0 * q1 + s1 * q2Adj);
  }

  void main() {
    vec3 aScatterPos = aScatterPosScale.xyz;
    float aQuadScale = aScatterPosScale.w;
    vec3 aBudPos = aBudPosAspect.xyz;
    float aAspect = aBudPosAspect.w;
    vec3 aBloomPos = aBloomPosLayer.xyz;
    float aLayerIndex = aBloomPosLayer.w;
    vec3 aColor = aColorPart.rgb;
    float aPartType = aColorPart.w;
    vec3 aBudColor = aBudColorSeed.rgb;
    float aSeed = aBudColorSeed.w;
    float aGatherDelay = aTiming.x;
    float aBloomDelay = aTiming.y;

    float vCoord = mix(aUvRect.y, aUvRect.w, uv.y);
    vUv = vec2(mix(aUvRect.x, aUvRect.z, uv.x), vCoord);
    vUvFlip = vec2(mix(aUvRect.z, aUvRect.x, uv.x), vCoord);

    vColor = aColor;
    vBudColor = aBudColor;
    vLayerIndex = aLayerIndex;
    vPartType = aPartType;

    bool isPetal = aPartType < 0.5;
    bool isSepal = abs(aPartType - 1.0) < 0.2;
    bool isLeaf = aPartType > 2.5;

    float gatherT = 1.0;
    float bloomT = 0.0;

    if (isPetal) {
      gatherT = quintic((uGatherProgress - aGatherDelay * 0.72) / 0.28);
      // Cohesive petal-by-petal cascade: each petal moves as one living unit over a crisp 0.22 window
      bloomT = quintic((uBloomProgress - aBloomDelay) / 0.22);
    } else if (isSepal) {
      gatherT = quintic((uStemProgress - (aGatherDelay - 0.45) * 0.85) / 0.45);
      bloomT = quintic((uBloomProgress - aBloomDelay * 0.45) / 0.55);
    } else if (isLeaf) {
      gatherT = quintic((uStemProgress - (aGatherDelay - 0.50) * 0.85) / 0.48);
      bloomT = quintic(clamp(gatherT * 0.92 + uBloomProgress * 0.08, 0.0, 1.0));
    } else {
      gatherT = quintic((uStemProgress - (aGatherDelay - 0.38) * 0.82) / 0.36);
      bloomT = 1.0;
    }

    vGatherFactor = gatherT;

    vec3 targetPos = mix(aBudPos, aBloomPos, bloomT);
    vec4 targetQuat = slerpQuat(aBudRot, aBloomRot, bloomT);

    if (isPetal) {
      vec3 radDir = normalize(vec3(aBloomPos.x, 0.0, aBloomPos.z) + vec3(0.0001, 0.0, 0.0001));
      float arc = sin(bloomT * 3.14159265) * 0.10 * (0.25 + 0.75 * aLayerIndex);
      float lift = sin(bloomT * 3.14159265) * 0.16 * aLayerIndex;
      targetPos += radDir * arc + vec3(0.0, lift, 0.0);
    }

    float swirlAngle = (1.0 - gatherT) * (1.1 + aSeed * 1.45);
    float cS = cos(swirlAngle);
    float sS = sin(swirlAngle);
    vec3 swirledScatter = vec3(
      aScatterPos.x * cS - aScatterPos.z * sS,
      aScatterPos.y + sin((1.0 - gatherT) * 3.14159) * (aSeed - 0.5) * 0.55,
      aScatterPos.x * sS + aScatterPos.z * cS
    );

    if (!isPetal && !isSepal && !isLeaf) {
      swirledScatter = mix(aBudPos, aScatterPos * 0.25 + vec3(0.0, -0.25, 0.0), 0.32);
    }

    vec3 pos = mix(swirledScatter, targetPos, gatherT);

    vec4 scatterQuat = vec4(0.0, 0.0, sin((aSeed - 0.5) * 0.15), cos((aSeed - 0.5) * 0.15));
    vec4 quat = slerpQuat(scatterQuat, targetQuat, smoothstep(0.18, 0.95, gatherT));

    float liveAmp = smoothstep(0.4, 1.0, gatherT);
    if (isPetal) {
      float breath = sin(uTime * 1.15 + aLayerIndex * 3.2 + aSeed * 4.0) * 0.012 * (0.25 + 0.75 * bloomT);
      vec3 outDir = normalize(vec3(pos.x, 0.15, pos.z) + vec3(0.0001));
      pos += outDir * breath * liveAmp;
      pos.y += cos(uTime * 0.9 + aSeed * 6.28) * 0.007 * liveAmp;
    } else {
      float stemSway = sin(uTime * 0.75 + pos.y * 0.4) * 0.015 * smoothstep(-0.2, -3.2, pos.y);
      pos.x += stemSway * liveAmp;
      if (isLeaf) {
        pos.y += sin(uTime * 1.05 + aSeed * 5.0) * 0.012 * liveAmp;
      }
    }

    // Gentle foreground scale boost during cosmic gather (restrained so center never blobs)
    float scatterScaleBoost = isPetal ? mix(1.45, 1.0, gatherT) : mix(0.65, 1.0, gatherT);
    float qH = aQuadScale * scatterScaleBoost;
    float qW = qH * aAspect;

    vec3 localQuad = vec3(position.x * qW, position.y * qH, 0.0);
    vec3 rotatedQuad = rotateByQuat(localQuad, quat);
    vec3 finalLocalPos = pos + rotatedQuad;

    vec3 localNormal = rotateByQuat(vec3(0.0, 0.0, 1.0), quat);

    vec4 worldPos = modelMatrix * vec4(finalLocalPos, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * localNormal);

    if (isPetal) {
      vAlpha = smoothstep(0.0, 0.18, gatherT) * mix(0.72, 1.0, gatherT);
    } else {
      vAlpha = smoothstep(0.02, 0.35, gatherT);
    }

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,f2=`
  uniform sampler2D uAtlas;
  uniform float uBloomProgress;
  uniform float uMacroDim;
  uniform float uTime;

  varying vec2 vUv;
  varying vec2 vUvFlip;
  varying vec3 vColor;
  varying vec3 vBudColor;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vAlpha;
  varying float vLayerIndex;
  varying float vPartType;
  varying float vGatherFactor;

  void main() {
    // Un-mirror backfaces so underside petals & stems always read left-to-right
    vec2 sampleUv = gl_FrontFacing ? vUv : vUvFlip;
    float mask = texture2D(uAtlas, sampleUv).a;
    if (mask < 0.22 || vAlpha < 0.02) discard;

    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float ndotv = abs(dot(normalize(vWorldNormal), viewDir));
    float fresnel = pow(1.0 - ndotv, 1.85);

    bool isPetal = vPartType < 0.5;
    vec3 baseCol = vColor;

    if (isPetal) {
      float matureBlend = smoothstep(0.08, 0.72, uBloomProgress);
      baseCol = mix(vBudColor, vColor, matureBlend);

      // Preserve rich glowing crimson spiral heart -> luminous blush on outer petals
      float coreDepth = mix(0.92, 1.06, smoothstep(0.0, 0.88, vLayerIndex));
      baseCol *= coreDepth;
      baseCol += vec3(0.16, 0.09, 0.12) * fresnel * (0.4 + 0.6 * vLayerIndex);
    } else {
      baseCol = baseCol * 1.38 + vec3(0.08, 0.24, 0.17) * fresnel;
    }

    // Distance-based macro separation without blowing out foreground text
    float camDist = length(cameraPosition - vWorldPos);
    float macroNearBoost = 1.0 + 0.18 * (1.0 - smoothstep(0.55, 2.0, camDist));
    float depthFalloff = mix(1.0, smoothstep(7.0, 1.35, camDist) * 0.65 + 0.35, uMacroDim);

    float gatherGlow = (1.0 - vGatherFactor) * 0.18;
    vec3 finalCol = baseCol * macroNearBoost * depthFalloff + baseCol * gatherGlow;

    // Soft anti-aliased stroke coverage while writing depth cleanly
    float strokeAlpha = smoothstep(0.22, 0.72, mask);
    float outAlpha = strokeAlpha * vAlpha * (isPetal ? 0.92 : 0.95);
    if (outAlpha < 0.02) discard;

    gl_FragColor = vec4(finalCol, outAlpha);
  }
`;function h2(o){return new Xn({uniforms:{uAtlas:{value:o},uTime:{value:0},uGatherProgress:{value:0},uStemProgress:{value:0},uBloomProgress:{value:0},uMacroDim:{value:0}},vertexShader:c2,fragmentShader:f2,transparent:!0,depthWrite:!0,depthTest:!0,side:ia,blending:ar})}const Ri=25,d2=[{id:"bud",label:"bud",startSec:0},{id:"stem",label:"stem",startSec:3},{id:"bloom",label:"bloom",startSec:5.5},{id:"quote",label:"quote",startSec:23.5}];function Xc(o,e,i){return Math.max(e,Math.min(i,o))}function lo(o,e,i){const s=Xc((i-o)/(e-o),0,1);return s*s*(3-2*s)}function ap(o){const e=Xc(o,0,1);return e*e*e*(e*(e*6-15)+10)}const Al=[{time:0,pos:new X(0,.75,8.6),target:new X(0,.58,0)},{time:2.2,pos:new X(.18,.85,6.4),target:new X(0,.55,0)},{time:3.8,pos:new X(.75,1.35,5.8),target:new X(0,-.25,0)},{time:5.5,pos:new X(2.85,4.15,6.15),target:new X(0,-.35,0)},{time:8.8,pos:new X(1.85,5.25,4.55),target:new X(0,.18,0)},{time:10.3,pos:new X(-.28,3.35,1.15),target:new X(0,.38,0)},{time:12.2,pos:new X(-1.45,1.78,1.85),target:new X(.05,.55,.15)},{time:14.3,pos:new X(.95,1.32,2.15),target:new X(.22,.58,.22)},{time:15.8,pos:new X(2.45,-.85,3.55),target:new X(0,-.15,0)},{time:17.5,pos:new X(3.65,.95,4.15),target:new X(0,-.45,0)},{time:20.4,pos:new X(2.45,3.15,7.25),target:new X(0,-.65,0)},{time:23.2,pos:new X(-.32,2.55,9.15),target:new X(0,-.85,0)},{time:25,pos:new X(0,2.45,9.95),target:new X(0,-.95,0)}],p2=new um(Al.map(o=>o.pos),!1,"catmullrom",.42),m2=new um(Al.map(o=>o.target),!1,"catmullrom",.42);function g2(o){const e=Xc(o,0,Ri),i=Al.length;for(let s=0;s<i-1;s++){const l=Al[s],c=Al[s+1];if(e<=c.time){const h=(e-l.time)/Math.max(1e-4,c.time-l.time),d=s/(i-1),p=(s+1)/(i-1);return d+(p-d)*h}}return 1}function jp(o){const e=Xc(o,0,Ri),i=e/Ri;let s="bud";e>=23.5?s="quote":e>=5.5?s="bloom":e>=3&&(s="stem");const l=.12+.88*ap(e/4.25),c=ap((e-2.4)/3.15),h=ap((e-5.35)/6.4),d=lo(10,11.2,e),p=1-lo(14,15.6,e),g=d*p;let v=0;e<=4?v=Math.round(20500*Math.pow(lo(0,4,e),.78)):e<=6.8?v=Math.round(20500+1686*lo(4,6.8,e)):v=22186;const m=e<=.05?1:Math.min(117,Math.round(1+116*lo(.05,2.8,e))),S=lo(23.5,25,e);return{elapsed:e,progress:i,activePhase:s,gatherProgress:l,stemProgress:c,bloomProgress:h,macroDim:g,sentenceCount:v,languageCount:m,quoteOpacity:S,isComplete:e>=Ri}}function IS(o,e,i){const s=g2(o);p2.getPointAt(s,e),m2.getPointAt(s,i)}const _2=({isPlaying:o,seekVersion:e,seekTimeRef:i,onTimelineUpdate:s,onHoverPhrase:l,onReady:c})=>{const h=ln.useRef(null),d=ln.useRef(o);d.current=o;const p=ln.useRef(s);p.current=s;const g=ln.useRef(l);g.current=l;const v=ln.useRef(c);v.current=c;const m=ln.useRef(0),S=ln.useRef(!0),M=ln.useRef(!1);return ln.useEffect(()=>{i.current!==null&&(m.current=i.current,i.current=null,S.current=!0,M.current=m.current>=Ri)},[e,i]),ln.useEffect(()=>{const T=h.current;if(!T)return;let C=!1,x=0;const y=T.clientWidth||window.innerWidth,z=T.clientHeight||window.innerHeight,P=new bT;P.background=new $t("#030305");const D=new Ai(42,y/z,.05,80);D.position.set(0,.85,8.8);const j=new yC({antialias:!0,powerPreference:"high-performance",alpha:!1});j.setPixelRatio(Math.min(window.devicePixelRatio,2)),j.setSize(y,z),j.setClearColor(new $t("#030305"),1),j.toneMapping=Qp,j.toneMappingExposure=.96,T.appendChild(j.domElement);const H=new HC(j),L=new GC(P,D);H.addPass(L);const q=new Mo(new ne(y,z),.24,.45,.62);H.addPass(q);const N=new kC;H.addPass(N);const R=new MC(D,j.domElement);R.enableDamping=!0,R.dampingFactor=.055,R.minDistance=.45,R.maxDistance=18,R.enablePan=!0,R.enabled=!1;const F=new Tl;P.add(F);let ct=null,st=null,k=null,G=null,B=null,tt=null,Y=[];const ht=new X,pt=new X,Et=new X(0,.72,0),Pt=new zT,jt=new ne,A=new $e,W=new Hc,ft=new X;let at=0;const yt=xt=>{if(!M.current||Y.length===0){g.current(null);return}if(xt.buttons!==0){g.current(null);return}const Rt=performance.now();if(Rt-at<45)return;at=Rt;const qt=j.domElement.getBoundingClientRect();jt.x=(xt.clientX-qt.left)/qt.width*2-1,jt.y=-((xt.clientY-qt.top)/qt.height)*2+1,Pt.setFromCamera(jt,D),A.copy(F.matrixWorld).invert(),W.copy(Pt.ray).applyMatrix4(A);let I=-1,Pe=.048*.048,te=1/0;for(let Wt=0;Wt<Y.length;Wt++){const Ct=Y[Wt],re=W.distanceSqToPoint(Ct.bloomPos);if(re<Pe){W.closestPointToPoint(Ct.bloomPos,ft);const Lt=ft.distanceToSquared(W.origin);Lt<te&&(te=Lt,Pe=re,I=Wt)}}if(I>=0){const Wt=Oc[Y[I].languageIndex];if(Wt){g.current({language:Wt,x:xt.clientX,y:xt.clientY});return}}g.current(null)},wt=()=>{g.current(null)};j.domElement.addEventListener("pointermove",yt),j.domElement.addEventListener("pointerleave",wt);const Tt=()=>{if(C||!T)return;const xt=T.clientWidth||window.innerWidth,Rt=T.clientHeight||window.innerHeight;D.aspect=xt/Rt,D.updateProjectionMatrix(),j.setPixelRatio(Math.min(window.devicePixelRatio,2)),j.setSize(xt,Rt),H.setSize(xt,Rt),q.setSize(xt,Rt)};return window.addEventListener("resize",Tt),(async()=>{const xt=await YC(j);if(C){xt.dispose();return}tt=xt.dispose;const Rt=u2(xt.entries);Y=Rt.metadata;const qt=(re,Lt)=>{const U=new LT;return U.index=re.index,U.setAttribute("position",re.getAttribute("position")),U.setAttribute("uv",re.getAttribute("uv")),U.instanceCount=Lt.count,U.setAttribute("aUvRect",new Ra(Lt.uvRect,4)),U.setAttribute("aScatterPosScale",new Ra(Lt.scatterPosScale,4)),U.setAttribute("aBudPosAspect",new Ra(Lt.budPosAspect,4)),U.setAttribute("aBudRot",new Ra(Lt.budRot,4)),U.setAttribute("aBloomPosLayer",new Ra(Lt.bloomPosLayer,4)),U.setAttribute("aBloomRot",new Ra(Lt.bloomRot,4)),U.setAttribute("aColorPart",new Ra(Lt.colorPart,4)),U.setAttribute("aBudColorSeed",new Ra(Lt.budColorSeed,4)),U.setAttribute("aTiming",new Ra(Lt.timing,2)),U},I=new Nl(1,1);G=qt(I,Rt.base),B=qt(I,Rt.petals),I.dispose(),k=h2(xt.texture),ct=new Ci(G,k),ct.frustumCulled=!1,ct.renderOrder=0,st=new Ci(B,k),st.frustumCulled=!1,st.renderOrder=1,F.add(ct),F.add(st),v.current();let Pe=performance.now(),te=0,Wt=0;const Ct=re=>{if(C)return;x=requestAnimationFrame(Ct);const Lt=Math.min(.05,Math.max(.001,(re-Pe)/1e3));Pe=re,te+=Lt,d.current&&m.current<Ri&&(m.current=Math.min(Ri,m.current+Lt));const U=jp(m.current);if(k&&(k.uniforms.uTime.value=te,k.uniforms.uGatherProgress.value=U.gatherProgress,k.uniforms.uStemProgress.value=U.stemProgress,k.uniforms.uBloomProgress.value=U.bloomProgress,k.uniforms.uMacroDim.value=U.macroDim),m.current>=16.5?F.rotation.y+=Lt*.068:F.rotation.y=Math.sin(te*.25)*.03,m.current<Ri){if(R.enabled&&(R.enabled=!1,M.current=!1),IS(m.current,ht,pt),S.current)D.position.copy(ht),Et.copy(pt),S.current=!1;else{const b=1-Math.exp(-Lt*5.8);D.position.lerp(ht,b),Et.lerp(pt,b)}D.lookAt(Et)}else M.current||(IS(Ri,ht,pt),S.current&&(D.position.copy(ht),Et.copy(pt),S.current=!1),R.target.copy(Et),R.enabled=!0,R.update(),M.current=!0),R.update();(re-Wt>30||U.isComplete)&&(Wt=re,p.current(U)),H.render()};x=requestAnimationFrame(Ct)})(),()=>{C=!0,cancelAnimationFrame(x),window.removeEventListener("resize",Tt),j.domElement.removeEventListener("pointermove",yt),j.domElement.removeEventListener("pointerleave",wt),R.dispose(),ct&&F.remove(ct),st&&F.remove(st),G==null||G.dispose(),B==null||B.dispose(),k==null||k.dispose(),tt==null||tt(),q.dispose(),H.dispose(),j.dispose(),j.domElement.parentNode===T&&T.removeChild(j.domElement)}},[]),ue.jsx("div",{ref:h,className:"rose-canvas-container"})};function v2(o){const e=Math.max(0,Math.min(Ri,Math.floor(o))),i=Math.floor(e/60),s=e%60;return`${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`}const S2=({snapshot:o,isPlaying:e,isReady:i,hoveredPhrase:s,onTogglePlay:l,onReplay:c,onSeek:h})=>{const p=["bud","stem","bloom","quote"].indexOf(o.activePhase),g=v=>{const m=v.currentTarget.getBoundingClientRect(),S=Math.max(0,Math.min(1,(v.clientX-m.left)/m.width));h(S*Ri)};return ue.jsxs("div",{className:"hud-root",children:[ue.jsx("header",{className:"hud-top-bar",children:ue.jsx("span",{children:"Language_of_Love — React · Three.js"})}),ue.jsxs("div",{className:"hud-signature","aria-label":"Creator signature",children:[ue.jsx("span",{className:"sig-muted",children:"made by "}),ue.jsx("span",{className:"sig-name",children:"Rishi Sharma"})]}),ue.jsxs("aside",{className:"hud-telemetry","aria-label":"Telemetry",children:[ue.jsxs("div",{className:"telemetry-block",children:[ue.jsx("div",{className:"telemetry-label",children:"sentences"}),ue.jsxs("div",{className:"telemetry-value-row",children:[ue.jsx("span",{className:"telemetry-value",children:o.sentenceCount.toLocaleString("en-US")}),ue.jsx("span",{className:"telemetry-total",children:" / 22,186"})]})]}),ue.jsxs("div",{className:"telemetry-block",children:[ue.jsx("div",{className:"telemetry-label",children:"languages"}),ue.jsxs("div",{className:"telemetry-value-row",children:[ue.jsx("span",{className:"telemetry-value",children:o.languageCount}),ue.jsx("span",{className:"telemetry-total",children:" / 117"})]})]})]}),!i&&ue.jsx("div",{className:"hud-initializing",children:ue.jsx("span",{children:"weaving 117 languages…"})}),ue.jsxs("div",{className:"hud-quote",style:{opacity:o.quoteOpacity,transform:`translate(-50%, ${(1-o.quoteOpacity)*10}px)`},"aria-hidden":o.quoteOpacity<.05,children:[ue.jsx("p",{className:"quote-line",children:"Love has no language,"}),ue.jsx("p",{className:"quote-line",children:"yet every language knows how to express it."})]}),s&&ue.jsxs("div",{className:"phrase-tooltip",style:{left:Math.min(window.innerWidth-240,s.x+16),top:Math.max(16,s.y-44)},children:[ue.jsx("span",{className:"tooltip-lang",children:s.language.name}),ue.jsx("span",{className:"tooltip-native",dir:s.language.rtl?"rtl":"ltr",children:s.language.phrase}),ue.jsx("span",{className:"tooltip-meaning",children:"“I love you”"})]}),ue.jsxs("footer",{className:"hud-bottom",children:[ue.jsx("div",{className:"timeline-track-hit",onClick:g,role:"slider","aria-label":"Animation timeline","aria-valuemin":0,"aria-valuemax":Ri,"aria-valuenow":Number(o.elapsed.toFixed(1)),children:ue.jsx("div",{className:"timeline-track",children:ue.jsx("div",{className:"timeline-fill",style:{width:`${o.progress*100}%`}})})}),ue.jsxs("div",{className:"timeline-meta-row",children:[ue.jsx("div",{className:"phase-list",children:d2.map((v,m)=>{const S=m<=p,M=v.id===o.activePhase;return ue.jsxs("button",{type:"button",onClick:()=>h(v.startSec),className:`phase-btn ${M?"is-current":""} ${S?"is-reached":""}`,children:[ue.jsx("span",{className:"phase-dot","aria-hidden":"true",children:S?"●":"○"}),ue.jsx("span",{children:v.label})]},v.id)})}),ue.jsxs("div",{className:"timeline-right",children:[ue.jsxs("div",{className:"timeline-controls",children:[ue.jsx("button",{type:"button",className:"ctrl-btn",onClick:o.isComplete?c:l,title:o.isComplete?"Replay":e?"Pause":"Play",children:o.isComplete?"↺ replay":e?"❚❚ pause":"▶ play"}),!o.isComplete&&o.elapsed>.5&&ue.jsx("button",{type:"button",className:"ctrl-btn",onClick:c,title:"Restart from beginning",children:"↺"})]}),ue.jsx("div",{className:"timeline-timer",children:v2(o.elapsed)})]})]})]})]})},y2=()=>{const[o,e]=ln.useState(()=>jp(0)),[i,s]=ln.useState(!0),[l,c]=ln.useState(!1),[h,d]=ln.useState(null),[p,g]=ln.useState(0),v=ln.useRef(null),m=ln.useCallback(C=>{v.current=C,g(x=>x+1),e(jp(C)),d(null),s(!0)},[]),S=ln.useCallback(()=>{m(0)},[m]),M=ln.useCallback(()=>{s(C=>!C)},[]),T=ln.useCallback(()=>{c(!0)},[]);return ue.jsxs("main",{className:"app-viewport",children:[ue.jsx(_2,{isPlaying:i,seekVersion:p,seekTimeRef:v,onTimelineUpdate:e,onHoverPhrase:d,onReady:T}),ue.jsx(S2,{snapshot:o,isPlaying:i,isReady:l,hoveredPhrase:h,onTogglePlay:M,onReplay:S,onSeek:m})]})};pE.createRoot(document.getElementById("root")).render(ue.jsx(ln.StrictMode,{children:ue.jsx(y2,{})}));
