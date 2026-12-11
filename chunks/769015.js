var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(172218),
    o = n(109112),
    d = n(832604),
    c = n(997013),
    u = n(744700),
    _ = n(682163),
    E = n(776231),
    A = n(327891),
    f = n(486020),
    h = n(854456),
    I = n(682901),
    p = n(146587),
    m = n(989533);
let g = { XXSMALL: m.W6, XSMALL: m.s, SMALL: m.EX, MEDIUM: m.Y, MEDIUM_LARGE: m.rZ, LARGE: m.as, XLARGE: m.AQ };
function T(e) {
    switch (e) {
        case g.XXSMALL:
            return 16;
        case g.XSMALL:
            return 24;
        case g.SMALL:
            return 30;
        case g.MEDIUM:
            return 40;
        case g.MEDIUM_LARGE:
            return 48;
        case g.LARGE:
            return 60;
        default:
            return 80;
    }
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                {
                    game: a,
                    guild: S,
                    skuId: N,
                    pid: C,
                    className: O,
                    guildClassName: R,
                    size: y = g.MEDIUM,
                    allowUnknownGameIcon: L = !0,
                    unknownGameIconFallback: b,
                    withBackground: D = !1,
                    ref: v,
                } = e,
                P = (0, h.A)(D),
                [M, U] = r.useState(null),
                [w, G] = r.useState(!1),
                x = r.useCallback((e) => {
                    G(e);
                }, []),
                k = r.useRef(null);
            r.useEffect(() => {
                null != k.current && w && (cancelIdleCallback(k.current), (k.current = null));
            }, [w]);
            let F = (0, l.K)(x);
            if (
                (null != N &&
                    (t = (function (e) {
                        if (null == e) return null;
                        switch (e) {
                            case I.pe.GUILD:
                                return n(664419);
                            case I.pe.TIER_0:
                                return n(31427);
                            case I.pe.TIER_1:
                                return n(831180);
                            case I.pe.TIER_2:
                            case I.pe.LEGACY:
                                return n(252254);
                            default:
                                return null;
                        }
                    })(N)),
                null != a &&
                    null == t &&
                    (a instanceof A.Ay || a instanceof c.A
                        ? (t = a.getIconURL(T(y)))
                        : null != a.icon && (t = (0, u.A)(a.id, a.icon, { size: T(y) }))),
                (t = (0, d.A)(C, t)),
                r.useEffect(() => {
                    if (null == t || "" === t) return;
                    if ((0, f.V0)(t) || (0, E.LE)(t)) return void U(t);
                    function e() {
                        if (null != t && "" !== t)
                            return (0, E.yt)(t, (e, n) => {
                                U(t);
                            });
                    }
                    if (w) return e();
                    let n = requestIdleCallback(() => {
                        ((k.current = null), e());
                    });
                    return (
                        (k.current = n),
                        () => {
                            null != k.current && (cancelIdleCallback(k.current), (k.current = null));
                        }
                    );
                }, [t, w]),
                void 0 === t && null != S)
            ) {
                let e = (function (e) {
                    switch (e) {
                        case g.XSMALL:
                            return _.Ay.Sizes.SMALLER;
                        case g.SMALL:
                            return _.Ay.Sizes.SMALL;
                        case g.LARGE:
                            return _.Ay.Sizes.LARGE;
                        default:
                        case g.MEDIUM:
                            return _.Ay.Sizes.MEDIUM;
                    }
                })(y);
                return (0, i.jsx)(_.Ay, { className: s()(m.Gt, R, O), guild: S, size: e });
            }
            if (null == t || "" === t)
                return L
                    ? (b ??
                          (0, i.jsx)(o.UnknownGameIcon, {
                              size: "md",
                              color: "currentColor",
                              className: s()(m.Gt, y, O),
                          }))
                    : null;
            let B = a?.name,
                V =
                    null != B && "" !== B
                        ? p.intl.formatToPlainString(p.t.tiKyYg, { applicationName: B })
                        : p.intl.string(p.t["2B/phM"]),
                H = (0, f.V0)(t),
                j = (0, E.LE)(t),
                W = M === t || H || j;
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    W ? null : (0, i.jsx)("div", { className: s()(m.qD, y, O) }),
                    (0, i.jsx)("img", {
                        ref: v,
                        alt: V,
                        src: t,
                        className: s()(m.Gt, y, O, { [m.VA]: D }),
                        style: W ? P : { ...P, display: "none" },
                    }),
                    (0, i.jsx)("div", { className: m.Xc, children: (0, i.jsx)("div", { ref: F, className: m.Pr }) }),
                ],
            });
        },
        M: g,
    },
);
