var n = r(477900),
    l = r(607470),
    a = r(847608),
    i = r(715333);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { src: t } = e,
                r = (0, a.A)(t);
            return null == r
                ? null
                : (0, a.c)(r.mimeType)
                  ? (0, n.jsx)(l.A, { className: i.S, src: r.src, autoPlay: !0, loop: !0, muted: !0, playsInline: !0 })
                  : (0, n.jsx)("img", { className: i.S, src: r.src, alt: r.alt ?? "" });
        },
    },
);
