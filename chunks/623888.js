var i = n(477900);
n(582128);
var l = n(503698),
    a = n.n(l),
    s = n(76573),
    r = n(565645),
    u = n(870600),
    d = n(250944);
let o = { [s.pR.PULSE]: d.U6, [s.pR.RING]: d.hN, [s.pR.WAVE]: d.Mz };
n.d(
    t,
    {},
    {
        A: function (e) {
            let { config: t, className: n } = e,
                l = o[(0, u.Zc)(t)],
                s = (0, u.aj)(t.emojis);
            return (0, i.jsx)(
                "div",
                {
                    className: a()(d.nI, n),
                    "aria-hidden": !0,
                    children: t.emojis.map((e, t) =>
                        (0, i.jsx)(
                            r.A,
                            {
                                className: a()(d.Zg, l),
                                emojiId: e.id,
                                emojiName: null == e.id ? e.name : void 0,
                                surrogate: null == e.id ? e.name : void 0,
                                animated: e.animated,
                                shouldAnimate: !0,
                                canSelect: !1,
                                size: "reaction",
                            },
                            t,
                        ),
                    ),
                },
                s,
            );
        },
    },
);
