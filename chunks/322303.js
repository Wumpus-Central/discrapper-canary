var r = l(582128),
    n = l(770178),
    s = l(611136);
let t = { 1: s.Bp, 2: s.II, 3: s.B6, 4: s.IX, 5: s.Bj };
l.d(
    a,
    {},
    {
        A: function () {
            let [e, a] = r.useState(3),
                l = r.useCallback((e) => {
                    var l;
                    return a((l = e.contentRect.width) >= 720 ? 3 : l >= 480 ? 2 : 1);
                }, []);
            return { ref: (0, n.w)(l, [], { fireOnMount: !0 }), columns: e };
        },
        o: function (e) {
            return t[e];
        },
    },
);
