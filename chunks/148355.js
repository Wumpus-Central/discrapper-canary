var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(284009),
    a = n.n(o),
    c = n(156150),
    u = n(855986),
    d = n(831259),
    m = n(395899),
    f = n(834730),
    h = n(866323),
    g = n(717421),
    E = n(775602),
    p = n(776231),
    I = n(750506),
    A = n(218394),
    y = n(256449),
    x = n(832628),
    _ = n(378058),
    j = n(146587),
    C = n(193833);
function N(e) {
    return e.preventDefault();
}
let S = { tension: 1100, friction: 40 },
    v = { tension: 1600, friction: 60 };
function b(e, t) {
    return l.cloneElement(e, {
        "data-type": "sticker",
        "data-id": t.id,
        "data-name": t.name,
        "data-format-type": t.format_type,
    });
}
function R(e) {
    let t = "description" in e && null != e.description ? `${e.name}, ${e.description}` : e.name;
    return j.intl.formatToPlainString(j.t.rk6pOw, { stickerName: t });
}
function O(e) {
    let { children: t, hasError: n, isLoading: l, maskAsset: s, size: o, withLoadingIndicator: a = !0 } = e,
        c = o >= 33;
    return (0, i.jsxs)("div", {
        className: r()(C.c6, { [C.v2]: n || s }),
        style: { height: o, width: o },
        children: [
            n
                ? (0, i.jsxs)("div", {
                      className: C.z3,
                      children: [
                          (0, i.jsx)(m.StickerSadIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: C.ik,
                          }),
                          c &&
                              (0, i.jsx)(f.E, {
                                  className: C.kc,
                                  color: "text-default",
                                  variant: "body-sm/normal",
                                  children: j.intl.string(j.t["tWYWJ+"]),
                              }),
                      ],
                  })
                : t,
            a && l && (0, i.jsx)("div", { className: C.Mz, "data-expression-loading": !n || void 0 }),
        ],
    });
}
function T(e) {
    let {
            shouldAnimate: t,
            size: s,
            sticker: r,
            fileUri: o,
            assetData: c,
            isFocused: u,
            className: d,
            maskAsset: m,
            positionRef: f,
            withLoadingIndicator: h,
            onError: g,
        } = e,
        E = l.useRef(null),
        I = l.useRef(null),
        [A, y] = l.useState(!0),
        [x, N] = l.useState(!1),
        S = l.useRef(!1);
    S.current = t && u;
    let v = null == o ? (0, _.zg)(r) : o;
    return (a()(null != v, `Unable to determine sticker asset URL. Sticker ID: ${r.id}`),
    l.useEffect(() => {
        if (null == E.current || null == v) return;
        let e = Math.min(2, (0, p.mZ)());
        ((E.current.width = s * e), (E.current.height = s * e));
        let t = !1;
        return (
            !(async function () {
                if (null == v) return;
                let { default: e } = await Promise.all([n.e(570716), n.e(709330)]).then(n.bind(n, 140521));
                null != E.current &&
                    ((I.current = new e({
                        canvas: E.current,
                        animationId: r.id,
                        assetUrl: v,
                        assetData: c,
                        onInitialDraw: () => {
                            t || y(!1);
                        },
                        onError: () => {
                            t || (y(!1), N(!0), g?.());
                        },
                    })),
                    S.current && I.current.setState(!0));
            })(),
            () => {
                (I.current?.drop(), (I.current = null), (t = !0));
            }
        );
    }, [v, s, r.id, c, g]),
    l.useEffect(() => {
        let e;
        (t || (e = 0), I.current?.setState(t && u, e));
    }, [r, t, u]),
    null == v)
        ? null
        : (0, i.jsx)("div", {
              role: "img",
              className: d,
              "aria-label": x ? j.intl.string(j.t.yEvsK9) : R(r),
              ref: f,
              children: (0, i.jsx)(O, {
                  hasError: x,
                  isLoading: A,
                  maskAsset: m,
                  size: s,
                  withLoadingIndicator: h,
                  children: b((0, i.jsx)("canvas", { className: C.ex, ref: E }), r),
              }),
          });
}
let k = (e) => {
        let {
                shouldAnimate: t,
                sticker: n,
                isFocused: s,
                size: o,
                className: a,
                maskAsset: c,
                positionRef: u,
                withLoadingIndicator: m,
                fileUri: f,
            } = e,
            [h, g] = l.useState(!1),
            [E, p] = l.useState(!0),
            [I, A] = l.useState(!1),
            y = l.useRef(null),
            x = l.useRef(null),
            j = f ?? (0, _.zg)(n, { isPreview: !t || !h || !s, size: o }),
            S = l.useCallback(() => {
                p(!1);
            }, []),
            v = l.useCallback(() => {
                A(!0);
            }, []);
        return (l.useEffect(() => {
            if (null != y.current) {
                let { isVisible: e } = y.current;
                g(e);
            }
        }, []),
        l.useLayoutEffect(() => {
            x.current?.complete === !0 && p(!1);
        }, []),
        null == j)
            ? null
            : (0, i.jsx)(d.L, {
                  innerRef: u,
                  ref: y,
                  onChange: g,
                  threshold: 0.7,
                  children: (0, i.jsx)("div", {
                      className: r()(a, C.__invalid_pngImageWrapper),
                      ref: u,
                      children: (0, i.jsx)(O, {
                          hasError: I,
                          isLoading: E,
                          maskAsset: c,
                          size: o,
                          withLoadingIndicator: m,
                          children: b(
                              (0, i.jsx)("img", {
                                  className: C.r3,
                                  alt: R(n),
                                  src: j,
                                  draggable: !1,
                                  onError: v,
                                  onLoad: S,
                                  onContextMenu: N,
                                  ref: x,
                              }),
                              n,
                          ),
                      }),
                  }),
              });
    },
    w = (e) => {
        let {
                disableAnimation: t,
                enlargeScaleFactor: n,
                enlargeWithName: s,
                isInteracting: r,
                positionRef: o,
                size: a,
                sticker: d,
            } = e,
            m = (0, u.bG)([E.Ay], () => E.Ay.useReducedMotion),
            p = l.useRef(null),
            A = { transform: `scale(${m ? 1 : 1 / n})`, opacity: 0 },
            y = (0, h.p)(r, { ref: p, from: A, enter: { transform: "scale(1)", opacity: 1 }, leave: A, config: S }),
            x = l.useRef(null),
            _ = (0, g.z)(
                { ref: x, transform: r || m ? "translateY(0)" : "translateY(-25px)", opacity: +!!r, config: v },
                "animate-always",
            );
        return (
            (0, c.useChain)(r ? [p, x] : [x, p], r ? [0, 0.0625] : [0, 0]),
            y(
                (e, l) =>
                    l &&
                    (0, i.jsx)(I.nE, {
                        className: C.O2,
                        fixed: !0,
                        align: "center",
                        position: "center",
                        targetRef: o,
                        children: () =>
                            (0, i.jsxs)("div", {
                                className: C._7,
                                children: [
                                    (0, i.jsx)(c.animated.div, {
                                        className: C.tm,
                                        style: e,
                                        children: (0, i.jsx)(L, {
                                            className: C.__invalid_overlaySticker,
                                            disableAnimation: t,
                                            enlargeOnInteraction: !1,
                                            isInteracting: r,
                                            maskAsset: !1,
                                            sticker: d,
                                            size: Math.round(a * n),
                                            withLoadingIndicator: !1,
                                        }),
                                    }),
                                    s &&
                                        (0, i.jsx)(c.animated.div, {
                                            className: C.av,
                                            style: _,
                                            children: (0, i.jsx)(f.E, {
                                                variant: "body-sm/medium",
                                                className: C.FZ,
                                                children: d.name,
                                            }),
                                        }),
                                ],
                            }),
                    }),
            )
        );
    };
function L(e) {
    let {
            isInteracting: t = !1,
            disableAnimation: n = !1,
            enlargeOnInteraction: s = !1,
            enlargeWithName: r = !0,
            enlargeScaleFactor: o = 1.55,
            maskAsset: a = !1,
            size: c,
            sticker: u,
            className: d,
            withLoadingIndicator: m,
            assetData: f,
            fileUri: h,
            onError: g,
        } = e,
        E = (0, A.j)(),
        p = (0, y.Th)(t) && !n,
        I = l.useRef(null);
    if (null == u) return null;
    let _ = u.format_type === x.TG.LOTTIE ? T : k;
    return (0, i.jsxs)(
        l.Fragment,
        {
            children: [
                (0, i.jsx)(_, {
                    shouldAnimate: p,
                    isFocused: E,
                    size: c,
                    sticker: u,
                    className: d,
                    maskAsset: a,
                    positionRef: I,
                    withLoadingIndicator: m,
                    assetData: f,
                    fileUri: h,
                    onError: g,
                }),
                s &&
                    (0, i.jsx)(w, {
                        disableAnimation: n,
                        enlargeScaleFactor: o,
                        enlargeWithName: r,
                        isInteracting: t,
                        positionRef: I,
                        size: c,
                        sticker: u,
                    }),
            ],
        },
        `${u.id},${c}`,
    );
}
n.d(t, {}, { A: L, h: R });
