var n = r(477900);
r(217109);
var l = r(15447);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t, columns: r = 1, rows: a = 1 } = e,
                i = Math.max(1, Math.min(6, Math.floor(r))),
                c = Math.max(1, Math.min(6, Math.floor(a))),
                s = l[`gridItemColumns${i}`],
                u = l[`gridItemRows${c}`];
            return (0, n.jsx)("div", { className: `${l.gridItem} ${s} ${u}`, children: t });
        },
    },
);
