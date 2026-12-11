var r = n(557939),
    i = n(230606),
    a = n(503628),
    o = n(627),
    u = n(304880),
    s = n(39911),
    l = i("URL"),
    c =
        s &&
        a(function () {
            l.canParse();
        }),
    f = a(function () {
        return 1 !== l.canParse.length;
    });
r(
    { target: "URL", stat: !0, forced: !c || f },
    {
        canParse: function (e) {
            var t = o(arguments.length, 1),
                n = u(e),
                r = t < 2 || void 0 === arguments[1] ? void 0 : u(arguments[1]);
            try {
                return (new l(n, r), !0);
            } catch (e) {
                return !1;
            }
        },
    },
);
