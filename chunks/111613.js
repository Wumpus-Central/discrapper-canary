n(321073);
var i = n(435558),
    r = n.n(i);
let a = new (n(626584).A)("DragAndDropUtils");
function s(e) {
    let { oldOrdering: t, newOrdering: n, idGetter: i, existingPositionGetter: r, ascending: s = !0 } = e,
        l = n.length;
    if (t.length !== l) return (a.warn("Arrays are not of the same length!", t, n), []);
    let o = t.map(i).sort().join(":"),
        d = n.map(i).sort().join(":");
    if (o !== d) return (a.warn("Object IDs in the old ordering and the new ordering are not the same.", o, d), []);
    let u = new Map();
    for (let e = 0; e < l; e++) u.set(i(t[e]), r(t[e]));
    let c = [];
    for (let e = 0; e < l; e++) {
        let t = i(n[e]),
            a = u.get(t),
            o = s ? e : l - 1 - e;
        (a !== o || r(n[e]) !== o) && c.push({ id: t, position: o });
    }
    return (s || c.reverse(), c);
}
function l(e, t, n) {
    let i = e[t],
        r = [...e];
    return (r.splice(t, 1), r.splice(n, 0, i), r);
}
n.d(
    t,
    {},
    {
        Ay: {
            moveItemFromTo: l,
            calculatePositionDeltas: s,
            getPositionUpdates: function (e) {
                let {
                    objectArray: t,
                    fromPosition: n,
                    toPosition: i,
                    idGetter: a,
                    existingPositionGetter: o,
                    ascending: d = !0,
                } = e;
                Array.isArray(t) || (t = r().values(t));
                let u = l(t, n, i);
                return s({ oldOrdering: t, newOrdering: u, idGetter: a, existingPositionGetter: o, ascending: d });
            },
        },
        E8: l,
        vI: s,
    },
);
