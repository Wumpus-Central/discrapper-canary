n.d(t, { A: () => R });
var l = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    i = n(690352),
    o = n(855986),
    u = n(834730),
    c = n(821609),
    d = n(775602),
    m = n(857512),
    g = n(172218),
    h = n(918467),
    E = n(604913),
    f = n(65238),
    p = n(129230),
    x = n(669470),
    C = n(198329),
    v = n(504820),
    A = n(652215),
    L = n(135996),
    _ = n(987421),
    b = n(792996),
    y = n(102087);
let S = { [C.te.UP]: y.Vd, [C.te.LEFT]: y.z4 };
function I(e) {
    let [t, n] = r.useState(null),
        l = r.useCallback(() => n(e), [e]);
    return [e !== t ? e : null, l];
}
let N = (e) => {
        let { day: t } = e;
        return (0, l.jsx)("span", {
            className: y.U$,
            "aria-hidden": "true",
            children: (0, l.jsx)(u.E, {
                className: y.Le,
                variant: "heading-sm/medium",
                color: "none",
                tag: "span",
                children: t,
            }),
        });
    },
    j = (e) => {
        let { skuId: t, tilePosition: n, listItemProps: s } = e,
            a = r.useMemo(() => ({ tilePosition: n }), [n]);
        return null == t
            ? null
            : (0, l.jsx)(m.R9, {
                  newValue: a,
                  children: (0, l.jsx)(_.A, { skuId: t, listItemProps: s, cardClassName: y.QW }),
              });
    },
    k = (e) => {
        let {
                day: t,
                lockedAssetUrl: n,
                hintAssetUrl: s,
                onLockedAssetError: i,
                onHintAssetError: o,
                onReveal: u,
                listItemProps: d,
                isNumberAboveButton: m,
                hasIdleAnimation: g,
                doorRef: h,
            } = e,
            E = r.useCallback(
                (e) => {
                    (e.stopPropagation(), u());
                },
                [u],
            );
        return (0, l.jsxs)("div", {
            className: y.$N,
            children: [
                (0, l.jsxs)("div", {
                    ref: h,
                    className: y.vj,
                    children: [
                        null != n &&
                            (0, l.jsx)("img", {
                                className: a()(y.LY, y.nu),
                                src: n,
                                alt: "",
                                draggable: !1,
                                onError: i,
                            }),
                        null != s &&
                            (0, l.jsx)("img", {
                                className: a()(y.LY, y.nu, y.qC),
                                src: s,
                                alt: "",
                                draggable: !1,
                                onError: o,
                            }),
                        !m && (0, l.jsx)(N, { day: t }),
                    ],
                }),
                (0, l.jsxs)("div", {
                    className: a()(y.a7, { [y.u0]: g }),
                    children: [
                        m && (0, l.jsx)(N, { day: t }),
                        (0, l.jsx)("div", {
                            className: y.Si,
                            children: (0, l.jsx)(c.$, {
                                ...d,
                                variant: "overlay-primary",
                                fullWidth: !0,
                                text: b.intl.string(b.t["1PdKvg"]),
                                "aria-label": b.intl.formatToPlainString(b.t.zzDQv3, { day: t }),
                                onClick: E,
                            }),
                        }),
                    ],
                }),
            ],
        });
    },
    O = (e) => {
        let {
                day: t,
                revealDate: n,
                lockedAssetUrl: r,
                hintAssetUrl: s,
                onLockedAssetError: i,
                onHintAssetError: o,
                listItemProps: c,
            } = e,
            d = null != n ? (0, C.Hm)(n, b.intl.currentLocale) : null;
        return (0, l.jsxs)("div", {
            tabIndex: 0,
            ...c,
            className: y.TW,
            role: "img",
            "aria-label":
                null != d
                    ? b.intl.formatToPlainString(b.t.jz3aVY, { day: t, date: d })
                    : b.intl.formatToPlainString(b.t.EeYnVZ, { day: t }),
            children: [
                null != r && (0, l.jsx)("img", { className: y.LY, src: r, alt: "", draggable: !1, onError: i }),
                null != s &&
                    (0, l.jsx)("img", { className: a()(y.LY, y.qC), src: s, alt: "", draggable: !1, onError: o }),
                (0, l.jsx)(N, { day: t }),
                null != d &&
                    (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)("span", { className: y.Cx, "aria-hidden": "true" }),
                            (0, l.jsx)("span", {
                                className: y._J,
                                "aria-hidden": "true",
                                children: (0, l.jsx)(u.E, {
                                    variant: "body-md/medium",
                                    color: "none",
                                    tag: "span",
                                    lineClamp: 2,
                                    children: b.intl.formatToPlainString(b.t.GwQvTT, { date: d }),
                                }),
                            }),
                        ],
                    }),
            ],
        });
    },
    T = (e) => {
        let {
                day: t,
                lockedAssetUrl: n,
                hintAssetUrl: s,
                idleAnimationUrl: i,
                revealAnimationUrl: o,
                slideDirection: u,
                isNumberAboveButton: c,
                onLockedAssetError: d,
                onHintAssetError: m,
                onReveal: g,
                onComplete: h,
                doorStartTransform: E,
            } = e,
            f = r.useMemo(() => ({ "--custom-calendar-door-start-transform": E }), [E]),
            p = r.useRef(null),
            x = r.useRef(null),
            C = r.useCallback(() => {
                null == x.current && (x.current = setTimeout(h, 4250));
            }, [h]);
        r.useEffect(() => {
            let e = p.current;
            null != e && e.complete && e.naturalWidth > 0 && C();
            let t = setTimeout(h, 9250);
            return () => {
                (clearTimeout(t), null != x.current && (clearTimeout(x.current), (x.current = null)));
            };
        }, [C, h]);
        let v = r.useCallback(
            (e) => {
                null == o && e.target === e.currentTarget && h();
            },
            [o, h],
        );
        return (0, l.jsxs)("div", {
            className: y.qx,
            "aria-hidden": "true",
            inert: !0,
            children: [
                null != i && (0, l.jsx)("img", { className: a()(y.LY, y.QH), src: i, alt: "", draggable: !1 }),
                (0, l.jsx)("div", {
                    className: a()(y.Dx, S[u]),
                    style: f,
                    onAnimationEnd: v,
                    children: (0, l.jsx)(k, {
                        day: t,
                        lockedAssetUrl: n,
                        hintAssetUrl: s,
                        onLockedAssetError: d,
                        onHintAssetError: m,
                        onReveal: g,
                        isNumberAboveButton: c,
                        hasIdleAnimation: null != i,
                    }),
                }),
                null != o &&
                    (0, l.jsx)("img", {
                        ref: p,
                        className: y.LY,
                        src: o,
                        alt: "",
                        draggable: !1,
                        onLoad: C,
                        onError: h,
                    }),
            ],
        });
    },
    R = (e) => {
        let t,
            {
                day: n,
                collectionId: s,
                surface: u,
                state: c,
                cardShape: m,
                isHintCentered: _ = !1,
                skuId: b,
                lockedAssetUrl: S,
                hintAssetUrl: N,
                idleAnimationUrl: R,
                revealAnimationUrl: D,
                tilePosition: P,
                revealDate: M = null,
                aspectRatio: w,
                className: B,
                style: H,
                tag: U = "li",
                listItemProps: G,
                onReveal: F,
            } = e,
            $ = r.useMemo(() => ({ ...H, "--custom-calendar-tile-aspect-ratio": w }), [H, w]),
            [V, K] = I(S),
            [W, Y] = I(N),
            z = (0, o.bG)([d.Ay], () => d.Ay.useReducedMotion),
            [q, X] = I(R),
            [Q, Z] = r.useState(!1),
            J = r.useCallback(() => Z(!1), []);
        z && Q && Z(!1);
        let { tileRef: ee, trackRevealClick: et } = (function (e) {
                let { collectionId: t, position: n, surface: l, tileState: s } = e,
                    a = r.useRef(null),
                    i = r.useRef(!1),
                    o = (s === C.k$.OPENABLE || s === C.k$.HINT) && null != t,
                    u = r.useCallback(
                        (e) => {
                            if (null == t) return;
                            let r = (0, x.bY)(h.A.getPromotionsForApplication(A.FYj), t, Date.now()),
                                a = (0, f.d3)(r)?.position === n;
                            p.default.track(A.HAw.SHOP_SEQUENCED_OFFER_PROMOTION_ACTION, {
                                promotion_id: a ? r?.id : null,
                                promotion_type: E.hE.COLLECTION_SEQUENCED_OFFER,
                                position: n,
                                surface: l,
                                action: e,
                                tile_state: s,
                            });
                        },
                        [t, n, l, s],
                    ),
                    c = r.useCallback(() => u(v.E.REVEAL_BUTTON_CLICKED), [u]),
                    d = r.useCallback(() => {
                        null != a.current && (clearTimeout(a.current), (a.current = null));
                    }, []),
                    m = (0, g.K)(
                        (e) => {
                            if (!e) {
                                ((i.current = !1), d());
                                return;
                            }
                            i.current ||
                                null != a.current ||
                                (a.current = setTimeout(() => {
                                    (u(v.E.TILE_VIEWED), (i.current = !0), (a.current = null));
                                }, 1e3));
                        },
                        0.5,
                        o,
                    );
                return (
                    r.useEffect(() => {
                        o || ((i.current = !1), d());
                    }, [o, d]),
                    r.useEffect(() => d, [d]),
                    { tileRef: m, trackRevealClick: c }
                );
            })({ collectionId: s, position: n, surface: u, tileState: c }),
            en = r.useRef(!1),
            el = r.useRef(null),
            [er, es] = r.useState("none"),
            ea = r.useCallback(() => {
                en.current = !0;
                let e = el.current;
                (es(null != e ? (0, C.N4)(getComputedStyle(e).transform) : "none"), Z(!z), et(), F());
            }, [F, z, et]);
        r.useEffect(() => {
            if (c !== C.k$.REVEALED || !en.current) return;
            en.current = !1;
            let e = ee.current,
                t = Array.from(
                    e?.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])') ?? [],
                ).find((e) => null == e.closest("[inert]"));
            (t ?? e)?.focus();
        }, [c, ee]);
        let ei = m === i.G.LARGE_SQUARE;
        switch (c) {
            case C.k$.REVEALED:
                t = (0, l.jsx)(j, { skuId: b, tilePosition: P, listItemProps: G });
                break;
            case C.k$.OPENABLE:
                t = (0, l.jsx)(k, {
                    day: n,
                    lockedAssetUrl: V,
                    hintAssetUrl: W,
                    onLockedAssetError: K,
                    onHintAssetError: Y,
                    onReveal: ea,
                    listItemProps: G,
                    doorRef: el,
                    isNumberAboveButton: ei,
                    hasIdleAnimation: null != q,
                });
                break;
            case C.k$.HINT:
            case C.k$.LOCKED:
                t = (0, l.jsx)(O, {
                    day: n,
                    revealDate: M,
                    lockedAssetUrl: V,
                    hintAssetUrl: c === C.k$.HINT ? W : null,
                    onLockedAssetError: K,
                    onHintAssetError: Y,
                    listItemProps: G,
                });
        }
        let eo = c === C.k$.REVEALED,
            eu = c === C.k$.OPENABLE,
            ec = eu && !z && null != D;
        return (
            r.useEffect(() => {
                ec && null != D && (new Image().src = D);
            }, [ec, D]),
            (0, l.jsxs)(U, {
                ref: ee,
                className: a()(y.Vs, { [y.Ml]: eo, [y.Zk]: eu, [y.Jl]: ei, [y.W_]: _ }, B),
                style: $,
                tabIndex: eo ? -1 : void 0,
                onClick: eu ? ea : void 0,
                children: [
                    eu &&
                        null != q &&
                        (z
                            ? (0, l.jsx)(L.A, { src: q, className: a()(y.LY, y.Jn), onError: X })
                            : (0, l.jsx)("img", {
                                  className: a()(y.LY, y.Jn),
                                  src: q,
                                  alt: "",
                                  draggable: !1,
                                  onError: X,
                              })),
                    t,
                    eo &&
                        Q &&
                        !z &&
                        (0, l.jsx)(T, {
                            day: n,
                            lockedAssetUrl: V,
                            hintAssetUrl: W,
                            idleAnimationUrl: q,
                            revealAnimationUrl: D,
                            slideDirection: (0, C.BZ)(m),
                            isNumberAboveButton: ei,
                            onLockedAssetError: K,
                            onHintAssetError: Y,
                            onReveal: ea,
                            onComplete: J,
                            doorStartTransform: er,
                        }),
                ],
            })
        );
    };
