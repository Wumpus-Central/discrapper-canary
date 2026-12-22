var l = a(477900);
a(582128);
var n = a(939249),
    r = a(834730),
    i = a(147925),
    s = a(377578),
    o = a(898612),
    u = a(232492),
    c = a(80595);
a.d(
    t,
    {},
    {
        A: function (e) {
            let { benefit: t, guildId: a, onClick: d } = e,
                h = (0, u.A)(a, t.ref_id),
                m = (0, l.jsx)(s.A, { guildId: a, emojiId: t.emoji_id, emojiName: t.emoji_name });
            return (0, l.jsxs)(n.D, {
                className: c.kL,
                onClick: function () {
                    (h?.navigateToChannel(), d());
                },
                "aria-label": h?.ariaLabel,
                role: "link",
                children: [
                    (0, l.jsx)("div", { className: c.qq, children: m }),
                    (0, l.jsxs)("div", {
                        className: c.op,
                        children: [
                            (0, l.jsx)(r.E, {
                                variant: "body-md/medium",
                                color: "text-strong",
                                className: c.UU,
                                children: (0, o.A)(t),
                            }),
                            (0, l.jsx)(r.E, {
                                color: "interactive-text-default",
                                variant: "body-sm/normal",
                                children: t.description,
                            }),
                        ],
                    }),
                    (0, l.jsx)(i.A, { direction: i.A.Directions.RIGHT, className: c.OW }),
                ],
            });
        },
    },
);
