var i = t(477900),
    l = t(582128),
    s = t(855986),
    r = t(954040),
    o = t(866665),
    a = t(939249),
    c = t(176781),
    u = t(834730),
    d = t(138017),
    g = t(715482),
    x = t(793574),
    p = t(253932),
    h = t(246356),
    A = t(46653),
    f = t(495867),
    C = t(977997),
    j = t(129230),
    m = t(419490),
    y = t(221501),
    b = t(887298),
    I = t(696016),
    _ = t(652215),
    S = t(984951),
    E = t(146587),
    v = t(899189);
let P = new WeakMap();
function w() {
    j.default.track(_.HAw.TOOLTIP_VIEWED, { type: "clips_in_use_chip" });
}
t.d(
    n,
    {},
    {
        A: function (e) {
            let { channelId: n } = e,
                t = l.useRef(null),
                A = l.useRef(null),
                C = p.Q$.useSetting(),
                L = (0, s.bG)([m.Ay], () => m.Ay.getClipsWarningShown(n), [n]),
                { isNoticeVisible: N, dismissNotice: R } = (function (e, n) {
                    let t = (0, s.bG)([f.A], () => f.A.getRTCConnection()),
                        i = null == t || P.get(t) !== e,
                        [r, o] = l.useState(() => n && i),
                        [a, c] = l.useState(n);
                    return (
                        n !== a && (c(n), n && i && o(!0)),
                        l.useEffect(() => {
                            if (!r) return;
                            j.default.track(_.HAw.TOOLTIP_VIEWED, { type: "clips_in_use_chip_notice" });
                            let n = f.A.getRTCConnection();
                            null != n && P.set(n, e);
                            let t = setTimeout(() => o(!1), I.Vi);
                            return () => clearTimeout(t);
                        }, [r, e]),
                        { isNoticeVisible: r, dismissNotice: l.useCallback(() => o(!1), []) }
                    );
                })(n, L),
                T = E.intl.string(C ? S.default.Q0dnKS : S.default.PaU7x6),
                k = E.intl.string(C ? S.default.j56Eyx : S.default["1PDyrY"]);
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(r.Y, {
                        targetElementRef: t,
                        position: "bottom",
                        align: "right",
                        animation: r.Y.Animation.NONE,
                        onRequestOpen: function () {
                            (j.default.track(_.HAw.OPEN_POPOUT, {
                                type: "Clips In Call Voice Menu",
                                location: x.A.CLIPS_EA_IN_CALL_CLIPS_CHIP,
                            }),
                                R());
                        },
                        renderPopout: (e) => {
                            let { closePopout: n } = e;
                            return (0, i.jsx)(h.A, { children: (0, i.jsx)(b.A, { closePopout: n }) });
                        },
                        children: (e, n) => {
                            let { isShown: l } = n;
                            return (0, i.jsx)(o.m, {
                                text: E.intl.string(E.t.DJXW3G),
                                shouldShow: !l && !N,
                                onTooltipShow: w,
                                children: (0, i.jsxs)(a.D, {
                                    ...e,
                                    onMouseEnter: () => {
                                        (e.onMouseEnter?.(), R());
                                    },
                                    innerRef: t,
                                    className: v.jw,
                                    "aria-label": T,
                                    "aria-haspopup": "menu",
                                    children: [
                                        (0, i.jsx)(c.ClipsIcon, { size: "xxs", color: "currentColor" }),
                                        (0, i.jsxs)(u.E, {
                                            variant: "body-xs/semibold",
                                            color: "none",
                                            className: v.Pf,
                                            children: [
                                                E.intl.string(S.default.Q0dnKS),
                                                !C &&
                                                    (0, i.jsxs)(i.Fragment, {
                                                        children: [
                                                            " \xb7 ",
                                                            (0, i.jsx)(u.E, {
                                                                tag: "span",
                                                                variant: "body-xs/semibold",
                                                                color: "text-muted",
                                                                children: E.intl.string(E.t.l4qZrp),
                                                            }),
                                                        ],
                                                    }),
                                            ],
                                        }),
                                        (0, i.jsx)("span", {
                                            ref: A,
                                            className: v.ai,
                                            children: l
                                                ? (0, i.jsx)(d.ChevronLargeUpIcon, {
                                                      size: "xxs",
                                                      color: "currentColor",
                                                  })
                                                : (0, i.jsx)(g.ChevronLargeDownIcon, {
                                                      size: "xxs",
                                                      color: "currentColor",
                                                  }),
                                        }),
                                    ],
                                }),
                            });
                        },
                    }),
                    (0, i.jsx)(y.A, { targetElementRef: A, shouldShow: N, text: k, onRequestClose: R }),
                ],
            });
        },
        y: function (e) {
            return (0, s.bG)(
                [f.A, A.default, C.A, m.Ay],
                () => {
                    if (null == e || f.A.getChannelId() !== e) return !1;
                    let n = A.default.getId();
                    return Object.values(C.A.getVoiceStatesForChannel(e)).some((e) => {
                        let { userId: t } = e;
                        return t !== n && m.Ay.isClipsEnabledForUser(t);
                    });
                },
                [e],
            );
        },
    },
);
