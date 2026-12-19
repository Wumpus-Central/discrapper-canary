var i = n(477900),
    r = n(582128),
    l = n(503698),
    s = n.n(l);
if (221552 == n.j) var a = n(885574);
if (221552 == n.j) var o = n(834730);
if (221552 == n.j) var c = n(28863);
if (221552 == n.j) var u = n(939249);
if (221552 == n.j) var d = n(789645);
var h = n(558001),
    C = n(835002),
    _ = n(146587),
    A = n(323747);
n.d(
    t,
    {},
    {
        e: function (e) {
            let { label: t, labelHook: n, count: l, dismissNotice: E, className: f, noticeType: g } = e,
                T = null != E;
            r.useEffect(() => {
                (0, h.N)(g, C.YX.VIEWED);
            }, [g]);
            let p = r.useCallback(() => {
                    null != E && (E(), (0, h.N)(g, C.YX.DISMISS));
                }, [g, E]),
                m = r.useCallback(() => {
                    (n(), (0, h.N)(g, C.YX.LEARN_MORE));
                }, [g, n]);
            return (0, i.jsxs)("div", {
                className: s()(A.I, f),
                children: [
                    (0, i.jsx)(a.CircleInformationIcon, { size: "md" }),
                    (0, i.jsx)(o.E, {
                        variant: "body-sm/medium",
                        color: "interactive-text-active",
                        children:
                            null != l
                                ? _.intl.format(t, {
                                      hook: (e, t) => (0, i.jsx)(c.Anchor, { onClick: m, children: e }, t),
                                      count: l,
                                  })
                                : _.intl.format(t, {
                                      hook: (e, t) => (0, i.jsx)(c.Anchor, { onClick: m, children: e }, t),
                                  }),
                    }),
                    T && (0, i.jsx)(u.D, { className: A.b, onClick: p, children: (0, i.jsx)(d.XSmallIcon, {}) }),
                ],
            });
        },
    },
);
