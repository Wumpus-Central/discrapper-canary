n.r(t);
var r = n(477900);
n(582128);
var o = n(855986),
    a = n(110384),
    i = n(834730),
    l = n(123292),
    s = n(47167),
    _ = n(860227),
    c = n(888675),
    d = n(976860),
    p = n(734057),
    u = n(539233),
    m = n(652215),
    g = n(418596);
n.d(
    t,
    {},
    {
        default: function (e) {
            let { message: t, source: n, preview: h, author: x, compact: C } = e,
                f = (0, o.bG)([p.A], () => p.A.getChannel(n.channelId), [n.channelId]),
                b = (0, s.Ay)(f);
            return (0, r.jsx)(c.A, {
                compact: C,
                contentClassName: g.Qs,
                timestampClassName: g.vE,
                iconNode: (0, r.jsx)(a.ArrowAngleLeftUpIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                timestamp: t.timestamp,
                children: (0, r.jsxs)(i.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "text-muted",
                    id: (0, _.CJ)(t),
                    className: g.nM,
                    children: [
                        (0, r.jsx)(i.E, {
                            tag: "span",
                            variant: "body-md/semibold",
                            color: "text-muted",
                            className: g.cy,
                            lineClamp: 1,
                            children: x.nick,
                        }),
                        " is following up on ",
                        (0, r.jsx)("span", {
                            className: g.VH,
                            children: (0, r.jsx)(l.Q, {
                                text: h,
                                variant: "secondary",
                                "aria-label": `Jump to source: ${h} in ${b}`,
                                onClick: () => (0, d.pX)(m.BVt.CHANNEL(n.guildId, n.channelId, n.messageId)),
                            }),
                        }),
                        " in ",
                        (0, r.jsx)(u.Ay, {
                            channel: f,
                            children: (0, r.jsx)(l.Q, {
                                text: null == f ? "the source channel" : `#${b}`,
                                variant: "secondary",
                                onClick: () => (0, d.pX)(m.BVt.CHANNEL(n.guildId, n.channelId)),
                            }),
                        }),
                    ],
                }),
            });
        },
    },
);
