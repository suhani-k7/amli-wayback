import{n as e}from"./rolldown-runtime.Dl_DZoUm.js";import{b as t,g as i,n,y as r}from"./react.DazPvkOc.js";import{t as a}from"./store.DloEOmzo.js";import{t as o}from"./validationService.BNPClL-_.js";import{r as s}from"./constant.bvyKjj6o.js";import{n as c,r as l}from"./elements.DnpC9bIC.js";import{n as u,r as d}from"./esm.9zRRlCaP.js";var f=e(t(),1),p=(e,t,n)=>{if(e===0||n===0)return{maturityAmount:0,investedAmount:0,interestAmount:0};let r=(1+t/400)**(n/3),i=(1+t/400)**(-1/3),a=e*(r-1)/(1-i);return{maturityAmount:Math.round(a),investedAmount:Math.round(e*n),interestAmount:Math.round(a-e*n)}},m=e=>{let t=Number(e);return t>=1e7?(t/1e7).toFixed(1).replace(/\.0$/,``)+`Cr`:t>=1e5?(t/1e5).toFixed(1).replace(/\.0$/,``)+`L`:t>=100?(t/1e3).toFixed(1).replace(/\.0$/,``)+`k`:t.toString()},h=e=>{let t=``,n=Number(e);if(isNaN(n))return`Invalid number`;n<0&&(t=`-`);let r=Math.abs(n);return r>=1e7?`₹ ${t}${(r/1e7).toFixed(2).replace(/\.0$/,``)} Cr`:r>=1e5?`₹ ${t}${(r/1e5).toFixed(2).replace(/\.0$/,``)} Lakhs`:r>=100?`₹ ${t}${(r/1e3).toFixed(2).replace(/\.0$/,``)} k`:`₹ ${r?.toFixed(2)}`},g=(e,t,n)=>e===0||n===0?[]:function(e){let t;e<=6?t=1:e>6&&e<=12?t=2:e>12&&e<=18?t=3:e>18&&e<=36?t=6:e>36&&e<=50&&(t=9);let n=e%t,r=e/t,i=[];for(let e=1;e<=r;e++)i.push(e*t);return n>0&&i.push(e),i}(n).map(n=>{let r=p(e,t,n);return{label:n,totalInvestment:r.investedAmount,totalInterest:r.interestAmount,totalMaturity:r.maturityAmount}}),_=r(),v=e=>{let t=Math.floor(e).toString(),n=t.substring(t.length-3),r=t.substring(0,t.length-3);return r===``?n:r.replace(/\B(?=(\d{2})+(?!\d))/g,`,`)+`,`+n},y=e=>e.replace(/₹/g,``).replace(/%/g,``).replace(/Months?/gi,``).replace(/[\s,]/g,``),b=(e,t)=>{if(!t)return``;for(let n of t)if(n.type===`minRange`&&e<Number(n.value)||n.type===`maxRange`&&e>Number(n.value))return n.message??``;return``},x=e=>e?e.find(e=>e.type===`required`)?.message??``:``,S=`${s}/images/rd-calc-right-arrow.png`,C=`${s}/images/rd-calc-left-arrow.png`,w=({fieldName:e,label:t,value:n,validationRules:r,minRange:i,maxRange:a,pattern:s,showStepper:l,showFormattedSuffix:u,unitSuffix:d,onChange:p,onIncrement:h,onDecrement:g})=>{let w=`rd-input-${f.useId().replace(/[:]/g,``)}`,T=e=>e===``?``:String(e),[E,D]=f.useState(()=>T(n)),[O,k]=f.useState(``),[A,j]=f.useState(!1),M=f.useRef(!1);f.useEffect(()=>{M.current?M.current=!1:(D(T(n)),k(``))},[n]);let N=e=>{M.current=!0;let t=y(e.target.value);if(s&&t!==``&&!s.test(t))return;if(t===``){D(``),k(``);return}let n=Number(t);if(Number.isNaN(n))return;D(t);let i=b(n,r);i?k(i):(k(``),p(n))},P=()=>{j(!0)},F=()=>{if(j(!1),E.trim()===``){let e=x(r);k(e);return}if(!r||r.length===0)return;let e=``,t=t=>{t.errorMessage&&!e&&(e=t.errorMessage)},n=y(E);o.validateInput(n,r,t),e&&k(e)},I=e=>{if(e.key!==`ArrowUp`&&e.key!==`ArrowDown`)return;let t=y(E);(!s||t===``||s.test(t))&&(e.key===`ArrowUp`?(e.preventDefault(),h?.()):(e.preventDefault(),g?.()))},L=!!O,R=n===``?null:Number(n),z=l&&R!==null&&a!==void 0&&R>=a,B=l&&R!==null&&i!==void 0&&R<=i,V=`#dc2626`,ee=L?{borderColor:`#d93025`,backgroundColor:`#fae5e3`}:{},H=L?{color:V}:{};return _.jsxs(`div`,{className:`rd-input relative w-full`,children:[_.jsxs(`div`,{className:`rd-input__card border border-gray-300 bg-white rounded-lg px-4 pt-1 pb-3 relative `,style:{...ee,paddingTop:A||E!==``?`1.3rem`:`0.6rem`,paddingBottom:`0.8rem`,transition:`padding 0.2s ease-in-out`},children:[_.jsx(`label`,{htmlFor:w,className:`rd-input__label absolute left-3 text-gray-600 font-family-noto pointer-events-none transition-all duration-200 ease-in-out `,style:{...H,top:A||E!==``?`0.25rem`:`50%`,transform:A||E!==``?`translateY(0)`:`translateY(-50%)`,fontSize:A||E!==``?`0.8rem`:`1rem`},children:t}),_.jsxs(`div`,{className:`rd-input__row text-xs relative flex items-center h-7`,children:[e===`investmentAmount`&&E!==``&&!A&&_.jsx(`span`,{"aria-hidden":`true`,className:`rd-input__prefix text-base text-gray-900 mr-1 select-none`,children:`₹`}),_.jsxs(`div`,{className:`relative flex-1 flex items-center`,children:[_.jsx(`input`,{type:`text`,id:w,inputMode:e===`interestRate`?`decimal`:`numeric`,autoComplete:`off`,spellCheck:!1,"aria-describedby":`${w}-err`,"aria-invalid":L,value:!A&&e===`investmentAmount`&&E!==``?v(Number(E)):E,onChange:N,onFocus:P,onBlur:F,onKeyDown:I,size:1,className:`rd-input__field min-w-0 w-full h-full bg-transparent outline-none text-base text-gray-900`}),e!==`investmentAmount`&&d&&E!==``&&!A&&_.jsx(`span`,{"aria-hidden":`true`,className:`rd-input__unit absolute top-1/2 -translate-y-1/2 font-base text-sm text-gray-900 select-none whitespace-pre pointer-events-none`,style:{left:`${(E?.length||0)+.5}ch`},children:d})]}),u&&E!==``&&_.jsx(`span`,{"aria-hidden":`true`,className:`rd-input__formatted-suffix text-xs text-gray-400 pointer-events-none ml-2 whitespace-nowrap`,children:m(Number(y(E))||0)}),l&&_.jsxs(`div`,{className:`rd-input__stepper flex items-center gap-3 ml-auto`,children:[_.jsx(`button`,{type:`button`,"aria-label":`Decrease ${t}`,disabled:B,onClick:()=>g?.(),className:`hover:opacity-[0.8] focus:opacity-[0.8]`,children:_.jsx(c,{imageDimension:`24x24`,alt:`Decrease`,src:C})}),_.jsx(`button`,{type:`button`,"aria-label":`Increase ${t}`,disabled:z,onClick:()=>h?.(),className:`hover:opacity-[0.8] disabled:cursor-not-allowed`,children:_.jsx(c,{imageDimension:`24x24`,alt:`Increase`,src:S})})]})]})]}),L&&_.jsx(`span`,{id:`${w}-err`,role:`alert`,className:`rd-input__error block text-xs mt-1`,style:{color:V},children:O})]})},T=({youGetLabel:e,investmentLabel:t,interestLabel:n,maturityLabel:r,investmentValue:i,interestValue:a,maturityValue:o,showDashed:s})=>{let c=`----`,l=s?c:h(i??0),u=s?c:h(a??0),d=s?c:h(o??0);return _.jsxs(`div`,{className:`rd-calc-maturity mb-2`,children:[_.jsx(`h3`,{className:`text-base lg:text-25px font-family-lato font-bold text-gray-900 lg:mb-8 mb-5`,children:e||`You Get`}),_.jsxs(`div`,{className:`flex flex-row gap-6 md:gap-8 items-start flex-wrap items-center`,children:[_.jsxs(`div`,{className:`rd-calc-maturity__row flex-1 min-w-[7rem] order-2 md:order-1`,children:[_.jsx(`p`,{className:`text-16px font-family-noto !text-gray-500 mb-2`,children:t||`Total Investment`}),_.jsx(`p`,{className:`text-20px font-bold text-gray-900`,children:l})]}),_.jsxs(`div`,{className:`rd-calc-maturity__row flex-1 min-w-[7rem] order-3 md:order-2`,children:[_.jsx(`p`,{className:`text-16px font-family-noto !text-gray-500 mb-1`,children:n||`Total Interest`}),_.jsx(`p`,{className:`text-20px font-bold text-gray-900`,children:u})]}),_.jsxs(`div`,{className:`rd-calc-maturity__row rd-calc-maturity__row--maturity lg:w-max w-full md:min-w-[8rem] px-4 py-4 order-1 md:order-3`,style:{background:`#e6f5ed`,borderRadius:`8px`},children:[_.jsx(`p`,{className:`text-16px font-family-noto !text-gray-500 mb-1`,children:r||`Maturity Amount`}),_.jsx(`p`,{className:`text-20px font-bold text-gray-900`,children:d})]})]})]})},E=`#ebedf0`,D=`#c9ccd2`,O=`#CEF5E1`,k=`#a4e3c4`,A=`#e5e7eb`,j=`#6b7280`,M=7,N=768,P=(e,t=M)=>{if(e<=0)return Array.from({length:t},(e,n)=>+(n/(t-1)).toFixed(10));let n=Math.floor(Math.log10(e/(t*10))),r=Math.floor(Math.log10(e))+1,i=[];for(let e=n;e<=r;e++)for(let t of[1,2,5])i.push(t*10**e);i.sort((e,t)=>e-t);let a=i[i.length-1];for(let n of i){if(n<=0)continue;let r=Math.ceil(e/n)*n;if(Math.round(r/n)+1<=t){a=n;break}}let o=Math.ceil(e/a)*a;o<=e&&(o+=a);let s=[];for(let e=0;e<=o+1e-9;e+=a)s.push(+e.toFixed(10));return s},F=e=>`${(e/1e5).toFixed(2)} Lakh`,I=e=>{let t=Math.floor(e).toString(),n=t.substring(t.length-3),r=t.substring(0,t.length-3);return r===``?n:r.replace(/\B(?=(\d{2})+(?!\d))/g,`,`)+`,`+n},L=[1,2,3,4,5],R=e=>{let[t,n]=f.useState(0);return f.useEffect(()=>{if(!e.current||typeof window>`u`)return;let t=()=>{e.current&&n(e.current.getBoundingClientRect().width)};t();let r=window.ResizeObserver;if(r){let n=new r(t);return n.observe(e.current),()=>n.disconnect()}return window.addEventListener(`resize`,t),()=>window.removeEventListener(`resize`,t)},[e]),t},z=()=>{let[e,t]=f.useState(0);return f.useEffect(()=>{if(typeof window>`u`)return;let e=()=>t(window.innerWidth);return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),e},B=({data:e,emptyField:t,legendInvestmentLabel:n,legendInterestLabel:r,xLabelSuffix:i,title:a})=>{let o=n||`Investment amount`,s=r||`Interest`,c=i||` months`,l=a||`Graph view`,[u,d]=f.useState(null),p=f.useRef(null),m=R(p),h=z(),[g,v]=f.useState(!0),[y,b]=f.useState(!0);if(!t&&e.length===0)return _.jsxs(`div`,{className:`rd-bar-graph w-full`,ref:p,children:[_.jsx(`h4`,{className:`rd-bar-graph__title text-sm font-bold text-gray-700 mb-2`,children:l}),_.jsx(`div`,{className:`rd-bar-graph__empty text-sm text-gray-500`,children:`No data to display`})]});let x=t===!0,S=x?L.map(e=>({label:e,totalInvestment:0,totalInterest:0})):e,C=S.length,w=h>0&&h<N,T=m||600,M=w?360:320,B=P(Math.max(0,...S.map(e=>(g?e.totalInvestment:0)+(y?e.totalInterest:0)))),V=B[B.length-1],ee=Math.max(0,...B.map(e=>F(e).length))*7.5,H=Math.max(w?70:80,ee+12),U=w?12:24,W=w?80:48,G=Math.max(0,T-H-U),K=Math.max(0,M-16-W),q=M-W,J=C>0?G/C:0,Y=Math.min(w?22:18,J*.4);return _.jsxs(`div`,{ref:p,className:`rd-bar-graph w-full relative bg-white border border-gray-200 rounded-xl p-6`,onMouseLeave:()=>d(null),children:[_.jsx(`h4`,{className:`rd-bar-graph__title text-13px font-bold font-family-noto text-[#505662] mb-2 pl-3`,children:l}),_.jsxs(`div`,{className:`rd-bar-graph__plot relative`,children:[_.jsxs(`svg`,{viewBox:`0 0 ${T} ${M}`,width:`100%`,height:M,className:`rd-bar-graph__svg block`,role:`img`,"aria-label":`Investment and interest by tenure`,children:[B.map((e,t)=>{let n=V===0?0:e/V,r=q-n*K;return _.jsxs(`g`,{children:[_.jsx(`line`,{x1:H,x2:T-U,y1:r,y2:r,stroke:A}),_.jsx(`text`,{x:H-8,y:r,textAnchor:`end`,dominantBaseline:`middle`,fontSize:13,fill:j,children:F(e)})]},`tick-${t}`)}),S.map((e,t)=>{let n=H+J*(t+.5),r=n-Y/2,i=g?e.totalInvestment:0,a=y?e.totalInterest:0,o=V===0?0:i/V*K,s=V===0?0:a/V*K,l=q-o,f=l-s,p=u===t,m=w?M-56:M-18,h=w?`rotate(-45 ${n} ${m})`:void 0,v=w?`end`:`middle`;return _.jsxs(`g`,{children:[_.jsx(`rect`,{x:n-J/2,y:16,width:J,height:K,fill:`transparent`,onMouseEnter:()=>d(t)}),o>0&&_.jsx(`rect`,{x:r,y:l,width:Y,height:o,fill:p?D:E,style:{pointerEvents:`none`,transition:`all 600ms`}}),s>0&&_.jsx(`rect`,{x:r,y:f,width:Y,height:s,fill:p?k:O,style:{pointerEvents:`none`,transition:`all 600ms`}}),_.jsx(`text`,{x:n,y:m,textAnchor:v,fontSize:13,fill:j,transform:h,style:{pointerEvents:`none`},children:`${e.label}${c}`})]},`bar-${t}-${e.label}`)})]}),u!==null&&S[u]&&(()=>{if(!g&&!y)return null;let e=S[u],t=H+J*(u+.5),n=(g?e.totalInvestment:0)+(y?e.totalInterest:0),r=V===0?0:n/V*K,i=q-r,a=M?Math.max(2,(i-16)/M*100):10,c=Math.max(`${o}: ${I(e.totalInvestment)}`.length,`${s}: ${I(e.totalInterest)}`.length),l=Math.min(Math.max(160,c*7+40),Math.max(160,T-16)),d=l/2,f=d+8,p=T-d-8,m=Math.min(p,Math.max(f,t)),h=T?m/T*100:50,v=t-m,b=Math.min(92,Math.max(8,50+v/l*100));return _.jsxs(`div`,{className:`rd-bar-graph__tooltip absolute pointer-events-none bg-white border border-gray-200 rounded-md shadow-md px-3 py-2 text-xs text-gray-700`,style:{left:`${h}%`,top:`${a}%`,transform:`translate(-50%, -100%)`,whiteSpace:`nowrap`,maxWidth:`calc(100% - 16px)`,zIndex:10},children:[g&&_.jsxs(`div`,{className:`flex items-center gap-2`,children:[_.jsx(`span`,{"aria-hidden":`true`,style:{display:`inline-block`,width:10,height:10,backgroundColor:E}}),_.jsxs(`span`,{children:[o,`: `,I(e.totalInvestment)]})]}),y&&_.jsxs(`div`,{className:`flex items-center gap-2 ${g?`mt-1`:``}`,children:[_.jsx(`span`,{"aria-hidden":`true`,style:{display:`inline-block`,width:10,height:10,backgroundColor:O}}),_.jsxs(`span`,{children:[s,`: `,I(e.totalInterest)]})]}),_.jsx(`div`,{"aria-hidden":`true`,className:`absolute`,style:{left:`${b}%`,bottom:-6,transform:`translateX(-50%)`,width:0,height:0,borderLeft:`6px solid transparent`,borderRight:`6px solid transparent`,borderTop:`6px solid #ffffff`,filter:`drop-shadow(0 1px 0 rgba(0,0,0,0.06))`}})]})})()]}),_.jsxs(`ul`,{className:`flex gap-3 justify-center text-xs text-[#505662]`,children:[_.jsxs(`li`,{className:`flex items-center gap-2 cursor-pointer select-none`,onClick:()=>b(!y),children:[_.jsx(`span`,{"aria-hidden":`true`,style:{display:`inline-block`,width:19,height:19,backgroundColor:O}}),_.jsx(`span`,{className:y?``:`line-through decoration-2`,children:s})]}),_.jsxs(`li`,{className:`flex items-center gap-2 cursor-pointer select-none`,onClick:()=>v(!g),children:[_.jsx(`span`,{"aria-hidden":`true`,style:{display:`inline-block`,width:19,height:19,backgroundColor:E}}),_.jsx(`span`,{className:g?``:`line-through decoration-2`,children:o})]})]}),_.jsxs(`table`,{className:`sr-only`,children:[_.jsx(`thead`,{children:_.jsxs(`tr`,{children:[_.jsx(`th`,{children:`Month`}),_.jsx(`th`,{children:`Investment`}),_.jsx(`th`,{children:`Interest`})]})}),_.jsx(`tbody`,{children:(x?[]:e).map(e=>_.jsxs(`tr`,{children:[_.jsx(`td`,{children:e.label}),_.jsx(`td`,{children:g?e.totalInvestment:0}),_.jsx(`td`,{children:y?e.totalInterest:0})]},e.label))})]})]})},V={src:`/corp-astro-static/_astro/tick.D62Jph4b.svg`,width:16,height:16,format:`svg`},ee=({title:e,subtitle:t,recommend:n,button:r})=>{let i=typeof e==`string`&&e.trim().length>0,a=typeof t==`string`&&t.trim().length>0,o=Array.isArray(n)&&n.length>0,s=!!r&&(r.label||r.buttonLink);return!i&&!a&&!o&&!s?_.jsx(`div`,{"data-testid":`rd-recommend-empty`}):_.jsxs(`div`,{className:`rd-recommend-wrap flex flex-col gap-2`,children:[_.jsxs(`aside`,{className:`rd-recommend bg-[#e6f0fb] rounded-2xl py-4 px-6 flex flex-col gap-1`,children:[i&&_.jsx(`p`,{className:`text-xs font-bold font-family-nato text-gray-800`,children:e}),a&&_.jsx(`h4`,{className:`text-lg font-family-lato font-bold text-[#1f3c6d]`,children:t}),(i||a)&&o&&_.jsx(`hr`,{className:`border-solid border-gray-400 border-t mt-1`}),o&&_.jsx(`ul`,{className:`flex flex-col gap-2`,children:n.map((e,t)=>_.jsxs(`li`,{className:`flex items-start gap-2`,children:[_.jsx(`img`,{src:e.image?.url||V,alt:``,className:`w-4 h-4 mt-1`}),_.jsx(`span`,{dangerouslySetInnerHTML:{__html:e.content||``}})]},t))})]}),s&&_.jsx(`button`,{type:`button`,onClick:()=>{try{typeof window<`u`&&window.dataLayer&&window.dataLayer.push({event:`rdCalculatorViewPlansClick`,url:r?.buttonLink})}catch{}typeof window<`u`&&r?.buttonLink&&window.open(r.buttonLink,`_blank`)},className:`rd-recommend__cta bg-[#a01443] hover:bg-[#871339] text-white font-semibold rounded-full py-3 px-6 w-full`,children:r?.label||`View Plans`})]})},H=({content:e})=>typeof e==`string`&&e.trim().length>0?_.jsx(`div`,{className:`rd-compounding-note text-xs md:text-sm text-gray-600 text-center md:text-left`,dangerouslySetInnerHTML:{__html:e}}):_.jsx(`p`,{className:`rd-compounding-note text-xs md:text-sm text-gray-600 text-center md:text-left`,children:`Note: Compounding is occurring on monthly basis.`}),U=n(),W=e=>e.replace(/\[([^\]]+)\]\(([^)]+)\)/g,(e,t,n)=>{let r=n.trim();if(/^www\./i.test(r)){if(/^www\.[a-zA-Z0-9-]+\.[a-zA-Z]{2,6}$/i.test(r))r=`https://${r}`;else return e}if(/^https?:\/\//i.test(r)){let n=r.match(/^https?:\/\/([^/?#:]+)/i);if(n){let e=n[1];if(/\.[a-zA-Z]{2,6}$/.test(e)||/^(localhost|(\d{1,3}\.){3}\d{1,3})$/.test(e))return`<a href="${r}">${t}</a>`}return e}return/^(\/|mailto:|tel:|#)/i.test(r)?`<a href="${r}">${t}</a>`:e}),G={xlinkHref:`xlink:href`,xlinkTitle:`xlink:title`,xlinkRole:`xlink:role`,xlinkShow:`xlink:show`,xlinkActuate:`xlink:actuate`,xlinkArcrole:`xlink:arcrole`,xlinkType:`xlink:type`,xmlnsXlink:`xmlns:xlink`,xmlLang:`xml:lang`,xmlSpace:`xml:space`,xmlBase:`xml:base`,fillOpacity:`fill-opacity`,fillRule:`fill-rule`,clipRule:`clip-rule`,clipPath:`clip-path`,strokeWidth:`stroke-width`,strokeOpacity:`stroke-opacity`,strokeLinecap:`stroke-linecap`,strokeLinejoin:`stroke-linejoin`,strokeDasharray:`stroke-dasharray`,strokeDashoffset:`stroke-dashoffset`,strokeMiterlimit:`stroke-miterlimit`,stopColor:`stop-color`,stopOpacity:`stop-opacity`,stroke:`stroke`,fontFamily:`font-family`,fontSize:`font-size`,fontWeight:`font-weight`,fontStyle:`font-style`,textAnchor:`text-anchor`,dominantBaseline:`dominant-baseline`,alignmentBaseline:`alignment-baseline`,baselineShift:`baseline-shift`,letterSpacing:`letter-spacing`,wordSpacing:`word-spacing`,textDecoration:`text-decoration`,colorInterpolation:`color-interpolation`,colorInterpolationFilters:`color-interpolation-filters`,floodColor:`flood-color`,floodOpacity:`flood-opacity`,markerEnd:`marker-end`,markerMid:`marker-mid`,markerStart:`marker-start`,paintOrder:`paint-order`,pointerEvents:`pointer-events`,shapeRendering:`shape-rendering`,stopColour:`stop-color`,vectorEffect:`vector-effect`,imageRendering:`image-rendering`,mixBlendMode:`mix-blend-mode`},K=e=>{let t=e;return Object.keys(G).forEach(e=>{let n=RegExp(`(\\s)${e}(\\s*=)`,`g`);t=t.replace(n,`$1${G[e]}$2`)}),t},q=e=>{if(!e)return``;let t=e.replaceAll(`\\`,``);return t=W(t),t=t.replace(/className=/g,`class=`),t=K(t)},J=e=>{let t=[],n=0;return Array.from(e.querySelectorAll(`img`)).forEach(e=>{if(e.closest(`svg`))return;let r=document.createElement(`span`),i=e.getAttribute(`src`)||``,a=e.getAttribute(`width`),o=e.getAttribute(`height`),s=e.getAttribute(`alt`)||``,c=e.getAttribute(`stylename`)||e.getAttribute(`styleName`)||``;e.replaceWith(r),t.push({id:`img-${n++}`,container:r,element:_.jsx(`img`,{src:i,width:a?Number(a):void 0,height:o?Number(o):void 0,alt:s,className:c,loading:`lazy`})})}),Array.from(e.querySelectorAll(`a[showredirectionpopup]`)).forEach(e=>{let r=document.createElement(`span`),i=e.getAttribute(`href`)||`#`,a=e.textContent||`Link`,o=e.getAttribute(`class`)||``;e.replaceWith(r),t.push({id:`redirect-${n++}`,container:r,element:_.jsx(`a`,{href:i,rel:`noopener noreferrer nofollow`,target:`_blank`,className:o,children:a})})}),t},Y=({description:e,className:t=``,style:n=null,tag:r,tabIndex:i})=>{let a=r||`div`,o=f.useRef(null),s=f.useRef(null),[c,l]=f.useState([]),u=q(e);return f.useEffect(()=>{let e=o.current;e&&s.current!==u&&(s.current=u,l(J(e)))},[u]),_.jsxs(_.Fragment,{children:[_.jsx(a,{ref:o,tabIndex:i||0,className:`tabfocus dark-theme-text ${t} inline`,style:n,dangerouslySetInnerHTML:{__html:u}}),c.map(e=>U.createPortal(e.element,e.container,e.id))]})},te=({name:e,descriptions:t,className:n})=>{let r=[`prepositions`,n].filter(Boolean).join(` `);return _.jsx(_.Fragment,{children:_.jsx(`div`,{className:r,children:_.jsx(Y,{className:`desciption dark-theme-text inline`,description:t})})})},ne=e=>{if(e==null||e===``)return null;let t=Number(e);return Number.isFinite(t)?t:null},X=(e,t)=>{if(!Array.isArray(e))return null;let n=e.find(e=>e&&e.type===t);return n?ne(n.value):null},re=e=>{if(!Array.isArray(e))return;let t=e.find(e=>e&&e.type===`pattern`&&typeof e.value==`string`);if(t)try{return new RegExp(t.value)}catch{}},ie=e=>e===`investmentAmount`,ae=e=>{let{title:t,elements:n,layout:r}=e,{byName:i,byFieldName:a}=f.useMemo(()=>{let e=new Map,t=new Map;if(Array.isArray(n))for(let r of n){if(!r||typeof r!=`object`)continue;typeof r.name==`string`&&e.set(r.name,r);let n=r.fieldName?.name;typeof n==`string`&&t.set(n,r)}return{byName:e,byFieldName:t}},[n]),o=i.get(`investment`)??a.get(`investmentAmount`),s=i.get(`rate`)??a.get(`interestRate`),c=i.get(`duration`)??a.get(`duration`),l=o?.validationRules??[],u=s?.validationRules??[],d=c?.validationRules??[],m=X(l,`minRange`),h=X(l,`maxRange`),v=X(u,`minRange`),y=X(u,`maxRange`),b=X(d,`minRange`),x=X(d,`maxRange`),S=re(l),C=re(u),E=re(d),D=ne(o?.defaultValue),O=ne(s?.defaultValue),k=ne(c?.defaultValue),[A,j]=f.useState(D??``),[M,N]=f.useState(O??``),[P,F]=f.useState(k??``),I=A===``||M===``||P===``,{result:L,graphData:R}=f.useMemo(()=>{if(I)return{result:{maturityAmount:0,investedAmount:0,interestAmount:0},graphData:[]};let e=Number(A),t=Number(M),n=Number(P);return{result:p(e,t,n),graphData:g(e,t,n)}},[A,M,P,I]),z=(e,t)=>{try{typeof window<`u`&&window.dataLayer&&window.dataLayer.push({event:`rdCalculatorInputChange`,field:e,value:t})}catch{}},V=b??1,U=e=>{j(e),z(`investmentAmount`,e)},W=e=>{N(e),z(`interestRate`,e)},G=()=>{if(y===null)return;let e=Math.min(y,+((typeof M==`number`?M:v??0)+.25).toFixed(2));N(e),z(`interestRate`,e)},K=()=>{if(v===null)return;let e=Math.max(v,+((typeof M==`number`?M:y??0)-.25).toFixed(2));N(e),z(`interestRate`,e)},q=e=>{F(e),z(`duration`,e)},J=()=>{if(x===null)return;let e=Math.min(x,(typeof P==`number`?P:b??0)+V);F(e),z(`duration`,e)},Y=()=>{if(b===null)return;let e=Math.max(b,(typeof P==`number`?P:x??0)-V);F(e),z(`duration`,e)},ae=f.useMemo(()=>{let e={};if(Array.isArray(r?.layoutOrder))for(let t of r.layoutOrder)t&&typeof t.position==`string`&&typeof t.componentName==`string`&&(e[t.position]=t.componentName);return e},[r]),oe=i.get(`bar-graph`),Z=i.get(`calc-maturity`),Q=i.get(`rd-recommend`),se=i.get(`compounding-note`),ce=n?.find(e=>e?.__typename===`ComponentUiPrepositions`),le=oe?.barGraphData?.datasets?.[0]?.label,ue=oe?.barGraphData?.datasets?.[1]?.label,$=e=>{let t=ae[e];if(!t)return null;switch(t){case`investment`:return o?_.jsx(w,{fieldName:`investmentAmount`,label:o.label??``,value:A,validationRules:l,pattern:S,minRange:m??void 0,maxRange:h??void 0,showStepper:!1,showFormattedSuffix:ie(o?.fieldName?.name),onChange:U}):null;case`rate`:return s?_.jsx(w,{fieldName:`interestRate`,label:s.label??``,value:M,validationRules:u,pattern:C,step:.25,minRange:v??void 0,maxRange:y??void 0,unitSuffix:` %`,showStepper:!0,showFormattedSuffix:!1,onChange:W,onIncrement:G,onDecrement:K}):null;case`duration`:return c?_.jsx(w,{fieldName:`duration`,label:c.label??``,value:P,validationRules:d,pattern:E,step:V,minRange:b??void 0,maxRange:x??void 0,unitSuffix:` Months`,showStepper:!0,showFormattedSuffix:!1,onChange:q,onIncrement:J,onDecrement:Y}):null;case`calc-maturity`:return _.jsx(T,{youGetLabel:Z?.youGetLabel,investmentLabel:Z?.investmentLabel,interestLabel:Z?.interestLabel,maturityLabel:Z?.maturityLabel,investmentValue:L.investedAmount,interestValue:L.interestAmount,maturityValue:L.maturityAmount,showDashed:I});case`bar-graph`:return _.jsx(B,{data:R,emptyField:I,legendInvestmentLabel:le,legendInterestLabel:ue,xLabelSuffix:` months`});case`rd-recommend`:return Q?_.jsx(ee,{title:Q.title,subtitle:Q.subtitle,recommend:Q.recommend,button:Q.button}):null;case`compounding-note`:return _.jsx(H,{content:se?.content});case`prepositions`:return ce?_.jsx(te,{name:ce.name,descriptions:ce.descriptions}):null;default:{let e=i.get(t);return e&&e.__typename===`ComponentUiPrepositions`?_.jsx(te,{name:e.name,descriptions:e.descriptions}):null}}};return _.jsx(`section`,{id:`calculatorcontainer`,className:`calculatorcontainer w-full lg:w-12/12`,children:_.jsx(`div`,{className:`container-sec !py-0 px-4 md:px-0`,children:_.jsx(`div`,{id:`sub-calculator-container`,className:`calc-form-wrapper dark-theme-bg shadow-none relative`,children:_.jsxs(`div`,{className:`calc-form gap-6 flex flex-col lg:flex-row lg:items-start`,children:[_.jsxs(`div`,{id:`calculatorFormContainer`,className:`border border-gray-200 rounded-2xl bg-white overflow-hidden flex flex-col md:flex-row flex-shrink-0 w-full lg:w-auto`,children:[_.jsxs(`div`,{className:`rd-calc__col rd-calc__col--inputs flex flex-col p-5 md:p-6 md:w-[22rem] flex-shrink-0`,children:[_.jsx(`h2`,{className:`text-base lg:text-25px font-family-lato font-bold text-gray-900 leading-snug lg:mb-10 mb-5`,children:t}),_.jsxs(`div`,{className:`rd-calc__inputs flex flex-col gap-3 mb-4`,children:[$(`pos0`),$(`pos1`),$(`pos2`)]}),$(`pos5`)]}),_.jsx(`div`,{className:`rd-calc__divider hidden md:block self-stretch w-px bg-gray-200`,"aria-hidden":`true`}),_.jsxs(`div`,{className:`rd-calc__col rd-calc__col--results flex flex-col gap-4 p-5 md:p-6 md:w-[37rem] md:flex-shrink-0`,children:[$(`pos4`),$(`pos10`),$(`pos11`)]})]}),_.jsx(`div`,{className:`preposition-container self-stretch`,children:$(`pos6`)})]})})})})},oe=e=>e?.replace(/^(https?:\/\/[^/]*?)maxlifeinsurance\.com/i,`$1axismaxlife.com`),Z=e=>e?.url?e:e?.data?.attributes||e?.attributes||{},Q=e=>`₹${Math.round(e).toLocaleString(`en-IN`)}`,se=(e,...t)=>Number(e?.find(e=>t.includes(e?.type))?.value),ce=e=>Math.round(parseFloat(String(e||``))*100)||0,le=e=>{if(e&&typeof e==`object`)return e;try{return JSON.parse(String(e||`{}`))||{}}catch{return{}}},ue=(e,t)=>String(e||``).replace(/\{\s*(\w+)\s*\}/g,(e,n)=>t[n]??e),$={section:`.ttp-section`,card:`.ttp-card`,subCard:`.ttp-box`,pig:`.ttp-pig`,title:`.ttp-title`,description:`.ttp-desc`,button:`.ttp-btn`},de=e=>e&&typeof e==`object`?Object.entries(e).filter(([e,t])=>/^[a-zA-Z-]+$/.test(e)&&(typeof t==`string`||typeof t==`number`)&&!/[{}<>;]/.test(String(t))).map(([e,t])=>`${e.replace(/[A-Z]/g,e=>`-`+e.toLowerCase())}:${t} !important;`).join(``):``,et=(e,t,n)=>{let r=(t,n)=>{let r=de(n);return r?`${e} ${t}{${r}}`:``},i=e=>Object.entries($).map(([t,n])=>r(n,e?.[t])).join(``),a=e=>n.map((t,n)=>{let{mobile:i,...a}=le(t?.customStyle);return r(`.ttp-box-${n}`,e?i:a)}).join(``),o=i(t?.mobile||{})+a(!0),s=String(t?.borderWidth??``);return(/^\d+(\.\d+)?px$/.test(s)?`${e}{--ttp-border:${s}}`:``)+i(t)+a(!1)+(o?`@media (max-width: 1023px){${o}}`:``)},tt=({elements:e=[]})=>{let[t,n]=f.useState(!1);f.useEffect(()=>{let e=()=>n(window.innerWidth<1024);return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let r=e.find(e=>e?.__typename===`ComponentUiTermTaxCalcWidget`),i=e.find(e=>e?.name===`monthly-premium`),a=e.find(e=>e?.__typename===`ComponentUiTaxSlabTabs`),o=e.find(e=>e?.__typename===`ComponentUiButton`),s=i?.validationRules,p=se(s,`minRange`,`min`)||500,m=se(s,`maxRange`,`max`)||1e4,h=se(s,`pattern`)||100,g=e=>Math.min(m,Math.max(p,e)),v=f.useMemo(()=>le(r?.ttStyle),[r]),y=f.useMemo(()=>(Array.isArray(a?.taxSlabTabs)?a.taxSlabTabs:[]).filter(e=>e?.label).map(e=>({label:String(e.label),bp:ce(e.value)||Math.round(ce(e.label)*1.04)})),[a]),[b,x]=f.useState(()=>g(Number(i?.defaultValue)||2e3)),[S,C]=f.useState(a?.taxSlabDefault||y[0]?.label||``),w=y.find(e=>e.label===S)||y[0],[T,E]=f.useState(!1),[D,O]=f.useState(0),k=f.useRef(null);f.useEffect(()=>{let e=k.current?.querySelector(`input`);if(!e)return;let t=t=>{if(!t.inputType?.startsWith(`insert`))return;let n=t.data??t.dataTransfer?.getData(`text`)??``;if(/[^\d,\s]/.test(n)){t.preventDefault();return}let r=e.value.length,i=r;try{r=e.selectionStart??r,i=e.selectionEnd??i}catch{}let a=(e.value.slice(0,r)+n+e.value.slice(i)).replace(/\D/g,``);a&&Number(a)>m&&t.preventDefault()};return e.addEventListener(`beforeinput`,t),()=>e.removeEventListener(`beforeinput`,t)},[m,D]);let A=(T?p:b)*12,j=A,M=Math.round(j*(w?.bp||0)/1e4),N=A-M,P={premium_paid:Q(A),amount_save:Q(M),net_cost:Q(N),deduction:Q(j),net_monthly:Q(Math.round(N/12))},F=f.useMemo(()=>(Array.isArray(r?.ttCards)?r.ttCards:[]).filter(e=>e?.title||e?.subtitle),[r]),I=Z(r?.ttBgImage),L=oe(I.url),R=`ttp-${f.useId().replace(/[^a-zA-Z0-9]/g,``)}`,z=f.useMemo(()=>et(`.${R}`,v,F),[R,v,F]),B=Number(v.descriptionLines)||2,V=Number(v.descriptionLinesMobile)||3,ee=f.useRef(null),[H,U]=f.useState(!1),[W,G]=f.useState(!1);f.useEffect(()=>{let e=ee.current;if(!e)return;let t=()=>G(H||e.scrollHeight>e.clientHeight+1);return t(),window.addEventListener(`resize`,t),()=>window.removeEventListener(`resize`,t)},[H,r?.ttDescription,B,V]);let K=a?.taxSlabLabel||`Your Tax Slab`;return _.jsxs(`div`,{id:`calculatorcontainer`,className:`ttp ${R} w-full`,children:[z&&_.jsx(`style`,{dangerouslySetInnerHTML:{__html:z}}),_.jsx(`section`,{className:`ttp-section relative mx-auto w-full max-w-[854px] rounded-2xl px-5 py-6 lg:px-16 lg:py-10`,children:_.jsxs(`div`,{className:`relative flex flex-col gap-5 lg:gap-8`,children:[(r?.ttTitle||r?.ttDescription)&&_.jsxs(`header`,{className:`relative z-[1] flex flex-col lg:pb-3 lg:pr-[120px]`,children:[r?.ttTitle&&_.jsx(`h2`,{className:`ttp-title m-0`,children:r.ttTitle}),r?.ttDescription&&_.jsxs(`div`,{className:`pt-2 lg:max-w-[560px]`,children:[_.jsx(`div`,{ref:ee,className:`ttp-desc-clip ${H?``:`is-clamped`}`,style:{"--ttp-lines":B,"--ttp-lines-m":V},children:_.jsx(l,{description:r.ttDescription,className:`ttp-desc`})}),W&&_.jsx(`button`,{type:`button`,"aria-expanded":H,onClick:()=>U(e=>!e),className:`ttp-more tabfocus`,children:H?`Read less`:`Read more`})]})]}),_.jsxs(`div`,{className:`ttp-card-wrap relative`,children:[L&&_.jsx(`span`,{"aria-hidden":`true`,className:`ttp-pig pointer-events-none absolute -top-[5px] right-[-47px] h-[80px] w-[80px] lg:-top-[125px] lg:right-[-65px] lg:h-[167px] lg:w-[167px]`,children:_.jsx(c,{src:L,alt:I.alternativeText||`Piggy bank`,className:`h-full w-full object-contain`})}),_.jsxs(`div`,{className:`ttp-card relative flex flex-col rounded-2xl p-4`,children:[r?.ttSubCardTitle&&_.jsx(`p`,{className:`ttp-try m-0`,children:r.ttSubCardTitle}),_.jsxs(`div`,{className:`flex flex-col gap-8 pt-6 lg:flex-row lg:gap-8 lg:pl-[34px]`,children:[_.jsx(`div`,{ref:k,className:`ttp-slider w-full lg:w-[403px] lg:shrink-0`,children:_.jsx(u,{title:i?.label||`Your Monthly Premium`,inputPlaceholder:String(p),supportText:``,label:``,indianNumberFormat:!0,inputType:`number`,inputPrefix:`₹`,inputWidth:130,hintText:s?.find(e=>e.type===`required`)?.message||``,min:p,max:m,step:h,value:b,slider:`continuous`,sliderWidth:403,width:403,showTooltip:!0,tooltipFormatter:e=>Q(Number.isFinite(Number(e))?Number(e):p),marks:[{value:p,label:`₹${p}`},{value:m,label:`₹${m}`}],minLabel:`₹${p}`,maxLabel:`₹${m}`,onSliderChange:e=>{E(!1),x(g(Number(e)))},inputOnChange:e=>{let t=String(e.target.value).replace(/\D/g,``);E(t===``);let n=Number(t);t&&n>=p&&n<=m&&x(n)},onBlur:e=>{let t=String(e.target.value).replace(/\D/g,``);t&&Number(t)>=p||(E(!1),x(p),t&&O(e=>e+1))},showSupportText:!1,showInfoIcon:!!i?.suggestion,showInfoIconTooltip:!!i?.suggestion,infoIconTooltipBodyText:i?.suggestion,infoIconTooltipPlacement:t?`top-center`:`top-start`},D)}),y.length>0&&_.jsxs(`div`,{className:`ttp-slab flex flex-col gap-2`,children:[_.jsx(`p`,{className:`ttp-label m-0`,children:K}),_.jsx(`div`,{className:`py-2`,children:_.jsx(d,{ariaLabel:K,defaultSelected:[w?.label],layout:`singleRow`,device:t?`mobile`:`web`,items:y.map(e=>({label:e.label,selected:e.label===w?.label})),onChange:e=>{let t=Array.isArray(e)?e:[],n=t.find(e=>e?.selected)??t[t.length-1];n?.label&&C(n.label)}})})]})]}),F.length>0&&_.jsx(`div`,{className:`grid grid-cols-1 gap-3 pt-4 lg:grid-cols-3 lg:pt-8`,"aria-live":`polite`,children:F.map((e,t)=>{let n=Z(e?.image),r=oe(n.url);return _.jsxs(`div`,{className:`ttp-box ttp-box-${t} ${r?`ttp-box-save`:`ttp-box-plain`}`,children:[e?.title&&_.jsx(`span`,{className:`ttp-caps`,children:ue(e.title,P)}),e?.subtitle&&_.jsx(`span`,{className:`ttp-val`,children:ue(e.subtitle,P)}),e?.description&&_.jsx(l,{description:ue(e.description,P),className:`ttp-sub block`}),r&&_.jsx(`span`,{"aria-hidden":`true`,className:`ttp-money pointer-events-none absolute -right-[44px] top-[19px] h-[73px] w-[99px]`,children:_.jsx(c,{src:r,alt:n.alternativeText||`Tax savings`,className:`h-full w-full object-contain`})})]},`${e?.title}-${t}`)})})]})]}),o?.label&&o?.buttonLink&&_.jsx(`div`,{className:`flex justify-center`,children:_.jsx(`a`,{href:o.buttonLink,className:`ttp-btn tabfocus`,children:_.jsx(`span`,{children:o.label})})})]})}),_.jsx(`style`,{children:`
                /* the site's global p / span colour rules beat inheritance */
                .ttp .ttp-section {
                    /* Figma: 45deg #21A2D0 -> #B3E796 at 10% over white */
                    background:
                        linear-gradient(
                            45deg,
                            rgba(33, 162, 208, 0.1) 0%,
                            rgba(179, 231, 150, 0.1) 100%
                        ),
                        #fff;
                }
                .ttp .ttp-desc-clip.is-clamped {
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: var(--ttp-lines, 2);
                    overflow: hidden;
                }
                @media (max-width: 1023px) {
                    .ttp .ttp-desc-clip.is-clamped {
                        -webkit-line-clamp: var(--ttp-lines-m, 3);
                    }
                }
                .ttp .ttp-desc-clip .ttp-desc,
                .ttp .ttp-desc-clip .ttp-desc > * {
                    display: inline !important;
                    margin: 0 !important;
                }
                .ttp .ttp-more {
                    display: inline-block;
                    margin: 4px 0 0;
                    padding: 0;
                    border: 0;
                    border-bottom: 1px solid #143a72;
                    background: none;
                    cursor: pointer;
                    font-family: var(--font-family-regular-noto), 'Noto Sans', sans-serif;
                    font-size: 14px;
                    font-weight: 700;
                    line-height: 20px;
                    color: #143a72;
                }
                .ttp .ttp-title {
                    font-family: var(--font-family-regular-lato), Lato, sans-serif;
                    font-size: 25px;
                    font-weight: 700;
                    line-height: 30px;
                    color: #143a72;
                }
                .ttp .ttp-desc,
                .ttp .ttp-desc * {
                    font-family: var(--font-family-regular-noto), 'Noto Sans', sans-serif;
                    font-size: 16px;
                    line-height: 22px;
                    color: #505662;
                }
                /* Figma: white 38% glass, gradient border, blur behind */
                .ttp .ttp-card {
                    z-index: 1;
                    /* 38% white + a soft top-left sheen for the glass look */
                    background:
                        linear-gradient(
                            135deg,
                            rgba(255, 255, 255, 0.55) 0%,
                            rgba(255, 255, 255, 0.12) 60%
                        ),
                        rgba(255, 255, 255, 0.38);
                    -webkit-backdrop-filter: blur(16.5px);
                    backdrop-filter: blur(16.5px);
                    box-shadow:
                        0 0 14.2px rgba(0, 0, 0, 0.12),
                        inset 0 1px 0 rgba(255, 255, 255, 0.7);
                }
                /* 1px gradient border drawn on a masked layer so it doesn't tint the fill */
                .ttp .ttp-card::before,
                .ttp .ttp-box::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    padding: var(--ttp-border, 1px); /* Figma: 1px inside stroke */
                    border-radius: inherit;
                    background: linear-gradient(
                        45deg,
                        rgba(33, 162, 208, 0.5),
                        rgba(179, 231, 150, 0.5)
                    );
                    -webkit-mask:
                        linear-gradient(#000 0 0) content-box,
                        linear-gradient(#000 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    pointer-events: none;
                }
                .ttp .ttp-box-save::before {
                    background: linear-gradient(45deg, #21a2d0, #b3e796);
                }
                .ttp .ttp-try {
                    font-family: var(--font-family-regular-noto), 'Noto Sans', sans-serif;
                    font-size: 16px;
                    font-weight: 600;
                    line-height: 22px;
                    color: #171a21;
                }
                .ttp .ttp-label {
                    font-family: var(--font-family-regular-noto), 'Noto Sans', sans-serif;
                    font-size: 16px;
                    line-height: 22px;
                    color: #171a21;
                }
                .ttp .ttp-caps,
                .ttp .ttp-sub,
                .ttp .ttp-sub * {
                    font-family: var(--font-family-regular-noto), 'Noto Sans', sans-serif;
                    font-size: 13px;
                    line-height: 18px;
                    color: #505662;
                }
                .ttp .ttp-sub strong,
                .ttp .ttp-sub b {
                    font-weight: 700;
                }
                .ttp .ttp-val {
                    font-family: var(--font-family-regular-lato), Lato, sans-serif;
                    font-size: 25px;
                    font-weight: 700;
                    line-height: 30px;
                    color: #171a21;
                }
                .ttp .ttp-box {
                    position: relative;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    min-height: 112px;
                    padding: 16px;
                    border-radius: 12px;
                    text-align: center;
                    box-shadow: 0 4px 12px rgba(144, 164, 202, 0.2);
                }
                /* Figma: white 30% + gradient border at 50% */
                .ttp .ttp-box-plain {
                    background: rgba(255, 255, 255, 0.3);
                }
                /* Figma: gradient fill 15% + full gradient border */
                .ttp .ttp-box-save {
                    background: linear-gradient(
                        45deg,
                        rgba(33, 162, 208, 0.15),
                        rgba(179, 231, 150, 0.15)
                    );
                }
                .ttp .ttp-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 248px;
                    max-width: 100%;
                    height: 48px;
                    padding: 10px 24px;
                    border-radius: 200px;
                    background: #97144d;
                    text-decoration: none;
                }
                .ttp .ttp-btn span {
                    font-family: var(--font-family-regular-noto), 'Noto Sans', sans-serif;
                    font-size: 16px;
                    font-weight: 700;
                    line-height: 22px;
                    color: #fff;
                }
                /* slider: title + info left, input right, slider full width below */
                .ttp .glide-slider-input-wrapper {
                    display: flex;
                    flex-wrap: wrap;
                    flex-direction: row !important;
                    justify-content: space-between;
                    align-items: center;
                    gap: 0 !important;
                    width: 100% !important;
                    max-width: 100% !important;
                }
                .ttp .glide-slider-input-wrapper > .header,
                .ttp .glide-slider-input-wrapper > .input-slider-row {
                    width: fit-content;
                }
                .ttp .glide-slider-input-wrapper > :last-child {
                    width: 100%;
                }
                /* Figma: info icon right after the label, input box at the far right */
                .ttp .glide-slider-input-wrapper {
                    justify-content: flex-start !important;
                }
                .ttp .glide-slider-input-wrapper > .input-slider-row {
                    flex: 1 1 auto;
                    display: flex !important;
                    align-items: center;
                    justify-content: space-between;
                    gap: 8px;
                    margin-left: 4px;
                }
                /* Glide's mobile title style is bolder; force Figma's 16px regular */
                .ttp .glide-slider-input-wrapper .title,
                .ttp .glide-slider-input-wrapper .title * {
                    font-family:
                        var(--font-family-regular-noto), 'Noto Sans', sans-serif !important;
                    font-size: 16px !important;
                    font-weight: 400 !important;
                    line-height: 22px !important;
                    color: #171a21 !important;
                }
                .ttp .glide-slider-input-wrapper .slider-wrapper {
                    padding-top: 12px !important;
                    margin-top: 0 !important;
                }
                .ttp .glide-slider-input-continuous.slider-input {
                    height: 57px !important;
                }
                /* Figma: small (i) right after the label */
                .ttp .glide-slider-input-wrapper .label-wrapper {
                    gap: 0 !important;
                }
                .ttp .glide-slider-input-wrapper .info-icon-wrapper {
                    margin-left: 2px;
                }
                .ttp .glide-slider-input-wrapper .info-icon-wrapper svg {
                    width: 16px;
                    height: 16px;
                }
                /* Figma: value bubble always shown above the handle */
                .ttp .slider-input .track-container .center-circle-wrapper .slider-tooltip {
                    opacity: 1 !important;
                }
                .ttp .slider-tooltip .tooltip-box {
                    padding: 8px 12px !important;
                    border-radius: 4px !important;
                    background: #fff !important;
                    box-shadow: 0 4px 12px rgba(144, 164, 202, 0.2) !important;
                    font-family:
                        var(--font-family-regular-noto), 'Noto Sans', sans-serif !important;
                    font-size: 13px !important;
                    font-weight: 600 !important;
                    line-height: 18px !important;
                    color: #171a21 !important;
                }
                .ttp .slider-tooltip .tooltip-arrow {
                    border-top-color: #fff !important;
                }
                /* room for the always-on bubble */
                .ttp .glide-slider-input-wrapper .slider-wrapper {
                    padding-top: 28px !important;
                }
                /* Figma chips: 32px tall, 12px sides, 13px semibold */
                .ttp .glide-chip {
                    height: 32px !important;
                    min-height: 32px !important;
                    padding: 7px 12px !important;
                    border-radius: 8px !important;
                }
                .ttp .glide-chip .chip-label,
                .ttp .glide-chip .chip-label * {
                    font-family:
                        var(--font-family-regular-noto), 'Noto Sans', sans-serif !important;
                    font-size: 13px !important;
                    font-weight: 600 !important;
                    line-height: 18px !important;
                }
                /* info icon tooltip: fixed width so long text wraps (this calculator only) */
                .ttp .glide-tooltip {
                    width: 320px !important;
                    max-width: calc(100vw - 48px) !important;
                    white-space: normal !important;
                }
                .ttp .glide-tooltip * {
                    white-space: normal !important;
                }
                @media (max-width: 767px) {
                    .ttp .glide-tooltip {
                        width: 240px !important;
                    }
                }
                @media (min-width: 1024px) {
                    .ttp .ttp-title {
                        font-size: 32px;
                        line-height: 38px;
                    }
                    .ttp .ttp-box {
                        min-height: 142px;
                    }
                    .ttp .ttp-btn {
                        width: 251px;
                    }
                }
                @media (max-width: 1023px) {
                    .ttp .glide-slider-input-wrapper,
                    .ttp .glide-slider-input-wrapper .slider-input {
                        width: 100% !important;
                        max-width: 100% !important;
                    }
                    /* keep label + (i) + input on one row instead of wrapping the input row */
                    .ttp .glide-slider-input-wrapper > .header {
                        flex: 0 1 auto;
                        min-width: 0;
                    }
                    .ttp .glide-slider-input-wrapper > .input-slider-row {
                        flex: 1 1 0;
                        min-width: 0;
                    }
                    .ttp .glide-slider-input-wrapper .input-slider-input-box {
                        max-width: 120px;
                    }
                }
                /* Figma mobile (6838:46423) */
                @media (max-width: 1023px) {
                    /* space around the whole widget on mobile */
                    .ttp {
                        padding: 15px;
                    }
                    .ttp .ttp-section {
                        /* no overflow:hidden here - it clipped the info tooltip */
                        background:
                            linear-gradient(
                                45deg,
                                rgba(33, 162, 208, 0.05) 0%,
                                rgba(179, 231, 150, 0.05) 100%
                            ),
                            #fff;
                    }
                    /* pig hangs 47px past the section edge: trim that part off the pig itself */
                    .ttp .ttp-pig {
                        clip-path: inset(0 47px 0 0);
                    }
                    /* pig sits on the section's top-right, not on the card */
                    .ttp .ttp-card-wrap {
                        position: static;
                    }
                    .ttp .ttp-desc,
                    .ttp .ttp-desc * {
                        font-size: 13px;
                        line-height: 18px;
                    }
                    /* tax slab: label left, chips right on one row */
                    .ttp .ttp-slab {
                        flex-direction: row;
                        align-items: center;
                        justify-content: space-between;
                        gap: 8px;
                    }
                    /* result cards: label left, value (and note) right */
                    .ttp .ttp-box {
                        display: grid;
                        grid-template-columns: minmax(0, 1fr) auto;
                        align-items: center;
                        column-gap: 8px;
                        row-gap: 4px;
                        min-height: 59px;
                        padding: 16px 12px 16px 20px;
                        text-align: left;
                    }
                    .ttp .ttp-box .ttp-caps {
                        grid-column: 1;
                        grid-row: 1 / span 2;
                    }
                    .ttp .ttp-box .ttp-val {
                        grid-column: 2;
                        grid-row: 1;
                        font-family: var(--font-family-regular-noto), 'Noto Sans', sans-serif;
                        font-size: 18px;
                        line-height: 25px;
                    }
                    .ttp .ttp-box .ttp-sub {
                        grid-column: 2;
                        grid-row: 2;
                        max-width: 95px;
                    }
                    /* money stack peeks in from the card's bottom-left */
                    .ttp .ttp-money {
                        left: -34px;
                        right: auto;
                        top: 59px;
                    }
                }
            `})]})},nt=class extends f.Component{loggedRef=f.createRef();state={hasError:!1};static getDerivedStateFromError(e){return{hasError:!0}}componentDidCatch(e,t){this.loggedRef.current||(console.error(e),this.loggedRef.current=!0)}render(){return this.state.hasError?_.jsx(`div`,{role:`alert`,children:`Calculator unavailable. Please refresh.`}):this.props.children}},rt={RDCalculatorNewLayout:ae,TaxTermPlanWidgetLayout:tt},it=e=>{let t=rt[e.layout?.layoutType?.name??``];return _.jsx(i,{store:a,children:_.jsx(nt,{children:t?_.jsx(t,{...e}):_.jsx(`h2`,{children:`Missing Component`})})})};export{it as default};