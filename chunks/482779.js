var n,
    o = e(101968),
    c = e(252268),
    u = e(143320),
    i = e(239586),
    a = e(469520),
    p = e(447280),
    f = e(583178),
    d = "prototype",
    l = "script",
    s = f("IE_PROTO"),
    v = function () {},
    h = function (t) {
        return "<" + l + ">" + t + "</" + l + ">";
    },
    b = function (t) {
        (t.write(h("")), t.close());
        var r = t.parentWindow.Object;
        return ((t = null), r);
    },
    m = function () {
        var t,
            r = p("iframe");
        return (
            (r.style.display = "none"),
            a.appendChild(r),
            (r.src = String("java" + l + ":")),
            (t = r.contentWindow.document).open(),
            t.write(h("document.F=Object")),
            t.close(),
            t.F
        );
    },
    y = function () {
        try {
            n = new ActiveXObject("htmlfile");
        } catch (t) {}
        y = "u" > typeof document ? (document.domain && n ? b(n) : m()) : b(n);
        for (var t = u.length; t--;) delete y[d][u[t]];
        return y();
    };
((i[s] = !0),
    (t.exports =
        Object.create ||
        function (t, r) {
            var e;
            return (
                null !== t ? ((v[d] = o(t)), (e = new v()), (v[d] = null), (e[s] = t)) : (e = y()),
                void 0 === r ? e : c.f(e, r)
            );
        }));
