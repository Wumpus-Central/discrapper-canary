var e = l(477900),
    n = l(582128),
    r = l(646514),
    t = l(462887),
    i = l(305866),
    c = l(834730),
    o = l(43990),
    d = l(885574),
    m = l(149468),
    u = l(413599),
    x = l(129230),
    h = l(652215),
    j = l(146587),
    f = l(548426),
    v = l(165648);
l.d(
    a,
    {},
    {
        A: function (s) {
            let {
                onClose: a,
                onConfirm: N,
                onCancel: b,
                channel: p,
                analyticsType: k,
                popoutText: y,
                animation: w,
            } = s;
            n.useEffect(() => {
                x.default.track(h.HAw.OPEN_POPOUT, { type: k, ...(0, m.dI)(p) });
            }, [k, p]);
            let C = n.useCallback(() => {
                    (N?.(), a());
                }, [N, a]),
                g = n.useCallback(() => {
                    (b?.(), a());
                }, [b, a]),
                E = n.useRef(null);
            return (
                n.useEffect(() => {
                    let s,
                        a = u.A.theme,
                        e = !1;
                    return (
                        null != w &&
                            (async () => {
                                let [{ default: n }, r] = await Promise.all([
                                    l.e(996382).then(l.t.bind(l, 883885, 23)),
                                    (0, t.M)(a) ? w.dark() : w.light(),
                                ]);
                                e ||
                                    null == E.current ||
                                    (s = n.loadAnimation({
                                        container: E.current,
                                        renderer: "svg",
                                        loop: !0,
                                        autoplay: !0,
                                        animationData: r,
                                    }));
                            })(),
                        () => {
                            ((e = !0), null != s && (s.destroy(), (s = void 0)));
                        }
                    );
                }, [w]),
                (0, e.jsx)(i.l, {
                    "aria-labelledby": "content-warning-popout-label",
                    children: (0, e.jsxs)("form", {
                        className: f.$,
                        onSubmit: C,
                        children: [
                            (0, e.jsxs)("div", {
                                className: f.rf,
                                children: [
                                    null != w && (0, e.jsx)("div", { className: f.lY, ref: E }),
                                    (0, e.jsxs)("div", {
                                        className: f.Qs,
                                        children: [
                                            (0, e.jsx)("div", { className: f.wx, children: j.intl.string(j.t.mY3Y38) }),
                                            (0, e.jsx)(c.E, {
                                                id: "content-warning-popout-label",
                                                className: v.PT,
                                                variant: "body-sm/normal",
                                                children: y.body,
                                            }),
                                            (0, e.jsxs)("div", {
                                                className: f._o,
                                                children: [
                                                    (0, e.jsxs)("div", {
                                                        className: f.UD,
                                                        children: [
                                                            (0, e.jsx)("div", {
                                                                className: f.x6,
                                                                children: (0, e.jsx)(o.$, {
                                                                    variant: "secondary",
                                                                    onClick: g,
                                                                    text: j.intl.string(j.t.fsBWmS),
                                                                }),
                                                            }),
                                                            (0, e.jsx)(c.E, {
                                                                variant: "body-xs/normal",
                                                                className: f.uK,
                                                                children: j.intl.format(j.t["0LzVPZ"], {}),
                                                            }),
                                                        ],
                                                    }),
                                                    (0, e.jsxs)("div", {
                                                        className: f.UD,
                                                        children: [
                                                            (0, e.jsx)("div", {
                                                                className: f.x6,
                                                                children: (0, e.jsx)(o.$, {
                                                                    variant: "primary",
                                                                    onClick: C,
                                                                    text: j.intl.string(j.t.KJnHq3),
                                                                    autoFocus: !0,
                                                                }),
                                                            }),
                                                            (0, e.jsx)(c.E, {
                                                                variant: "body-xs/normal",
                                                                className: f.uK,
                                                                children: j.intl.format(j.t.khjqdH, {}),
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            null != y.footer && "" !== y.footer
                                ? (0, e.jsxs)("div", {
                                      className: f.qr,
                                      children: [
                                          (0, e.jsx)(d.CircleInformationIcon, {
                                              size: "xs",
                                              color: r.A.unsafe_rawColors.PRIMARY_400.css,
                                              className: f.Kk,
                                          }),
                                          (0, e.jsx)(c.E, { variant: "body-sm/normal", children: y.footer }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                })
            );
        },
    },
);
