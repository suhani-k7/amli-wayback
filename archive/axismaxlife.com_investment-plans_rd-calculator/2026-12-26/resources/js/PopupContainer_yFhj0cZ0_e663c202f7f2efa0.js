import{n as e}from"./rolldown-runtime.Dl_DZoUm.js";import{b as t,y as n}from"./react.8-_llChY.js";import{n as r,r as i,t as a}from"./elements.DUujnkJK.js";import{t as o}from"./countdownUtils.CgcZBDBV.js";import{n as s}from"./LeadFormNew.CIlE-Ewc.js";var c=e(t(),1),l=n();function u(e){let t={days:0,hours:0,minutes:0,seconds:0};if(!e)return{timeLeft:t,isExpired:!0};let n=new Date(e).getTime();if(Number.isNaN(n))return{timeLeft:t,isExpired:!0};let r=n-Date.now();return r<=0?{timeLeft:t,isExpired:!0}:{timeLeft:{days:Math.floor(r/864e5),hours:Math.floor(r/36e5%24),minutes:Math.floor(r/6e4%60),seconds:Math.floor(r/1e3%60)},isExpired:!1}}var d=e=>String(e).padStart(2,`0`),f=e=>`${e.days>0?`${d(e.days)}d : `:``}${d(e.hours)}h : ${d(e.minutes)}m : ${d(e.seconds)}s`,p=e=>{if(!e)return{};if(typeof e==`object`)return e;try{let t=JSON.parse(e);return t&&typeof t==`object`?t:{}}catch{return{}}},m=e=>{if(!e)return{};let t=e;if(t.url)return{url:t.url,alternativeText:t.alternativeText};let n=e?.data?.attributes;return n?.url?{url:n.url,alternativeText:n.alternativeText}:{}},h=({popupTimer:e,className:t=``,onVisibilityChange:n})=>{let i=e?.timerCountDown,[a,s]=c.useState(!1),[d,h]=c.useState(!1),[{timeLeft:g,isExpired:_},v]=c.useState(()=>u(i));c.useEffect(()=>{let e=()=>h(window.innerWidth<768);return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),c.useEffect(()=>{if(s(!0),!i)return;v(u(i));let e=setInterval(()=>{let t=u(i);v(t),t.isExpired&&clearInterval(e)},1e3);return()=>clearInterval(e)},[i]);let y=a&&!!e&&!!i&&!_;if(c.useEffect(()=>{n?.(y)},[y,n]),!y||!e)return null;let{text:b,icon:x,iconDimension:S,customStyle:C,endDateUiType:w}=e,T=p(C),E=T.textColor,D=T.timerTextColor,O=T.timerBackground,k=T.containerBorderColor,A=T.containerBackground||T.textBackground,j=m(x),M=S,N=g.days>0,P=`${b||`Offer ends in`} `;return N&&(P+=`${g.days} days `),P+=`${g.hours} hours ${g.minutes} minutes ${g.seconds} seconds`,l.jsxs(`div`,{tabIndex:0,role:`timer`,"aria-label":P.trim(),style:{padding:d?`4px 5px 4px 4px`:`4px`,gap:d?`8px`:`10px`,borderRadius:`32px`,border:k?`1px solid ${k}`:void 0,boxShadow:`0 4px 12px 0 rgba(20, 58, 114, 0.20)`,background:A||void 0},className:`tabfocus inline-flex w-fit items-center ${t}`,children:[l.jsxs(`div`,{className:`flex items-center gap-[8px] text-center`,children:[j.url&&l.jsx(r,{src:j.url,alt:j.alternativeText||`timer`,imageDimension:M||`20x20`,className:`shrink-0`}),b&&l.jsx(`span`,{style:{color:E||void 0,fontSize:`13px`},className:`font-family-noto font-bold leading-normal whitespace-nowrap`,children:b})]}),l.jsx(`div`,{style:{padding:d?`0 8px`:`2px 8px`,gap:`2px`,borderRadius:`32px`,border:`1px solid #E8EBF1`,background:O||void 0},className:`flex items-center justify-center text-center`,children:l.jsx(`span`,{style:{color:D||void 0,fontSize:d?`13px`:`16px`},className:`font-family-noto font-bold leading-normal whitespace-nowrap tabular-nums`,children:o(g,w,f)})})]})},g=typeof window<`u`&&window.innerWidth<768,_=({title:e,subTitle:t,description:n,disclaimer:a,image:o,mobileImage:s,descriptionList:u,imageDimension:d,savingPopupImage:f,termPopupImage:p,termPopupBackground:m,savingPopupBackground:_,popupTimer:v})=>{let[y,b]=d?.split(`#`)||[``,``],[x,S]=c.useState(!1);return l.jsxs(l.Fragment,{children:[l.jsxs(`div`,{className:`modal-head`,children:[l.jsxs(`div`,{className:`hidden lg:flex lg:min-w-[19.69rem] w-full h-auto flex-col gap-[7.7px] pb-[42.5px]`,children:[l.jsxs(`div`,{className:`flex flex-col gap-3 lg:gap-[12px]`,children:[e&&l.jsx(`h3`,{tabIndex:0,className:`tabfocus max-w-[18.125rem] lg:max-w-[16.75rem] w-full`,children:l.jsx(i,{description:`<h3 class="text-primary font-family-lato text-[0.8125rem] lg:text-[1.25rem] font-weight-semi-bold lg:font-weight-bold leading-[normal] tracking-[-0.0025rem]">${e}</h3>`})}),l.jsx(h,{popupTimer:v,className:`relative z-[2]`,onVisibilityChange:S}),t&&l.jsxs(`div`,{className:`px-2 lg:px-[0.53rem] py-[0.13rem] lg:py-2 rounded-[0.25rem] bg-[#1C509C] flex items-center gap-1 w-fit`,children:[f&&l.jsx(r,{imageDimension:g?`12x12`:`16x16`,src:f?.url}),l.jsx(i,{className:`!text-white font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-semi-bold lg:font-weight-medium leading-[normal]`,description:t,tag:`p`})]})]}),m&&l.jsx(`div`,{children:l.jsx(r,{className:`absolute left-[0rem] ${x?`top-[9.5rem]`:`top-[6.5rem]`}`,imageDimension:`300x16`,src:m.url})}),l.jsxs(`div`,{tabIndex:0,className:`tabfocus lg:max-w-[15.5rem] w-full flex flex-col gap-3 lg:gap-[20px]`,children:[n&&l.jsx(i,{tag:`p`,className:`text-primary font-family-lato text-[1.25rem] lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,description:n}),u&&l.jsx(`div`,{className:`flex md:flex-col lg:flex-col gap-[20px] relative z-[1]`,children:u.map((e,t)=>l.jsxs(`div`,{className:`bg-white px-2 lg:px-4 py-2 lg:py-[0.56rem] rounded-lg shadow-[0_4px_12px_0_var(--Effects-Shadows-Information,rgba(0,146,219,0.20))] flex flex-col gap-1 max-w-[9.875rem] lg:max-w-[13.0625rem] w-fit`,children:[l.jsx(`p`,{className:`text-secondary whitespace-nowrap text-center font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,children:e.title}),l.jsx(`p`,{className:`text-primary text-center font-family-lato text-base lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,children:l.jsx(i,{description:e.description})})]},t))}),_&&l.jsx(r,{className:`absolute top-[20.85rem] right-[0.75rem]`,imageDimension:y,src:_.url}),o&&l.jsx(r,{className:`absolute top-[13.8rem] left-[0.4rem] h-[42px] w-[37px]`,src:o.url})]}),a&&p&&l.jsxs(`div`,{className:`flex flex-row gap-x-[8px] pt-[23px]`,children:[l.jsx(r,{imageDimension:`16x16`,src:p.url}),l.jsx(`p`,{children:l.jsx(i,{className:`text-secondary font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,description:a,tag:`span`})})]})]}),l.jsxs(`div`,{className:`relative w-full h-auto flex flex-col gap-[10px] lg:hidden pt-4`,children:[l.jsxs(`div`,{className:`flex flex-col gap-3 px-3`,children:[e&&l.jsx(`h3`,{tabIndex:0,className:`tabfocus max-w-[18.125rem] lg:max-w-[16.75rem] w-full`,children:l.jsx(i,{description:`<h3 class="text-primary font-family-lato text-[0.8125rem] lg:text-[1.25rem] font-weight-semi-bold lg:font-weight-bold leading-[normal] tracking-[-0.0025rem]">${e}</h3>`})}),l.jsx(h,{popupTimer:v,className:`relative z-[2]`,onVisibilityChange:S}),m&&l.jsx(r,{className:`absolute left-[0rem] w-full ${x?`top-[92px]`:`top-[34px]`}`,imageDimension:`300x16`,src:m.url}),t&&f&&l.jsxs(`div`,{className:`px-2 lg:px-[0.53rem] py-[0.13rem] lg:py-2 rounded-[0.25rem] bg-[#1C509C] flex items-center gap-1 w-fit`,children:[l.jsx(r,{imageDimension:`12x12`,src:f.url}),l.jsx(i,{className:`!text-white font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-semi-bold lg:font-weight-medium leading-[normal]`,description:t,tag:`p`})]})]}),l.jsxs(`div`,{tabIndex:0,className:`tabfocus lg:max-w-[15.5rem] w-full flex flex-col gap-3 px-3`,children:[n&&l.jsx(i,{tag:`p`,className:`text-primary font-family-lato text-[1.25rem] lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,description:n}),u&&l.jsx(`div`,{className:`flex md:flex-col lg:flex-col gap-[20px] relative z-[1]`,children:u.map((e,t)=>l.jsxs(`div`,{className:`bg-white px-2 lg:px-4 py-2 lg:py-[0.56rem] rounded-lg shadow-[0_4px_12px_0_var(--Effects-Shadows-Information,rgba(0,146,219,0.20))] flex flex-col gap-1 w-[9.875rem] max-w-[9.875rem] lg:w-auto lg:max-w-[11.0625rem]`,children:[l.jsx(`p`,{className:`text-secondary text-center font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,children:e.title}),l.jsx(`p`,{className:`text-primary text-center font-family-lato text-base lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,children:l.jsx(i,{description:e.description})})]},t))}),s&&l.jsx(r,{className:`absolute top-[4.5rem] right-[3.5rem]`,imageDimension:b,src:s.url}),o&&l.jsx(r,{className:`absolute top-[10rem] left-[0rem] h-[42px] w-[37px]`,src:o.url})]})]})]}),l.jsx(`style`,{jsx:!0,children:`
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
      `})]})};typeof window<`u`&&window.innerWidth;var v=({title:e,subTitle:t,description:n,disclaimer:a,image:o,mobileImage:s,descriptionList:c,imageDimension:u,savingPopupImage:d,termPopupImage:f,termPopupBackground:p,savingPopupBackground:m,popupTimer:g})=>{let[_,v]=u?.split(`#`)||[``,``],y=!!g?.timerCountDown;return l.jsxs(l.Fragment,{children:[l.jsxs(`div`,{className:`modal-head`,children:[l.jsxs(`div`,{className:`hidden lg:flex lg:min-w-[19.69rem] w-full h-auto flex-col gap-[7.7px] pb-[42.5px]`,children:[l.jsxs(`div`,{className:`flex flex-col gap-3 lg:gap-[12px]`,children:[e&&l.jsx(`h3`,{tabIndex:0,className:`tabfocus max-w-[18.125rem] lg:max-w-[16.75rem] w-full`,children:l.jsx(i,{description:`<h3 class="text-primary font-family-lato text-[0.8125rem] lg:text-[1.25rem] font-weight-semi-bold lg:font-weight-bold leading-[normal] tracking-[-0.0025rem]">${e}</h3>`})}),l.jsx(h,{popupTimer:g,className:`relative z-[2]`}),t&&d&&l.jsxs(`div`,{className:`px-2 lg:px-[0.53rem] py-[0.13rem] lg:py-2 rounded-[0.25rem] bg-gradient-to-tr from-[#0092db] to-[#91dcfd] flex items-center gap-1 w-fit`,children:[l.jsx(r,{imageDimension:`16x16`,src:d.url}),l.jsx(i,{className:`!text-white font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-semi-bold lg:font-weight-medium leading-[normal]`,description:t,tag:`p`})]})]}),p&&l.jsx(`div`,{children:l.jsx(r,{className:`absolute left-[0rem] ${y?`top-[9.5rem]`:`top-[6.5rem]`}`,imageDimension:`300x16`,src:p.url})}),l.jsxs(`div`,{tabIndex:0,className:`tabfocus lg:max-w-[15.5rem] w-full flex flex-col gap-3 lg:gap-[20px]`,children:[n&&l.jsx(i,{tag:`p`,className:`text-primary font-family-lato text-[1.25rem] lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,description:n}),c&&l.jsx(`div`,{className:`flex md:flex-col lg:flex-col gap-[20px] relative z-[1]`,children:c.map((e,t)=>l.jsxs(`div`,{className:`bg-white px-2 lg:px-4 py-2 lg:py-[0.56rem] rounded-lg shadow-[0_4px_12px_0_var(--Effects-Shadows-Information,rgba(0,146,219,0.20))] flex flex-col gap-1 max-w-[9.875rem] lg:max-w-[10.0625rem]`,children:[l.jsx(`p`,{className:`text-secondary whitespace-nowrap text-center font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,children:e.title}),l.jsx(`p`,{className:`text-primary text-center font-family-lato text-base lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,children:l.jsx(i,{description:e.description})})]},t))}),m&&l.jsx(r,{className:`absolute top-[20.85rem] right-[0.09rem]`,imageDimension:_,src:m.url}),o&&l.jsx(r,{className:`absolute top-[13.8rem] left-[0.4rem] h-[42px] w-[37px]`,src:o.url})]}),a&&f&&l.jsxs(`div`,{className:`flex flex-row gap-x-[8px] pt-[23px]`,children:[l.jsx(r,{imageDimension:`16x16`,src:f.url}),l.jsx(`p`,{children:l.jsx(i,{className:`text-secondary font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,description:a,tag:`span`})})]})]}),l.jsxs(`div`,{className:`relative w-full h-auto flex flex-col gap-[10px] lg:hidden pt-4`,children:[l.jsxs(`div`,{className:`flex flex-col gap-3 px-3`,children:[e&&l.jsx(`h3`,{tabIndex:0,className:`tabfocus max-w-[18.125rem] lg:max-w-[16.75rem] w-full`,children:l.jsx(i,{description:`<h3 class="text-primary font-family-lato text-[0.8125rem] lg:text-[1.25rem] font-weight-semi-bold lg:font-weight-bold leading-[normal] tracking-[-0.0025rem]">${e}</h3>`})}),l.jsx(h,{popupTimer:g,className:`relative z-[2]`}),p&&l.jsx(r,{className:`absolute left-[0rem] w-full ${y?`top-[92px]`:`top-[34px]`}`,imageDimension:`300x16`,src:p.url}),t&&d&&l.jsxs(`div`,{className:`px-2 lg:px-[0.53rem] py-[0.13rem] lg:py-2 rounded-[0.25rem] bg-gradient-to-tr from-[#0092db] to-[#91dcfd] flex items-center gap-1 w-fit`,children:[l.jsx(r,{imageDimension:`12x12`,src:d.url}),l.jsx(i,{className:`!text-white font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-semi-bold lg:font-weight-medium leading-[normal]`,description:t,tag:`p`})]})]}),l.jsxs(`div`,{tabIndex:0,className:`tabfocus lg:max-w-[15.5rem] w-full flex flex-col gap-3 px-3`,children:[n&&l.jsx(i,{tag:`p`,className:`text-primary font-family-lato text-[1.25rem] lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,description:n}),c&&l.jsx(`div`,{className:`flex md:flex-col lg:flex-col gap-[20px] relative z-[1]`,children:c.map((e,t)=>l.jsxs(`div`,{className:`bg-white px-2 lg:px-4 py-2 lg:py-[0.56rem] rounded-lg shadow-[0_4px_12px_0_var(--Effects-Shadows-Information,rgba(0,146,219,0.20))] flex flex-col gap-1 w-[9.875rem] max-w-[9.875rem] lg:w-auto lg:max-w-[11.0625rem]`,children:[l.jsx(`p`,{className:`text-secondary text-center font-family-noto text-[0.625rem] lg:text-[0.8125rem] font-weight-medium lg:font-weight-regular leading-[normal]`,children:e.title}),l.jsx(`p`,{className:`text-primary text-center font-family-lato text-base lg:text-[1.5625rem] font-weight-semi-bold leading-[normal] tracking-[-0.0025rem]`,children:l.jsx(i,{description:e.description})})]},t))}),s&&l.jsx(r,{className:`absolute top-[4.5rem] right-0`,imageDimension:v,src:s.url}),o&&l.jsx(r,{className:`absolute top-[10rem] left-[0rem] h-[42px] w-[37px]`,src:o.url})]})]})]}),l.jsx(`style`,{jsx:!0,children:`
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
      `})]})},y=({title:e,subTitle:t,description:n,disclaimer:r,button:i,image:o,mobileImage:u,descriptionList:d,imageDimension:f,form:p,dataConfig:m,savingPopupImage:h,termPopupImage:g,termPopupBackground:y,savingPopupBackground:b,popupTimer:x,newPopupType:S,slug:w,onClose:T,specificCountryCodeValidations:E})=>{let D=c.useContext(C)||T||(()=>{}),O=()=>{i?.buttonLink&&i?.buttonLink!==`#`&&window.open(i?.buttonLink,`_blank`),D()},k=S?.toLowerCase()?.trim()||`health`,A={health:_,investment:v}[k]||_;return l.jsxs(l.Fragment,{children:[l.jsx(`div`,{className:`fixed inset-0 bg-black bg-opacity-50 z-[998] opacity-[0.3]`,style:{backdropFilter:`blur(4px)`}}),l.jsx(`div`,{className:`modal-container-popup lg:w-[100%] w-[93%] fixed inset-0 z-[999] flex items-center justify-center mx-auto my-0 overflow-x-hidden overflow-y-auto`,children:l.jsx(`div`,{className:`modal-content modal-container-wrapper w-full h-auto relative`,onClick:e=>e.stopPropagation(),children:l.jsxs(`div`,{className:`modal-content-header shadow-lg mx-auto rounded-3xl bg-white relative flex flex-col lg:flex-row lg:gap-[2rem]`,children:[l.jsx(`div`,{tabIndex:0,className:`new-investment-popup-close tabfocus absolute z-[999999] right-3 lg:right-4 top-3 lg:top-3.5 flex justify-center items-center w-fit lg:w-6 h-fit lg:h-6 cursor-pointer`,onClick:O,onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),O())},role:`button`,"aria-label":`Close popup`,children:l.jsx(a,{type:`close-popup`})}),l.jsx(`div`,{className:`relative lg:max-w-[18.6875rem] w-full`,children:A&&l.jsx(A,{title:e,subTitle:t,description:n,disclaimer:r,button:i,image:o,mobileImage:u,descriptionList:d,imageDimension:f,form:p,dataConfig:m,savingPopupImage:h,termPopupImage:g,termPopupBackground:y,savingPopupBackground:b,popupTimer:x})}),l.jsx(`div`,{className:`form px-3 pb-6 lg:py-[1.5rem] lg:pl-0 lg:pr-[3rem] ${k===`term`?`lg:ml-8`:``} ${k===`life`?`lg:pl-[23px] lg:pr-[61px] lg:max-w-[505px] lg:w-fit`:``}`,children:l.jsx(s,{form:p,dataConfig:m,slug:w,isPopup:!0,specificCountryCodeValidations:E})})]})})}),l.jsx(`style`,{children:`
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
      `})]})},b=({popUpData:e,onClose:t,dataConfig:n,slug:r,specificCountryCodeValidations:i})=>{let a=e?.attributes||{};return l.jsx(y,{title:a.title,subTitle:a.subTitle,description:a.description,disclaimer:a.disclaimer,button:a.button,image:a.image,mobileImage:a.mobileImage,descriptionList:a.descriptionList,imageDimension:a.imageDimension,form:a.form,dataConfig:n,savingPopupImage:a.savingPopupImage,termPopupImage:a.termPopupImage,termPopupBackground:a.termPopupBackground,savingPopupBackground:a.savingPopupBackground,popupTimer:a.popupTimer,newPopupType:a.newPopupType,slug:r,onClose:t,specificCountryCodeValidations:i})},x=({popUpData:e,onClose:t,dataConfig:n,slug:r,specificCountryCodeValidations:i})=>{let a=e?.attributes||{};return l.jsx(y,{title:a.title,subTitle:a.subTitle,description:a.description,disclaimer:a.disclaimer,button:a.button,image:a.image,mobileImage:a.mobileImage,descriptionList:a.descriptionList,imageDimension:a.imageDimension,form:a.form,dataConfig:n,savingPopupImage:a.savingPopupImage,termPopupImage:a.termPopupImage,termPopupBackground:a.termPopupBackground,savingPopupBackground:a.savingPopupBackground,popupTimer:a.popupTimer,newPopupType:a.newPopupType,slug:r,onClose:t,specificCountryCodeValidations:i})},S=({popUpData:e,onClose:t,dataConfig:n,slug:r,layoutName:i,specificCountryCodeValidations:a})=>{let o=e?.attributes||{};return l.jsx(y,{title:o.title,subTitle:o.subTitle,description:o.description,disclaimer:o.disclaimer,button:o.button,image:o.image,mobileImage:o.mobileImage,descriptionList:o.descriptionList,imageDimension:o.imageDimension,form:o.form,dataConfig:n,savingPopupImage:o.savingPopupImage,termPopupImage:o.termPopupImage,termPopupBackground:o.termPopupBackground,savingPopupBackground:o.savingPopupBackground,popupTimer:o.popupTimer,newPopupType:o.newPopupType,slug:r,onClose:t,specificCountryCodeValidations:a})},C=c.createContext(null),w=({popUps:e,slug:t,dataConfig:n,specificCountryCodeValidations:r})=>{let[i,a]=c.useState(null),[o,s]=c.useState(!1),u=c.useRef(null),d=c.useRef(!1),f=c.useRef(!1),p=c.useRef(new Set),m=c.useRef(new Set),h=c.useRef(!1),g=c.useRef(null),_=c.useRef(0),v=c.useRef(Date.now()),y=typeof window<`u`&&window.innerWidth<768,w=c.useCallback(()=>{i&&m.current.add(i),h.current=!0,a(null),d.current=!1,f.current=!0,u.current&&=(clearTimeout(u.current),null),typeof window<`u`&&(document.body.style.overflow=``,document.body.style.position=``,document.body.style.top=``,document.body.style.width=``,window.scrollTo(0,_.current))},[i]);c.useEffect(()=>{if(typeof window>`u`||new URLSearchParams(window.location.search).get(`source`)===`CA`)return;let e=localStorage.getItem(`cwylLeadPage`);if(e&&t===`/`)try{if(JSON.parse(e)?.equoteNumber)return}catch(e){console.error(`Error parsing cwylLeadPage:`,e)}s(!0)},[t]);let T=c.useCallback((e,t)=>e?e.find(e=>y&&e.attributes.mobileViewType===t||e.attributes.type===t):null,[y]),E=c.useCallback((e,t)=>e?e.find(e=>e.attributes.name===t):null,[]),D=c.useCallback(e=>{if(h.current||m.current.has(e))return;u.current&&clearTimeout(u.current);let t=()=>{if(h.current||m.current.has(e)||d.current)return;let n=document.getElementById(`certificate-image-modal`),r=document.getElementById(`forceUpdateOnIOS`);if(n||r)return;let i=Date.now()-v.current;if(i<7e3){let e=7e3-i+100;u.current=setTimeout(t,e);return}let o=document.activeElement;o&&(o.tagName===`INPUT`||o.tagName===`TEXTAREA`||o.tagName===`SELECT`||o.getAttribute(`contenteditable`)===`true`)?u.current=setTimeout(t,7e3):(_.current=window.scrollY||window.pageYOffset,document.body.style.overflow=`hidden`,document.body.style.position=`fixed`,document.body.style.top=`-${_.current}px`,document.body.style.width=`100%`,a(e),d.current=!0,p.current.add(e))};u.current=setTimeout(t,7e3)},[]),O=c.useCallback(()=>{if(v.current=Date.now(),h.current)return;let t=document.getElementById(`certificate-image-modal`),n=document.getElementById(`forceUpdateOnIOS`);if(t||n||y&&d.current)return;if(u.current&&=(clearTimeout(u.current),null),y){let e=document.activeElement;if(e&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`||e.tagName===`SELECT`||e.getAttribute(`contenteditable`)===`true`))return}let r=window.location.pathname===`/corp-static-old`?`nfoIntentPopup`:`idleIntentPopup`,i=T(e?.data||[],r);if(!i)return;let a=i.attributes.name;if(m.current.has(a))return;let o=p.current.has(`exit-intent-popup`),s=p.current.has(`instant-popup`);d.current||o||s||D(a)},[y,e,T,D]),k=c.useCallback(()=>{if(h.current)return;let t=document.getElementById(`certificate-image-modal`),n=document.getElementById(`forceUpdateOnIOS`);if(!(t||n)&&!f.current){if(y){let t=T(e?.data||[],`idleIntentPopup`);if(t){let e=t.attributes.name;if(m.current.has(e))return;D(e)}}else{let t=T(e?.data||[],`exitIntentPopup`);if(t){let e=t.attributes.name;if(m.current.has(e))return;_.current=window.scrollY||window.pageYOffset,document.body.style.overflow=`hidden`,document.body.style.position=`fixed`,document.body.style.top=`-${_.current}px`,document.body.style.width=`100%`,a(e),p.current.add(e)}}u.current&&clearTimeout(u.current),f.current=!0}},[y,e,T,D]),A=c.useCallback(e=>{let t=e.relatedTarget;(!t||t.nodeName===`HTML`)&&e.clientY<=10&&k()},[k]),j=c.useCallback(e=>{if(v.current=Date.now(),e.key===`Escape`&&w(),e.key===`Tab`&&g.current){let t=g.current.querySelectorAll(`button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])`),n=t[0],r=t[t.length-1];e.shiftKey?document.activeElement===n&&(e.preventDefault(),r?.focus()):document.activeElement===r&&(e.preventDefault(),n?.focus())}u.current&&=(clearTimeout(u.current),null),O()},[w,O]);if(c.useEffect(()=>{if(!o||!e?.data?.length)return;O();let t={click:O,scroll:O,wheel:O,mousemove:O,touchstart:O,touchmove:O,input:O,focusin:O,keydown:j,mouseout:A,visibilitychange:()=>{document.visibilityState===`visible`&&(v.current=Date.now(),k())}};return window.addEventListener(`click`,t.click,{passive:!0}),window.addEventListener(`scroll`,t.scroll,{passive:!0}),window.addEventListener(`wheel`,t.wheel,{passive:!0}),window.addEventListener(`mousemove`,t.mousemove,{passive:!0}),window.addEventListener(`touchstart`,t.touchstart,{passive:!0}),window.addEventListener(`touchmove`,t.touchmove,{passive:!0}),window.addEventListener(`input`,t.input,{passive:!0}),window.addEventListener(`focusin`,t.focusin,{passive:!0}),window.addEventListener(`keydown`,t.keydown),document.addEventListener(`mouseout`,t.mouseout),document.addEventListener(`visibilitychange`,t.visibilitychange),()=>{u.current&&clearTimeout(u.current),window.removeEventListener(`click`,t.click),window.removeEventListener(`scroll`,t.scroll),window.removeEventListener(`wheel`,t.wheel),window.removeEventListener(`mousemove`,t.mousemove),window.removeEventListener(`touchstart`,t.touchstart),window.removeEventListener(`touchmove`,t.touchmove),window.removeEventListener(`input`,t.input),window.removeEventListener(`focusin`,t.focusin),window.removeEventListener(`keydown`,t.keydown),document.removeEventListener(`mouseout`,t.mouseout),document.removeEventListener(`visibilitychange`,t.visibilitychange)}},[o,e,O,j,A,k]),c.useEffect(()=>{i&&g.current&&requestAnimationFrame(()=>{g.current?.focus()})},[i]),c.useEffect(()=>{if(!o||!e?.data?.length||h.current)return;let t=T(e.data,`instantPopup`);if(t){let e=t.attributes.name;m.current.has(e)||(_.current=window.scrollY||window.pageYOffset,document.body.style.overflow=`hidden`,document.body.style.position=`fixed`,document.body.style.top=`-${_.current}px`,document.body.style.width=`100%`,a(e),p.current.add(e))}},[o,e,T]),!o||!e?.data?.length||!i)return null;let M=E(e.data,i);if(!M)return null;let N=M.attributes.type,P=M.attributes.layout?.layoutType?.name,F={exitIntentPopup:b,idleIntentPopup:x,instantPopup:S,nfoIntentPopup:x}[N];return F?l.jsx(C.Provider,{value:w,children:l.jsx(`div`,{ref:g,tabIndex:-1,style:{outline:`none`},children:l.jsx(F,{popUpData:M,onClose:w,dataConfig:n,slug:t,layoutName:P,specificCountryCodeValidations:r})})}):null};export{C as PopupCloseContext,w as default};