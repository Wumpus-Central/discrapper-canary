var r = n(582128),
    a = n(770178),
    l = n(611136);
let i = { 1: l.Bp, 2: l.II, 3: l.B6, 4: l.IX, 5: l.Bj };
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
            return { ref: (0, a.w)(n, [], { fireOnMount: !0 }), columns: e };
        },
        o: function (e) {
            return i[e];
        },
    },
);
