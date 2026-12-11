var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(109112),
    l = n(854456),
    o = n(744700),
    d = n(454908),
    c = n(989533);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { game: t, iconClassName: n, withBackground: r = !1, allowFetch: u = !0 } = e,
                _ = (0, l.A)(r),
                { id: E, icon: A } = t,
                f = (0, o.A)(E, A, { size: 32 }),
                { data: h } = (0, d.I)(u && null == f ? E : void 0),
                I = f ?? h?.getIconURL(32),
                p = a()(n, { [c.VA]: r });
            return null != I
                ? (0, i.jsx)("img", { alt: "", className: p, height: 32, loading: "lazy", src: I, width: 32, style: _ })
                : (0, i.jsx)(s.UnknownGameIcon, { className: n, size: "md" });
        },
    },
);
