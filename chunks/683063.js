var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(566345),
    o = n(649050),
    d = n(978495),
    u = n(140735),
    c = n(834730),
    _ = n(160733),
    E = n(747556),
    f = n(710778),
    A = n(280336),
    h = n(57587),
    I = n(402883),
    p = n(8777);
let m = { 16: 16, 20: 16, 24: 24, 32: 32, 48: 32, 80: 64 };
n.d(
    t,
    {},
    {
        u: function (e) {
            let {
                    children: t,
                    title: n,
                    titleLineClamp: a,
                    body: g,
                    asset: T,
                    assetSize: S = 48,
                    padding: N = "default",
                    asContainer: C = !1,
                    element: O = "span",
                    position: R = "top",
                    align: y = "center",
                    spacing: L,
                    caretConfig: b,
                    targetElementRef: D,
                    anchorRef: v,
                    positionKey: P,
                    ariaHidden: M = !1,
                    lineClamp: U,
                    ...w
                } = e,
                { targetElement: G, setTargetElementRef: x } = (0, h.q)(v, D),
                {
                    tooltipId: k,
                    isVisible: F,
                    targetElementRef: B,
                    trigger: V,
                } = (0, I.D)({
                    children: t,
                    targetElementRef: x,
                    asContainer: C,
                    containerTag: O,
                    ariaHidden: M,
                    ...w,
                }),
                H = null != n && ("string" != typeof n || "" !== n),
                j = "object" == typeof T && null != T && !r.isValidElement(T),
                W = r.useMemo(
                    () =>
                        (0, i.jsxs)("div", {
                            className: s()(p.jk, { [p.eb]: null == T, [p.Sx]: "lg" === N }),
                            children: [
                                null != T &&
                                    (0, i.jsx)("div", {
                                        className: p.s,
                                        style: { width: S },
                                        children: j
                                            ? (0, i.jsx)(l.v, {
                                                  ...(!(0, d.rm)(T) || !(0, o.Ak)(T.illustration)
                                                      ? T
                                                      : { ...T, aspectRatio: "1/1", size: m[S] }),
                                              })
                                            : T,
                                    }),
                                (0, i.jsxs)("div", {
                                    className: p.P_,
                                    children: [
                                        H && (0, i.jsx)(c.E, { variant: "body-sm/medium", lineClamp: a, children: n }),
                                        (0, i.jsx)(c.E, {
                                            variant: "body-sm/normal",
                                            color: H ? "text-subtle" : "text-default",
                                            lineClamp: U,
                                            children: g,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    [T, S, N, n, a, g, H, j, U],
                ),
                Y = P ?? `${(0, f.Xj)(n ?? "")}|${(0, f.Xj)(g)}`,
                K = (0, A.j)({ shouldShow: F });
            if (!C && !r.isValidElement(t)) return null;
            let $ = K((e, t) =>
                t
                    ? (0, i.jsx)(E.Bc, {
                          isRichTooltip: !0,
                          richTooltipPadding: N,
                          children: (0, i.jsx)(_.R, {
                              isVisible: F,
                              isRendered: !0,
                              targetElementRef: B,
                              targetElement: G,
                              anchorRef: v,
                              id: k,
                              content: W,
                              position: R,
                              align: y,
                              spacing: L,
                              caretConfig: b,
                              animationStyle: e,
                              positionKey: Y,
                          }),
                      })
                    : null,
            );
            return (0, i.jsxs)(i.Fragment, {
                children: [V, M || null == W ? null : (0, i.jsx)(u.A, { id: k, children: W }), $],
            });
        },
    },
);
