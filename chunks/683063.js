var n = i(477900),
    t = i(582128),
    s = i(503698),
    a = i.n(s),
    r = i(566345),
    d = i(140735),
    o = i(834730),
    c = i(160733),
    u = i(747556),
    h = i(710778),
    m = i(280336),
    p = i(57587),
    j = i(402883),
    x = i(8777);
i.d(
    l,
    {},
    {
        u: function (e) {
            let {
                    children: l,
                    title: i,
                    titleLineClamp: s,
                    body: g,
                    asset: f,
                    assetSize: E = 48,
                    padding: b = "default",
                    asContainer: v = !1,
                    element: y = "span",
                    position: R = "top",
                    align: k = "center",
                    spacing: C,
                    caretConfig: w,
                    targetElementRef: N,
                    anchorRef: S,
                    positionKey: T,
                    ariaHidden: V = !1,
                    lineClamp: _,
                    ...K
                } = e,
                { targetElement: P, setTargetElementRef: X } = (0, p.q)(S, N),
                {
                    tooltipId: $,
                    isVisible: q,
                    targetElementRef: A,
                    trigger: B,
                } = (0, j.D)({
                    children: l,
                    targetElementRef: X,
                    asContainer: v,
                    containerTag: y,
                    ariaHidden: V,
                    ...K,
                }),
                D = null != i && ("string" != typeof i || "" !== i),
                F = null != f && !t.isValidElement(f),
                M = t.useMemo(
                    () =>
                        (0, n.jsxs)("div", {
                            className: a()(x.jk, { [x.eb]: null == f, [x.Sx]: "lg" === b }),
                            children: [
                                null != f &&
                                    (0, n.jsx)("div", {
                                        className: x.s,
                                        style: { width: E },
                                        children: F ? (0, n.jsx)(r.v, { ...f }) : f,
                                    }),
                                (0, n.jsxs)("div", {
                                    className: x.P_,
                                    children: [
                                        D && (0, n.jsx)(o.E, { variant: "body-sm/medium", lineClamp: s, children: i }),
                                        (0, n.jsx)(o.E, {
                                            variant: "body-sm/normal",
                                            color: D ? "text-subtle" : "text-default",
                                            lineClamp: _,
                                            children: g,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    [f, E, b, i, s, g, D, F, _],
                ),
                z = T ?? `${(0, h.Xj)(i ?? "")}|${(0, h.Xj)(g)}`,
                G = (0, m.j)({ shouldShow: q });
            if (!v && !t.isValidElement(l)) return null;
            let H = G((e, l) =>
                l
                    ? (0, n.jsx)(u.Bc, {
                          isRichTooltip: !0,
                          richTooltipPadding: b,
                          children: (0, n.jsx)(c.R, {
                              isVisible: q,
                              isRendered: !0,
                              targetElementRef: A,
                              targetElement: P,
                              anchorRef: S,
                              id: $,
                              content: M,
                              position: R,
                              align: k,
                              spacing: C,
                              caretConfig: w,
                              animationStyle: e,
                              positionKey: z,
                          }),
                      })
                    : null,
            );
            return (0, n.jsxs)(n.Fragment, {
                children: [B, V || null == M ? null : (0, n.jsx)(d.A, { id: $, children: M }), H],
            });
        },
    },
);
