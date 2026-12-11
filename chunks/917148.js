(i(323874), i(14289), i(35956));
var n = i(424595),
    a = i(61881);
let s = new Set(),
    l = new Set();
function r() {
    let e = (function () {
        let e = new Set();
        for (let t of a.A.getPendingWidgets() ?? [])
            if (t instanceof n.kM)
                for (let i of t.clips) "pending" === i.status && null != i.previewVideoURL && e.add(i.previewVideoURL);
        return e;
    })();
    for (let t of s) e.has(t) || l.has(t) || (URL.revokeObjectURL(t), s.delete(t));
    0 === s.size && a.A.removeChangeListener(r);
}
function d(e) {
    ((l = new Set(e)), r());
}
i.d(
    t,
    {},
    {
        G9: function (e) {
            (0 === s.size && a.A.addChangeListener(r), s.add(e));
        },
        jM: d,
        v$: function () {
            d([]);
        },
    },
);
