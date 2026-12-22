var r = n(582128),
    l = n(770178),
    a = n(611136);
let i = { 1: a.Bp, 2: a.II, 3: a.B6, 4: a.IX, 5: a.Bj };
n.d(
    t,
    {},
    {
        A: function () {
            let [e, t] = r.useState(4),
                n = r.useCallback((e) => {
                    var n;
                    return t((n = e.contentRect.width) >= 1600 ? 5 : n >= 1200 ? 4 : n >= 900 ? 3 : n >= 560 ? 2 : 1);
                }, []);
            return { ref: (0, l.w)(n, [], { fireOnMount: !0 }), columns: e };
        },
        o: function (e) {
            return i[e];
        },
    },
);
