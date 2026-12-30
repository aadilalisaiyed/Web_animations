(function(){const f=document.createElement("link").relList;if(f&&f.supports&&f.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))c(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const g of p.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&c(g)}).observe(document,{childList:!0,subtree:!0});function b(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function c(d){if(d.ep)return;d.ep=!0;const p=b(d);fetch(d.href,p)}})();var Yu={exports:{}},gi={};var Nh;function ev(){if(Nh)return gi;Nh=1;var o=Symbol.for("react.transitional.element"),f=Symbol.for("react.fragment");function b(c,d,p){var g=null;if(p!==void 0&&(g=""+p),d.key!==void 0&&(g=""+d.key),"key"in d){p={};for(var v in d)v!=="key"&&(p[v]=d[v])}else p=d;return d=p.ref,{$$typeof:o,type:c,key:g,ref:d!==void 0?d:null,props:p}}return gi.Fragment=f,gi.jsx=b,gi.jsxs=b,gi}var Ch;function tv(){return Ch||(Ch=1,Yu.exports=ev()),Yu.exports}var s=tv(),Gu={exports:{}},le={};var Oh;function nv(){if(Oh)return le;Oh=1;var o=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),b=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.consumer"),g=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),z=Symbol.for("react.memo"),w=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),E=Symbol.for("react.view_transition"),k=Symbol.iterator;function Y(x){return x===null||typeof x!="object"?null:(x=k&&x[k]||x["@@iterator"],typeof x=="function"?x:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G=Object.assign,q={};function ee(x,C,X){this.props=x,this.context=C,this.refs=q,this.updater=X||L}ee.prototype.isReactComponent={},ee.prototype.setState=function(x,C){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,C,"setState")},ee.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function we(){}we.prototype=ee.prototype;function Se(x,C,X){this.props=x,this.context=C,this.refs=q,this.updater=X||L}var U=Se.prototype=new we;U.constructor=Se,G(U,ee.prototype),U.isPureReactComponent=!0;var te=Array.isArray;function V(){}var K={H:null,A:null,T:null,S:null},Ae=Object.prototype.hasOwnProperty;function He(x,C,X){var F=X.ref;return{$$typeof:o,type:x,key:C,ref:F!==void 0?F:null,props:X}}function Ve(x,C){return He(x.type,C,x.props)}function Me(x){return typeof x=="object"&&x!==null&&x.$$typeof===o}function Fe(x){var C={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(X){return C[X]})}var ot=/\/+/g;function Ne(x,C){return typeof x=="object"&&x!==null&&x.key!=null?Fe(""+x.key):C.toString(36)}function B(x){switch(x.status){case"fulfilled":return x.value;case"rejected":throw x.reason;default:switch(typeof x.status=="string"?x.then(V,V):(x.status="pending",x.then(function(C){x.status==="pending"&&(x.status="fulfilled",x.value=C)},function(C){x.status==="pending"&&(x.status="rejected",x.reason=C)})),x.status){case"fulfilled":return x.value;case"rejected":throw x.reason}}throw x}function Z(x,C,X,F,fe){var ge=typeof x;(ge==="undefined"||ge==="boolean")&&(x=null);var be=!1;if(x===null)be=!0;else switch(ge){case"bigint":case"string":case"number":be=!0;break;case"object":switch(x.$$typeof){case o:case f:be=!0;break;case w:return be=x._init,Z(be(x._payload),C,X,F,fe)}}if(be)return fe=fe(x),be=F===""?"."+Ne(x,0):F,te(fe)?(X="",be!=null&&(X=be.replace(ot,"$&/")+"/"),Z(fe,C,X,"",function(dn){return dn})):fe!=null&&(Me(fe)&&(fe=Ve(fe,X+(fe.key==null||x&&x.key===fe.key?"":(""+fe.key).replace(ot,"$&/")+"/")+be)),C.push(fe)),1;be=0;var $=F===""?".":F+":";if(te(x))for(var ae=0;ae<x.length;ae++)F=x[ae],ge=$+Ne(F,ae),be+=Z(F,C,X,ge,fe);else if(ae=Y(x),typeof ae=="function")for(x=ae.call(x),ae=0;!(F=x.next()).done;)F=F.value,ge=$+Ne(F,ae++),be+=Z(F,C,X,ge,fe);else if(ge==="object"){if(typeof x.then=="function")return Z(B(x),C,X,F,fe);throw C=String(x),Error("Objects are not valid as a React child (found: "+(C==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":C)+"). If you meant to render a collection of children, use an array instead.")}return be}function I(x,C,X){if(x==null)return x;var F=[],fe=0;return Z(x,F,"","",function(ge){return C.call(X,ge,fe++)}),F}function ye(x){if(x._status===-1){var C=x._result,X=C();X.then(function(F){(x._status===0||x._status===-1)&&(x._status=1,x._result=F,X.status===void 0&&(X.status="fulfilled",X.value=F))},function(F){(x._status===0||x._status===-1)&&(x._status=2,x._result=F,X.status===void 0&&(X.status="rejected",X.reason=F))}),x._status===-1&&(x._status=0,x._result=X)}if(x._status===1)return x._result.default;throw x._result}var ce=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var C=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(C))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)};function wt(x){var C=K.T,X={};X.types=C!==null?C.types:null,K.T=X;try{var F=x(),fe=K.S;fe!==null&&fe(X,F),typeof F=="object"&&F!==null&&typeof F.then=="function"&&F.then(V,ce)}catch(ge){ce(ge)}finally{C!==null&&X.types!==null&&(C.types=X.types),K.T=C}}function Vt(x){var C=K.T;if(C!==null){var X=C.types;X===null?C.types=[x]:X.indexOf(x)===-1&&X.push(x)}else wt(Vt.bind(null,x))}var Wt={map:I,forEach:function(x,C,X){I(x,function(){C.apply(this,arguments)},X)},count:function(x){var C=0;return I(x,function(){C++}),C},toArray:function(x){return I(x,function(C){return C})||[]},only:function(x){if(!Me(x))throw Error("React.Children.only expected to receive a single React element child.");return x}};return le.Activity=m,le.Children=Wt,le.Component=ee,le.Fragment=b,le.Profiler=d,le.PureComponent=Se,le.StrictMode=c,le.Suspense=_,le.ViewTransition=E,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=K,le.__COMPILER_RUNTIME={__proto__:null,c:function(x){return K.H.useMemoCache(x)}},le.addTransitionType=Vt,le.cache=function(x){return function(){return x.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(x,C,X){if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");var F=G({},x.props),fe=x.key;if(C!=null)for(ge in C.key!==void 0&&(fe=""+C.key),C)!Ae.call(C,ge)||ge==="key"||ge==="__self"||ge==="__source"||ge==="ref"&&C.ref===void 0||(F[ge]=C[ge]);var ge=arguments.length-2;if(ge===1)F.children=X;else if(1<ge){for(var be=Array(ge),$=0;$<ge;$++)be[$]=arguments[$+2];F.children=be}return He(x.type,fe,F)},le.createContext=function(x){return x={$$typeof:g,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null},x.Provider=x,x.Consumer={$$typeof:p,_context:x},x},le.createElement=function(x,C,X){var F,fe={},ge=null;if(C!=null)for(F in C.key!==void 0&&(ge=""+C.key),C)Ae.call(C,F)&&F!=="key"&&F!=="__self"&&F!=="__source"&&(fe[F]=C[F]);var be=arguments.length-2;if(be===1)fe.children=X;else if(1<be){for(var $=Array(be),ae=0;ae<be;ae++)$[ae]=arguments[ae+2];fe.children=$}if(x&&x.defaultProps)for(F in be=x.defaultProps,be)fe[F]===void 0&&(fe[F]=be[F]);return He(x,ge,fe)},le.createRef=function(){return{current:null}},le.forwardRef=function(x){return{$$typeof:v,render:x}},le.isValidElement=Me,le.lazy=function(x){return{$$typeof:w,_payload:{_status:-1,_result:x},_init:ye}},le.memo=function(x,C){return{$$typeof:z,type:x,compare:C===void 0?null:C}},le.startTransition=wt,le.unstable_useCacheRefresh=function(){return K.H.useCacheRefresh()},le.use=function(x){return K.H.use(x)},le.useActionState=function(x,C,X){return K.H.useActionState(x,C,X)},le.useCallback=function(x,C){return K.H.useCallback(x,C)},le.useContext=function(x){return K.H.useContext(x)},le.useDebugValue=function(){},le.useDeferredValue=function(x,C){return K.H.useDeferredValue(x,C)},le.useEffect=function(x,C){return K.H.useEffect(x,C)},le.useEffectEvent=function(x){return K.H.useEffectEvent(x)},le.useId=function(){return K.H.useId()},le.useImperativeHandle=function(x,C,X){return K.H.useImperativeHandle(x,C,X)},le.useInsertionEffect=function(x,C){return K.H.useInsertionEffect(x,C)},le.useLayoutEffect=function(x,C){return K.H.useLayoutEffect(x,C)},le.useMemo=function(x,C){return K.H.useMemo(x,C)},le.useOptimistic=function(x,C){return K.H.useOptimistic(x,C)},le.useReducer=function(x,C,X){return K.H.useReducer(x,C,X)},le.useRef=function(x){return K.H.useRef(x)},le.useState=function(x){return K.H.useState(x)},le.useSyncExternalStore=function(x,C,X){return K.H.useSyncExternalStore(x,C,X)},le.useTransition=function(){return K.H.useTransition()},le.version="19.3.1",le}var Rh;function Wu(){return Rh||(Rh=1,Gu.exports=nv()),Gu.exports}var D=Wu(),Vu={exports:{}},vi={},Xu={exports:{}},Qu={};var kh;function av(){return kh||(kh=1,(function(o){function f(B,Z){var I=B.length;B.push(Z);e:for(;0<I;){var ye=I-1>>>1,ce=B[ye];if(0<d(ce,Z))B[ye]=Z,B[I]=ce,I=ye;else break e}}function b(B){return B.length===0?null:B[0]}function c(B){if(B.length===0)return null;var Z=B[0],I=B.pop();if(I!==Z){B[0]=I;e:for(var ye=0,ce=B.length,wt=ce>>>1;ye<wt;){var Vt=2*(ye+1)-1,Wt=B[Vt],x=Vt+1,C=B[x];if(0>d(Wt,I))x<ce&&0>d(C,Wt)?(B[ye]=C,B[x]=I,ye=x):(B[ye]=Wt,B[Vt]=I,ye=Vt);else if(x<ce&&0>d(C,I))B[ye]=C,B[x]=I,ye=x;else break e}}return Z}function d(B,Z){var I=B.sortIndex-Z.sortIndex;return I!==0?I:B.id-Z.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var p=performance;o.unstable_now=function(){return p.now()}}else{var g=Date,v=g.now();o.unstable_now=function(){return g.now()-v}}var _=[],z=[],w=1,m=null,E=3,k=!1,Y=!1,L=!1,G=!1,q=typeof setTimeout=="function"?setTimeout:null,ee=typeof clearTimeout=="function"?clearTimeout:null,we=typeof setImmediate<"u"?setImmediate:null;function Se(B){for(var Z=b(z);Z!==null;){if(Z.callback===null)c(z);else if(Z.startTime<=B)c(z),Z.sortIndex=Z.expirationTime,f(_,Z);else break;Z=b(z)}}function U(B){if(L=!1,Se(B),!Y)if(b(_)!==null)Y=!0,te||(te=!0,Me());else{var Z=b(z);Z!==null&&Ne(U,Z.startTime-B)}}var te=!1,V=-1,K=5,Ae=-1;function He(){return G?!0:!(o.unstable_now()-Ae<K)}function Ve(){if(G=!1,te){var B=o.unstable_now();Ae=B;var Z=!0;try{e:{Y=!1,L&&(L=!1,ee(V),V=-1),k=!0;var I=E;try{t:{for(Se(B),m=b(_);m!==null&&!(m.expirationTime>B&&He());){var ye=m.callback;if(typeof ye=="function"){m.callback=null,E=m.priorityLevel;var ce=ye(m.expirationTime<=B);if(B=o.unstable_now(),typeof ce=="function"){m.callback=ce,Se(B),Z=!0;break t}m===b(_)&&c(_),Se(B)}else c(_);m=b(_)}if(m!==null)Z=!0;else{var wt=b(z);wt!==null&&Ne(U,wt.startTime-B),Z=!1}}break e}finally{m=null,E=I,k=!1}Z=void 0}}finally{Z?Me():te=!1}}}var Me;if(typeof we=="function")Me=function(){we(Ve)};else if(typeof MessageChannel<"u"){var Fe=new MessageChannel,ot=Fe.port2;Fe.port1.onmessage=Ve,Me=function(){ot.postMessage(null)}}else Me=function(){q(Ve,0)};function Ne(B,Z){V=q(function(){B(o.unstable_now())},Z)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):K=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return E},o.unstable_next=function(B){switch(E){case 1:case 2:case 3:var Z=3;break;default:Z=E}var I=E;E=Z;try{return B()}finally{E=I}},o.unstable_requestPaint=function(){G=!0},o.unstable_runWithPriority=function(B,Z){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var I=E;E=B;try{return Z()}finally{E=I}},o.unstable_scheduleCallback=function(B,Z,I){var ye=o.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?ye+I:ye):I=ye,B){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=I+ce,B={id:w++,callback:Z,priorityLevel:B,startTime:I,expirationTime:ce,sortIndex:-1},I>ye?(B.sortIndex=I,f(z,B),b(_)===null&&B===b(z)&&(L?(ee(V),V=-1):L=!0,Ne(U,I-ye))):(B.sortIndex=ce,f(_,B),Y||k||(Y=!0,te||(te=!0,Me()))),B},o.unstable_shouldYield=He,o.unstable_wrapCallback=function(B){var Z=E;return function(){var I=E;E=Z;try{return B.apply(this,arguments)}finally{E=I}}}})(Qu)),Qu}var Dh;function lv(){return Dh||(Dh=1,Xu.exports=av()),Xu.exports}var Zu={exports:{}},st={};var Uh;function iv(){if(Uh)return st;Uh=1;var o=Wu();function f(w){var m="https://react.dev/errors/"+w;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var E=2;E<arguments.length;E++)m+="&args[]="+encodeURIComponent(arguments[E])}return"Minified React error #"+w+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function b(){}var c={d:{f:b,r:function(){throw Error(f(522))},D:b,C:b,L:b,m:b,X:b,S:b,M:b},p:0,findDOMNode:null},d=Symbol.for("react.portal"),p=Symbol.for("react.recoverable"),g=Symbol.for("react.optimistic_key");function v(w,m,E){var k=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:d,key:k==null?null:k===g?g:""+k,children:w,containerInfo:m,implementation:E}}var _=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function z(w,m){if(w==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return st.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,st.browser=function(w){return{$$typeof:p,_reason:w}},st.createPortal=function(w,m){var E=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(f(299));return v(w,m,null,E)},st.flushSync=function(w){var m=_.T,E=c.p;try{if(_.T=null,c.p=2,w)return w()}finally{_.T=m,c.p=E,c.d.f()}},st.preconnect=function(w,m){typeof w=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,c.d.C(w,m))},st.prefetchDNS=function(w){typeof w=="string"&&c.d.D(w)},st.preinit=function(w,m){if(typeof w=="string"&&m&&typeof m.as=="string"){var E=m.as,k=z(E,m.crossOrigin),Y=typeof m.integrity=="string"?m.integrity:void 0,L=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;E==="style"?c.d.S(w,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:k,integrity:Y,fetchPriority:L}):E==="script"&&c.d.X(w,{crossOrigin:k,integrity:Y,fetchPriority:L,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},st.preinitModule=function(w,m){if(typeof w=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var E=z(m.as,m.crossOrigin);c.d.M(w,{crossOrigin:E,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&c.d.M(w)},st.preload=function(w,m){if(typeof w=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var E=m.as,k=z(E,m.crossOrigin);c.d.L(w,E,{crossOrigin:k,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},st.preloadModule=function(w,m){if(typeof w=="string")if(m){var E=z(m.as,m.crossOrigin);c.d.m(w,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:E,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else c.d.m(w)},st.requestFormReset=function(w){c.d.r(w)},st.unstable_batchedUpdates=function(w,m){return w(m)},st.useFormState=function(w,m,E){return _.H.useFormState(w,m,E)},st.useFormStatus=function(){return _.H.useHostTransitionStatus()},st.version="19.3.1",st}var Hh;function rv(){if(Hh)return Zu.exports;Hh=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(f){console.error(f)}}return o(),Zu.exports=iv(),Zu.exports}var qh;function sv(){if(qh)return vi;qh=1;var o=lv(),f=Wu(),b=rv();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function p(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function _(e){if(p(e)!==e)throw Error(c(188))}function z(e){var t=e.alternate;if(!t){if(t=p(e),t===null)throw Error(c(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return _(l),e;if(i===a)return _(l),t;i=i.sibling}throw Error(c(188))}if(n.return!==a.return)n=l,a=i;else{for(var r=!1,u=l.child;u;){if(u===n){r=!0,n=l,a=i;break}if(u===a){r=!0,a=l,n=i;break}u=u.sibling}if(!r){for(u=i.child;u;){if(u===n){r=!0,n=i,a=l;break}if(u===a){r=!0,a=i,n=l;break}u=u.sibling}if(!r)throw Error(c(189))}}if(n.alternate!==a)throw Error(c(190))}if(n.tag!==3)throw Error(c(188));return n.stateNode.current===n?e:t}function w(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=w(e),t!==null)return t;e=e.sibling}return null}function m(e,t,n,a,l,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,l,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,n,a,l,i))return!0;e=e.sibling}return!1}function E(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function k(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Y(e){var t=[null,null],n=E(e);return n===null||L(t,e,n.child,{foundSelf:!1}),t}function L(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&L(e,t,n.child,a))return!0;n=n.sibling}return!1}function G(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(c(559))}}var q=null,ee=null;function we(e,t,n){return e===n?!0:e===t?(q=e,!0):!1}function Se(e,t,n){return e===n?(ee=e,!1):e===t?(ee!==null&&(q=e),!0):!1}function U(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function te(e,t,n){for(var a=0,l=e;l;l=n(l))a++;l=0;for(var i=t;i;i=n(i))l++;for(;0<a-l;)e=n(e),a--;for(;0<l-a;)t=n(t),l--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var V=Object.assign,K=Symbol.for("react.element"),Ae=Symbol.for("react.transitional.element"),He=Symbol.for("react.portal"),Ve=Symbol.for("react.fragment"),Me=Symbol.for("react.strict_mode"),Fe=Symbol.for("react.profiler"),ot=Symbol.for("react.consumer"),Ne=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),ye=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),wt=Symbol.for("react.activity"),Vt=Symbol.for("react.legacy_hidden"),Wt=Symbol.for("react.memo_cache_sentinel"),x=Symbol.for("react.view_transition"),C=Symbol.for("react.recoverable"),X=Symbol.iterator;function F(e){return e===null||typeof e!="object"?null:(e=X&&e[X]||e["@@iterator"],typeof e=="function"?e:null)}var fe=Symbol.for("react.client.reference");function ge(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===fe?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ve:return"Fragment";case Fe:return"Profiler";case Me:return"StrictMode";case Z:return"Suspense";case I:return"SuspenseList";case wt:return"Activity";case x:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case He:return"Portal";case Ne:return e.displayName||"Context";case ot:return(e._context.displayName||"Context")+".Consumer";case B:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ye:return t=e.displayName||null,t!==null?t:ge(e.type)||"Memo";case ce:t=e._payload,e=e._init;try{return ge(e(t))}catch{}}return null}var be=Array.isArray,$=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ae=b.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,dn={pending:!1,data:null,method:null,action:null},is=[],Na=-1;function It(e){return{current:e}}function et(e){0>Na||(e.current=is[Na],is[Na]=null,Na--)}function Oe(e,t){Na++,is[Na]=e.current,e.current=t}var Pt=It(null),Sl=It(null),_n=It(null),wi=It(null);function Si(e,t){switch(Oe(_n,t),Oe(Sl,e),Oe(Pt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Bp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Bp(t),e=Lp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}et(Pt),Oe(Pt,e)}function Ca(){et(Pt),et(Sl),et(_n)}function rs(e){var t=e.memoizedState;t!==null&&(yl._currentValue=t.memoizedState,Oe(wi,e)),t=Pt.current;var n=Lp(t,e.type);t!==n&&(Oe(Sl,e),Oe(Pt,n))}function Ei(e){Sl.current===e&&(et(Pt),et(Sl)),wi.current===e&&(et(wi),yl._currentValue=dn)}var ss,ic;function Nn(e){if(ss===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ss=t&&t[1]||"",ic=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ss+e+ic}var os=!1;function us(e,t){if(!e||os)return"";os=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var R=function(){throw Error()};if(Object.defineProperty(R.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(R,[])}catch(H){var S=H}Reflect.construct(e,[],R)}else{try{R.call()}catch(H){S=H}R=!1;try{var T=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),R=!0,new e}finally{R&&(T!==void 0?Object.defineProperty(e.prototype,"props",T):delete e.prototype.props)}}}else{try{throw Error()}catch(H){S=H}(R=e())&&typeof R.catch=="function"&&R.catch(function(){})}}catch(H){if(H&&S&&typeof H.stack=="string")return[H.stack,S.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),r=i[0],u=i[1];if(r&&u){var h=r.split(`
`),M=u.split(`
`);for(l=a=0;a<h.length&&!h[a].includes("DetermineComponentFrameRoot");)a++;for(;l<M.length&&!M[l].includes("DetermineComponentFrameRoot");)l++;if(a===h.length||l===M.length)for(a=h.length-1,l=M.length-1;1<=a&&0<=l&&h[a]!==M[l];)l--;for(;1<=a&&0<=l;a--,l--)if(h[a]!==M[l]){if(a!==1||l!==1)do if(a--,l--,0>l||h[a]!==M[l]){var N=`
`+h[a].replace(" at new "," at ");return e.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",e.displayName)),N}while(1<=a&&0<=l);break}}}finally{os=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Nn(n):""}function lm(e,t){switch(e.tag){case 26:case 27:case 5:return Nn(e.type);case 16:return Nn("Lazy");case 13:return e.child!==t&&t!==null?Nn("Suspense Fallback"):Nn("Suspense");case 19:return Nn("SuspenseList");case 0:case 15:return us(e.type,!1);case 11:return us(e.type.render,!1);case 1:return us(e.type,!0);case 31:return Nn("Activity");case 30:return Nn("ViewTransition");default:return""}}function rc(e){try{var t="",n=null;do t+=lm(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var cs=Object.prototype.hasOwnProperty,fs=o.unstable_scheduleCallback,ds=o.unstable_cancelCallback,im=o.unstable_shouldYield,rm=o.unstable_requestPaint,St=o.unstable_now,sm=o.unstable_getCurrentPriorityLevel,sc=o.unstable_ImmediatePriority,oc=o.unstable_UserBlockingPriority,Ai=o.unstable_NormalPriority,om=o.unstable_LowPriority,uc=o.unstable_IdlePriority,um=o.log,cm=o.unstable_setDisableYieldValue,El=null,Et=null;function Cn(e){if(typeof um=="function"&&cm(e),Et&&typeof Et.setStrictMode=="function")try{Et.setStrictMode(El,e)}catch{}}var At=Math.clz32?Math.clz32:pm,fm=Math.log,dm=Math.LN2;function pm(e){return e>>>=0,e===0?32:31-(fm(e)/dm|0)|0}var Mi=256,zi=262144,ji=4194304;function sa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ti(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,i=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var u=a&134217727;return u!==0?(a=u&~i,a!==0?l=sa(a):(r&=u,r!==0?l=sa(r):n||(n=u&~e,n!==0&&(l=sa(n))))):(u=a&~i,u!==0?l=sa(u):r!==0?l=sa(r):n||(n=a&~e,n!==0&&(l=sa(n)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:l}function Al(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function cc(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-At(n),l=1<<a;t|=e[a],n&=~l}return t}function hm(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fc(){var e=ji;return ji<<=1,(ji&62914560)===0&&(ji=4194304),e}function ps(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ml(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function mm(e,t,n,a,l,i){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var u=e.entanglements,h=e.expirationTimes,M=e.hiddenUpdates;for(n=r&~n;0<n;){var N=31-At(n),R=1<<N;u[N]=0,h[N]=-1;var S=M[N];if(S!==null)for(M[N]=null,N=0;N<S.length;N++){var T=S[N];T!==null&&(T.lane&=-536870913)}n&=~R}a!==0&&dc(e,a,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(r&~t))}function dc(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-At(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function pc(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-At(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function hc(e,t){var n=t&-t;return n=(n&42)!==0?1:hs(n),(n&(e.suspendedLanes|t))!==0?0:n}function hs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ms(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function mc(){var e=ae.p;return e!==0?e:(e=window.event,e===void 0?32:Eh(e.type))}function gc(e,t){var n=ae.p;try{return ae.p=e,t()}finally{ae.p=n}}var pn=Math.random().toString(36).slice(2),tt="__reactFiber$"+pn,mt="__reactProps$"+pn,Oa="__reactContainer$"+pn,vc="__reactEvents$"+pn,gm="__reactListeners$"+pn,vm="__reactHandles$"+pn,yc="__reactResources$"+pn,zl="__reactMarker$"+pn,_i="__reactLoad$"+pn;function Ni(e){delete e[tt],delete e[mt],delete e[gm],delete e[vm]}function oa(e){var t;if(t=e[tt])return t;for(var n=e.parentNode;n;){if(t=n[Oa]||n[tt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ah(e);e!==null;){if(n=e[tt])return n;e=ah(e)}return t}e=n,n=e.parentNode}return null}function Ra(e){if(e=e[tt]||e[Oa]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function jl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function ka(e){var t=e[yc];return t||(t=e[yc]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function $e(e){e[zl]=!0}function bc(e){e[_i]=void 0}var xc=new Set,wc={};function ua(e,t){Da(e,t),Da(e+"Capture",t)}function Da(e,t){for(wc[e]=t,e=0;e<t.length;e++)xc.add(t[e])}var ym=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Sc={},Ec={};function bm(e){return cs.call(Ec,e)?!0:cs.call(Sc,e)?!1:ym.test(e)?Ec[e]=!0:(Sc[e]=!0,!1)}var ve=!1;function Ac(){var e=ve;return ve=!1,e}function Ci(e,t,n){if(bm(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Oi(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function hn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function Mt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Mc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function xm(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(r){n=""+r,i.call(this,r)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function gs(e){if(!e._valueTracker){var t=Mc(e)?"checked":"value";e._valueTracker=xm(e,t,""+e[t])}}function zc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Mc(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var wm=/[\n"\\]/g;function Rt(e){return e.replace(wm,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function vs(e,t,n,a,l,i,r,u){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Mt(t)):e.value!==""+Mt(t)&&(e.value=""+Mt(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?ys(e,Mt(e.value)):ys(e,Mt(t)):n!=null?ys(e,Mt(n)):a!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.name=""+Mt(u):e.removeAttribute("name")}function jc(e,t,n,a,l,i,r,u){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){gs(e);return}n=n!=null?""+Mt(n):"",t=t!=null?""+Mt(t):n,u||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=u?e.checked:!!a,e.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),gs(e)}function ys(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Ua(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Mt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Tc(e,t,n){if(t!=null&&(t=""+Mt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Mt(n):""}function _c(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(c(92));if(be(a)){if(1<a.length)throw Error(c(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Mt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),gs(e)}function Ha(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Sm=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Nc(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||Sm.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Cc(e,t,n){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",ve=!0);for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&(Nc(e,l,a),ve=!0)}else for(var i in t)t.hasOwnProperty(i)&&Nc(e,i,t[i])}function bs(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Em=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Am=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ri(e){return Am.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function en(){}var xs=null;function ws(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var qa=null,Ba=null;function Oc(e){var t=Ra(e);if(t&&(e=t.stateNode)){var n=e[mt]||null;e:switch(e=t.stateNode,t.type){case"input":if(vs(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Rt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[mt]||null;if(!l)throw Error(c(90));vs(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&zc(a)}break e;case"textarea":Tc(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Ua(e,!!n.multiple,t,!1)}}}var Ss=!1;function Rc(e,t,n){if(Ss)return e(t,n);Ss=!0;try{var a=e(t);return a}finally{if(Ss=!1,(qa!==null||Ba!==null)&&(Rr(),qa&&(t=qa,e=Ba,Ba=qa=null,Oc(t),e)))for(t=0;t<e.length;t++)Oc(e[t])}}function Tl(e,t){var n=e.stateNode;if(n===null)return null;var a=n[mt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(c(231,t,typeof n));return n}var mn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Es=!1;if(mn)try{var _l={};Object.defineProperty(_l,"passive",{get:function(){Es=!0}}),window.addEventListener("test",_l,_l),window.removeEventListener("test",_l,_l)}catch{Es=!1}var On=null,As=null,ki=null;function kc(){if(ki)return ki;var e,t=As,n=t.length,a,l="value"in On?On.value:On.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var r=n-e;for(a=1;a<=r&&t[n-a]===l[i-a];a++);return ki=l.slice(e,1<a?1-a:void 0)}function Di(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ui(){return!0}function Dc(){return!1}function ct(e){function t(n,a,l,i,r){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=r,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(i):i[u]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ui:Dc,this.isPropagationStopped=Dc,this}return V(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ui)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ui)},persist:function(){},isPersistent:Ui}),t}var Rn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hi=ct(Rn),Nl=V({},Rn,{view:0,detail:0}),Mm=ct(Nl),Ms,zs,Cl,qi=V({},Nl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ts,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Cl&&(Cl&&e.type==="mousemove"?(Ms=e.screenX-Cl.screenX,zs=e.screenY-Cl.screenY):zs=Ms=0,Cl=e),Ms)},movementY:function(e){return"movementY"in e?e.movementY:zs}}),Uc=ct(qi),zm=V({},qi,{dataTransfer:0}),jm=ct(zm),Tm=V({},Nl,{relatedTarget:0}),js=ct(Tm),_m=V({},Rn,{animationName:0,elapsedTime:0,pseudoElement:0}),Nm=ct(_m),Cm=V({},Rn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Om=ct(Cm),Rm=V({},Rn,{data:0}),Hc=ct(Rm),km={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Um={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Hm(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Um[e])?!!t[e]:!1}function Ts(){return Hm}var qm=V({},Nl,{key:function(e){if(e.key){var t=km[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Di(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Dm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ts,charCode:function(e){return e.type==="keypress"?Di(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Di(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Bm=ct(qm),Lm=V({},qi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qc=ct(Lm),Ym=V({},Rn,{submitter:0}),Gm=ct(Ym),Vm=V({},Nl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ts}),Xm=ct(Vm),Qm=V({},Rn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zm=ct(Qm),Km=V({},qi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Jm=ct(Km),Fm=V({},Rn,{newState:0,oldState:0,source:0}),$m=ct(Fm),Wm=[9,13,27,32],_s=mn&&"CompositionEvent"in window,Ol=null;mn&&"documentMode"in document&&(Ol=document.documentMode);var Im=mn&&"TextEvent"in window&&!Ol,Bc=mn&&(!_s||Ol&&8<Ol&&11>=Ol),Lc=" ",Yc=!1;function Gc(e,t){switch(e){case"keyup":return Wm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var La=!1;function Pm(e,t){switch(e){case"compositionend":return Vc(t);case"keypress":return t.which!==32?null:(Yc=!0,Lc);case"textInput":return e=t.data,e===Lc&&Yc?null:e;default:return null}}function e0(e,t){if(La)return e==="compositionend"||!_s&&Gc(e,t)?(e=kc(),ki=As=On=null,La=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Bc&&t.locale!=="ko"?null:t.data;default:return null}}var t0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!t0[e.type]:t==="textarea"}function Qc(e,t,n,a){qa?Ba?Ba.push(a):Ba=[a]:qa=a,t=Br(t,"onChange"),0<t.length&&(n=new Hi("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Rl=null,kl=null;function n0(e){Rp(e,0)}function Bi(e){var t=jl(e);if(zc(t))return e}function Zc(e,t){if(e==="change")return t}var Kc=!1;if(mn){var Ns;if(mn){var Cs="oninput"in document;if(!Cs){var Jc=document.createElement("div");Jc.setAttribute("oninput","return;"),Cs=typeof Jc.oninput=="function"}Ns=Cs}else Ns=!1;Kc=Ns&&(!document.documentMode||9<document.documentMode)}function Fc(){Rl&&(Rl.detachEvent("onpropertychange",$c),kl=Rl=null)}function $c(e){if(e.propertyName==="value"&&Bi(kl)){var t=[];Qc(t,kl,e,ws(e)),Rc(n0,t)}}function a0(e,t,n){e==="focusin"?(Fc(),Rl=t,kl=n,Rl.attachEvent("onpropertychange",$c)):e==="focusout"&&Fc()}function l0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Bi(kl)}function i0(e,t){if(e==="click")return Bi(t)}function r0(e,t){if(e==="input"||e==="change")return Bi(t)}function s0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var zt=typeof Object.is=="function"?Object.is:s0;function Dl(e,t){if(zt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!cs.call(t,l)||!zt(e[l],t[l]))return!1}return!0}function Os(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Wc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ic(e,t){var n=Wc(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Wc(n)}}function Pc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Pc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ef(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Os(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Os(e.document)}return t}function Rs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var o0=mn&&"documentMode"in document&&11>=document.documentMode,Ya=null,ks=null,Ul=null,Ds=!1;function tf(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ds||Ya==null||Ya!==Os(a)||(a=Ya,"selectionStart"in a&&Rs(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ul&&Dl(Ul,a)||(Ul=a,a=Br(ks,"onSelect"),0<a.length&&(t=new Hi("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Ya)))}function ca(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ga={animationend:ca("Animation","AnimationEnd"),animationiteration:ca("Animation","AnimationIteration"),animationstart:ca("Animation","AnimationStart"),transitionrun:ca("Transition","TransitionRun"),transitionstart:ca("Transition","TransitionStart"),transitioncancel:ca("Transition","TransitionCancel"),transitionend:ca("Transition","TransitionEnd")},Us={},nf={};mn&&(nf=document.createElement("div").style,"AnimationEvent"in window||(delete Ga.animationend.animation,delete Ga.animationiteration.animation,delete Ga.animationstart.animation),"TransitionEvent"in window||delete Ga.transitionend.transition);function fa(e){if(Us[e])return Us[e];if(!Ga[e])return e;var t=Ga[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in nf)return Us[e]=t[n];return e}var af=fa("animationend"),lf=fa("animationiteration"),rf=fa("animationstart"),u0=fa("transitionrun"),c0=fa("transitionstart"),f0=fa("transitioncancel"),sf=fa("transitionend"),of=new Map,Hs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Hs.push("scrollEnd");function Xt(e,t){of.set(e,t),ua(t,[e])}var d0=0;function gn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Jt.identifierPrefix;var n=d0++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function uf(e){if(e==null||typeof e=="string")return e;var t=null,n=ol;if(n!==null)for(var a=0;a<n.length;a++){var l=e[n[a]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function vn(e,t){return e=uf(e),t=uf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Li=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},kt=[],Va=0,qs=0;function Yi(){for(var e=Va,t=qs=Va=0;t<e;){var n=kt[t];kt[t++]=null;var a=kt[t];kt[t++]=null;var l=kt[t];kt[t++]=null;var i=kt[t];if(kt[t++]=null,a!==null&&l!==null){var r=a.pending;r===null?l.next=l:(l.next=r.next,r.next=l),a.pending=l}i!==0&&cf(n,l,i)}}function Gi(e,t,n,a){kt[Va++]=e,kt[Va++]=t,kt[Va++]=n,kt[Va++]=a,qs|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Bs(e,t,n,a){return Gi(e,t,n,a),Vi(e)}function da(e,t){return Gi(e,null,null,t),Vi(e)}function cf(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=e.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-At(n),e=i.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),i):null}function Vi(e){if(50<li)throw li=0,Or=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Xa={};function p0(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gt(e,t,n,a){return new p0(e,t,n,a)}function Ls(e){return e=e.prototype,!(!e||!e.isReactComponent)}function yn(e,t){var n=e.alternate;return n===null?(n=gt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ff(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Xi(e,t,n,a,l,i){var r=0;if(a=e,typeof a=="function")Ls(a)&&(r=1);else if(typeof a=="string")r=Yg(e,n,Pt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case wt:return e=gt(31,n,t,l),e.elementType=wt,e.lanes=i,e;case Ve:return pa(n.children,l,i,t);case Me:r=8,l|=24;break;case Fe:return e=gt(12,n,t,l|2),e.elementType=Fe,e.lanes=i,e;case Z:return e=gt(13,n,t,l),e.elementType=Z,e.lanes=i,e;case I:return e=gt(19,n,t,l),e.elementType=I,e.lanes=i,e;case Vt:case x:return e=l|32,e=gt(30,n,t,e),e.elementType=x,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Ne:r=10;break e;case ot:r=9;break e;case B:r=11;break e;case ye:r=14;break e;case ce:r=16,a=null;break e}r=29,n=Error(c(130,e===null?"null":typeof e,"")),a=null}return t=gt(r,n,t,l),t.elementType=e,t.type=a,t.lanes=i,t}function pa(e,t,n,a){return e=gt(7,e,a,t),e.lanes=n,e}function Ys(e,t,n){return e=gt(6,e,null,t),e.lanes=n,e}function df(e){var t=gt(18,null,null,0);return t.stateNode=e,t}function Gs(e,t,n){return t=gt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var pf=new WeakMap;function Dt(e,t){if(typeof e=="object"&&e!==null){var n=pf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:rc(t)},pf.set(e,t),t)}return{value:e,source:t,stack:rc(t)}}var Qa=[],Za=0,Qi=null,Hl=0,Ut=[],Ht=0,kn=null,tn=1,nn="";function bn(e,t){Qa[Za++]=Hl,Qa[Za++]=Qi,Qi=e,Hl=t}function hf(e,t,n){Ut[Ht++]=tn,Ut[Ht++]=nn,Ut[Ht++]=kn,kn=e;var a=tn;e=nn;var l=32-At(a)-1;a&=~(1<<l),n+=1;var i=32-At(t)+l;if(30<i){var r=l-l%5;i=(a&(1<<r)-1).toString(32),a>>=r,l-=r,tn=1<<32-At(t)+l|n<<l|a,nn=i+e}else tn=1<<i|n<<l|a,nn=e}function Zi(e){e.return!==null&&(bn(e,1),hf(e,1,0))}function Vs(e){for(;e===Qi;)Qi=Qa[--Za],Qa[Za]=null,Hl=Qa[--Za],Qa[Za]=null;for(;e===kn;)kn=Ut[--Ht],Ut[Ht]=null,nn=Ut[--Ht],Ut[Ht]=null,tn=Ut[--Ht],Ut[Ht]=null}function mf(e,t){Ut[Ht++]=tn,Ut[Ht++]=nn,Ut[Ht++]=kn,tn=t.id,nn=t.overflow,kn=e}var We=null,Re=null,se=!1,Dn=null,qt=!1,Xs=Error(c(519));function Un(e){var t=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ql(Dt(t,e)),Xs}function gf(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[tt]=e,t[mt]=a,n){case"dialog":ue("cancel",t),ue("close",t);break;case"iframe":case"object":case"embed":ue("load",t);break;case"video":case"audio":for(n=0;n<ri.length;n++)ue(ri[n],t);break;case"source":ue("error",t);break;case"img":case"image":case"link":ue("error",t),ue("load",t);break;case"details":ue("toggle",t);break;case"input":ue("invalid",t),jc(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":ue("invalid",t);break;case"textarea":ue("invalid",t),_c(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Hp(t.textContent,n)?(a.popover!=null&&(ue("beforetoggle",t),ue("toggle",t)),a.onScroll!=null&&ue("scroll",t),a.onScrollEnd!=null&&ue("scrollend",t),a.onClick!=null&&(t.onclick=en),t=!0):t=!1,t||Un(e,!0)}function Ki(e){for(We=e.return;We;)switch(We.tag){case 5:case 31:case 13:qt=!1;return;case 27:case 3:qt=!0;return;default:We=We.return}}function Ka(e){if(e!==We)return!1;if(!se)return Ki(e),se=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||wu(e.type,e.memoizedProps)),n=!n),n&&Re&&Un(e),Ki(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Re=nh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Re=nh(e)}else t===27?(t=Re,In(e.type)?(e=Nu,Nu=null,Re=e):Re=t):Re=We?Lt(e.stateNode.nextSibling):null;return!0}function ha(){Re=We=null,se=!1}function Qs(){var e=Dn;return e!==null&&(bt===null?bt=e:bt.push.apply(bt,e),Dn=null),e}function ql(e){Dn===null?Dn=[e]:Dn.push(e)}var Zs=It(null),ma=null,xn=null;function Hn(e,t,n){Oe(Zs,t._currentValue),t._currentValue=n}function wn(e){e._currentValue=Zs.current,et(Zs)}function Ji(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Ks(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var r=l.child;i=i.firstContext;e:for(;i!==null;){var u=i;i=l;for(var h=0;h<t.length;h++)if(u.context===t[h]){i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),Ji(i.return,n,e),a||(r=null);break e}i=u.next}}else if(l.tag===18){if(r=l.return,r===null)throw Error(c(341));r.lanes|=n,i=r.alternate,i!==null&&(i.lanes|=n),Ji(r,n,e),r=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,r=l.alternate,r!==null&&(r.lanes|=n),Ji(l.return,n,e),r=l.child,r=r!==null?r.sibling:null):r=l.child;if(r!==null)r.return=l;else for(r=l;r!==null;){if(r===e){r=null;break}if(l=r.sibling,l!==null){l.return=r.return,r=l;break}r=r.return}l=r}}function ga(e,t,n,a){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var r=l.alternate;if(r===null)throw Error(c(387));if(r=r.memoizedProps,r!==null){var u=l.type;zt(l.pendingProps.value,r.value)||(e!==null?e.push(u):e=[u])}}else if(l===wi.current){if(r=l.alternate,r===null)throw Error(c(387));r.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(yl):e=[yl])}l=l.return}return e!==null&&Ks(t,e,n,a),t.flags|=262144,e!==null}function Fi(e){for(e=e.firstContext;e!==null;){if(!zt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function va(e){ma=e,xn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function nt(e){return vf(ma,e)}function $i(e,t){return ma===null&&va(e),vf(e,t)}function vf(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},xn===null){if(e===null)throw Error(c(308));xn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else xn=xn.next=t;return n}var h0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},m0=o.unstable_scheduleCallback,g0=o.unstable_NormalPriority,Xe={$$typeof:Ne,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Js(){return{controller:new h0,data:new Map,refCount:0}}function Bl(e){e.refCount--,e.refCount===0&&m0(g0,function(){e.controller.abort()})}function yf(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var Ll=null;function v0(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Yl=null,Fs=0,ya=0,Ja=null;function y0(e,t){if(Yl===null){var n=Yl=[];Fs=0,ya=du(),Ja={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Fs++,t.then(bf,bf),t}function bf(){if(--Fs===0&&(Ll=null,Yl!==null)){Ja!==null&&(Ja.status="fulfilled");var e=Yl;Yl=null,ya=0,Ja=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function b0(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var xf=$.S;$.S=function(e,t){if(dp=St(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&y0(e,t),Ll!==null)for(var n=dl;n!==null;)yf(n,Ll),n=n.next;if(n=e.types,n!==null){for(var a=dl;a!==null;)yf(a,n),a=a.next;if(ya!==0){a=Ll,a===null&&(a=Ll=[]);for(var l=0;l<n.length;l++){var i=n[l];a.indexOf(i)===-1&&a.push(i)}}}xf!==null&&xf(e,t)};var ba=It(null);function $s(){var e=ba.current;return e!==null?e:Ce.pooledCache}function Wi(e,t){t===null?Oe(ba,ba.current):Oe(ba,t.pool)}function wf(){var e=$s();return e===null?null:{parent:Xe._currentValue,pool:e}}var Fa=Error(c(460)),Ws=Error(c(474)),Ii=Error(c(542)),Pi={then:function(){}};function Sf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ef(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(en,en),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Mf(e),e===void 0&&!("reason"in t)?Error(c(600)):e;default:if(typeof t.status=="string")t.then(en,en);else{if(e=Ce,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Mf(e),e}throw wa=t,Fa}}function xa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(wa=n,Fa):n}}var wa=null;function Af(){if(wa===null)throw Error(c(459));var e=wa;return wa=null,e}function Mf(e){if(e===Fa||e===Ii)throw Error(c(483))}var $a=null,Gl=0;function er(e){var t=Gl;return Gl+=1,$a===null&&($a=[]),Ef($a,e,t)}function qn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function tr(e,t){throw t.$$typeof===K?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function zf(e){function t(A,y){if(e){var j=A.deletions;j===null?(A.deletions=[y],A.flags|=16):j.push(y)}}function n(A,y){if(!e)return null;for(;y!==null;)t(A,y),y=y.sibling;return null}function a(A){for(var y=new Map;A!==null;)A.key===null?y.set(A.index,A):y.set(A.key,A),A=A.sibling;return y}function l(A,y){return A=yn(A,y),A.index=0,A.sibling=null,A}function i(A,y,j){return A.index=j,e?(j=A.alternate,j!==null?(j=j.index,j<y?(A.flags|=2,y):j):(A.flags|=134217730,y)):(A.flags|=1048576,y)}function r(A){return e&&A.alternate===null&&(A.flags|=134217730),A}function u(A,y,j,O){return y===null||y.tag!==6?(y=Ys(j,A.mode,O),y.return=A,y):(y=l(y,j),y.return=A,y)}function h(A,y,j,O){var Q=j.type;return Q===Ve?(A=N(A,y,j.props.children,O,j.key),qn(A,j),A):y!==null&&(y.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===ce&&xa(Q)===y.type)?(y=l(y,j.props),qn(y,j),y.return=A,y):(y=Xi(j.type,j.key,j.props,null,A.mode,O),qn(y,j),y.return=A,y)}function M(A,y,j,O){return y===null||y.tag!==4||y.stateNode.containerInfo!==j.containerInfo||y.stateNode.implementation!==j.implementation?(y=Gs(j,A.mode,O),y.return=A,y):(y=l(y,j.children||[]),y.return=A,y)}function N(A,y,j,O,Q){return y===null||y.tag!==7?(y=pa(j,A.mode,O,Q),y.return=A,y):(y=l(y,j),y.return=A,y)}function R(A,y,j){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return y=Ys(""+y,A.mode,j),y.return=A,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ae:return j=Xi(y.type,y.key,y.props,null,A.mode,j),qn(j,y),j.return=A,j;case He:return y=Gs(y,A.mode,j),y.return=A,y;case ce:return y=xa(y),R(A,y,j)}if(be(y)||F(y))return y=pa(y,A.mode,j,null),y.return=A,y;if(typeof y.then=="function")return R(A,er(y),j);if(y.$$typeof===Ne)return R(A,$i(A,y),j);tr(A,y)}return null}function S(A,y,j,O){var Q=y!==null?y.key:null;if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return Q!==null?null:u(A,y,""+j,O);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Ae:return j.key===Q?h(A,y,j,O):null;case He:return j.key===Q?M(A,y,j,O):null;case ce:return j=xa(j),S(A,y,j,O)}if(be(j)||F(j))return Q!==null?null:N(A,y,j,O,null);if(typeof j.then=="function")return S(A,y,er(j),O);if(j.$$typeof===Ne)return S(A,y,$i(A,j),O);tr(A,j)}return null}function T(A,y,j,O,Q){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return A=A.get(j)||null,u(y,A,""+O,Q);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case Ae:return A=A.get(O.key===null?j:O.key)||null,h(y,A,O,Q);case He:return A=A.get(O.key===null?j:O.key)||null,M(y,A,O,Q);case ce:return O=xa(O),T(A,y,j,O,Q)}if(be(O)||F(O))return A=A.get(j)||null,N(y,A,O,Q,null);if(typeof O.then=="function")return T(A,y,j,er(O),Q);if(O.$$typeof===Ne)return T(A,y,j,$i(y,O),Q);tr(y,O)}return null}function H(A,y,j,O){for(var Q=null,pe=null,W=y,P=y=0,Ke=null;W!==null&&P<j.length;P++){W.index>P?(Ke=W,W=null):Ke=W.sibling;var he=S(A,W,j[P],O);if(he===null){W===null&&(W=Ke);break}e&&W&&he.alternate===null&&t(A,W),y=i(he,y,P),pe===null?Q=he:pe.sibling=he,pe=he,W=Ke}if(P===j.length)return n(A,W),se&&bn(A,P),Q;if(W===null){for(;P<j.length;P++)W=R(A,j[P],O),W!==null&&(y=i(W,y,P),pe===null?Q=W:pe.sibling=W,pe=W);return se&&bn(A,P),Q}for(W=a(W);P<j.length;P++)Ke=T(W,A,P,j[P],O),Ke!==null&&(e&&(he=Ke.alternate,he!==null&&W.delete(he.key===null?P:he.key)),y=i(Ke,y,P),pe===null?Q=Ke:pe.sibling=Ke,pe=Ke);return e&&W.forEach(function(aa){return t(A,aa)}),se&&bn(A,P),Q}function J(A,y,j,O){if(j==null)throw Error(c(151));for(var Q=null,pe=null,W=y,P=y=0,Ke=null,he=j.next();W!==null&&!he.done;P++,he=j.next()){W.index>P?(Ke=W,W=null):Ke=W.sibling;var aa=S(A,W,he.value,O);if(aa===null){W===null&&(W=Ke);break}e&&W&&aa.alternate===null&&t(A,W),y=i(aa,y,P),pe===null?Q=aa:pe.sibling=aa,pe=aa,W=Ke}if(he.done)return n(A,W),se&&bn(A,P),Q;if(W===null){for(;!he.done;P++,he=j.next())he=R(A,he.value,O),he!==null&&(y=i(he,y,P),pe===null?Q=he:pe.sibling=he,pe=he);return se&&bn(A,P),Q}for(W=a(W);!he.done;P++,he=j.next())he=T(W,A,P,he.value,O),he!==null&&(e&&(Ke=he.alternate,Ke!==null&&W.delete(Ke.key===null?P:Ke.key)),y=i(he,y,P),pe===null?Q=he:pe.sibling=he,pe=he);return e&&W.forEach(function(Pg){return t(A,Pg)}),se&&bn(A,P),Q}function re(A,y,j,O){if(typeof j=="object"&&j!==null&&j.type===Ve&&j.key===null&&j.props.ref===void 0&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case Ae:e:{for(var Q=j.key;y!==null;){if(y.key===Q){if(Q=j.type,Q===Ve){if(y.tag===7){n(A,y.sibling),O=l(y,j.props.children),qn(O,j),O.return=A,A=O;break e}}else if(y.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===ce&&xa(Q)===y.type){n(A,y.sibling),O=l(y,j.props),qn(O,j),O.return=A,A=O;break e}n(A,y);break}else t(A,y);y=y.sibling}j.type===Ve?(O=pa(j.props.children,A.mode,O,j.key),qn(O,j),O.return=A,A=O):(O=Xi(j.type,j.key,j.props,null,A.mode,O),qn(O,j),O.return=A,A=O)}return r(A);case He:e:{for(Q=j.key;y!==null;){if(y.key===Q)if(y.tag===4&&y.stateNode.containerInfo===j.containerInfo&&y.stateNode.implementation===j.implementation){n(A,y.sibling),O=l(y,j.children||[]),O.return=A,A=O;break e}else{n(A,y);break}else t(A,y);y=y.sibling}O=Gs(j,A.mode,O),O.return=A,A=O}return r(A);case ce:return j=xa(j),re(A,y,j,O)}if(be(j))return H(A,y,j,O);if(F(j)){if(Q=F(j),typeof Q!="function")throw Error(c(150));return j=Q.call(j),J(A,y,j,O)}if(typeof j.then=="function")return re(A,y,er(j),O);if(j.$$typeof===Ne)return re(A,y,$i(A,j),O);tr(A,j)}return typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint"?(j=""+j,y!==null&&y.tag===6?(n(A,y.sibling),O=l(y,j),O.return=A,A=O):(n(A,y),O=Ys(j,A.mode,O),O.return=A,A=O),r(A)):n(A,y)}return function(A,y,j,O){try{Gl=0;var Q=re(A,y,j,O);return $a=null,Q}catch(W){if(W===Fa||W===Ii)throw W;var pe=gt(29,W,null,A.mode);return pe.lanes=O,pe.return=A,pe}}}var Sa=zf(!0),jf=zf(!1),Bn=!1;function Is(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ps(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ln(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Yn(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(xe&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=Vi(e),cf(e,null,n),t}return Gi(e,a,t,n),Vi(e)}function Vl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,pc(e,n)}}function eo(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=r:i=i.next=r,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var to=!1;function Xl(){if(to){var e=Ja;if(e!==null)throw e}}function Ql(e,t,n,a){to=!1;var l=e.updateQueue;Bn=!1;var i=l.firstBaseUpdate,r=l.lastBaseUpdate,u=l.shared.pending;if(u!==null){l.shared.pending=null;var h=u,M=h.next;h.next=null,r===null?i=M:r.next=M,r=h;var N=e.alternate;N!==null&&(N=N.updateQueue,u=N.lastBaseUpdate,u!==r&&(u===null?N.firstBaseUpdate=M:u.next=M,N.lastBaseUpdate=h))}if(i!==null){var R=l.baseState;r=0,N=M=h=null,u=i;do{var S=u.lane&-536870913,T=S!==u.lane;if(T?(de&S)===S:(a&S)===S){S!==0&&S===ya&&(to=!0),N!==null&&(N=N.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{var H=e,J=u;S=t;var re=n;switch(J.tag){case 1:if(H=J.payload,typeof H=="function"){R=H.call(re,R,S);break e}R=H;break e;case 3:H.flags=H.flags&-65537|128;case 0:if(H=J.payload,S=typeof H=="function"?H.call(re,R,S):H,S==null)break e;R=V({},R,S);break e;case 2:Bn=!0}}S=u.callback,S!==null&&(e.flags|=64,T&&(e.flags|=8192),T=l.callbacks,T===null?l.callbacks=[S]:T.push(S))}else T={lane:S,tag:u.tag,payload:u.payload,callback:u.callback,next:null},N===null?(M=N=T,h=R):N=N.next=T,r|=S;if(u=u.next,u===null){if(u=l.shared.pending,u===null)break;T=u,u=T.next,T.next=null,l.lastBaseUpdate=T,l.shared.pending=null}}while(!0);N===null&&(h=R),l.baseState=h,l.firstBaseUpdate=M,l.lastBaseUpdate=N,i===null&&(l.shared.lanes=0),Jn|=r,e.lanes=r,e.memoizedState=R}}function Tf(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function _f(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Tf(n[e],t)}var Gn=It(null),nr=It(0);function Nf(e,t){e=zn,Oe(nr,e),Oe(Gn,t),zn=e|t.baseLanes}function no(){Oe(nr,zn),Oe(Gn,Gn.current)}function ao(){zn=nr.current,et(Gn),et(nr)}var at=It(null),ut=null;function Vn(e){var t=e.alternate;Oe(lt,lt.current&1),Oe(at,e),ut===null&&(t===null||Gn.current!==null||t.memoizedState!==null)&&(ut=e)}function lo(e){Oe(lt,lt.current),Oe(at,e),ut===null&&(ut=e)}function Cf(e){e.tag===22?(Oe(lt,lt.current),Oe(at,e),ut===null&&(ut=e)):Xn()}function Xn(){Oe(lt,lt.current),Oe(at,at.current)}function jt(e){et(at),ut===e&&(ut=null),et(lt)}var lt=It(0);function Zl(e,t){Oe(at,at.current),Oe(lt,t)}function io(e){et(lt),et(at),ut===e&&(ut=null)}function ar(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Tu(n)||_u(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Sn=0,ie=null,_e=null,Qe=null,lr=!1,Wa=!1,Ea=!1,ir=0,Kl=0,Ia=null,x0=0;function qe(){throw Error(c(321))}function ro(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!zt(e[n],t[n]))return!1;return!0}function so(e,t,n,a,l,i){return Sn=i,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,$.H=e===null||e.memoizedState===null?hd:md,Ea=!1,i=n(a,l),Ea=!1,Wa&&(i=Rf(t,n,a,l)),Of(e),i}function Of(e){$.H=dr;var t=_e!==null&&_e.next!==null;if(Sn=0,Qe=_e=ie=null,lr=!1,Kl=0,Ia=null,t)throw Error(c(300));e===null||Ze||(e=e.dependencies,e!==null&&Fi(e)&&(Ze=!0))}function Rf(e,t,n,a){ie=e;var l=0;do{if(Wa&&(Ia=null),Kl=0,Wa=!1,25<=l)throw Error(c(301));if(l+=1,Qe=_e=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}$.H=T0,i=t(n,a)}while(Wa);return i}function w0(){var e=$.H,t=e.useState()[0];return t=typeof t.then=="function"?Jl(t):t,e=e.useState()[0],(_e!==null?_e.memoizedState:null)!==e&&(ie.flags|=1024),t}function oo(){var e=ir!==0;return ir=0,e}function uo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function co(e){if(lr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}lr=!1}Sn=0,Qe=_e=ie=null,Wa=!1,Kl=ir=0,Ia=null}function ft(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qe===null?ie.memoizedState=Qe=e:Qe=Qe.next=e,Qe}function Ye(){if(_e===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=_e.next;var t=Qe===null?ie.memoizedState:Qe.next;if(t!==null)Qe=t,_e=e;else{if(e===null)throw ie.alternate===null?Error(c(467)):Error(c(310));_e=e,e={memoizedState:_e.memoizedState,baseState:_e.baseState,baseQueue:_e.baseQueue,queue:_e.queue,next:null},Qe===null?ie.memoizedState=Qe=e:Qe=Qe.next=e}return Qe}function rr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Jl(e){var t=Kl;return Kl+=1,Ia===null&&(Ia=[]),e=Ef(Ia,e,t),t=ie,(Qe===null?t.memoizedState:Qe.next)===null&&(t=t.alternate,$.H=t===null||t.memoizedState===null?hd:md),e}function sr(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Jl(e);if(e.$$typeof===C)return;if(e.$$typeof===Ne)return nt(e)}throw Error(c(438,String(e)))}function fo(e){var t=null,n=ie.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ie.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=rr(),ie.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=Wt;return t.index++,n}function En(e,t){return typeof t=="function"?t(e):t}function or(e){var t=Ye();return po(t,_e,e)}function po(e,t,n){var a=e.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=n;var l=e.baseQueue,i=a.pending;if(i!==null){if(l!==null){var r=l.next;l.next=i.next,i.next=r}t.baseQueue=l=i,a.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var u=r=null,h=null,M=t,N=!1;do{var R=M.lane&-536870913;if(R!==M.lane?(de&R)===R:(Sn&R)===R){var S=M.revertLane;if(S===0)h!==null&&(h=h.next={lane:0,revertLane:0,gesture:null,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null}),R===ya&&(N=!0);else if((Sn&S)===S){M=M.next,S===ya&&(N=!0);continue}else R={lane:0,revertLane:M.revertLane,gesture:null,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},h===null?(u=h=R,r=i):h=h.next=R,ie.lanes|=S,Jn|=S;R=M.action,Ea&&n(i,R),i=M.hasEagerState?M.eagerState:n(i,R)}else S={lane:R,revertLane:M.revertLane,gesture:M.gesture,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},h===null?(u=h=S,r=i):h=h.next=S,ie.lanes|=R,Jn|=R;M=M.next}while(M!==null&&M!==t);if(h===null?r=i:h.next=u,!zt(i,e.memoizedState)&&(Ze=!0,N&&(n=Ja,n!==null)))throw n;e.memoizedState=i,e.baseState=r,e.baseQueue=h,a.lastRenderedState=i}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function ho(e){var t=Ye(),n=t.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var r=l=l.next;do i=e(i,r.action),r=r.next;while(r!==l);zt(i,t.memoizedState)||(Ze=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,a]}function kf(e,t,n){var a=ie,l=Ye(),i=se;if(i){if(n===void 0)throw Error(c(407));n=n()}else n=t();var r=!zt((_e||l).memoizedState,n);if(r&&(l.memoizedState=n,Ze=!0),l=l.queue,vo(Hf.bind(null,a,l,e),[e]),e=l.getSnapshot!==t||r||Qe!==null&&(Qe.memoizedState.tag&1)!==0,Pa(e?9:8,{destroy:void 0},Uf.bind(null,a,l,n,t),null),e){if(a.flags|=2048,Ce===null)throw Error(c(349));i||(Sn&127)!==0||Df(a,t,n)}return n}function Df(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ie.updateQueue,t===null?(t=rr(),ie.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Uf(e,t,n,a){t.value=n,t.getSnapshot=a,qf(t)&&Bf(e)}function Hf(e,t,n){return n(function(){qf(t)&&Bf(e)})}function qf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!zt(e,n)}catch{return!0}}function Bf(e){var t=da(e,2);t!==null&&xt(t,e,2)}function mo(e){var t=ft();if(typeof e=="function"){var n=e;if(e=n(),Ea){Cn(!0);try{n()}finally{Cn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:En,lastRenderedState:e},t}function Lf(e,t,n,a){return e.baseState=n,po(e,_e,typeof a=="function"?a:En)}function S0(e,t,n,a,l){if(fr(e))throw Error(c(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){i.listeners.push(r)}};$.T!==null?n(!0):i.isTransition=!1,a(i),n=t.pending,n===null?(i.next=t.pending=i,Yf(t,i)):(i.next=n.next,t.pending=n.next=i)}}function Yf(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var i=$.T,r={};r.types=i!==null?i.types:null,$.T=r;try{var u=n(l,a),h=$.S;h!==null&&h(r,u),Gf(e,t,u)}catch(M){go(e,t,M)}finally{i!==null&&r.types!==null&&(i.types=r.types),$.T=i}}else try{i=n(l,a),Gf(e,t,i)}catch(M){go(e,t,M)}}function Gf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Vf(e,t,a)},function(a){return go(e,t,a)}):Vf(e,t,n)}function Vf(e,t,n){t.status="fulfilled",t.value=n,Xf(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Yf(e,n)))}function go(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Xf(t),t=t.next;while(t!==a)}e.action=null}function Xf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Qf(e,t){return t}function Zf(e,t){if(se){var n=Ce.formState;if(n!==null){e:{var a=ie;if(se){if(Re){t:{for(var l=Re,i=qt;l.nodeType!==8;){if(!i){l=null;break t}if(l=Lt(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){Re=Lt(l.nextSibling),a=l.data==="F!";break e}}Un(a)}a=!1}a&&(t=n[0])}}return n=ft(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qf,lastRenderedState:t},n.queue=a,n=fd.bind(null,ie,a),a.dispatch=n,a=mo(!1),i=So.bind(null,ie,!1,a.queue),a=ft(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=S0.bind(null,ie,l,i,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function Kf(e){var t=Ye();return Jf(t,_e,e)}function Jf(e,t,n){if(t=po(e,t,Qf)[0],e=or(En)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Jl(t)}catch(r){throw r===Fa?Ii:r}else a=t;t=Ye();var l=t.queue,i=l.dispatch;return n!==t.memoizedState&&(ie.flags|=2048,Pa(9,{destroy:void 0},E0.bind(null,l,n),null)),[a,i,e]}function E0(e,t){e.action=t}function Ff(e){var t=Ye(),n=_e;if(n!==null)return Jf(t,n,e);Ye(),t=t.memoizedState,n=Ye();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Pa(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ie.updateQueue,t===null&&(t=rr(),ie.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function $f(){return Ye().memoizedState}function ur(e,t,n,a){var l=ft();ie.flags|=e,l.memoizedState=Pa(1|t,{destroy:void 0},n,a===void 0?null:a)}function cr(e,t,n,a){var l=Ye();a=a===void 0?null:a;var i=l.memoizedState.inst;_e!==null&&a!==null&&ro(a,_e.memoizedState.deps)?l.memoizedState=Pa(t,i,n,a):(ie.flags|=e,l.memoizedState=Pa(1|t,i,n,a))}function Wf(e,t){ur(8390656,8,e,t)}function vo(e,t){cr(2048,8,e,t)}function A0(e){ie.flags|=4;var t=ie.updateQueue;if(t===null)t=rr(),ie.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function If(e){var t=Ye().memoizedState;return A0({ref:t,nextImpl:e}),function(){if((xe&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}function Pf(e,t){return cr(4,2,e,t)}function ed(e,t){return cr(4,4,e,t)}function td(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function nd(e,t,n){n=n!=null?n.concat([e]):null,cr(4,4,td.bind(null,t,e),n)}function yo(){}function ad(e,t){var n=Ye();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&ro(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function ld(e,t){var n=Ye();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&ro(t,a[1]))return a[0];if(a=e(),Ea){Cn(!0);try{e()}finally{Cn(!1)}}return n.memoizedState=[a,t],a}function bo(e,t,n){return n===void 0||(Sn&1073741824)!==0&&(de&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=hp(),ie.lanes|=e,Jn|=e,n)}function id(e,t,n,a){return zt(n,t)?n:Gn.current!==null?(e=bo(e,n,a),zt(e,t)||(Ze=!0),e):(Sn&106)===0||(Sn&1073741824)!==0&&(de&261930)===0?(Ze=!0,e.memoizedState=n):(e=hp(),ie.lanes|=e,Jn|=e,t)}function rd(e,t,n,a,l){var i=ae.p;ae.p=i!==0&&8>i?i:8;var r=$.T,u={};u.types=r!==null?r.types:null,$.T=u,So(e,!1,t,n);try{var h=l(),M=$.S;if(M!==null&&M(u,h),h!==null&&typeof h=="object"&&typeof h.then=="function"){var N=b0(h,a);Fl(e,t,N,Ct(e))}else Fl(e,t,a,Ct(e))}catch(R){Fl(e,t,{then:function(){},status:"rejected",reason:R},Ct())}finally{ae.p=i,r!==null&&u.types!==null&&(r.types=u.types),$.T=r}}function M0(){}function xo(e,t,n,a){if(e.tag!==5)throw Error(c(476));var l=sd(e).queue;rd(e,l,t,dn,n===null?M0:function(){return od(e),n(a)})}function sd(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:dn,baseState:dn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:En,lastRenderedState:dn},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:En,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function od(e){var t=sd(e);t.next===null&&(t=e.alternate.memoizedState),Fl(e,t.next.queue,{},Ct())}function wo(){return nt(yl)}function ud(){return Ye().memoizedState}function cd(){return Ye().memoizedState}function z0(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Ct();e=Ln(n);var a=Yn(t,e,n);a!==null&&(xt(a,t,n),Vl(a,t,n)),t={cache:Js()},e.payload=t;return}t=t.return}}function j0(e,t,n){var a=Ct();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},fr(e)?dd(t,n):(n=Bs(e,t,n,a),n!==null&&(xt(n,e,a),pd(n,t,a)))}function fd(e,t,n){var a=Ct();Fl(e,t,n,a)}function Fl(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(fr(e))dd(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var r=t.lastRenderedState,u=i(r,n);if(l.hasEagerState=!0,l.eagerState=u,zt(u,r))return Gi(e,t,l,0),Ce===null&&Yi(),!1}catch{}if(n=Bs(e,t,l,a),n!==null)return xt(n,e,a),pd(n,t,a),!0}return!1}function So(e,t,n,a){if(a={lane:2,revertLane:du(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},fr(e)){if(t)throw Error(c(479))}else t=Bs(e,n,a,2),t!==null&&xt(t,e,2)}function fr(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function dd(e,t){Wa=lr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function pd(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,pc(e,n)}}var dr={readContext:nt,use:sr,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe,useEffectEvent:qe},hd={readContext:nt,use:sr,useCallback:function(e,t){return ft().memoizedState=[e,t===void 0?null:t],e},useContext:nt,useEffect:Wf,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ur(4194308,4,td.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ur(4194308,4,e,t)},useInsertionEffect:function(e,t){ur(4,2,e,t)},useMemo:function(e,t){var n=ft();t=t===void 0?null:t;var a=e();if(Ea){Cn(!0);try{e()}finally{Cn(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=ft();if(n!==void 0){var l=n(t);if(Ea){Cn(!0);try{n(t)}finally{Cn(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=j0.bind(null,ie,e),[a.memoizedState,e]},useRef:function(e){var t=ft();return e={current:e},t.memoizedState=e},useState:function(e){e=mo(e);var t=e.queue,n=fd.bind(null,ie,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:yo,useDeferredValue:function(e,t){var n=ft();return bo(n,e,t)},useTransition:function(){var e=mo(!1);return e=rd.bind(null,ie,e.queue,!0,!1),ft().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ie,l=ft();if(se){if(n===void 0)throw Error(c(407));n=n()}else{if(n=t(),Ce===null)throw Error(c(349));(de&127)!==0||Df(a,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,Wf(Hf.bind(null,a,i,e),[e]),a.flags|=2048,Pa(9,{destroy:void 0},Uf.bind(null,a,i,n,t),null),n},useId:function(){var e=ft(),t=Ce.identifierPrefix;if(se){var n=nn,a=tn;n=(a&~(1<<32-At(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=ir++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=x0++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:wo,useFormState:Zf,useActionState:Zf,useOptimistic:function(e){var t=ft();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=So.bind(null,ie,!0,n),n.dispatch=t,[e,t]},useMemoCache:fo,useCacheRefresh:function(){return ft().memoizedState=z0.bind(null,ie)},useEffectEvent:function(e){var t=ft(),n={impl:e};return t.memoizedState=n,function(){if((xe&2)!==0)throw Error(c(440));return n.impl.apply(void 0,arguments)}}},md={readContext:nt,use:sr,useCallback:ad,useContext:nt,useEffect:vo,useImperativeHandle:nd,useInsertionEffect:Pf,useLayoutEffect:ed,useMemo:ld,useReducer:or,useRef:$f,useState:function(){return or(En)},useDebugValue:yo,useDeferredValue:function(e,t){var n=Ye();return id(n,_e.memoizedState,e,t)},useTransition:function(){var e=or(En)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:Jl(e),t]},useSyncExternalStore:kf,useId:ud,useHostTransitionStatus:wo,useFormState:Kf,useActionState:Kf,useOptimistic:function(e,t){var n=Ye();return Lf(n,_e,e,t)},useMemoCache:fo,useCacheRefresh:cd,useEffectEvent:If},T0={readContext:nt,use:sr,useCallback:ad,useContext:nt,useEffect:vo,useImperativeHandle:nd,useInsertionEffect:Pf,useLayoutEffect:ed,useMemo:ld,useReducer:ho,useRef:$f,useState:function(){return ho(En)},useDebugValue:yo,useDeferredValue:function(e,t){var n=Ye();return _e===null?bo(n,e,t):id(n,_e.memoizedState,e,t)},useTransition:function(){var e=ho(En)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:Jl(e),t]},useSyncExternalStore:kf,useId:ud,useHostTransitionStatus:wo,useFormState:Ff,useActionState:Ff,useOptimistic:function(e,t){var n=Ye();return _e!==null?Lf(n,_e,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:fo,useCacheRefresh:cd,useEffectEvent:If};function Eo(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:V({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ao={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Ct(),l=Ln(a);l.payload=t,n!=null&&(l.callback=n),t=Yn(e,l,a),t!==null&&(xt(t,e,a),Vl(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Ct(),l=Ln(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Yn(e,l,a),t!==null&&(xt(t,e,a),Vl(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ct(),a=Ln(n);a.tag=2,t!=null&&(a.callback=t),t=Yn(e,a,n),t!==null&&(xt(t,e,n),Vl(t,e,n))}};function gd(e,t,n,a,l,i,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,r):t.prototype&&t.prototype.isPureReactComponent?!Dl(n,a)||!Dl(l,i):!0}function vd(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Ao.enqueueReplaceState(t,t.state,null)}function Aa(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=V({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function yd(e){Li(e)}function bd(e){console.error(e)}function xd(e){Li(e)}function pr(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function wd(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Mo(e,t,n){return n=Ln(n),n.tag=3,n.payload={element:null},n.callback=function(){pr(e,t)},n}function Sd(e){return e=Ln(e),e.tag=3,e}function Ed(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;e.payload=function(){return l(i)},e.callback=function(){wd(t,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){wd(t,n,a),typeof l!="function"&&(Fn===null?Fn=new Set([this]):Fn.add(this));var u=a.stack;this.componentDidCatch(a.value,{componentStack:u!==null?u:""})})}function _0(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&ga(t,n,l,!0),n=at.current,n!==null){switch(n.tag){case 31:case 13:case 19:return ut===null?kr():n.alternate===null&&Be===0&&(Be=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===Pi?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),uu(e,a,l)),!1;case 22:return n.flags|=65536,a===Pi?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),uu(e,a,l)),!1}throw Error(c(435,n.tag))}return uu(e,a,l),kr(),!1}if(se)return t=at.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==Xs&&(e=Error(c(422),{cause:a}),ql(Dt(e,n)))):(a!==Xs&&(t=Error(c(423),{cause:a}),ql(Dt(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=Dt(a,n),l=Mo(e.stateNode,a,l),eo(e,l),Be!==4&&(Be=2)),!1;var i=Error(c(520),{cause:a});if(i=Dt(i,n),ai===null?ai=[i]:ai.push(i),Be!==4&&(Be=2),t===null)return!0;a=Dt(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=Mo(n.stateNode,a,e),eo(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Fn===null||!Fn.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=Sd(l),Ed(l,e,n,a),eo(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var zo=Error(c(461)),Ze=!1;function Je(e,t,n,a){t.child=e===null?jf(t,null,n,a):Sa(t,e.child,n,a)}function Ad(e,t,n,a,l){n=n.render;var i=t.ref;if("ref"in a){var r={};for(var u in a)u!=="ref"&&(r[u]=a[u])}else r=a;return va(t),a=so(e,t,n,r,i,l),u=oo(),e!==null&&!Ze?(uo(e,t,l),An(e,t,l)):(se&&u&&Zi(t),t.flags|=1,Je(e,t,a,l),t.child)}function Md(e,t,n,a,l){if(e===null){var i=n.type;return typeof i=="function"&&!Ls(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,zd(e,t,i,a,l)):(e=Xi(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!ko(e,l)){var r=i.memoizedProps;if(n=n.compare,n=n!==null?n:Dl,n(r,a)&&e.ref===t.ref)return An(e,t,l)}return t.flags|=1,e=yn(i,a),e.ref=t.ref,e.return=t,t.child=e}function zd(e,t,n,a,l){if(e!==null){var i=e.memoizedProps;if(Dl(i,a)&&e.ref===t.ref)if(Ze=!1,t.pendingProps=a=i,ko(e,l))(e.flags&131072)!==0&&(Ze=!0);else return t.lanes=e.lanes,An(e,t,l)}return jo(e,t,n,a,l)}function jd(e,t,n,a){var l=a.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,t.child=null;return Td(e,t,i,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Wi(t,i!==null?i.cachePool:null),i!==null?Nf(t,i):no(),Cf(t);else return a=t.lanes=536870912,Td(e,t,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(Wi(t,i.cachePool),Nf(t,i),Xn(),t.memoizedState=null):(e!==null&&Wi(t,null),no(),Xn());return Je(e,t,l,n),t.child}function $l(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Td(e,t,n,a,l){var i=$s();return i=i===null?null:{parent:Xe._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&Wi(t,null),no(),Cf(t),e!==null&&ga(e,t,a,!0),t.childLanes=l,null}function hr(e,t){return t=mr({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function _d(e,t,n){return Sa(t,e.child,null,n),e=hr(t,t.pendingProps),e.flags|=2,jt(t),t.memoizedState=null,e}function N0(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(se){if(a.mode==="hidden")return e=hr(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},$l(null,e);if(lo(t),(e=Re)?(e=th(e,qt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:kn!==null?{id:tn,overflow:nn}:null,retryLane:536870912,hydrationErrors:null},n=df(e),n.return=t,t.child=n,We=t,Re=null)):e=null,e===null)throw Un(t);return t.lanes=536870912,null}return hr(t,a)}var i=e.memoizedState;if(i!==null){var r=i.dehydrated;if(lo(t),l)if(t.flags&256)t.flags&=-257,t=_d(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(c(558));else if(Ze||ga(e,t,n,!1),l=(n&e.childLanes)!==0,Ze||l){if(Gn.current===null){if(a=Ce,a!==null&&(r=hc(a,n),r!==0&&r!==i.retryLane))throw i.retryLane=r,da(e,r),xt(a,e,r),zo;kr()}t=_d(e,t,n)}else e=i.treeContext,Re=Lt(r.nextSibling),We=t,se=!0,Dn=null,qt=!1,e!==null&&mf(t,e),t=hr(t,a),t.flags|=134221824;return t}return e=yn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function el(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(c(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function jo(e,t,n,a,l){return va(t),n=so(e,t,n,a,void 0,l),a=oo(),e!==null&&!Ze?(uo(e,t,l),An(e,t,l)):(se&&a&&Zi(t),t.flags|=1,Je(e,t,n,l),t.child)}function Nd(e,t,n,a,l,i){return va(t),t.updateQueue=null,n=Rf(t,a,n,l),Of(e),a=oo(),e!==null&&!Ze?(uo(e,t,i),An(e,t,i)):(se&&a&&Zi(t),t.flags|=1,Je(e,t,n,i),t.child)}function Cd(e,t,n,a,l){if(va(t),t.stateNode===null){var i=Xa,r=n.contextType;typeof r=="object"&&r!==null&&(i=nt(r)),i=new n(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ao,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},Is(t),r=n.contextType,i.context=typeof r=="object"&&r!==null?nt(r):Xa,i.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Eo(t,n,r,a),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(r=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),r!==i.state&&Ao.enqueueReplaceState(i,i.state,null),Ql(t,a,i,l),Xl(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var u=t.memoizedProps,h=Aa(n,u);i.props=h;var M=i.context,N=n.contextType;r=Xa,typeof N=="object"&&N!==null&&(r=nt(N));var R=n.getDerivedStateFromProps;N=typeof R=="function"||typeof i.getSnapshotBeforeUpdate=="function",u=t.pendingProps!==u,N||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u||M!==r)&&vd(t,i,a,r),Bn=!1;var S=t.memoizedState;i.state=S,Ql(t,a,i,l),Xl(),M=t.memoizedState,u||S!==M||Bn?(typeof R=="function"&&(Eo(t,n,R,a),M=t.memoizedState),(h=Bn||gd(t,n,h,a,S,M,r))?(N||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=M),i.props=a,i.state=M,i.context=r,a=h):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,Ps(e,t),r=t.memoizedProps,N=Aa(n,r),i.props=N,R=t.pendingProps,S=i.context,M=n.contextType,h=Xa,typeof M=="object"&&M!==null&&(h=nt(M)),u=n.getDerivedStateFromProps,(M=typeof u=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(r!==R||S!==h)&&vd(t,i,a,h),Bn=!1,S=t.memoizedState,i.state=S,Ql(t,a,i,l),Xl();var T=t.memoizedState;r!==R||S!==T||Bn||e!==null&&e.dependencies!==null&&Fi(e.dependencies)?(typeof u=="function"&&(Eo(t,n,u,a),T=t.memoizedState),(N=Bn||gd(t,n,N,a,S,T,h)||e!==null&&e.dependencies!==null&&Fi(e.dependencies))?(M||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,T,h),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,T,h)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||r===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=T),i.props=a,i.state=T,i.context=h,a=N):(typeof i.componentDidUpdate!="function"||r===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,el(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=Sa(t,e.child,null,l),t.child=Sa(t,null,n,l)):Je(e,t,n,l),t.memoizedState=i.state,e=t.child):e=An(e,t,l),e}function Od(e,t,n,a){return ha(),t.flags|=256,Je(e,t,n,a),t.child}var To={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _o(e){return{baseLanes:e,cachePool:wf()}}function No(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Nt),e}function Rd(e,t,n){var a=t.pendingProps,l=!1,i=(t.flags&128)!==0,r;if((r=i)||(r=e!==null&&e.memoizedState===null?!1:(lt.current&2)!==0),r&&(l=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(se){if(l?Vn(t):Xn(),(e=Re)?(e=th(e,qt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:kn!==null?{id:tn,overflow:nn}:null,retryLane:536870912,hydrationErrors:null},n=df(e),n.return=t,t.child=n,We=t,Re=null)):e=null,e===null)throw Un(t);return _u(e)?t.lanes=32:t.lanes=536870912,null}return i=a.children,a=a.fallback,l?(Xn(),l=t.mode,i=mr({mode:"hidden",children:i},l),a=pa(a,l,n,null),i.return=t,a.return=t,i.sibling=a,t.child=i,a=t.child,a.memoizedState=_o(n),a.childLanes=No(e,r,n),t.memoizedState=To,$l(null,a)):(Vn(t),Co(t,i))}var u=e.memoizedState;if(u!==null){var h=u.dehydrated;if(h!==null)return C0(e,t,i,r,a,h,u,n)}return l?(Xn(),l=a.fallback,i=t.mode,u=e.child,h=u.sibling,a=yn(u,{mode:"hidden",children:a.children}),a.subtreeFlags=u.subtreeFlags&1206910976,h!==null?l=yn(h,l):(l=pa(l,i,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,$l(null,a),a=t.child,l=e.child.memoizedState,l===null?l=_o(n):(i=l.cachePool,i!==null?(u=Xe._currentValue,i=i.parent!==u?{parent:u,pool:u}:i):i=wf(),l={baseLanes:l.baseLanes|n,cachePool:i}),a.memoizedState=l,a.childLanes=No(e,r,n),t.memoizedState=To,$l(e.child,a)):(Vn(t),n=e.child,e=n.sibling,n=yn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Co(e,t){return t=mr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function mr(e,t){return e=gt(22,e,null,t),e.lanes=0,e}function gr(e,t,n){return Sa(t,e.child,null,n),e=Co(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function C0(e,t,n,a,l,i,r,u){if(n)return t.flags&256?(Vn(t),t.flags&=-257,gr(e,t,u)):t.memoizedState!==null?(Xn(),t.child=e.child,t.flags|=128,null):(Xn(),i=l.fallback,r=t.mode,l=mr({mode:"visible",children:l.children},r),i=pa(i,r,u,null),i.flags|=2,l.return=t,i.return=t,l.sibling=i,t.child=l,Sa(t,e.child,null,u),l=t.child,l.memoizedState=_o(u),l.childLanes=No(e,a,u),t.memoizedState=To,$l(null,l));if(Vn(t),_u(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var h=a.dgst;return a=h,a!==""&&(l=Error(c(419)),l.stack="",l.digest=a,ql({value:l,source:null,stack:null})),gr(e,t,u)}if(Ze||ga(e,t,u,!1),a=(u&e.childLanes)!==0,Ze||a){if(Gn.current!==null)return gr(e,t,u);if(a=Ce,a!==null&&(l=hc(a,u),l!==0&&l!==r.retryLane))throw r.retryLane=l,da(e,l),xt(a,e,l),zo;return Tu(i)||kr(),gr(e,t,u)}return Tu(i)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Re=Lt(i.nextSibling),We=t,se=!0,Dn=null,qt=!1,e!==null&&mf(t,e),t=Co(t,l.children),t.flags|=134221824,t)}function kd(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Ji(e.return,t,n)}function Dd(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&ar(n)===null&&(t=e),e=e.sibling}return t}function vr(e,t,n,a,l,i){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:i}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=a,r.tail=n,r.tailMode=l,r.treeForkCount=i)}function Oo(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Ro(e,t,n){var a=t.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var r=lt.current;if(t.flags&128)return Zl(t,r),null;var u=(r&2)!==0;if(u?(r=r&1|2,t.flags|=128):r&=1,Zl(t,r),l==="backwards"&&e!==null?(Oo(e),Je(e,t,a,n),Oo(e)):Je(e,t,a,n),a=se?Hl:0,!u&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&kd(e,n,t);else if(e.tag===19)kd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":n=Dd(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null,Oo(t)),vr(t,!0,l,null,i,a);break;case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&ar(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}vr(t,!0,n,null,i,a);break;case"together":vr(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=Dd(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),vr(t,!1,l,n,i,a)}return t.child}function Ud(e,t,n){var a=t.pendingProps;return Hn(t,t.type,a.value),Je(e,t,a.children,n),t.child}function An(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Jn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ga(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,n=yn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=yn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ko(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Fi(e)))}function O0(e,t,n){switch(t.tag){case 3:Si(t,t.stateNode.containerInfo),Hn(t,Xe,e.memoizedState.cache),ha();break;case 27:case 5:rs(t);break;case 4:Si(t,t.stateNode.containerInfo);break;case 10:Hn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,lo(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Vn(t),t.flags|=128,null;a=ga(e,t,n,!1);var l=t.child.childLanes;return a||(n&l)!==0?Rd(e,t,n):(Vn(t),e=An(e,t,n),e!==null?e.sibling:null)}Vn(t);break;case 19:if(t.flags&128)return Ro(e,t,n);if(l=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(ga(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return Ro(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Zl(t,lt.current),a)break;return null;case 22:return t.lanes=0,jd(e,t,n,t.pendingProps);case 24:Hn(t,Xe,e.memoizedState.cache)}return An(e,t,n)}function Hd(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ze=!0;else{if(!ko(e,n)&&(t.flags&128)===0)return Ze=!1,O0(e,t,n);Ze=(e.flags&131072)!==0}else Ze=!1,se&&(t.flags&1048576)!==0&&hf(t,Hl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=xa(t.elementType),t.type=e,typeof e=="function")Ls(e)?(a=Aa(e,a),t.tag=1,t=Cd(null,t,e,a,n)):(t.tag=0,t=jo(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===B){t.tag=11,t=Ad(null,t,e,a,n);break e}else if(l===ye){t.tag=14,t=Md(null,t,e,a,n);break e}else if(l===Ne){t.tag=10,t.type=e,t=Ud(null,t,n);break e}}throw t=ge(e)||e,Error(c(306,t,""))}}return t;case 0:return jo(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Aa(a,t.pendingProps),Cd(e,t,a,l,n);case 3:e:{if(Si(t,t.stateNode.containerInfo),e===null)throw Error(c(387));a=t.pendingProps;var i=t.memoizedState;l=i.element,Ps(e,t),Ql(t,a,null,n);var r=t.memoizedState;if(a=r.cache,Hn(t,Xe,a),a!==i.cache&&Ks(t,[Xe],n,!0),Xl(),a=r.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Od(e,t,a,n);break e}else if(a!==l){l=Dt(Error(c(424)),t),ql(l),t=Od(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Re=Lt(e.firstChild),We=t,se=!0,Dn=null,qt=!0,n=jf(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(ha(),a===l){t=An(e,t,n);break e}Je(e,t,a,n)}t=t.child}return t;case 26:return el(e,t),e===null?(n=oh(t.type,null,t.pendingProps,null))?t.memoizedState=n:se||(t.stateNode=Yp(t.type,t.pendingProps,_n.current,t)):t.memoizedState=oh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return rs(t),e===null&&se&&(a=t.stateNode=lh(t.type,t.pendingProps,_n.current),We=t,qt=!0,l=Re,In(t.type)?(Nu=l,Re=Lt(a.firstChild)):Re=l),Je(e,t,t.pendingProps.children,n),el(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&se&&((l=a=Re)&&(a=zg(a,t.type,t.pendingProps,qt),a!==null?(t.stateNode=a,We=t,Re=Lt(a.firstChild),qt=!1,l=!0):l=!1),l||Un(t)),rs(t),l=t.type,i=t.pendingProps,r=e!==null?e.memoizedProps:null,a=i.children,wu(l,i)?a=null:r!==null&&wu(l,r)&&(t.flags|=32),t.memoizedState!==null&&(l=so(e,t,w0,null,null,n),yl._currentValue=l),el(e,t),Je(e,t,a,n),t.child;case 6:return e===null&&se&&((e=n=Re)&&(n=jg(n,t.pendingProps,qt),n!==null?(t.stateNode=n,We=t,Re=null,e=!0):e=!1),e||Un(t)),null;case 13:return Rd(e,t,n);case 4:return Si(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Sa(t,null,a,n):Je(e,t,a,n),t.child;case 11:return Ad(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,el(e,t),Je(e,t,a,n),t.child;case 8:return Je(e,t,t.pendingProps.children,n),t.child;case 12:return Je(e,t,t.pendingProps.children,n),t.child;case 10:return Ud(e,t,n);case 9:return l=t.type._context,a=t.pendingProps.children,va(t),l=nt(l),a=a(l),t.flags|=1,Je(e,t,a,n),t.child;case 14:return Md(e,t,t.type,t.pendingProps,n);case 15:return zd(e,t,t.type,t.pendingProps,n);case 19:return Ro(e,t,n);case 31:return N0(e,t,n);case 22:return jd(e,t,n,t.pendingProps);case 24:return va(t),a=nt(Xe),e===null?(l=$s(),l===null&&(l=Ce,i=Js(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),t.memoizedState={parent:a,cache:l},Is(t),Hn(t,Xe,l)):((e.lanes&n)!==0&&(Ps(e,t),Ql(t,null,null,n),Xl()),l=e.memoizedState,i=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Hn(t,Xe,a)):(a=i.cache,Hn(t,Xe,a),a!==l.cache&&Ks(t,[Xe],n,!0))),Je(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:se&&Zi(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:el(e,t),Je(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function Mn(e){e.flags|=4}function Do(e,t,n,a,l){var i;if((i=(e.mode&32)!==0)&&(i=n===null?dh(t,a):dh(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),i){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(yp())e.flags|=8192;else throw wa=Pi,Ws}else e.flags&=-16777217}function qd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ph(t))if(yp())e.flags|=8192;else throw wa=Pi,Ws}function yr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?fc():536870912,e.lanes|=t,il|=t)}function Wl(e,t){if(!se)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function ke(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function R0(e,t,n){var a=t.pendingProps;switch(Vs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ke(t),null;case 1:return ke(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),wn(Xe),Ca(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ka(t)?Mn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Qs())),ke(t),null;case 26:var l=t.type,i=t.memoizedState;return e===null?(Mn(t),i!==null?(ke(t),qd(t,i)):(ke(t),Do(t,l,null,a,n))):i?i!==e.memoizedState?(Mn(t),ke(t),qd(t,i)):(ke(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Mn(t),ke(t),Do(t,l,e,a,n)),null;case 27:if(Ei(t),n=_n.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Mn(t);else{if(!a){if(t.stateNode===null)throw Error(c(166));return ke(t),t.subtreeFlags&=-33554433,null}e=Pt.current,Ka(t)?gf(t):(e=lh(l,a,n),t.stateNode=e,Mn(t))}return ke(t),t.subtreeFlags&=-33554433,null;case 5:if(Ei(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Mn(t);else{if(!a){if(t.stateNode===null)throw Error(c(166));return ke(t),t.subtreeFlags&=-33554433,null}if(i=Pt.current,Ka(t))gf(t);else{var r=oi(_n.current);switch(i){case 1:i=r.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=r.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=r.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=r.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=r.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?r.createElement("select",{is:a.is}):r.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?r.createElement(l,{is:a.is}):r.createElement(l)}}i[tt]=t,i[mt]=a;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)i.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=i;e:switch(rt(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Mn(t)}}return ke(t),t.subtreeFlags&=-33554433,Do(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Mn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(c(166));if(e=_n.current,Ka(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=We,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[tt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Hp(e.nodeValue,n)),e||Un(t,!0)}else e=oi(e).createTextNode(a),e[tt]=t,t.stateNode=e}return ke(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ka(t),n!==null){if(e===null){if(!a)throw Error(c(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[tt]=t}else ha(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ke(t),e=!1}else n=Qs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(jt(t),t):(jt(t),null);if((t.flags&128)!==0)throw Error(c(558))}return ke(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Ka(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(c(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(c(317));l[tt]=t}else ha(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ke(t),l=!1}else l=Qs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(jt(t),t):(jt(t),null)}return jt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yr(t,t.updateQueue),ke(t),null);case 4:return Ca(),e===null&&gu(t.stateNode.containerInfo),t.flags|=67108864,ke(t),null;case 10:return wn(t.type),ke(t),null;case 19:if(io(t),a=t.memoizedState,a===null)return ke(t),null;if(l=(t.flags&128)!==0,i=a.rendering,i===null)if(l)Wl(a,!1);else{if(Be!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=ar(e),i!==null){for(t.flags|=128,Wl(a,!1),e=i.updateQueue,t.updateQueue=e,yr(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ff(n,e),n=n.sibling;return Zl(t,lt.current&1|2),se&&bn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&St()>Nr&&(t.flags|=128,l=!0,Wl(a,!1),t.lanes=4194304)}else{if(!l)if(e=ar(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,yr(t,e),Wl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!se)return ke(t),null}else 2*St()-a.renderingStartTime>Nr&&n!==536870912&&(t.flags|=128,l=!0,Wl(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(e=a.last,e!==null?e.sibling=i:t.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=St(),e.sibling=null,i=lt.current,i=l?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||se?Zl(t,i):(n=i,Oe(at,t),Oe(lt,n),ut===null&&(ut=t)),se&&bn(t,a.treeForkCount),e}return ke(t),null;case 22:case 23:return jt(t),ao(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(ke(t),t.subtreeFlags&6&&(t.flags|=8192)):ke(t),n=t.updateQueue,n!==null&&yr(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&et(ba),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),wn(Xe),ke(t),null;case 25:return null;case 30:return t.flags|=33554432,ke(t),null}throw Error(c(156,t.tag))}function k0(e,t){switch(Vs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return wn(Xe),Ca(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ei(t),null;case 31:if(t.memoizedState!==null){if(jt(t),t.alternate===null)throw Error(c(340));ha()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(jt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));ha()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return io(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ca(),null;case 10:return wn(t.type),null;case 22:case 23:return jt(t),ao(),e!==null&&et(ba),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return wn(Xe),null;case 25:return null;default:return null}}function Bd(e,t){switch(Vs(t),t.tag){case 3:wn(Xe),Ca();break;case 26:case 27:case 5:Ei(t);break;case 4:Ca();break;case 31:t.memoizedState!==null&&jt(t);break;case 13:jt(t);break;case 19:io(t);break;case 10:wn(t.type);break;case 22:case 23:jt(t),ao(),e!==null&&et(ba);break;case 24:wn(Xe)}}function Il(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var i=n.create,r=n.inst;a=i(),r.destroy=a}n=n.next}while(n!==l)}}catch(u){je(t,t.return,u)}}function Qn(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&e)===e){var r=a.inst,u=r.destroy;if(u!==void 0){r.destroy=void 0,l=t;var h=n,M=u;try{M()}catch(N){je(l,h,N)}}}a=a.next}while(a!==i)}}catch(N){je(t,t.return,N)}}function Ld(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{_f(t,n)}catch(a){je(e,e.return,a)}}}function Yd(e,t,n){n.props=Aa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){je(e,t,a)}}function an(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,i=gn(e.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=Jp(i)),a=l.ref;break;case 7:if(e.stateNode===null){var r=new Ot(e);m(e.child,!1,Ag,r,void 0,void 0),e.stateNode=r}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(u){je(e,t,u)}}function it(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){je(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){je(e,t,l)}else n.current=null}function br(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)eh(e.stateNode,t[n])}function Gd(e){for(var t=e.return;t!==null&&(Ho(t)&&eh(e.stateNode,t.stateNode),!Uo(t));)t=t.return}function Pl(e){for(var t=e.return;t!==null&&(Ho(t)&&Mg(e.stateNode,t.stateNode),!Uo(t));)t=t.return}function Uo(e){return e.tag===5||e.tag===3||e.tag===27}function Ho(e){return e&&e.tag===7&&e.stateNode!==null}function qo(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){je(e,e.return,l)}}function Bo(e,t,n){try{var a=e.stateNode;rg(a,e.type,n,t),a[mt]=t}catch(l){je(e,e.return,l)}}function Vd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&In(e.type)||e.tag===4}function Lo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Vd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&In(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Yo(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(l),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=en)),br(e,a),ve=!0;else if(l!==4&&(l===27&&(br(e,a),a=null,In(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Yo(e,t,n,a),e=e.sibling;e!==null;)Yo(e,t,n,a),e=e.sibling}function xr(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?n.insertBefore(l,t):n.appendChild(l),br(e,a),ve=!0;else if(l!==4&&(l===27&&(br(e,a),a=null,In(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(xr(e,t,n,a),e=e.sibling;e!==null;)xr(e,t,n,a),e=e.sibling}function Xd(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);rt(t,a,n),t[tt]=e,t[mt]=n}catch(i){je(e,e.return,i)}}var wr=!1,Tt=null;function Qd(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(wr=!0)}var ln=null;function Zd(){var e=ln;return ln=null,e}var vt=0;function tl(e,t,n,a,l){return vt=0,Kd(e.child,t,n,a,l)}function Kd(e,t,n,a,l){for(var i=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(a!==null){var u=Au(r);a.push(u),u.view&&(i=!0)}else i||Au(r).view&&(i=!0);wr=!0,Zp(r,vt===0?t:t+"_"+vt,n),vt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||Kd(e.child,t,n,a,l)&&(i=!0));e=e.sibling}return i}function rn(e,t){for(;e!==null;)e.tag===5?Kp(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||rn(e.child,t)),e=e.sibling}function Sr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Sr(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(c(544));var n=t.name;t=vn(t.default,t.share),t!=="none"&&(tl(e,n,t,null,!1)||rn(e.child,!1))}e=e.sibling}}function Go(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,l=gn(a,n),i=vn(a.default,n.paired?a.share:a.enter);i!=="none"?tl(e,l,i,null,!1)?(Sr(e),n.paired||t||ul(e,a.onEnter)):rn(e.child,!1):Sr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Go(e,t),e=e.sibling;else Sr(e)}function Vo(e){if(Tt!==null&&Tt.size!==0){var t=Tt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=t.get(a);if(l!==void 0){var i=vn(n.default,n.share);if(i!=="none"&&(tl(e,a,i,null,!1)?(i=e.stateNode,l.paired=i,i.paired=l,ul(e,n.onShare)):rn(e.child,!1)),t.delete(a),t.size===0)break}}}Vo(e)}e=e.sibling}}}function Xo(e){if(e.tag===30){var t=e.memoizedProps,n=gn(t,e.stateNode),a=Tt!==null?Tt.get(n):void 0,l=vn(t.default,a!==void 0?t.share:t.exit);l!=="none"&&(tl(e,n,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,Tt.delete(n),ul(e,t.onShare)):ul(e,t.onExit):rn(e.child,!1)),Tt!==null&&Vo(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Xo(e),e=e.sibling;else Tt!==null&&Vo(e)}function Jd(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=gn(t,e.stateNode);t=vn(t.default,t.update),e.flags&=-5,t!=="none"&&tl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Jd(e);e=e.sibling}}function Qo(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,rn(e.child,!1))}Qo(e)}e=e.sibling}}function Er(e){if(e.tag===30)e.stateNode.paired=null,rn(e.child,!1),Qo(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Er(e),e=e.sibling;else Qo(e)}function Fd(e){for(e=e.child;e!==null;)e.tag===30?rn(e.child,!1):(e.subtreeFlags&33554432)!==0&&Fd(e),e=e.sibling}function Zo(e,t,n,a,l,i,r){for(var u=!1;t!==null;){if(t.tag===5){var h=t.stateNode;if(i!==null&&vt<i.length){var M=i[vt],N=Au(h);(M.view||N.view)&&(u=!0);var R;if(R=(e.flags&4)===0)if(N.clip)R=!0;else{R=M.rect;var S=N.rect;R=R.y!==S.y||R.x!==S.x||R.height!==S.height||R.width!==S.width}R&&(e.flags|=4),N.abs?N=!M.abs:(M=M.rect,N=N.rect,N=M.height!==N.height||M.width!==N.width),N&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Zp(h,vt===0?n:n+"_"+vt,l),u&&(e.flags&4)!==0||(ln===null&&(ln=[]),ln.push(h,vt===0?a:a+"_"+vt,t.memoizedProps)),vt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Zo(e,t.child,n,a,l,i,r)&&(u=!0));t=t.sibling}return u}function $d(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,l=gn(n,a),i=vn(n.default,n.update),r;r=e.memoizedState,e.memoizedState=null,a=e;var u=e.child;vt=0,l=Zo(a,u,l,l,i,r,!1),(e.flags&4)!==0&&l&&ul(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&$d(e);e=e.sibling}}var Ie=!1,Ee=!1,sn=!1,Ko=!1,Wd=typeof WeakSet=="function"?WeakSet:Set,Pe=null,on=!1,ei=!1,Ar=!1,Jo=!1;function D0(e,t,n){if(e=e.containerInfo,bu=bl,e=ef(e),Rs(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var i=l.anchorOffset,r=l.focusNode;l=l.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var u=0,h=-1,M=-1,N=0,R=0,S=e,T=null;t:for(;;){for(var H;S!==a||i!==0&&S.nodeType!==3||(h=u+i),S!==r||l!==0&&S.nodeType!==3||(M=u+l),S.nodeType===3&&(u+=S.nodeValue.length),(H=S.firstChild)!==null;)T=S,S=H;for(;;){if(S===e)break t;if(T===a&&++N===i&&(h=u),T===r&&++R===l&&(M=u),(H=S.nextSibling)!==null)break;S=T,T=S.parentNode}S=H}a=h===-1||M===-1?null:{start:h,end:M}}else a=null}a=a||{start:0,end:0}}else a=null;for(xu={focusedElem:e,selectionRange:a},bl=!1,n=(n&335544064)===n,Pe=t,t=n?9270:1024;Pe!==null;){if(e=Pe,n&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)n&&Xo(a[i]);if(e.alternate===null&&(e.flags&2)!==0)n&&Qd(e),Mr(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Xo(a),Mr(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Qd(e),Mr(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,Pe=a):(n&&Jd(e),Mr(n))}}Tt=null}function Mr(e){for(;Pe!==null;){var t=Pe,n=e,a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var i=t.stateNode;try{var r=Aa(t.type,l);n=i.getSnapshotBeforeUpdate(r,a),i.__reactInternalSnapshotBeforeUpdate=n}catch(u){je(t,t.return,u)}}break;case 3:if((l&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)ju(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":ju(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=gn(a.memoizedProps,a.stateNode),l=t.memoizedProps,l=vn(l.default,l.update),l!=="none"&&tl(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(c(163))}if(a=t.sibling,a!==null){a.return=t.return,Pe=a;break}Pe=t.return}}function Id(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:un(e,n),a&4&&Il(5,n);break;case 1:if(un(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){je(n,n.return,r)}else{var l=Aa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){je(n,n.return,r)}}a&64&&Ld(n),a&512&&an(n,n.return);break;case 3:if(un(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{_f(e,t)}catch(r){je(n,n.return,r)}}break;case 27:t===null&&a&4&&Xd(n);case 26:case 5:un(e,n),t===null&&a&4&&qo(n),a&512&&an(n,n.return);break;case 12:un(e,n);break;case 31:un(e,n),a&4&&np(e,n);break;case 13:un(e,n),a&4&&ap(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=K0.bind(null,n),Tg(e,n))));break;case 22:if(a=n.memoizedState!==null||Ie,!a){var i=t!==null&&t.memoizedState!==null||Ee;t=Ie,l=Ee,Ie=a,(Ee=i)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Kt(e,n,a)):un(e,n),Ie=t,Ee=l}break;case 30:un(e,n),a&512&&an(n,n.return);break;case 7:a&512&&an(n,n.return);default:un(e,n)}}function Fo(e,t){for(e=e.child;e!==null;)Pd(e,t),e=e.sibling}function Pd(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,i=e.memoizedProps.style,r=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(h){je(e,e.return,h)}$o(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ve=!0}catch(h){je(e,e.return,h)}break;case 18:try{var u=e.stateNode;t?Qp(u,!0):Qp(e.stateNode,!1)}catch(h){je(e,e.return,h)}break;case 22:case 23:e.memoizedState===null&&Fo(e,t);break;default:Fo(e,t)}}function $o(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:Pd(n,a);break e;case 22:n.memoizedState===null&&$o(n,a);break e;default:$o(n,a)}}e=e.sibling}}function ep(e){var t=e.alternate;t!==null&&(e.alternate=null,ep(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ni(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var De=null,yt=!1;function Qt(e,t,n){for(n=n.child;n!==null;)tp(e,t,n),n=n.sibling}function tp(e,t,n){if(Et&&typeof Et.onCommitFiberUnmount=="function")try{Et.onCommitFiberUnmount(El,n)}catch{}switch(n.tag){case 26:Ee||it(n,t),Qt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ee&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ee||it(n,t),Pl(n);var a=De,l=yt;In(n.type)&&(De=n.stateNode,yt=!1),Qt(e,t,n),ih(n.stateNode,n.type,n.memoizedProps),De=a,yt=l;break;case 5:Ee||it(n,t),Pl(n);case 6:if(n.tag===6&&Pl(n),a=De,l=yt,De=null,Qt(e,t,n),De=a,yt=l,De!==null)if(yt)try{(De.nodeType===9?De.body:De.nodeName==="HTML"?De.ownerDocument.body:De).removeChild(n.stateNode),ve=!0}catch(i){je(n,t,i)}else try{De.removeChild(n.stateNode),ve=!0}catch(i){je(n,t,i)}break;case 18:De!==null&&(yt?(e=De,Xp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),xl(e)):Xp(De,n.stateNode));break;case 4:a=De,l=yt,De=n.stateNode.containerInfo,yt=!0,Qt(e,t,n),De=a,yt=l;break;case 0:case 11:case 14:case 15:Qn(2,n,t),Ee||Qn(4,n,t),Qt(e,t,n);break;case 1:Ee||(it(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Yd(n,t,a)),Qt(e,t,n);break;case 21:Qt(e,t,n);break;case 22:Ee=(a=Ee)||n.memoizedState!==null,Qt(e,t,n),Ee=a;break;case 30:it(n,t),Qt(e,t,n);break;case 7:Ee||it(n,t),Qt(e,t,n);break;default:Qt(e,t,n)}}function np(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{xl(e)}catch(n){je(t,t.return,n)}}}function ap(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{xl(e)}catch(n){je(t,t.return,n)}}function U0(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Wd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Wd),t;default:throw Error(c(435,e.tag))}}function zr(e,t){var n=U0(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=J0.bind(null,e,a);a.then(l,l)}})}function dt(e,t,n){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l],r=e,u=t,h=u;e:for(;h!==null;){switch(h.tag){case 27:if(In(h.type)){De=h.stateNode,yt=!1;break e}break;case 5:De=h.stateNode,yt=!1;break e;case 3:case 4:De=h.stateNode.containerInfo,yt=!0;break e}h=h.return}if(De===null)throw Error(c(160));tp(r,u,i),De=null,yt=!1,r=i.alternate,r!==null&&(r.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)lp(t,e,n),t=t.sibling}var Zt=null;function lp(e,t,n){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var r=a[i];r.ref.impl=r.nextImpl}dt(t,e,n),pt(e),l&4&&(Qn(3,e,e.return),Il(3,e),Qn(5,e,e.return));break;case 1:dt(t,e,n),pt(e),l&512&&(Ee||a===null||it(a,a.return)),l&64&&Ie&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(i=Zt,dt(t,e,n),pt(e),l&512&&(Ee||a===null||it(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(Ie)e.stateNode=Yp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,l=i.ownerDocument||i;t:switch(t){case"title":a=l.getElementsByTagName("title")[0],(!a||a[zl]||a[tt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(t),l.head.insertBefore(a,l.querySelector("head > title"))),rt(a,t,n),a[tt]=e,$e(a),t=a;break e;case"link":if(i=fh("link","href",l).get(t+(n.href||""))){for(r=0;r<i.length;r++)if(a=i[r],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(r,1);break t}}a=l.createElement(t),rt(a,t,n),l.head.appendChild(a);break;case"meta":if(i=fh("meta","content",l).get(t+(n.content||""))){for(r=0;r<i.length;r++)if(a=i[r],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(r,1);break t}}a=l.createElement(t),rt(a,t,n),l.head.appendChild(a);break;default:throw Error(c(468,t))}a[tt]=e,$e(a),t=a}e.stateNode=t}else Ie||ku(i,e.type,e.stateNode);else e.stateNode=ch(i,n,e.memoizedProps);else l!==n?(l===null?(t=a.stateNode,t===null||Ee||t.parentNode.removeChild(t)):l.count--,n===null?Ie||ku(i,e.type,e.stateNode):ch(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Bo(e,e.memoizedProps,a.memoizedProps);break;case 27:dt(t,e,n),pt(e),l&512&&(Ee||a===null||it(a,a.return)),a!==null&&l&4&&Bo(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=sn,sn=!1,dt(t,e,n),sn=i,pt(e),l&512&&(Ee||a===null||it(a,a.return)),e.flags&32){t=e.stateNode;try{Ha(t,""),ve=!0}catch(N){je(e,e.return,N)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,Bo(e,t,a!==null?a.memoizedProps:t)),l&1024&&(Ko=!0);break;case 6:if(dt(t,e,n),pt(e),l&4){if(e.stateNode===null)throw Error(c(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ve=!0}catch(N){je(e,e.return,N)}}break;case 3:if(ve=!1,Yr=null,i=Zt,Zt=ui(t.containerInfo),dt(t,e,n),Zt=i,pt(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{xl(t.containerInfo)}catch(N){je(e,e.return,N)}Ko&&(Ko=!1,ip(e)),ve=!1;break;case 4:l=sn,sn=Ie,a=Ac(),i=Zt,Zt=ui(e.stateNode.containerInfo),dt(t,e,n),pt(e),Zt=i,ve&&ei&&(Ar=!0),ve=a,sn=l;break;case 12:dt(t,e,n),pt(e);break;case 31:dt(t,e,n),pt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,zr(e,t)));break;case 13:dt(t,e,n),pt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(_r=St()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,zr(e,t)));break;case 22:i=e.memoizedState!==null,r=a!==null&&a.memoizedState!==null;var u=Ie,h=Ee,M=sn;Ie=u||i,sn=M||i,Ee=h||r,dt(t,e,n),Ee=h,sn=M,Ie=u,pt(e),l&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||a===null||r||Ie||Ee||(t=r||Ee,n=Ie,a=Ee,Ie=i||Ie,Ee=t,Zn(e,2),Ie=n,Ee=a),!i&&sn||Fo(e,i)),l&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,zr(e,n))));break;case 19:dt(t,e,n),pt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,zr(e,t)));break;case 30:l&512&&(Ee||a===null||it(a,a.return)),l=Ac(),i=ei,r=(n&335544064)===n,u=e.memoizedProps,ei=r&&vn(u.default,u.update)!=="none",dt(t,e,n),pt(e),r&&a!==null&&ve&&(e.flags|=4),ei=i,ve=l;break;case 21:break;case 7:l&512&&(Ee||a===null||it(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:dt(t,e,n),pt(e)}}function pt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Vd(a)){n=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(Ho(l)){var i=l.stateNode;a===null?a=[i]:a.push(i)}if(Uo(l))break;l=l.return}var r=a;if(n==null)throw Error(c(160));switch(n.tag){case 27:var u=n.stateNode,h=Lo(e);xr(e,h,u,r);break;case 5:var M=n.stateNode;n.flags&32&&(Ha(M,""),n.flags&=-33);var N=Lo(e);xr(e,N,M,r);break;case 3:case 4:var R=n.stateNode.containerInfo,S=Lo(e);Yo(e,S,R,r);break;default:throw Error(c(161))}}catch(T){je(e,e.return,T)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ip(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ip(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,bl=!0,t.reset(),bl=!1),e=e.sibling}}function nl(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)rp(t,e),t=t.sibling;else $d(t)}function rp(e,t){var n=e.alternate;if(n===null)Go(e,!1);else switch(e.tag){case 3:if(Jo=on=!1,Zd(),nl(t,e),!on&&!Ar){if(e=ln,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var l=e[a+1];Kp(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Jo=!0}ln=null;break;case 5:nl(t,e);break;case 4:a=on,on=!1,nl(t,e),on&&(Ar=!0),on=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Go(e,!1):nl(t,e));break;case 30:a=on,l=Zd(),on=!1,nl(t,e),on&&(e.flags|=4);var i=e.memoizedProps,r=e.stateNode;t=gn(i,r),r=gn(n.memoizedProps,r);var u=vn(i.default,i.update);u==="none"?t=!1:(i=n.memoizedState,n.memoizedState=null,n=e.child,vt=0,t=Zo(e,n,t,r,u,i,!0),vt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ul(e,e.memoizedProps.onUpdate),ln=l):l!==null&&(l.push.apply(l,ln),ln=l),on=(e.flags&32)!==0?!0:a;break;default:nl(t,e)}}function un(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Id(e,t.alternate,t),t=t.sibling}function Zn(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:Qn(4,n,n.return),Zn(n,a);break;case 1:it(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&Yd(n,n.return,l),Zn(n,a);break;case 27:(a&2)!==0&&ih(n.stateNode,n.type,n.memoizedProps);case 5:it(n,n.return),n.tag!==5&&n.tag!==27||Pl(n),Zn(n,a);break;case 6:Pl(n);break;case 26:it(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||Ee||l.parentNode.removeChild(l),Zn(n,a);break;case 22:n.memoizedState===null&&Zn(n,a);break;case 30:it(n,n.return),Zn(n,a);break;case 7:it(n,n.return);default:Zn(n,a)}e=e.sibling}}function Kt(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,l=e,i=t,r=i.flags,u=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:Kt(l,i,n),Il(4,i);break;case 1:if(Kt(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(N){je(a,a.return,N)}if(a=i,l=a.updateQueue,l!==null){var h=a.stateNode;try{var M=l.shared.hiddenCallbacks;if(M!==null)for(l.shared.hiddenCallbacks=null,l=0;l<M.length;l++)Tf(M[l],h)}catch(N){je(a,a.return,N)}}u&&r&64&&Ld(i),an(i,i.return);break;case 27:(n&2)!==0&&Xd(i);case 5:i.tag!==5&&i.tag!==27||Gd(i),Kt(l,i,n),u&&a===null&&r&4&&qo(i),an(i,i.return);break;case 6:Gd(i);break;case 26:h=i.stateNode,i.memoizedState!==null||h===null||Ie||ku(ui(h.ownerDocument),i.type,h),Kt(l,i,n),u&&a===null&&r&4&&qo(i),an(i,i.return);break;case 12:Kt(l,i,n);break;case 31:Kt(l,i,n),u&&r&4&&np(l,i);break;case 13:Kt(l,i,n),u&&r&4&&ap(l,i);break;case 22:i.memoizedState===null&&Kt(l,i,n),an(i,i.return);break;case 30:Kt(l,i,n),an(i,i.return);break;case 7:an(i,i.return);default:Kt(l,i,n)}t=t.sibling}}function Wo(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Bl(n))}function Io(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bl(e))}function Bt(e,t,n,a){var l=(n&335544064)===n;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)sp(e,t,n,a),t=t.sibling;else l&&Fd(t)}function sp(e,t,n,a){var l=(n&335544064)===n;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Er(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Bt(e,t,n,a),i&2048&&Il(9,t);break;case 1:Bt(e,t,n,a);break;case 3:Bt(e,t,n,a),l&&Jo&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&Bl(i)));break;case 12:if(i&2048){Bt(e,t,n,a),i=t.stateNode;try{var r=t.memoizedProps,u=r.id,h=r.onPostCommit;typeof h=="function"&&h(u,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(M){je(t,t.return,M)}}else Bt(e,t,n,a);break;case 31:Bt(e,t,n,a);break;case 13:Bt(e,t,n,a);break;case 23:break;case 22:r=t.stateNode,u=t.alternate,t.memoizedState!==null?(l&&u!==null&&u.memoizedState===null&&Er(u),r._visibility&2?Bt(e,t,n,a):ti(e,t)):(l&&u!==null&&u.memoizedState!==null&&Er(t),r._visibility&2?Bt(e,t,n,a):(r._visibility|=2,al(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Wo(u,t);break;case 24:Bt(e,t,n,a),i&2048&&Io(t.alternate,t);break;case 30:l&&(i=t.alternate,i!==null&&(rn(i.child,!0),rn(t.child,!0))),Bt(e,t,n,a);break;default:Bt(e,t,n,a)}}function al(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,r=t,u=n,h=a,M=r.flags;switch(r.tag){case 0:case 11:case 15:al(i,r,u,h,l),Il(8,r);break;case 23:break;case 22:var N=r.stateNode;r.memoizedState!==null?N._visibility&2?al(i,r,u,h,l):ti(i,r):(N._visibility|=2,al(i,r,u,h,l)),l&&M&2048&&Wo(r.alternate,r);break;case 24:al(i,r,u,h,l),l&&M&2048&&Io(r.alternate,r);break;default:al(i,r,u,h,l)}t=t.sibling}}function ti(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:ti(n,a),l&2048&&Wo(a.alternate,a);break;case 24:ti(n,a),l&2048&&Io(a.alternate,a);break;default:ti(n,a)}t=t.sibling}}var Ma=8192;function za(e,t,n){if(e.subtreeFlags&Ma)for(e=e.child;e!==null;)op(e,t,n),e=e.sibling}function op(e,t,n){switch(e.tag){case 26:za(e,t,n),e.flags&Ma&&(e.memoizedState!==null?Gg(n,Zt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&mh(n,e)));break;case 5:za(e,t,n),e.flags&Ma&&(e=e.stateNode,(t&335544128)===t&&mh(n,e));break;case 3:case 4:var a=Zt;Zt=ui(e.stateNode.containerInfo),za(e,t,n),Zt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Ma,Ma=16777216,za(e,t,n),Ma=a):za(e,t,n));break;case 30:if((e.flags&Ma)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,Tt===null&&(Tt=new Map),Tt.set(a,l)}za(e,t,n);break;default:za(e,t,n)}}function up(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ni(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Pe=a,fp(a,e)}up(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)cp(e),e=e.sibling}function cp(e){switch(e.tag){case 0:case 11:case 15:ni(e),e.flags&2048&&Qn(9,e,e.return);break;case 3:ni(e);break;case 12:ni(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,jr(e)):ni(e);break;default:ni(e)}}function jr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Pe=a,fp(a,e)}up(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Qn(8,t,t.return),jr(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,jr(t));break;default:jr(t)}e=e.sibling}}function fp(e,t){for(;Pe!==null;){var n=Pe;switch(n.tag){case 0:case 11:case 15:Qn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Bl(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Pe=a;else e:for(n=e;Pe!==null;){a=Pe;var l=a.sibling,i=a.return;if(ep(a),a===n){Pe=null;break e}if(l!==null){l.return=i,Pe=l;break e}Pe=i}}}var H0={getCacheForType:function(e){var t=nt(Xe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return nt(Xe).controller.signal}},q0=typeof WeakMap=="function"?WeakMap:Map,xe=0,Ce=null,oe=null,de=0,ze=0,_t=null,Kn=!1,ll=!1,Po=!1,zn=0,Be=0,Jn=0,ja=0,Tr=0,Nt=0,il=0,ai=null,bt=null,eu=!1,_r=0,dp=0,Nr=1/0,Cr=null,Fn=null,Ue=0,Jt=null,Ta=null,cn=0,tu=0,nu=null,pp=null,rl=null,sl=null,ol=null,li=0,Or=null;function Ct(){return(xe&2)!==0&&de!==0?de&-de:$.T!==null?du():mc()}function hp(){if(Nt===0)if((de&536870912)===0||se){var e=zi;zi<<=1,(zi&3932160)===0&&(zi=262144),Nt=e}else Nt=536870912;return e=at.current,e!==null&&(e.flags|=32),Nt}function ul(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=Jp(gn(e.memoizedProps,n))),sl===null&&(sl=[]),sl.push(t.bind(null,a))}}function xt(e,t,n){(e===Ce&&(ze===2||ze===9)||e.cancelPendingCommit!==null)&&(cl(e,0),$n(e,de,Nt,!1)),Ml(e,n),((xe&2)===0||e!==Ce)&&(e===Ce&&((xe&2)===0&&(ja|=n),Be===4&&$n(e,de,Nt,!1)),fn(e))}function mp(e,t,n){if((xe&6)!==0)throw Error(c(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Al(e,t),l=a?Y0(e,t):lu(e,t,!0),i=a;do{if(l===0){ll&&!a&&$n(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!B0(n)){l=lu(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var u=e;l=ai;var h=u.current.memoizedState.isDehydrated;if(h&&(cl(u,r).flags|=256),r=lu(u,r,!1),r!==2&&r!==6){if(Po&&!h){u.errorRecoveryDisabledLanes|=i,ja|=i,l=4;break e}i=bt,bt=l,i!==null&&(bt===null?bt=i:bt.push.apply(bt,i))}l=r}if(i=!1,l!==2)continue}}if(l===1){cl(e,0),$n(e,t,0,!0);break}e:{switch(a=e,i=l,i){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:$n(a,t,Nt,!Kn);break e;case 2:bt=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(l=_r+300-St(),10<l)){if($n(a,t,Nt,!Kn),Ti(a,0,!0)!==0)break e;cn=t,a.timeoutHandle=Eu(gp.bind(null,a,n,bt,Cr,eu,t,Nt,ja,il,Kn,i,"Throttled",-0,0),l);break e}gp(a,n,bt,Cr,eu,t,Nt,ja,il,Kn,i,null,-0,0)}}break}while(!0);fn(e)}function gp(e,t,n,a,l,i,r,u,h,M,N,R,S,T){e.timeoutHandle=-1;var H=t.subtreeFlags,J=(i&335544064)===i;if(R=null,(J||H&8192||(H&16785408)===16785408)&&(R={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:en},Tt=null,op(t,i,R),J&&(H=R,J=e.containerInfo,J=(J.nodeType===9?J:J.ownerDocument).__reactViewTransition,J!=null&&(H.count++,H.waitingForViewTransition=!0,H=di.bind(H),J.finished.then(H,H))),H=(i&62914560)===i?_r-St():(i&4194048)===i?dp-St():0,H=Vg(R,H),H!==null)){cn=i,e.cancelPendingCommit=H(Ap.bind(null,e,t,i,n,a,l,r,u,h,M,N,R,null,S,T)),$n(e,i,r,!M);return}Ap(e,t,i,n,a,l,r,u,h,M,N,R)}function B0(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!zt(i(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function $n(e,t,n,a){t=cc(e,t),t&=~Tr,t&=~ja,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var i=31-At(l),r=1<<i;a[i]=-1,l&=~r}n!==0&&dc(e,n,t)}function Rr(){return(xe&6)===0?(ii(0),!1):!0}function au(){if(oe!==null){if(ze===0)var e=oe.return;else e=oe,xn=ma=null,co(e),$a=null,Gl=0,e=oe;for(;e!==null;)Bd(e.alternate,e),e=e.return;oe=null}}function cl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ug(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),cn=0,au(),Ce=e,oe=n=yn(e.current,null),de=t,ze=0,_t=null,Kn=!1,ll=Al(e,t),Po=!1,il=Nt=Tr=ja=Jn=Be=0,bt=ai=null,eu=!1,zn=cc(e,t),Yi(),n}function vp(e,t){ie=null,$.H=dr,t===Fa||t===Ii?(t=Af(),ze=3):t===Ws?(t=Af(),ze=4):ze=t===zo?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,_t=t,oe===null&&(Be=1,pr(e,Dt(t,e.current)))}function yp(){var e=at.current;return e===null?!0:(de&4194048)===de?ut===null:(de&62914560)===de||(de&536870912)!==0?e===ut:!1}function bp(){var e=$.H;return $.H=dr,e===null?dr:e}function xp(){var e=$.A;return $.A=H0,e}function kr(){Be=4,Kn||(de&4194048)!==de&&at.current!==null||(ll=!0),(Jn&134217727)===0&&(ja&134217727)===0||Ce===null||$n(Ce,de,Nt,!1)}function lu(e,t,n){var a=xe;xe|=2;var l=bp(),i=xp();(Ce!==e||de!==t)&&(Cr=null,cl(e,t)),t=!1;var r=Be;e:do try{if(ze!==0&&oe!==null){var u=oe,h=_t;switch(ze){case 8:au(),r=6;break e;case 3:case 2:case 9:case 6:at.current===null&&(t=!0);var M=ze;if(ze=0,_t=null,fl(e,u,h,M),n&&ll){r=0;break e}break;default:M=ze,ze=0,_t=null,fl(e,u,h,M)}}L0(),r=Be;break}catch(N){vp(e,N)}while(!0);return t&&e.shellSuspendCounter++,xn=ma=null,xe=a,$.H=l,$.A=i,oe===null&&(Ce=null,de=0,Yi()),r}function L0(){for(;oe!==null;)wp(oe)}function Y0(e,t){var n=xe;xe|=2;var a=bp(),l=xp();Ce!==e||de!==t?(Cr=null,Nr=St()+500,cl(e,t)):ll=Al(e,t);e:do try{if(ze!==0&&oe!==null){t=oe;var i=_t;t:switch(ze){case 1:ze=0,_t=null,fl(e,t,i,1);break;case 2:case 9:if(Sf(i)){ze=0,_t=null,Sp(t);break}t=function(){ze!==2&&ze!==9||Ce!==e||(ze=7),fn(e)},i.then(t,t);break e;case 3:ze=7;break e;case 4:ze=5;break e;case 7:Sf(i)?(ze=0,_t=null,Sp(t)):(ze=0,_t=null,fl(e,t,i,7));break;case 5:var r=null;switch(oe.tag){case 26:r=oe.memoizedState;case 5:case 27:var u=oe;if(r?ph(r):u.stateNode.complete){ze=0,_t=null;var h=u.sibling;if(h!==null)oe=h;else{var M=u.return;M!==null?(oe=M,Dr(M)):oe=null}break t}}ze=0,_t=null,fl(e,t,i,5);break;case 6:ze=0,_t=null,fl(e,t,i,6);break;case 8:au(),Be=6;break e;default:throw Error(c(462))}}G0();break}catch(N){vp(e,N)}while(!0);return xn=ma=null,$.H=a,$.A=l,xe=n,oe!==null?0:(Ce=null,de=0,Yi(),Be)}function G0(){for(;oe!==null&&!im();)wp(oe)}function wp(e){var t=Hd(e.alternate,e,zn);e.memoizedProps=e.pendingProps,t===null?Dr(e):oe=t}function Sp(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Nd(n,t,t.pendingProps,t.type,void 0,de);break;case 11:t=Nd(n,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:co(t);var a=t;a===We&&(se?(Ki(a),a.tag===5&&a.stateNode!=null&&(Re=a.stateNode)):(Ki(a),se=!0));default:Bd(n,t),t=oe=ff(t,zn),t=Hd(n,t,zn)}e.memoizedProps=e.pendingProps,t===null?Dr(e):oe=t}function fl(e,t,n,a){xn=ma=null,co(t),$a=null,Gl=0;var l=t.return;try{if(_0(e,l,t,n,de)){Be=1,pr(e,Dt(n,e.current)),oe=null;return}}catch(i){if(l!==null)throw oe=l,i;Be=1,pr(e,Dt(n,e.current)),oe=null;return}t.flags&32768?(se||a===1?e=!0:ll||(de&536870912)!==0?e=!1:(Kn=e=!0,(a===2||a===9||a===3||a===6)&&(a=at.current,a!==null&&a.tag===13&&(a.flags|=16384))),Ep(t,e)):Dr(t)}function Dr(e){var t=e;do{if((t.flags&32768)!==0){Ep(t,Kn);return}e=t.return;var n=R0(t.alternate,t,zn);if(n!==null){oe=n;return}if(t=t.sibling,t!==null){oe=t;return}oe=t=e}while(t!==null);Be===0&&(Be=5)}function Ep(e,t){do{var n=k0(e.alternate,e);if(n!==null){n.flags&=32767,oe=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){oe=e;return}oe=e=n}while(e!==null);Be=6,oe=null}function Ap(e,t,n,a,l,i,r,u,h,M,N,R){e.cancelPendingCommit=null;do Ur();while(Ue!==0);if((xe&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));e===Ce&&(oe=Ce=null,de=0),Ta=t,Jt=e,cn=n,nu=l,pp=a,V0(e,t,n,r,u,h,R)}}function V0(e,t,n,a,l,i,r){var u=t.lanes|t.childLanes;if(tu=u,u|=qs,mm(e,n,u,a,l,i),sl=null,(n&335544064)===n?(ol=v0(e),a=10262):(ol=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,F0(Ai,function(){return ou(),null})):(e.callbackNode=null,e.callbackPriority=0),wr=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=$.T,$.T=null,l=ae.p,ae.p=2,i=xe,xe|=4;try{D0(e,t,n)}finally{xe=i,ae.p=l,$.T=a}}Ue=1,wr?rl=mg(r,e.containerInfo,ol,iu,ru,Q0,su,ou,X0):(iu(),ru(),su())}function X0(e){if(Ue!==0){var t=Jt.onRecoverableError;t(e,{componentStack:null})}}function Q0(){Ue===3&&(Ue=0,rp(Ta,Jt),Ue=4)}function iu(){if(Ue===1){Ue=0;var e=Jt,t=Ta,n=cn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=$.T,$.T=null;var l=ae.p;ae.p=2;var i=xe;xe|=4;try{ei=Ar=!1,lp(t,e,n),n=xu;var r=ef(e.containerInfo),u=n.focusedElem,h=n.selectionRange;if(r!==u&&u&&u.ownerDocument&&Pc(u.ownerDocument.documentElement,u)){if(h!==null&&Rs(u)){var M=h.start,N=h.end;if(N===void 0&&(N=M),"selectionStart"in u)u.selectionStart=M,u.selectionEnd=Math.min(N,u.value.length);else{var R=u.ownerDocument||document,S=R&&R.defaultView||window;if(S.getSelection){var T=S.getSelection(),H=u.textContent.length,J=Math.min(h.start,H),re=h.end===void 0?J:Math.min(h.end,H);!T.extend&&J>re&&(r=re,re=J,J=r);var A=Ic(u,J),y=Ic(u,re);if(A&&y&&(T.rangeCount!==1||T.anchorNode!==A.node||T.anchorOffset!==A.offset||T.focusNode!==y.node||T.focusOffset!==y.offset)){var j=R.createRange();j.setStart(A.node,A.offset),T.removeAllRanges(),J>re?(T.addRange(j),T.extend(y.node,y.offset)):(j.setEnd(y.node,y.offset),T.addRange(j))}}}}for(R=[],T=u;T=T.parentNode;)T.nodeType===1&&R.push({element:T,left:T.scrollLeft,top:T.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<R.length;u++){var O=R[u];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}bl=!!bu,xu=bu=null}finally{xe=i,ae.p=l,$.T=a}}e.current=t,Ue=2}}function ru(){if(Ue===2){Ue=0;var e=Jt,t=Ta,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=$.T,$.T=null;var a=ae.p;ae.p=2;var l=xe;xe|=4;try{Id(e,t.alternate,t)}finally{xe=l,ae.p=a,$.T=n}}Ue=3}}function su(){if(Ue===4||Ue===3){Ue=0;var e=rl;rl=null,rm();var t=Jt,n=Ta,a=cn,l=pp,i=(a&335544064)===a?10262:10256;if((n.subtreeFlags&i)!==0||(n.flags&i)!==0?Ue=5:(Ue=0,Ta=Jt=null,Mp(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(Fn=null),ms(a),n=n.stateNode,Et&&typeof Et.onCommitFiberRoot=="function")try{Et.onCommitFiberRoot(El,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=$.T,i=ae.p,ae.p=2,$.T=null;try{for(var r=t.onRecoverableError,u=0;u<l.length;u++){var h=l[u];r(h.value,{componentStack:h.stack})}}finally{$.T=n,ae.p=i}}if(l=sl,r=ol,ol=null,l!==null&&(sl=null,r===null&&(r=[]),e!==null))for(h=0;h<l.length;h++)n=(0,l[h])(r),n!==void 0&&e.finished.finally(n);(cn&3)!==0&&Ur(),fn(t),i=t.pendingLanes,(a&261930)!==0&&(i&42)!==0?t===Or?li++:(li=0,Or=t):(li=0,Or=null),ii(0)}}function Mp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Bl(t)))}function Ur(){return rl!==null&&(rl.skipTransition(),rl=null),iu(),ru(),su(),ou()}function ou(){if(Ue!==5)return!1;var e=Jt,t=tu;tu=0;var n=ms(cn),a=$.T,l=ae.p;try{ae.p=32>n?32:n,$.T=null,n=nu,nu=null;var i=Jt,r=cn;if(Ue=0,Ta=Jt=null,cn=0,(xe&6)!==0)throw Error(c(331));var u=xe;if(xe|=4,cp(i.current),sp(i,i.current,r,n),xe=u,ii(0,!1),Et&&typeof Et.onPostCommitFiberRoot=="function")try{Et.onPostCommitFiberRoot(El,i)}catch{}return!0}finally{ae.p=l,$.T=a,Mp(e,t)}}function zp(e,t,n){t=Dt(n,t),t=Mo(e.stateNode,t,2),e=Yn(e,t,2),e!==null&&(Ml(e,2),fn(e))}function je(e,t,n){if(e.tag===3)zp(e,e,n);else for(;t!==null;){if(t.tag===3){zp(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Fn===null||!Fn.has(a))){e=Dt(n,e),n=Sd(2),a=Yn(t,n,2),a!==null&&(Ed(n,a,t,e),Ml(a,2),fn(a));break}}t=t.return}}function uu(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new q0;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Po=!0,l.add(n),e=Z0.bind(null,e,t,n),t.then(e,e))}function Z0(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ce===e&&(de&n)===n&&((Be===4||Be===3&&(de&62914560)===de&&300>St()-_r)&&(xe&2)===0?cl(e,0):Tr|=n,il===de&&(il=0)),fn(e)}function jp(e,t){t===0&&(t=fc()),e=da(e,t),e!==null&&(Ml(e,t),fn(e))}function K0(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),jp(e,n)}function J0(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(c(314))}a!==null&&a.delete(t),jp(e,n)}function F0(e,t){return fs(e,t)}var dl=null,pl=null,cu=!1,Hr=!1,fu=!1,Wn=0;function fn(e){e!==pl&&e.next===null&&(pl===null?dl=pl=e:pl=pl.next=e),Hr=!0,cu||(cu=!0,W0())}function ii(e,t){if(!fu&&Hr){fu=!0;do for(var n=!1,a=dl;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var r=a.suspendedLanes,u=a.pingedLanes;i=(1<<31-At(42|e)+1)-1,i&=l&~(r&~u),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Cp(a,i))}else i=de,i=Ti(a,a===Ce?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||Al(a,i)||(n=!0,Cp(a,i));a=a.next}while(n);fu=!1}}function $0(){Tp()}function Tp(){Hr=cu=!1;var e=0;Wn!==0&&og()&&(e=Wn);for(var t=St(),n=null,a=dl;a!==null;){var l=a.next,i=_p(a,t);i===0?(a.next=null,n===null?dl=l:n.next=l,l===null&&(pl=n)):(n=a,(e!==0||(i&3)!==0)&&(Hr=!0)),a=l}Ue!==0&&Ue!==5||ii(e),Wn!==0&&(Wn=0)}function _p(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var r=31-At(i),u=1<<r,h=l[r];h===-1?((u&n)===0||(u&a)!==0)&&(l[r]=hm(u,t)):h<=t&&(e.expiredLanes|=u),i&=~u}if(t=Ce,n=de,n=Ti(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(ze===2||ze===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&ds(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Al(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&ds(a),ms(n)){case 2:case 8:n=oc;break;case 32:n=Ai;break;case 268435456:n=uc;break;default:n=Ai}return a=Np.bind(null,e),n=fs(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&ds(a),e.callbackPriority=2,e.callbackNode=null,2}function Np(e,t){if(Ue!==0&&Ue!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ur()&&e.callbackNode!==n)return null;var a=de;return a=Ti(e,e===Ce?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(mp(e,a,t),_p(e,St()),e.callbackNode!=null&&e.callbackNode===n?Np.bind(null,e):null)}function Cp(e,t){if(Ur())return null;mp(e,t,!0)}function W0(){cg(function(){(xe&6)!==0?fs(sc,$0):Tp()})}function du(){if(Wn===0){var e=ya;e===0&&(e=Mi,Mi<<=1,(Mi&261888)===0&&(Mi=256)),Wn=e}return Wn}function Op(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ri(e)}function I0(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var i=Op((l[mt]||null).action),r=a.submitter;r&&(t=(t=r[mt]||null)?Op(t.formAction):r.getAttribute("formAction"),t!==null&&(i=t,r=null));var u=new Hi("action","action",null,a,l);e.push({event:u,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Wn!==0){var h=new FormData(l,r);xo(n,{pending:!0,data:h,method:l.method,action:i},null,h)}}else typeof i=="function"&&(u.preventDefault(),h=new FormData(l,r),xo(n,{pending:!0,data:h,method:l.method,action:i},i,h))},currentTarget:l}]})}}for(var pu=0;pu<Hs.length;pu++){var hu=Hs[pu],P0=hu.toLowerCase(),eg=hu[0].toUpperCase()+hu.slice(1);Xt(P0,"on"+eg)}Xt(af,"onAnimationEnd"),Xt(lf,"onAnimationIteration"),Xt(rf,"onAnimationStart"),Xt("dblclick","onDoubleClick"),Xt("focusin","onFocus"),Xt("focusout","onBlur"),Xt(u0,"onTransitionRun"),Xt(c0,"onTransitionStart"),Xt(f0,"onTransitionCancel"),Xt(sf,"onTransitionEnd"),Da("onMouseEnter",["mouseout","mouseover"]),Da("onMouseLeave",["mouseout","mouseover"]),Da("onPointerEnter",["pointerout","pointerover"]),Da("onPointerLeave",["pointerout","pointerover"]),ua("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ua("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ua("onBeforeInput",["compositionend","keypress","textInput","paste"]),ua("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ua("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ua("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ri="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ri));function Rp(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var r=a.length-1;0<=r;r--){var u=a[r],h=u.instance,M=u.currentTarget;if(u=u.listener,h!==i&&l.isPropagationStopped())break e;i=u,l.currentTarget=M;try{i(l)}catch(N){Li(N)}l.currentTarget=null,i=h}else for(r=0;r<a.length;r++){if(u=a[r],h=u.instance,M=u.currentTarget,u=u.listener,h!==i&&l.isPropagationStopped())break e;i=u,l.currentTarget=M;try{i(l)}catch(N){Li(N)}l.currentTarget=null,i=h}}}}function ue(e,t){var n=t[vc];n===void 0&&(n=t[vc]=new Set);var a=e+"__bubble";n.has(a)||(kp(t,e,2,!1),n.add(a))}function mu(e,t,n){var a=0;t&&(a|=4),kp(n,e,a,t)}var qr="_reactListening"+Math.random().toString(36).slice(2);function gu(e){if(!e[qr]){e[qr]=!0,xc.forEach(function(n){n!=="selectionchange"&&(tg.has(n)||mu(n,!1,e),mu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[qr]||(t[qr]=!0,mu("selectionchange",!1,t))}}function kp(e,t,n,a){switch(Eh(t)){case 2:var l=Kg;break;case 8:l=Jg;break;default:l=Uu}n=l.bind(null,t,n,e),l=void 0,!Es||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function vu(e,t,n,a,l){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var u=a.stateNode.containerInfo;if(u===l)break;if(r===4)for(r=a.return;r!==null;){var h=r.tag;if((h===3||h===4)&&r.stateNode.containerInfo===l)return;r=r.return}for(;u!==null;){if(r=oa(u),r===null)return;if(h=r.tag,h===5||h===6||h===26||h===27){a=i=r;continue e}u=u.parentNode}}a=a.return}Rc(function(){var M=i,N=ws(n),R=[];e:{var S=of.get(e);if(S!==void 0){var T=Hi,H=e;switch(e){case"keypress":if(Di(n)===0)break e;case"keydown":case"keyup":T=Bm;break;case"focusin":H="focus",T=js;break;case"focusout":H="blur",T=js;break;case"beforeblur":case"afterblur":T=js;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=Uc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=jm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=Xm;break;case af:case lf:case rf:T=Nm;break;case sf:T=Zm;break;case"scroll":case"scrollend":T=Mm;break;case"wheel":T=Jm;break;case"copy":case"cut":case"paste":T=Om;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=qc;break;case"submit":T=Gm;break;case"toggle":case"beforetoggle":T=$m}var J=(t&4)!==0,re=!J&&(e==="scroll"||e==="scrollend"),A=J?S!==null?S+"Capture":null:S;J=[];for(var y=M,j;y!==null;){var O=y;if(j=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||j===null||A===null||(O=Tl(y,A),O!=null&&J.push(si(y,O,j))),re)break;y=y.return}0<J.length&&(S=new T(S,H,null,n,N),R.push({event:S,listeners:J}))}}if((t&7)===0){e:{if(T=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",T&&n!==xs&&(H=n.relatedTarget||n.fromElement)&&(oa(H)||H[Oa]))break e;(S||T)&&(H=N.window===N?N:(T=N.ownerDocument)?T.defaultView||T.parentWindow:window,S?(T=n.relatedTarget||n.toElement,S=M,T=T?oa(T):null,T!==null&&(re=p(T),J=T.tag,T!==re||J!==5&&J!==27&&J!==6)&&(T=null)):(S=null,T=M),S!==T&&(J=Uc,O="onMouseLeave",A="onMouseEnter",y="mouse",(e==="pointerout"||e==="pointerover")&&(J=qc,O="onPointerLeave",A="onPointerEnter",y="pointer"),re=S==null?H:jl(S),j=T==null?H:jl(T),H=new J(O,y+"leave",S,n,N),H.target=re,H.relatedTarget=j,O=null,oa(N)===M&&(J=new J(A,y+"enter",T,n,N),J.target=j,J.relatedTarget=re,O=J),re=O,J=S&&T?te(S,T,ng):null,S!==null&&Dp(R,H,S,J,!1),T!==null&&re!==null&&Dp(R,re,T,J,!0)))}e:{if(S=M?jl(M):window,T=S.nodeName&&S.nodeName.toLowerCase(),T==="select"||T==="input"&&S.type==="file")var Q=Zc;else if(Xc(S))if(Kc)Q=r0;else{Q=l0;var pe=a0}else T=S.nodeName,!T||T.toLowerCase()!=="input"||S.type!=="checkbox"&&S.type!=="radio"?M&&bs(M.elementType)&&(Q=Zc):Q=i0;if(Q&&(Q=Q(e,M))){Qc(R,Q,n,N);break e}pe&&pe(e,S,M)}switch(pe=M?jl(M):window,e){case"focusin":(Xc(pe)||pe.contentEditable==="true")&&(Ya=pe,ks=M,Ul=null);break;case"focusout":Ul=ks=Ya=null;break;case"mousedown":Ds=!0;break;case"contextmenu":case"mouseup":case"dragend":Ds=!1,tf(R,n,N);break;case"selectionchange":if(o0)break;case"keydown":case"keyup":tf(R,n,N)}var W;if(_s)e:{switch(e){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else La?Gc(e,n)&&(P="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(P="onCompositionStart");P&&(Bc&&n.locale!=="ko"&&(La||P!=="onCompositionStart"?P==="onCompositionEnd"&&La&&(W=kc()):(On=N,As="value"in On?On.value:On.textContent,La=!0)),pe=Br(M,P),0<pe.length&&(P=new Hc(P,e,null,n,N),R.push({event:P,listeners:pe}),W?P.data=W:(W=Vc(n),W!==null&&(P.data=W)))),(W=Im?Pm(e,n):e0(e,n))&&(P=Br(M,"onBeforeInput"),0<P.length&&(pe=new Hc("onBeforeInput","beforeinput",null,n,N),R.push({event:pe,listeners:P}),pe.data=W)),I0(R,e,M,n,N)}Rp(R,t)})}function si(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Br(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Tl(e,n),l!=null&&a.unshift(si(e,l,i)),l=Tl(e,t),l!=null&&a.push(si(e,l,i))),e.tag===3)return a;e=e.return}return[]}function ng(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Dp(e,t,n,a,l){for(var i=t._reactName,r=[];n!==null&&n!==a;){var u=n,h=u.alternate,M=u.stateNode;if(u=u.tag,h!==null&&h===a)break;u!==5&&u!==26&&u!==27||M===null||(h=M,l?(M=Tl(n,i),M!=null&&r.unshift(si(n,M,h))):l||(M=Tl(n,i),M!=null&&r.push(si(n,M,h)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var ag=/\r\n?/g,lg=/\u0000|\uFFFD/g;function Up(e){return(typeof e=="string"?e:""+e).replace(ag,`
`).replace(lg,"")}function Hp(e,t){return t=Up(t),Up(e)===t}function Te(e,t,n,a,l,i){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Ha(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Ha(e,""+a);else return;break;case"className":Oi(e,"class",a);break;case"tabIndex":Oi(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Oi(e,n,a);break;case"style":Cc(e,a,i);return;case"data":if(t!=="object"){Oi(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Ri(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&Te(e,t,"name",l.name,l,null),Te(e,t,"formEncType",l.formEncType,l,null),Te(e,t,"formMethod",l.formMethod,l,null),Te(e,t,"formTarget",l.formTarget,l,null)):(Te(e,t,"encType",l.encType,l,null),Te(e,t,"method",l.method,l,null),Te(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Ri(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=en);return;case"onScroll":a!=null&&ue("scroll",e);return;case"onScrollEnd":a!=null&&ue("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(c(60));i?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Ri(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":ue("beforetoggle",e),ue("toggle",e),Ci(e,"popover",a);break;case"xlinkActuate":hn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":hn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":hn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":hn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":hn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":hn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":hn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":hn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":hn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Ci(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Em.get(n)||n,Ci(e,n,a);else return}ve=!0}function yu(e,t,n,a,l,i){switch(n){case"style":Cc(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(c(60));i?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Ha(e,a);else if(typeof a=="number"||typeof a=="bigint")Ha(e,""+a);else return;break;case"onScroll":a!=null&&ue("scroll",e);return;case"onScrollEnd":a!=null&&ue("scrollend",e);return;case"onClick":a!=null&&(e.onclick=en);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!wc.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),i=n.slice(2,l?n.length-7:void 0),t=e[mt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(i,t,l),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(i,a,l);break e}ve=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):Ci(e,n,a)}return}ve=!0}function rt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ue("error",e),ue("load",e);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var r=n[i];if(r!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:Te(e,t,i,r,n,null)}}l&&Te(e,t,"srcSet",n.srcSet,n,null),a&&Te(e,t,"src",n.src,n,null);return;case"input":ue("invalid",e);var u=i=r=l=null,h=null,M=null;for(a in n)if(n.hasOwnProperty(a)){var N=n[a];if(N!=null)switch(a){case"name":l=N;break;case"type":r=N;break;case"checked":h=N;break;case"defaultChecked":M=N;break;case"value":i=N;break;case"defaultValue":u=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(c(137,t));break;default:Te(e,t,a,N,n,null)}}jc(e,i,u,h,M,r,l,!1);return;case"select":ue("invalid",e),a=r=i=null;for(l in n)if(n.hasOwnProperty(l)&&(u=n[l],u!=null))switch(l){case"value":i=u;break;case"defaultValue":r=u;break;case"multiple":a=u;default:Te(e,t,l,u,n,null)}t=i,n=r,e.multiple=!!a,t!=null?Ua(e,!!a,t,!1):n!=null&&Ua(e,!!a,n,!0);return;case"textarea":ue("invalid",e),i=l=a=null;for(r in n)if(n.hasOwnProperty(r)&&(u=n[r],u!=null))switch(r){case"value":a=u;break;case"defaultValue":l=u;break;case"children":i=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(c(91));break;default:Te(e,t,r,u,n,null)}_c(e,a,l,i);return;case"option":for(h in n)n.hasOwnProperty(h)&&(a=n[h],a!=null)&&(h==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":Te(e,t,h,a,n,null));return;case"dialog":ue("beforetoggle",e),ue("toggle",e),ue("cancel",e),ue("close",e);break;case"iframe":case"object":ue("load",e);break;case"video":case"audio":for(a=0;a<ri.length;a++)ue(ri[a],e);break;case"image":ue("error",e),ue("load",e);break;case"details":ue("toggle",e);break;case"embed":case"source":case"link":ue("error",e),ue("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(M in n)if(n.hasOwnProperty(M)&&(a=n[M],a!=null))switch(M){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:Te(e,t,M,a,n,null)}return;default:if(bs(t)){for(N in n)n.hasOwnProperty(N)&&(a=n[N],a!==void 0&&yu(e,t,N,a,n,void 0));return}}for(u in n)n.hasOwnProperty(u)&&(a=n[u],a!=null&&Te(e,t,u,a,n,null))}var ig={};function rg(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,r=null,u=null,h=null,M=null,N=null;for(T in n){var R=n[T];if(n.hasOwnProperty(T)&&R!=null)switch(T){case"checked":break;case"value":break;case"defaultValue":h=R;default:a.hasOwnProperty(T)||Te(e,t,T,null,a,R)}}for(var S in a){var T=a[S];if(R=n[S],a.hasOwnProperty(S)&&(T!=null||R!=null))switch(S){case"type":T!==R&&(ve=!0),i=T;break;case"name":T!==R&&(ve=!0),l=T;break;case"checked":T!==R&&(ve=!0),M=T;break;case"defaultChecked":T!==R&&(ve=!0),N=T;break;case"value":T!==R&&(ve=!0),r=T;break;case"defaultValue":T!==R&&(ve=!0),u=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(c(137,t));break;default:T!==R&&Te(e,t,S,T,a,R)}}vs(e,r,u,h,M,N,i,l);return;case"select":T=r=u=S=null;for(i in n)if(h=n[i],n.hasOwnProperty(i)&&h!=null)switch(i){case"value":break;case"multiple":T=h;default:a.hasOwnProperty(i)||Te(e,t,i,null,a,h)}for(l in a)if(i=a[l],h=n[l],a.hasOwnProperty(l)&&(i!=null||h!=null))switch(l){case"value":i!==h&&(ve=!0),S=i;break;case"defaultValue":i!==h&&(ve=!0),u=i;break;case"multiple":i!==h&&(ve=!0),r=i;default:i!==h&&Te(e,t,l,i,a,h)}t=u,n=r,a=T,S!=null?Ua(e,!!n,S,!1):!!a!=!!n&&(t!=null?Ua(e,!!n,t,!0):Ua(e,!!n,n?[]:"",!1));return;case"textarea":T=S=null;for(u in n)if(l=n[u],n.hasOwnProperty(u)&&l!=null&&!a.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:Te(e,t,u,null,a,l)}for(r in a)if(l=a[r],i=n[r],a.hasOwnProperty(r)&&(l!=null||i!=null))switch(r){case"value":l!==i&&(ve=!0),S=l;break;case"defaultValue":l!==i&&(ve=!0),T=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(c(91));break;default:l!==i&&Te(e,t,r,l,a,i)}Tc(e,S,T);return;case"option":for(var H in n)S=n[H],n.hasOwnProperty(H)&&S!=null&&!a.hasOwnProperty(H)&&(H==="selected"?e.selected=!1:Te(e,t,H,null,a,S));for(h in a)S=a[h],T=n[h],a.hasOwnProperty(h)&&S!==T&&(S!=null||T!=null)&&(h==="selected"?(S!==T&&(ve=!0),e.selected=S&&typeof S!="function"&&typeof S!="symbol"):Te(e,t,h,S,a,T));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var J in n)S=n[J],n.hasOwnProperty(J)&&S!=null&&!a.hasOwnProperty(J)&&Te(e,t,J,null,a,S);for(M in a)if(S=a[M],T=n[M],a.hasOwnProperty(M)&&S!==T&&(S!=null||T!=null))switch(M){case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(c(137,t));break;default:Te(e,t,M,S,a,T)}return;default:if(bs(t)){for(var re in n)S=n[re],n.hasOwnProperty(re)&&S!==void 0&&!a.hasOwnProperty(re)&&yu(e,t,re,void 0,a,S);for(N in a)S=a[N],T=n[N],!a.hasOwnProperty(N)||S===T||S===void 0&&T===void 0||yu(e,t,N,S,a,T);return}}for(var A in n)S=n[A],n.hasOwnProperty(A)&&S!=null&&!a.hasOwnProperty(A)&&Te(e,t,A,null,a,S);for(R in a)S=a[R],T=n[R],!a.hasOwnProperty(R)||S===T||S==null&&T==null||Te(e,t,R,S,a,T)}function qp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function sg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],i=l.transferSize,r=l.initiatorType,u=l.duration;if(i&&u&&qp(r)){for(r=0,u=l.responseEnd,a+=1;a<n.length;a++){var h=n[a],M=h.startTime;if(M>u)break;var N=h.transferSize,R=h.initiatorType;N&&qp(R)&&(h=h.responseEnd,r+=N*(h<u?1:(u-M)/(h-M)))}if(--a,t+=8*(i+r)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var bu=null,xu=null;function oi(e){return e.nodeType===9?e:e.ownerDocument}function Bp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Yp(e,t,n,a){return n=oi(n).createElement(e),n[tt]=a,n[mt]=t,rt(n,e,t),$e(n),n}function wu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Su=null;function og(){var e=window.event;return e&&e.type==="popstate"?e===Su?!1:(Su=e,!0):(Su=null,!1)}var Eu=typeof setTimeout=="function"?setTimeout:void 0,ug=typeof clearTimeout=="function"?clearTimeout:void 0,Gp=typeof Promise=="function"?Promise:void 0,Vp=typeof requestAnimationFrame=="function"?requestAnimationFrame:Eu,cg=typeof queueMicrotask=="function"?queueMicrotask:typeof Gp<"u"?function(e){return Gp.resolve(null).then(e).catch(fg)}:Eu;function fg(e){setTimeout(function(){throw e})}function In(e){return e==="head"}function Xp(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),xl(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Cu(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Cu(n);for(var i=n.firstChild;i;){var r=i.nextSibling,u=i.nodeName;i[zl]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=r}}else n==="body"&&Cu(e.ownerDocument.body);n=l}while(n);xl(t)}function Qp(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function Zp(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var l=a=0;l<t.length;l++){var i=t[l];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Kp(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function dg(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Au(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return dg(t,n,e)}function pg(e){return e.documentElement.clientHeight}function hg(e){this.addEventListener("load",e),this.addEventListener("error",e)}function mg(e,t,n,a,l,i,r,u,h){var M=t.nodeType===9?t:t.ownerDocument;try{var N=M.startViewTransition({update:function(){var S=M.defaultView,T=S.navigation&&S.navigation.transition,H=M.fonts.status;a();var J=[];if(H==="loaded"&&(pg(M),M.fonts.status==="loading"&&J.push(M.fonts.ready)),H=J.length,e!==null)for(var re=e.suspenseyImages,A=0,y=0;y<re.length;y++){var j=re[y];if(!j.complete){var O=j.getBoundingClientRect();if(0<O.bottom&&0<O.right&&O.top<S.innerHeight&&O.left<S.innerWidth){if(A+=hh(j),A>Gr){J.length=H;break}j=new Promise(hg.bind(j)),J.push(j)}}}if(0<J.length)return S=Promise.race([Promise.all(J),new Promise(function(Q){return setTimeout(Q,500)})]).then(l,l),(T?Promise.allSettled([T.finished,S]):S).then(i,i);if(l(),T)return T.finished.then(i,i);i()},types:n});M.__reactViewTransition=N;var R=[];return N.ready.then(function(){for(var S=M.documentElement.getAnimations({subtree:!0}),T=0;T<S.length;T++){var H=S[T],J=H.effect,re=J.pseudoElement;if(re!=null&&re.startsWith("::view-transition")){R.push(H),H=J.getKeyframes();for(var A=re=void 0,y=!0,j=0;j<H.length;j++){var O=H[j],Q=O.width;if(re===void 0)re=Q;else if(re!==Q){y=!1;break}if(Q=O.height,A===void 0)A=Q;else if(A!==Q){y=!1;break}delete O.width,delete O.height,O.transform==="none"&&delete O.transform}y&&re!==void 0&&A!==void 0&&(J.setKeyframes(H),y=getComputedStyle(J.target,J.pseudoElement),y.width!==re||y.height!==A)&&(y=H[0],y.width=re,y.height=A,y=H[H.length-1],y.width=re,y.height=A,J.setKeyframes(H))}}r()},function(S){M.__reactViewTransition===N&&(M.__reactViewTransition=null);try{typeof S=="object"&&S!==null&&S.name==="InvalidStateError"&&(S.message==="View transition was skipped because document visibility state is hidden."||S.message==="Skipping view transition because document visibility state has become hidden."||S.message==="Skipping view transition because viewport size changed."||S.message==="Transition was aborted because of invalid state")&&(S=null),S!==null&&h(S)}finally{a(),l(),r()}}),N.finished.finally(function(){for(var S=0;S<R.length;S++)R[S].cancel();M.__reactViewTransition===N&&(M.__reactViewTransition=null),u()}),N}catch{return a(),l(),r(),null}}function _a(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}_a.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:V({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},_a.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var i=n[l].effect;i!==null&&i.target===e&&i.pseudoElement===t&&a.push(n[l])}return a},_a.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Jp(e){return{name:e,group:new _a("group",e),imagePair:new _a("image-pair",e),old:new _a("old",e),new:new _a("new",e)}}function Ot(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ot.prototype.addEventListener=function(e,t,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if($p(i,e,t,n)===-1){var r=this,u=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(u=function(h){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,h):t.handleEvent(h)}),a!==null&&(l=r.removeEventListener.bind(r,e,t,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=hl(n),i.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:u,cleanup:l}),m(this._fragmentFiber.child,!1,gg,e,u,a)}this._eventListeners=i}};function gg(e,t,n,a){return G(e).addEventListener(t,n,a),!1}Ot.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=$p(a,e,t,n),t!==-1)){var l=a[t];n=l.attachedListener;var i=l.cleanup;l=hl(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,vg,e,n,l),a.splice(t,1),i!==null&&i()}};function vg(e,t,n,a){return G(e).removeEventListener(t,n,a),!1}function hl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Fp(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function $p(e,t,n,a){if(e.length===0)return-1;a=Fp(a);for(var l=0;l<e.length;l++){var i=e[l];if(i.type===t&&i.listener===n&&Fp(i.optionsOrUseCapture)===a)return l}return-1}Ot.prototype.dispatchEvent=function(e){var t=E(this._fragmentFiber);if(t===null)return!0;t=G(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var i=n[l];a.addEventListener(i.type,i.attachedListener,hl(i.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(l=0;l<n.length;l++)i=n[l],a.removeEventListener(i.type,i.attachedListener,hl(i.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)},Ot.prototype.focus=function(e){m(this._fragmentFiber.child,!0,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6?!1:(e=G(e),_g(e,t))}Ot.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,Mu,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Wp(t[n],e);n--);};function Mu(e,t){return t.push(e),!1}Ot.prototype.blur=function(){var e=E(this._fragmentFiber);e!==null&&(e=G(e),e=oi(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,yg,e,void 0,void 0))};function yg(e,t){return e.tag===6?!1:(e=G(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ot.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,bg,e,void 0,void 0)};function bg(e,t){return e.tag===6||(e=G(e),t.observe(e)),!1}Ot.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,xg,e,void 0,void 0);for(var n=t=0;n<Ft.length;n++){var a=Ft[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Ft[t++]=a}Ft.length=t}};function xg(e,t){return e.tag===6||(e=G(e),t.unobserve(e)),!1}var Ft=[],zu=!1;function wg(e,t,n){Ft.push({fragmentInstance:e,observer:t,instance:n}),zu||(zu=!0,Ng(function(){zu=!1;var a=Ft;Ft=[];for(var l=0;l<a.length;l++){var i=a[l];i.observer.unobserve(i.instance)}}))}Ot.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,Sg,e,void 0,void 0),e};function Sg(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=G(e),t.push.apply(t,e.getClientRects());return!1}Ot.prototype.getRootNode=function(e){var t=E(this._fragmentFiber);return t===null?this:G(t).getRootNode(e)},Ot.prototype.compareDocumentPosition=function(e){var t=E(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,Mu,n,void 0,void 0);var a=G(t);if(n.length===0){if(n=a,k(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var l=a=n.compareDocumentPosition(e);return n===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Y(t)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=G(n).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=G(n[0]),l=G(n[n.length-1]);var i=k(this._fragmentFiber)?t.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),u=l.compareDocumentPosition(e),h=r&Node.DOCUMENT_POSITION_CONTAINED_BY||u&Node.DOCUMENT_POSITION_CONTAINED_BY;return u=a&&i&&r&Node.DOCUMENT_POSITION_FOLLOWING&&u&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||i&&l===e||h||u?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!i&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Eg(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Eg(e,t,n,a,l){var i=oa(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){n=!0;break e}i=i.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;e:{for(i=t,t=E(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===n)&&(t=te(n,i,U),t===null?t=!1:(m(t,!0,we,i,n),i=q,q=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===a)&&(t=te(a,i,U),t===null?t=!1:(m(t,!0,Se,i,a),i=q,ee=q=null,t=i!==null)),t):!1}function Ip(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ot.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(c(566));var t=[];m(this._fragmentFiber.child,!1,Mu,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=Y(this._fragmentFiber);if(a=n?a[1]||a[0]||E(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=G(a),Ip(e,n);return}if(a=G(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var l=t[a];l.tag===6?(l=G(l),Ip(l,n)):G(l).scrollIntoView(e),a+=n?-1:1}};function Ag(e,t){return e=G(e),Pp(e,t),!1}function Pp(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function eh(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.addEventListener(l.type,l.attachedListener,hl(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){for(var r=0,u=0;u<Ft.length;u++){var h=Ft[u];(h.fragmentInstance!==t||h.observer!==i||h.instance!==e)&&(Ft[r++]=h)}Ft.length=r,i.observe(e)}),Pp(e,t))}function Mg(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.removeEventListener(l.type,l.attachedListener,hl(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?wg(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function ju(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ju(n),Ni(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function zg(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[zl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Lt(e.nextSibling),e===null)break}return null}function jg(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Lt(e.nextSibling),e===null))return null;return e}function th(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Lt(e.nextSibling),e===null))return null;return e}function Tu(e){return e.data==="$?"||e.data==="$~"}function _u(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Tg(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Lt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Nu=null;function nh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Lt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function ah(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function _g(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function Ng(e){Vp(function(){Vp(function(t){return e(t)})})}function lh(e,t,n){switch(t=oi(n),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function ih(e,t,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&Te(e,t,a,null,ig,l)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===en&&(e.onclick=null),Ni(e)}function Cu(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ni(e)}var Yt=new Map,rh=new Set;function ui(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var jn=ae.d;ae.d={f:Cg,r:Og,D:Rg,C:kg,L:Dg,m:Ug,X:qg,S:Hg,M:Bg};function Cg(){var e=jn.f(),t=Rr();return e||t}function Og(e){var t=Ra(e);t!==null&&t.tag===5&&t.type==="form"?od(t):jn.r(e)}var ml=typeof document>"u"?null:document;function sh(e,t,n){var a=ml;if(a&&typeof t=="string"&&t){var l=Rt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),rh.has(l)||(rh.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),rt(t,"link",e),$e(t),a.head.appendChild(t)))}}function Rg(e){jn.D(e),sh("dns-prefetch",e,null)}function kg(e,t){jn.C(e,t),sh("preconnect",e,t)}function Dg(e,t,n){jn.L(e,t,n);var a=ml;if(a&&e&&t){var l='link[rel="preload"][as="'+Rt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+Rt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+Rt(n.imageSizes)+'"]')):l+='[href="'+Rt(e)+'"]';var i=l;switch(t){case"style":i=gl(e);break;case"script":i=vl(e)}if(!(Yt.has(i)||(e=V({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Yt.set(i,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(ci(i))||t==="script"&&a.querySelector(fi(i))))){var r=a.createElement("link");rt(r,"link",e),t==="style"&&(r[_i]=!0,r.onload=r.onerror=function(){bc(r)}),$e(r),a.head.appendChild(r)}}}function Ug(e,t){jn.m(e,t);var n=ml;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+Rt(a)+'"][href="'+Rt(e)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=vl(e)}if(!Yt.has(i)&&(e=V({rel:"modulepreload",href:e},t),Yt.set(i,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(fi(i)))return}a=n.createElement("link"),rt(a,"link",e),$e(a),n.head.appendChild(a)}}}function Hg(e,t,n){jn.S(e,t,n);var a=ml;if(a&&e){var l=ka(a).hoistableStyles,i=gl(e);t=t||"default";var r=l.get(i);if(!r){var u={loading:0,preload:null};if(r=a.querySelector(ci(i)))u.loading=5;else{e=V({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Yt.get(i))&&Ou(e,n);var h=r=a.createElement("link");$e(h),rt(h,"link",e),h._p=new Promise(function(M,N){h.onload=M,h.onerror=N}),h.addEventListener("load",function(){u.loading|=1}),h.addEventListener("error",function(){u.loading|=2}),u.loading|=4,Lr(r,t,a)}r={type:"stylesheet",instance:r,count:1,state:u},l.set(i,r)}}}function qg(e,t){jn.X(e,t);var n=ml;if(n&&e){var a=ka(n).hoistableScripts,l=vl(e),i=a.get(l);i||(i=n.querySelector(fi(l)),i||(e=V({src:e,async:!0},t),(t=Yt.get(l))&&Ru(e,t),i=n.createElement("script"),$e(i),rt(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Bg(e,t){jn.M(e,t);var n=ml;if(n&&e){var a=ka(n).hoistableScripts,l=vl(e),i=a.get(l);i||(i=n.querySelector(fi(l)),i||(e=V({src:e,async:!0,type:"module"},t),(t=Yt.get(l))&&Ru(e,t),i=n.createElement("script"),$e(i),rt(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function oh(e,t,n,a){var l=(l=_n.current)?ui(l):null;if(!l)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=gl(n.href),t=ka(l).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=gl(n.href);var i=ka(l).hoistableStyles,r=i.get(e);if(r||(l=l.ownerDocument||l,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,r),(i=l.querySelector(ci(e)))?i._p||(r.instance=i,r.state.loading=5):(i=Yt.get(e),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Yt.set(e,i)),Lg(l,e,i,r.state))),t&&a===null)throw Error(c(528,""));return r}if(t&&a!==null)throw Error(c(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=vl(n),t=ka(l).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function gl(e){return'href="'+Rt(e)+'"'}function ci(e){return'link[rel="stylesheet"]['+e+"]"}function uh(e){return V({},e,{"data-precedence":e.precedence,precedence:null})}function Lg(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[_i]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[_i]=!0,t.onload=t.onerror=bc.bind(null,t),rt(t,"link",n),$e(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function vl(e){return'[src="'+Rt(e)+'"]'}function fi(e){return"script[async]"+e}function ch(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Rt(n.href)+'"]');if(a)return t.instance=a,$e(a),a;var l=V({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),$e(a),rt(a,"style",l),Lr(a,n.precedence,e),t.instance=a;case"stylesheet":l=gl(n.href);var i=e.querySelector(ci(l));if(i)return t.state.loading|=4,t.instance=i,$e(i),i;a=uh(n),(l=Yt.get(l))&&Ou(a,l),i=(e.ownerDocument||e).createElement("link"),$e(i);var r=i;return r._p=new Promise(function(u,h){r.onload=u,r.onerror=h}),rt(i,"link",a),t.state.loading|=4,Lr(i,n.precedence,e),t.instance=i;case"script":return i=vl(n.src),(l=e.querySelector(fi(i)))?(t.instance=l,$e(l),l):(a=n,(l=Yt.get(i))&&(a=V({},n),Ru(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),$e(l),rt(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Lr(a,n.precedence,e));return t.instance}function Lr(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,r=0;r<a.length;r++){var u=a[r];if(u.dataset.precedence===t)i=u;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Ou(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Ru(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Yr=null;function fh(e,t,n){if(Yr===null){var a=new Map,l=Yr=new Map;l.set(n,a)}else l=Yr,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var i=n[l];if(!(i[zl]||i[tt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var r=i.getAttribute(t)||"";r=e+r;var u=a.get(r);u?u.push(i):a.set(r,[i])}}return a}function ku(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Yg(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function dh(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function ph(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function hh(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function mh(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=hh(t),e.suspenseyImages.push(t)),e=Xg.bind(e),t.decode().then(e,e))}function Gg(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=gl(a.href),i=t.querySelector(ci(l));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=di.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=i,$e(i);return}i=t.ownerDocument||t,a=uh(a),(l=Yt.get(l))&&Ou(a,l),i=i.createElement("link"),$e(i);var r=i;r._p=new Promise(function(u,h){r.onload=u,r.onerror=h}),rt(i,"link",a),n.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=di.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Gr=0;function Vg(e,t){return e.stylesheets&&e.count===0&&Xr(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&Xr(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Gr===0&&(Gr=62500*sg());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xr(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Gr?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function gh(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Xr(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function di(){this.count--,gh(this)}function Xg(){this.imgCount--,gh(this)}var Vr=null;function Xr(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Vr=new Map,t.forEach(Qg,e),Vr=null,di.call(e))}function Qg(e,t){if(!(t.state.loading&4)){var n=Vr.get(e);if(n)var a=n.get(null);else{n=new Map,Vr.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var r=l[i];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),a=r)}a&&n.set(null,a)}l=t.instance,r=l.getAttribute("data-precedence"),i=n.get(r)||a,i===a&&n.set(null,l),n.set(r,l),this.count++,a=di.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var yl={$$typeof:Ne,Provider:null,Consumer:null,_currentValue:dn,_currentValue2:dn,_threadCount:0};function Zg(e,t,n,a,l,i,r,u,h){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ps(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ps(0),this.hiddenUpdates=ps(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.transitionTypes=null,this.incompleteTransitions=new Map}function vh(e,t,n,a,l,i,r,u,h,M,N,R){return e=new Zg(e,t,n,r,h,M,N,R,u),t=1,i===!0&&(t|=24),i=gt(3,null,null,t),e.current=i,i.stateNode=e,t=Js(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:t},Is(i),e}function yh(e){return e?(e=Xa,e):Xa}function bh(e,t,n,a,l,i){l=yh(l),a.context===null?a.context=l:a.pendingContext=l,a=Ln(t),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=Yn(e,a,t),n!==null&&(xt(n,e,t),Vl(n,e,t))}function xh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Du(e,t){xh(e,t),(e=e.alternate)&&xh(e,t)}function wh(e){if(e.tag===13||e.tag===31){var t=da(e,67108864);t!==null&&xt(t,e,67108864),Du(e,67108864)}}function Sh(e){if(e.tag===13||e.tag===31){var t=Ct();t=hs(t);var n=da(e,t);n!==null&&xt(n,e,t),Du(e,t)}}var bl=!0;function Kg(e,t,n,a){var l=$.T;$.T=null;var i=ae.p;try{ae.p=2,Uu(e,t,n,a)}finally{ae.p=i,$.T=l}}function Jg(e,t,n,a){var l=$.T;$.T=null;var i=ae.p;try{ae.p=8,Uu(e,t,n,a)}finally{ae.p=i,$.T=l}}function Uu(e,t,n,a){if(bl){var l=Hu(a);if(l===null)vu(e,t,a,Qr,n),Ah(e,a);else if($g(l,e,t,n,a))a.stopPropagation();else if(Ah(e,a),t&4&&-1<Fg.indexOf(e)){for(;l!==null;){var i=Ra(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var r=sa(i.pendingLanes);if(r!==0){var u=i;for(u.pendingLanes|=2,u.entangledLanes|=2;r;){var h=1<<31-At(r);u.entanglements[1]|=h,r&=~h}fn(i),(xe&6)===0&&(Nr=St()+500,ii(0))}}break;case 31:case 13:u=da(i,2),u!==null&&xt(u,i,2),Rr(),Du(i,2)}if(i=Hu(a),i===null&&vu(e,t,a,Qr,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else vu(e,t,a,null,n)}}function Hu(e){return e=ws(e),qu(e)}var Qr=null;function qu(e){if(Qr=null,e=oa(e),e!==null){var t=p(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=g(t),e!==null)return e;e=null}else if(n===31){if(e=v(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Qr=e,null}function Eh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(sm()){case sc:return 2;case oc:return 8;case Ai:case om:return 32;case uc:return 268435456;default:return 32}default:return 32}}var Bu=!1,Pn=null,ea=null,ta=null,pi=new Map,hi=new Map,na=[],Fg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ah(e,t){switch(e){case"focusin":case"focusout":Pn=null;break;case"dragenter":case"dragleave":ea=null;break;case"mouseover":case"mouseout":ta=null;break;case"pointerover":case"pointerout":pi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":hi.delete(t.pointerId)}}function mi(e,t,n,a,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Ra(t),t!==null&&wh(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function $g(e,t,n,a,l){switch(t){case"focusin":return Pn=mi(Pn,e,t,n,a,l),!0;case"dragenter":return ea=mi(ea,e,t,n,a,l),!0;case"mouseover":return ta=mi(ta,e,t,n,a,l),!0;case"pointerover":var i=l.pointerId;return pi.set(i,mi(pi.get(i)||null,e,t,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,hi.set(i,mi(hi.get(i)||null,e,t,n,a,l)),!0}return!1}function Mh(e){var t=oa(e.target);if(t!==null){var n=p(t);if(n!==null){if(t=n.tag,t===13){if(t=g(n),t!==null){e.blockedOn=t,gc(e.priority,function(){Sh(n)});return}}else if(t===31){if(t=v(n),t!==null){e.blockedOn=t,gc(e.priority,function(){Sh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Zr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Hu(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);xs=a,n.target.dispatchEvent(a),xs=null}else return t=Ra(n),t!==null&&wh(t),e.blockedOn=n,!1;t.shift()}return!0}function zh(e,t,n){Zr(e)&&n.delete(t)}function Wg(){Bu=!1,Pn!==null&&Zr(Pn)&&(Pn=null),ea!==null&&Zr(ea)&&(ea=null),ta!==null&&Zr(ta)&&(ta=null),pi.forEach(zh),hi.forEach(zh)}function Kr(e,t){e.blockedOn===t&&(e.blockedOn=null,Bu||(Bu=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Wg)))}var Jr=null;function jh(e){Jr!==e&&(Jr=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Jr===e&&(Jr=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(qu(a||n)===null)continue;break}var i=Ra(n);i!==null&&(e.splice(t,3),t-=3,xo(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function xl(e){function t(h){return Kr(h,e)}Pn!==null&&Kr(Pn,e),ea!==null&&Kr(ea,e),ta!==null&&Kr(ta,e),pi.forEach(t),hi.forEach(t);for(var n=0;n<na.length;n++){var a=na[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<na.length&&(n=na[0],n.blockedOn===null);)Mh(n),n.blockedOn===null&&na.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],r=l[mt]||null;if(typeof i=="function")r||jh(n);else if(r){var u=null;if(i&&i.hasAttribute("formAction")){if(l=i,r=i[mt]||null)u=r.formAction;else if(qu(l)!==null)continue}else u=r.action;typeof u=="function"?n[a+1]=u:(n.splice(a,3),a-=3),jh(n)}}}function Th(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(r){return l=r})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Lu(e){this._internalRoot=e}Fr.prototype.render=Lu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var n=t.current,a=Ct();bh(n,a,e,t,null,null)},Fr.prototype.unmount=Lu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;bh(e.current,2,null,e,null,null),Rr(),t[Oa]=null}};function Fr(e){this._internalRoot=e}Fr.prototype.unstable_scheduleHydration=function(e){if(e){var t=mc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<na.length&&t!==0&&t<na[n].priority;n++);na.splice(n,0,e),n===0&&Mh(e)}};var _h=f.version;if(_h!=="19.3.1")throw Error(c(527,_h,"19.3.1"));ae.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=z(t),e=e!==null?w(e):null,e=e===null?null:e.stateNode,e};var Ig={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $r=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$r.isDisabled&&$r.supportsFiber)try{El=$r.inject(Ig),Et=$r}catch{}}return vi.createRoot=function(e,t){if(!d(e))throw Error(c(299));var n=!1,a="",l=yd,i=bd,r=xd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=vh(e,1,!1,null,null,n,a,null,l,i,r,Th),e[Oa]=t.current,gu(e),new Lu(t)},vi.hydrateRoot=function(e,t,n){if(!d(e))throw Error(c(299));var a=!1,l="",i=yd,r=bd,u=xd,h=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(u=n.onRecoverableError),n.formState!==void 0&&(h=n.formState)),t=vh(e,1,!0,t,n??null,a,l,h,i,r,u,Th),t.context=yh(null),n=t.current,a=Ct(),a=hs(a),l=Ln(a),l.callback=null,Yn(n,l,a),n=a,t.current.lanes=n,Ml(t,n),fn(t),e[Oa]=t.current,gu(e),new Fr(t)},vi.version="19.3.1",vi}var Bh;function ov(){if(Bh)return Vu.exports;Bh=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(f){console.error(f)}}return o(),Vu.exports=sv(),Vu.exports}var uv=ov();const cv=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),fv=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(f,b,c)=>c?c.toUpperCase():b.toLowerCase()),Lh=o=>{const f=fv(o);return f.charAt(0).toUpperCase()+f.slice(1)},Kh=(...o)=>o.filter((f,b,c)=>!!f&&f.trim()!==""&&c.indexOf(f)===b).join(" ").trim(),dv=o=>{for(const f in o)if(f.startsWith("aria-")||f==="role"||f==="title")return!0};var pv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const hv=D.forwardRef(({color:o="currentColor",size:f=24,strokeWidth:b=2,absoluteStrokeWidth:c,className:d="",children:p,iconNode:g,...v},_)=>D.createElement("svg",{ref:_,...pv,width:f,height:f,stroke:o,strokeWidth:c?Number(b)*24/Number(f):b,className:Kh("lucide",d),...!p&&!dv(v)&&{"aria-hidden":"true"},...v},[...g.map(([z,w])=>D.createElement(z,w)),...Array.isArray(p)?p:[p]]));const ne=(o,f)=>{const b=D.forwardRef(({className:c,...d},p)=>D.createElement(hv,{ref:p,iconNode:f,className:Kh(`lucide-${cv(Lh(o))}`,`lucide-${o}`,c),...d}));return b.displayName=Lh(o),b};const mv=[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]],gv=ne("arrow-down-to-line",mv);const vv=[["path",{d:"m3 16 4 4 4-4",key:"1co6wj"}],["path",{d:"M7 20V4",key:"1yoxec"}],["path",{d:"M11 4h10",key:"1w87gc"}],["path",{d:"M11 8h7",key:"djye34"}],["path",{d:"M11 12h4",key:"q8tih4"}]],yv=ne("arrow-down-wide-narrow",vv);const bv=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],xv=ne("arrow-right",bv);const wv=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Pr=ne("arrow-up-right",wv);const Sv=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],Ev=ne("arrow-up",Sv);const Av=[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]],Iu=ne("bookmark",Av);const Mv=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],zv=ne("box",Mv);const jv=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Tv=ne("camera",jv);const _v=[["path",{d:"M5 21v-6",key:"1hz6c0"}],["path",{d:"M12 21V3",key:"1lcnhd"}],["path",{d:"M19 21V9",key:"unv183"}]],Nv=ne("chart-no-axes-column",_v);const Cv=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],bi=ne("check",Cv);const Ov=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Rv=ne("chevron-down",Ov);const kv=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Jh=ne("chevron-left",kv);const Dv=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Fh=ne("chevron-right",Dv);const Uv=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]],Pu=ne("columns-2",Uv);const Hv=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],qv=ne("compass",Hv);const Bv=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Lv=ne("copy",Bv);const Yv=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Gv=ne("download",Yv);const Vv=[["path",{d:"m15 15 6 6",key:"1s409w"}],["path",{d:"m15 9 6-6",key:"ko1vev"}],["path",{d:"M21 16v5h-5",key:"1ck2sf"}],["path",{d:"M21 8V3h-5",key:"1qoq8a"}],["path",{d:"M3 16v5h5",key:"1t08am"}],["path",{d:"m3 21 6-6",key:"wwnumi"}],["path",{d:"M3 8V3h5",key:"1ln10m"}],["path",{d:"M9 9 3 3",key:"v551iv"}]],Xv=ne("expand",Vv);const Qv=[["path",{d:"M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z",key:"18jl4k"}],["path",{d:"M16 8 2 22",key:"vp34q"}],["path",{d:"M17.5 15H9",key:"1oz8nu"}]],Zv=ne("feather",Qv);const Kv=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],es=ne("heart",Kv);const Jv=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],Fv=ne("house",Jv);const $v=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],$h=ne("layers",$v);const Wv=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],Wh=ne("layout-grid",Wv);const Iv=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],Pv=ne("list",Iv);const ey=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],ty=ne("mail",ey);const ny=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],ay=ne("maximize-2",ny);const ly=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],iy=ne("monitor",ly);const ry=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],sy=ne("moon",ry);const oy=[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]],uy=ne("mouse-pointer-2",oy);const cy=[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]],fy=ne("music-2",cy);const dy=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Ih=ne("pause",dy);const py=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Ph=ne("play",py);const hy=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Fu=ne("plus",hy);const my=[["path",{d:"m2 9 3-3 3 3",key:"1ltn5i"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"}],["path",{d:"m22 15-3 3-3-3",key:"4rnwn2"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"}]],gy=ne("repeat-2",my);const vy=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],ts=ne("rotate-ccw",vy);const yy=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],by=ne("save",yy);const xy=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],wy=ne("search",xy);const Sy=[["path",{d:"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",key:"1bo67w"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1",key:"1bkyp8"}],["circle",{cx:"17.5",cy:"17.5",r:"3.5",key:"w3z12y"}]],Ey=ne("shapes",Sy);const Ay=[["path",{d:"m15 15 6 6m-6-6v4.8m0-4.8h4.8",key:"17vawe"}],["path",{d:"M9 19.8V15m0 0H4.2M9 15l-6 6",key:"chjx8e"}],["path",{d:"M15 4.2V9m0 0h4.8M15 9l6-6",key:"lav6yq"}],["path",{d:"M9 4.2V9m0 0H4.2M9 9 3 3",key:"1pxi2q"}]],My=ne("shrink",Ay);const zy=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],jy=ne("sliders-horizontal",zy);const Ty=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],_y=ne("smartphone",Ty);const Ny=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Cy=ne("sun",Ny);const Oy=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",ry:"2",key:"76otgf"}],["line",{x1:"12",x2:"12.01",y1:"18",y2:"18",key:"1dp563"}]],Ry=ne("tablet",Oy);const ky=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],Dy=ne("upload",ky);const Uy=[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]],Hy=ne("user-round",Uy);const qy=[["circle",{cx:"12",cy:"4.5",r:"2.5",key:"r5ysbb"}],["path",{d:"m10.2 6.3-3.9 3.9",key:"1nzqf6"}],["circle",{cx:"4.5",cy:"12",r:"2.5",key:"jydg6v"}],["path",{d:"M7 12h10",key:"b7w52i"}],["circle",{cx:"19.5",cy:"12",r:"2.5",key:"1piiel"}],["path",{d:"m13.8 17.7 3.9-3.9",key:"1wyg1y"}],["circle",{cx:"12",cy:"19.5",r:"2.5",key:"13o1pw"}]],By=ne("waypoints",qy);const Ly=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],xi=ne("x",Ly),Yh={bg:"Background",fg:"Foreground",accent:"Accent",font:"Font size",weight:"Font weight",r:"Border radius",w:"Width",h:"Height",pad:"Padding",gap:"Gap",duration:"Duration",delay:"Delay",stagger:"Stagger",intensity:"Intensity",blur:"Blur",attraction:"Attraction radius",distance:"Movement",textTravel:"Label travel",scale:"Scale",rotation:"Rotation",radius:"Radius",period:"Revolution",boost:"Hover speed",interval:"Slide interval",textDelay:"Caption delay",thickness:"Line width",offset:"Offset",diameter:"Lens diameter",reduction:"Scale reduction",velocity:"Speed",slow:"Hover speed",share:"Panel width",opacity:"Ring opacity",stiffness:"Stiffness",damping:"Damping",status:"Availability",split:"Split by",direction:"Direction",style:"Underline",trigger:"Start on",rows:"Rows",wording:"Circular text",support:"Supporting text",ease:"Easing"};function ns(o,f){const b=["focus","stack","drift"].includes(o.id),c={w:b?o.id==="drift"?[22,58,1,"%"]:[72,96,1,"%"]:[Math.round(o.base.w*.8),Math.round(o.base.w*1.35)],h:b?[52,77,1,"%"]:[42,88],r:[0,60],font:[Math.round(o.base.font*.72),Math.round(o.base.font*1.2)],weight:[300,800,10,""],pad:[3,o.id==="flow"?12:38],gap:[2,36],duration:[0,3e3,1,"ms"],delay:[0,2e3,1,"ms"],stagger:[0,500,1,"ms"],intensity:[.2,2,.05,"×"],blur:[0,o.id==="flow"?14:32],distance:[0,65],attraction:[60,260],textTravel:[0,18],scale:[1,o.id==="lens"||o.id==="pulse"?4:1.5,.01,"×"],rotation:[0,o.id==="focus"?16:180,1,"°"],radius:o.id==="orbit"?[45,125]:o.id==="focus"?[50,380]:[65,160],period:[4,45,1,"s"],boost:[-4,5,.25,"×"],interval:[1500,12e3,100,"ms"],textDelay:[0,2e3,10,"ms"],thickness:[.5,6,.5],offset:o.id==="stack"?[6,38]:[1,12],diameter:[70,260],reduction:[.01,.12,.005,""],velocity:[10,160,1,"px/s"],slow:[0,1,.05,"×"],share:[44,70,1,"%"],opacity:[0,1,.05,""],stiffness:[60,400,5,""],damping:[10,38,1,""]},d={ease:["Linear","Ease In","Ease Out","Ease In Out","Spring","Custom"],split:["Character","Word","Line"],trigger:["Scroll","Manual"],direction:o.id==="drift"?["Left","Right"]:["Up","Down","Left","Right"],style:["Sweep","Center","Double"],rows:["1","2"],status:["Available","Busy","Away","Offline"]};return Object.keys(Yh).filter(p=>(p in f||["stiffness","damping"].includes(p)&&f.ease==="Spring")&&(!["stiffness","damping"].includes(p)||f.ease==="Spring")&&!(p==="weight"&&["lens","veil","drift"].includes(o.id))&&!(p==="weight"&&["rise","trace","glide","muse","stack"].includes(o.id)&&f.preset==="Editorial")).map(p=>{let g=Yh[p];return p==="duration"&&(g={pull:"Return duration",orbit:"Hover duration",drift:"Hover duration",stack:"Replay per card",lens:"Entrance duration",glide:"Crossfade",focus:"Return duration"}[o.id]||g),p==="scale"&&o.id==="lens"&&(g="Magnification"),{k:p,label:g,range:c[p],options:d[p]}})}const Gt=JSON.parse('[{"id":"flow","number":"01","name":"Flow","title":"Liquid Gooey Navigation","category":"Navigation","difficulty":"Advanced","trigger":"Click","description":"Switch tabs with a liquid indicator that stretches and snaps into place.","audience":"Product designers building compact navigation","uses":"Portfolio sections • App dock • Mobile tab bar","composition":"A five-stop floating ivory dock on a cloudscape. Pair Home, Explore, Layers, Saved and Profile icons with a dark moving capsule. Show the current label beside its icon.","dimensions":"340 × 64 px, 7 px inset, inactive icons 20 px, active stop twice the inactive width, full rounding","motion":"Start on Home. Hover highlights an icon. On click or arrow key, expand the destination slot while contracting the origin. Translate two dark seeds between their measured centers, delaying the tail by 23% of the duration. Bridge the gap with a thinning oval. Pull the tail into the lead and settle to one capsule. Stretch in proportion to the number of stops crossed. Keep icons and text outside the SVG filter.","tech":"Use a unique SVG filter id per instance. Apply Gaussian blur and alpha contrast to the solids only. Restart from the displayed coordinates on interruption. Expose the active stop through aria-pressed.","mobile":"Shrink the dock and hide the selected word below 300 px, retaining all five accessible names.","framer":"Check filter bounds in nested clipped frames and map onSelect to a Framer event.","accept":"Test both directions, adjacent and end-to-end jumps. There must be one resting pill and no blurred labels.","presets":["reduce the connecting stretch","show a softly shadowed dock against clouds","increase elasticity and bridge length"],"base":{"bg":"#ffffff","fg":"#18222b","accent":"#192632","font":14,"weight":550,"duration":650,"delay":0,"ease":"Spring","stiffness":165,"damping":17,"blur":10,"intensity":1,"w":340,"h":64,"pad":7,"r":32},"variants":{"Minimal":{"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":507,"weight":500,"font":12,"ease":"Ease Out","intensity":0.5,"blur":6,"r":16},"Editorial":{},"Expressive":{"bg":"#ddedff","fg":"#140f39","accent":"#5039ec","duration":754,"weight":680,"font":15,"intensity":1.6,"blur":12,"damping":11}}},{"id":"pull","number":"02","name":"Pull","title":"Magnetic Button","category":"Buttons","difficulty":"Intermediate","trigger":"Hover","description":"Draw a call to action toward the pointer with independent text and arrow motion.","audience":"Designers working on conversion-focused pages","uses":"Contact links • Project launches • Booking actions","composition":"A vivid vermilion pill with white type and an up-right arrow. Fine copper contour waves sweep across opposite corners of a nearly black field.","dimensions":"182 × 60 px, 26 px horizontal padding, 18 px gap and 20 px arrow","motion":"Rest at center. Within 120 px of center ease toward the pointer up to 20 px. Displace the label another 8 px and arrow 12 px at full pull. On exit spring all three back to zero. Press contracts to 94% and activation briefly confirms with a check.","tech":"Measure the stationary wrapper, never the moving target. Damp successive pointer samples and keep just one return tween. Dispatch onAction on activation.","mobile":"Simulate attraction on touch down. Use a native button with visible keyboard focus and activation feedback.","framer":"Keep the pointer field inside the host frame. An outer overflow clip can cut off the moving CTA.","accept":"Trace a circle through the field, click, leave rapidly and confirm a stable centered return.","presets":["shorten reach and square off the corners","use warm contour lines and nested motion","amplify arrow travel and pull range"],"base":{"bg":"#100e0e","fg":"#ffffff","accent":"#ff5028","font":16,"weight":520,"duration":500,"delay":0,"ease":"Spring","stiffness":165,"damping":17,"distance":20,"attraction":120,"textTravel":8,"w":182,"h":60,"pad":26,"gap":18,"r":32},"variants":{"Minimal":{"bg":"#f1f0ec","fg":"#ffffff","accent":"#303032","duration":390,"weight":500,"font":14,"ease":"Ease Out","distance":11,"attraction":90,"textTravel":4,"r":9},"Editorial":{},"Expressive":{"bg":"#220e31","fg":"#180727","accent":"#e3ff49","duration":580,"weight":680,"font":17,"distance":34,"attraction":165,"textTravel":12,"damping":10}}},{"id":"rise","number":"03","name":"Rise","title":"Blur Reveal Typography","category":"Typography","difficulty":"Intermediate","trigger":"Scroll","description":"Bring type into focus one word, line, or letter at a time.","audience":"Editorial and brand designers","uses":"Hero titles • Manifestos • Chapter headings","composition":"Center a two-line title over misty sunlit hills. The second line is italic. A small ornamental star sits above the title.","dimensions":"Title block up to 90% wide, 54 px display type at 420 px width, 0.99 line height, −0.03 em tracking","motion":"Reveal on viewport entry or manual replay. Start each word 30 px below baseline, 0 opacity, 12 px blur. Resolve all three together with 70 ms between starts. Allow character, word and line groups. Rest fully legible. Hover is passive and click replays.","tech":"Segment by words or graphemes without breaking lines mid-word. Hide animated copies from assistive technology and supply one accessible heading. Observe the component viewport.","mobile":"Fit both lines to available width. Keep tap replay and an explicit manual mode.","framer":"Large live blur layers are costly. Provide a static final frame in the Framer editor.","accept":"Show final text immediately for reduced motion. Validate grouped stagger, entry, repeated replay and unchanged line breaks.","presets":["reveal whole lines with a lighter blur","stage word groups over the landscape","stagger individual characters with extra lift"],"base":{"bg":"#18231b","fg":"#fffdf5","accent":"#fff4dc","font":54,"weight":400,"duration":800,"delay":150,"ease":"Custom","stagger":70,"blur":12,"distance":30,"split":"Word","trigger":"Scroll","curve":[0.16,1,0.3,1]},"variants":{"Minimal":{"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":624,"weight":500,"font":47,"ease":"Ease Out","split":"Line","blur":5,"distance":12},"Editorial":{},"Expressive":{"bg":"#44092c","fg":"#fff1c1","accent":"#ffce59","duration":928,"weight":680,"font":57,"split":"Character","stagger":32,"blur":17,"distance":48}}},{"id":"glide","number":"04","name":"Glide","title":"Cinematic Image Slider","category":"Media","difficulty":"Advanced","trigger":"Swipe","description":"Crossfade editorial photographs with a slow zoom and timed captions.","audience":"Portfolio and hospitality teams","uses":"Hotel suites • Campaign lookbooks • Project case studies","composition":"Fill the frame with three architectural, coastal and desert studies. Place the slide index and title above a lower progress line with twin arrow controls.","dimensions":"Full bleed 3:2 stage, 42 px title, 11 px mono caption, 32 px inset and 34 px controls","motion":"Open on the first photograph. Advance every 5000 ms. During each interval scale from 1 to 1.08. Fade incoming imagery over 800 ms and lift its caption 12 px after 150 ms. Track elapsed interval on the progress rule. Hover or focus holds autoplay. Arrows and horizontal swipes navigate immediately.","tech":"Use cover images with a stable aspect box, wrap the index and keep only the two transition layers. Use a single frame clock for zoom, advance and captions. Allow manual transitions during hover.","mobile":"Preserve vertical page scrolling. Require 35 px horizontal travel. Expose previous and next buttons and a local autoplay toggle.","framer":"Use an array of responsive image controls. Decode large assets before advancing and check touch gesture arbitration.","accept":"Verify the last-to-first boundary, manual pause, reverse navigation and no stacked captions under rapid input.","presets":["slow the zoom and simplify titles","pair the slow zoom with serif captions","accelerate the slide rhythm and enlarge travel"],"base":{"bg":"#191915","fg":"#fffdf7","accent":"#fffdf7","font":42,"weight":400,"duration":800,"delay":0,"ease":"Ease In Out","interval":5000,"textDelay":150,"scale":1.08,"distance":12,"pad":32},"variants":{"Minimal":{"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":624,"weight":500,"font":37,"ease":"Ease Out","interval":6700,"scale":1.025,"distance":5},"Editorial":{},"Expressive":{"bg":"#2c092b","fg":"#ffffff","accent":"#f3ff8f","duration":928,"weight":680,"font":45,"interval":3700,"scale":1.2,"distance":26}}},{"id":"orbit","number":"05","name":"Orbit","title":"Rotating Circular Typography","category":"Typography","difficulty":"Intermediate","trigger":"Hover","description":"Spin a circular text path around an independently moving arrow.","audience":"Identity designers and independent studios","uses":"Contact seals • Scroll cues • Project links","composition":"Set evenly spaced uppercase text around a centered north-east arrow on a lavender field.","dimensions":"82 px baseline radius, 14 px circular type, 64 px arrow, 220 px hit area","motion":"Rotate clockwise continuously through 360° every 16 seconds. Hover ramps speed to double over 400 ms and turns the arrow 45°. Leaving ramps back without resetting angular phase. Activate to reverse direction.","tech":"Fit a repeated string with SVG textPath, textLength and a unique path id. Accumulate signed elapsed angle. Give the button the full accessible name.","mobile":"Scale the entire seal to fit. Tap reverses. Focus mirrors hover.","framer":"Check textPath ids across Framer duplicates and make radius safe for custom strings.","accept":"Hover mid-turn and confirm no jump. Resize, reverse and customize the text without a seam.","presets":["use a small slow seal","balance curved lettering with a bold arrow","accelerate rotation and reverse it on hover"],"base":{"bg":"#c4b6ed","fg":"#251949","accent":"#251949","font":14,"weight":570,"duration":400,"delay":0,"ease":"Linear","period":16,"radius":82,"rotation":45,"wording":"EXPLORE WORK  •  EXPLORE WORK  •  ","boost":2},"variants":{"Minimal":{"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":312,"weight":500,"font":12,"ease":"Linear","period":24,"radius":72,"boost":1.4},"Editorial":{},"Expressive":{"bg":"#faca43","fg":"#1d2042","accent":"#bf3233","duration":464,"weight":680,"font":15,"period":8,"radius":88,"boost":-2}}},{"id":"veil","number":"06","name":"Veil","title":"Curtain Image Reveal","category":"Media","difficulty":"Intermediate","trigger":"Scroll","description":"Pull back a solid curtain as a photograph settles into frame.","audience":"Art directors and photographers","uses":"Product reveals • Photography portfolios • Feature stories","composition":"A full-bleed botanical study behind an opaque oxblood curtain. A fine mono series marker stays legible at the lower edge.","dimensions":"100% cover, 3:2 preferred, 22 px inset and 11 px caption","motion":"On viewport entry hold the mask for 150 ms. Retract from 100% coverage to zero in the selected direction while the image scales from 1.18 to 1. Hover remains quiet. Activation replays.","tech":"Use a translated mask with overflow hidden. Cover all four directions and observe visibility. Place descriptive alt text on the photograph.","mobile":"Maintain a center crop. Tap restarts the reveal, with a manual-only trigger available.","framer":"Expose a responsive image and direction enum. Avoid transform seams at fractional frame dimensions.","accept":"Verify every direction starts covered, finishes flush, and replays while already in view.","presets":["use a low-zoom left wipe","stage a measured upward curtain","sweep in from the side with deeper zoom"],"base":{"bg":"#1e100e","fg":"#ffffff","accent":"#641827","font":11,"weight":500,"duration":1100,"delay":150,"ease":"Custom","scale":1.18,"direction":"Up","trigger":"Scroll","curve":[0.77,0,0.175,1],"pad":22},"variants":{"Minimal":{"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":858,"weight":500,"font":10,"ease":"Ease Out","scale":1.05,"direction":"Left"},"Editorial":{},"Expressive":{"bg":"#651213","fg":"#ffebb7","accent":"#ed4527","duration":1276,"weight":680,"font":12,"scale":1.36,"direction":"Right"}}},{"id":"trace","number":"07","name":"Trace","title":"Animated Underline Links","category":"Navigation","difficulty":"Easy","trigger":"Hover","description":"Draw a precise underline that exits through the opposite edge.","audience":"Designers of type-led websites","uses":"Studio navigation • Filter menus • Section anchors","composition":"A single centered row of three generous type links with a thin contrasting underline.","dimensions":"28 px labels, 26 px gap, 1.5 px line weight, 4 px offset, 44 px minimum hit height","motion":"Start with Index selected. Hover or focus another link to draw from left to right over 350 ms. On exit shrink toward the right. Selecting locks the new line. Support center-out and two parallel strokes.","tech":"Scale pseudo layers or spans from the appropriate origin. Preserve current progress when crossing quickly. Use a pressed state and callback per item.","mobile":"Reduce type and gap proportionally. Tap a new link to change the persistent underline.","framer":"Expose items and click events, reserving room for the second rule inside the frame.","accept":"Tab each link, activate and exit. Only the selected link keeps its underline at rest.","presets":["draw from the center under sans labels","use a fine left-to-right rule","double the strokes and widen their gap"],"base":{"bg":"#ece5d7","fg":"#382620","accent":"#943020","font":28,"weight":400,"duration":350,"delay":0,"ease":"Ease Out","thickness":1.5,"offset":4,"style":"Sweep","gap":26},"variants":{"Minimal":{"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":273,"weight":500,"font":24,"ease":"Ease Out","style":"Center","thickness":1},"Editorial":{},"Expressive":{"bg":"#fa8c42","fg":"#23103a","accent":"#500aa3","duration":406,"weight":680,"font":30,"style":"Double","thickness":2,"offset":7}}},{"id":"stack","number":"08","name":"Stack","title":"Sticky Stacking Cards","category":"Layout","difficulty":"Advanced","trigger":"Scroll","description":"Layer four illustrated stories with scroll-linked depth.","audience":"Storytelling teams and portfolio designers","uses":"Project histories • Services • Travel journals","composition":"Four numbered project cards combine a landscape, short heading and sentence inside a dedicated scrollport. Leave the top edges of earlier cards visible.","dimensions":"Cards 84% wide and 64% high with a 24 px top step and 0.04 scale reduction per level","motion":"First card rests in view. Scroll one viewport for each incoming card to rise from below. Shrink earlier layers by 4% per subsequent level while preserving a 24 px reveal. Reverse continuously on upward scroll. Hover is passive. Replay drives the same scroll positions.","tech":"Use a sticky stage within a four-viewport runway. Convert scrollTop into fractional card indices. Never trap page scroll at a boundary. Provide direct keyboard navigation.","mobile":"Reduce the vertical step as space tightens. Native touch scroll drives progress.","framer":"A nested Framer scroll frame needs a fixed height. Map to page progress for an embedded full-page version.","accept":"Reach each layer by touch and keyboard. Check all four edges at the end and continuous manual takeover during replay.","presets":["tighten the stack and reduce depth","combine folio labels and generous steps","deepen perspective and speed up replay"],"base":{"bg":"#c5c7bb","fg":"#262c24","accent":"#fff9ee","font":28,"weight":400,"duration":950,"delay":0,"ease":"Ease In Out","reduction":0.04,"offset":24,"w":84,"h":64,"pad":16,"r":12},"variants":{"Minimal":{"bg":"#f1f0ec","fg":"#232328","accent":"#ffffff","duration":741,"weight":500,"font":24,"ease":"Ease Out","reduction":0.02,"offset":15,"r":3},"Editorial":{},"Expressive":{"bg":"#5149da","fg":"#1a1643","accent":"#f8e5a1","duration":650,"weight":680,"font":30,"reduction":0.075,"offset":31,"r":22}}},{"id":"lens","number":"09","name":"Lens","title":"Cursor Image Magnifier","category":"Media","difficulty":"Advanced","trigger":"Pointer","description":"Inspect the fine grain of a photograph through a tracking lens.","audience":"Product designers and photographers","uses":"Material details • Product close-ups • Art portfolios","composition":"A high-resolution sand texture fills the stage. A fine white circular rim encloses a pixel-aligned enlarged view.","dimensions":"160 px diameter, 2 px rim, 2.2× optical enlargement, small mono inspection hint","motion":"Hide the lens at rest. Track local pointer coordinates with a short damped follow. Scale the circle from zero to one in 300 ms. Center the duplicate on the same image point as the resting image. Retract on exit or release.","tech":"Render a duplicate cover image sized to the original frame and scale around the lens center, compensating for its local offset. Clip with a circular parent. Provide a simulated path on replay.","mobile":"Capture touch while dragging. Focus starts at center. Arrow keys nudge the lens and Escape dismisses.","framer":"Both responsive images need identical object fit and position. Resize the sampling plane with the frame.","accept":"At 1× verify perfect pixel alignment at center and near the corners across resizes. Re-enter during exit.","presets":["use a smaller inspection area and a hairline","match the grain with a precise white rim","zoom further through an oversized ring"],"base":{"bg":"#39322d","fg":"#ffffff","accent":"#ffffff","font":11,"weight":500,"duration":300,"delay":0,"ease":"Ease Out","diameter":160,"scale":2.2,"thickness":2},"variants":{"Minimal":{"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":234,"weight":500,"font":10,"ease":"Ease Out","scale":1.6,"diameter":128,"thickness":1},"Editorial":{},"Expressive":{"bg":"#591c2a","fg":"#ffffff","accent":"#ffef72","duration":348,"weight":680,"font":12,"scale":3,"diameter":210,"thickness":4}}},{"id":"flip","number":"10","name":"Flip","title":"Rolling Text Button","category":"Buttons","difficulty":"Intermediate","trigger":"Hover","description":"Roll each letter through a clipped window as the arrow turns.","audience":"Designers building expressive calls to action","uses":"Contact links • Case study CTAs • Forms","composition":"A tightly set button with an arrow and two vertical copies of CTA text separated by a full line box.","dimensions":"210 × 62 px target, 18 px type, 1.4 em clipping window, 16 px gap","motion":"Rest on View work. Roll letters up by one line on hover or focus. Bring See more from below in matching slots. Offset starts by 25 ms, turn the arrow 45° concurrently, reverse on exit. Activation locks or releases the alternate label.","tech":"Give every pair a stable slot. Move a shared strip within each slot. Split grapheme clusters and exclude visual copies from screen readers. Use one accessible button name.","mobile":"Tap locks the result until the next tap. Keep enough line height for descenders.","framer":"Measure the longer pair per slot if custom copy is exposed. Avoid clipping transformed text in component frames.","accept":"Test rapid reversal, keyboard activation and touch. No letters may overlap adjacent slots.","presets":["reduce stagger and use nearly square corners","time the roll with a diagonal arrow","extend the cascade and turn the arrow farther"],"base":{"bg":"#edb8cd","fg":"#fff8f0","accent":"#261724","font":18,"weight":520,"duration":450,"delay":0,"ease":"Ease In Out","stagger":25,"rotation":45,"w":210,"h":62,"pad":24,"gap":16,"r":31},"variants":{"Minimal":{"bg":"#f1f0ec","fg":"#ffffff","accent":"#303032","duration":351,"weight":500,"font":16,"ease":"Ease Out","stagger":10,"rotation":25,"r":7},"Editorial":{},"Expressive":{"bg":"#223ab8","fg":"#1a2354","accent":"#e9ff46","duration":522,"weight":680,"font":19,"stagger":38,"rotation":90,"r":18}}},{"id":"muse","number":"11","name":"Muse","title":"Interactive Image Accordion","category":"Media","difficulty":"Advanced","trigger":"Hover","description":"Expand a photographic panel to uncover its story and action.","audience":"Portfolio teams and publishers","uses":"Collections • Destination guides • Selected work","composition":"Five adjacent vertical photographs. The wider selected image carries a title, short sentence and round open button. Inactive panels show an index.","dimensions":"Full-width strip, 50% selected panel and four 12.5% neighbors before 4 px gaps, 30 px title","motion":"The first panel is open. On hover, focus or tap, grow that panel to half of the available width, sharing the balance across the others. Start lifting and fading in its content after 200 ms. Click the active action to inspect the story full frame.","tech":"Interpolate normalized widths with one clock and crop images with object-fit cover. Keep captions out of narrow columns. Use keyboard buttons, a dismiss action and Escape.","mobile":"Tap selects without relying on hover. Reserve enough width for one title, a sentence and the CTA.","framer":"Map panels to an image and text array. Layout animation is localized to five columns. Avoid resizing the parent.","accept":"Travel quickly across the strip. Check the total width, single active story, detail action and dismissal.","presets":["keep panels closer in width","let a single story occupy half the strip","pull one photograph into a broad panorama"],"base":{"bg":"#f4ede0","fg":"#ffffff","accent":"#ffffff","font":30,"weight":400,"duration":700,"delay":0,"ease":"Custom","textDelay":200,"share":50,"distance":16,"curve":[0.22,1,0.36,1],"pad":15,"gap":4},"variants":{"Minimal":{"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":546,"weight":500,"font":26,"ease":"Ease Out","share":44,"distance":5,"gap":2},"Editorial":{},"Expressive":{"bg":"#fa8542","fg":"#ffffff","accent":"#eaff61","duration":812,"weight":680,"font":32,"share":64,"distance":28,"gap":8}}},{"id":"drift","number":"12","name":"Drift","title":"Infinite Marquee Gallery","category":"Media","difficulty":"Advanced","trigger":"Drag","description":"Drag a seamless filmstrip or let it drift at a steady pace.","audience":"Studio and gallery designers","uses":"Client work • Hospitality galleries • Moodboards","composition":"Repeat a curated six-photo filmstrip. Optionally mirror motion in a second row. Frame the images with a neutral field.","dimensions":"Tiles approximately 36% of frame width, 66% stage height, 24 px gaps including the wrap","motion":"Translate left at 45 px/s with linear integration. Hover or focus eases toward 15% speed. Drag applies pointer delta directly. On release resume from the exact offset. Reverse the second row.","tech":"Use modular translation over one complete run, including its final gap. Duplicate enough items to cover the viewport. Keep drag position independent of frame rate and exclude duplicates from reading order.","mobile":"Capture horizontal swipes while preserving vertical scroll. Arrow keys scrub the strip.","framer":"Keep a stable intrinsic tile width and account for Framer canvas zoom in drag deltas.","accept":"Run through two boundaries in both directions and drag across the origin. Confirm equal spacing after resizing.","presets":["use a sparse slower strip","keep generous even gutters","counter-scroll two tighter rows"],"base":{"bg":"#e6e4df","fg":"#1d1d1d","accent":"#a47d56","font":11,"weight":500,"duration":350,"delay":0,"ease":"Linear","velocity":45,"direction":"Left","rows":1,"slow":0.15,"w":36,"h":66,"gap":24,"r":6},"variants":{"Minimal":{"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":273,"weight":500,"font":10,"ease":"Linear","velocity":26,"gap":30,"r":0},"Editorial":{},"Expressive":{"bg":"#2b1438","fg":"#f581cd","accent":"#fdd06f","duration":406,"weight":680,"font":12,"velocity":70,"gap":10,"rows":2,"r":12}}},{"id":"bloom","number":"13","name":"Bloom","title":"Expandable Radial Menu","category":"Navigation","difficulty":"Advanced","trigger":"Click","description":"Fan five actions out from a single rotating trigger.","audience":"App and mobile interaction designers","uses":"Creative tools • Quick actions • Sharing palettes","composition":"A large circular plus surrounded by five smaller illustrated icon buttons. Distinguish the current action in a short label.","dimensions":"62 px hub, 44 px satellites at 72° intervals, 110 px orbit radius from center","motion":"Start collapsed. Activate to move five buttons outward from radius zero, 50 ms apart, starting at twelve o’clock. Rotate the plus by 45°. Spring to rest and reverse in opposite order on collapse. Hover emphasizes an action. Selection updates the label and calls onAction.","tech":"Calculate x and y with sine and cosine. Cap radius using the smaller frame dimension and button size. Keep collapsed children out of the tab order, bind aria-expanded and support Escape.","mobile":"Resize hit areas proportionally. Tap the hub again to close and return focus there after a selection.","framer":"Expose icons as slots or enums and an event per action. Budget room for overshoot.","accept":"Open and close rapidly. Tab all five items, select one and verify no clipped circles at 320 px.","presets":["use a restrained compact orbit","emphasize sequential expansion","stretch the orbit and increase spring bounce"],"base":{"bg":"#e6e1fc","fg":"#241939","accent":"#6945dd","font":12,"weight":560,"duration":550,"delay":0,"ease":"Spring","stiffness":165,"damping":17,"stagger":50,"radius":110,"rotation":45,"w":62,"h":62,"r":31},"variants":{"Minimal":{"bg":"#f1f0ec","fg":"#ffffff","accent":"#303032","duration":429,"weight":500,"font":10,"ease":"Ease Out","radius":88,"stagger":22},"Editorial":{},"Expressive":{"bg":"#ff9972","fg":"#37124b","accent":"#4e1bc1","duration":638,"weight":680,"font":13,"radius":134,"stagger":70,"damping":12}}},{"id":"focus","number":"14","name":"Focus","title":"Interactive Spotlight Cards","category":"Layout","difficulty":"Advanced","trigger":"Pointer","description":"Illuminate dark cards with a moving edge light and subtle tilt.","audience":"Teams designing interactive feature showcases","uses":"Feature decks • Services • Studio capabilities","composition":"Three charcoal cards each contain a line icon, short title and index. A radial light travels across the surface and a brighter narrow perimeter.","dimensions":"Cards share 90% of the width with 10 px gaps and a 62% stage height. 220 px spotlight radius, 900 px perspective","motion":"Rest flat with a muted edge. Map normalized pointer coordinates to ±6° rotateX and rotateY. Track the glow at the pointer without washing out type. Ease back to neutral in 400 ms. Focus lights the center. Activation selects a card.","tech":"Measure the untransformed wrapper. Separate a gradient border from the low-opacity body light. Reset on pointer cancellation and blur.","mobile":"Use a tap or horizontal drag for light. Keep all three labels visible by reducing inset and font.","framer":"Use a perspective parent and avoid flattening the 3D layer in the Framer wrapper.","accept":"Test all corners, fast exits, tab focus and touch selection. Each card must return precisely to zero.","presets":["limit tilt and perimeter brightness","balance a broad highlight and subtle tilt","amplify perspective and the glow"],"base":{"bg":"#101116","fg":"#fafaff","accent":"#ad94ff","font":16,"weight":520,"duration":400,"delay":0,"ease":"Ease Out","rotation":6,"radius":220,"intensity":1,"w":90,"h":62,"pad":14,"gap":10,"r":12},"variants":{"Minimal":{"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":312,"weight":500,"font":14,"ease":"Ease Out","rotation":3,"intensity":0.65,"r":3},"Editorial":{},"Expressive":{"bg":"#091c21","fg":"#fafcf3","accent":"#36f2d5","duration":464,"weight":680,"font":17,"rotation":10,"intensity":1.55,"r":18}}},{"id":"pulse","number":"15","name":"Pulse","title":"Animated Availability Indicator","category":"Feedback","difficulty":"Easy","trigger":"Loop","description":"Signal availability with a breathing ring and an optional message.","audience":"Freelancers and studio owners","uses":"Portfolio headers • Contact details • Support status","composition":"A compact status capsule holds a colored dot, status and optional supporting copy. Use green for Available, coral for Busy, amber for Away and gray for Offline.","dimensions":"10 px center dot, 14 px label, 12 px gap and 20 px side inset","motion":"Expand the ring from 1× to 2.5× over 1800 ms while fading from 0.6 opacity to transparent. Repeat while online. Offline stays static. Hover highlights the capsule. Click cycles through the four states.","tech":"Animate a ring using transform and opacity only. Match the accessible label to the current state. Allow independent status, color and support text.","mobile":"Keep touch activation and a text equivalent for each color. Wrap the support line on narrow devices.","framer":"Use an enum, boolean and optional string. Never imply a connection to a real availability service.","accept":"Cycle all states and return to Available. Check that Offline and reduced motion remain still.","presets":["hide the supporting line and reduce ring size","use a compact two-line status","enlarge and accelerate the expanding ring"],"base":{"bg":"#dee8db","fg":"#132d20","accent":"#21a667","font":14,"weight":550,"duration":1800,"delay":0,"ease":"Ease Out","scale":2.5,"opacity":0.6,"status":"Available","support":"For new projects","pad":20,"gap":12,"r":35},"variants":{"Minimal":{"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":1404,"weight":500,"font":12,"ease":"Ease Out","support":"","scale":1.8},"Editorial":{},"Expressive":{"bg":"#370d34","fg":"#fafde1","accent":"#a6f754","duration":1200,"weight":680,"font":15,"scale":3.35,"opacity":0.9}}}]'),as=["Unreviewed","Shortlisted","Approved","Needs Improvement","Rejected"],wl=["Minimal","Editorial","Expressive"],ia={"Visual appeal":15,Originality:15,"Animation quality":15,"Practical usefulness":20,"Framer feasibility":10,"Customization potential":10,"Brand alignment":5,"Potential user demand":10},ec=()=>({ratings:{},status:as[0],notes:"",favorite:!1,preset:"Editorial",settings:{}}),Yy=()=>Object.fromEntries(Gt.map(o=>[o.id,ec()])),tc=o=>Object.keys(ia).every(f=>o.ratings[f])?Object.entries(ia).reduce((f,[b,c])=>f+c*o.ratings[b],0)/10:null,nc=o=>Gt.find(f=>f.id===o),em=["Component","Status","Favorite","Preferred preset",...Object.keys(ia),"Overall","Notes","Settings"];function Gy(o){return'"'+String(o??"").replaceAll('"','""')+'"'}function Vy(o){const f=[];let b=[],c="",d=!1;for(let g=0;g<o.length;g++){const v=o[g];v==='"'?d&&o[g+1]==='"'?(c+='"',g++):d=!d:!d&&v===","?(b.push(c),c=""):!d&&(v===`
`||v==="\r")?((b.length||c)&&f.push([...b,c]),b=[],c=""):c+=v}if(d)throw Error("Unclosed quote");(b.length||c)&&f.push([...b,c]);const p=f.shift();if(!p||em.some(g=>!p.includes(g)))throw Error("Unexpected column names");return Object.fromEntries(f.map(g=>{const v=z=>g[p.indexOf(z)],_=Object.fromEntries(Object.keys(ia).filter(z=>v(z)).map(z=>[z,Number(v(z))]));return[v("Component").toLowerCase(),{ratings:_,status:v("Status"),favorite:v("Favorite")==="true",preset:v("Preferred preset"),notes:v("Notes").replace(/^'(?=[=+@\-\t\r'])/,""),settings:JSON.parse(v("Settings")||"{}")}]}))}function Xy(o,f){const b=f==="json",c=b?JSON.stringify({version:1,records:o},null,2):"\uFEFF"+[em,...Gt.map(({id:p,name:g})=>{const v=o[p];return[g,v.status,v.favorite,v.preset,...Object.keys(ia).map(_=>v.ratings[_]),tc(v),v.notes.replace(/^(?=[=+@\-\t\r'])/,"'"),JSON.stringify(v.settings)]})].map(p=>p.map(Gy).join(",")).join(`\r
`),d=document.createElement("a");d.href=URL.createObjectURL(new Blob([c],{type:b?"application/json":"text/csv;charset=utf-8"})),d.download="vectorvibe-evaluations."+f,d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),5e3)}function Qy(o){const f=o.trimStart(),b=f.startsWith("{")?JSON.parse(f).records:Vy(f);if(!b||!Object.keys(b).length)throw Error("No evaluations found");const c=p=>{if(!p)throw Error("Invalid component or preference")},d={};for(const[p,g]of Object.entries(b)){const v=nc(p);c(v&&as.includes(g.status)&&wl.includes(g.preset)&&typeof g.notes=="string"&&typeof g.favorite=="boolean");for(const[_,z]of Object.entries(g.ratings))c(Object.hasOwn(ia,_)&&Number.isInteger(z)&&z>=1&&z<=10);for(const[_,z]of Object.entries(g.settings)){c(wl.includes(_));const w=ns(v,{...v.base,...v.variants[_],...z,ease:"Spring",preset:_});for(const[m,E]of Object.entries(z)){const k=w.find(L=>L.k===m);c(k||m==="curve"),k?.range&&c(typeof E=="number"&&E>=k.range[0]&&E<=k.range[1]),k?.options&&c(k.options.includes(String(E))),["bg","fg","accent"].includes(m)&&c(/^#[0-9a-f]{6}$/i.test(E)),typeof E=="string"&&c(E.length<=90);const Y=v.base[m]??{stiffness:165,damping:17,curve:[]}[m];c(Y!==void 0&&typeof Y==typeof E),typeof E=="number"&&c(Number.isFinite(E)&&E>=-5&&E<=2e4),m==="curve"&&c(Array.isArray(E)&&E.length===4&&E.every(Number.isFinite)),m==="direction"&&c((p==="drift"?["Left","Right"]:["Up","Down","Left","Right"]).includes(E)),m==="status"&&c(["Available","Busy","Away","Offline"].includes(E)),m==="rows"&&c(E===1||E===2)}}d[p]={...ec(),...g}}return d}function Le({icon:o,label:f,active:b,className:c="",...d}){return s.jsx("button",{type:"button",title:f,"aria-label":f,className:"icon "+c+(b?" selected":""),...d,children:s.jsx(o,{size:17,strokeWidth:1.75})})}function ra({label:o,value:f,options:b,change:c,children:d,className:p=""}){return s.jsxs("label",{className:"select "+p,children:[d||f,s.jsx(Rv,{size:13}),s.jsx("select",{"aria-label":o,value:f,onChange:g=>c(g.target.value),children:b.map(g=>s.jsx("option",{children:g},g))})]})}function ls({r:o,update:f}){return s.jsxs(ra,{label:"Decision status",className:"status",options:as,value:o.status,change:b=>f({status:b}),children:[s.jsx("i",{"data-status":o.status}),o.status]})}function tm({r:o}){return s.jsxs("span",{className:"score",children:[tc(o)??"—"," ",s.jsx("small",{children:"/ 100"})]})}function Zy({value:o}){const[f,b]=D.useState("");return s.jsxs("button",{className:"btn",onClick:async()=>{try{await navigator.clipboard.writeText(o),b("Copied")}catch{const c=document.createElement("textarea");c.value=o,(document.querySelector("dialog[open]")||document.body).append(c),c.select(),b(document.execCommand("copy")?"Copied":"Select text to copy"),c.remove()}setTimeout(()=>b(""),1800)},children:[f?s.jsx(bi,{}):s.jsx(Lv,{}),f||"Copy"]})}function nm({close:o,children:f,wide:b=!1,label:c}){const d=D.useRef(null);return D.useEffect(()=>{const p=d.current;p.showModal();const g=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=g,p.close()}},[]),s.jsx("dialog",{"aria-label":c,ref:d,className:b?"wide":"",onCancel:p=>{p.preventDefault(),o()},onClick:p=>{p.target===d.current&&o()},children:s.jsxs("div",{className:"dialog-scroll",children:[!b&&s.jsxs("div",{className:"row modal-head",children:[s.jsx("h2",{children:c}),s.jsx(Le,{icon:xi,label:"Close",onClick:o})]}),f]})})}const me=(o,f=0,b=1)=>Math.max(f,Math.min(b,o)),Ge=(o,f,b)=>o+(f-o)*b,Gh=(o,f)=>o<0?0:f===0?1:me(o/f);function Ky(o,[f,b,c,d]){const p=(_,z,w)=>3*_*(1-_)*((1-_)*z+_*w)+_*_*_;let g=0,v=1;for(let _=0;_<15;_++){let z=(g+v)/2;p(z,f,c)<o?g=z:v=z}return p((g+v)/2,b,d)}function Jy(o,f){if(f<=0||f>=1)return me(f);switch(o.ease){case"Linear":return f;case"Ease In":return f*f*f;case"Ease In Out":return f<.5?4*f**3:1-(-2*f+2)**3/2;case"Custom":return Ky(f,o.curve||[.16,1,.3,1]);case"Spring":{const b=(o.damping??17)/2,c=o.stiffness??165,d=Math.sqrt(Math.abs(c-b*b)),p=f*.7;return 1-(d<.001?Math.exp(-b*p)*(1+b*p):b*b<c?Math.exp(-b*p)*(Math.cos(d*p)+b/d*Math.sin(d*p)):((b+d)*Math.exp((d-b)*p)+(d-b)*Math.exp((-d-b)*p))/(2*d))*(1-f**4)}default:return 1-(1-f)**3}}function Fy(o,f){const[,b]=D.useReducer(d=>d+1,0),[c]=D.useState(()=>({visible:!1,elapsed:0,running:!1,hold:!1,paint:b,e(d,p=o.duration){return Jy(o,Gh(d,p))},stop(){this.job=null,this.running=!1},run(d,p,g,v=o.delay,_=!1){this.wait=0;const z={len:d,draw:p,done:g,delay:v,repeat:_};this.job=z,this.elapsed=0,this.running=!0,this.reduced||!d&&!v?(p(d,0,1),this.emit(d+v,z),this.stop(),b(),_||g?.()):(p(-v,0,0),this.emit(0,z),b(),this.wake?.())},emit(d,p){this.onTime?.(d,p.len+p.delay,p.delay)},tween(d,p,g=o.delay){this.run(o.duration,v=>d(this.e(v)),p,g)}}));return Object.assign(c,f),D.useLayoutEffect(()=>{let d=0,p=0,g=!0;const v=()=>{!g||p||!c.visible||document.hidden||c.paused||c.hold||!c.job&&!c.wait||(p=requestAnimationFrame(_))},_=w=>{if(p=0,!g||!c.visible||c.paused||document.hidden||c.hold){d=0;return}let m=(d?Math.min(w-d,100):0)*c.speed;d=w;const E=c.job;if(E){c.elapsed+=m;const k=Math.min(c.elapsed-E.delay,E.len);E.draw(k,Math.max(0,Math.min(k,m)),Gh(k,E.len)),c.emit(k+E.delay,E),k>=E.len&&c.job===E&&(E.repeat&&c.loop?(c.elapsed%=E.len+E.delay,E.done?.()):(c.stop(),E.done?.(),!c.job&&c.loop&&!c.reduced&&(c.wait=550))),b()}else c.wait&&(c.wait=Math.max(0,c.wait-m),!c.wait&&c.loop&&c.restart());(!c.job&&!c.wait||c.hold)&&(d=0),v()};c.wake=v;const z=()=>{d=0,v()};return document.addEventListener("visibilitychange",z),v(),()=>{g=!1,cancelAnimationFrame(p),document.removeEventListener("visibilitychange",z)}},[c]),D.useLayoutEffect(()=>{c.wake?.()}),c}const $t=o=>"./photos/"+o+".webp",ht=[["arch","Still forms","A study of light and space."],["coast","Riviera","Along the rocky coast."],["desert","Dunes","A landscape shaped by wind."],["chair","At home","Quiet corners and warm tones."],["poppy","Scarlet","An intimate look at color."],["arch2","Shadow","Light across concrete."]],$y=[["Camera",Tv],["Love",es],["Message",ty],["Write",Zv],["Audio",fy]];function Wy({c:o,m:f,w:b,h:c,demo:d}){const p=D.useRef(null),g=D.useRef({open:!1,vals:[0,0,0,0,0],p:0}).current,v=Math.min(c,b),_=Math.min(44,v*.164),z=Math.min(o.radius,(v-_)*.435);function w(){const m=g.open=!g.open,E=g.vals,k=g.p;m&&(g.label=""),f.run(o.duration+4*o.stagger,Y=>{g.p=Ge(k,+m,f.e(Y)),g.vals=E.map((L,G)=>me(Ge(L,+m,f.e(Y-(m?G:4-G)*o.stagger)),0,1.1))})}return D.useLayoutEffect(()=>{d&&w()},[]),s.jsxs("div",{className:"cover radial",onKeyDown:m=>{g.open&&m.key==="Escape"&&(m.stopPropagation(),w(),p.current.focus())},children:[s.jsx("button",{className:"hub",ref:p,"aria-label":"Toggle actions","aria-expanded":g.open,style:{width:Math.min(o.w,v*.25),height:Math.min(o.h,v*.25),borderRadius:o.r},onClick:w,children:s.jsx(Fu,{size:28,style:{transform:"rotate("+g.p*o.rotation+"deg)"}})}),$y.map(([m,E],k)=>{let Y=k*2*Math.PI/5,L=g.vals[k];return s.jsx("button",{disabled:!g.open,title:m,"aria-label":m,style:{width:_,height:_,opacity:me(L*2),transform:"translate("+z*L*Math.sin(Y)+"px,"+-z*L*Math.cos(Y)+"px) scale("+me(L,.35,1.06)+")"},onClick:()=>{g.label=m,w(),p.current.focus(),f.onAction?.(m)},children:s.jsx(E,{size:_*.45})},m)}),g.label&&s.jsxs("span",{role:"status",style:{top:"calc(50% + "+(Math.min(o.h,v*.25)/2+14)+"px)",color:f.preset==="Minimal"?o.accent:o.fg},children:[g.label," selected"]})]})}function Iy({m:o,c:f,w:b,h:c}){const d=D.useRef({x:0,t:0,start:1,rate:1,target:1}).current,p=b*f.w/100,g=(p+f.gap)*ht.length;D.useLayoutEffect(()=>{o.reduced||o.run(1e3*g/f.velocity,(_,z)=>{d.drag||(d.rate=Ge(d.start,d.target,o.e(d.t+=z)),d.x+=d.rate*f.velocity*z/1e3*(f.direction==="Left"?1:-1))},void 0,f.delay,!0)},[g]);function v(_){d.target=_,d.start=d.rate,d.t=0}return s.jsxs("div",{className:"cover reel",style:{gap:Math.min(f.gap,c*.08)},tabIndex:0,role:"group","aria-label":"Photo strip. Drag or use arrow keys.",onPointerEnter:()=>v(f.slow),onPointerLeave:()=>v(1),onFocus:()=>v(f.slow),onBlur:()=>v(1),onPointerDown:_=>{_.currentTarget.setPointerCapture(_.pointerId),d.drag=!0,d.left=_.clientX,d.startX=d.x},onPointerMove:_=>{d.drag&&!o.paused&&(d.x=d.startX+d.left-_.clientX,o.paint())},onLostPointerCapture:()=>{d.drag=!1,v(1)},onKeyDown:_=>{(_.key==="ArrowLeft"||_.key==="ArrowRight")&&(_.preventDefault(),d.x+=(p+f.gap)*(_.key==="ArrowRight"?1:-1),o.paint())},children:[Array.from({length:f.rows},(_,z)=>s.jsx("div",{style:{height:c*f.h/100/f.rows,display:"flex",gap:f.gap,transform:"translate3d("+-(((z?g/3-d.x:d.x)%g+g)%g)+"px,0,0)"},children:[...ht,...ht,...ht].map(([w,m],E)=>s.jsx("img",{src:$t(w),alt:z||E>=ht.length?"":m,style:{width:p},draggable:"false"},E))},z)),s.jsxs("small",{style:{fontSize:f.font},children:["FIG. 01   ",s.jsx("i",{}),"   STUDIES"]})]})}const Vh="View work",Py="See more";function e1({m:o,c:f,w:b,demo:c}){const d=D.useRef({vals:Array(Vh.length).fill(0),turn:0,locked:!1}).current;function p(g){const v=d.vals,_=d.turn;o.run(f.duration+(v.length-1)*f.stagger,z=>{d.vals=v.map((w,m)=>Ge(w,+g,me(o.e(z-(g?m:v.length-m-1)*f.stagger)))),d.turn=Ge(_,+g,o.e(z))})}return D.useLayoutEffect(()=>{c&&p(!0)},[]),s.jsxs("button",{className:"cta rolling",style:{minWidth:Math.min(b*.8,f.w),height:f.h,gap:Math.min(b*.08,f.gap),paddingInline:Math.min(b*.06,f.pad),fontSize:Math.min(b*.055,f.font)},"aria-label":"View work, see more","aria-pressed":d.locked,onPointerEnter:g=>{g.pointerType!=="touch"&&p(!0)},onPointerLeave:()=>p(d.locked),onFocus:g=>{g.target.matches(":focus-visible")&&p(!0)},onBlur:()=>p(d.locked),onClick:()=>{d.locked=!d.locked,p(d.locked),o.onAction?.()},children:[s.jsx("span",{"aria-hidden":"true",className:"letters",children:d.vals.map((g,v)=>s.jsx("span",{children:s.jsxs("span",{style:{transform:"translateY("+-g*1.4+"em)"},children:[s.jsx("b",{children:Vh[v]}),s.jsx("b",{children:Py[v]||" "})]})},v))}),s.jsx(xv,{size:22,style:{transform:"rotate("+-d.turn*f.rotation+"deg)"}})]})}const Xh=[["Home",Fv],["Explore",qv],["Layers",$h],["Saved",Iu],["Profile",Hy]];function t1({c:o,m:f,w:b,h:c,demo:d}){const p=D.useId(),g=D.useRef(null),v=D.useRef({at:0,x:0,tail:0,slots:[1,0,0,0,0]}).current,_=Math.min(b*.86,o.w),z=Math.min(c*.5,o.h,Math.max(45,_*.205)),w=Math.min(o.pad,z*.23),m=_>265,E=m?1.05:0,k=(_-2*w)/(5+E),Y=z-2*w;function L(U){const te={...v};v.at=U,f.run(o.duration,V=>{let K=f.e(V),Ae=me(K);v.x=Ge(te.x,U,K),v.tail=Ge(te.tail,U,f.e(V-.23*o.duration,o.duration*.77)),v.slots=te.slots.map((He,Ve)=>Ge(He,+(U===Ve),Ae))},()=>f.onAction?.(Xh[U][0]))}D.useLayoutEffect(()=>{d&&L(2)},[]);let G=(v.x+(1+E)/2)*k,q=(v.tail+(1+E)/2)*k;const ee=Math.abs(G-q),we=k*(1+E),Se=Math.min(Y/2,o.r);return s.jsxs(s.Fragment,{children:[s.jsx("img",{className:"cover sky",src:$t("sky2"),alt:""}),s.jsxs("div",{className:"dock",ref:g,role:"group","aria-label":"Navigation",style:{width:_,height:z,padding:w,borderRadius:o.r},children:[s.jsxs("svg",{style:{position:"absolute",left:w,top:w,overflow:"visible",pointerEvents:"none"},width:_-2*w,height:Y,children:[s.jsx("defs",{children:s.jsxs("filter",{id:p,x:"-12%",y:"-25%",width:"124%",height:"150%",colorInterpolationFilters:"sRGB",children:[s.jsx("feGaussianBlur",{stdDeviation:Math.min(o.blur,Y*.22,ee*1.5)}),s.jsx("feColorMatrix",{type:"matrix",values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"})]})}),s.jsxs("g",{fill:o.accent,filter:ee>.1?"url(#"+p+")":void 0,children:[ee>.1&&s.jsxs(s.Fragment,{children:[s.jsx("rect",{x:q-we*.37,y:Y*.11,width:we*.74,height:Y*.78,rx:Se}),s.jsx("ellipse",{cx:(G+q)/2,cy:Y/2,rx:ee/2+6,ry:Y*.24*o.intensity})]}),s.jsx("rect",{x:G-we/2,width:we,height:Y,rx:Se})]})]}),Xh.map(([U,te],V)=>s.jsxs("button",{"aria-label":U,"aria-pressed":v.at===V,style:{width:k*(1+E*v.slots[V]),fontSize:Math.min(o.font,k*.28),color:Math.abs((V+.5+E*(v.slots.slice(0,V).reduce((K,Ae)=>K+Ae,0)+v.slots[V]/2))*k-(G+q)/2)<(ee+we)*.46?o.bg:o.fg},onClick:()=>L(V),onKeyDown:K=>{if(!["ArrowLeft","ArrowRight"].includes(K.key))return;K.preventDefault();let Ae=(V+(K.key==="ArrowRight"?1:4))%5;g.current.querySelectorAll("button")[Ae].focus(),L(Ae)},children:[s.jsx(te,{size:Math.min(21,k*.48),strokeWidth:1.85}),m&&s.jsx("span",{style:{width:E*k*v.slots[V],opacity:v.slots[V]**3},children:U})]},U))]})]})}const Wr=[["Form",zv],["Depth",$h],["Logic",By]];function n1({c:o,m:f,w:b,h:c,demo:d}){const p=D.useRef({i:-1,at:-1,values:[0,0,0],points:Wr.map(()=>[.5,.5])}).current;function g(v,_=.5,z=.5){if(v!==-1&&(p.points[v]=[me(_),me(z)]),p.i===v&&!p.demo){f.paint();return}p.demo=!1,p.i=v;const w=p.values;f.tween(m=>p.values=w.map((E,k)=>Ge(E,+(k===v),me(m))))}return D.useLayoutEffect(()=>{d&&!f.reduced&&(p.demo=!0,f.run(1200+o.duration,v=>{const _=me(v/1200)*3;p.values=Wr.map((z,w)=>Math.max(0,1-Math.abs(_-w-.5)*1.45)*(1-f.e(v-1200))),p.points=Wr.map((z,w)=>[me(_-w),.5+.25*Math.sin(v/200)])}))},[]),s.jsx("div",{className:"lit-cards",style:{width:o.w+"%",height:o.h+"%",gap:Math.min(b*.04,o.gap)},children:Wr.map(([v,_],z)=>{const[w,m]=p.points[z],E=p.values[z],k=f.reduced?0:o.rotation*E,Y="radial-gradient("+o.radius+"px circle at "+w*100+"% "+m*100+"%, "+o.accent+", transparent 80%)";return s.jsx("button",{onPointerMove:L=>{const G=L.currentTarget.getBoundingClientRect();g(z,(L.clientX-G.left)/G.width,(L.clientY-G.top)/G.height)},onPointerLeave:()=>g(-1),onPointerCancel:()=>g(-1),onFocus:()=>g(z),onBlur:()=>g(-1),"aria-pressed":p.at===z,onClick:()=>{p.at=z,g(z),f.paint(),f.onAction?.(v)},children:s.jsxs("span",{className:"lit",style:{transform:"rotateX("+(1-2*m)*k+"deg) rotateY("+(w*2-1)*k+"deg)"},children:[s.jsx("span",{className:"cover",style:{background:Y,opacity:me(o.intensity*E)}}),s.jsxs("span",{className:"inner",style:{padding:Math.min(b*.033,o.pad)},children:[s.jsx("span",{className:"cover",style:{background:Y,opacity:.18*o.intensity*E}}),s.jsx(_,{strokeWidth:1.3,size:Math.min(28,b*.06)}),s.jsxs("span",{style:{fontSize:Math.min(o.font,b*.047)},children:[s.jsxs("small",{children:["0",z+1]}),v]})]})]})},v)})})}function a1({c:o,m:f,demo:b,w:c}){const d=D.useRef({index:0,prev:2,p:1,q:1,zoom:0,hold:!1}).current,p=Math.max(o.interval,o.duration+o.textDelay);function g(z=1,w=!1,m=!1){w||(d.prev=d.index,d.oldZoom=d.zoom,d.index=(d.index+z+3)%3),f.hold=!1,d.manual=m||!w,f.run(p,(E,k,Y)=>{d.zoom=f.reduced?0:Y,d.p=w?1:me(f.e(E));const L=Math.min(o.textDelay,o.duration*.4);d.out=w?0:1-me(f.e(E,L)),d.q=w?1:me(f.e(E-o.textDelay)),E>=o.duration+o.textDelay&&(d.manual=!1,f.hold=d.hold||d.local)},()=>{f.loop&&!f.reduced&&g()},w?0:o.delay)}function v(z,w){d[z]=w,d.hold=!!(d.hover||d.focus),f.hold=!d.manual&&(d.hold||d.local),f.paint(),f.wake()}D.useLayoutEffect(()=>{(!f.reduced||b)&&g(1,!b)},[]);const _=ht[d.index];return s.jsxs("div",{className:"cover slider",onPointerEnter:z=>{z.pointerType==="mouse"&&v("hover",!0)},onPointerLeave:()=>v("hover",!1),onFocus:z=>{z.target.matches(":focus-visible")&&v("focus",!0)},onBlur:()=>v("focus",!1),onPointerDown:z=>{d.start=z.clientX,z.target.closest("button")||z.currentTarget.setPointerCapture(z.pointerId)},onPointerUp:z=>{let w=z.clientX-d.start;Math.abs(w)>35&&g(w<0?1:-1,!1,!0)},children:[d.p<1&&s.jsx("img",{className:"cover",src:$t(ht[d.prev][0]),alt:"",style:{transform:"scale("+(1+(o.scale-1)*(d.oldZoom??1))+")"}}),s.jsx("img",{className:"cover",src:$t(_[0]),alt:_[1],style:{opacity:d.p,transform:"scale("+(1+(o.scale-1)*d.zoom)+")"}}),s.jsx("div",{className:"cover shade"}),s.jsxs("div",{className:"slide-info",style:{padding:Math.min(o.pad,c*.08)},children:[s.jsxs("div",{style:{opacity:d.out>0?d.out:d.q,transform:"translateY("+(d.out>0?-1:1)*o.distance*(1-(d.out>0?d.out:d.q))+"px)"},children:[s.jsxs("small",{children:["0",(d.out>0?d.prev:d.index)+1," / 03"]}),s.jsx("div",{className:"display",children:d.out>0?ht[d.prev][1]:_[1]}),s.jsx("span",{children:d.out>0?ht[d.prev][2]:_[2]})]}),s.jsxs("div",{className:"arrows",children:[s.jsx("button",{"aria-label":d.local?"Resume slides":"Pause slides",onClick:()=>v("local",!d.local),children:d.local?s.jsx(Ph,{}):s.jsx(Ih,{})}),s.jsx("button",{"aria-label":"Previous slide",onClick:()=>g(-1,!1,!0),children:s.jsx(Jh,{})}),s.jsx("button",{"aria-label":"Next slide",onClick:()=>g(1,!1,!0),children:s.jsx(Fh,{})})]})]}),s.jsx("div",{className:"progress",style:{transform:"scaleX("+d.zoom+")"}})]})}function l1({c:o,m:f,w:b,h:c,demo:d}){const p=Math.min(o.diameter,b*.82,c*.84),g=D.useRef({p:0,x:b/2,y:c/2}).current;function v(w,m,E=1){const k=g.x,Y=g.y,L=g.p;if(g.auto=!1,g.target=E,f.reduced){g.p=E,g.x=w,g.y=m,f.paint();return}const G=E===1&&L===1?0:o.duration;G===0&&E===1&&L===1?f.run(Math.min(65,o.duration),q=>{const ee=f.e(q,Math.min(65,o.duration));g.x=Ge(k,w,ee),g.y=Ge(Y,m,ee)},void 0,0):f.run(G,q=>{g.p=me(Ge(L,E,f.e(q))),E&&(g.x=w,g.y=m)})}function _(w){if(f.paused)return;const m=w.currentTarget.getBoundingClientRect(),E=w.clientX-m.left,k=w.clientY-m.top;!g.target||g.auto||g.p===1?v(E,k):(g.x=E,g.y=k)}const z=()=>v(g.x,g.y,0);return D.useLayoutEffect(()=>{d&&!f.reduced&&(g.auto=!0,f.run(o.duration*2+950,w=>{g.x=f.w*(.26+.48*me(w/(950+o.duration*2))),g.y=f.h*(.5+.12*Math.sin(w/280)),g.p=me(Math.min(f.e(w),1-f.e(w-o.duration-950)))}))},[]),s.jsxs("div",{className:"cover inspector",role:"group","aria-label":"Magnify sand. Use arrow keys to pan.",tabIndex:0,onPointerMove:_,onPointerEnter:_,onPointerLeave:z,onPointerDown:w=>{w.currentTarget.setPointerCapture(w.pointerId),_(w)},onPointerUp:w=>{w.pointerType!=="mouse"&&z()},onPointerCancel:z,onFocus:w=>{w.target.matches(":focus-visible")&&v(b/2,c/2)},onBlur:z,onKeyDown:w=>{w.key==="Escape"&&z(),w.key.startsWith("Arrow")&&(w.preventDefault(),v(me(g.x+(w.key==="ArrowRight"?15:w.key==="ArrowLeft"?-15:0),0,b),me(g.y+(w.key==="ArrowDown"?15:w.key==="ArrowUp"?-15:0),0,c)))},children:[s.jsx("img",{src:$t("sand"),className:"cover",alt:"Wind ripples in sand"}),s.jsx("div",{className:"loupe",style:{width:p,height:p,transform:"translate3d("+(g.x-p/2)+"px,"+(g.y-p/2)+"px,0) scale("+g.p+")",outline:o.thickness+"px solid "+o.accent},children:s.jsx("img",{src:$t("sand"),alt:"",style:{width:b,height:c,left:p/2-g.x,top:p/2-g.y,transformOrigin:g.x+"px "+g.y+"px",transform:"scale("+o.scale+")"}})}),s.jsxs("small",{style:{fontSize:o.font},children:["+   ",o.scale.toFixed(1),"×"]})]})}const Ir=[ht[1],ht[3],ht[2],ht[4],ht[0]];function i1({c:o,m:f,w:b,h:c,demo:d}){const p=D.useRef({at:0,vals:[1,0,0,0,0],a:1,open:!1}).current,g=D.useRef(null),v=D.useRef([]);function _(E){if(E===p.at||p.open)return;p.at=E;const k=p.vals;f.run(o.duration+o.textDelay,Y=>{p.vals=k.map((L,G)=>Ge(L,+(E===G),me(f.e(Y)))),p.a=me(f.e(Y-o.textDelay))})}function z(){p.open=!p.open,f.paint(),requestAnimationFrame(()=>{p.open?g.current?.focus():v.current[p.at]?.focus()}),p.open&&f.onAction?.(Ir[p.at][1])}D.useLayoutEffect(()=>{d&&_(2)},[]);const w=Math.max(o.share/100,b<330?.52:.42),m=Math.min(o.gap,b*.022);return s.jsxs("div",{className:"cover panels",style:{gap:m},onKeyDown:E=>{E.key==="Escape"&&p.open&&(E.stopPropagation(),z())},children:[Ir.map(([E,k,Y],L)=>{let G=L===p.at;return s.jsxs("button",{ref:q=>v.current[L]=q,style:{width:(b-m*4)*Ge((1-w)/4,w,p.vals[L])},"aria-pressed":G,"aria-label":(G?"Open ":"Select ")+k,onFocus:q=>{q.target.matches(":focus-visible")&&_(L)},onPointerEnter:q=>{q.pointerType==="mouse"&&_(L)},onClick:()=>G?z():_(L),children:[s.jsx("img",{src:$t(E),alt:"",className:"cover"}),s.jsx("span",{className:"cover shade"}),G?s.jsxs("span",{className:"caption",style:{padding:Math.min(o.pad,b*.043),width:(b-4*m)*w,transform:"translateY("+(1-p.a)*o.distance+"px)",opacity:p.a},children:[s.jsx("span",{className:"display",style:{fontSize:Math.min(o.font,b*.08)},children:k}),s.jsx("span",{children:Y}),s.jsx(Pr,{size:25})]}):s.jsxs("small",{children:["0",L+1]})]},k)}),p.open&&s.jsxs("button",{className:"cover story",ref:g,"aria-label":"Close story",onClick:z,children:[s.jsx("img",{className:"cover",src:$t(Ir[p.at][0]),alt:""}),s.jsx("span",{className:"cover shade"}),s.jsx("span",{className:"display",children:Ir[p.at][1]}),s.jsx(xi,{})]})]})}function r1({m:o,c:f,w:b,h:c}){const d=D.useId(),p=f.radius,g=D.useRef({angle:0,rate:1,target:1,start:1,t:0,dir:1,p:0}).current;D.useLayoutEffect(()=>{o.reduced||o.run(f.period*1e3,(m,E)=>{const k=o.e(g.t+=E);g.rate=Ge(g.start,g.target,k),g.p=me(Ge(g.initial||0,g.over?1:0,k)),g.angle=(g.angle+E*360*g.rate*g.dir/(f.period*1e3))%360},void 0,f.delay,!0)},[]);const v=m=>{g.over=m,g.initial=g.p,g.start=g.rate,g.target=m?f.boost:1,g.t=0};let _=Math.min(2*(p+f.font+6),c*.8,b*.84),z=2*Math.PI*p;const w=f.wording||"•";return s.jsxs("button",{className:"seal",style:{width:_,height:_},"aria-label":w+" Reverse rotation","aria-pressed":g.dir===-1,onPointerEnter:()=>v(!0),onPointerLeave:()=>v(!1),onFocus:()=>v(!0),onBlur:()=>v(!1),onClick:()=>{g.dir*=-1,o.paint(),o.onAction?.()},children:[s.jsxs("svg",{viewBox:[-p-f.font,-p-f.font,2*(p+f.font),2*(p+f.font)].join(" "),style:{transform:"rotate("+g.angle+"deg)"},children:[s.jsx("defs",{children:s.jsx("path",{id:d,d:`M 0 -${p} A ${p} ${p} 0 1 1 0 ${p} A ${p} ${p} 0 1 1 0 -${p}`})}),s.jsx("text",{fill:f.fg,fontSize:f.font,letterSpacing:2,xmlSpace:"preserve",children:s.jsx("textPath",{href:"#"+d,textLength:z-3,lengthAdjust:"spacingAndGlyphs",children:w})})]}),s.jsx(Pr,{className:"seal-arrow",color:f.accent,style:{transform:"rotate("+g.p*f.rotation+"deg)"},strokeWidth:1.25})]})}const s1=D.memo(function(){return s.jsx("svg",{className:"cover contours",viewBox:"0 0 440 300",preserveAspectRatio:"none","aria-hidden":"true",children:Array.from({length:42},(f,b)=>s.jsx("path",{d:`M -30 ${-68+b*5.6} C ${110+b*3} ${34-b*.4} ${140-b*2} ${4+b*2.1} ${295+b*2.3} -30 M -60 ${257+b*4.1} C ${125+b*4.6} ${112+b*5.2} ${210+b*3.2} ${402-b*6} 480 ${72+b*4.1}`,stroke:"var(--accent)",strokeWidth:".75",opacity:.17+.55*Math.sin(b/42*Math.PI)**2,fill:"none"},b))})});function o1({c:o,m:f,w:b,h:c,demo:d}){const p=D.useRef({x:0,y:0,ok:!1}).current;function g(z,w,m=!1){if(f.reduced||f.paused)return;let E=p.x,k=p.y;f.run(m?o.duration:Math.min(115,o.duration),Y=>{let L=m?f.e(Y):1-(1-me(Y/Math.min(115,o.duration||1)))**3;p.x=Ge(E,z,L),p.y=Ge(k,w,L)},void 0,m?o.delay:0),o.duration||(p.x=z,p.y=w)}function v(z){let w=z.currentTarget.getBoundingClientRect(),m=z.clientX-w.left-b/2,E=z.clientY-w.top-c/2,k=Math.hypot(m,E),Y=k/o.attraction;if(Y>=1){p.away||g(0,0,!0),p.away=!0;return}p.away=!1;let L=Math.min(1,(1-Y)*3.5)/Math.max(k,o.attraction*.52);g(m*L,E*L)}D.useLayoutEffect(()=>{d&&!f.reduced&&f.run(o.duration+380,z=>{let w=z<380?Math.sin(me(z/380)*Math.PI*.5):1-f.e(z-380);p.x=.95*w,p.y=-.42*w})},[]);const _=z=>"translate3d("+p.x*z+"px,"+p.y*z+"px,0)";return s.jsxs("div",{className:"cover magnetic",onPointerMove:v,onPointerDown:v,onPointerLeave:()=>{p.away=!0,g(0,0,!0)},onPointerCancel:()=>g(0,0,!0),children:[s.jsx(s1,{}),s.jsxs("button",{className:"cta",style:{transform:_(o.distance),height:Math.min(c*.5,o.h),minWidth:Math.min(b*.78,o.w),paddingInline:Math.min(b*.07,o.pad),gap:Math.min(b*.092,o.gap)},onClick:()=>{p.ok=!p.ok,f.paint(),f.onAction?.()},"aria-pressed":p.ok,children:[s.jsx("span",{style:{transform:_(o.textTravel)},children:p.ok?"Thank you":"Get in touch"}),s.jsx("span",{style:{transform:_(o.textTravel*1.5)},children:p.ok?s.jsx(bi,{size:21}):s.jsx(Pr,{strokeWidth:2,size:22})})]})]})}const Ku=["Available","Busy","Away","Offline"];function u1({c:o,m:f,demo:b}){const c=D.useRef({i:Ku.indexOf(o.status),p:0}).current,d=[o.accent,"#ec614f","#d88d21","#8b929a"][c.i];function p(){f.stop(),c.p=0,!f.reduced&&c.i!==3&&f.run(o.duration,g=>c.p=g<0?1:me(f.e(g)),void 0,o.delay,!0),f.paint()}return D.useLayoutEffect(p,[]),s.jsxs("button",{className:"status-badge",style:{gap:o.gap,paddingInline:o.pad},onClick:()=>{c.i=(c.i+1)%4,p(),f.onAction?.(Ku[c.i])},children:[s.jsx("span",{style:{background:d},children:c.i!==3&&!f.reduced&&s.jsx("i",{style:{background:d,opacity:o.opacity*(1-c.p),transform:"scale("+Ge(1,o.scale,c.p)+")"}})}),s.jsxs("span",{"aria-live":"polite",children:[Ku[c.i],o.support&&s.jsx("small",{children:o.support})]})]})}const c1=["The art of","slowing down."];function f1({m:o,c:f,demo:b,w:c,h:d,entered:p}){const g=D.useRef({time:1/0}).current;let v=0;const _=c1.map((w,m)=>{const E=f.split==="Line"?[w]:f.split==="Word"?w.split(" "):Array.from(w);return s.jsx("span",{className:"phrase",children:E.map((k,Y)=>{const L=o.e(g.time-v++*f.stagger),G=1-L;return s.jsxs("span",{style:{opacity:me(L),filter:G>0?"blur("+G*f.blur+"px)":"none",transform:"translateY("+G*f.distance+"px)"},children:[k,f.split==="Word"&&Y<E.length-1?" ":""]},Y)})},w)}),z=()=>o.run(f.duration+(v-1)*f.stagger,w=>g.time=w);return D.useLayoutEffect(()=>{(f.trigger==="Scroll"||b)&&z()},[p]),s.jsxs("button",{className:"cover rise-story","aria-label":"The art of slowing down. Replay reveal",onClick:z,children:[s.jsx("img",{className:"cover",src:$t("mist"),alt:""}),s.jsx("span",{className:"cover tint"}),s.jsxs("span",{role:"heading","aria-level":"2",className:"display",style:{fontSize:Math.min(c*.145,d*.248,f.font*Math.min(1.85,c/392))},children:[s.jsx("svg",{width:"28",height:"28",viewBox:"0 0 28 28",fill:"none",stroke:f.accent,"aria-hidden":"true",children:Array.from({length:16},(w,m)=>s.jsx("path",{d:"M14 11 V"+(m%2?4:0),transform:"rotate("+m*22.5+" 14 14)"},m))}),_]})]})}function d1({m:o,c:f,w:b,h:c,demo:d}){const p=D.useRef(null),g=D.useRef({pos:0}).current;function v(){o.stop(),g.auto=!1}D.useLayoutEffect(()=>{g.auto||(p.current.scrollTop=c*g.pos)},[c]),D.useLayoutEffect(()=>{d&&!o.reduced&&(g.auto=!0,o.run(f.duration*3,z=>{let w=me(Math.floor(z/(f.duration||1)),0,2);g.pos=w+me(o.e(z-w*f.duration)),p.current.scrollTop=g.pos*p.current.clientHeight},()=>g.auto=!1))},[]);const _=Math.min(f.offset,c*(1-f.h/100)/3.5);return s.jsx("div",{className:"cover runway",tabIndex:0,"aria-label":"Stacked stories, scroll or use arrow keys",ref:p,onWheel:v,onPointerDown:v,onTouchStart:v,onScroll:z=>{!g.auto&&!o.paused&&(g.pos=z.currentTarget.scrollTop/z.currentTarget.clientHeight,o.paint())},onKeyDown:z=>{v(),["ArrowDown","ArrowUp"].includes(z.key)&&(z.preventDefault(),p.current.scrollTop=(Math.round(g.pos)+(z.key==="ArrowDown"?1:-1))*p.current.clientHeight)},children:s.jsx("div",{style:{height:"400%"},children:s.jsx("div",{className:"sticky",style:{height:c},children:ht.slice(0,4).map(([z,w,m],E)=>{const k=Math.max(0,g.pos-E),Y=Math.max(6,(c*(1-f.h/100)-3*_)/2)+E*_;return s.jsxs("article",{style:{top:Y,width:f.w+"%",height:f.h+"%",padding:Math.min(f.pad,b*.04),transform:"translateY("+me(E-g.pos)*c+"px) scale("+(1-k*f.reduction)+")"},children:[s.jsxs("div",{children:[s.jsxs("small",{children:["0",E+1," / 04"]}),s.jsx("div",{className:"display",style:{fontSize:Math.min(b*.07,f.font)},children:w}),s.jsx("span",{children:m})]}),s.jsx("img",{src:$t(z),alt:w})]},z)})})})})}const Qh=["Index","Studio","Contact"];function p1({c:o,m:f,w:b,demo:c}){const d=D.useRef({active:0,over:-1,values:[[0,1],[0,0],[0,0]]}).current;function p(g,v=!1){v&&(d.active=g,f.onAction?.(Qh[g])),d.over=g;const z=d.values.map(([w,m],E)=>{const k=g===E||d.active===E;return w===m&&k&&(w=m=o.style==="Center"?.5:0),[w,m,k?0:o.style==="Center"?.5:1,k?1:o.style==="Center"?.5:1]});f.tween(w=>d.values=z.map(([m,E,k,Y])=>[Ge(m,k,me(w)),Ge(E,Y,me(w))]))}return D.useLayoutEffect(()=>{c&&p(1,!0)},[]),s.jsx("nav",{className:"trace-nav display","aria-label":"Page",style:{fontSize:Math.min(b/(f.preset==="Editorial"?11.7:14),o.font),gap:Math.min(o.gap,b*.069)},children:Qh.map((g,v)=>s.jsx("button",{onFocus:()=>p(v),onBlur:()=>p(-1),onPointerEnter:()=>p(v),onPointerLeave:()=>p(-1),onClick:()=>p(v,!0),"aria-pressed":d.active===v,children:s.jsxs("span",{children:[g,[0,...o.style==="Double"?[1]:[]].map(_=>s.jsx("i",{style:{height:o.thickness,bottom:-(o.offset+_*(o.thickness+3)),transform:"translateX("+(_?-1:1)*d.values[v][0]*100+"%) scaleX("+(d.values[v][1]-d.values[v][0])+")",transformOrigin:_?"right":"left"}},_))]})},g))})}function h1({m:o,c:f,entered:b,demo:c}){const d=D.useRef({p:1}).current,p=()=>o.tween(_=>d.p=Math.max(0,Math.min(1,_)));D.useLayoutEffect(()=>{(f.trigger==="Scroll"||c)&&p()},[b]);let[g,v]={Up:[0,-1],Down:[0,1],Left:[-1,0],Right:[1,0]}[f.direction];return s.jsxs("button",{className:"cover veil-button",onClick:p,"aria-label":"Replay curtain",children:[s.jsx("img",{className:"cover",src:$t("poppy"),alt:"Scarlet poppy on black",style:{transform:"scale("+(1+(1-d.p)*(f.scale-1))+")"}}),s.jsx("span",{className:"cover",style:{background:f.accent,transform:"translate3d("+100*g*d.p+"%,"+100*v*d.p+"%,0)"}}),s.jsx("small",{style:{left:f.pad,bottom:f.pad,fontSize:f.font},children:"FLORA / 01"})]})}const $u=["orbit","drift","pulse","glide"];function ac(o,f,b={}){return{...o.base,...o.variants[f],...b,preset:f}}function m1({Scene:o,c:f,...b}){const c=Fy(f,b);return s.jsx(o,{m:c,c:f,...b})}function g1({Scene:o,item:f,preset:b="Editorial",changes:c,sequence:d=0,paused:p=!1,speed:g=1,loop:v=$u.includes(f.id),onTime:_,autoDemo:z=!1,onAction:w}){const m=D.useRef(null),[E,k]=D.useState([0,0]),[Y,L]=D.useState(!1),[G,q]=D.useState(!1),[ee,we]=D.useState(0),[Se,U]=D.useState(0),[te,V]=D.useState(()=>typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches),K=ac(f,b,c);D.useLayoutEffect(()=>{const Me=new ResizeObserver(([Z])=>k([Z.contentRect.width,Z.contentRect.height]));let Fe=!1;const ot=new IntersectionObserver(([Z])=>{const I=Z.isIntersecting&&Z.intersectionRatio>=.01;L(I),I&&!Fe&&we(ye=>ye+1),Fe=I},{threshold:[0,.01]});Me.observe(m.current),ot.observe(m.current);const Ne=m.current.closest("main"),B=new MutationObserver(()=>q(Ne.inert));return Ne&&(B.observe(Ne,{attributes:!0,attributeFilter:["inert"]}),q(Ne.inert)),()=>{Me.disconnect(),ot.disconnect(),B.disconnect()}},[]),D.useEffect(()=>{const Me=matchMedia("(prefers-reduced-motion: reduce)"),Fe=()=>V(Me.matches);return Me.addEventListener("change",Fe),()=>Me.removeEventListener("change",Fe)},[]);const[Ae,He]=E,Ve=JSON.stringify([f.id,b,K,Se,d,te]);return s.jsx("div",{className:"scene "+f.id+" "+b.toLowerCase(),ref:m,"data-preset":b,style:{"--bg":K.bg,"--fg":K.fg,"--accent":K.accent,"--type":K.font+"px","--weight":K.weight,"--fit":Math.min(1.5,Ae/420,He/260),"--round":(K.r||0)+"px"},children:Ae>0&&He>0&&ee>0&&s.jsx(m1,{Scene:o,item:f,w:Ae,h:He,c:K,preset:b,paused:p||G,visible:Y,entered:ee,reduced:te,onTime:_,speed:g,loop:v,onAction:w,restart:()=>U(Me=>Me+1),demo:!!(d||Se||z)},Ve)})}const v1=Object.assign({"../../experiments/Bloom/index.jsx":Wy,"../../experiments/Drift/index.jsx":Iy,"../../experiments/Flip/index.jsx":e1,"../../experiments/Flow/index.jsx":t1,"../../experiments/Focus/index.jsx":n1,"../../experiments/Glide/index.jsx":a1,"../../experiments/Lens/index.jsx":l1,"../../experiments/Muse/index.jsx":i1,"../../experiments/Orbit/index.jsx":r1,"../../experiments/Pull/index.jsx":o1,"../../experiments/Pulse/index.jsx":u1,"../../experiments/Rise/index.jsx":f1,"../../experiments/Stack/index.jsx":d1,"../../experiments/Trace/index.jsx":p1,"../../experiments/Veil/index.jsx":h1});function lc({item:o,...f}){return s.jsx(g1,{Scene:v1["../../experiments/"+o.name+"/index.jsx"],item:o,...f})}function y1({records:o}){return s.jsxs("section",{className:"hero",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"eyebrow",children:[s.jsx("i",{}),"Free Component Collection"]}),s.jsxs("h1",{children:["Small interactions.",s.jsx("br",{}),s.jsx("em",{children:"Remarkable experiences."})]})]}),s.jsxs("div",{className:"overview",children:[s.jsx("p",{children:"Explore live Framer components, fine-tune their motion, and shortlist the ones worth building."}),s.jsx("div",{className:"stats",children:["Components","Shortlisted","Approved","Rejected"].map((f,b)=>s.jsxs("div",{children:[s.jsx("strong",{children:String(b?Object.values(o).filter(c=>c.status===f).length:Gt.length).padStart(2,"0")}),s.jsx("span",{children:f})]},f))})]})]})}function b1({item:o,r:f,update:b,open:c,toggle:d,chosen:p}){const[g,v]=D.useState(0);return s.jsxs("article",{className:"card","aria-label":o.name,children:[s.jsxs("div",{className:"preview",children:[s.jsx(lc,{item:o,preset:f.preset,changes:f.settings[f.preset],sequence:g}),s.jsx("span",{className:"number",children:o.number}),s.jsxs("div",{className:"overlay",children:[s.jsx(Le,{icon:es,label:(f.favorite?"Unfavorite ":"Favorite ")+o.name,"aria-pressed":f.favorite,active:f.favorite,onClick:()=>b({favorite:!f.favorite})}),s.jsx(Le,{icon:ay,label:"Expand "+o.name,onClick:c})]}),s.jsx(Le,{icon:ts,label:"Replay "+o.name,className:"again",onClick:()=>v(g+1)})]}),s.jsxs("div",{className:"summary",children:[s.jsxs("div",{className:"row",children:[s.jsxs("div",{className:"card-title",children:[s.jsx("button",{onClick:c,children:o.name}),s.jsx("span",{className:"free",children:"Free"})]}),s.jsx(ls,{r:f,update:b})]}),s.jsx("p",{children:o.title}),s.jsx("p",{className:"full-copy",children:o.description}),s.jsxs("div",{className:"row tags",children:[s.jsxs("span",{children:[s.jsx(Ey,{}),o.category]}),s.jsxs("span",{children:[s.jsx(Nv,{}),o.difficulty]}),s.jsxs("span",{children:[s.jsx(uy,{}),o.trigger]}),s.jsx(Le,{icon:p?bi:Pu,active:p,"aria-pressed":p,label:(p?"Remove from comparison":"Add to comparison")+" · "+o.name,onClick:d})]})]})]})}const Ju=o=>[...new Set(Gt.map(f=>f[o]))].sort(),yi={category:"All categories",difficulty:"Any difficulty",trigger:"All interactions",status:"All statuses",favorites:!1},Tn=["Component number","Name A–Z","Highest score","Lowest score","Difficulty"];function x1({records:o,open:f,change:b,view:c,layout:d,setLayout:p,picks:g,toggle:v}){const[_,z]=D.useState(""),[w,m]=D.useState(yi),[E,k]=D.useState(Tn[0]),[Y,L]=D.useState(!1),G=D.useRef(null);D.useEffect(()=>{const U=te=>{te.key==="/"&&!te.target.closest("input,textarea,select,dialog")&&!document.querySelector("dialog[open]")&&(te.preventDefault(),G.current.focus())};return window.addEventListener("keydown",U),()=>window.removeEventListener("keydown",U)},[]);const q=(U,te,V)=>s.jsx(ra,{label:V,options:[yi[U],...te],value:w[U],change:K=>m({...w,[U]:K})}),ee=Object.keys(w).filter(U=>U!=="category"&&w[U]!==yi[U]).length,we=Gt.filter(U=>{let te=o[U.id];return(c==="Gallery"||te.status==="Shortlisted")&&(!w.favorites||te.favorite)&&["category","difficulty","trigger","status"].every(V=>w[V]===yi[V]||w[V]===(U[V]||te[V]))&&[U.number,U.name,U.title,U.description,U.category,U.trigger].join(" ").toLowerCase().includes(_.trim().toLowerCase())}).sort((U,te)=>{const V=(K,Ae)=>(tc(o[K.id])??1/0*Ae)*Ae;if(E===Tn[1])return U.name.localeCompare(te.name);if(E===Tn[2]||E===Tn[3]){const K=E===Tn[2]?-1:1;return V(U,K)-V(te,K)}if(E===Tn[4]){const K=["Easy","Intermediate","Advanced"];return K.indexOf(U.difficulty)-K.indexOf(te.difficulty)}return 0}),Se=()=>{z(""),m(yi),k(Tn[0])};return s.jsxs(s.Fragment,{children:[c==="Gallery"?s.jsx(y1,{records:o}):s.jsxs("section",{className:"subhero",children:[s.jsxs("div",{className:"eyebrow",children:[s.jsx(Iu,{size:15}),"Saved decisions"]}),s.jsxs("h1",{children:["Shortlisted ",s.jsx("em",{children:"components."})]})]}),s.jsxs("div",{className:"toolbar",children:[s.jsxs("div",{className:"search",children:[s.jsx(wy,{size:18}),s.jsx("input",{ref:G,"aria-label":"Search components",placeholder:"Search components...",value:_,onChange:U=>z(U.target.value)}),_?s.jsx(Le,{icon:xi,label:"Clear search",onClick:()=>z("")}):s.jsx("kbd",{children:"/"})]}),s.jsxs("div",{className:"primary-filters",children:[q("category",Ju("category"),"Category"),s.jsxs("button",{className:"btn filter"+(ee?" chosen":""),"aria-label":"Filters","aria-expanded":Y,onClick:()=>L(!Y),children:[s.jsx(jy,{}),"Filters",ee?" · "+ee:""]})]}),s.jsxs("div",{className:"sort-view",children:[s.jsxs(ra,{label:"Sort by",className:"order",options:Tn,value:E,change:k,children:[s.jsx(yv,{size:17}),s.jsx("span",{children:E===Tn[0]?"Default":E})]}),s.jsxs("div",{className:"toggle",children:[s.jsx(Le,{icon:Wh,active:d==="Grid",label:"Grid view",onClick:()=>p("Grid")}),s.jsx(Le,{icon:Pv,active:d==="List",label:"List view",onClick:()=>p("List")})]})]})]}),Y&&s.jsxs("div",{className:"extra",children:[q("difficulty",Ju("difficulty"),"Difficulty"),q("trigger",Ju("trigger"),"Interaction"),q("status",as,"Evaluation status"),s.jsxs("button",{className:"btn"+(w.favorites?" chosen":""),"aria-pressed":w.favorites,onClick:()=>m({...w,favorites:!w.favorites}),children:[s.jsx(es,{}),"Favorites"]}),s.jsx("button",{className:"subtle",onClick:Se,children:"Clear all"})]}),we.length?s.jsx("section",{className:"cards "+d,"aria-label":"Component collection",children:we.map(U=>{const te=o[U.id],V=U.id+":"+te.preset;return s.jsx(b1,{r:te,item:U,update:K=>b(U.id,K),open:()=>f(U.id),chosen:g.includes(V),toggle:()=>v(V)},U.id)})}):s.jsxs("div",{className:"empty",children:[s.jsx("h2",{children:c==="Shortlisted"&&!Object.values(o).some(U=>U.status==="Shortlisted")?"Your shortlist is empty.":"No matching components."}),c==="Shortlisted"?s.jsx("p",{children:"Choose Shortlisted from a component’s decision menu in the gallery."}):null,s.jsx("button",{className:"btn",onClick:Se,children:"Clear filters"})]})]})}function w1({r:o,update:f}){const[b,c]=D.useState(!1);return s.jsxs("div",{className:"evaluation",children:[s.jsxs("div",{className:"row",children:[s.jsx(ls,{r:o,update:f}),s.jsx(tm,{r:o})]}),s.jsx("p",{children:"Rate all eight criteria to see your weighted score. Select a rating again to clear it."}),Object.entries(ia).map(([d,p])=>s.jsxs("fieldset",{children:[s.jsxs("legend",{children:[d," ",s.jsxs("small",{children:[p,"%"]})]}),s.jsx("div",{className:"ratings",children:Array.from({length:10},(g,v)=>s.jsx("button",{"aria-pressed":o.ratings[d]===v+1,onClick:()=>{const _={...o.ratings};_[d]===v+1?delete _[d]:_[d]=v+1,f({ratings:_})},children:v+1},v))})]},d)),s.jsxs("label",{children:["Personal notes",s.jsx("textarea",{value:o.notes,onChange:d=>f({notes:d.target.value}),rows:"4",placeholder:"What would you change?"})]}),b?s.jsxs("div",{className:"row",children:[s.jsx("button",{className:"btn solid",onClick:()=>{f({ratings:{},notes:"",status:ec().status}),c(!1)},children:"Clear evaluation"}),s.jsx("button",{onClick:()=>c(!1),children:"Cancel"})]}):s.jsxs("button",{className:"btn",onClick:()=>c(!0),children:[s.jsx(ts,{})," Reset evaluation"]})]})}function S1({records:o,merge:f,close:b}){const[c,d]=D.useState(null),[p,g]=D.useState("");return s.jsx(nm,{close:b,label:"Evaluation data",children:s.jsxs("div",{className:"exchange",children:[s.jsx("p",{children:"Ratings, decisions, notes, favorites and saved presets live in this browser. Export a backup to move them to another device."}),s.jsx("div",{className:"row",children:["json","csv"].map(v=>s.jsxs("button",{className:"btn",onClick:()=>Xy(o,v),children:[s.jsx(Gv,{}),"Export ",v.toUpperCase()]},v))}),s.jsxs("label",{className:"btn upload",children:[s.jsx(Dy,{}),"Import JSON or CSV",s.jsx("input",{type:"file",accept:".json,.csv",onChange:async v=>{let _=v.target.files[0];if(_){v.target.value="",d(null),g("");try{d(Qy(await _.text()))}catch{g("Could not read that file. Choose a VectorVibe Lab export.")}}}})]}),p&&s.jsx("p",{role:"alert",children:p}),c&&s.jsxs(s.Fragment,{children:[s.jsxs("p",{children:["Replace ",Object.keys(c).length," matching records? This will overwrite their saved preferences and ratings."]}),s.jsx("button",{className:"btn solid",onClick:()=>{f(c),b()},children:"Confirm import"})]})]})})}const E1=`# Build Flow — Liquid Gooey Navigation

Create an independently reusable React component named Flow for product designers building compact navigation. Switch tabs with a liquid indicator that stretches and snaps into place. Typical placements include portfolio sections, app dock, mobile tab bar. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A five-stop floating ivory dock on a cloudscape. Pair Home, Explore, Layers, Saved and Profile icons with a dark moving capsule. Show the current label beside its icon. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 340 × 64 px, 7 px inset, inactive icons 20 px, active stop twice the inactive width, full rounding. Inter for primary text at 14px nominal size and weight 550. Use IBM Plex Mono for technical captions. Map background, ink and accent to #ffffff, #18222b and #192632. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Start on Home. Hover highlights an icon. On click or arrow key, expand the destination slot while contracting the origin. Translate two dark seeds between their measured centers, delaying the tail by 23% of the duration. Bridge the gap with a thinning oval. Pull the tail into the lead and settle to one capsule. Stretch in proportion to the number of stops crossed. Keep icons and text outside the SVG filter. 650 ms per transition with 0 ms initial delay. Use a unit-mass spring with stiffness 165 and damping 17, normalized to the duration and settled at the endpoint. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Use a unique SVG filter id per instance. Apply Gaussian blur and alpha contrast to the solids only. Restart from the displayed coordinates on interruption. Expose the active stop through aria-pressed. Shrink the dock and hide the selected word below 300 px, retaining all five accessible names. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#ffffff",
  "fg": "#18222b",
  "accent": "#192632",
  "font": 14,
  "weight": 550,
  "duration": 650,
  "delay": 0,
  "ease": "Spring",
  "stiffness": 165,
  "damping": 17,
  "blur": 10,
  "intensity": 1,
  "w": 340,
  "h": 64,
  "pad": 7,
  "r": 32
}
\`\`\`

- **Minimal** — reduce the connecting stretch. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":507,"weight":500,"font":12,"ease":"Ease Out","intensity":0.5,"blur":6,"r":16} over the base.
- **Editorial** — show a softly shadowed dock against clouds.
- **Expressive** — increase elasticity and bridge length. Apply {"bg":"#ddedff","fg":"#140f39","accent":"#5039ec","duration":754,"weight":680,"font":15,"intensity":1.6,"blur":12,"damping":11} over the base.

## Verification

Test both directions, adjacent and end-to-end jumps. There must be one resting pill and no blurred labels. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Check filter bounds in nested clipped frames and map onSelect to a Framer event. Document the Framer conversion path as an estimate.
`,A1=`# Build Pull — Magnetic Button

Create an independently reusable React component named Pull for designers working on conversion-focused pages. Draw a call to action toward the pointer with independent text and arrow motion. Typical placements include contact links, project launches, booking actions. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A vivid vermilion pill with white type and an up-right arrow. Fine copper contour waves sweep across opposite corners of a nearly black field. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 182 × 60 px, 26 px horizontal padding, 18 px gap and 20 px arrow. Inter for primary text at 16px nominal size and weight 520. Use IBM Plex Mono for technical captions. Map background, ink and accent to #100e0e, #ffffff and #ff5028. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Rest at center. Within 120 px of center ease toward the pointer up to 20 px. Displace the label another 8 px and arrow 12 px at full pull. On exit spring all three back to zero. Press contracts to 94% and activation briefly confirms with a check. 500 ms for return with 0 ms initial delay. Use a unit-mass spring with stiffness 165 and damping 17, normalized to the duration and settled at the endpoint. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Measure the stationary wrapper, never the moving target. Damp successive pointer samples and keep just one return tween. Dispatch onAction on activation. Simulate attraction on touch down. Use a native button with visible keyboard focus and activation feedback. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#100e0e",
  "fg": "#ffffff",
  "accent": "#ff5028",
  "font": 16,
  "weight": 520,
  "duration": 500,
  "delay": 0,
  "ease": "Spring",
  "stiffness": 165,
  "damping": 17,
  "distance": 20,
  "attraction": 120,
  "textTravel": 8,
  "w": 182,
  "h": 60,
  "pad": 26,
  "gap": 18,
  "r": 32
}
\`\`\`

- **Minimal** — shorten reach and square off the corners. Apply {"bg":"#f1f0ec","fg":"#ffffff","accent":"#303032","duration":390,"weight":500,"font":14,"ease":"Ease Out","distance":11,"attraction":90,"textTravel":4,"r":9} over the base.
- **Editorial** — use warm contour lines and nested motion.
- **Expressive** — amplify arrow travel and pull range. Apply {"bg":"#220e31","fg":"#180727","accent":"#e3ff49","duration":580,"weight":680,"font":17,"distance":34,"attraction":165,"textTravel":12,"damping":10} over the base.

## Verification

Trace a circle through the field, click, leave rapidly and confirm a stable centered return. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Keep the pointer field inside the host frame. An outer overflow clip can cut off the moving CTA. Document the Framer conversion path as an estimate.
`,M1=`# Build Rise — Blur Reveal Typography

Create an independently reusable React component named Rise for editorial and brand designers. Bring type into focus one word, line, or letter at a time. Typical placements include hero titles, manifestos, chapter headings. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Center a two-line title over misty sunlit hills. The second line is italic. A small ornamental star sits above the title. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Title block up to 90% wide, 54 px display type at 420 px width, 0.99 line height, −0.03 em tracking. Instrument Serif for display text at 54px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #18231b, #fffdf5 and #fff4dc. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Reveal on viewport entry or manual replay. Start each word 30 px below baseline, 0 opacity, 12 px blur. Resolve all three together with 70 ms between starts. Allow character, word and line groups. Rest fully legible. Hover is passive and click replays. 800 ms per transition with 150 ms initial delay. Use cubic-bezier(0.16, 1, 0.3, 1). Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Segment by words or graphemes without breaking lines mid-word. Hide animated copies from assistive technology and supply one accessible heading. Observe the component viewport. Fit both lines to available width. Keep tap replay and an explicit manual mode. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#18231b",
  "fg": "#fffdf5",
  "accent": "#fff4dc",
  "font": 54,
  "weight": 400,
  "duration": 800,
  "delay": 150,
  "ease": "Custom",
  "stagger": 70,
  "blur": 12,
  "distance": 30,
  "split": "Word",
  "trigger": "Scroll",
  "curve": [
    0.16,
    1,
    0.3,
    1
  ]
}
\`\`\`

- **Minimal** — reveal whole lines with a lighter blur. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":624,"weight":500,"font":47,"ease":"Ease Out","split":"Line","blur":5,"distance":12} over the base.
- **Editorial** — stage word groups over the landscape.
- **Expressive** — stagger individual characters with extra lift. Apply {"bg":"#44092c","fg":"#fff1c1","accent":"#ffce59","duration":928,"weight":680,"font":57,"split":"Character","stagger":32,"blur":17,"distance":48} over the base.

## Verification

Show final text immediately for reduced motion. Validate grouped stagger, entry, repeated replay and unchanged line breaks. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Large live blur layers are costly. Provide a static final frame in the Framer editor. Document the Framer conversion path as an estimate.
`,z1=`# Build Glide — Cinematic Image Slider

Create an independently reusable React component named Glide for portfolio and hospitality teams. Crossfade editorial photographs with a slow zoom and timed captions. Typical placements include hotel suites, campaign lookbooks, project case studies. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Fill the frame with three architectural, coastal and desert studies. Place the slide index and title above a lower progress line with twin arrow controls. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Full bleed 3:2 stage, 42 px title, 11 px mono caption, 32 px inset and 34 px controls. Instrument Serif for display text at 42px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #191915, #fffdf7 and #fffdf7. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Open on the first photograph. Advance every 5000 ms. During each interval scale from 1 to 1.08. Fade incoming imagery over 800 ms and lift its caption 12 px after 150 ms. Track elapsed interval on the progress rule. Hover or focus holds autoplay. Arrows and horizontal swipes navigate immediately. 800 ms per crossfade with 0 ms initial delay. Use Ease In Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Use cover images with a stable aspect box, wrap the index and keep only the two transition layers. Use a single frame clock for zoom, advance and captions. Allow manual transitions during hover. Preserve vertical page scrolling. Require 35 px horizontal travel. Expose previous and next buttons and a local autoplay toggle. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#191915",
  "fg": "#fffdf7",
  "accent": "#fffdf7",
  "font": 42,
  "weight": 400,
  "duration": 800,
  "delay": 0,
  "ease": "Ease In Out",
  "interval": 5000,
  "textDelay": 150,
  "scale": 1.08,
  "distance": 12,
  "pad": 32
}
\`\`\`

- **Minimal** — slow the zoom and simplify titles. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":624,"weight":500,"font":37,"ease":"Ease Out","interval":6700,"scale":1.025,"distance":5} over the base.
- **Editorial** — pair the slow zoom with serif captions.
- **Expressive** — accelerate the slide rhythm and enlarge travel. Apply {"bg":"#2c092b","fg":"#ffffff","accent":"#f3ff8f","duration":928,"weight":680,"font":45,"interval":3700,"scale":1.2,"distance":26} over the base.

## Verification

Verify the last-to-first boundary, manual pause, reverse navigation and no stacked captions under rapid input. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Use an array of responsive image controls. Decode large assets before advancing and check touch gesture arbitration. Document the Framer conversion path as an estimate.
`,j1=`# Build Orbit — Rotating Circular Typography

Create an independently reusable React component named Orbit for identity designers and independent studios. Spin a circular text path around an independently moving arrow. Typical placements include contact seals, scroll cues, project links. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Set evenly spaced uppercase text around a centered north-east arrow on a lavender field. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 82 px baseline radius, 14 px circular type, 64 px arrow, 220 px hit area. Inter for primary text at 14px nominal size and weight 570. Use IBM Plex Mono for technical captions. Map background, ink and accent to #c4b6ed, #251949 and #251949. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Rotate clockwise continuously through 360° every 16 seconds. Hover ramps speed to double over 400 ms and turns the arrow 45°. Leaving ramps back without resetting angular phase. Activate to reverse direction. 400 ms for speed changes with 0 ms initial delay. Use Linear easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Fit a repeated string with SVG textPath, textLength and a unique path id. Accumulate signed elapsed angle. Give the button the full accessible name. Scale the entire seal to fit. Tap reverses. Focus mirrors hover. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#c4b6ed",
  "fg": "#251949",
  "accent": "#251949",
  "font": 14,
  "weight": 570,
  "duration": 400,
  "delay": 0,
  "ease": "Linear",
  "period": 16,
  "radius": 82,
  "rotation": 45,
  "wording": "EXPLORE WORK  •  EXPLORE WORK  •  ",
  "boost": 2
}
\`\`\`

- **Minimal** — use a small slow seal. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":312,"weight":500,"font":12,"ease":"Linear","period":24,"radius":72,"boost":1.4} over the base.
- **Editorial** — balance curved lettering with a bold arrow.
- **Expressive** — accelerate rotation and reverse it on hover. Apply {"bg":"#faca43","fg":"#1d2042","accent":"#bf3233","duration":464,"weight":680,"font":15,"period":8,"radius":88,"boost":-2} over the base.

## Verification

Hover mid-turn and confirm no jump. Resize, reverse and customize the text without a seam. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Check textPath ids across Framer duplicates and make radius safe for custom strings. Document the Framer conversion path as an estimate.
`,T1=`# Build Veil — Curtain Image Reveal

Create an independently reusable React component named Veil for art directors and photographers. Pull back a solid curtain as a photograph settles into frame. Typical placements include product reveals, photography portfolios, feature stories. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A full-bleed botanical study behind an opaque oxblood curtain. A fine mono series marker stays legible at the lower edge. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 100% cover, 3:2 preferred, 22 px inset and 11 px caption. Inter for primary text at 11px nominal size and weight 500. Use IBM Plex Mono for technical captions. Map background, ink and accent to #1e100e, #ffffff and #641827. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

On viewport entry hold the mask for 150 ms. Retract from 100% coverage to zero in the selected direction while the image scales from 1.18 to 1. Hover remains quiet. Activation replays. 1100 ms per transition with 150 ms initial delay. Use cubic-bezier(0.77, 0, 0.175, 1). Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Use a translated mask with overflow hidden. Cover all four directions and observe visibility. Place descriptive alt text on the photograph. Maintain a center crop. Tap restarts the reveal, with a manual-only trigger available. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#1e100e",
  "fg": "#ffffff",
  "accent": "#641827",
  "font": 11,
  "weight": 500,
  "duration": 1100,
  "delay": 150,
  "ease": "Custom",
  "scale": 1.18,
  "direction": "Up",
  "trigger": "Scroll",
  "curve": [
    0.77,
    0,
    0.175,
    1
  ],
  "pad": 22
}
\`\`\`

- **Minimal** — use a low-zoom left wipe. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":858,"weight":500,"font":10,"ease":"Ease Out","scale":1.05,"direction":"Left"} over the base.
- **Editorial** — stage a measured upward curtain.
- **Expressive** — sweep in from the side with deeper zoom. Apply {"bg":"#651213","fg":"#ffebb7","accent":"#ed4527","duration":1276,"weight":680,"font":12,"scale":1.36,"direction":"Right"} over the base.

## Verification

Verify every direction starts covered, finishes flush, and replays while already in view. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Expose a responsive image and direction enum. Avoid transform seams at fractional frame dimensions. Document the Framer conversion path as an estimate.
`,_1=`# Build Trace — Animated Underline Links

Create an independently reusable React component named Trace for designers of type-led websites. Draw a precise underline that exits through the opposite edge. Typical placements include studio navigation, filter menus, section anchors. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A single centered row of three generous type links with a thin contrasting underline. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 28 px labels, 26 px gap, 1.5 px line weight, 4 px offset, 44 px minimum hit height. Instrument Serif for display text at 28px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #ece5d7, #382620 and #943020. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Start with Index selected. Hover or focus another link to draw from left to right over 350 ms. On exit shrink toward the right. Selecting locks the new line. Support center-out and two parallel strokes. 350 ms per transition with 0 ms initial delay. Use Ease Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Scale pseudo layers or spans from the appropriate origin. Preserve current progress when crossing quickly. Use a pressed state and callback per item. Reduce type and gap proportionally. Tap a new link to change the persistent underline. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#ece5d7",
  "fg": "#382620",
  "accent": "#943020",
  "font": 28,
  "weight": 400,
  "duration": 350,
  "delay": 0,
  "ease": "Ease Out",
  "thickness": 1.5,
  "offset": 4,
  "style": "Sweep",
  "gap": 26
}
\`\`\`

- **Minimal** — draw from the center under sans labels. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":273,"weight":500,"font":24,"ease":"Ease Out","style":"Center","thickness":1} over the base.
- **Editorial** — use a fine left-to-right rule.
- **Expressive** — double the strokes and widen their gap. Apply {"bg":"#fa8c42","fg":"#23103a","accent":"#500aa3","duration":406,"weight":680,"font":30,"style":"Double","thickness":2,"offset":7} over the base.

## Verification

Tab each link, activate and exit. Only the selected link keeps its underline at rest. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Expose items and click events, reserving room for the second rule inside the frame. Document the Framer conversion path as an estimate.
`,N1=`# Build Stack — Sticky Stacking Cards

Create an independently reusable React component named Stack for storytelling teams and portfolio designers. Layer four illustrated stories with scroll-linked depth. Typical placements include project histories, services, travel journals. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Four numbered project cards combine a landscape, short heading and sentence inside a dedicated scrollport. Leave the top edges of earlier cards visible. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Cards 84% wide and 64% high with a 24 px top step and 0.04 scale reduction per level. Instrument Serif for display text at 28px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #c5c7bb, #262c24 and #fff9ee. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

First card rests in view. Scroll one viewport for each incoming card to rise from below. Shrink earlier layers by 4% per subsequent level while preserving a 24 px reveal. Reverse continuously on upward scroll. Hover is passive. Replay drives the same scroll positions. 950 ms per card in replay with 0 ms initial delay. Use Ease In Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Use a sticky stage within a four-viewport runway. Convert scrollTop into fractional card indices. Never trap page scroll at a boundary. Provide direct keyboard navigation. Reduce the vertical step as space tightens. Native touch scroll drives progress. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#c5c7bb",
  "fg": "#262c24",
  "accent": "#fff9ee",
  "font": 28,
  "weight": 400,
  "duration": 950,
  "delay": 0,
  "ease": "Ease In Out",
  "reduction": 0.04,
  "offset": 24,
  "w": 84,
  "h": 64,
  "pad": 16,
  "r": 12
}
\`\`\`

- **Minimal** — tighten the stack and reduce depth. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#ffffff","duration":741,"weight":500,"font":24,"ease":"Ease Out","reduction":0.02,"offset":15,"r":3} over the base.
- **Editorial** — combine folio labels and generous steps.
- **Expressive** — deepen perspective and speed up replay. Apply {"bg":"#5149da","fg":"#1a1643","accent":"#f8e5a1","duration":650,"weight":680,"font":30,"reduction":0.075,"offset":31,"r":22} over the base.

## Verification

Reach each layer by touch and keyboard. Check all four edges at the end and continuous manual takeover during replay. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. A nested Framer scroll frame needs a fixed height. Map to page progress for an embedded full-page version. Document the Framer conversion path as an estimate.
`,C1=`# Build Lens — Cursor Image Magnifier

Create an independently reusable React component named Lens for product designers and photographers. Inspect the fine grain of a photograph through a tracking lens. Typical placements include material details, product close-ups, art portfolios. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A high-resolution sand texture fills the stage. A fine white circular rim encloses a pixel-aligned enlarged view. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 160 px diameter, 2 px rim, 2.2× optical enlargement, small mono inspection hint. Inter for primary text at 11px nominal size and weight 500. Use IBM Plex Mono for technical captions. Map background, ink and accent to #39322d, #ffffff and #ffffff. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Hide the lens at rest. Track local pointer coordinates with a short damped follow. Scale the circle from zero to one in 300 ms. Center the duplicate on the same image point as the resting image. Retract on exit or release. 300 ms per transition with 0 ms initial delay. Use Ease Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Render a duplicate cover image sized to the original frame and scale around the lens center, compensating for its local offset. Clip with a circular parent. Provide a simulated path on replay. Capture touch while dragging. Focus starts at center. Arrow keys nudge the lens and Escape dismisses. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#39322d",
  "fg": "#ffffff",
  "accent": "#ffffff",
  "font": 11,
  "weight": 500,
  "duration": 300,
  "delay": 0,
  "ease": "Ease Out",
  "diameter": 160,
  "scale": 2.2,
  "thickness": 2
}
\`\`\`

- **Minimal** — use a smaller inspection area and a hairline. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":234,"weight":500,"font":10,"ease":"Ease Out","scale":1.6,"diameter":128,"thickness":1} over the base.
- **Editorial** — match the grain with a precise white rim.
- **Expressive** — zoom further through an oversized ring. Apply {"bg":"#591c2a","fg":"#ffffff","accent":"#ffef72","duration":348,"weight":680,"font":12,"scale":3,"diameter":210,"thickness":4} over the base.

## Verification

At 1× verify perfect pixel alignment at center and near the corners across resizes. Re-enter during exit. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Both responsive images need identical object fit and position. Resize the sampling plane with the frame. Document the Framer conversion path as an estimate.
`,O1=`# Build Flip — Rolling Text Button

Create an independently reusable React component named Flip for designers building expressive calls to action. Roll each letter through a clipped window as the arrow turns. Typical placements include contact links, case study ctas, forms. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A tightly set button with an arrow and two vertical copies of CTA text separated by a full line box. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 210 × 62 px target, 18 px type, 1.4 em clipping window, 16 px gap. Inter for primary text at 18px nominal size and weight 520. Use IBM Plex Mono for technical captions. Map background, ink and accent to #edb8cd, #fff8f0 and #261724. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Rest on View work. Roll letters up by one line on hover or focus. Bring See more from below in matching slots. Offset starts by 25 ms, turn the arrow 45° concurrently, reverse on exit. Activation locks or releases the alternate label. 450 ms per transition with 0 ms initial delay. Use Ease In Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Give every pair a stable slot. Move a shared strip within each slot. Split grapheme clusters and exclude visual copies from screen readers. Use one accessible button name. Tap locks the result until the next tap. Keep enough line height for descenders. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#edb8cd",
  "fg": "#fff8f0",
  "accent": "#261724",
  "font": 18,
  "weight": 520,
  "duration": 450,
  "delay": 0,
  "ease": "Ease In Out",
  "stagger": 25,
  "rotation": 45,
  "w": 210,
  "h": 62,
  "pad": 24,
  "gap": 16,
  "r": 31
}
\`\`\`

- **Minimal** — reduce stagger and use nearly square corners. Apply {"bg":"#f1f0ec","fg":"#ffffff","accent":"#303032","duration":351,"weight":500,"font":16,"ease":"Ease Out","stagger":10,"rotation":25,"r":7} over the base.
- **Editorial** — time the roll with a diagonal arrow.
- **Expressive** — extend the cascade and turn the arrow farther. Apply {"bg":"#223ab8","fg":"#1a2354","accent":"#e9ff46","duration":522,"weight":680,"font":19,"stagger":38,"rotation":90,"r":18} over the base.

## Verification

Test rapid reversal, keyboard activation and touch. No letters may overlap adjacent slots. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Measure the longer pair per slot if custom copy is exposed. Avoid clipping transformed text in component frames. Document the Framer conversion path as an estimate.
`,R1=`# Build Muse — Interactive Image Accordion

Create an independently reusable React component named Muse for portfolio teams and publishers. Expand a photographic panel to uncover its story and action. Typical placements include collections, destination guides, selected work. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Five adjacent vertical photographs. The wider selected image carries a title, short sentence and round open button. Inactive panels show an index. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Full-width strip, 50% selected panel and four 12.5% neighbors before 4 px gaps, 30 px title. Instrument Serif for display text at 30px nominal size. Use IBM Plex Mono for technical captions. Map background, ink and accent to #f4ede0, #ffffff and #ffffff. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

The first panel is open. On hover, focus or tap, grow that panel to half of the available width, sharing the balance across the others. Start lifting and fading in its content after 200 ms. Click the active action to inspect the story full frame. 700 ms per transition with 0 ms initial delay. Use cubic-bezier(0.22, 1, 0.36, 1). Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Interpolate normalized widths with one clock and crop images with object-fit cover. Keep captions out of narrow columns. Use keyboard buttons, a dismiss action and Escape. Tap selects without relying on hover. Reserve enough width for one title, a sentence and the CTA. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#f4ede0",
  "fg": "#ffffff",
  "accent": "#ffffff",
  "font": 30,
  "weight": 400,
  "duration": 700,
  "delay": 0,
  "ease": "Custom",
  "textDelay": 200,
  "share": 50,
  "distance": 16,
  "curve": [
    0.22,
    1,
    0.36,
    1
  ],
  "pad": 15,
  "gap": 4
}
\`\`\`

- **Minimal** — keep panels closer in width. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":546,"weight":500,"font":26,"ease":"Ease Out","share":44,"distance":5,"gap":2} over the base.
- **Editorial** — let a single story occupy half the strip.
- **Expressive** — pull one photograph into a broad panorama. Apply {"bg":"#fa8542","fg":"#ffffff","accent":"#eaff61","duration":812,"weight":680,"font":32,"share":64,"distance":28,"gap":8} over the base.

## Verification

Travel quickly across the strip. Check the total width, single active story, detail action and dismissal. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Map panels to an image and text array. Layout animation is localized to five columns. Avoid resizing the parent. Document the Framer conversion path as an estimate.
`,k1=`# Build Drift — Infinite Marquee Gallery

Create an independently reusable React component named Drift for studio and gallery designers. Drag a seamless filmstrip or let it drift at a steady pace. Typical placements include client work, hospitality galleries, moodboards. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Repeat a curated six-photo filmstrip. Optionally mirror motion in a second row. Frame the images with a neutral field. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Tiles approximately 36% of frame width, 66% stage height, 24 px gaps including the wrap. Inter for primary text at 11px nominal size and weight 500. Use IBM Plex Mono for technical captions. Map background, ink and accent to #e6e4df, #1d1d1d and #a47d56. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Translate left at 45 px/s with linear integration. Hover or focus eases toward 15% speed. Drag applies pointer delta directly. On release resume from the exact offset. Reverse the second row. 350 ms for speed changes with 0 ms initial delay. Use Linear easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Use modular translation over one complete run, including its final gap. Duplicate enough items to cover the viewport. Keep drag position independent of frame rate and exclude duplicates from reading order. Capture horizontal swipes while preserving vertical scroll. Arrow keys scrub the strip. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#e6e4df",
  "fg": "#1d1d1d",
  "accent": "#a47d56",
  "font": 11,
  "weight": 500,
  "duration": 350,
  "delay": 0,
  "ease": "Linear",
  "velocity": 45,
  "direction": "Left",
  "rows": 1,
  "slow": 0.15,
  "w": 36,
  "h": 66,
  "gap": 24,
  "r": 6
}
\`\`\`

- **Minimal** — use a sparse slower strip. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":273,"weight":500,"font":10,"ease":"Linear","velocity":26,"gap":30,"r":0} over the base.
- **Editorial** — keep generous even gutters.
- **Expressive** — counter-scroll two tighter rows. Apply {"bg":"#2b1438","fg":"#f581cd","accent":"#fdd06f","duration":406,"weight":680,"font":12,"velocity":70,"gap":10,"rows":2,"r":12} over the base.

## Verification

Run through two boundaries in both directions and drag across the origin. Confirm equal spacing after resizing. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Keep a stable intrinsic tile width and account for Framer canvas zoom in drag deltas. Document the Framer conversion path as an estimate.
`,D1=`# Build Bloom — Expandable Radial Menu

Create an independently reusable React component named Bloom for app and mobile interaction designers. Fan five actions out from a single rotating trigger. Typical placements include creative tools, quick actions, sharing palettes. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A large circular plus surrounded by five smaller illustrated icon buttons. Distinguish the current action in a short label. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 62 px hub, 44 px satellites at 72° intervals, 110 px orbit radius from center. Inter for primary text at 12px nominal size and weight 560. Use IBM Plex Mono for technical captions. Map background, ink and accent to #e6e1fc, #241939 and #6945dd. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Start collapsed. Activate to move five buttons outward from radius zero, 50 ms apart, starting at twelve o’clock. Rotate the plus by 45°. Spring to rest and reverse in opposite order on collapse. Hover emphasizes an action. Selection updates the label and calls onAction. 550 ms per transition with 0 ms initial delay. Use a unit-mass spring with stiffness 165 and damping 17, normalized to the duration and settled at the endpoint. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Calculate x and y with sine and cosine. Cap radius using the smaller frame dimension and button size. Keep collapsed children out of the tab order, bind aria-expanded and support Escape. Resize hit areas proportionally. Tap the hub again to close and return focus there after a selection. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#e6e1fc",
  "fg": "#241939",
  "accent": "#6945dd",
  "font": 12,
  "weight": 560,
  "duration": 550,
  "delay": 0,
  "ease": "Spring",
  "stiffness": 165,
  "damping": 17,
  "stagger": 50,
  "radius": 110,
  "rotation": 45,
  "w": 62,
  "h": 62,
  "r": 31
}
\`\`\`

- **Minimal** — use a restrained compact orbit. Apply {"bg":"#f1f0ec","fg":"#ffffff","accent":"#303032","duration":429,"weight":500,"font":10,"ease":"Ease Out","radius":88,"stagger":22} over the base.
- **Editorial** — emphasize sequential expansion.
- **Expressive** — stretch the orbit and increase spring bounce. Apply {"bg":"#ff9972","fg":"#37124b","accent":"#4e1bc1","duration":638,"weight":680,"font":13,"radius":134,"stagger":70,"damping":12} over the base.

## Verification

Open and close rapidly. Tab all five items, select one and verify no clipped circles at 320 px. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Expose icons as slots or enums and an event per action. Budget room for overshoot. Document the Framer conversion path as an estimate.
`,U1=`# Build Focus — Interactive Spotlight Cards

Create an independently reusable React component named Focus for teams designing interactive feature showcases. Illuminate dark cards with a moving edge light and subtle tilt. Typical placements include feature decks, services, studio capabilities. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

Three charcoal cards each contain a line icon, short title and index. A radial light travels across the surface and a brighter narrow perimeter. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. Cards share 90% of the width with 10 px gaps and a 62% stage height. 220 px spotlight radius, 900 px perspective. Inter for primary text at 16px nominal size and weight 520. Use IBM Plex Mono for technical captions. Map background, ink and accent to #101116, #fafaff and #ad94ff. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Rest flat with a muted edge. Map normalized pointer coordinates to ±6° rotateX and rotateY. Track the glow at the pointer without washing out type. Ease back to neutral in 400 ms. Focus lights the center. Activation selects a card. 400 ms for return with 0 ms initial delay. Use Ease Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Measure the untransformed wrapper. Separate a gradient border from the low-opacity body light. Reset on pointer cancellation and blur. Use a tap or horizontal drag for light. Keep all three labels visible by reducing inset and font. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#101116",
  "fg": "#fafaff",
  "accent": "#ad94ff",
  "font": 16,
  "weight": 520,
  "duration": 400,
  "delay": 0,
  "ease": "Ease Out",
  "rotation": 6,
  "radius": 220,
  "intensity": 1,
  "w": 90,
  "h": 62,
  "pad": 14,
  "gap": 10,
  "r": 12
}
\`\`\`

- **Minimal** — limit tilt and perimeter brightness. Apply {"bg":"#1e1f21","fg":"#ffffff","accent":"#cccccc","duration":312,"weight":500,"font":14,"ease":"Ease Out","rotation":3,"intensity":0.65,"r":3} over the base.
- **Editorial** — balance a broad highlight and subtle tilt.
- **Expressive** — amplify perspective and the glow. Apply {"bg":"#091c21","fg":"#fafcf3","accent":"#36f2d5","duration":464,"weight":680,"font":17,"rotation":10,"intensity":1.55,"r":18} over the base.

## Verification

Test all corners, fast exits, tab focus and touch selection. Each card must return precisely to zero. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Use a perspective parent and avoid flattening the 3D layer in the Framer wrapper. Document the Framer conversion path as an estimate.
`,H1=`# Build Pulse — Animated Availability Indicator

Create an independently reusable React component named Pulse for freelancers and studio owners. Signal availability with a breathing ring and an optional message. Typical placements include portfolio headers, contact details, support status. Return working JSX and scoped CSS with all helpers and a small mounting example. Use original live interaction and licensed local imagery wherever imagery is called for. Avoid remote services.

## Visual direction

A compact status capsule holds a colored dot, status and optional supporting copy. Use green for Available, coral for Busy, amber for Away and gray for Offline. Use a responsive 3:2 reference frame at 420 × 280 px and adapt to the enclosing frame rather than the page. 10 px center dot, 14 px label, 12 px gap and 20 px side inset. Inter for primary text at 14px nominal size and weight 550. Use IBM Plex Mono for technical captions. Map background, ink and accent to #dee8db, #132d20 and #21a667. Center the main interaction, keep the visual hierarchy clear and make the whole stage responsive without measuring the window.

## Choreography

Expand the ring from 1× to 2.5× over 1800 ms while fading from 0.6 opacity to transparent. Repeat while online. Offline stays static. Hover highlights the capsule. Click cycles through the four states. 1800 ms per transition with 0 ms initial delay. Use Ease Out easing. Provide a deterministic replay that demonstrates the action without requiring a pointer. Play and pause must retain phase. Apply playback rate to virtual elapsed time.

## Implementation

Animate a ring using transform and opacity only. Match the accessible label to the current state. Allow independent status, color and support text. Keep touch activation and a text equivalent for each color. Wrap the support line on narrow devices. Preserve focus rings, accessible names and equivalent keyboard input. Honor reduced motion with stable end states and no automatic movement. Observe element size and visibility. Suspend frame work outside the viewport, use one cancellable animation clock per instance, and favor transforms and opacity. Never queue old input. On interruption interpolate from the last visible state. Handle zero-duration changes synchronously, a zero-size mount, touch cancellation and duplicate instances. Clean up observers and input listeners on unmount.

## Property surface

Accept overrides for the following initial values. Use milliseconds except period in seconds, degrees for rotation, percentages for deck and strip dimensions and pixels for other distances. Bind updates live. Treat text as plain content.

\`\`\`json
{
  "bg": "#dee8db",
  "fg": "#132d20",
  "accent": "#21a667",
  "font": 14,
  "weight": 550,
  "duration": 1800,
  "delay": 0,
  "ease": "Ease Out",
  "scale": 2.5,
  "opacity": 0.6,
  "status": "Available",
  "support": "For new projects",
  "pad": 20,
  "gap": 12,
  "r": 35
}
\`\`\`

- **Minimal** — hide the supporting line and reduce ring size. Apply {"bg":"#f1f0ec","fg":"#232328","accent":"#303032","duration":1404,"weight":500,"font":12,"ease":"Ease Out","support":"","scale":1.8} over the base.
- **Editorial** — use a compact two-line status.
- **Expressive** — enlarge and accelerate the expanding ring. Apply {"bg":"#370d34","fg":"#fafde1","accent":"#a6f754","duration":1200,"weight":680,"font":15,"scale":3.35,"opacity":0.9} over the base.

## Verification

Cycle all states and return to Available. Check that Offline and reduced motion remain still. At 320, 768 and 1440 px test keyboard, rapid reversal, replay during motion, reduced motion and two copies in one page. Aim for a 16.7 ms frame budget. Use an enum, boolean and optional string. Never imply a connection to a real availability service. Document the Framer conversion path as an estimate.
`,q1=`import React, { useEffect, useState, useRef, useLayoutEffect } from 'react'
import { useClock } from '../../hooks/motion'
import '../../styles/experiments.css'
export const loops = ['orbit', 'drift', 'pulse', 'glide']
export function getConfig(item, preset, changes = {}) {
  return { ...item.base, ...item.variants[preset], ...changes, preset }
}
function Engine({ Scene, c, ...props }) {
  const m = useClock(c, props)
  return <Scene m={m} c={c} {...props} />
}
export default function SceneHost({
  Scene,
  item,
  preset = 'Editorial',
  changes,
  sequence = 0,
  paused = false,
  speed = 1,
  loop = loops.includes(item.id),
  onTime,
  autoDemo = false,
  onAction,
}) {
  const box = useRef(null)
  const [rect, size] = useState([0, 0])
  const [visible, show] = useState(false)
  const [covered, cover] = useState(false)
  const [entered, enter] = useState(0)
  const [round, reset] = useState(0)
  const [reduced, reduce] = useState(
    () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const c = getConfig(item, preset, changes)
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => size([e.contentRect.width, e.contentRect.height]))
    let previous = false
    const io = new IntersectionObserver(
      ([e]) => {
        const yes = e.isIntersecting && e.intersectionRatio >= 0.01
        show(yes)
        if (yes && !previous) enter((n) => n + 1)
        previous = yes
      },
      { threshold: [0, 0.01] },
    )
    ro.observe(box.current)
    io.observe(box.current)
    const container = box.current.closest('main')
    const observer = new MutationObserver(() => cover(container.inert))
    if (container) {
      observer.observe(container, { attributes: true, attributeFilter: ['inert'] })
      cover(container.inert)
    }
    return () => {
      ro.disconnect()
      io.disconnect()
      observer.disconnect()
    }
  }, [])
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => reduce(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])
  const [w, h] = rect
  const key = JSON.stringify([item.id, preset, c, round, sequence, reduced])
  return (
    <div
      className={'scene ' + item.id + ' ' + preset.toLowerCase()}
      ref={box}
      data-preset={preset}
      style={{
        '--bg': c.bg,
        '--fg': c.fg,
        '--accent': c.accent,
        '--type': c.font + 'px',
        '--weight': c.weight,
        '--fit': Math.min(1.5, w / 420, h / 260),
        '--round': (c.r || 0) + 'px',
      }}
    >
      {w > 0 && h > 0 && entered > 0 && (
        <Engine
          Scene={Scene}
          key={key}
          item={item}
          {...{
            w,
            h,
            c,
            preset,
            paused: paused || covered,
            visible,
            entered,
            reduced,
            onTime,
            speed,
            loop,
            onAction,
          }}
          restart={() => reset((n) => n + 1)}
          demo={Boolean(sequence || round || autoDemo)}
        />
      )}
    </div>
  )
}
`,B1=`import { Plus, Camera, Heart, Mail, Feather, Music2 } from 'lucide-react'
import { useRef, useLayoutEffect } from 'react'
import { clamp, mix } from '../../hooks/motion'
const actions = [
  ['Camera', Camera],
  ['Love', Heart],
  ['Message', Mail],
  ['Write', Feather],
  ['Audio', Music2],
]
export default function Bloom({ c, m, w, h, demo }) {
  const hub = useRef(null),
    s = useRef({ open: false, vals: [0, 0, 0, 0, 0], p: 0 }).current
  const limit = Math.min(h, w),
    sat = Math.min(44, limit * 0.164),
    r = Math.min(c.radius, (limit - sat) * 0.435)
  function toggle() {
    const open = (s.open = !s.open),
      from = s.vals,
      start = s.p
    if (open) s.label = ''
    m.run(c.duration + 4 * c.stagger, (t) => {
      s.p = mix(start, +open, m.e(t))
      s.vals = from.map((v, i) => clamp(mix(v, +open, m.e(t - (open ? i : 4 - i) * c.stagger)), 0, 1.1))
    })
  }
  useLayoutEffect(() => {
    if (demo) toggle()
  }, [])
  return (
    <div
      className="cover radial"
      onKeyDown={(e) => {
        if (s.open && e.key === 'Escape') {
          e.stopPropagation()
          toggle()
          hub.current.focus()
        }
      }}
    >
      <button
        className="hub"
        ref={hub}
        aria-label="Toggle actions"
        aria-expanded={s.open}
        style={{
          width: Math.min(c.w, limit * 0.25),
          height: Math.min(c.h, limit * 0.25),
          borderRadius: c.r,
        }}
        onClick={toggle}
      >
        <Plus size={28} style={{ transform: 'rotate(' + s.p * c.rotation + 'deg)' }} />
      </button>
      {actions.map(([label, Icon], i) => {
        let angle = (i * 2 * Math.PI) / 5,
          p = s.vals[i]
        return (
          <button
            key={label}
            disabled={!s.open}
            title={label}
            aria-label={label}
            style={{
              width: sat,
              height: sat,
              opacity: clamp(p * 2),
              transform:
                'translate(' +
                r * p * Math.sin(angle) +
                'px,' +
                -r * p * Math.cos(angle) +
                'px) scale(' +
                clamp(p, 0.35, 1.06) +
                ')',
            }}
            onClick={() => {
              s.label = label
              toggle()
              hub.current.focus()
              m.onAction?.(label)
            }}
          >
            <Icon size={sat * 0.45} />
          </button>
        )
      })}
      {s.label && (
        <span
          role="status"
          style={{
            top: 'calc(50% + ' + (Math.min(c.h, limit * 0.25) / 2 + 14) + 'px)',
            color: m.preset === 'Minimal' ? c.accent : c.fg,
          }}
        >
          {s.label} selected
        </span>
      )}
    </div>
  )
}
`,L1=`import { useRef, useLayoutEffect } from 'react'
import { photo, views, mix } from '../../hooks/motion'
export default function Drift({ m, c, w, h }) {
  const s = useRef({ x: 0, t: 0, start: 1, rate: 1, target: 1 }).current
  const tile = (w * c.w) / 100,
    cycle = (tile + c.gap) * views.length
  useLayoutEffect(() => {
    if (!m.reduced)
      m.run(
        (1000 * cycle) / c.velocity,
        (t, dt) => {
          if (s.drag) return
          s.rate = mix(s.start, s.target, m.e((s.t += dt)))
          s.x += ((s.rate * c.velocity * dt) / 1000) * (c.direction === 'Left' ? 1 : -1)
        },
        undefined,
        c.delay,
        true,
      )
  }, [cycle])
  function set(target) {
    s.target = target
    s.start = s.rate
    s.t = 0
  }
  return (
    <div
      className="cover reel"
      style={{ gap: Math.min(c.gap, h * 0.08) }}
      tabIndex={0}
      role="group"
      aria-label="Photo strip. Drag or use arrow keys."
      onPointerEnter={() => set(c.slow)}
      onPointerLeave={() => set(1)}
      onFocus={() => set(c.slow)}
      onBlur={() => set(1)}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        s.drag = true
        s.left = e.clientX
        s.startX = s.x
      }}
      onPointerMove={(e) => {
        if (s.drag && !m.paused) {
          s.x = s.startX + s.left - e.clientX
          m.paint()
        }
      }}
      onLostPointerCapture={() => {
        s.drag = false
        set(1)
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          s.x += (tile + c.gap) * (e.key === 'ArrowRight' ? 1 : -1)
          m.paint()
        }
      }}
    >
      {Array.from({ length: c.rows }, (_, row) => (
        <div
          key={row}
          style={{
            height: (h * c.h) / 100 / c.rows,
            display: 'flex',
            gap: c.gap,
            transform:
              'translate3d(' + -((((row ? cycle / 3 - s.x : s.x) % cycle) + cycle) % cycle) + 'px,0,0)',
          }}
        >
          {[...views, ...views, ...views].map(([img, title], i) => (
            <img
              key={i}
              src={photo(img)}
              alt={row || i >= views.length ? '' : title}
              style={{ width: tile }}
              draggable="false"
            />
          ))}
        </div>
      ))}
      <small style={{ fontSize: c.font }}>
        FIG. 01 &nbsp; <i /> &nbsp; STUDIES
      </small>
    </div>
  )
}
`,Y1=`import { ArrowRight } from 'lucide-react'
import { useRef, useLayoutEffect } from 'react'
import { mix, clamp } from '../../hooks/motion'
// Both strings share a viewport per slot so interruption never stacks two lines.
const first = 'View work',
  second = 'See more'
export default function Flip({ m, c, w, demo }) {
  const s = useRef({ vals: Array(first.length).fill(0), turn: 0, locked: false }).current
  function roll(v) {
    const old = s.vals,
      from = s.turn
    m.run(c.duration + (old.length - 1) * c.stagger, (t) => {
      s.vals = old.map((a, i) => mix(a, +v, clamp(m.e(t - (v ? i : old.length - i - 1) * c.stagger))))
      s.turn = mix(from, +v, m.e(t))
    })
  }
  useLayoutEffect(() => {
    if (demo) roll(true)
  }, [])
  return (
    <button
      className="cta rolling"
      style={{
        minWidth: Math.min(w * 0.8, c.w),
        height: c.h,
        gap: Math.min(w * 0.08, c.gap),
        paddingInline: Math.min(w * 0.06, c.pad),
        fontSize: Math.min(w * 0.055, c.font),
      }}
      aria-label="View work, see more"
      aria-pressed={s.locked}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') roll(true)
      }}
      onPointerLeave={() => roll(s.locked)}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) roll(true)
      }}
      onBlur={() => roll(s.locked)}
      onClick={() => {
        s.locked = !s.locked
        roll(s.locked)
        m.onAction?.()
      }}
    >
      <span aria-hidden="true" className="letters">
        {s.vals.map((p, i) => (
          <span key={i}>
            <span style={{ transform: 'translateY(' + -p * 1.4 + 'em)' }}>
              <b>{first[i]}</b>
              <b>{second[i] || ' '}</b>
            </span>
          </span>
        ))}
      </span>
      <ArrowRight size={22} style={{ transform: 'rotate(' + -s.turn * c.rotation + 'deg)' }} />
    </button>
  )
}
`,G1=`import { useId, useLayoutEffect, useRef } from 'react'\r
import { House, Compass, Layers, Bookmark, UserRound } from 'lucide-react'\r
import { clamp, mix, photo } from '../../hooks/motion'\r
const tabs = [\r
  ['Home', House],\r
  ['Explore', Compass],\r
  ['Layers', Layers],\r
  ['Saved', Bookmark],\r
  ['Profile', UserRound],\r
]\r
export default function Flow({ c, m, w, h, demo }) {\r
  const uid = useId(),\r
    group = useRef(null)\r
  const s = useRef({ at: 0, x: 0, tail: 0, slots: [1, 0, 0, 0, 0] }).current\r
  const W = Math.min(w * 0.86, c.w),\r
    H = Math.min(h * 0.5, c.h, Math.max(45, W * 0.205)),\r
    pad = Math.min(c.pad, H * 0.23)\r
  const labels = W > 265,\r
    wide = labels ? 1.05 : 0,\r
    u = (W - 2 * pad) / (5 + wide),\r
    height = H - 2 * pad\r
  function select(i) {\r
    const from = { ...s }\r
    s.at = i\r
    m.run(\r
      c.duration,\r
      (t) => {\r
        let p = m.e(t),\r
          morph = clamp(p)\r
        s.x = mix(from.x, i, p)\r
        s.tail = mix(from.tail, i, m.e(t - 0.23 * c.duration, c.duration * 0.77))\r
        s.slots = from.slots.map((val, j) => mix(val, Number(i === j), morph))\r
      },\r
      () => m.onAction?.(tabs[i][0]),\r
    )\r
  }\r
  useLayoutEffect(() => {\r
    if (demo) select(2)\r
  }, [])\r
  // Adjacent stop centers are one unit apart even when the active slot grows.\r
  let x = (s.x + (1 + wide) / 2) * u,\r
    b = (s.tail + (1 + wide) / 2) * u\r
  const dist = Math.abs(x - b),\r
    width = u * (1 + wide)\r
  const radius = Math.min(height / 2, c.r)\r
  return (\r
    <>\r
      <img className="cover sky" src={photo('sky2')} alt="" />\r
      <div\r
        className="dock"\r
        ref={group}\r
        role="group"\r
        aria-label="Navigation"\r
        style={{ width: W, height: H, padding: pad, borderRadius: c.r }}\r
      >\r
        <svg\r
          style={{\r
            position: 'absolute',\r
            left: pad,\r
            top: pad,\r
            overflow: 'visible',\r
            pointerEvents: 'none',\r
          }}\r
          width={W - 2 * pad}\r
          height={height}\r
        >\r
          <defs>\r
            <filter\r
              id={uid}\r
              x="-12%"\r
              y="-25%"\r
              width="124%"\r
              height="150%"\r
              colorInterpolationFilters="sRGB"\r
            >\r
              <feGaussianBlur stdDeviation={Math.min(c.blur, height * 0.22, dist * 1.5)} />\r
              <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />\r
            </filter>\r
          </defs>\r
          <g fill={c.accent} filter={dist > 0.1 ? 'url(#' + uid + ')' : undefined}>\r
            {dist > 0.1 && (\r
              <>\r
                <rect\r
                  x={b - width * 0.37}\r
                  y={height * 0.11}\r
                  width={width * 0.74}\r
                  height={height * 0.78}\r
                  rx={radius}\r
                />\r
                <ellipse\r
                  cx={(x + b) / 2}\r
                  cy={height / 2}\r
                  rx={dist / 2 + 6}\r
                  ry={height * 0.24 * c.intensity}\r
                />\r
              </>\r
            )}\r
            <rect x={x - width / 2} width={width} height={height} rx={radius} />\r
          </g>\r
        </svg>\r
        {tabs.map(([label, Icon], j) => (\r
          <button\r
            key={label}\r
            aria-label={label}\r
            aria-pressed={s.at === j}\r
            style={{\r
              width: u * (1 + wide * s.slots[j]),\r
              fontSize: Math.min(c.font, u * 0.28),\r
              color:\r
                Math.abs(\r
                  (j + 0.5 + wide * (s.slots.slice(0, j).reduce((a, b) => a + b, 0) + s.slots[j] / 2)) *\r
                    u -\r
                    (x + b) / 2,\r
                ) <\r
                (dist + width) * 0.46\r
                  ? c.bg\r
                  : c.fg,\r
            }}\r
            onClick={() => select(j)}\r
            onKeyDown={(e) => {\r
              if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return\r
              e.preventDefault()\r
              let n = (j + (e.key === 'ArrowRight' ? 1 : 4)) % 5\r
              group.current.querySelectorAll('button')[n].focus()\r
              select(n)\r
            }}\r
          >\r
            <Icon size={Math.min(21, u * 0.48)} strokeWidth={1.85} />\r
            {labels && (\r
              <span style={{ width: wide * u * s.slots[j], opacity: s.slots[j] ** 3 }}>{label}</span>\r
            )}\r
          </button>\r
        ))}\r
      </div>\r
    </>\r
  )\r
}\r
`,V1=`import { useRef, useLayoutEffect } from 'react'
import { Box, Layers, Waypoints } from 'lucide-react'
import { mix, clamp } from '../../hooks/motion'
const blocks = [
  ['Form', Box],
  ['Depth', Layers],
  ['Logic', Waypoints],
]
export default function Focus({ c, m, w, h, demo }) {
  const s = useRef({ i: -1, at: -1, values: [0, 0, 0], points: blocks.map(() => [0.5, 0.5]) }).current
  function track(i, x = 0.5, y = 0.5) {
    if (i !== -1) s.points[i] = [clamp(x), clamp(y)]
    if (s.i === i && !s.demo) {
      m.paint()
      return
    }
    s.demo = false
    s.i = i
    const from = s.values
    m.tween((p) => (s.values = from.map((a, j) => mix(a, Number(j === i), clamp(p)))))
  }
  useLayoutEffect(() => {
    if (demo && !m.reduced) {
      s.demo = true
      m.run(1200 + c.duration, (t) => {
        const pos = clamp(t / 1200) * 3
        s.values = blocks.map(
          (_, i) => Math.max(0, 1 - Math.abs(pos - i - 0.5) * 1.45) * (1 - m.e(t - 1200)),
        )
        s.points = blocks.map((_, i) => [clamp(pos - i), 0.5 + 0.25 * Math.sin(t / 200)])
      })
    }
  }, [])
  return (
    <div
      className="lit-cards"
      style={{ width: c.w + '%', height: c.h + '%', gap: Math.min(w * 0.04, c.gap) }}
    >
      {blocks.map(([label, Icon], i) => {
        const [x, y] = s.points[i],
          p = s.values[i],
          r = m.reduced ? 0 : c.rotation * p
        const light =
          'radial-gradient(' +
          c.radius +
          'px circle at ' +
          x * 100 +
          '% ' +
          y * 100 +
          '%, ' +
          c.accent +
          ', transparent 80%)'
        return (
          <button
            key={label}
            onPointerMove={(e) => {
              const a = e.currentTarget.getBoundingClientRect()
              track(i, (e.clientX - a.left) / a.width, (e.clientY - a.top) / a.height)
            }}
            onPointerLeave={() => track(-1)}
            onPointerCancel={() => track(-1)}
            onFocus={() => track(i)}
            onBlur={() => track(-1)}
            aria-pressed={s.at === i}
            onClick={() => {
              s.at = i
              track(i)
              m.paint()
              m.onAction?.(label)
            }}
          >
            <span
              className="lit"
              style={{
                transform: 'rotateX(' + (1 - 2 * y) * r + 'deg) rotateY(' + (x * 2 - 1) * r + 'deg)',
              }}
            >
              <span className="cover" style={{ background: light, opacity: clamp(c.intensity * p) }} />
              <span className="inner" style={{ padding: Math.min(w * 0.033, c.pad) }}>
                <span className="cover" style={{ background: light, opacity: 0.18 * c.intensity * p }} />
                <Icon strokeWidth={1.3} size={Math.min(28, w * 0.06)} />
                <span style={{ fontSize: Math.min(c.font, w * 0.047) }}>
                  <small>0{i + 1}</small>
                  {label}
                </span>
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
`,X1=`import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react'
import { useRef, useLayoutEffect } from 'react'
import { clamp, views, photo } from '../../hooks/motion'
export default function Glide({ c, m, demo, w }) {
  const s = useRef({ index: 0, prev: 2, p: 1, q: 1, zoom: 0, hold: false }).current
  const interval = Math.max(c.interval, c.duration + c.textDelay)
  function cycle(step = 1, first = false, manual = false) {
    if (!first) {
      s.prev = s.index
      s.oldZoom = s.zoom
      s.index = (s.index + step + 3) % 3
    }
    m.hold = false
    s.manual = manual || !first
    m.run(
      interval,
      (t, dt, u) => {
        s.zoom = m.reduced ? 0 : u
        s.p = first ? 1 : clamp(m.e(t))
        const split = Math.min(c.textDelay, c.duration * 0.4)
        s.out = first ? 0 : 1 - clamp(m.e(t, split))
        s.q = first ? 1 : clamp(m.e(t - c.textDelay))
        if (t >= c.duration + c.textDelay) {
          s.manual = false
          m.hold = s.hold || s.local
        }
      },
      () => {
        if (m.loop && !m.reduced) cycle()
      },
      first ? 0 : c.delay,
    )
  }
  function hold(key, val) {
    s[key] = val
    s.hold = !!(s.hover || s.focus)
    m.hold = !s.manual && (s.hold || s.local)
    m.paint()
    m.wake()
  }
  useLayoutEffect(() => {
    if (!m.reduced || demo) cycle(1, !demo)
  }, [])
  const v = views[s.index]
  return (
    <div
      className="cover slider"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') hold('hover', true)
      }}
      onPointerLeave={() => hold('hover', false)}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) hold('focus', true)
      }}
      onBlur={() => hold('focus', false)}
      onPointerDown={(e) => {
        s.start = e.clientX
        if (!e.target.closest('button')) e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerUp={(e) => {
        let dx = e.clientX - s.start
        if (Math.abs(dx) > 35) cycle(dx < 0 ? 1 : -1, false, true)
      }}
    >
      {s.p < 1 && (
        <img
          className="cover"
          src={photo(views[s.prev][0])}
          alt=""
          style={{ transform: 'scale(' + (1 + (c.scale - 1) * (s.oldZoom ?? 1)) + ')' }}
        />
      )}
      <img
        className="cover"
        src={photo(v[0])}
        alt={v[1]}
        style={{ opacity: s.p, transform: 'scale(' + (1 + (c.scale - 1) * s.zoom) + ')' }}
      />
      <div className="cover shade" />
      <div className="slide-info" style={{ padding: Math.min(c.pad, w * 0.08) }}>
        <div
          style={{
            opacity: s.out > 0 ? s.out : s.q,
            transform:
              'translateY(' +
              (s.out > 0 ? -1 : 1) * c.distance * (1 - (s.out > 0 ? s.out : s.q)) +
              'px)',
          }}
        >
          <small>0{(s.out > 0 ? s.prev : s.index) + 1} / 03</small>
          <div className="display">{s.out > 0 ? views[s.prev][1] : v[1]}</div>
          <span>{s.out > 0 ? views[s.prev][2] : v[2]}</span>
        </div>
        <div className="arrows">
          <button
            aria-label={s.local ? 'Resume slides' : 'Pause slides'}
            onClick={() => hold('local', !s.local)}
          >
            {s.local ? <Play /> : <Pause />}
          </button>
          <button aria-label="Previous slide" onClick={() => cycle(-1, false, true)}>
            <ChevronLeft />
          </button>
          <button aria-label="Next slide" onClick={() => cycle(1, false, true)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="progress" style={{ transform: 'scaleX(' + s.zoom + ')' }} />
    </div>
  )
}
`,Q1=`import { useRef, useLayoutEffect } from 'react'
import { photo, clamp, mix } from '../../hooks/motion'
export default function Lens({ c, m, w, h, demo }) {
  // Both image planes use the same cover box. Scale around the sampled coordinate.
  const d = Math.min(c.diameter, w * 0.82, h * 0.84),
    s = useRef({ p: 0, x: w / 2, y: h / 2 }).current
  function go(x, y, p = 1) {
    const a = s.x,
      b = s.y,
      f = s.p
    s.auto = false
    s.target = p
    if (m.reduced) {
      s.p = p
      s.x = x
      s.y = y
      m.paint()
      return
    }
    const duration = p === 1 && f === 1 ? 0 : c.duration
    if (duration === 0 && p === 1 && f === 1) {
      m.run(
        Math.min(65, c.duration),
        (t) => {
          const u = m.e(t, Math.min(65, c.duration))
          s.x = mix(a, x, u)
          s.y = mix(b, y, u)
        },
        undefined,
        0,
      )
    } else
      m.run(duration, (t) => {
        s.p = clamp(mix(f, p, m.e(t)))
        if (p) {
          s.x = x
          s.y = y
        }
      })
  }
  function move(e) {
    if (m.paused) return
    const r = e.currentTarget.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top
    if (!s.target || s.auto || s.p === 1) go(x, y)
    else {
      s.x = x
      s.y = y
    }
  }
  const hide = () => go(s.x, s.y, 0)
  useLayoutEffect(() => {
    if (demo && !m.reduced) {
      s.auto = true
      m.run(c.duration * 2 + 950, (t) => {
        s.x = m.w * (0.26 + 0.48 * clamp(t / (950 + c.duration * 2)))
        s.y = m.h * (0.5 + 0.12 * Math.sin(t / 280))
        s.p = clamp(Math.min(m.e(t), 1 - m.e(t - c.duration - 950)))
      })
    }
  }, [])
  return (
    <div
      className="cover inspector"
      role="group"
      aria-label="Magnify sand. Use arrow keys to pan."
      tabIndex={0}
      onPointerMove={move}
      onPointerEnter={move}
      onPointerLeave={hide}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onPointerUp={(e) => {
        if (e.pointerType !== 'mouse') hide()
      }}
      onPointerCancel={hide}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) go(w / 2, h / 2)
      }}
      onBlur={hide}
      onKeyDown={(e) => {
        if (e.key === 'Escape') hide()
        if (e.key.startsWith('Arrow')) {
          e.preventDefault()
          go(
            clamp(s.x + (e.key === 'ArrowRight' ? 15 : e.key === 'ArrowLeft' ? -15 : 0), 0, w),
            clamp(s.y + (e.key === 'ArrowDown' ? 15 : e.key === 'ArrowUp' ? -15 : 0), 0, h),
          )
        }
      }}
    >
      <img src={photo('sand')} className="cover" alt="Wind ripples in sand" />
      <div
        className="loupe"
        style={{
          width: d,
          height: d,
          transform: 'translate3d(' + (s.x - d / 2) + 'px,' + (s.y - d / 2) + 'px,0) scale(' + s.p + ')',
          outline: c.thickness + 'px solid ' + c.accent,
        }}
      >
        <img
          src={photo('sand')}
          alt=""
          style={{
            width: w,
            height: h,
            left: d / 2 - s.x,
            top: d / 2 - s.y,
            transformOrigin: s.x + 'px ' + s.y + 'px',
            transform: 'scale(' + c.scale + ')',
          }}
        />
      </div>
      <small style={{ fontSize: c.font }}>+ &nbsp; {c.scale.toFixed(1)}×</small>
    </div>
  )
}
`,Z1=`import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { mix, clamp, photo, views } from '../../hooks/motion'
const panels = [views[1], views[3], views[2], views[4], views[0]]
export default function Muse({ c, m, w, h, demo }) {
  const s = useRef({ at: 0, vals: [1, 0, 0, 0, 0], a: 1, open: false }).current
  const close = useRef(null),
    buttons = useRef([])
  function pick(i) {
    if (i === s.at || s.open) return
    s.at = i
    const from = s.vals
    m.run(c.duration + c.textDelay, (t) => {
      s.vals = from.map((v, j) => mix(v, Number(i === j), clamp(m.e(t))))
      s.a = clamp(m.e(t - c.textDelay))
    })
  }
  function toggle() {
    s.open = !s.open
    m.paint()
    requestAnimationFrame(() => {
      if (s.open) close.current?.focus()
      else buttons.current[s.at]?.focus()
    })
    if (s.open) m.onAction?.(panels[s.at][1])
  }
  useLayoutEffect(() => {
    if (demo) pick(2)
  }, [])
  const ratio = Math.max(c.share / 100, w < 330 ? 0.52 : 0.42),
    gap = Math.min(c.gap, w * 0.022)
  return (
    <div
      className="cover panels"
      style={{ gap }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && s.open) {
          e.stopPropagation()
          toggle()
        }
      }}
    >
      {panels.map(([img, title, desc], j) => {
        let active = j === s.at
        return (
          <button
            key={title}
            ref={(el) => (buttons.current[j] = el)}
            style={{ width: (w - gap * 4) * mix((1 - ratio) / 4, ratio, s.vals[j]) }}
            aria-pressed={active}
            aria-label={(active ? 'Open ' : 'Select ') + title}
            onFocus={(e) => {
              if (e.target.matches(':focus-visible')) pick(j)
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') pick(j)
            }}
            onClick={() => (active ? toggle() : pick(j))}
          >
            <img src={photo(img)} alt="" className="cover" />
            <span className="cover shade" />
            {active ? (
              <span
                className="caption"
                style={{
                  padding: Math.min(c.pad, w * 0.043),
                  width: (w - 4 * gap) * ratio,
                  transform: 'translateY(' + (1 - s.a) * c.distance + 'px)',
                  opacity: s.a,
                }}
              >
                <span className="display" style={{ fontSize: Math.min(c.font, w * 0.08) }}>
                  {title}
                </span>
                <span>{desc}</span>
                <ArrowUpRight size={25} />
              </span>
            ) : (
              <small>0{j + 1}</small>
            )}
          </button>
        )
      })}
      {s.open && (
        <button className="cover story" ref={close} aria-label="Close story" onClick={toggle}>
          <img className="cover" src={photo(panels[s.at][0])} alt="" />
          <span className="cover shade" />
          <span className="display">{panels[s.at][1]}</span>
          <X />
        </button>
      )}
    </div>
  )
}
`,K1=`import { useId, useLayoutEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { clamp, mix } from '../../hooks/motion'
export default function Orbit({ m, c, w, h }) {
  const path = useId(),
    r = c.radius
  const s = useRef({ angle: 0, rate: 1, target: 1, start: 1, t: 0, dir: 1, p: 0 }).current
  useLayoutEffect(() => {
    if (!m.reduced)
      m.run(
        c.period * 1000,
        (t, dt) => {
          const p = m.e((s.t += dt))
          s.rate = mix(s.start, s.target, p)
          s.p = clamp(mix(s.initial || 0, s.over ? 1 : 0, p))
          s.angle = (s.angle + (dt * 360 * s.rate * s.dir) / (c.period * 1000)) % 360
        },
        undefined,
        c.delay,
        true,
      )
  }, [])
  const over = (v) => {
    s.over = v
    s.initial = s.p
    s.start = s.rate
    s.target = v ? c.boost : 1
    s.t = 0
  }
  let size = Math.min(2 * (r + c.font + 6), h * 0.8, w * 0.84),
    length = 2 * Math.PI * r
  const label = c.wording || '•'
  return (
    <button
      className="seal"
      style={{ width: size, height: size }}
      aria-label={label + ' Reverse rotation'}
      aria-pressed={s.dir === -1}
      onPointerEnter={() => over(true)}
      onPointerLeave={() => over(false)}
      onFocus={() => over(true)}
      onBlur={() => over(false)}
      onClick={() => {
        s.dir *= -1
        m.paint()
        m.onAction?.()
      }}
    >
      <svg
        viewBox={[-r - c.font, -r - c.font, 2 * (r + c.font), 2 * (r + c.font)].join(' ')}
        style={{ transform: 'rotate(' + s.angle + 'deg)' }}
      >
        <defs>
          <path id={path} d={\`M 0 -\${r} A \${r} \${r} 0 1 1 0 \${r} A \${r} \${r} 0 1 1 0 -\${r}\`} />
        </defs>
        <text fill={c.fg} fontSize={c.font} letterSpacing={2} xmlSpace="preserve">
          <textPath href={'#' + path} textLength={length - 3} lengthAdjust="spacingAndGlyphs">
            {label}
          </textPath>
        </text>
      </svg>
      <ArrowUpRight
        className="seal-arrow"
        color={c.accent}
        style={{ transform: 'rotate(' + s.p * c.rotation + 'deg)' }}
        strokeWidth={1.25}
      />
    </button>
  )
}
`,J1=`import { memo, useRef, useLayoutEffect } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { clamp, mix } from '../../hooks/motion'
const Contours = memo(function Contours() {
  return (
    <svg className="cover contours" viewBox="0 0 440 300" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 42 }, (_, i) => (
        <path
          key={i}
          d={\`M -30 \${-68 + i * 5.6} C \${110 + i * 3} \${34 - i * 0.4} \${140 - i * 2} \${4 + i * 2.1} \${295 + i * 2.3} -30 M -60 \${257 + i * 4.1} C \${125 + i * 4.6} \${112 + i * 5.2} \${210 + i * 3.2} \${402 - i * 6} 480 \${72 + i * 4.1}\`}
          stroke="var(--accent)"
          strokeWidth=".75"
          opacity={0.17 + 0.55 * Math.sin((i / 42) * Math.PI) ** 2}
          fill="none"
        />
      ))}
    </svg>
  )
})
export default function Pull({ c, m, w, h, demo }) {
  const s = useRef({ x: 0, y: 0, ok: false }).current
  function tend(x, y, back = false) {
    if (m.reduced || m.paused) return
    let a = s.x,
      b = s.y
    m.run(
      back ? c.duration : Math.min(115, c.duration),
      (t) => {
        let p = back ? m.e(t) : 1 - (1 - clamp(t / Math.min(115, c.duration || 1))) ** 3
        s.x = mix(a, x, p)
        s.y = mix(b, y, p)
      },
      undefined,
      back ? c.delay : 0,
    )
    if (!c.duration) {
      s.x = x
      s.y = y
    }
  }
  function move(e) {
    let r = e.currentTarget.getBoundingClientRect(),
      x = e.clientX - r.left - w / 2,
      y = e.clientY - r.top - h / 2
    let d = Math.hypot(x, y),
      a = d / c.attraction
    if (a >= 1) {
      if (!s.away) tend(0, 0, true)
      s.away = true
      return
    }
    s.away = false
    let f = Math.min(1, (1 - a) * 3.5) / Math.max(d, c.attraction * 0.52)
    tend(x * f, y * f)
  }
  useLayoutEffect(() => {
    if (demo && !m.reduced) {
      m.run(c.duration + 380, (t) => {
        let p = t < 380 ? Math.sin(clamp(t / 380) * Math.PI * 0.5) : 1 - m.e(t - 380)
        s.x = 0.95 * p
        s.y = -0.42 * p
      })
    }
  }, [])
  const shift = (v) => 'translate3d(' + s.x * v + 'px,' + s.y * v + 'px,0)'
  return (
    <div
      className="cover magnetic"
      onPointerMove={move}
      onPointerDown={move}
      onPointerLeave={() => {
        s.away = true
        tend(0, 0, true)
      }}
      onPointerCancel={() => tend(0, 0, true)}
    >
      <Contours />
      <button
        className="cta"
        style={{
          transform: shift(c.distance),
          height: Math.min(h * 0.5, c.h),
          minWidth: Math.min(w * 0.78, c.w),
          paddingInline: Math.min(w * 0.07, c.pad),
          gap: Math.min(w * 0.092, c.gap),
        }}
        onClick={() => {
          s.ok = !s.ok
          m.paint()
          m.onAction?.()
        }}
        aria-pressed={s.ok}
      >
        <span style={{ transform: shift(c.textTravel) }}>{s.ok ? 'Thank you' : 'Get in touch'}</span>
        <span style={{ transform: shift(c.textTravel * 1.5) }}>
          {s.ok ? <Check size={21} /> : <ArrowUpRight strokeWidth={2} size={22} />}
        </span>
      </button>
    </div>
  )
}
`,F1=`import { useRef, useLayoutEffect } from 'react'
import { mix, clamp } from '../../hooks/motion'
const states = ['Available', 'Busy', 'Away', 'Offline']
export default function Pulse({ c, m, demo }) {
  const s = useRef({ i: states.indexOf(c.status), p: 0 }).current
  const color = [c.accent, '#ec614f', '#d88d21', '#8b929a'][s.i]
  function begin() {
    m.stop()
    s.p = 0
    if (!m.reduced && s.i !== 3)
      m.run(c.duration, (t) => (s.p = t < 0 ? 1 : clamp(m.e(t))), undefined, c.delay, true)
    m.paint()
  }
  useLayoutEffect(begin, [])
  return (
    <button
      className="status-badge"
      style={{ gap: c.gap, paddingInline: c.pad }}
      onClick={() => {
        s.i = (s.i + 1) % 4
        begin()
        m.onAction?.(states[s.i])
      }}
    >
      <span style={{ background: color }}>
        {s.i !== 3 && !m.reduced && (
          <i
            style={{
              background: color,
              opacity: c.opacity * (1 - s.p),
              transform: 'scale(' + mix(1, c.scale, s.p) + ')',
            }}
          />
        )}
      </span>
      <span aria-live="polite">
        {states[s.i]}
        {c.support && <small>{c.support}</small>}
      </span>
    </button>
  )
}
`,$1=`import { useLayoutEffect, useRef } from 'react'
import { clamp, photo } from '../../hooks/motion'
const lines = ['The art of', 'slowing down.']
export default function Rise({ m, c, demo, w, h, entered }) {
  const s = useRef({ time: Infinity }).current
  let i = 0
  const content = lines.map((line, j) => {
    const parts = c.split === 'Line' ? [line] : c.split === 'Word' ? line.split(' ') : Array.from(line)
    return (
      <span className="phrase" key={line}>
        {parts.map((part, k) => {
          const p = m.e(s.time - i++ * c.stagger),
            rest = 1 - p
          return (
            <span
              key={k}
              style={{
                opacity: clamp(p),
                filter: rest > 0 ? 'blur(' + rest * c.blur + 'px)' : 'none',
                transform: 'translateY(' + rest * c.distance + 'px)',
              }}
            >
              {part}
              {c.split === 'Word' && k < parts.length - 1 ? ' ' : ''}
            </span>
          )
        })}
      </span>
    )
  })
  const start = () => m.run(c.duration + (i - 1) * c.stagger, (t) => (s.time = t))
  useLayoutEffect(() => {
    if (c.trigger === 'Scroll' || demo) start()
  }, [entered])
  return (
    <button
      className="cover rise-story"
      aria-label="The art of slowing down. Replay reveal"
      onClick={start}
    >
      <img className="cover" src={photo('mist')} alt="" />
      <span className="cover tint" />
      <span
        role="heading"
        aria-level="2"
        className="display"
        style={{ fontSize: Math.min(w * 0.145, h * 0.248, c.font * Math.min(1.85, w / 392)) }}
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke={c.accent} aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <path
              key={i}
              d={'M14 11 V' + (i % 2 ? 4 : 0)}
              transform={'rotate(' + i * 22.5 + ' 14 14)'}
            />
          ))}
        </svg>
        {content}
      </span>
    </button>
  )
}
`,W1=`import { useLayoutEffect, useRef } from 'react'
import { photo, views, clamp } from '../../hooks/motion'
export default function Stack({ m, c, w, h, demo }) {
  const port = useRef(null),
    s = useRef({ pos: 0 }).current
  function take() {
    m.stop()
    s.auto = false
  }
  useLayoutEffect(() => {
    if (!s.auto) port.current.scrollTop = h * s.pos
  }, [h])
  useLayoutEffect(() => {
    if (demo && !m.reduced) {
      s.auto = true
      m.run(
        c.duration * 3,
        (t) => {
          let step = clamp(Math.floor(t / (c.duration || 1)), 0, 2)
          s.pos = step + clamp(m.e(t - step * c.duration))
          port.current.scrollTop = s.pos * port.current.clientHeight
        },
        () => (s.auto = false),
      )
    }
  }, [])
  const step = Math.min(c.offset, (h * (1 - c.h / 100)) / 3.5)
  return (
    <div
      className="cover runway"
      tabIndex={0}
      aria-label="Stacked stories, scroll or use arrow keys"
      ref={port}
      onWheel={take}
      onPointerDown={take}
      onTouchStart={take}
      onScroll={(e) => {
        if (!s.auto && !m.paused) {
          s.pos = e.currentTarget.scrollTop / e.currentTarget.clientHeight
          m.paint()
        }
      }}
      onKeyDown={(e) => {
        take()
        if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
          e.preventDefault()
          port.current.scrollTop =
            (Math.round(s.pos) + (e.key === 'ArrowDown' ? 1 : -1)) * port.current.clientHeight
        }
      }}
    >
      <div style={{ height: '400%' }}>
        <div className="sticky" style={{ height: h }}>
          {views.slice(0, 4).map(([img, title, desc], i) => {
            const depth = Math.max(0, s.pos - i),
              top = Math.max(6, (h * (1 - c.h / 100) - 3 * step) / 2) + i * step
            return (
              <article
                key={img}
                style={{
                  top,
                  width: c.w + '%',
                  height: c.h + '%',
                  padding: Math.min(c.pad, w * 0.04),
                  transform:
                    'translateY(' +
                    clamp(i - s.pos) * h +
                    'px) scale(' +
                    (1 - depth * c.reduction) +
                    ')',
                }}
              >
                <div>
                  <small>0{i + 1} / 04</small>
                  <div className="display" style={{ fontSize: Math.min(w * 0.07, c.font) }}>
                    {title}
                  </div>
                  <span>{desc}</span>
                </div>
                <img src={photo(img)} alt={title} />
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
`,I1=`import { useLayoutEffect, useRef } from 'react'
import { mix, clamp } from '../../hooks/motion'
const links = ['Index', 'Studio', 'Contact']
export default function Trace({ c, m, w, demo }) {
  const s = useRef({
    active: 0,
    over: -1,
    values: [
      [0, 1],
      [0, 0],
      [0, 0],
    ],
  }).current
  function mark(i, click = false) {
    if (click) {
      s.active = i
      m.onAction?.(links[i])
    }
    s.over = i
    let start = s.values
    const bounds = start.map(([left, right], j) => {
      const active = i === j || s.active === j
      if (left === right && active) left = right = c.style === 'Center' ? 0.5 : 0
      return [
        left,
        right,
        active ? 0 : c.style === 'Center' ? 0.5 : 1,
        active ? 1 : c.style === 'Center' ? 0.5 : 1,
      ]
    })
    m.tween((p) => (s.values = bounds.map(([l, r, x, y]) => [mix(l, x, clamp(p)), mix(r, y, clamp(p))])))
  }
  useLayoutEffect(() => {
    if (demo) mark(1, true)
  }, [])
  return (
    <nav
      className="trace-nav display"
      aria-label="Page"
      style={{
        fontSize: Math.min(w / (m.preset === 'Editorial' ? 11.7 : 14), c.font),
        gap: Math.min(c.gap, w * 0.069),
      }}
    >
      {links.map((text, i) => (
        <button
          key={text}
          onFocus={() => mark(i)}
          onBlur={() => mark(-1)}
          onPointerEnter={() => mark(i)}
          onPointerLeave={() => mark(-1)}
          onClick={() => mark(i, true)}
          aria-pressed={s.active === i}
        >
          <span>
            {text}
            {[0, ...(c.style === 'Double' ? [1] : [])].map((n) => (
              <i
                key={n}
                style={{
                  height: c.thickness,
                  bottom: -(c.offset + n * (c.thickness + 3)),
                  transform:
                    'translateX(' +
                    (n ? -1 : 1) * s.values[i][0] * 100 +
                    '%) scaleX(' +
                    (s.values[i][1] - s.values[i][0]) +
                    ')',
                  transformOrigin: n ? 'right' : 'left',
                }}
              />
            ))}
          </span>
        </button>
      ))}
    </nav>
  )
}
`,P1=`import { useLayoutEffect, useRef } from 'react'
import { photo } from '../../hooks/motion'
export default function Veil({ m, c, entered, demo }) {
  const s = useRef({ p: 1 }).current
  const start = () => m.tween((p) => (s.p = Math.max(0, Math.min(1, p))))
  useLayoutEffect(() => {
    if (c.trigger === 'Scroll' || demo) start()
  }, [entered])
  let [x, y] = { Up: [0, -1], Down: [0, 1], Left: [-1, 0], Right: [1, 0] }[c.direction]
  return (
    <button className="cover veil-button" onClick={start} aria-label="Replay curtain">
      <img
        className="cover"
        src={photo('poppy')}
        alt="Scarlet poppy on black"
        style={{ transform: 'scale(' + (1 + (1 - s.p) * (c.scale - 1)) + ')' }}
      />
      <span
        className="cover"
        style={{
          background: c.accent,
          transform: 'translate3d(' + 100 * x * s.p + '%,' + 100 * y * s.p + '%,0)',
        }}
      />
      <small style={{ left: c.pad, bottom: c.pad, fontSize: c.font }}>FLORA / 01</small>
    </button>
  )
}
`,eb=`import { useLayoutEffect, useReducer, useState } from 'react'
export const clamp = (t, min = 0, max = 1) => Math.max(min, Math.min(max, t))
export const mix = (a, b, t) => a + (b - a) * t
export const unit = (t, d) => (t < 0 ? 0 : d === 0 ? 1 : clamp(t / d))
function bezier(x, [a, b, c, d]) {
  const evalAt = (t, p, q) => 3 * t * (1 - t) * ((1 - t) * p + t * q) + t * t * t
  let lo = 0,
    hi = 1
  for (let i = 0; i < 15; i++) {
    let t = (lo + hi) / 2
    if (evalAt(t, a, c) < x) lo = t
    else hi = t
  }
  return evalAt((lo + hi) / 2, b, d)
}
export function ease(c, t) {
  if (t <= 0 || t >= 1) return clamp(t)
  switch (c.ease) {
    case 'Linear':
      return t
    case 'Ease In':
      return t * t * t
    case 'Ease In Out':
      return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
    case 'Custom':
      return bezier(t, c.curve || [0.16, 1, 0.3, 1])
    case 'Spring': {
      const a = (c.damping ?? 17) / 2,
        k = c.stiffness ?? 165
      const w = Math.sqrt(Math.abs(k - a * a)),
        s = t * 0.7
      const tail =
        w < 0.001
          ? Math.exp(-a * s) * (1 + a * s)
          : a * a < k
            ? Math.exp(-a * s) * (Math.cos(w * s) + (a / w) * Math.sin(w * s))
            : ((a + w) * Math.exp((w - a) * s) + (w - a) * Math.exp((-w - a) * s)) / (2 * w)
      return 1 - tail * (1 - t ** 4)
    }
    default:
      return 1 - (1 - t) ** 3
  }
}
// One virtual clock per stage. A new gesture replaces the current job.
// Delay is part of the clock, so pause and playback speed apply to it as well.
export function useClock(c, options) {
  const [, paint] = useReducer((i) => i + 1, 0)
  const [m] = useState(() => ({
    visible: false,
    elapsed: 0,
    running: false,
    hold: false,
    paint,
    e(t, d = c.duration) {
      return ease(c, unit(t, d))
    },
    stop() {
      this.job = null
      this.running = false
    },
    run(len, draw, done, delay = c.delay, repeat = false) {
      this.wait = 0
      const job = { len, draw, done, delay, repeat }
      this.job = job
      this.elapsed = 0
      this.running = true
      if (this.reduced || (!len && !delay)) {
        draw(len, 0, 1)
        this.emit(len + delay, job)
        this.stop()
        paint()
        if (!repeat) done?.()
      } else {
        draw(-delay, 0, 0)
        this.emit(0, job)
        paint()
        this.wake?.()
      }
    },
    emit(t, job) {
      this.onTime?.(t, job.len + job.delay, job.delay)
    },
    tween(fn, done, delay = c.delay) {
      this.run(c.duration, (t) => fn(this.e(t)), done, delay)
    },
  }))
  Object.assign(m, options)
  useLayoutEffect(() => {
    let last = 0,
      raf = 0,
      live = true
    const wake = () => {
      if (!live || raf || !m.visible || document.hidden || m.paused || m.hold || (!m.job && !m.wait))
        return
      raf = requestAnimationFrame(tick)
    }
    const tick = (now) => {
      raf = 0
      if (!live || !m.visible || m.paused || document.hidden || m.hold) {
        last = 0
        return
      }
      let dt = (last ? Math.min(now - last, 100) : 0) * m.speed
      last = now
      const j = m.job
      if (j) {
        m.elapsed += dt
        const t = Math.min(m.elapsed - j.delay, j.len)
        j.draw(t, Math.max(0, Math.min(t, dt)), unit(t, j.len))
        m.emit(t + j.delay, j)
        if (t >= j.len && m.job === j) {
          if (j.repeat && m.loop) {
            m.elapsed %= j.len + j.delay
            j.done?.()
          } else {
            m.stop()
            j.done?.()
            if (!m.job && m.loop && !m.reduced) m.wait = 550
          }
        }
        paint()
      } else if (m.wait) {
        m.wait = Math.max(0, m.wait - dt)
        if (!m.wait && m.loop) m.restart()
      }
      if ((!m.job && !m.wait) || m.hold) last = 0
      wake()
    }
    m.wake = wake
    const changed = () => {
      last = 0
      wake()
    }
    document.addEventListener('visibilitychange', changed)
    wake()
    return () => {
      live = false
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', changed)
    }
  }, [m])
  useLayoutEffect(() => {
    m.wake?.()
  })
  return m
}
export const photo = (k) => './photos/' + k + '.webp'
export const views = [
  ['arch', 'Still forms', 'A study of light and space.'],
  ['coast', 'Riviera', 'Along the rocky coast.'],
  ['desert', 'Dunes', 'A landscape shaped by wind.'],
  ['chair', 'At home', 'Quiet corners and warm tones.'],
  ['poppy', 'Scarlet', 'An intimate look at color.'],
  ['arch2', 'Shadow', 'Light across concrete.'],
]
`,tb=`.scene {\r
  --mono: 'IBM Plex Mono', monospace;\r
  position: absolute;\r
  inset: 0;\r
  display: grid;\r
  place-items: center;\r
  overflow: hidden;\r
  isolation: isolate;\r
  color: var(--fg);\r
  background: var(--bg);\r
  font:\r
    var(--weight) var(--type)/1.25 'Inter Variable',\r
    sans-serif;\r
  container-type: size;\r
  -webkit-user-select: none;\r
  user-select: none;\r
}\r
.scene * {\r
  box-sizing: border-box;\r
}\r
.scene button {\r
  color: inherit;\r
  font: inherit;\r
  padding: 0;\r
  border: none;\r
  cursor: pointer;\r
  background: transparent;\r
  outline-offset: -3px;\r
  touch-action: manipulation;\r
}\r
.scene button:focus-visible,\r
.scene [tabindex]:focus-visible {\r
  outline: 2px solid currentColor;\r
  outline-offset: -4px;\r
}\r
.scene svg {\r
  display: block;\r
  flex-shrink: 0;\r
}\r
.scene img {\r
  object-fit: cover;\r
  pointer-events: none;\r
}\r
.scene small {\r
  font:\r
    500 10px/1.3 'IBM Plex Mono',\r
    monospace;\r
  letter-spacing: 0.08em;\r
}\r
.cover {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
}\r
.scene .display {\r
  font-family: 'Instrument Serif', serif;\r
  letter-spacing: -0.025em;\r
  line-height: 1;\r
  font-weight: 400;\r
}\r
.scene:not(.editorial) .display {\r
  font-family: inherit;\r
  font-weight: var(--weight);\r
  letter-spacing: -0.05em;\r
}\r
.scene .shade {\r
  background: linear-gradient(transparent 10%, color-mix(in srgb, var(--bg) 16%, transparent), #0009);\r
  pointer-events: none;\r
}\r
.scene .sky {\r
  filter: saturate(1.38) contrast(1.09);\r
  mix-blend-mode: multiply;\r
}\r
.flow:before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  background: linear-gradient(#63acfaad 0%, #93c6ff73 50%, #badcff08 88%);\r
  mix-blend-mode: multiply;\r
  z-index: 1;\r
  pointer-events: none;\r
}\r
.flow.minimal .sky,\r
.flow.minimal:before {\r
  opacity: 0.18;\r
}\r
.dock {\r
  contain: layout paint;\r
  transform: translateZ(0);\r
  position: relative;\r
  z-index: 2;\r
  display: flex;\r
  align-items: center;\r
  background: var(--bg);\r
  box-shadow:\r
    0 12px 24px -8px #1c426a4d,\r
    0 3px 6px -3px #2049693d,\r
    inset 0 1px 2px #ffffffd9;\r
  overflow: hidden;\r
}\r
.dock button {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  height: 100%;\r
  flex-shrink: 0;\r
  font-weight: var(--weight);\r
  border-radius: 40px;\r
  letter-spacing: -0.04em;\r
}\r
.dock span {\r
  overflow: hidden;\r
  text-align: center;\r
}\r
.dock button:hover svg {\r
  transform: translateY(-1px);\r
}\r
.magnetic {\r
  display: grid;\r
  place-items: center;\r
  isolation: isolate;\r
  background: radial-gradient(\r
    ellipse at center,\r
    color-mix(in srgb, var(--accent) 10%, transparent),\r
    transparent 66%\r
  );\r
}\r
.contours {\r
  z-index: -1;\r
}\r
.minimal .contours {\r
  opacity: 0.17;\r
}\r
.scene .cta {\r
  position: relative;\r
  isolation: isolate;\r
  display: flex;\r
  justify-content: center;\r
  align-items: center;\r
  white-space: nowrap;\r
  border-radius: var(--round);\r
  background: var(--accent);\r
  letter-spacing: -0.025em;\r
  box-shadow:\r
    0 10px 40px -10px color-mix(in srgb, var(--accent) 48%, transparent),\r
    inset 0 1px 1px #ffffff45;\r
  max-width: 96%;\r
}\r
.scene .cta:active,\r
.scene .hub:active {\r
  scale: 0.94;\r
}\r
.scene .cta:focus-visible {\r
  outline-offset: 4px;\r
  outline-color: var(--accent);\r
}\r
.rise-story .tint {\r
  background: var(--bg);\r
  opacity: 0.29;\r
}\r
.rise-story img {\r
  filter: saturate(0.71);\r
}\r
.rise-story .display {\r
  position: relative;\r
  display: inline-flex;\r
  align-items: center;\r
  flex-direction: column;\r
  line-height: 0.99;\r
  text-align: center;\r
  letter-spacing: -0.03em;\r
  text-shadow: 0 2px 16px #25140925;\r
}\r
.rise-story svg {\r
  margin-bottom: 0.26em;\r
  width: min(26px, 8cqh);\r
  height: min(26px, 8cqh);\r
}\r
.rise-story .display {\r
  margin-top: -0.1em;\r
  word-spacing: 0.035em;\r
}\r
.phrase {\r
  display: block;\r
  white-space: pre;\r
}\r
.phrase span {\r
  display: inline-block;\r
}\r
.rise .phrase:last-child {\r
  font-style: italic;\r
}\r
.rise:not(.editorial) .display {\r
  font-size: min(11.9cqw, 23cqh, var(--type)) !important;\r
}\r
.slider,\r
.reel {\r
  touch-action: pan-y;\r
}\r
.slide-info {\r
  position: absolute;\r
  inset: 0;\r
  display: flex;\r
  align-items: end;\r
  justify-content: space-between;\r
  gap: 5px;\r
}\r
.slide-info .display {\r
  font-size: min(10cqw, var(--type));\r
  word-spacing: 0.04em;\r
  margin: 0.15em 0;\r
}\r
.slide-info span,\r
.runway span,\r
.caption > span:nth-child(2) {\r
  font-size: clamp(10px, 3.1cqw, 14px);\r
  display: block;\r
  letter-spacing: 0;\r
  line-height: 1.4;\r
}\r
.arrows {\r
  display: flex;\r
  gap: 5px;\r
}\r
.arrows button,\r
.caption svg {\r
  border-radius: 50%;\r
  border: 1px solid currentColor;\r
  display: grid;\r
  place-items: center;\r
  width: clamp(26px, 8cqw, 38px);\r
  aspect-ratio: 1;\r
}\r
.arrows button:hover {\r
  background: #ffffff40;\r
}\r
.arrows svg {\r
  width: 16px;\r
  height: 16px;\r
}\r
.slider .progress {\r
  height: 3px;\r
  position: absolute;\r
  bottom: 0;\r
  width: 100%;\r
  background: var(--accent);\r
  transform-origin: left;\r
}\r
.seal {\r
  position: relative;\r
  border-radius: 50%;\r
  display: grid;\r
  place-items: center;\r
}\r
.seal > svg:first-child {\r
  width: 100%;\r
  height: 100%;\r
}\r
.seal .seal-arrow {\r
  position: absolute;\r
  width: 45%;\r
  height: 45%;\r
}\r
.veil-button small,\r
.inspector small {\r
  position: absolute;\r
  left: 6%;\r
  bottom: 8%;\r
  text-shadow: 0 2px 6px #0008;\r
}\r
.veil-button img,\r
.inspector > img {\r
  opacity: 0.95;\r
}\r
.trace-nav {\r
  display: flex;\r
}\r
.trace-nav button {\r
  min-height: 44px;\r
  position: relative;\r
  letter-spacing: -0.02em;\r
}\r
.trace-nav span {\r
  position: relative;\r
  display: inline-block;\r
}\r
.trace-nav i {\r
  background: var(--accent);\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
}\r
.runway {\r
  overflow-y: auto;\r
  scrollbar-width: thin;\r
  scrollbar-color: var(--fg) transparent;\r
}\r
.sticky {\r
  position: sticky;\r
  top: 0;\r
  overflow: hidden;\r
  display: flex;\r
  justify-content: center;\r
}\r
.sticky article {\r
  position: absolute;\r
  display: grid;\r
  grid-template-columns: 1fr 48%;\r
  gap: 5%;\r
  border-radius: var(--round);\r
  transform-origin: top;\r
  background: var(--accent);\r
  box-shadow: 0 -2px 14px #0002;\r
  overflow: hidden;\r
}\r
.sticky article > div {\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: space-between;\r
  min-height: 0;\r
  gap: 4px;\r
}\r
.sticky img {\r
  width: 100%;\r
  height: 100%;\r
  min-height: 0;\r
  border-radius: calc(var(--round) * 0.55);\r
}\r
.inspector {\r
  cursor: crosshair;\r
  touch-action: none;\r
}\r
.loupe {\r
  position: absolute;\r
  overflow: hidden;\r
  border-radius: 50%;\r
  box-shadow: 0 6px 35px #281a1640;\r
  pointer-events: none;\r
}\r
.loupe img {\r
  position: absolute;\r
  max-width: none;\r
}\r
.rolling .letters,\r
.letters > span > span {\r
  display: flex;\r
  line-height: 1.4;\r
  text-align: center;\r
  white-space: pre;\r
}\r
.letters > span {\r
  height: 1.4em;\r
  overflow: hidden;\r
  width: 0.61em;\r
}\r
.letters > span > span {\r
  flex-direction: column;\r
}\r
.letters b {\r
  font-weight: inherit;\r
  height: 1.4em;\r
}\r
.rolling .letters {\r
  font-family: 'Inter Variable', sans-serif;\r
  font-weight: inherit;\r
}\r
.rolling .letters > span {\r
  width: auto;\r
  min-width: 0.26em;\r
}\r
.panels {\r
  display: flex;\r
  align-items: stretch;\r
}\r
.panels button {\r
  position: relative;\r
  overflow: hidden;\r
  flex-shrink: 0;\r
}\r
.panels small {\r
  position: relative;\r
  display: block;\r
}\r
.panels .shade {\r
  background: linear-gradient(transparent, #000a);\r
}\r
.caption {\r
  position: absolute;\r
  bottom: 0;\r
  left: 0;\r
  text-align: left;\r
  display: grid;\r
  gap: 8px;\r
}\r
.caption svg {\r
  height: clamp(26px, 8cqw, 38px);\r
  padding: 5px;\r
  color: var(--accent);\r
}\r
.panels button.story {\r
  position: absolute;\r
  z-index: 2;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
}\r
.story .display {\r
  position: relative;\r
}\r
.story svg {\r
  position: absolute;\r
  right: 5%;\r
  top: 25%;\r
}\r
.reel {\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: center;\r
  cursor: grab;\r
}\r
.reel:active {\r
  cursor: grabbing;\r
}\r
.reel img {\r
  height: 100%;\r
  border-radius: var(--round);\r
  flex: none;\r
}\r
.reel small {\r
  position: absolute;\r
  bottom: 3%;\r
  left: 4%;\r
  display: flex;\r
  align-items: center;\r
}\r
.reel small i {\r
  width: 28px;\r
  height: 1px;\r
  background: var(--accent);\r
}\r
.radial {\r
  display: grid;\r
  place-items: center;\r
}\r
.radial button,\r
.radial span {\r
  position: absolute;\r
}\r
.radial span {\r
  color: var(--fg);\r
}\r
.scene .radial .hub {\r
  color: var(--fg);\r
}\r
.scene.bloom.editorial .hub,\r
.scene.bloom.expressive .hub {\r
  color: #fff;\r
}\r
.radial button {\r
  border-radius: 50%;\r
  background: white;\r
  display: grid;\r
  place-items: center;\r
  box-shadow: 0 5px 16px #29185121;\r
  color: var(--fg);\r
}\r
.minimal .radial button:not(.hub) {\r
  color: var(--accent);\r
}\r
.radial button:hover:not(.hub) {\r
  background: var(--accent);\r
  color: white;\r
}\r
.radial .hub {\r
  z-index: 1;\r
  background: var(--accent);\r
}\r
.lit-cards {\r
  display: flex;\r
}\r
.lit-cards button {\r
  flex: 1;\r
  position: relative;\r
  perspective: 900px;\r
  border-radius: var(--round);\r
}\r
.lit,\r
.lit .inner {\r
  display: flex;\r
  position: absolute;\r
  inset: 0;\r
  background: color-mix(in srgb, var(--bg) 79%, white);\r
  border-radius: var(--round);\r
  overflow: hidden;\r
  text-align: left;\r
}\r
.lit .inner {\r
  flex-direction: column;\r
  justify-content: space-between;\r
  inset: 1px;\r
  border-radius: calc(var(--round) - 1px);\r
  background: color-mix(in srgb, var(--bg) 95%, white);\r
}\r
.lit .inner > span:last-child,\r
.lit svg {\r
  position: relative;\r
  letter-spacing: -0.02em;\r
}\r
.lit svg,\r
.lit-cards button[aria-pressed='true'] small {\r
  color: var(--accent);\r
}\r
.lit-cards button[aria-pressed='true'] .lit {\r
  background: var(--accent);\r
}\r
.lit small {\r
  display: block;\r
  margin-bottom: 5px;\r
  color: color-mix(in srgb, var(--fg) 60%, transparent);\r
}\r
.scene .status-badge {\r
  display: flex;\r
  align-items: center;\r
  background: #ffffff35;\r
  border: 1px solid color-mix(in srgb, var(--fg) 15%, transparent);\r
  border-radius: var(--round);\r
  text-align: left;\r
  padding-block: 12px;\r
  max-width: 90%;\r
}\r
.scene .status-badge:hover {\r
  box-shadow: 0 3px 20px #2221;\r
}\r
.status-badge > span:last-child {\r
  min-width: 0;\r
}\r
.status-badge > span:first-child {\r
  flex: none;\r
  width: 10px;\r
  height: 10px;\r
  border-radius: 50%;\r
  position: relative;\r
}\r
.status-badge i {\r
  position: absolute;\r
  inset: 0;\r
  border-radius: 50%;\r
}\r
.status-badge small {\r
  display: block;\r
  opacity: 0.75;\r
  font-family: inherit;\r
  letter-spacing: 0;\r
  margin-top: 3px;\r
  font-size: 0.82em;\r
  overflow-wrap: anywhere;\r
}\r
@container (width < 350px) {\r
  .slide-info > div:first-child > span {\r
    max-width: 130px;\r
  }\r
  .scene .cta {\r
    font-size: min(5cqw, var(--type));\r
  }\r
  .slide-info {\r
    padding-bottom: 17px !important;\r
  }\r
}\r
@media (prefers-reduced-motion: reduce) {\r
  .scene button:active {\r
    scale: 1;\r
  }\r
}\r
`;function nb({item:o,c:f,set:b}){const c=ns(o,f),d=({k:v,label:_,options:z,range:w})=>{const m=f[v]??(v==="stiffness"?165:17),E="prop-"+v;if(z)return s.jsxs("div",{className:"field compact",children:[s.jsx("span",{children:_}),s.jsx(ra,{label:_,options:z,value:m,change:k=>b(v,v==="rows"?Number(k):k)})]},v);if(w){const[k,Y,L=1,G="px"]=w;return s.jsxs("label",{className:"field",htmlFor:E,children:[s.jsxs("span",{children:[_,s.jsxs("output",{children:[m,G]})]}),s.jsx("input",{id:E,type:"range",min:k,max:Y,step:L,value:m,onChange:q=>b(v,+q.target.value)})]},v)}return s.jsxs("label",{className:"field compact",children:[_,s.jsx("input",{"aria-label":_,type:["fg","bg","accent"].includes(v)?"color":"text",value:m,maxLength:"90",onChange:k=>b(v,k.target.value)})]},v)},p="duration delay stagger ease stiffness damping intensity distance textTravel rotation blur scale period interval textDelay velocity slow boost opacity reduction".split(" "),g=f.curve||[.16,1,.3,1];return s.jsxs(s.Fragment,{children:[s.jsx("h3",{children:"Motion"}),p.map(v=>c.find(_=>_.k===v)).filter(Boolean).map(d),f.ease==="Custom"&&s.jsxs("div",{className:"curve",children:[s.jsx("p",{children:"Custom cubic-bezier"}),g.map((v,_)=>s.jsxs("label",{children:[["X1","Y1","X2","Y2"][_],s.jsx("input",{type:"number",step:".01",min:_%2?-1:0,max:_%2?2:1,value:v,onChange:z=>{const w=[...g];w[_]=Math.max(+z.target.min,Math.min(+z.target.max,+z.target.value)),b("curve",w)}})]},_))]}),s.jsx("h3",{children:"Appearance & interaction"}),c.filter(v=>!p.includes(v.k)).map(d)]})}const ab=Object.assign({"../../../prompts/01-flow.md":E1,"../../../prompts/02-pull.md":A1,"../../../prompts/03-rise.md":M1,"../../../prompts/04-glide.md":z1,"../../../prompts/05-orbit.md":j1,"../../../prompts/06-veil.md":T1,"../../../prompts/07-trace.md":_1,"../../../prompts/08-stack.md":N1,"../../../prompts/09-lens.md":C1,"../../../prompts/10-flip.md":O1,"../../../prompts/11-muse.md":R1,"../../../prompts/12-drift.md":k1,"../../../prompts/13-bloom.md":D1,"../../../prompts/14-focus.md":U1,"../../../prompts/15-pulse.md":H1}),lb=Object.assign({"../gallery/SceneHost.jsx":q1,"../../experiments/Bloom/index.jsx":B1,"../../experiments/Drift/index.jsx":L1,"../../experiments/Flip/index.jsx":Y1,"../../experiments/Flow/index.jsx":G1,"../../experiments/Focus/index.jsx":V1,"../../experiments/Glide/index.jsx":X1,"../../experiments/Lens/index.jsx":Q1,"../../experiments/Muse/index.jsx":Z1,"../../experiments/Orbit/index.jsx":K1,"../../experiments/Pull/index.jsx":J1,"../../experiments/Pulse/index.jsx":F1,"../../experiments/Rise/index.jsx":$1,"../../experiments/Stack/index.jsx":W1,"../../experiments/Trace/index.jsx":I1,"../../experiments/Veil/index.jsx":P1,"../../hooks/motion.js":eb,"../../styles/experiments.css":tb}),la=["Controls","Specifications","View Prompt","Source code","Evaluate"],ib=[["Desktop",iy],["Tablet",Ry],["Mobile",_y]];function rb({item:o,c:f}){return s.jsxs("div",{className:"prose",children:[s.jsx("h3",{children:o.title}),s.jsx("p",{children:o.description}),s.jsxs("h4",{children:["For ",o.audience.toLowerCase()]}),s.jsx("ul",{children:o.uses.split(" • ").map(b=>s.jsx("li",{children:b},b))}),s.jsx("h3",{children:"Design"}),s.jsx("p",{children:o.composition}),s.jsxs("p",{children:[o.dimensions,"."]}),s.jsx("p",{children:"Instrument Serif, Inter and IBM Plex Mono. Type is fitted to the preview."}),s.jsx("h3",{children:"Animation"}),s.jsx("p",{children:o.motion}),s.jsx("dl",{children:ns(o,f).map(({label:b,k:c,range:d})=>s.jsxs("div",{className:"row",children:[s.jsx("dt",{children:b}),s.jsxs("dd",{children:[String(f[c]??(c==="stiffness"?165:17)),d?d[3]??"px":""]})]},c))}),s.jsx("h3",{children:"Framer feasibility"}),s.jsxs("b",{children:["Estimated · ",o.difficulty]}),s.jsxs("p",{children:["Compatibility has not been verified in Framer. Wrap ",o.name," in a responsive frame with the shared motion hook. Map the properties above to color, number, string and enum controls."]}),s.jsxs("p",{children:[o.tech," ",o.framer]}),s.jsx("p",{children:"Dependencies include React, Lucide, scoped CSS and browser APIs. Supply local images for photographic backgrounds."}),s.jsx("h4",{children:"Responsive behavior"}),s.jsx("p",{children:o.mobile}),s.jsx("h4",{children:"Acceptance check"}),s.jsx("p",{children:o.accept})]})}function Zh({item:o,prompt:f}){const b={[o.name+".jsx"]:"../../experiments/"+o.name+"/index.jsx","motion.js":"../../hooks/motion.js","experiments.css":"../../styles/experiments.css","SceneHost.jsx":"../gallery/SceneHost.jsx","Defaults.json":"defaults"},[c,d]=D.useState(Object.keys(b)[0]),p=c==="Defaults.json"?JSON.stringify({base:o.base,variants:o.variants},null,2):f?ab["../../../prompts/"+o.number+"-"+o.id+".md"]:lb[b[c]];return s.jsxs("div",{className:"raw",children:[s.jsxs("div",{className:"row",children:[f?s.jsx("h3",{children:"Generation prompt"}):s.jsx(ra,{label:"Source file",options:Object.keys(b),value:c,change:d}),s.jsx(Zy,{value:p})]}),s.jsx("pre",{className:f?"prompt":"",tabIndex:0,children:p})]})}function sb({item:o,r:f,open:b,toggle:c,picks:d,update:p,notice:g}){const[v,_]=D.useState(la[0]),[z,w]=D.useState(f.preset),[m,E]=D.useState(f.settings),[k,Y]=D.useState("Desktop"),[L,G]=D.useState(!1),[q,ee]=D.useState(!1),[we,Se]=D.useState(!1),[U,te]=D.useState($u.includes(o.id)),[V,K]=D.useState(1),[Ae,He]=D.useState(0),Ve=D.useRef(null),Me=D.useRef(null),Fe=D.useRef(null),ot=D.useRef(null),Ne=D.useRef(!1),B=D.useRef(null),Z=ac(o,z,m[z]),I=o.id+":"+z,ye=(C,X,F)=>{if(!Me.current)return;Ne.current=C>=X,Me.current.style.setProperty("--wait",(X?100*F/X:0)+"%"),Me.current.style.setProperty("--position",(X?100*C/X:100)+"%");const fe=C<F?"Delay":C<X?"Active":"Complete";ot.current.textContent!==fe&&(ot.current.textContent=fe),Fe.current.textContent=Math.round(C)+" / "+Math.round(X)+" ms"},ce=()=>{Se(!1),Ne.current=!1,He(C=>C+1)};D.useEffect(()=>{(Z.trigger==="Manual"&&!Ae||o.id==="pulse"&&Z.status==="Offline")&&(ot.current.textContent=Z.status==="Offline"?"Offline":"Manual",Fe.current.textContent="—",Me.current.style.setProperty("--position","0%"),Me.current.style.setProperty("--wait","0%"))},[Z.trigger,Z.status,Ae]);const wt=()=>{E({...m,[z]:{}}),K(1),te($u.includes(o.id)),ee(!1),ce()},Vt=(C,X)=>{E(F=>({...F,[z]:{...F[z],[C]:X}})),ee(!1),Se(!1),C==="trigger"&&X==="Manual"?He(0):!Ae&&Z.trigger!=="Manual"&&He(1)},Wt=C=>b(Gt[(Gt.indexOf(o)+C+Gt.length)%Gt.length].id),x=async()=>{const C=B.current;if(L)document.fullscreenElement&&await document.exitFullscreen(),G(!1);else{G(!0);try{await C.requestFullscreen()}catch{}}};return D.useEffect(()=>{const C=()=>{document.fullscreenElement||G(!1)};return document.addEventListener("fullscreenchange",C),()=>document.removeEventListener("fullscreenchange",C)},[]),D.useEffect(()=>{Ve.current&&(Ve.current.scrollTop=0)},[v]),s.jsx(nm,{wide:!0,label:o.name+" playground",close:()=>L?G(!1):b(null),children:s.jsxs("div",{ref:B,className:"studio"+(L?" fullscreen":""),children:[s.jsxs("div",{className:"studio-head row",children:[s.jsxs("div",{className:"name",children:[s.jsx("span",{className:"mono",children:o.number}),s.jsx("h2",{children:o.name}),s.jsx("span",{children:o.title})]}),s.jsxs("div",{className:"tools",children:[s.jsx(Le,{icon:es,label:"Favorite",active:f.favorite,onClick:()=>p({favorite:!f.favorite})}),s.jsx(Le,{icon:d.includes(I)?bi:Pu,active:d.includes(I),label:"Compare this preset",onClick:()=>{!d.includes(I)&&d.length<3&&p({settings:m}),c(I)}}),s.jsx(Le,{icon:Jh,label:"Previous component",onClick:()=>Wt(-1)}),s.jsx(Le,{icon:Fh,label:"Next component",onClick:()=>Wt(1)}),s.jsx(Le,{icon:xi,label:"Close playground",onClick:()=>b(null)})]})]}),s.jsxs("div",{className:"workbench",children:[s.jsxs("div",{className:"viewport",children:[s.jsxs("div",{className:"row devicebar",children:[s.jsx("div",{className:"toggle",children:ib.map(([C,X])=>s.jsx(Le,{icon:X,label:C,active:k===C,onClick:()=>Y(C)},C))}),s.jsx("span",{className:"mono",children:k}),s.jsx(Le,{icon:L?My:Xv,label:L?"Exit fullscreen":"Fullscreen",onClick:x})]}),s.jsx("div",{className:"stage-bed",children:s.jsx("div",{className:"frame "+k,children:s.jsx(lc,{item:o,preset:z,changes:m[z],sequence:Ae,autoDemo:Z.trigger!=="Manual",speed:V,paused:we,loop:U,onTime:ye})})}),s.jsxs("div",{className:"transport",children:[s.jsxs("div",{className:"row",children:[s.jsxs("div",{className:"tools",children:[s.jsx(Le,{icon:Ph,label:"Play",onClick:()=>{Ne.current||!we&&ot.current.textContent==="Manual"?ce():Se(!1)}}),s.jsx(Le,{icon:Ih,label:"Pause",active:we,onClick:()=>Se(!0)}),s.jsx(Le,{icon:ts,label:"Replay",onClick:ce}),s.jsx(Le,{icon:gy,label:"Loop",active:U,"aria-pressed":U,onClick:()=>{te(!U),U||ce()}})]}),s.jsx(ra,{label:"Playback speed",value:V+"×",options:[.25,.5,1,1.5,2].map(C=>C+"×"),change:C=>K(parseFloat(C))}),s.jsx("button",{className:"subtle",onClick:wt,children:"Reset"})]}),s.jsx("div",{className:"timeline",ref:Me,children:s.jsx("i",{})}),s.jsxs("div",{className:"row mono",children:[s.jsxs("span",{children:["Delay · ",Z.delay," ms"]}),s.jsx("span",{ref:ot,children:"Ready"}),s.jsx("span",{ref:Fe,children:"—"})]})]})]}),s.jsxs("div",{className:"inspector-panel",children:[s.jsx("div",{className:"tabstrip",children:la.map(C=>s.jsx("button",{"aria-pressed":v===C,onClick:()=>_(C),children:C},C))}),s.jsxs("div",{className:"pane",ref:Ve,children:[v===la[0]&&s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"presets",children:wl.map(C=>s.jsx("button",{"aria-pressed":C===z,onClick:()=>{w(C),ee(!1),ce()},children:C},C))}),s.jsx(nb,{item:o,c:Z,set:Vt})]}),v===la[1]&&s.jsx(rb,{item:o,c:Z}),v===la[2]&&s.jsx(Zh,{item:o,prompt:!0}),v===la[3]&&s.jsx(Zh,{item:o}),v===la[4]&&s.jsx(w1,{r:f,update:p})]}),v===la[0]&&s.jsxs("div",{className:"save-row row",children:[s.jsx(ls,{r:f,update:p}),s.jsxs("button",{className:"btn solid",onClick:()=>{p({preset:z,settings:m}),ee(!0)},children:[q?s.jsx(bi,{}):s.jsx(by,{}),q?"Saved":"Save settings"]})]})]})]}),g&&s.jsx("div",{role:"status",className:"toast",children:g})]})})}function ob({picks:o,pick:f,change:b,records:c,open:d}){const[p,g]=D.useState(0);function v(_,z){if(o.includes(z))return;const w=[...o];w[_]=z,f(w)}return s.jsxs(s.Fragment,{children:[s.jsxs("section",{className:"subhero comparehead",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"eyebrow",children:[s.jsx("i",{}),"Side by side"]}),s.jsxs("h1",{children:["Compare ",s.jsx("em",{children:"motion."})]})]}),s.jsxs("button",{className:"btn solid",disabled:!o.length,onClick:()=>g(p+1),children:[s.jsx(ts,{}),"Replay together"]})]}),s.jsx("p",{className:"compare-copy",children:"Choose up to three previews. Presets share a component’s rating, decision and notes."}),s.jsx("div",{className:"compare-scroll",children:s.jsx("div",{className:"comparison",children:[0,1,2].map(_=>{const z=o[_],[w,m]=z?.split(":")||[],E=nc(w),k=c[w],Y=E&&ac(E,m,k.settings[m]),L=Gt.filter(q=>wl.some(ee=>!o.includes(q.id+":"+ee))||q===E),G=q=>{const ee=Gt.find(Se=>Se.name===q);if(!ee)return;const we=[c[ee.id].preset,...wl];v(Math.min(_,o.length),ee.id+":"+we.find(Se=>!o.includes(ee.id+":"+Se)))};return s.jsxs("article",{children:[s.jsxs("div",{className:"row compare-top",children:[s.jsxs(ra,{label:"Component "+(_+1),options:[...E?[]:["Add component"],...L.map(q=>q.name)],value:E?.name||"Add component",change:G,children:[!E&&s.jsx(Fu,{size:15}),E?.name||"Add component"]}),E&&s.jsxs(s.Fragment,{children:[s.jsx(ra,{label:"Preset "+(_+1),options:wl.filter(q=>m===q||!o.includes(w+":"+q)),value:m,change:q=>v(_,w+":"+q)}),s.jsx(Le,{icon:xi,label:"Remove preview",onClick:()=>f(o.filter(q=>q!==z))})]})]}),E?s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"preview",children:s.jsx(lc,{item:E,preset:m,changes:k.settings[m],sequence:p},z)}),s.jsxs("button",{className:"row open-details",onClick:()=>d(E.id),children:[E.title,s.jsx(Pr,{size:17})]}),s.jsxs("div",{className:"row",children:[s.jsx(ls,{r:k,update:q=>b(w,q)}),s.jsx(tm,{r:k})]}),s.jsx("dl",{children:Object.entries({Complexity:E.difficulty,Interaction:E.trigger,Duration:Y.duration+" ms",Delay:Y.delay+" ms",Easing:Y.ease}).map(([q,ee])=>s.jsxs("div",{className:"row",children:[s.jsx("dt",{children:q}),s.jsx("dd",{children:ee})]},q))}),s.jsx("h3",{children:"Ratings"}),s.jsx("dl",{children:Object.keys(ia).map(q=>s.jsxs("div",{className:"row",children:[s.jsx("dt",{children:q}),s.jsx("dd",{children:k.ratings[q]??"—"})]},q))}),s.jsxs("label",{children:["Personal notes",s.jsx("textarea",{rows:4,value:k.notes,onChange:q=>b(w,{notes:q.target.value})})]}),s.jsx("h3",{children:"Motion & customization"}),s.jsx("p",{children:E.motion}),s.jsx("dl",{children:ns(E,Y).map(({k:q,label:ee,range:we})=>s.jsxs("div",{className:"row",children:[s.jsx("dt",{children:ee}),s.jsxs("dd",{children:[Y[q]??(q==="stiffness"?165:17),we?we[3]??"px":""]})]},q))})]}):s.jsxs("label",{className:"placeholder",children:[s.jsx(Fu,{size:22}),"Choose a preview",s.jsxs("select",{"aria-label":"Choose preview "+(_+1),value:"",onChange:q=>G(q.target.value),children:[s.jsx("option",{value:"",children:"Choose component"}),L.map(q=>s.jsx("option",{children:q.name},q.id))]})]})]},_)})})})]})}const am="vectorvibe.lab.v1",ub=()=>{try{return JSON.parse(localStorage.getItem(am))||{}}catch{return{}}};function cb(){const[o]=D.useState(ub),[f,b]=D.useState(()=>({...Yy(),...o.records})),[c,d]=D.useState(o.dark||!1),[p,g]=D.useState(o.layout||"Grid"),[v,_]=D.useState(o.picks||[]),[z,w]=D.useState("Gallery"),[m,E]=D.useState(null),[k,Y]=D.useState(!1),[L,G]=D.useState("");D.useEffect(()=>{try{localStorage.setItem(am,JSON.stringify({records:f,dark:c,layout:p,picks:v}))}catch{G("Storage unavailable. Export your data before leaving.")}},[f,c,p,v]),D.useEffect(()=>{if(L){let U=setTimeout(()=>G(""),3500);return()=>clearTimeout(U)}},[L]);const q=(U,te)=>b(V=>({...V,[U]:{...V[U],...te}})),ee=U=>{v.includes(U)?_(v.filter(te=>te!==U)):v.length===3?G("Three previews selected. Remove one in Compare first."):(_([...v,U]),G("Added to Compare"))};function we(U){w(U),window.scrollTo(0,0)}const Se=m||k;return s.jsxs("div",{className:c?"app dark":"app",children:[s.jsx("header",{children:s.jsxs("div",{className:"wrap mast",children:[s.jsxs("button",{className:"brand",onClick:()=>we("Gallery"),children:[s.jsx("img",{src:"./mark.svg",alt:""}),"VectorVibe ",s.jsx("em",{children:"Lab"})]}),s.jsx("nav",{"aria-label":"Main",children:[["Gallery",Wh],["Shortlisted",Iu],["Compare",Pu]].map(([U,te])=>s.jsxs("button",{"aria-current":z===U?"page":void 0,onClick:()=>we(U),children:[s.jsx(te,{}),U,U==="Compare"&&v.length>0?s.jsx("b",{children:v.length}):null]},U))}),s.jsxs("div",{className:"nav-actions",children:[s.jsxs("button",{onClick:()=>Y(!0),"aria-label":"Import or export evaluation data",children:[s.jsx(gv,{}),s.jsx("span",{children:"Data"})]}),s.jsx(Le,{icon:c?Cy:sy,label:c?"Light mode":"Dark mode",onClick:()=>d(!c)})]})]})}),s.jsx("main",{className:"wrap",inert:Se?!0:void 0,children:z==="Compare"?s.jsx(ob,{picks:v,pick:_,change:q,records:f,open:E}):s.jsx(x1,{view:z,picks:v,toggle:ee,records:f,open:E,layout:p,setLayout:g,change:q},z)}),s.jsxs("footer",{className:"wrap row",children:[s.jsx("span",{children:"VectorVibe Lab   /   Free Component Collection"}),s.jsx(Le,{icon:Ev,label:"Back to top",onClick:()=>scrollTo(0,0)})]}),k&&s.jsx(S1,{records:f,merge:U=>b({...f,...U}),close:()=>Y(!1)}),m&&s.jsx(sb,{item:nc(m),r:f[m],update:U=>q(m,U),open:E,toggle:ee,picks:v,notice:L},m),L&&!m&&s.jsx("div",{role:"status",className:"toast",children:L})]})}uv.createRoot(document.getElementById("root")).render(s.jsx(cb,{}));
