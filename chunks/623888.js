var i = n(477900);
n(582128);
var l = n(503698),
    a = n.n(l),
    s = n(76573),
    r = n(565645),
    d = n(870600),
    u = n(250944);
let o = { [s.pR.PULSE]: u.U6, [s.pR.RING]: u.hN, [s.pR.WAVE]: u.Mz };
n.d(
    t,
    {},
    {
        A: function (e) {
            let { config: t, className: n } = e,
                l = o[(0, d.Zc)(t)],
                s = (0, d.aj)(t.emojis);
            return (0, i.jsx)(
                "div",
                {
                    className: a()(u.nI, n),
                    "aria-hidden": !0,
                    children: t.emojis.map((e, t) =>
                        (0, i.jsx)(
                            r.A,
                            {
                                className: a()(u.Zg, l),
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
