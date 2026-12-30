var n = l(477900),
    s = l(582128),
    t = l(404938),
    e = l(331322),
    r = l(834730),
    o = l(534890),
    c = l(323384),
    d = l(408278),
    m = l(872351),
    h = l(708988),
    u = l(355028),
    x = l(192074),
    b = l(215380),
    p = l(146587),
    j = l(108377);
l.d(
    a,
    {},
    {
        default: function (i) {
            let { project: a, transitionState: l, onClose: f } = i,
                { orderedTargets: g, move: v, save: C } = (0, x.CI)(a),
                k = s.useCallback(() => {
                    (C(), f());
                }, [f, C]);
            return (0, n.jsx)(t.a, {
                transitionState: l,
                onClose: f,
                title: p.intl.string(b.default["i/26hH"]),
                subtitle: a.name,
                size: "sm",
                actions: [
                    { text: p.intl.string(p.t["ETE/oC"]), variant: "secondary", onClick: f },
                    { text: p.intl.string(p.t["R3BPH+"]), variant: "primary", onClick: k, disabled: g.length < 2 },
                ],
                children: (0, n.jsxs)(e.B, {
                    gap: 16,
                    children: [
                        (0, n.jsx)(r.E, {
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            children: p.intl.string(b.default.M6fiPx),
                        }),
                        (0, n.jsx)("div", {
                            className: j.p_,
                            role: "list",
                            "aria-label": p.intl.string(b.default["i/26hH"]),
                            children: g.map((i, l) => {
                                let s = (0, u.F_)(i),
                                    t = (0, x.GK)(i, a.name),
                                    e = "bot" === i.mode ? o.ChatIcon : c.AppsIcon;
                                return (0, n.jsxs)(
                                    "div",
                                    {
                                        className: j.nM,
                                        role: "listitem",
                                        children: [
                                            (0, n.jsx)("span", {
                                                className: j.Kk,
                                                "aria-hidden": !0,
                                                children: (0, n.jsx)(e, { size: "sm", color: "currentColor" }),
                                            }),
                                            (0, n.jsxs)("div", {
                                                className: j.WI,
                                                children: [
                                                    (0, n.jsx)(r.E, {
                                                        variant: "body-md/medium",
                                                        color: "text-strong",
                                                        className: j.Pf,
                                                        children: t,
                                                    }),
                                                    0 === l
                                                        ? (0, n.jsx)("span", {
                                                              className: j.ik,
                                                              children: (0, n.jsx)(r.E, {
                                                                  variant: "body-xs/semibold",
                                                                  color: "text-subtle",
                                                                  children: p.intl.string(b.default.yEPeK4),
                                                              }),
                                                          })
                                                        : null,
                                                ],
                                            }),
                                            (0, n.jsxs)("div", {
                                                className: j.ne,
                                                children: [
                                                    (0, n.jsx)(d.K, {
                                                        icon: m.ArrowSmallUpIcon,
                                                        size: "sm",
                                                        variant: "icon-only",
                                                        "aria-label": p.intl.formatToPlainString(b.default.H4l0Rc, {
                                                            name: t,
                                                        }),
                                                        disabled: 0 === l,
                                                        onClick: () => v(l, l - 1),
                                                    }),
                                                    (0, n.jsx)(d.K, {
                                                        icon: h.ArrowSmallDownIcon,
                                                        size: "sm",
                                                        variant: "icon-only",
                                                        "aria-label": p.intl.formatToPlainString(b.default["PD+a67"], {
                                                            name: t,
                                                        }),
                                                        disabled: l === g.length - 1,
                                                        onClick: () => v(l, l + 1),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    },
                                    s,
                                );
                            }),
                        }),
                    ],
                }),
            });
        },
    },
);
