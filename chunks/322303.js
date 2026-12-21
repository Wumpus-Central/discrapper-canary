var n = r(582128),
    a = r(770178),
    l = r(611136);
let i = { 1: l.Bp, 2: l.II, 3: l.B6, 4: l.IX, 5: l.Bj };
r.d(
    t,
    {},
    {
        A: function () {
            let [e, t] = n.useState(4),
                r = n.useCallback((e) => {
                    var r;
                    return t((r = e.contentRect.width) >= 1600 ? 5 : r >= 1200 ? 4 : r >= 900 ? 3 : r >= 560 ? 2 : 1);
                }, []);
            return { ref: (0, a.w)(r, [], { fireOnMount: !0 }), columns: e };
        },
        o: function (e) {
            return i[e];
        },
    },
);
