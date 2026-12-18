var l = n(477900),
    i = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(284009),
    a = n.n(o),
    c = n(156150),
    u = n(855986),
    d = n(831259),
    m = n(395899),
    f = n(834730),
    g = n(866323),
    h = n(717421),
    E = n(775602),
    p = n(776231),
    I = n(750506),
    A = n(218394),
    y = n(256449),
    x = n(832628),
    S = n(378058),
    C = n(146587),
    _ = n(193833);
function j(e) {
    return e.preventDefault();
}
let N = { tension: 1100, friction: 40 },
    v = { tension: 1600, friction: 60 };
function b(e, t) {
    return i.cloneElement(e, {
        "data-type": "sticker",
        "data-id": t.id,
        "data-name": t.name,
        "data-format-type": t.format_type,
    });
}
function R(e) {
    let t = "description" in e && null != e.description ? `${e.name}, ${e.description}` : e.name;
    return C.intl.formatToPlainString(C.t.rk6pOw, { stickerName: t });
}
function O(e) {
    let { children: t, hasError: n, isLoading: i, maskAsset: s, size: o, withLoadingIndicator: a = !0 } = e,
        c = o >= 33;
    return (0, l.jsxs)("div", {
        className: r()(_.c6, { [_.v2]: n || s }),
        style: { height: o, width: o },
        children: [
            n
                ? (0, l.jsxs)("div", {
                      className: _.z3,
                      children: [
                          (0, l.jsx)(m.StickerSadIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: _.ik,
                          }),
                          c &&
                              (0, l.jsx)(f.E, {
                                  className: _.kc,
                                  color: "text-default",
                                  variant: "body-sm/normal",
                                  children: C.intl.string(C.t["tWYWJ+"]),
                              }),
                      ],
                  })
                : t,
            a && i && (0, l.jsx)("div", { className: _.Mz, "data-expression-loading": !n || void 0 }),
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
            withLoadingIndicator: g,
            onError: h,
        } = e,
        E = i.useRef(null),
        I = i.useRef(null),
        [A, y] = i.useState(!0),
        [x, j] = i.useState(!1),
        N = i.useRef(!1);
    N.current = t && u;
    let v = null == o ? (0, S.zg)(r) : o;
    return (a()(null != v, `Unable to determine sticker asset URL. Sticker ID: ${r.id}`),
    i.useEffect(() => {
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
                            t || (y(!1), j(!0), h?.());
                        },
                    })),
                    N.current && I.current.setState(!0));
            })(),
            () => {
                (I.current?.drop(), (I.current = null), (t = !0));
            }
        );
    }, [v, s, r.id, c, h]),
    i.useEffect(() => {
        let e;
        (t || (e = 0), I.current?.setState(t && u, e));
    }, [r, t, u]),
    null == v)
        ? null
        : (0, l.jsx)("div", {
              role: "img",
              className: d,
              "aria-label": x ? C.intl.string(C.t.yEvsK9) : R(r),
              ref: f,
              children: (0, l.jsx)(O, {
                  hasError: x,
                  isLoading: A,
                  maskAsset: m,
                  size: s,
                  withLoadingIndicator: g,
                  children: b((0, l.jsx)("canvas", { className: _.ex, ref: E }), r),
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
            [g, h] = i.useState(!1),
            [E, p] = i.useState(!0),
            [I, A] = i.useState(!1),
            y = i.useRef(null),
            x = i.useRef(null),
            C = f ?? (0, S.zg)(n, { isPreview: !t || !g || !s, size: o }),
            N = i.useCallback(() => {
                p(!1);
            }, []),
            v = i.useCallback(() => {
                A(!0);
            }, []);
        return (i.useEffect(() => {
            if (null != y.current) {
                let { isVisible: e } = y.current;
                h(e);
            }
        }, []),
        i.useLayoutEffect(() => {
            x.current?.complete === !0 && p(!1);
        }, []),
        null == C)
            ? null
            : (0, l.jsx)(d.L, {
                  innerRef: u,
                  ref: y,
                  onChange: h,
                  threshold: 0.7,
                  children: (0, l.jsx)("div", {
                      className: r()(a, _.__invalid_pngImageWrapper),
                      ref: u,
                      children: (0, l.jsx)(O, {
                          hasError: I,
                          isLoading: E,
                          maskAsset: c,
                          size: o,
                          withLoadingIndicator: m,
                          children: b(
                              (0, l.jsx)("img", {
                                  className: _.r3,
                                  alt: R(n),
                                  src: C,
                                  draggable: !1,
                                  onError: v,
                                  onLoad: N,
                                  onContextMenu: j,
                                  ref: x,
                              }),
                              n,
                          ),
                      }),
                  }),
              });
    },
    L = (e) => {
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
            p = i.useRef(null),
            A = { transform: `scale(${m ? 1 : 1 / n})`, opacity: 0 },
            y = (0, g.p)(r, { ref: p, from: A, enter: { transform: "scale(1)", opacity: 1 }, leave: A, config: N }),
            x = i.useRef(null),
            S = (0, h.z)(
                { ref: x, transform: r || m ? "translateY(0)" : "translateY(-25px)", opacity: +!!r, config: v },
                "animate-always",
            );
        return (
            (0, c.useChain)(r ? [p, x] : [x, p], r ? [0, 0.0625] : [0, 0]),
            y(
                (e, i) =>
                    i &&
                    (0, l.jsx)(I.nE, {
                        className: _.O2,
                        fixed: !0,
                        align: "center",
                        position: "center",
                        targetRef: o,
                        children: () =>
                            (0, l.jsxs)("div", {
                                className: _._7,
                                children: [
                                    (0, l.jsx)(c.animated.div, {
                                        className: _.tm,
                                        style: e,
                                        children: (0, l.jsx)(P, {
                                            className: _.__invalid_overlaySticker,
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
                                        (0, l.jsx)(c.animated.div, {
                                            className: _.av,
                                            style: S,
                                            children: (0, l.jsx)(f.E, {
                                                variant: "body-sm/medium",
                                                className: _.FZ,
                                                children: d.name,
                                            }),
                                        }),
                                ],
                            }),
                    }),
            )
        );
    };
function P(e) {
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
            fileUri: g,
            onError: h,
        } = e,
        E = (0, A.j)(),
        p = (0, y.Th)(t) && !n,
        I = i.useRef(null);
    if (null == u) return null;
    let S = u.format_type === x.TG.LOTTIE ? T : k;
    return (0, l.jsxs)(
        i.Fragment,
        {
            children: [
                (0, l.jsx)(S, {
                    shouldAnimate: p,
                    isFocused: E,
                    size: c,
                    sticker: u,
                    className: d,
                    maskAsset: a,
                    positionRef: I,
                    withLoadingIndicator: m,
                    assetData: f,
                    fileUri: g,
                    onError: h,
                }),
                s &&
                    (0, l.jsx)(L, {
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
n.d(t, {}, { A: P, h: R });
