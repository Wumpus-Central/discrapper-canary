var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(284009),
    o = n.n(a),
    c = n(156150),
    u = n(855986),
    d = n(831259),
    m = n(395899),
    f = n(834730),
    g = n(866323),
    h = n(717421),
    E = n(775602),
    I = n(776231),
    p = n(750506),
    A = n(218394),
    y = n(256449),
    x = n(832628),
    _ = n(378058),
    j = n(792996),
    N = n(193833);
function C(e) {
    return e.preventDefault();
}
let S = { tension: 1100, friction: 40 },
    b = { tension: 1600, friction: 60 };
function v(e, t) {
    return s.cloneElement(e, {
        "data-type": "sticker",
        "data-id": t.id,
        "data-name": t.name,
        "data-format-type": t.format_type,
    });
}
function O(e) {
    let t = "description" in e && null != e.description ? `${e.name}, ${e.description}` : e.name;
    return j.intl.formatToPlainString(j.t.rk6pOw, { stickerName: t });
}
function T(e) {
    let { children: t, hasError: n, isLoading: s, maskAsset: l, size: a, withLoadingIndicator: o = !0 } = e,
        c = a >= 33;
    return (0, i.jsxs)("div", {
        className: r()(N.c6, { [N.v2]: n || l }),
        style: { height: a, width: a },
        children: [
            n
                ? (0, i.jsxs)("div", {
                      className: N.z3,
                      children: [
                          (0, i.jsx)(m.StickerSadIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: N.ik,
                          }),
                          c &&
                              (0, i.jsx)(f.E, {
                                  className: N.kc,
                                  color: "text-default",
                                  variant: "body-sm/normal",
                                  children: j.intl.string(j.t["tWYWJ+"]),
                              }),
                      ],
                  })
                : t,
            o && s && (0, i.jsx)("div", { className: N.Mz, "data-expression-loading": !n || void 0 }),
        ],
    });
}
function R(e) {
    let {
            shouldAnimate: t,
            size: l,
            sticker: r,
            fileUri: a,
            assetData: c,
            isFocused: u,
            className: d,
            maskAsset: m,
            positionRef: f,
            withLoadingIndicator: g,
            onError: h,
        } = e,
        E = s.useRef(null),
        p = s.useRef(null),
        [A, y] = s.useState(!0),
        [x, C] = s.useState(!1),
        S = s.useRef(!1);
    S.current = t && u;
    let b = null == a ? (0, _.zg)(r) : a;
    return (o()(null != b, `Unable to determine sticker asset URL. Sticker ID: ${r.id}`),
    s.useEffect(() => {
        if (null == E.current || null == b) return;
        let e = Math.min(2, (0, I.mZ)());
        ((E.current.width = l * e), (E.current.height = l * e));
        let t = !1;
        return (
            !(async function () {
                if (null == b) return;
                let { default: e } = await Promise.all([n.e(570716), n.e(709330)]).then(n.bind(n, 140521));
                null != E.current &&
                    ((p.current = new e({
                        canvas: E.current,
                        animationId: r.id,
                        assetUrl: b,
                        assetData: c,
                        onInitialDraw: () => {
                            t || y(!1);
                        },
                        onError: () => {
                            t || (y(!1), C(!0), h?.());
                        },
                    })),
                    S.current && p.current.setState(!0));
            })(),
            () => {
                (p.current?.drop(), (p.current = null), (t = !0));
            }
        );
    }, [b, l, r.id, c, h]),
    s.useEffect(() => {
        let e;
        (t || (e = 0), p.current?.setState(t && u, e));
    }, [r, t, u]),
    null == b)
        ? null
        : (0, i.jsx)("div", {
              role: "img",
              className: d,
              "aria-label": x ? j.intl.string(j.t.yEvsK9) : O(r),
              ref: f,
              children: (0, i.jsx)(T, {
                  hasError: x,
                  isLoading: A,
                  maskAsset: m,
                  size: l,
                  withLoadingIndicator: g,
                  children: v((0, i.jsx)("canvas", { className: N.ex, ref: E }), r),
              }),
          });
}
let L = (e) => {
        let {
                shouldAnimate: t,
                sticker: n,
                isFocused: l,
                size: a,
                className: o,
                maskAsset: c,
                positionRef: u,
                withLoadingIndicator: m,
                fileUri: f,
            } = e,
            [g, h] = s.useState(!1),
            [E, I] = s.useState(!0),
            [p, A] = s.useState(!1),
            y = s.useRef(null),
            x = s.useRef(null),
            j = f ?? (0, _.zg)(n, { isPreview: !t || !g || !l, size: a }),
            S = s.useCallback(() => {
                I(!1);
            }, []),
            b = s.useCallback(() => {
                A(!0);
            }, []);
        return (s.useEffect(() => {
            if (null != y.current) {
                let { isVisible: e } = y.current;
                h(e);
            }
        }, []),
        s.useLayoutEffect(() => {
            x.current?.complete === !0 && I(!1);
        }, []),
        null == j)
            ? null
            : (0, i.jsx)(d.L, {
                  innerRef: u,
                  ref: y,
                  onChange: h,
                  threshold: 0.7,
                  children: (0, i.jsx)("div", {
                      className: r()(o, N.__invalid_pngImageWrapper),
                      ref: u,
                      children: (0, i.jsx)(T, {
                          hasError: p,
                          isLoading: E,
                          maskAsset: c,
                          size: a,
                          withLoadingIndicator: m,
                          children: v(
                              (0, i.jsx)("img", {
                                  className: N.r3,
                                  alt: O(n),
                                  src: j,
                                  draggable: !1,
                                  onError: b,
                                  onLoad: S,
                                  onContextMenu: C,
                                  ref: x,
                              }),
                              n,
                          ),
                      }),
                  }),
              });
    },
    P = (e) => {
        let {
                disableAnimation: t,
                enlargeScaleFactor: n,
                enlargeWithName: l,
                isInteracting: r,
                positionRef: a,
                size: o,
                sticker: d,
            } = e,
            m = (0, u.bG)([E.Ay], () => E.Ay.useReducedMotion),
            I = s.useRef(null),
            A = { transform: `scale(${m ? 1 : 1 / n})`, opacity: 0 },
            y = (0, g.p)(r, { ref: I, from: A, enter: { transform: "scale(1)", opacity: 1 }, leave: A, config: S }),
            x = s.useRef(null),
            _ = (0, h.z)(
                { ref: x, transform: r || m ? "translateY(0)" : "translateY(-25px)", opacity: +!!r, config: b },
                "animate-always",
            );
        return (
            (0, c.useChain)(r ? [I, x] : [x, I], r ? [0, 0.0625] : [0, 0]),
            y(
                (e, s) =>
                    s &&
                    (0, i.jsx)(p.nE, {
                        className: N.O2,
                        fixed: !0,
                        align: "center",
                        position: "center",
                        targetRef: a,
                        children: () =>
                            (0, i.jsxs)("div", {
                                className: N._7,
                                children: [
                                    (0, i.jsx)(c.animated.div, {
                                        className: N.tm,
                                        style: e,
                                        children: (0, i.jsx)(k, {
                                            className: N.__invalid_overlaySticker,
                                            disableAnimation: t,
                                            enlargeOnInteraction: !1,
                                            isInteracting: r,
                                            maskAsset: !1,
                                            sticker: d,
                                            size: Math.round(o * n),
                                            withLoadingIndicator: !1,
                                        }),
                                    }),
                                    l &&
                                        (0, i.jsx)(c.animated.div, {
                                            className: N.av,
                                            style: _,
                                            children: (0, i.jsx)(f.E, {
                                                variant: "body-sm/medium",
                                                className: N.FZ,
                                                children: d.name,
                                            }),
                                        }),
                                ],
                            }),
                    }),
            )
        );
    };
function k(e) {
    let {
            isInteracting: t = !1,
            disableAnimation: n = !1,
            enlargeOnInteraction: l = !1,
            enlargeWithName: r = !0,
            enlargeScaleFactor: a = 1.55,
            maskAsset: o = !1,
            size: c,
            sticker: u,
            className: d,
            withLoadingIndicator: m,
            assetData: f,
            fileUri: g,
            onError: h,
        } = e,
        E = (0, A.j)(),
        I = (0, y.Th)(t) && !n,
        p = s.useRef(null);
    if (null == u) return null;
    let _ = u.format_type === x.TG.LOTTIE ? R : L;
    return (0, i.jsxs)(
        s.Fragment,
        {
            children: [
                (0, i.jsx)(_, {
                    shouldAnimate: I,
                    isFocused: E,
                    size: c,
                    sticker: u,
                    className: d,
                    maskAsset: o,
                    positionRef: p,
                    withLoadingIndicator: m,
                    assetData: f,
                    fileUri: g,
                    onError: h,
                }),
                l &&
                    (0, i.jsx)(P, {
                        disableAnimation: n,
                        enlargeScaleFactor: a,
                        enlargeWithName: r,
                        isInteracting: t,
                        positionRef: p,
                        size: c,
                        sticker: u,
                    }),
            ],
        },
        `${u.id},${c}`,
    );
}
n.d(t, {}, { A: k, h: O });
