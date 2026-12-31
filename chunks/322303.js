var i = l(582128),
    s = l(770178),
    n = l(611136);
let r = { 1: n.Bp, 2: n.II, 3: n.B6, 4: n.IX, 5: n.Bj };
l.d(
    e,
    {},
    {
        A: function () {
            let [t, e] = i.useState(4),
                l = i.useCallback((t) => {
                    var l;
                    return e((l = t.contentRect.width) >= 1600 ? 5 : l >= 1200 ? 4 : l >= 900 ? 3 : l >= 560 ? 2 : 1);
                }, []);
            return { ref: (0, s.w)(l, [], { fireOnMount: !0 }), columns: t };
        },
        o: function (t) {
            return r[t];
        },
    },
);
