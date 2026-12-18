i.d(e, { Y: () => D, A: () => _ });
var n = i(477900),
    s = i(582128),
    o = i(503698),
    r = i.n(o),
    l = i(284009),
    a = i.n(l),
    c = i(621466),
    u = i(855986),
    p = i(939249),
    d = i(186111),
    f = i(531685),
    h = i(43105),
    g = i(129230),
    A = i(652215),
    I = i(146587);
function C(t) {
    let {
            tutorialId: e,
            targetElementRef: i,
            position: o,
            graphicSrc: r,
            title: l,
            body: a,
            onClose: c,
            onComplete: u,
        } = t,
        p = s.useRef(!1);
    s.useEffect(
        () => (
            g.default.track(A.HAw.SHOW_TUTORIAL, { tutorial: e }),
            () => {
                g.default.track(A.HAw.CLOSE_TUTORIAL, { tutorial: e, acknowledged: p.current });
            }
        ),
        [e],
    );
    let d = s.useCallback(() => {
        ((p.current = !0), c(), u());
    }, [c, u]);
    return (0, n.jsx)(h.A, {
        targetElementRef: i,
        shouldShow: !0,
        position: o,
        graphic: { type: "image", src: r },
        title: l,
        body: a,
        actions: [{ text: I.intl.string(I.t["+IrDzN"]), variant: "primary", onClick: d }],
        onRequestClose: c,
    });
}
function m(t) {
    let { children: e, ...i } = t,
        [o, r] = s.useState(!1),
        l = s.useCallback(() => r((t) => !t), []),
        a = s.useCallback(() => r(!1), []);
    return (0, n.jsxs)(n.Fragment, {
        children: [e({ onClick: l, "aria-expanded": o }, o), o && (0, n.jsx)(C, { ...i, onClose: a })],
    });
}
var T = i(787541),
    S = i(244083);
let y = Object.freeze({
    "voice-conversations": { popoutPosition: "right", highPriority: !0 },
    "writing-messages": { popoutPosition: "top", highPriority: !0 },
    "direct-messages": { popoutPosition: "right" },
    "create-first-server": { popoutPosition: "right", highPriority: !0 },
    "organize-by-topic": { popoutPosition: "right" },
    "instant-invite": { popoutPosition: "right", spacing: 24, highPriority: !0 },
    "whos-online": { spacing: 16, popoutPosition: "left" },
    "server-settings": { popoutPosition: "bottom", spacing: 10 },
    "friends-list": { spacing: 8, popoutPosition: "right" },
    "create-more-servers": { spacing: 8, popoutPosition: "right" },
});
var E = i(241541),
    N = i(851230);
function O() {
    return (0, n.jsx)(n.Fragment, {
        children: I.intl.format(I.t.ymkBti, {
            shareIcon: I.intl.string(I.t.VINpSK),
            shareIconHook: () => (0, n.jsx)(E.GroupPlusIcon, { className: N.Kk }, "icon"),
        }),
    });
}
var x = i(179913),
    v = i(71393),
    R = i(967198),
    b = i(303634);
let w = {
    "voice-conversations": function (t) {
        return (0, n.jsx)(m, {
            ...t,
            graphicSrc:
                "https://cdn.discordapp.com/assets/content/2fbf80a634ec810152549bc64cc498329014001bf81341a6fd08ca73f0370316.svg",
            title: I.intl.string(I.t.w5HAll),
            body: I.intl.string(I.t.Ww4hhq),
        });
    },
    "writing-messages": function (t) {
        let e = (0, u.bG)([v.A, R.A], () => v.A.getGuild(R.A.getGuildId()))?.name;
        return (0, n.jsx)(m, {
            ...t,
            graphicSrc:
                "https://cdn.discordapp.com/assets/content/bdb4aa801d39492170cf3db05e482b46af127a4a87ba006b661eb376daeaee04.svg",
            title: I.intl.string(I.t.nkP0ly),
            body: [I.intl.format(I.t.oQuG3K, { serverName: e })],
        });
    },
    "organize-by-topic": function (t) {
        return (0, n.jsx)(m, {
            ...t,
            graphicSrc:
                "https://cdn.discordapp.com/assets/content/5d2fe3296aafdf78f5a3c44a803c714f1c90e3b0d6d1c7290aa5fdf2e79831e3.svg",
            title: I.intl.string(I.t["j/5+IX"]),
            body: I.intl.string(I.t.mufH2P),
        });
    },
};
class D extends s.PureComponent {
    state = { offsetX: null, offsetY: null };
    contentRef = s.createRef();
    componentDidMount() {
        this.updateCache();
    }
    componentDidUpdate(t) {
        let {
            tutorialId: e,
            origin: { x: i, y: n },
            targetWidth: s,
            targetHeight: o,
            position: r,
            offset: l,
        } = t;
        (this.props.tutorialId !== e ||
            this.props.origin.x !== i ||
            this.props.origin.y !== n ||
            this.props.targetWidth !== s ||
            this.props.targetHeight !== o ||
            this.props.position !== r ||
            this.props.offset.x !== l.x ||
            this.props.offset.y !== l.y) &&
            this.updateCache();
    }
    updateCache() {
        let t = this.contentRef.current;
        if (null == t || !(0, c.vq)(t, HTMLElement)) return;
        let { offsetWidth: e, offsetHeight: i } = t,
            n = { offsetX: (this.props.targetWidth - e) / 2, offsetY: (this.props.targetHeight - i) / 2 };
        switch (this.props.position) {
            case "left":
                n.offsetX = -e;
                break;
            case "right":
                n.offsetX = this.props.targetWidth;
                break;
            case "bottom":
                n.offsetY = this.props.targetHeight;
                break;
            default:
                n.offsetY = -i;
        }
        ((n.offsetX += this.props.offset.x ?? 0), (n.offsetY += this.props.offset.y ?? 0), this.setState(n));
    }
    handleSkipTips() {
        T.n7();
    }
    handleDismiss = () => {
        T.X8(this.props.tutorialId);
    };
    getTutorialPopoutText() {
        let t,
            { tutorialId: e } = this.props;
        return {
            title: (t =
                {
                    WHOS_ONLINE: { title: I.intl.string(I.t.l2nSoI), body: I.intl.format(I.t.y6tbBB, {}) },
                    INSTANT_INVITE: { title: I.intl.string(I.t.XcehY3), body: (0, n.jsx)(O, {}) },
                    SERVER_SETTINGS: { title: I.intl.string(I.t.wc8wi5), body: I.intl.format(I.t.mIfDhc, {}) },
                    DIRECT_MESSAGES: { title: I.intl.string(I.t.V07x5y), body: I.intl.format(I.t.GEBBey, {}) },
                    CREATE_MORE_SERVERS: { title: I.intl.string(I.t["50FORo"]), body: I.intl.format(I.t.zVL4qa, {}) },
                    CREATE_FIRST_SERVER: { title: I.intl.string(I.t.CtOX9T), body: I.intl.format(I.t.TflqTe, {}) },
                    FRIENDS_LIST: { title: I.intl.string(I.t.Fnk9L4), body: I.intl.format(I.t.NTq0AZ, {}) },
                }[e.replace(/-/g, "_").toUpperCase()] ?? {}).title,
            body: t.body,
            isLongText: t.isLongText ?? !1,
        };
    }
    render() {
        let { tutorialId: t, autoInvert: e, focused: i, origin: s } = this.props,
            o = t in y ? y[t] : null;
        if (null == o) return null;
        let {
                media: l,
                textAlign: a,
                isLongText: c,
                highPriority: u,
                spacing: d,
                arrowAlignment: f = S.oN.TOP,
                popoutPosition: h,
            } = o,
            { offsetX: g, offsetY: A } = this.state,
            C = { left: null != g ? s.x + g : void 0, top: null != A ? s.y + A : void 0 };
        function m(t) {
            let e = i && !t;
            return { [b.bW]: e, [b.EO]: !e, [b.TX]: u };
        }
        let T = (t, e) => {
                let s;
                return (0, n.jsx)(p.D, {
                    ...t,
                    "aria-label": I.intl.string(I.t.IyCzIF),
                    className: b.q3,
                    style: C,
                    innerRef: this.contentRef,
                    children: (0, n.jsxs)("div", {
                        className: r()(b.Mp, m(e)),
                        children: [
                            ((s = i && !e),
                            !0 !== u
                                ? null
                                : (0, n.jsxs)("div", {
                                      children: [
                                          (0, n.jsx)("div", { className: r()(b.Mn, { [b.bW]: s, [b.EO]: !s }) }),
                                          (0, n.jsx)("div", { className: r()(b.sQ, { [b.bW]: s, [b.EO]: !s }) }),
                                      ],
                                  })),
                            (0, n.jsx)("div", { className: r()(b.r6, m(e)) }),
                            (0, n.jsx)("div", { className: r()(b.CY, m(e)) }),
                        ],
                    }),
                });
            },
            E = w[t];
        if (null != E)
            return (0, n.jsx)(E, {
                tutorialId: t,
                targetElementRef: this.contentRef,
                position: h,
                onComplete: this.handleDismiss,
                children: T,
            });
        let N = this.getTutorialPopoutText();
        return (0, n.jsx)(S.Ay, {
            innerRef: this.contentRef,
            position: h,
            renderMedia: l,
            textAlign: a,
            spacing: d,
            isLongText: c,
            uniqueId: t,
            autoInvert: e,
            arrowAlignment: f,
            onSkipAll: this.handleSkipTips,
            onComplete: this.handleDismiss,
            ...N,
            children: (t, e) => {
                let { isShown: i } = e;
                return T(t, i);
            },
        });
    }
}
let _ =
    221552 == i.j
        ? function () {
              let {
                  indicators: t,
                  tutorialData: e,
                  windowFocused: i,
                  shouldShowAny: s,
              } = (0, u.cf)([x.A, f.A, d.A], () => ({
                  indicators: x.A.getIndicators(),
                  tutorialData: x.A.getData(),
                  shouldShowAny: x.A.shouldShowAnyIndicators() && !d.A.hasLayers(),
                  windowFocused: f.A.isFocused(),
              }));
              return s
                  ? (0, n.jsx)(n.Fragment, {
                        children: Object.entries(t).map((t) => {
                            let [s, o] = t,
                                r = e[s];
                            return (
                                a()(null != r, `Missing tutorial definition for ${s}`),
                                (0, n.jsx)(D, { tutorialId: s, tutorialDefinition: r, focused: i, ...o }, s)
                            );
                        }),
                    })
                  : null;
          }
        : null;
