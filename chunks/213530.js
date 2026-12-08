var a = s(477900),
    n = s(503698),
    r = s.n(n),
    l = s(855986),
    i = s(462887),
    p = s(607470),
    c = s(413599),
    d = s(547961);
s.d(
    t,
    {},
    {
        K: function (e) {
            let { className: t, options: s } = e,
                n = (0, l.bG)([c.A], () => (0, i.M)(c.A.theme));
            return null == s
                ? null
                : null != s
                  ? s.animated
                      ? (0, a.jsx)(p.A, {
                            src: s.getSrc(n),
                            className: r()(d.O, t),
                            style: s.style,
                            loop: !1,
                            muted: !0,
                            autoPlay: !0,
                        })
                      : (0, a.jsx)("img", {
                            src: s.getSrc(n),
                            className: r()(d.O, t),
                            style: s.style,
                            alt: "",
                            "aria-hidden": "true",
                        })
                  : null;
        },
    },
);
