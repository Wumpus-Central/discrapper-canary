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
    E = n(866323),
    h = n(717421),
    g = n(775602),
    I = n(776231),
    p = n(750506),
    A = n(218394),
    _ = n(256449),
    y = n(832628),
    x = n(378058),
    N = n(792996),
    j = n(193833);
function C(e) {
    return e.preventDefault();
}
let S = { tension: 1100, friction: 40 },
    v = { tension: 1600, friction: 60 };
function b(e, t) {
    return s.cloneElement(e, {
        "data-type": "sticker",
        "data-id": t.id,
        "data-name": t.name,
        "data-format-type": t.format_type,
    });
}
function O(e) {
    let t = "description" in e && null != e.description ? `${e.name}, ${e.description}` : e.name;
    return N.intl.formatToPlainString(N.t.rk6pOw, { stickerName: t });
}
function T(e) {
    let { children: t, hasError: n, isLoading: s, maskAsset: l, size: a, withLoadingIndicator: o = !0 } = e,
        c = a >= 33;
    return (0, i.jsxs)("div", {
        className: r()(j.c6, { [j.v2]: n || l }),
        style: { height: a, width: a },
        children: [
            n
                ? (0, i.jsxs)("div", {
                      className: j.z3,
                      children: [
                          (0, i.jsx)(m.StickerSadIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: j.ik,
                          }),
                          c &&
                              (0, i.jsx)(f.E, {
                                  className: j.kc,
                                  color: "text-default",
                                  variant: "body-sm/normal",
                                  children: N.intl.string(N.t["tWYWJ+"]),
                              }),
                      ],
                  })
                : t,
            o && s && (0, i.jsx)("div", { className: j.Mz }),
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
            withLoadingIndicator: E,
            onError: h,
        } = e,
        g = s.useRef(null),
        p = s.useRef(null),
        [A, _] = s.useState(!0),
        [y, C] = s.useState(!1),
        S = s.useRef(!1);
    S.current = t && u;
    let v = null == a ? (0, x.zg)(r) : a;
    return (o()(null != v, `Unable to determine sticker asset URL. Sticker ID: ${r.id}`),
    s.useEffect(() => {
        if (null == g.current || null == v) return;
        let e = Math.min(2, (0, I.mZ)());
        ((g.current.width = l * e), (g.current.height = l * e));
        let t = !1;
        return (
            !(async function () {
                if (null == v) return;
                let { default: e } = await Promise.all([n.e(570716), n.e(709330)]).then(n.bind(n, 140521));
                null != g.current &&
                    ((p.current = new e({
                        canvas: g.current,
                        animationId: r.id,
                        assetUrl: v,
                        assetData: c,
                        onInitialDraw: () => {
                            t || _(!1);
                        },
                        onError: () => {
                            t || (_(!1), C(!0), h?.());
                        },
                    })),
                    S.current && p.current.setState(!0));
            })(),
            () => {
                (p.current?.drop(), (p.current = null), (t = !0));
            }
        );
    }, [v, l, r.id, c, h]),
    s.useEffect(() => {
        let e;
        (t || (e = 0), p.current?.setState(t && u, e));
    }, [r, t, u]),
    null == v)
        ? null
        : (0, i.jsx)("div", {
              role: "img",
              className: d,
              "aria-label": y ? N.intl.string(N.t.yEvsK9) : O(r),
              ref: f,
              children: (0, i.jsx)(T, {
                  hasError: y,
                  isLoading: A,
                  maskAsset: m,
                  size: l,
                  withLoadingIndicator: E,
                  children: b((0, i.jsx)("canvas", { className: j.ex, ref: g }), r),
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
            [E, h] = s.useState(!1),
            [g, I] = s.useState(!0),
            [p, A] = s.useState(!1),
            _ = s.useRef(null),
            y = s.useRef(null),
            N = f ?? (0, x.zg)(n, { isPreview: !t || !E || !l, size: a }),
            S = s.useCallback(() => {
                I(!1);
            }, []),
            v = s.useCallback(() => {
                A(!0);
            }, []);
        return (s.useEffect(() => {
            if (null != _.current) {
                let { isVisible: e } = _.current;
                h(e);
            }
        }, []),
        s.useLayoutEffect(() => {
            y.current?.complete === !0 && I(!1);
        }, []),
        null == N)
            ? null
            : (0, i.jsx)(d.L, {
                  innerRef: u,
                  ref: _,
                  onChange: h,
                  threshold: 0.7,
                  children: (0, i.jsx)("div", {
                      className: r()(o, j.__invalid_pngImageWrapper),
                      ref: u,
                      children: (0, i.jsx)(T, {
                          hasError: p,
                          isLoading: g,
                          maskAsset: c,
                          size: a,
                          withLoadingIndicator: m,
                          children: b(
                              (0, i.jsx)("img", {
                                  className: j.r3,
                                  alt: O(n),
                                  src: N,
                                  draggable: !1,
                                  onError: v,
                                  onLoad: S,
                                  onContextMenu: C,
                                  ref: y,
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
            m = (0, u.bG)([g.Ay], () => g.Ay.useReducedMotion),
            I = s.useRef(null),
            A = { transform: `scale(${m ? 1 : 1 / n})`, opacity: 0 },
            _ = (0, E.p)(r, { ref: I, from: A, enter: { transform: "scale(1)", opacity: 1 }, leave: A, config: S }),
            y = s.useRef(null),
            x = (0, h.z)(
                { ref: y, transform: r || m ? "translateY(0)" : "translateY(-25px)", opacity: +!!r, config: v },
                "animate-always",
            );
        return (
            (0, c.useChain)(r ? [I, y] : [y, I], r ? [0, 0.0625] : [0, 0]),
            _(
                (e, s) =>
                    s &&
                    (0, i.jsx)(p.nE, {
                        className: j.O2,
                        fixed: !0,
                        align: "center",
                        position: "center",
                        targetRef: a,
                        children: () =>
                            (0, i.jsxs)("div", {
                                className: j._7,
                                children: [
                                    (0, i.jsx)(c.animated.div, {
                                        className: j.tm,
                                        style: e,
                                        children: (0, i.jsx)(k, {
                                            className: j.__invalid_overlaySticker,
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
                                            className: j.av,
                                            style: x,
                                            children: (0, i.jsx)(f.E, {
                                                variant: "body-sm/medium",
                                                className: j.FZ,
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
            fileUri: E,
            onError: h,
        } = e,
        g = (0, A.j)(),
        I = (0, _.Th)(t) && !n,
        p = s.useRef(null);
    if (null == u) return null;
    let x = u.format_type === y.TG.LOTTIE ? R : L;
    return (0, i.jsxs)(
        s.Fragment,
        {
            children: [
                (0, i.jsx)(x, {
                    shouldAnimate: I,
                    isFocused: g,
                    size: c,
                    sticker: u,
                    className: d,
                    maskAsset: o,
                    positionRef: p,
                    withLoadingIndicator: m,
                    assetData: f,
                    fileUri: E,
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
