var n = r(477900);
r(582128);
var l = r(607470),
    a = r(847608),
    i = r(169819);
r.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    backgroundImage: t,
                    backgroundSize: r = "cover",
                    backgroundPosition: c = "center",
                    backgroundRepeat: s = "no-repeat",
                    backgroundColor: u,
                    padding: o = 16,
                    children: d,
                } = e,
                h = (0, a.A)(t),
                m = (0, a.c)(h?.mimeType);
            return (0, n.jsxs)("div", {
                className: i.k,
                style: {
                    ...(!m && null != h ? { backgroundImage: `url(${h.src})` } : {}),
                    backgroundSize: r,
                    backgroundPosition: c,
                    backgroundRepeat: s,
                    backgroundColor: u,
                    padding: o,
                },
                children: [
                    m &&
                        null != h &&
                        (0, n.jsx)(l.A, {
                            className: i.O,
                            src: h.src,
                            autoPlay: !0,
                            loop: !0,
                            muted: !0,
                            playsInline: !0,
                        }),
                    d,
                ],
            });
        },
    },
);
