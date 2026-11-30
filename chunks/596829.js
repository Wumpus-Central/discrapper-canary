var r = n(557939),
    a = n(230606),
    o = n(503628),
    i = n(627),
    u = n(304880),
    l = n(39911),
    s = a("URL"),
    c =
        l &&
        o(function () {
            s.canParse();
        }),
    f = o(function () {
        return 1 !== s.canParse.length;
    });
r(
    { target: "URL", stat: !0, forced: !c || f },
    {
        canParse: function (e) {
            var t = i(arguments.length, 1),
                n = u(e),
                r = t < 2 || void 0 === arguments[1] ? void 0 : u(arguments[1]);
            try {
                return (new s(n, r), !0);
            } catch (e) {
                return !1;
            }
        },
    },
);
