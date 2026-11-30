var i = t(477900),
    l = t(582128),
    r = t(855986),
    a = t(206248),
    o = t(597770),
    s = t(406810),
    c = t(475743),
    u = t(421108),
    d = t(807098),
    f = t(412260),
    C = t(860300),
    g = t(49999),
    m = t(792996);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { onComplete: n, onCheckItOutClick: t, markAsDismissed: A, coachmarkConfig: b, children: p } = e,
                h = (0, d.T)(b?.asset),
                { enabled: I } = C.J.useConfig({ location: "GiftPromotionPopout" }),
                k = (0, r.bG)([f.A], () => f.A.getGiftPromotion()),
                T = (0, u.dA)(k?.endDate),
                N = null != T,
                j = (0, c.Ay)(N),
                x = l.useRef(null);
            l.useEffect(() => {
                !0 !== j || N || (n(), A(g.i.AUTO_DISMISS));
            }, [j, N, n, A]);
            let _ = {
                text: m.intl.string(m.t.Ve9Ge6),
                icon: o.GiftIcon,
                onClick: () => {
                    (t(), n(), A(g.i.TAKE_ACTION));
                },
            };
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)("div", { ref: x, children: p }),
                    (0, i.jsx)(a.H, {
                        targetElementRef: x,
                        shouldShow: !0,
                        disableMediaViewer: !0,
                        position: "top",
                        align: "center",
                        title: b?.header ?? "",
                        body: b?.body ?? "",
                        assetUrl: h ?? "",
                        badge:
                            I && null != T
                                ? { type: { text: T.toUpperCase() }, variant: "primary", icon: s.ClockIcon }
                                : void 0,
                        action: _,
                        caretConfig: { align: "center" },
                        onRequestClose: function () {
                            (n(), A(g.i.USER_DISMISS));
                        },
                    }),
                ],
            });
        },
    },
);
