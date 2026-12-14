var i = n(477900);
n(582128);
var l = n(503698),
    s = n.n(l),
    a = n(76573),
    r = n(565645),
    o = n(870600),
    d = n(250944);
let u = { [a.pR.PULSE]: d.U6, [a.pR.RING]: d.hN, [a.pR.WAVE]: d.Mz };
n.d(
    t,
    {},
    {
        A: function (e) {
            let { config: t, className: n } = e,
                l = u[(0, o.Zc)(t)],
                a = (0, o.aj)(t.emojis);
            return (0, i.jsx)(
                "div",
                {
                    className: s()(d.nI, n),
                    "aria-hidden": !0,
                    children: t.emojis.map((e, t) =>
                        (0, i.jsx)(
                            r.A,
                            {
                                className: s()(d.Zg, l),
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
                a,
            );
        },
    },
);
