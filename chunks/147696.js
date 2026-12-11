var s = a(477900),
    n = a(582128),
    l = a(435558),
    i = a.n(l),
    r = a(855986),
    c = a(404938),
    o = a(834730),
    d = a(276293),
    m = a(939249),
    x = a(658675),
    u = a(150934),
    h = a(702805),
    j = a(565645),
    g = a(148719),
    v = a(47167),
    b = a(713654),
    y = a(495273),
    C = a(143133),
    N = a(7584),
    k = a(808728),
    p = a(146587),
    f = a(290782),
    E = a(944304);
function A(e) {
    let { onClose: t, handleReviewPermissions: a, transitionState: l } = e;
    function i(e) {
        return (0, s.jsx)(o.E, { tag: "span", variant: "body-md/medium", color: "text-strong", children: e });
    }
    let r = n.useMemo(
        () => [
            { variant: "secondary", text: p.intl.string(p.t["ETE/oC"]), onClick: t },
            { variant: "primary", text: p.intl.string(p.t.bEnleq), onClick: a },
        ],
        [a, t],
    );
    return (0, s.jsx)(c.a, {
        title: p.intl.string(p.t.PJOCL6),
        actions: r,
        onClose: t,
        transitionState: l,
        children: (0, s.jsxs)("ul", {
            className: E.Dj,
            children: [
                (0, s.jsxs)("li", {
                    className: E.KN,
                    children: [
                        (0, s.jsx)("div", {
                            className: E.P0,
                            children: (0, s.jsx)(j.A, { emojiName: N.Ay.getByName("eyes")?.surrogates, alt: "" }),
                        }),
                        (0, s.jsx)(o.E, {
                            variant: "body-md/normal",
                            color: "text-muted",
                            children: p.intl.format(p.t["8JzOBn"], { emphasisHook: i }),
                        }),
                    ],
                }),
                (0, s.jsxs)("li", {
                    className: E.KN,
                    children: [
                        (0, s.jsx)("div", {
                            className: E.P0,
                            children: (0, s.jsx)(j.A, {
                                emojiName: N.Ay.getByName("star_struck")?.surrogates,
                                alt: "",
                            }),
                        }),
                        (0, s.jsx)(o.E, {
                            variant: "body-md/normal",
                            color: "text-muted",
                            children: p.intl.format(p.t.UcGDkt, { emphasisHook: i }),
                        }),
                    ],
                }),
                (0, s.jsxs)("li", {
                    className: E.KN,
                    children: [
                        (0, s.jsx)("div", {
                            className: E.P0,
                            children: (0, s.jsx)(j.A, { emojiName: N.Ay.getByName("books")?.surrogates, alt: "" }),
                        }),
                        (0, s.jsx)(o.E, {
                            variant: "body-md/normal",
                            color: "text-muted",
                            children: p.intl.format(p.t.kALJ5q, { emphasisHook: i }),
                        }),
                    ],
                }),
            ],
        }),
    });
}
function P(e) {
    let { channel: t, selected: a, onChange: l } = e,
        i = (0, v.Ay)(t),
        r = (0, b.gU)(t) ?? d.TextIcon,
        c = n.useCallback(() => {
            l(t);
        }, [t, l]);
    return (0, s.jsxs)(m.D, {
        "aria-label": i ?? void 0,
        "aria-checked": a,
        className: E.qC,
        onClick: c,
        children: [
            (0, s.jsxs)("div", {
                className: E.yB,
                children: [
                    (0, s.jsx)(r, { className: E.p, size: "xs", color: "currentColor" }),
                    (0, s.jsx)(o.E, {
                        className: E.HA,
                        variant: "body-md/medium",
                        color: "text-default",
                        lineClamp: 1,
                        children: i,
                    }),
                ],
            }),
            (0, s.jsx)("div", { className: E.Mv, children: (0, s.jsx)(x.P, { checked: a }) }),
        ],
    });
}
a.d(
    t,
    {},
    {
        default: function (e) {
            let { transitionState: t, onClose: a, guildId: l, startingChannelId: d } = e,
                m = (0, r.yK)([k.A], () => {
                    let e = k.A.getChannels(l);
                    return (e[k.I] ?? [])
                        .concat(e.VOCAL ?? [])
                        .filter((e) => (0, g.A)(e.channel))
                        .map((e) => e.channel);
                }),
                [x, j] = n.useState(0),
                v = m.find((e) => e.id === d),
                [b, N] = n.useState(null != v ? [v] : []),
                S = b.length === m.length,
                B = n.useCallback(() => {
                    j(1);
                }, [j]),
                K = n.useCallback(
                    (e) => {
                        N((t) => (t.includes(e) ? [...i().pull(t, e)] : [...t, e]));
                    },
                    [N],
                ),
                T = n.useCallback(() => {
                    S ? N([]) : N(m);
                }, [S, m, N]),
                q = n.useCallback(() => {
                    b.forEach((e) => {
                        let t = (0, y.es)(e, e.accessPermissions, !0);
                        ((0, h.R$)(e.id, [t]), a());
                    });
                }, [b, a]),
                z = n.useMemo(
                    () => [
                        { variant: "secondary", text: p.intl.string(p.t["ETE/oC"]), onClick: a },
                        { variant: "primary", text: p.intl.string(p.t.PggHmu), onClick: q, disabled: 0 === b.length },
                    ],
                    [q, a, b.length],
                );
            return 0 === x
                ? (0, s.jsx)(A, { handleReviewPermissions: B, onClose: a, transitionState: t })
                : (0, s.jsxs)(c.a, {
                      title: p.intl.string(p.t.y77PiT),
                      subtitle: p.intl.string(p.t.ZSzBe5),
                      actions: z,
                      onClose: a,
                      transitionState: t,
                      input: (0, s.jsxs)("div", {
                          className: E.TY,
                          children: [
                              (0, s.jsx)(o.E, {
                                  className: E.ko,
                                  variant: "body-xs/semibold",
                                  color: "text-muted",
                                  children: p.intl.format(p.t.rrYCq2, { count: m.length }),
                              }),
                              (0, s.jsx)("div", {
                                  className: E.L7,
                                  children: (0, s.jsx)(u.S, {
                                      onChange: T,
                                      checked: S,
                                      label: p.intl.string((0, C.dU)(p.t.l4rqaz, f.default.Ezf8hl)),
                                      labelType: "secondary",
                                  }),
                              }),
                          ],
                      }),
                      children: [
                          (0, s.jsx)("div", {
                              className: E.XK,
                              children: m.map((e) =>
                                  (0, s.jsx)(P, { channel: e, selected: b.includes(e), onChange: K }, e.id),
                              ),
                          }),
                          (0, s.jsx)("div", {
                              className: E.PE,
                              children: (0, s.jsx)(o.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: p.intl.format(p.t["OP/pKr"], {
                                      emphasisHook: function (e) {
                                          return (0, s.jsx)(o.E, {
                                              tag: "span",
                                              variant: "body-xs/medium",
                                              color: "interactive-text-active",
                                              children: e,
                                          });
                                      },
                                      brandHook: function (e) {
                                          return (0, s.jsx)(o.E, {
                                              tag: "span",
                                              variant: "body-xs/normal",
                                              color: "text-brand",
                                              children: e,
                                          });
                                      },
                                  }),
                              }),
                          }),
                      ],
                  });
        },
    },
);
