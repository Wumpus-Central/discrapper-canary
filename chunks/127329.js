n.d(t, { A: () => R });
var l = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    i = n(690352),
    o = n(855986),
    u = n(834730),
    c = n(43990),
    d = n(775602),
    m = n(857512),
    g = n(172218),
    h = n(918467),
    f = n(604913),
    E = n(65238),
    p = n(129230),
    x = n(669470),
    v = n(198329),
    A = n(504820),
    C = n(652215),
    y = n(135996),
    b = n(505774),
    L = n(146587),
    _ = n(102087);
let I = { [v.te.UP]: _.Vd, [v.te.LEFT]: _.z4 };
function S(e) {
    let [t, n] = r.useState(null),
        l = r.useCallback(() => n(e), [e]);
    return [e !== t ? e : null, l];
}
let k = (e) => {
        let { day: t } = e;
        return (0, l.jsx)("span", {
            className: _.U$,
            "aria-hidden": "true",
            children: (0, l.jsx)(u.E, {
                className: _.Le,
                variant: "heading-sm/medium",
                color: "none",
                tag: "span",
                children: t,
            }),
        });
    },
    N = (e) => {
        let { skuId: t, tilePosition: n, listItemProps: s } = e,
            a = r.useMemo(() => ({ tilePosition: n }), [n]);
        return null == t
            ? null
            : (0, l.jsx)(m.R9, {
                  newValue: a,
                  children: (0, l.jsx)(b.A, { skuId: t, listItemProps: s, cardClassName: _.QW }),
              });
    },
    j = (e) => {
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
            f = r.useCallback(
                (e) => {
                    (e.stopPropagation(), u());
                },
                [u],
            );
        return (0, l.jsxs)("div", {
            className: _.$N,
            children: [
                (0, l.jsxs)("div", {
                    ref: h,
                    className: _.vj,
                    children: [
                        null != n &&
                            (0, l.jsx)("img", {
                                className: a()(_.LY, _.nu),
                                src: n,
                                alt: "",
                                draggable: !1,
                                onError: i,
                            }),
                        null != s &&
                            (0, l.jsx)("img", {
                                className: a()(_.LY, _.nu, _.qC),
                                src: s,
                                alt: "",
                                draggable: !1,
                                onError: o,
                            }),
                        !m && (0, l.jsx)(k, { day: t }),
                    ],
                }),
                (0, l.jsxs)("div", {
                    className: a()(_.a7, { [_.u0]: g }),
                    children: [
                        m && (0, l.jsx)(k, { day: t }),
                        (0, l.jsx)("div", {
                            className: _.Si,
                            children: (0, l.jsx)(c.$, {
                                ...d,
                                variant: "overlay-primary",
                                fullWidth: !0,
                                text: L.intl.string(L.t["1PdKvg"]),
                                "aria-label": L.intl.formatToPlainString(L.t.zzDQv3, { day: t }),
                                onClick: f,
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
            d = null != n ? (0, v.Hm)(n, L.intl.currentLocale) : null;
        return (0, l.jsxs)("div", {
            tabIndex: 0,
            ...c,
            className: _.TW,
            role: "img",
            "aria-label":
                null != d
                    ? L.intl.formatToPlainString(L.t.jz3aVY, { day: t, date: d })
                    : L.intl.formatToPlainString(L.t.EeYnVZ, { day: t }),
            children: [
                null != r && (0, l.jsx)("img", { className: _.LY, src: r, alt: "", draggable: !1, onError: i }),
                null != s &&
                    (0, l.jsx)("img", { className: a()(_.LY, _.qC), src: s, alt: "", draggable: !1, onError: o }),
                (0, l.jsx)(k, { day: t }),
                null != d &&
                    (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)("span", { className: _.Cx, "aria-hidden": "true" }),
                            (0, l.jsx)("span", {
                                className: _._J,
                                "aria-hidden": "true",
                                children: (0, l.jsx)(u.E, {
                                    variant: "body-md/medium",
                                    color: "none",
                                    tag: "span",
                                    lineClamp: 2,
                                    children: L.intl.formatToPlainString(L.t.GwQvTT, { date: d }),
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
                doorStartTransform: f,
            } = e,
            E = r.useMemo(() => ({ "--custom-calendar-door-start-transform": f }), [f]),
            p = r.useRef(null),
            x = r.useRef(null),
            v = r.useCallback(() => {
                null == x.current && (x.current = setTimeout(h, 4250));
            }, [h]);
        r.useEffect(() => {
            let e = p.current;
            null != e && e.complete && e.naturalWidth > 0 && v();
            let t = setTimeout(h, 9250);
            return () => {
                (clearTimeout(t), null != x.current && (clearTimeout(x.current), (x.current = null)));
            };
        }, [v, h]);
        let A = r.useCallback(
            (e) => {
                null == o && e.target === e.currentTarget && h();
            },
            [o, h],
        );
        return (0, l.jsxs)("div", {
            className: _.qx,
            "aria-hidden": "true",
            inert: !0,
            children: [
                null != i && (0, l.jsx)("img", { className: a()(_.LY, _.QH), src: i, alt: "", draggable: !1 }),
                (0, l.jsx)("div", {
                    className: a()(_.Dx, I[u]),
                    style: E,
                    onAnimationEnd: A,
                    children: (0, l.jsx)(j, {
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
                        className: _.LY,
                        src: o,
                        alt: "",
                        draggable: !1,
                        onLoad: v,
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
                isHintCentered: b = !1,
                skuId: L,
                lockedAssetUrl: I,
                hintAssetUrl: k,
                idleAnimationUrl: R,
                revealAnimationUrl: D,
                tilePosition: M,
                revealDate: w = null,
                aspectRatio: P,
                className: B,
                style: H,
                tag: U = "li",
                listItemProps: G,
                onReveal: F,
            } = e,
            $ = r.useMemo(() => ({ ...H, "--custom-calendar-tile-aspect-ratio": P }), [H, P]),
            [V, K] = S(I),
            [W, z] = S(k),
            Y = (0, o.bG)([d.Ay], () => d.Ay.useReducedMotion),
            [q, X] = S(R),
            [Q, Z] = r.useState(!1),
            J = r.useCallback(() => Z(!1), []);
        Y && Q && Z(!1);
        let { tileRef: ee, trackRevealClick: et } = (function (e) {
                let { collectionId: t, position: n, surface: l, tileState: s } = e,
                    a = r.useRef(null),
                    i = r.useRef(!1),
                    o = (s === v.k$.OPENABLE || s === v.k$.HINT) && null != t,
                    u = r.useCallback(
                        (e) => {
                            if (null == t) return;
                            let r = (0, x.bY)(h.A.getPromotionsForApplication(C.FYj), t, Date.now()),
                                a = (0, E.d3)(r)?.position === n;
                            p.default.track(C.HAw.SHOP_SEQUENCED_OFFER_PROMOTION_ACTION, {
                                promotion_id: a ? r?.id : null,
                                promotion_type: f.hE.COLLECTION_SEQUENCED_OFFER,
                                position: n,
                                surface: l,
                                action: e,
                                tile_state: s,
                            });
                        },
                        [t, n, l, s],
                    ),
                    c = r.useCallback(() => u(A.E.REVEAL_BUTTON_CLICKED), [u]),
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
                                    (u(A.E.TILE_VIEWED), (i.current = !0), (a.current = null));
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
                (es(null != e ? (0, v.N4)(getComputedStyle(e).transform) : "none"), Z(!Y), et(), F());
            }, [F, Y, et]);
        r.useEffect(() => {
            if (c !== v.k$.REVEALED || !en.current) return;
            en.current = !1;
            let e = ee.current,
                t = Array.from(
                    e?.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])') ?? [],
                ).find((e) => null == e.closest("[inert]"));
            (t ?? e)?.focus();
        }, [c, ee]);
        let ei = m === i.G.LARGE_SQUARE;
        switch (c) {
            case v.k$.REVEALED:
                t = (0, l.jsx)(N, { skuId: L, tilePosition: M, listItemProps: G });
                break;
            case v.k$.OPENABLE:
                t = (0, l.jsx)(j, {
                    day: n,
                    lockedAssetUrl: V,
                    hintAssetUrl: W,
                    onLockedAssetError: K,
                    onHintAssetError: z,
                    onReveal: ea,
                    listItemProps: G,
                    doorRef: el,
                    isNumberAboveButton: ei,
                    hasIdleAnimation: null != q,
                });
                break;
            case v.k$.HINT:
            case v.k$.LOCKED:
                t = (0, l.jsx)(O, {
                    day: n,
                    revealDate: w,
                    lockedAssetUrl: V,
                    hintAssetUrl: c === v.k$.HINT ? W : null,
                    onLockedAssetError: K,
                    onHintAssetError: z,
                    listItemProps: G,
                });
        }
        let eo = c === v.k$.REVEALED,
            eu = c === v.k$.OPENABLE,
            ec = eu && !Y && null != D;
        return (
            r.useEffect(() => {
                ec && null != D && (new Image().src = D);
            }, [ec, D]),
            (0, l.jsxs)(U, {
                ref: ee,
                className: a()(_.Vs, { [_.Ml]: eo, [_.Zk]: eu, [_.Jl]: ei, [_.W_]: b }, B),
                style: $,
                tabIndex: eo ? -1 : void 0,
                onClick: eu ? ea : void 0,
                children: [
                    eu &&
                        null != q &&
                        (Y
                            ? (0, l.jsx)(y.A, { src: q, className: a()(_.LY, _.Jn), onError: X })
                            : (0, l.jsx)("img", {
                                  className: a()(_.LY, _.Jn),
                                  src: q,
                                  alt: "",
                                  draggable: !1,
                                  onError: X,
                              })),
                    t,
                    eo &&
                        Q &&
                        !Y &&
                        (0, l.jsx)(T, {
                            day: n,
                            lockedAssetUrl: V,
                            hintAssetUrl: W,
                            idleAnimationUrl: q,
                            revealAnimationUrl: D,
                            slideDirection: (0, v.BZ)(m),
                            isNumberAboveButton: ei,
                            onLockedAssetError: K,
                            onHintAssetError: z,
                            onReveal: ea,
                            onComplete: J,
                            doorStartTransform: er,
                        }),
                ],
            })
        );
    };
