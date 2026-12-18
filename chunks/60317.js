var l = n(435558),
    i = n(115560),
    s = n(776231),
    r = n(716365),
    o = n(998304),
    a = n(297494);
let c = (0, l.memoize)(
    (e, t, n, l) =>
        new Promise((e) => {
            let i = new Image();
            ((i.src = t),
                (i.crossOrigin = "Anonymous"),
                (i.onload = () => {
                    let t = 32 * (0, s.mZ)(),
                        r = JSON.stringify(n);
                    if (
                        (null != l && (r = (0, a.v)(r, (0, o.E2)(l))),
                        (i.width === t && i.height === t) || (0 === i.width && 0 === i.height))
                    )
                        e(JSON.parse(r));
                    else {
                        let t = (128 / i.width) * i.height;
                        e(
                            JSON.parse(
                                (r = (r = r.replace(/"w":128,"h":128/, `"w":128,"h":${t}`)).replace(
                                    /"a":{"a":0,"k":\[64,64/,
                                    `"a":{"a":0,"k":[64,${t / 2}`,
                                )),
                            ),
                        );
                    }
                }));
        }),
);
n.d(
    t,
    {},
    {
        e: function (e, t, n, l) {
            let { emojiSize: s, key: o, messageId: a } = l ?? {},
                c = (0, r.Br)(e, null != s ? 2 * s : void 0);
            return { channelId: n, messageId: a, emoji: e, animationId: (0, i.A)(), url: c, key: o, color: t };
        },
        f: c,
    },
);
