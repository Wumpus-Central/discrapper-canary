var l = n(477900),
    s = n(582128),
    r = n(855986),
    i = n(265872),
    a = n(866665),
    o = n(939249),
    c = n(176781),
    u = n(834730),
    d = n(138017),
    A = n(715482),
    g = n(793574),
    f = n(253932),
    h = n(246356),
    p = n(46653),
    x = n(495867),
    m = n(977997),
    C = n(129230),
    E = n(419490),
    S = n(221501),
    y = n(887298),
    j = n(696016),
    b = n(652215),
    _ = n(636107),
    v = n(146587),
    I = n(899189);
let T = new WeakMap();
function N() {
    C.default.track(b.HAw.TOOLTIP_VIEWED, { type: "clips_in_use_chip" });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channelId: t } = e,
                n = s.useRef(null),
                p = s.useRef(null),
                m = f.Q$.useSetting(),
                R = (0, r.bG)([E.Ay], () => E.Ay.getClipsWarningShown(t), [t]),
                { isNoticeVisible: L, dismissNotice: P } = (function (e, t) {
                    let n = (0, r.bG)([x.A], () => x.A.getRTCConnection()),
                        l = null == n || T.get(n) !== e,
                        [i, a] = s.useState(() => t && l),
                        [o, c] = s.useState(t);
                    return (
                        t !== o && (c(t), t && l && a(!0)),
                        s.useEffect(() => {
                            if (!i) return;
                            C.default.track(b.HAw.TOOLTIP_VIEWED, { type: "clips_in_use_chip_notice" });
                            let t = x.A.getRTCConnection();
                            null != t && T.set(t, e);
                            let n = setTimeout(() => a(!1), j.Vi);
                            return () => clearTimeout(n);
                        }, [i, e]),
                        { isNoticeVisible: i, dismissNotice: s.useCallback(() => a(!1), []) }
                    );
                })(t, R),
                k = v.intl.string(m ? _.default.Q0dnKS : _.default.PaU7x6),
                M = v.intl.string(m ? _.default.j56Eyx : _.default["1PDyrY"]);
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(i.Y, {
                        targetElementRef: n,
                        position: "bottom",
                        align: "right",
                        animation: i.Y.Animation.NONE,
                        onRequestOpen: function () {
                            (C.default.track(b.HAw.OPEN_POPOUT, {
                                type: "Clips In Call Voice Menu",
                                location: g.A.CLIPS_EA_IN_CALL_CLIPS_CHIP,
                            }),
                                P());
                        },
                        renderPopout: (e) => {
                            let { closePopout: t } = e;
                            return (0, l.jsx)(h.A, { children: (0, l.jsx)(y.A, { closePopout: t }) });
                        },
                        children: (e, t) => {
                            let { isShown: s } = t;
                            return (0, l.jsx)(a.m, {
                                text: v.intl.string(v.t.DJXW3G),
                                shouldShow: !s && !L,
                                onTooltipShow: N,
                                children: (0, l.jsxs)(o.D, {
                                    ...e,
                                    onMouseEnter: () => {
                                        (e.onMouseEnter?.(), P());
                                    },
                                    innerRef: n,
                                    className: I.jw,
                                    "aria-label": k,
                                    "aria-haspopup": "menu",
                                    children: [
                                        (0, l.jsx)(c.ClipsIcon, { size: "xxs", color: "currentColor" }),
                                        (0, l.jsxs)(u.E, {
                                            variant: "body-xs/semibold",
                                            color: "none",
                                            className: I.Pf,
                                            children: [
                                                v.intl.string(_.default.Q0dnKS),
                                                !m &&
                                                    (0, l.jsxs)(l.Fragment, {
                                                        children: [
                                                            " \xb7 ",
                                                            (0, l.jsx)(u.E, {
                                                                tag: "span",
                                                                variant: "body-xs/semibold",
                                                                color: "text-muted",
                                                                children: v.intl.string(v.t.l4qZrp),
                                                            }),
                                                        ],
                                                    }),
                                            ],
                                        }),
                                        (0, l.jsx)("span", {
                                            ref: p,
                                            className: I.ai,
                                            children: s
                                                ? (0, l.jsx)(d.ChevronLargeUpIcon, {
                                                      size: "xxs",
                                                      color: "currentColor",
                                                  })
                                                : (0, l.jsx)(A.ChevronLargeDownIcon, {
                                                      size: "xxs",
                                                      color: "currentColor",
                                                  }),
                                        }),
                                    ],
                                }),
                            });
                        },
                    }),
                    (0, l.jsx)(S.A, { targetElementRef: p, shouldShow: L, text: M, onRequestClose: P }),
                ],
            });
        },
        y: function (e) {
            return (0, r.bG)(
                [x.A, p.default, m.A, E.Ay],
                () => {
                    if (null == e || x.A.getChannelId() !== e) return !1;
                    let t = p.default.getId();
                    return Object.values(m.A.getVoiceStatesForChannel(e)).some((e) => {
                        let { userId: n } = e;
                        return n !== t && E.Ay.isClipsEnabledForUser(n);
                    });
                },
                [e],
            );
        },
    },
);
