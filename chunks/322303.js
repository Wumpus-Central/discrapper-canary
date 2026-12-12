var n = r(582128),
    l = r(770178),
    a = r(611136);
let s = { 1: a.Bp, 2: a.II, 3: a.B6, 4: a.IX, 5: a.Bj };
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
            return { ref: (0, l.w)(r, [], { fireOnMount: !0 }), columns: e };
        },
        o: function (e) {
            return s[e];
        },
    },
);
