var l = n(477900),
    i = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(435558),
    o = n(451988),
    u = n(939249),
    c = n(866665),
    d = n(92259),
    m = n(893007),
    p = n(218429),
    g = n(964486),
    f = n(943935),
    h = n(461782),
    A = n(24898),
    x = n(40056),
    v = n(146587),
    E = n(950183),
    C = n(507199);
function j(e) {
    (e.preventDefault(), e.stopPropagation());
}
function I(e) {
    return (1 & e.buttons) == 1;
}
let b = i.memo(function (e) {
    let { mirror: t = !1, streamId: n, paused: r } = e,
        { onActive: b, onPreventIdle: S, onAllowIdle: y } = i.useContext(h.k3),
        {
            enabled: N,
            zoomLevel: _,
            minZoom: w,
            maxZoom: k,
            isDragging: R,
            isWheeling: D,
            isSlidering: T,
            setIsSlidering: L,
            doZoom: M,
            isZooming: P,
            videoAspectRatio: O,
            wrapperRef: G,
            panOffset: V,
            setPanOffset: F,
            clampPanOffset: H,
        } = i.useContext(x.e9),
        [U, W] = i.useState(!1),
        z = i.useRef(null),
        $ = _ > w,
        B = i.useCallback(() => {
            S("interact");
        }, [S]),
        K = i.useCallback(() => {
            (W(!1), y("interact"));
        }, [y]),
        Y = i.useMemo(() => {
            let e = 120 * Math.min(O, 32 / 9);
            return { "--custom-zoom-minimap-width": `${e}px`, "--custom-zoom-minimap-height": "120px" };
        }, [O]),
        Z = i.useCallback(
            (e) => {
                if (null == z.current || null == G.current) return;
                let t = z.current.getBoundingClientRect(),
                    n = G.current.clientWidth,
                    l = G.current.clientHeight,
                    i = e.x - t.left,
                    r = e.y - t.top;
                F(H({ x: (0.5 - i / t.width) * n * _, y: (0.5 - r / t.height) * l * _ }));
            },
            [H, _, G, F],
        ),
        X = i.useCallback(
            (e) => {
                I(e) && (e.preventDefault(), e.stopPropagation(), W(!0), Z({ x: e.clientX, y: e.clientY }));
            },
            [Z],
        ),
        Q = i.useCallback(
            (e) => {
                U && (e.preventDefault(), e.stopPropagation(), Z({ x: e.clientX, y: e.clientY }));
            },
            [U, Z],
        ),
        q = i.useCallback(
            (e) => {
                !U || I(e) || (e.preventDefault(), e.stopPropagation(), W(!1));
            },
            [U],
        ),
        J = A.Ay.getVideoComponent(),
        ee = i.useMemo(() => {
            let e = null != G.current ? G.current.clientWidth : 1,
                t = null != G.current ? G.current.clientHeight : 1,
                n = 1 / _,
                l = 1 / _,
                i = 0.5 - V.x / (e * _),
                r = 0.5 - V.y / (t * _);
            return {
                "--custom-zoom-indicator-left": `${100 * (0, s.clamp)(i - n / 2, 0, 1 - n)}%`,
                "--custom-zoom-indicator-top": `${100 * (0, s.clamp)(r - l / 2, 0, 1 - l)}%`,
                "--custom-zoom-indicator-width": `${100 * n}%`,
                "--custom-zoom-indicator-height": `${100 * l}%`,
                "--custom-zoom-indicator-transition":
                    R || U || D || T
                        ? "none"
                        : "top 0.1s ease-out, left 0.1s ease-out, width 0.1s ease-out, height 0.1s ease-out",
            };
        }, [R, U, D, T, V, _, G]),
        et = i.useCallback(
            (e) => {
                (e.preventDefault(), e.stopPropagation(), M(_ - 0.25, x.qd, "button"));
            },
            [M, _],
        ),
        en = i.useCallback(
            (e) => {
                (e.preventDefault(), e.stopPropagation(), M(_ + 0.25, x.qd, "button"));
            },
            [M, _],
        ),
        el = i.useRef(null),
        ei = i.useCallback(
            (e) => {
                (L(!0),
                    M(e, x.qd, "slider"),
                    b(),
                    null == el.current && (el.current = new o.Ep()),
                    el.current.start(100, () => {
                        L(!1);
                    }));
            },
            [M, b, L],
        );
    return ((0, g.l0)(() => {
        el.current?.stop();
    }),
    N && null != n)
        ? (0, l.jsxs)("div", {
              className: a()(C.ne, { [C.Ge]: P || $ }),
              onMouseEnter: B,
              onMouseLeave: K,
              onClick: j,
              children: [
                  (P || $) &&
                      (0, l.jsx)(u.D, {
                          onClick: j,
                          onMouseEnter: B,
                          onMouseLeave: K,
                          children: (0, l.jsxs)("div", {
                              ref: z,
                              className: C.Wc,
                              style: Y,
                              onPointerDown: function (e) {
                                  I(e) && e.currentTarget.setPointerCapture(e.pointerId);
                              },
                              onMouseDown: X,
                              onMouseMove: Q,
                              onMouseUp: q,
                              children: [
                                  (0, l.jsx)(J, {
                                      className: a()(C.BZ, { [E.mirror]: t }),
                                      streamId: n,
                                      paused: r,
                                      reportContainerResized: !1,
                                  }),
                                  (0, l.jsx)("div", { className: C.xq, style: ee }),
                              ],
                          }),
                      }),
                  (0, l.jsxs)("div", {
                      className: C.xu,
                      children: [
                          (P || $) &&
                              (0, l.jsxs)(l.Fragment, {
                                  children: [
                                      (0, l.jsx)(c.m, {
                                          text: v.intl.string(v.t.M6Cmwy),
                                          position: "top",
                                          asContainer: !0,
                                          children: (0, l.jsx)(f.A, {
                                              icon: d.MagnifyingGlassMinusIcon,
                                              onClick: et,
                                              disabled: _ <= w,
                                              "aria-label": v.intl.string(v.t.M6Cmwy),
                                          }),
                                      }),
                                      (0, l.jsx)(m.A, {
                                          minValue: w,
                                          maxValue: k,
                                          step: 0.01,
                                          value: _,
                                          onChange: ei,
                                          formatValue: (e) => `${Math.round(100 * e)}%`,
                                          "aria-label": v.intl.string(v.t.grzPmr),
                                      }),
                                  ],
                              }),
                          (0, l.jsx)(c.m, {
                              text: v.intl.string(v.t["9hMafy"]),
                              position: "top",
                              asContainer: !0,
                              children: (0, l.jsx)(f.A, {
                                  icon: p.MagnifyingGlassPlusIcon,
                                  onClick: en,
                                  disabled: _ >= k,
                                  "aria-label": v.intl.string(v.t["9hMafy"]),
                              }),
                          }),
                      ],
                  }),
              ],
          })
        : null;
});
n.d(t, {}, { A: b });
