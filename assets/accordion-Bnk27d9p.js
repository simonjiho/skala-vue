import{A as e,C as t,Ct as n,Et as r,M as i,N as a,O as o,P as s,U as c,W as l,c as u,d,g as f,i as p,j as m,l as h,u as g}from"./_plugin-vue_export-helper-CvF0aN54.js";import{d as _,g as v,o as y}from"./message-CKaftOi2.js";import{J as b,L as x,i as S,n as C,q as w,w as T}from"./RevealSection-DHcjeLPF.js";import{n as E,t as D}from"./chevrondown-CaqXukst.js";import{n as O}from"./tag-KwYNv2TN.js";var k=S.extend({name:`accordioncontent`,classes:{root:`p-accordioncontent`,contentWrapper:`p-accordioncontent-wrapper`,content:`p-accordioncontent-content`}}),A={name:`AccordionContent`,extends:{name:`BaseAccordionContent`,extends:C,props:{as:{type:[String,Object],default:`DIV`},asChild:{type:Boolean,default:!1}},style:k,provide:function(){return{$pcAccordionContent:this,$parentInstance:this}}},inheritAttrs:!1,inject:[`$pcAccordion`,`$pcAccordionPanel`],computed:{id:function(){return`${this.$pcAccordion.$id}_accordioncontent_${this.$pcAccordionPanel.value}`},ariaLabelledby:function(){return`${this.$pcAccordion.$id}_accordionheader_${this.$pcAccordionPanel.value}`},attrs:function(){return t(this.a11yAttrs,this.ptmi(`root`,this.ptParams))},a11yAttrs:function(){return{id:this.id,role:`region`,"aria-labelledby":this.ariaLabelledby,"data-pc-name":`accordioncontent`,"data-p-active":this.$pcAccordionPanel.active}},ptParams:function(){return{context:{active:this.$pcAccordionPanel.active}}}}};function j(e,r,i,a,d,f){return e.asChild?m(e.$slots,`default`,{key:1,class:n(e.cx(`root`)),active:f.$pcAccordionPanel.active,a11yAttrs:f.a11yAttrs}):(o(),h(_,t({key:0,name:`p-collapsible`},e.ptm(`transition`,f.ptParams)),{default:c(function(){return[!f.$pcAccordion.lazy||f.$pcAccordionPanel.active?l((o(),h(s(e.as),t({key:0,class:e.cx(`root`)},f.attrs),{default:c(function(){return[u(`div`,t({class:e.cx(`contentWrapper`)},e.ptm(`contentWrapper`,f.ptParams)),[u(`div`,t({class:e.cx(`content`)},e.ptm(`content`,f.ptParams)),[m(e.$slots,`default`)],16)],16)]}),_:3},16,[`class`])),[[v,f.$pcAccordion.lazy?!0:f.$pcAccordionPanel.active]]):g(``,!0)]}),_:3},16))}A.render=j;var M=S.extend({name:`accordionheader`,classes:{root:`p-accordionheader`,toggleicon:`p-accordionheader-toggle-icon`}}),N={name:`AccordionHeader`,extends:{name:`BaseAccordionHeader`,extends:C,props:{as:{type:[String,Object],default:`BUTTON`},asChild:{type:Boolean,default:!1}},style:M,provide:function(){return{$pcAccordionHeader:this,$parentInstance:this}}},inheritAttrs:!1,inject:[`$pcAccordion`,`$pcAccordionPanel`],methods:{onFocus:function(){this.$pcAccordion.selectOnFocus&&this.changeActiveValue()},onClick:function(){!this.$pcAccordion.selectOnFocus&&this.changeActiveValue()},onKeydown:function(e){switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Enter`:case`NumpadEnter`:case`Space`:this.onEnterKey(e)}},onArrowDownKey:function(e){var t=this.findNextPanel(this.findPanel(e.currentTarget));t?this.changeFocusedPanel(e,t):this.onHomeKey(e),e.preventDefault()},onArrowUpKey:function(e){var t=this.findPrevPanel(this.findPanel(e.currentTarget));t?this.changeFocusedPanel(e,t):this.onEndKey(e),e.preventDefault()},onHomeKey:function(e){var t=this.findFirstPanel();this.changeFocusedPanel(e,t),e.preventDefault()},onEndKey:function(e){var t=this.findLastPanel();this.changeFocusedPanel(e,t),e.preventDefault()},onEnterKey:function(e){this.changeActiveValue(),e.preventDefault()},findPanel:function(e){return e?.closest(`[data-pc-name="accordionpanel"]`)},findHeader:function(e){return w(e,`[data-pc-name="accordionheader"]`)},findNextPanel:function(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1]?e:e.nextElementSibling;return t?T(t,`data-p-disabled`)?this.findNextPanel(t):this.findHeader(t):null},findPrevPanel:function(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1]?e:e.previousElementSibling;return t?T(t,`data-p-disabled`)?this.findPrevPanel(t):this.findHeader(t):null},findFirstPanel:function(){return this.findNextPanel(this.$pcAccordion.$el.firstElementChild,!0)},findLastPanel:function(){return this.findPrevPanel(this.$pcAccordion.$el.lastElementChild,!0)},changeActiveValue:function(){this.$pcAccordion.updateValue(this.$pcAccordionPanel.value)},changeFocusedPanel:function(e,t){x(this.findHeader(t))}},computed:{id:function(){return`${this.$pcAccordion.$id}_accordionheader_${this.$pcAccordionPanel.value}`},ariaControls:function(){return`${this.$pcAccordion.$id}_accordioncontent_${this.$pcAccordionPanel.value}`},attrs:function(){return t(this.asAttrs,this.a11yAttrs,this.ptmi(`root`,this.ptParams))},asAttrs:function(){return this.as===`BUTTON`?{type:`button`,disabled:this.$pcAccordionPanel.disabled}:void 0},a11yAttrs:function(){return{id:this.id,tabindex:this.$pcAccordion.tabindex,"aria-expanded":this.$pcAccordionPanel.active,"aria-controls":this.ariaControls,"data-pc-name":`accordionheader`,"data-p-disabled":this.$pcAccordionPanel.disabled,"data-p-active":this.$pcAccordionPanel.active,onFocus:this.onFocus,onKeydown:this.onKeydown}},ptParams:function(){return{context:{active:this.$pcAccordionPanel.active}}},dataP:function(){return b({active:this.$pcAccordionPanel.active})}},components:{ChevronUpIcon:O,ChevronDownIcon:D},directives:{ripple:y}};function P(e,r,i,u,d,f){var p=a(`ripple`);return e.asChild?m(e.$slots,`default`,{key:1,class:n(e.cx(`root`)),active:f.$pcAccordionPanel.active,a11yAttrs:f.a11yAttrs,onClick:f.onClick}):l((o(),h(s(e.as),t({key:0,"data-p":f.dataP,class:e.cx(`root`),onClick:f.onClick},f.attrs),{default:c(function(){return[m(e.$slots,`default`,{active:f.$pcAccordionPanel.active}),m(e.$slots,`toggleicon`,{active:f.$pcAccordionPanel.active,class:n(e.cx(`toggleicon`))},function(){return[f.$pcAccordionPanel.active?(o(),h(s(f.$pcAccordion.$slots.collapseicon?f.$pcAccordion.$slots.collapseicon:f.$pcAccordion.collapseIcon?`span`:`ChevronUpIcon`),t({key:0,class:[f.$pcAccordion.collapseIcon,e.cx(`toggleicon`)],"aria-hidden":`true`},e.ptm(`toggleicon`,f.ptParams)),null,16,[`class`])):(o(),h(s(f.$pcAccordion.$slots.expandicon?f.$pcAccordion.$slots.expandicon:f.$pcAccordion.expandIcon?`span`:`ChevronDownIcon`),t({key:1,class:[f.$pcAccordion.expandIcon,e.cx(`toggleicon`)],"aria-hidden":`true`},e.ptm(`toggleicon`,f.ptParams)),null,16,[`class`]))]})]}),_:3},16,[`data-p`,`class`,`onClick`])),[[p]])}N.render=P;var F=S.extend({name:`accordionpanel`,classes:{root:function(e){var t=e.instance,n=e.props;return[`p-accordionpanel`,{"p-accordionpanel-active":t.active,"p-disabled":n.disabled}]}}}),I={name:`AccordionPanel`,extends:{name:`BaseAccordionPanel`,extends:C,props:{value:{type:[String,Number],default:void 0},disabled:{type:Boolean,default:!1},as:{type:[String,Object],default:`DIV`},asChild:{type:Boolean,default:!1}},style:F,provide:function(){return{$pcAccordionPanel:this,$parentInstance:this}}},inheritAttrs:!1,inject:[`$pcAccordion`],computed:{active:function(){return this.$pcAccordion.isItemActive(this.value)},attrs:function(){return t(this.a11yAttrs,this.ptmi(`root`,this.ptParams))},a11yAttrs:function(){return{"data-pc-name":`accordionpanel`,"data-p-disabled":this.disabled,"data-p-active":this.active}},ptParams:function(){return{context:{active:this.active}}}}};function L(e,r,i,a,l,u){return e.asChild?m(e.$slots,`default`,{key:1,class:n(e.cx(`root`)),active:u.active,a11yAttrs:u.a11yAttrs}):(o(),h(s(e.as),t({key:0,class:e.cx(`root`)},u.attrs),{default:c(function(){return[m(e.$slots,`default`)]}),_:3},16,[`class`]))}I.render=L;var R=S.extend({name:`accordion`,style:`
    .p-accordionpanel {
        display: flex;
        flex-direction: column;
        border-style: solid;
        border-width: dt('accordion.panel.border.width');
        border-color: dt('accordion.panel.border.color');
    }

    .p-accordionheader {
        all: unset;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: dt('accordion.header.padding');
        color: dt('accordion.header.color');
        background: dt('accordion.header.background');
        border-style: solid;
        border-width: dt('accordion.header.border.width');
        border-color: dt('accordion.header.border.color');
        font-weight: dt('accordion.header.font.weight');
        border-radius: dt('accordion.header.border.radius');
        transition:
            background dt('accordion.transition.duration'),
            color dt('accordion.transition.duration'),
            outline-color dt('accordion.transition.duration'),
            box-shadow dt('accordion.transition.duration');
        outline-color: transparent;
    }

    .p-accordionpanel:first-child > .p-accordionheader {
        border-width: dt('accordion.header.first.border.width');
        border-start-start-radius: dt('accordion.header.first.top.border.radius');
        border-start-end-radius: dt('accordion.header.first.top.border.radius');
    }

    .p-accordionpanel:last-child > .p-accordionheader {
        border-end-start-radius: dt('accordion.header.last.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.bottom.border.radius');
    }

    .p-accordionpanel:last-child.p-accordionpanel-active > .p-accordionheader {
        border-end-start-radius: dt('accordion.header.last.active.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.active.bottom.border.radius');
    }

    .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.color');
    }

    .p-accordionpanel:not(.p-disabled) .p-accordionheader:focus-visible {
        box-shadow: dt('accordion.header.focus.ring.shadow');
        outline: dt('accordion.header.focus.ring.width') dt('accordion.header.focus.ring.style') dt('accordion.header.focus.ring.color');
        outline-offset: dt('accordion.header.focus.ring.offset');
    }

    .p-accordionpanel:not(.p-accordionpanel-active):not(.p-disabled) > .p-accordionheader:hover {
        background: dt('accordion.header.hover.background');
        color: dt('accordion.header.hover.color');
    }

    .p-accordionpanel:not(.p-accordionpanel-active):not(.p-disabled) .p-accordionheader:hover .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.hover.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader {
        background: dt('accordion.header.active.background');
        color: dt('accordion.header.active.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader:hover {
        background: dt('accordion.header.active.hover.background');
        color: dt('accordion.header.active.hover.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader:hover .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.hover.color');
    }

    .p-accordioncontent {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-accordioncontent-wrapper {
        min-height: 0;
    }

    .p-accordioncontent-content {
        border-style: solid;
        border-width: dt('accordion.content.border.width');
        border-color: dt('accordion.content.border.color');
        background-color: dt('accordion.content.background');
        color: dt('accordion.content.color');
        padding: dt('accordion.content.padding');
    }
`,classes:{root:`p-accordion p-component`}}),z={name:`Accordion`,extends:{name:`BaseAccordion`,extends:C,props:{value:{type:[String,Number,Array],default:void 0},multiple:{type:Boolean,default:!1},lazy:{type:Boolean,default:!1},tabindex:{type:Number,default:0},selectOnFocus:{type:Boolean,default:!1},expandIcon:{type:String,default:void 0},collapseIcon:{type:String,default:void 0},activeIndex:{type:[Number,Array],default:null}},style:R,provide:function(){return{$pcAccordion:this,$parentInstance:this}}},inheritAttrs:!1,emits:[`update:value`,`update:activeIndex`,`tab-open`,`tab-close`,`tab-click`],data:function(){return{d_value:this.value}},watch:{value:function(e){this.d_value=e},activeIndex:{immediate:!0,handler:function(e){this.hasAccordionTab&&(this.d_value=this.multiple?e?.map(String):e?.toString())}}},methods:{isItemActive:function(e){return this.multiple?this.d_value?.includes(e):this.d_value===e},updateValue:function(e){var t=this.isItemActive(e);this.multiple?t?this.d_value=this.d_value.filter(function(t){return t!==e}):this.d_value?this.d_value.push(e):this.d_value=[e]:this.d_value=t?null:e,this.$emit(`update:value`,this.d_value),this.$emit(`update:activeIndex`,this.multiple?this.d_value?.map(Number):Number(this.d_value)),this.$emit(t?`tab-close`:`tab-open`,{originalEvent:void 0,index:Number(e)})},isAccordionTab:function(e){return e.type.name===`AccordionTab`},getTabProp:function(e,t){return e.props?e.props[t]:void 0},getKey:function(e,t){return this.getTabProp(e,`header`)||t},getHeaderPT:function(e,n){var r=this;return{root:t({onClick:function(e){return r.onTabClick(e,n)}},this.getTabProp(e,`headerProps`),this.getTabPT(e,`header`,n)),toggleicon:t(this.getTabProp(e,`headeractionprops`),this.getTabPT(e,`headeraction`,n))}},getContentPT:function(e,n){return{root:t(this.getTabProp(e,`contentProps`),this.getTabPT(e,`toggleablecontent`,n)),transition:this.getTabPT(e,`transition`,n),content:this.getTabPT(e,`content`,n)}},getTabPT:function(e,n,r){var i=this.tabs.length,a={props:e.props||{},parent:{instance:this,props:this.$props,state:this.$data},context:{index:r,count:i,first:r===0,last:r===i-1,active:this.isItemActive(`${r}`)}};return t(this.ptm(`accordiontab.${n}`,a),this.ptmo(this.getTabProp(e,`pt`),n,a))},onTabClick:function(e,t){this.$emit(`tab-click`,{originalEvent:e,index:t})}},computed:{tabs:function(){var e=this;return this.$slots.default().reduce(function(t,n){return e.isAccordionTab(n)?t.push(n):n.children&&n.children instanceof Array&&n.children.forEach(function(n){e.isAccordionTab(n)&&t.push(n)}),t},[])},hasAccordionTab:function(){return this.tabs.length}},components:{AccordionPanel:I,AccordionHeader:N,AccordionContent:A,ChevronUpIcon:O,ChevronRightIcon:E}};function B(a,l,u,_,v,y){var b=i(`AccordionHeader`),x=i(`AccordionContent`),S=i(`AccordionPanel`);return o(),d(`div`,t({class:a.cx(`root`)},a.ptmi(`root`)),[y.hasAccordionTab?(o(!0),d(p,{key:0},e(y.tabs,function(e,i){return o(),h(S,{key:y.getKey(e,i),value:`${i}`,pt:{root:y.getTabPT(e,`root`,i)},disabled:y.getTabProp(e,`disabled`)},{default:c(function(){return[f(b,{class:n(y.getTabProp(e,`headerClass`)),pt:y.getHeaderPT(e,i)},{toggleicon:c(function(n){return[n.active?(o(),h(s(a.$slots.collapseicon?a.$slots.collapseicon:a.collapseIcon?`span`:`ChevronDownIcon`),t({key:0,class:[a.collapseIcon,n.class],"aria-hidden":`true`},{ref_for:!0},y.getTabPT(e,`headericon`,i)),null,16,[`class`])):(o(),h(s(a.$slots.expandicon?a.$slots.expandicon:a.expandIcon?`span`:`ChevronUpIcon`),t({key:1,class:[a.expandIcon,n.class],"aria-hidden":`true`},{ref_for:!0},y.getTabPT(e,`headericon`,i)),null,16,[`class`]))]}),default:c(function(){return[e.children&&e.children.headericon?(o(),h(s(e.children.headericon),{key:0,isTabActive:y.isItemActive(`${i}`),active:y.isItemActive(`${i}`),index:i},null,8,[`isTabActive`,`active`,`index`])):g(``,!0),e.props&&e.props.header?(o(),d(`span`,t({key:1,ref_for:!0},y.getTabPT(e,`headertitle`,i)),r(e.props.header),17)):g(``,!0),e.children&&e.children.header?(o(),h(s(e.children.header),{key:2})):g(``,!0)]}),_:2},1032,[`class`,`pt`]),f(x,{pt:y.getContentPT(e,i)},{default:c(function(){return[(o(),h(s(e)))]}),_:2},1032,[`pt`])]}),_:2},1032,[`value`,`pt`,`disabled`])}),128)):m(a.$slots,`default`,{key:1})],16)}z.render=B;export{A as i,I as n,N as r,z as t};