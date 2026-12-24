var r = n(477900);
n(582128);
var i = n(503698),
    l = n.n(i),
    a = n(855986),
    o = n(821609),
    s = n(534514),
    u = n(43990),
    c = n(401843),
    d = n(964486),
    h = n(652896),
    m = n(734057),
    f = n(818348),
    p = n(146587),
    g = n(2753);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { stream: t, width: n } = e,
                i = (0, a.bG)([m.A], () => m.A.getChannel(t.channelId));
            (0, d.Ay)(() => {
                i?.isGuildStageVoice() && (0, c.Xi)((0, h._z)(t), !1);
            });
            let A = n < 550 ? "small" : n < 1e3 ? "medium" : "large";
            return (0, r.jsx)(o.N, {
                disableAdaptiveTheme: !0,
                theme: f.NJ.ONYX,
                children: (e) =>
                    (0, r.jsx)("div", {
                        className: l()(g.container, e),
                        children: (0, r.jsxs)("div", {
                            className: g.content,
                            children: [
                                (0, r.jsx)("div", {
                                    className: l()(g.artContainer, g[A]),
                                    children: (0, r.jsx)("div", { className: l()(g.art, g[A]) }),
                                }),
                                (0, r.jsxs)("div", {
                                    className: g.cta,
                                    children: [
                                        (0, r.jsx)(s.D, {
                                            color: "none",
                                            variant: "small" === A ? "heading-sm/medium" : "heading-lg/medium",
                                            className: g.header,
                                            children: p.intl.formatToMarkdownString(p.t.Kb4Ukp, {}),
                                        }),
                                        (0, r.jsx)(u.$, {
                                            variant: "secondary",
                                            size: "small" === A ? "sm" : "md",
                                            onClick: (e) => {
                                                (e.stopPropagation(), (0, c.Xi)((0, h._z)(t)));
                                            },
                                            text: p.intl.string(p.t["4EGMWL"]),
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    }),
            });
        },
    },
);
