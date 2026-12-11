var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(164433),
    o = n(140735),
    d = n(834730),
    c = n(160733),
    u = n(747556),
    _ = n(710778),
    E = n(280336),
    A = n(57587),
    f = n(402883),
    h = n(8777);
n.d(
    t,
    {},
    {
        u: function (e) {
            let {
                    children: t,
                    title: n,
                    titleLineClamp: a,
                    body: I,
                    asset: p,
                    assetSize: m = 48,
                    padding: g = "default",
                    asContainer: T = !1,
                    element: S = "span",
                    position: N = "top",
                    align: C = "center",
                    spacing: O,
                    caretConfig: R,
                    targetElementRef: y,
                    anchorRef: L,
                    positionKey: b,
                    ariaHidden: D = !1,
                    lineClamp: v,
                    ...P
                } = e,
                { targetElement: M, setTargetElementRef: U } = (0, A.q)(L, y),
                {
                    tooltipId: w,
                    isVisible: G,
                    targetElementRef: x,
                    trigger: k,
                } = (0, f.D)({
                    children: t,
                    targetElementRef: U,
                    asContainer: T,
                    containerTag: S,
                    ariaHidden: D,
                    ...P,
                }),
                F = null != n && ("string" != typeof n || "" !== n),
                B = null != p && !r.isValidElement(p),
                V = r.useMemo(
                    () =>
                        (0, i.jsxs)("div", {
                            className: s()(h.jk, { [h.eb]: null == p, [h.Sx]: "lg" === g }),
                            children: [
                                null != p &&
                                    (0, i.jsx)("div", {
                                        className: h.s,
                                        style: { width: m },
                                        children: B ? (0, i.jsx)(l.v, { ...p }) : p,
                                    }),
                                (0, i.jsxs)("div", {
                                    className: h.P_,
                                    children: [
                                        F && (0, i.jsx)(d.E, { variant: "body-sm/medium", lineClamp: a, children: n }),
                                        (0, i.jsx)(d.E, {
                                            variant: "body-sm/normal",
                                            color: F ? "text-subtle" : "text-default",
                                            lineClamp: v,
                                            children: I,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    [p, m, g, n, a, I, F, B, v],
                ),
                H = b ?? `${(0, _.Xj)(n ?? "")}|${(0, _.Xj)(I)}`,
                j = (0, E.j)({ shouldShow: G });
            if (!T && !r.isValidElement(t)) return null;
            let W = j((e, t) =>
                t
                    ? (0, i.jsx)(u.Bc, {
                          isRichTooltip: !0,
                          richTooltipPadding: g,
                          children: (0, i.jsx)(c.R, {
                              isVisible: G,
                              isRendered: !0,
                              targetElementRef: x,
                              targetElement: M,
                              anchorRef: L,
                              id: w,
                              content: V,
                              position: N,
                              align: C,
                              spacing: O,
                              caretConfig: R,
                              animationStyle: e,
                              positionKey: H,
                          }),
                      })
                    : null,
            );
            return (0, i.jsxs)(i.Fragment, {
                children: [k, D || null == V ? null : (0, i.jsx)(o.A, { id: w, children: V }), W],
            });
        },
    },
);
