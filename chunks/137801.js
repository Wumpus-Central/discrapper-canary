var n = a(858899),
    r = a(331779);
a(476169);
var l = a(215380),
    e = a(146587);
a.d(
    i,
    { Kv: () => r.Y4, gD: () => r.gD },
    {
        x9: function (t, i) {
            let a = (0, r.aJ)(t);
            if ("unavailable" === a) return;
            if ("limit_reached" === a)
                return void (0, n.P0)({
                    text: e.intl.formatToPlainString(l.default["+Z5gW5"], { limit: 50 }),
                    variant: "critical",
                });
            let u =
                null != i && i.trim().length > 0
                    ? e.intl.formatToPlainString(l.default.hGbAQf, { name: i })
                    : e.intl.string(l.default.hVSN9B);
            (0, n.P0)({ text: u, variant: "success" });
        },
    },
);
