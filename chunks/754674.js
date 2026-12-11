function i(e, t) {
    return e.position.order - t.position.order;
}
function r(e) {
    return [
        e
            .filter((e) => {
                let { position: t } = e;
                return 1 !== t.column;
            })
            .sort(i),
        e
            .filter((e) => {
                let { position: t } = e;
                return 1 === t.column;
            })
            .sort(i),
    ];
}
function a(e) {
    return e.flatMap((e, t) =>
        e.map((e, n) =>
            e.position.column === t && e.position.order === n ? e : { ...e, position: { column: t, order: n } },
        ),
    );
}
n.d(
    t,
    {},
    {
        Gm: function (e, t, n, i) {
            let s = e.find((e) => {
                let { id: n } = e;
                return n === t;
            });
            if (null == s) return null;
            let l = r(e),
                o = [
                    l[0].filter((e) => {
                        let { id: n } = e;
                        return n !== t;
                    }),
                    l[1].filter((e) => {
                        let { id: n } = e;
                        return n !== t;
                    }),
                ],
                d = o[+(1 === n)];
            return (d.splice(Math.max(0, Math.min(i, d.length)), 0, s), a(o));
        },
        O6: function (e, t, n, i) {
            let r =
                    null == i
                        ? e
                        : e.filter((e) => {
                              let { id: t } = e;
                              return t !== i;
                          }),
                a = (
                    null == i
                        ? t
                        : t.filter((e) => {
                              let { id: t } = e;
                              return t !== i;
                          })
                )[n];
            if (null == a) return r.length;
            let s = r.findIndex((e) => {
                let { id: t } = e;
                return t === a.id;
            });
            return -1 === s ? r.length : s;
        },
        QD: function (e, t, n) {
            let i = r(e),
                s = i[+(n?.column === 1)],
                l = n?.index ?? s.length;
            return (s.splice(Math.max(0, Math.min(l, s.length)), 0, t), a(i));
        },
        Rl: r,
        W$: function (e) {
            return a(r(e));
        },
    },
);
