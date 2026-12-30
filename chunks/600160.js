i.d(e, { Y: () => j, A: () => w });
var s = i(477900),
    o = i(582128),
    n = i(503698),
    r = i.n(n),
    l = i(284009),
    a = i.n(l),
    p = i(621466),
    c = i(855986),
    u = i(939249),
    d = i(186111),
    h = i(531685),
    f = i(43105),
    g = i(129230),
    I = i(652215),
    m = i(146587);
function A(t) {
    let {
            tutorialId: e,
            targetElementRef: i,
            position: n,
            graphicSrc: r,
            title: l,
            body: a,
            onClose: p,
            onComplete: c,
        } = t,
        u = o.useRef(!1);
    o.useEffect(
        () => (
            g.default.track(I.HAw.SHOW_TUTORIAL, { tutorial: e }),
            () => {
                g.default.track(I.HAw.CLOSE_TUTORIAL, { tutorial: e, acknowledged: u.current });
            }
        ),
        [e],
    );
    let d = o.useCallback(() => {
        ((u.current = !0), p(), c());
    }, [p, c]);
    return (0, s.jsx)(f.A, {
        targetElementRef: i,
        shouldShow: !0,
        position: n,
        graphic: { type: "image", src: r },
        title: l,
        body: a,
        actions: [{ text: m.intl.string(m.t["+IrDzN"]), variant: "primary", onClick: d }],
        onRequestClose: p,
    });
}
function T(t) {
    let { children: e, ...i } = t,
        [n, r] = o.useState(!1),
        l = o.useCallback(() => r((t) => !t), []),
        a = o.useCallback(() => r(!1), []);
    return (0, s.jsxs)(s.Fragment, {
        children: [e({ onClick: l, "aria-expanded": n }, n), n && (0, s.jsx)(A, { ...i, onClose: a })],
    });
}
var y = i(787541),
    x = i(244083);
let S = Object.freeze({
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
var O = i(241541),
    C = i(851230);
function b() {
    return (0, s.jsx)(s.Fragment, {
        children: m.intl.format(m.t.ymkBti, {
            shareIcon: m.intl.string(m.t.VINpSK),
            shareIconHook: () => (0, s.jsx)(O.GroupPlusIcon, { className: C.Kk }, "icon"),
        }),
    });
}
var R = i(179913),
    v = i(71393),
    E = i(967198),
    N = i(303634);
let D = {
    "voice-conversations": function (t) {
        return (0, s.jsx)(T, {
            ...t,
            graphicSrc:
                "https://cdn.discordapp.com/assets/content/2fbf80a634ec810152549bc64cc498329014001bf81341a6fd08ca73f0370316.svg",
            title: m.intl.string(m.t.w5HAll),
            body: m.intl.string(m.t.Ww4hhq),
        });
    },
    "writing-messages": function (t) {
        let e = (0, c.bG)([v.A, E.A], () => v.A.getGuild(E.A.getGuildId()))?.name;
        return (0, s.jsx)(T, {
            ...t,
            graphicSrc:
                "https://cdn.discordapp.com/assets/content/bdb4aa801d39492170cf3db05e482b46af127a4a87ba006b661eb376daeaee04.svg",
            title: m.intl.string(m.t.nkP0ly),
            body: [m.intl.format(m.t.oQuG3K, { serverName: e })],
        });
    },
    "organize-by-topic": function (t) {
        return (0, s.jsx)(T, {
            ...t,
            graphicSrc:
                "https://cdn.discordapp.com/assets/content/5d2fe3296aafdf78f5a3c44a803c714f1c90e3b0d6d1c7290aa5fdf2e79831e3.svg",
            title: m.intl.string(m.t["j/5+IX"]),
            body: m.intl.string(m.t.mufH2P),
        });
    },
};
class j extends o.PureComponent {
    state = { offsetX: null, offsetY: null };
    contentRef = o.createRef();
    componentDidMount() {
        this.updateCache();
    }
    componentDidUpdate(t) {
        let {
            tutorialId: e,
            origin: { x: i, y: s },
            targetWidth: o,
            targetHeight: n,
            position: r,
            offset: l,
        } = t;
        (this.props.tutorialId !== e ||
            this.props.origin.x !== i ||
            this.props.origin.y !== s ||
            this.props.targetWidth !== o ||
            this.props.targetHeight !== n ||
            this.props.position !== r ||
            this.props.offset.x !== l.x ||
            this.props.offset.y !== l.y) &&
            this.updateCache();
    }
    updateCache() {
        let t = this.contentRef.current;
        if (null == t || !(0, p.vq)(t, HTMLElement)) return;
        let { offsetWidth: e, offsetHeight: i } = t,
            s = { offsetX: (this.props.targetWidth - e) / 2, offsetY: (this.props.targetHeight - i) / 2 };
        switch (this.props.position) {
            case "left":
                s.offsetX = -e;
                break;
            case "right":
                s.offsetX = this.props.targetWidth;
                break;
            case "bottom":
                s.offsetY = this.props.targetHeight;
                break;
            default:
                s.offsetY = -i;
        }
        ((s.offsetX += this.props.offset.x ?? 0), (s.offsetY += this.props.offset.y ?? 0), this.setState(s));
    }
    handleSkipTips() {
        y.n7();
    }
    handleDismiss = () => {
        y.X8(this.props.tutorialId);
    };
    getTutorialPopoutText() {
        let t,
            { tutorialId: e } = this.props;
        return {
            title: (t =
                {
                    WHOS_ONLINE: { title: m.intl.string(m.t.l2nSoI), body: m.intl.format(m.t.y6tbBB, {}) },
                    INSTANT_INVITE: { title: m.intl.string(m.t.XcehY3), body: (0, s.jsx)(b, {}) },
                    SERVER_SETTINGS: { title: m.intl.string(m.t.wc8wi5), body: m.intl.format(m.t.mIfDhc, {}) },
                    DIRECT_MESSAGES: { title: m.intl.string(m.t.V07x5y), body: m.intl.format(m.t.GEBBey, {}) },
                    CREATE_MORE_SERVERS: { title: m.intl.string(m.t["50FORo"]), body: m.intl.format(m.t.zVL4qa, {}) },
                    CREATE_FIRST_SERVER: { title: m.intl.string(m.t.CtOX9T), body: m.intl.format(m.t.TflqTe, {}) },
                    FRIENDS_LIST: { title: m.intl.string(m.t.Fnk9L4), body: m.intl.format(m.t.NTq0AZ, {}) },
                }[e.replace(/-/g, "_").toUpperCase()] ?? {}).title,
            body: t.body,
            isLongText: t.isLongText ?? !1,
        };
    }
    render() {
        let { tutorialId: t, autoInvert: e, focused: i, origin: o } = this.props,
            n = t in S ? S[t] : null;
        if (null == n) return null;
        let {
                media: l,
                textAlign: a,
                isLongText: p,
                highPriority: c,
                spacing: d,
                arrowAlignment: h = x.oN.TOP,
                popoutPosition: f,
            } = n,
            { offsetX: g, offsetY: I } = this.state,
            A = { left: null != g ? o.x + g : void 0, top: null != I ? o.y + I : void 0 };
        function T(t) {
            let e = i && !t;
            return { [N.bW]: e, [N.EO]: !e, [N.TX]: c };
        }
        let y = (t, e) => {
                let o;
                return (0, s.jsx)(u.D, {
                    ...t,
                    "aria-label": m.intl.string(m.t.IyCzIF),
                    className: N.q3,
                    style: A,
                    innerRef: this.contentRef,
                    children: (0, s.jsxs)("div", {
                        className: r()(N.Mp, T(e)),
                        children: [
                            ((o = i && !e),
                            !0 !== c
                                ? null
                                : (0, s.jsxs)("div", {
                                      children: [
                                          (0, s.jsx)("div", { className: r()(N.Mn, { [N.bW]: o, [N.EO]: !o }) }),
                                          (0, s.jsx)("div", { className: r()(N.sQ, { [N.bW]: o, [N.EO]: !o }) }),
                                      ],
                                  })),
                            (0, s.jsx)("div", { className: r()(N.r6, T(e)) }),
                            (0, s.jsx)("div", { className: r()(N.CY, T(e)) }),
                        ],
                    }),
                });
            },
            O = D[t];
        if (null != O)
            return (0, s.jsx)(O, {
                tutorialId: t,
                targetElementRef: this.contentRef,
                position: f,
                onComplete: this.handleDismiss,
                children: y,
            });
        let C = this.getTutorialPopoutText();
        return (0, s.jsx)(x.Ay, {
            innerRef: this.contentRef,
            position: f,
            renderMedia: l,
            textAlign: a,
            spacing: d,
            isLongText: p,
            uniqueId: t,
            autoInvert: e,
            arrowAlignment: h,
            onSkipAll: this.handleSkipTips,
            onComplete: this.handleDismiss,
            ...C,
            children: (t, e) => {
                let { isShown: i } = e;
                return y(t, i);
            },
        });
    }
}
let w =
    221552 == i.j
        ? function () {
              let {
                  indicators: t,
                  tutorialData: e,
                  windowFocused: i,
                  shouldShowAny: o,
              } = (0, c.cf)([R.A, h.A, d.A], () => ({
                  indicators: R.A.getIndicators(),
                  tutorialData: R.A.getData(),
                  shouldShowAny: R.A.shouldShowAnyIndicators() && !d.A.hasLayers(),
                  windowFocused: h.A.isFocused(),
              }));
              return o
                  ? (0, s.jsx)(s.Fragment, {
                        children: Object.entries(t).map((t) => {
                            let [o, n] = t,
                                r = e[o];
                            return (
                                a()(null != r, `Missing tutorial definition for ${o}`),
                                (0, s.jsx)(j, { tutorialId: o, tutorialDefinition: r, focused: i, ...n }, o)
                            );
                        }),
                    })
                  : null;
          }
        : null;
