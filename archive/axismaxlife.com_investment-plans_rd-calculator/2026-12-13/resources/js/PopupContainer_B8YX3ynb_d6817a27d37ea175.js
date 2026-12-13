import{n as e}from"./rolldown-runtime.Dl_DZoUm.js";import{g as t,h as n}from"./react.BpmBdDfb.js";import{c as r,o as i,s as a}from"./esm.Cy6s1xyz.js";import{t as o}from"./countdownUtils.DM-Pa-ui.js";import{n as s}from"./LeadFormNew.DX9n2qL7.js";var c=e(t(),1),l=n();function u(e){let t={days:0,hours:0,minutes:0,seconds:0};if(!e)return{timeLeft:t,isExpired:!0};let n=new Date(e).getTime();if(Number.isNaN(n))return{timeLeft:t,isExpired:!0};let r=n-Date.now();return r<=0?{timeLeft:t,isExpired:!0}:{timeLeft:{days:Math.floor(r/864e5),hours:Math.floor(r/36e5%24),minutes:Math.floor(r/6e4%60),seconds:Math.floor(r/1e3%60)},isExpired:!1}}var d=e=>String(e).padStart(2,`0`),f=e=>`${e.days>0?`${d(e.days)}d : `:``}${d(e.hours)}h : ${d(e.minutes)}m : ${d(e.seconds)}s`,p=e=>{if(!e)return{};if(typeof e==`object`)return e;try{let t=JSON.parse(e);return t&&typeof t==`object`?t:{}}catch{return{}}},m=e=>{if(!e)return{};let t=e;if(t.url)return{url:t.url,alternativeText:t.alternativeText};let n=e?.data?.attributes;return n?.url?{url:n.url,alternativeText:n.alternativeText}:{}},h=({popupTimer:e,className:t=``})=>{let n=e?.timerCountDown,[r,i]=(0,c.useState)(!1),[s,d]=(0,c.useState)(!1),[{timeLeft:h,isExpired:g},_]=(0,c.useState)(()=>u(n));if((0,c.useEffect)(()=>{let e=()=>d(window.innerWidth<768);return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,c.useEffect)(()=>{if(i(!0),!n)return;_(u(n));let e=setInterval(()=>{let t=u(n);_(t),t.isExpired&&clearInterval(e)},1e3);return()=>clearInterval(e)},[n]),!r||!e||!n||g)return null;let{text:v,icon:y,iconDimension:b,customStyle:x,endDateUiType:S}=e,C=p(x),w=C.textColor,T=C.timerTextColor,E=C.timerBackground,D=C.containerBorderColor,O=C.containerBackground||C.textBackground,k=m(y),A=b,j=h.days>0,M=`${v||`Offer ends in`} `;return j&&(M+=`${h.days} days `),M+=`${h.hours} hours ${h.minutes} minutes ${h.seconds} seconds`,(0,l.jsxs)(`div`,{tabIndex:0,role:`timer`,"aria-label":M.trim(),style:{padding:s?`4px 5px 4px 4px`:`4px`,gap:s?`8px`:`10px`,borderRadius:`32px`,border:D?`1px solid ${D}`:void 0,boxShadow:`0 4px 12px 0 rgba(20, 58, 114, 0.20)`,background:O||void 0},className:`tabfocus inline-flex w-fit items-center ${t}`,children:[(0,l.jsxs)(`div`,{className:`flex items-center gap-[8px] text-center`,children:[k.url&&(0,l.jsx)(a,{src:k.url,alt:k.alternativeText||`timer`,imageDimension:A||`20x20`,className:`shrink-0`}),v&&(0,l.jsx)(`span`,{style:{color:w||void 0,fontSize:`13px`},className:`font-family-noto font-bold leading-normal whitespace-nowrap`,children:v})]}),(0,l.jsx)(`div`,{style:{padding:s?`0 8px`:`2px 8px`,gap:`2px`,borderRadius:`32px`,border:`1px solid #E8EBF1`,background:E||void 0},className:`flex items-center justify-center text-center`,children:(0,l.jsx)(`span`,{style:{color:T||void 0,fontSize:s?`13px`:`16px`},className:`font-family-noto font-bold leading-normal whitespace-nowrap tabular-nums`,children:o(h,S,f)})})]})},g=typeof window<`u`&&window.innerWidth<768,_=({title:e,subTitle:t,description:n,disclaimer:i,image:o,mobileImage:s,descriptionList:c,imageDimension:u,savingPopupImage:d,termPopupImage:f,termPopupBackground:p,savingPopupBackground:m,popupTimer:_})=>{let[v,y]=u?.split(`#`)||[``,``],b=!!_?.timerCountDown;return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(`div`,{className:`modal-head`,children:[(0,l.jsxs)(`div`,{className:`hidden lg:flex lg:min-w-[19.69rem] w-full h-auto flex-col gap-[7.7px] pb-[42.5px]`,children:[(0,l.jsxs)(`div`,{className:`flex flex-col gap-3 lg:gap-[12px]`,children:[e&&(0,l.jsx)(`h3`,{tabIndex:0,className:`tabfocus max-w-[18.125rem] lg:max-w-[16.75rem] w-full`,children:(0,l.jsx)(r,{description:`<h3 class="text-primary font-family-lato text-[0.8125rem] lg:text-[1.25rem] font-weight-semi-bold lg:font-weight-bold leading-[normal] tracking-[-0.0025rem]">${e}</h3>`})}),(0,l.jsx)(h,{popupTimer:_,className:`relative z-[2]`}),t&&(0,l.jsxs)(`div`,{className:`px-2 lg:px-[0.53rem] py-[0.13rem] lg:py-2 rounded-[0.25rem] bg-[#1C509C] flex items-center gap-1 w-fit`,children:[d&&(0,l.jsx)(a,{imageDimension:g?`12x12`:`16x16`,src:d?.url}),(0,l.jsx)(r,{className:`!text-white font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-semi-bold lg:font-weight-medium leading-[normal]`,description:t,tag:`p`})]})]}),p&&(0,l.jsx)(`div`,{children:(0,l.jsx)(a,{className:`absolute left-[0rem] ${b?`top-[9.5rem]`:`top-[6.5rem]`}`,imageDimension:`300x16`,src:p.url})}),(0,l.jsxs)(`div`,{tabIndex:0,className:`tabfocus lg:max-w-[15.5rem] w-full flex flex-col gap-3 lg:gap-[20px]`,children:[n&&(0,l.jsx)(r,{tag:`p`,className:`text-primary font-family-lato text-[1.25rem] lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,description:n}),c&&(0,l.jsx)(`div`,{className:`flex md:flex-col lg:flex-col gap-[20px] relative z-[1]`,children:c.map((e,t)=>(0,l.jsxs)(`div`,{className:`bg-white px-2 lg:px-4 py-2 lg:py-[0.56rem] rounded-lg shadow-[0_4px_12px_0_var(--Effects-Shadows-Information,rgba(0,146,219,0.20))] flex flex-col gap-1 max-w-[9.875rem] lg:max-w-[13.0625rem] w-fit`,children:[(0,l.jsx)(`p`,{className:`text-secondary whitespace-nowrap text-center font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,children:e.title}),(0,l.jsx)(`p`,{className:`text-primary text-center font-family-lato text-base lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,children:(0,l.jsx)(r,{description:e.description})})]},t))}),m&&(0,l.jsx)(a,{className:`absolute top-[20.85rem] right-[0.75rem]`,imageDimension:v,src:m.url}),o&&(0,l.jsx)(a,{className:`absolute top-[13.8rem] left-[0.4rem] h-[42px] w-[37px]`,src:o.url})]}),i&&f&&(0,l.jsxs)(`div`,{className:`flex flex-row gap-x-[8px] pt-[23px]`,children:[(0,l.jsx)(a,{imageDimension:`16x16`,src:f.url}),(0,l.jsx)(`p`,{children:(0,l.jsx)(r,{className:`text-secondary font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,description:i,tag:`span`})})]})]}),(0,l.jsxs)(`div`,{className:`relative w-full h-auto flex flex-col gap-[10px] lg:hidden pt-4`,children:[(0,l.jsxs)(`div`,{className:`flex flex-col gap-3 px-3`,children:[e&&(0,l.jsx)(`h3`,{tabIndex:0,className:`tabfocus max-w-[18.125rem] lg:max-w-[16.75rem] w-full`,children:(0,l.jsx)(r,{description:`<h3 class="text-primary font-family-lato text-[0.8125rem] lg:text-[1.25rem] font-weight-semi-bold lg:font-weight-bold leading-[normal] tracking-[-0.0025rem]">${e}</h3>`})}),(0,l.jsx)(h,{popupTimer:_,className:`relative z-[2]`}),p&&(0,l.jsx)(a,{className:`absolute left-[0rem] w-full ${b?`top-[92px]`:`top-[34px]`}`,imageDimension:`300x16`,src:p.url}),t&&d&&(0,l.jsxs)(`div`,{className:`px-2 lg:px-[0.53rem] py-[0.13rem] lg:py-2 rounded-[0.25rem] bg-[#1C509C] flex items-center gap-1 w-fit`,children:[(0,l.jsx)(a,{imageDimension:`12x12`,src:d.url}),(0,l.jsx)(r,{className:`!text-white font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-semi-bold lg:font-weight-medium leading-[normal]`,description:t,tag:`p`})]})]}),(0,l.jsxs)(`div`,{tabIndex:0,className:`tabfocus lg:max-w-[15.5rem] w-full flex flex-col gap-3 px-3`,children:[n&&(0,l.jsx)(r,{tag:`p`,className:`text-primary font-family-lato text-[1.25rem] lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,description:n}),c&&(0,l.jsx)(`div`,{className:`flex md:flex-col lg:flex-col gap-[20px] relative z-[1]`,children:c.map((e,t)=>(0,l.jsxs)(`div`,{className:`bg-white px-2 lg:px-4 py-2 lg:py-[0.56rem] rounded-lg shadow-[0_4px_12px_0_var(--Effects-Shadows-Information,rgba(0,146,219,0.20))] flex flex-col gap-1 w-[9.875rem] max-w-[9.875rem] lg:w-auto lg:max-w-[11.0625rem]`,children:[(0,l.jsx)(`p`,{className:`text-secondary text-center font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,children:e.title}),(0,l.jsx)(`p`,{className:`text-primary text-center font-family-lato text-base lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,children:(0,l.jsx)(r,{description:e.description})})]},t))}),s&&(0,l.jsx)(a,{className:`absolute top-[4.5rem] right-[3.5rem]`,imageDimension:y,src:s.url}),o&&(0,l.jsx)(a,{className:`absolute top-[10rem] left-[0rem] h-[42px] w-[37px]`,src:o.url})]})]})]}),(0,l.jsx)(`style`,{jsx:!0,children:`
        .modal-head {
          display: flex;
          padding-top: 0px;
          padding-left: 12px;
          flex-direction: column;
          row-gap: 0.5rem;
          padding-bottom: 0.62rem;
          background: linear-gradient(
            45deg,
            var(--Gradient-Secondary-Shalimar-shalimar-color-stop1, rgba(199, 255, 240, 0.4)) 0%,
            var(--Gradient-Secondary-Shalimar-shalimar-color-stop2, rgba(250, 255, 184, 0.4)) 100%
          );
          border-radius: 1.5rem 1.5rem 0rem 0rem;
        }

        @media (min-width: 1024px) {
          .modal-head {
            row-gap: 0.5rem;
            padding-left: 26.5px;
            padding-top: 2rem;
            padding-bottom: 0px;
            row-gap: 1.25rem;
            border-radius: 1.5rem 0rem 0rem 1.5rem;
          }
        }

        @media screen and (max-width: 768px) {
          .modal-head {
            padding-left: 0px !important;
            margin-bottom: 6.5px;
          }
        }
      `})]})};typeof window<`u`&&window.innerWidth;var v=({title:e,subTitle:t,description:n,disclaimer:i,image:o,mobileImage:s,descriptionList:c,imageDimension:u,savingPopupImage:d,termPopupImage:f,termPopupBackground:p,savingPopupBackground:m,popupTimer:g})=>{let[_,v]=u?.split(`#`)||[``,``],y=!!g?.timerCountDown;return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(`div`,{className:`modal-head`,children:[(0,l.jsxs)(`div`,{className:`hidden lg:flex lg:min-w-[19.69rem] w-full h-auto flex-col gap-[7.7px] pb-[42.5px]`,children:[(0,l.jsxs)(`div`,{className:`flex flex-col gap-3 lg:gap-[12px]`,children:[e&&(0,l.jsx)(`h3`,{tabIndex:0,className:`tabfocus max-w-[18.125rem] lg:max-w-[16.75rem] w-full`,children:(0,l.jsx)(r,{description:`<h3 class="text-primary font-family-lato text-[0.8125rem] lg:text-[1.25rem] font-weight-semi-bold lg:font-weight-bold leading-[normal] tracking-[-0.0025rem]">${e}</h3>`})}),(0,l.jsx)(h,{popupTimer:g,className:`relative z-[2]`}),t&&d&&(0,l.jsxs)(`div`,{className:`px-2 lg:px-[0.53rem] py-[0.13rem] lg:py-2 rounded-[0.25rem] bg-gradient-to-tr from-[#0092db] to-[#91dcfd] flex items-center gap-1 w-fit`,children:[(0,l.jsx)(a,{imageDimension:`16x16`,src:d.url}),(0,l.jsx)(r,{className:`!text-white font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-semi-bold lg:font-weight-medium leading-[normal]`,description:t,tag:`p`})]})]}),p&&(0,l.jsx)(`div`,{children:(0,l.jsx)(a,{className:`absolute left-[0rem] ${y?`top-[9.5rem]`:`top-[6.5rem]`}`,imageDimension:`300x16`,src:p.url})}),(0,l.jsxs)(`div`,{tabIndex:0,className:`tabfocus lg:max-w-[15.5rem] w-full flex flex-col gap-3 lg:gap-[20px]`,children:[n&&(0,l.jsx)(r,{tag:`p`,className:`text-primary font-family-lato text-[1.25rem] lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,description:n}),c&&(0,l.jsx)(`div`,{className:`flex md:flex-col lg:flex-col gap-[20px] relative z-[1]`,children:c.map((e,t)=>(0,l.jsxs)(`div`,{className:`bg-white px-2 lg:px-4 py-2 lg:py-[0.56rem] rounded-lg shadow-[0_4px_12px_0_var(--Effects-Shadows-Information,rgba(0,146,219,0.20))] flex flex-col gap-1 max-w-[9.875rem] lg:max-w-[10.0625rem]`,children:[(0,l.jsx)(`p`,{className:`text-secondary whitespace-nowrap text-center font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,children:e.title}),(0,l.jsx)(`p`,{className:`text-primary text-center font-family-lato text-base lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,children:(0,l.jsx)(r,{description:e.description})})]},t))}),m&&(0,l.jsx)(a,{className:`absolute top-[20.85rem] right-[0.09rem]`,imageDimension:_,src:m.url}),o&&(0,l.jsx)(a,{className:`absolute top-[13.8rem] left-[0.4rem] h-[42px] w-[37px]`,src:o.url})]}),i&&f&&(0,l.jsxs)(`div`,{className:`flex flex-row gap-x-[8px] pt-[23px]`,children:[(0,l.jsx)(a,{imageDimension:`16x16`,src:f.url}),(0,l.jsx)(`p`,{children:(0,l.jsx)(r,{className:`text-secondary font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,description:i,tag:`span`})})]})]}),(0,l.jsxs)(`div`,{className:`relative w-full h-auto flex flex-col gap-[10px] lg:hidden pt-4`,children:[(0,l.jsxs)(`div`,{className:`flex flex-col gap-3 px-3`,children:[e&&(0,l.jsx)(`h3`,{tabIndex:0,className:`tabfocus max-w-[18.125rem] lg:max-w-[16.75rem] w-full`,children:(0,l.jsx)(r,{description:`<h3 class="text-primary font-family-lato text-[0.8125rem] lg:text-[1.25rem] font-weight-semi-bold lg:font-weight-bold leading-[normal] tracking-[-0.0025rem]">${e}</h3>`})}),(0,l.jsx)(h,{popupTimer:g,className:`relative z-[2]`}),p&&(0,l.jsx)(a,{className:`absolute left-[0rem] w-full ${y?`top-[92px]`:`top-[34px]`}`,imageDimension:`300x16`,src:p.url}),t&&d&&(0,l.jsxs)(`div`,{className:`px-2 lg:px-[0.53rem] py-[0.13rem] lg:py-2 rounded-[0.25rem] bg-gradient-to-tr from-[#0092db] to-[#91dcfd] flex items-center gap-1 w-fit`,children:[(0,l.jsx)(a,{imageDimension:`12x12`,src:d.url}),(0,l.jsx)(r,{className:`!text-white font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-semi-bold lg:font-weight-medium leading-[normal]`,description:t,tag:`p`})]})]}),(0,l.jsxs)(`div`,{tabIndex:0,className:`tabfocus lg:max-w-[15.5rem] w-full flex flex-col gap-3 px-3`,children:[n&&(0,l.jsx)(r,{tag:`p`,className:`text-primary font-family-lato text-[1.25rem] lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,description:n}),c&&(0,l.jsx)(`div`,{className:`flex md:flex-col lg:flex-col gap-[20px] relative z-[1]`,children:c.map((e,t)=>(0,l.jsxs)(`div`,{className:`bg-white px-2 lg:px-4 py-2 lg:py-[0.56rem] rounded-lg shadow-[0_4px_12px_0_var(--Effects-Shadows-Information,rgba(0,146,219,0.20))] flex flex-col gap-1 w-[9.875rem] max-w-[9.875rem] lg:w-auto lg:max-w-[11.0625rem]`,children:[(0,l.jsx)(`p`,{className:`text-secondary text-center font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,children:e.title}),(0,l.jsx)(`p`,{className:`text-primary text-center font-family-lato text-base lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,children:(0,l.jsx)(r,{description:e.description})})]},t))}),s&&(0,l.jsx)(a,{className:`absolute top-[4.5rem] right-0`,imageDimension:v,src:s.url}),o&&(0,l.jsx)(a,{className:`absolute top-[10rem] left-[0rem] h-[42px] w-[37px]`,src:o.url})]})]})]}),(0,l.jsx)(`style`,{jsx:!0,children:`
        .modal-head {
          display: flex;
          padding-top: 0px;
          padding-left: 12px;
          flex-direction: column;
          row-gap: 0.5rem;
          padding-bottom: 0.62rem;
          background: var(--Gradient-Alerts-light-information, linear-gradient(180deg, var(--Gradient-Alerts-Light-Information-lightinformation-color-stop1, #eff8fd) 0%, var(--Gradient-Alerts-Light-Information-lightinformation-color-stop2, #fff) 100%));
          border-radius: 1.5rem 1.5rem 0rem 0rem;
        }

        @media (min-width: 1024px) {
          .modal-head {
            row-gap: 0.5rem;
            padding-left: 1.62rem;
            padding-top: 2rem;
            padding-bottom: 4rem;
            row-gap: 1.25rem;
            border-radius: 1.5rem 0rem 0rem 1.5rem;
          }
        }

        @media screen and (max-width: 768px) {
          .modal-head {
            padding-left: 0px !important;
            margin-bottom: 6.5px;
          }
        }
      `})]})},y=({title:e,subTitle:t,description:n,disclaimer:r,button:a,image:o,mobileImage:u,descriptionList:d,imageDimension:f,form:p,dataConfig:m,savingPopupImage:h,termPopupImage:g,termPopupBackground:y,savingPopupBackground:b,popupTimer:x,newPopupType:S,slug:w,onClose:T,specificCountryCodeValidations:E})=>{let D=(0,c.useContext)(C)||T||(()=>{}),O=()=>{a?.buttonLink&&a?.buttonLink!==`#`&&window.open(a?.buttonLink,`_blank`),D()},k=S?.toLowerCase()?.trim()||`health`,A={health:_,investment:v}[k]||_;return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`div`,{className:`fixed inset-0 bg-black bg-opacity-50 z-[998] opacity-[0.3]`,style:{backdropFilter:`blur(4px)`}}),(0,l.jsx)(`div`,{className:`modal-container-popup lg:w-[100%] w-[93%] fixed inset-0 z-[999] flex items-center justify-center mx-auto my-0 overflow-x-hidden overflow-y-auto`,children:(0,l.jsx)(`div`,{className:`modal-content modal-container-wrapper w-full h-auto relative`,onClick:e=>e.stopPropagation(),children:(0,l.jsxs)(`div`,{className:`modal-content-header shadow-lg mx-auto rounded-3xl bg-white relative flex flex-col lg:flex-row lg:gap-[2rem]`,children:[(0,l.jsx)(`div`,{tabIndex:0,className:`new-investment-popup-close tabfocus absolute z-[999999] right-3 lg:right-4 top-3 lg:top-3.5 flex justify-center items-center w-fit lg:w-6 h-fit lg:h-6 cursor-pointer`,onClick:O,onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),O())},role:`button`,"aria-label":`Close popup`,children:(0,l.jsx)(i,{type:`close-popup`})}),(0,l.jsx)(`div`,{className:`relative lg:max-w-[18.6875rem] w-full`,children:A&&(0,l.jsx)(A,{title:e,subTitle:t,description:n,disclaimer:r,button:a,image:o,mobileImage:u,descriptionList:d,imageDimension:f,form:p,dataConfig:m,savingPopupImage:h,termPopupImage:g,termPopupBackground:y,savingPopupBackground:b,popupTimer:x})}),(0,l.jsx)(`div`,{className:`form px-3 pb-6 lg:py-[1.5rem] lg:pl-0 lg:pr-[3rem] ${k===`term`?`lg:ml-8`:``} ${k===`life`?`lg:pl-[23px] lg:pr-[61px] lg:max-w-[505px] lg:w-fit`:``}`,children:(0,l.jsx)(s,{form:p,dataConfig:m,slug:w,isPopup:!0,specificCountryCodeValidations:E})})]})})}),(0,l.jsx)(`style`,{children:`
        .modal-container-popup {
          // margin-inline: 1rem;
          transition: all 0.3s ease;
          text-align: left;
        }

        .modal-content {
          width: 100%;
          transition: all 0.5s ease-in-out;
        }

        @media (min-width: 1024px) {
          .modal-content {
            width: 835px !important;
            max-height: 90vh !important;
          }
        }

        .modal-content-header {
          outline: none;
          border-width: 0;
          position: relative;
          animation: animatebottom 0.4s;
        }

        @media (min-width: 1024px) {
          .modal-content-header {
            padding-top: 0rem;
            padding-bottom: 0rem;
          }
        }

        @keyframes animatebottom {
          from {
            top: -300px;
            opacity: 0;
          }
          to {
            top: 0;
            opacity: 1;
          }
        }

        .modal-content-header:focus {
          outline: 2px solid transparent;
          outline-offset: 2px;
        }

        /* Form Overrides */
        .form .lead-container .form {
          padding: 0 !important;
          box-shadow: none !important;
          margin-left: 0.5rem !important;
        }

        .form .lead-container {
          padding-top: 0 !important;
          padding-bottom: 10px !important;
        }

        @media (min-width: 1024px) {
          .form .lead-container {
            padding-bottom: 0 !important;
          }
        }

        .outer-container {
          padding-right: 0 !important;
        }

        /* Mobile Scrolling */
        @media screen and (max-width: 768px) {
          .modal-container-popup {
            margin-top: 15px;
            align-items: flex-start;
            overflow-x: hidden;
          }

          .modal-content.modal-container-wrapper {
            max-height: 100dvh;
            overflow-y: auto;
            overflow-x: hidden;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: thin;
            scrollbar-color: rgba(0, 0, 0, 0.28) transparent;
          }

          .modal-content.modal-container-wrapper::-webkit-scrollbar {
            width: 4px;
          }

          .modal-content.modal-container-wrapper::-webkit-scrollbar-track {
            background: transparent;
          }

          .modal-content.modal-container-wrapper::-webkit-scrollbar-thumb {
            background-color: rgba(0, 0, 0, 0.28);
            border-radius: 9999px;
          }

          .new-investment-popup-close {
            position: absolute !important;
            top: calc(env(safe-area-inset-top, 0px) + 20px) !important;
            right: 12px !important;
          }

          .modal-content-header {
            border-radius: 1.5rem !important;
          }
        }

        /* Focus styles for accessibility */
        .tabfocus:focus {
          outline: 2px solid #4299e1;
          outline-offset: 2px;
        }
      `})]})},b=({popUpData:e,onClose:t,dataConfig:n,slug:r,specificCountryCodeValidations:i})=>{let a=e?.attributes||{};return(0,l.jsx)(y,{title:a.title,subTitle:a.subTitle,description:a.description,disclaimer:a.disclaimer,button:a.button,image:a.image,mobileImage:a.mobileImage,descriptionList:a.descriptionList,imageDimension:a.imageDimension,form:a.form,dataConfig:n,savingPopupImage:a.savingPopupImage,termPopupImage:a.termPopupImage,termPopupBackground:a.termPopupBackground,savingPopupBackground:a.savingPopupBackground,popupTimer:a.popupTimer,newPopupType:a.newPopupType,slug:r,onClose:t,specificCountryCodeValidations:i})},x=({popUpData:e,onClose:t,dataConfig:n,slug:r,specificCountryCodeValidations:i})=>{let a=e?.attributes||{};return(0,l.jsx)(y,{title:a.title,subTitle:a.subTitle,description:a.description,disclaimer:a.disclaimer,button:a.button,image:a.image,mobileImage:a.mobileImage,descriptionList:a.descriptionList,imageDimension:a.imageDimension,form:a.form,dataConfig:n,savingPopupImage:a.savingPopupImage,termPopupImage:a.termPopupImage,termPopupBackground:a.termPopupBackground,savingPopupBackground:a.savingPopupBackground,popupTimer:a.popupTimer,newPopupType:a.newPopupType,slug:r,onClose:t,specificCountryCodeValidations:i})},S=({popUpData:e,onClose:t,dataConfig:n,slug:r,layoutName:i,specificCountryCodeValidations:a})=>{let o=e?.attributes||{};return(0,l.jsx)(y,{title:o.title,subTitle:o.subTitle,description:o.description,disclaimer:o.disclaimer,button:o.button,image:o.image,mobileImage:o.mobileImage,descriptionList:o.descriptionList,imageDimension:o.imageDimension,form:o.form,dataConfig:n,savingPopupImage:o.savingPopupImage,termPopupImage:o.termPopupImage,termPopupBackground:o.termPopupBackground,savingPopupBackground:o.savingPopupBackground,popupTimer:o.popupTimer,newPopupType:o.newPopupType,slug:r,onClose:t,specificCountryCodeValidations:a})},C=(0,c.createContext)(null),w=({popUps:e,slug:t,dataConfig:n,specificCountryCodeValidations:r})=>{let[i,a]=(0,c.useState)(null),[o,s]=(0,c.useState)(!1),u=(0,c.useRef)(null),d=(0,c.useRef)(!1),f=(0,c.useRef)(!1),p=(0,c.useRef)(new Set),m=(0,c.useRef)(new Set),h=(0,c.useRef)(!1),g=(0,c.useRef)(null),_=(0,c.useRef)(0),v=(0,c.useRef)(Date.now()),y=typeof window<`u`&&window.innerWidth<768,w=(0,c.useCallback)(()=>{i&&m.current.add(i),h.current=!0,a(null),d.current=!1,f.current=!0,u.current&&=(clearTimeout(u.current),null),typeof window<`u`&&(document.body.style.overflow=``,document.body.style.position=``,document.body.style.top=``,document.body.style.width=``,window.scrollTo(0,_.current))},[i]);(0,c.useEffect)(()=>{if(typeof window>`u`||new URLSearchParams(window.location.search).get(`source`)===`CA`)return;let e=localStorage.getItem(`cwylLeadPage`);if(e&&t===`/`)try{if(JSON.parse(e)?.equoteNumber)return}catch(e){console.error(`Error parsing cwylLeadPage:`,e)}s(!0)},[t]);let T=(0,c.useCallback)((e,t)=>e?e.find(e=>y&&e.attributes.mobileViewType===t||e.attributes.type===t):null,[y]),E=(0,c.useCallback)((e,t)=>e?e.find(e=>e.attributes.name===t):null,[]),D=(0,c.useCallback)(e=>{if(h.current||m.current.has(e))return;u.current&&clearTimeout(u.current);let t=()=>{if(h.current||m.current.has(e)||d.current)return;let n=document.getElementById(`certificate-image-modal`),r=document.getElementById(`forceUpdateOnIOS`);if(n||r)return;let i=Date.now()-v.current;if(i<7e3){let e=7e3-i+100;u.current=setTimeout(t,e);return}let o=document.activeElement;o&&(o.tagName===`INPUT`||o.tagName===`TEXTAREA`||o.tagName===`SELECT`||o.getAttribute(`contenteditable`)===`true`)?u.current=setTimeout(t,7e3):(_.current=window.scrollY||window.pageYOffset,document.body.style.overflow=`hidden`,document.body.style.position=`fixed`,document.body.style.top=`-${_.current}px`,document.body.style.width=`100%`,a(e),d.current=!0,p.current.add(e))};u.current=setTimeout(t,7e3)},[]),O=(0,c.useCallback)(()=>{if(v.current=Date.now(),h.current)return;let t=document.getElementById(`certificate-image-modal`),n=document.getElementById(`forceUpdateOnIOS`);if(t||n||y&&d.current)return;if(u.current&&=(clearTimeout(u.current),null),y){let e=document.activeElement;if(e&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`||e.tagName===`SELECT`||e.getAttribute(`contenteditable`)===`true`))return}let r=window.location.pathname===`/corp-static-old`?`nfoIntentPopup`:`idleIntentPopup`,i=T(e?.data||[],r);if(!i)return;let a=i.attributes.name;if(m.current.has(a))return;let o=p.current.has(`exit-intent-popup`),s=p.current.has(`instant-popup`);d.current||o||s||D(a)},[y,e,T,D]),k=(0,c.useCallback)(()=>{if(h.current)return;let t=document.getElementById(`certificate-image-modal`),n=document.getElementById(`forceUpdateOnIOS`);if(!(t||n)&&!f.current){if(y){let t=T(e?.data||[],`idleIntentPopup`);if(t){let e=t.attributes.name;if(m.current.has(e))return;D(e)}}else{let t=T(e?.data||[],`exitIntentPopup`);if(t){let e=t.attributes.name;if(m.current.has(e))return;_.current=window.scrollY||window.pageYOffset,document.body.style.overflow=`hidden`,document.body.style.position=`fixed`,document.body.style.top=`-${_.current}px`,document.body.style.width=`100%`,a(e),p.current.add(e)}}u.current&&clearTimeout(u.current),f.current=!0}},[y,e,T,D]),A=(0,c.useCallback)(e=>{let t=e.relatedTarget;(!t||t.nodeName===`HTML`)&&e.clientY<=10&&k()},[k]),j=(0,c.useCallback)(e=>{if(v.current=Date.now(),e.key===`Escape`&&w(),e.key===`Tab`&&g.current){let t=g.current.querySelectorAll(`button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])`),n=t[0],r=t[t.length-1];e.shiftKey?document.activeElement===n&&(e.preventDefault(),r?.focus()):document.activeElement===r&&(e.preventDefault(),n?.focus())}u.current&&=(clearTimeout(u.current),null),O()},[w,O]);if((0,c.useEffect)(()=>{if(!o||!e?.data?.length)return;O();let t={click:O,scroll:O,wheel:O,mousemove:O,touchstart:O,touchmove:O,input:O,focusin:O,keydown:j,mouseout:A,visibilitychange:()=>{document.visibilityState===`visible`&&(v.current=Date.now(),k())}};return window.addEventListener(`click`,t.click,{passive:!0}),window.addEventListener(`scroll`,t.scroll,{passive:!0}),window.addEventListener(`wheel`,t.wheel,{passive:!0}),window.addEventListener(`mousemove`,t.mousemove,{passive:!0}),window.addEventListener(`touchstart`,t.touchstart,{passive:!0}),window.addEventListener(`touchmove`,t.touchmove,{passive:!0}),window.addEventListener(`input`,t.input,{passive:!0}),window.addEventListener(`focusin`,t.focusin,{passive:!0}),window.addEventListener(`keydown`,t.keydown),document.addEventListener(`mouseout`,t.mouseout),document.addEventListener(`visibilitychange`,t.visibilitychange),()=>{u.current&&clearTimeout(u.current),window.removeEventListener(`click`,t.click),window.removeEventListener(`scroll`,t.scroll),window.removeEventListener(`wheel`,t.wheel),window.removeEventListener(`mousemove`,t.mousemove),window.removeEventListener(`touchstart`,t.touchstart),window.removeEventListener(`touchmove`,t.touchmove),window.removeEventListener(`input`,t.input),window.removeEventListener(`focusin`,t.focusin),window.removeEventListener(`keydown`,t.keydown),document.removeEventListener(`mouseout`,t.mouseout),document.removeEventListener(`visibilitychange`,t.visibilitychange)}},[o,e,O,j,A,k]),(0,c.useEffect)(()=>{i&&g.current&&requestAnimationFrame(()=>{g.current?.focus()})},[i]),(0,c.useEffect)(()=>{if(!o||!e?.data?.length||h.current)return;let t=T(e.data,`instantPopup`);if(t){let e=t.attributes.name;m.current.has(e)||(_.current=window.scrollY||window.pageYOffset,document.body.style.overflow=`hidden`,document.body.style.position=`fixed`,document.body.style.top=`-${_.current}px`,document.body.style.width=`100%`,a(e),p.current.add(e))}},[o,e,T]),!o||!e?.data?.length||!i)return null;let M=E(e.data,i);if(!M)return null;let N=M.attributes.type,P=M.attributes.layout?.layoutType?.name,F={exitIntentPopup:b,idleIntentPopup:x,instantPopup:S,nfoIntentPopup:x}[N];return F?(0,l.jsx)(C.Provider,{value:w,children:(0,l.jsx)(`div`,{ref:g,tabIndex:-1,style:{outline:`none`},children:(0,l.jsx)(F,{popUpData:M,onClose:w,dataConfig:n,slug:t,layoutName:P,specificCountryCodeValidations:r})})}):null};export{C as PopupCloseContext,w as default};