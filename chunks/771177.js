r(321073);
var n = r(435558),
    i = r.n(n),
    l = r(803805),
    o = r(291147);
function a(e) {
    return i().sortBy(e, "order");
}
r.d(
    t,
    {},
    {
        Hz: a,
        Lr: function (e, t) {
            let r =
                e.find((e) => {
                    let { src: r } = e;
                    return r === t;
                }) ?? i().sample(e);
            return null != r ? { src: r.src, format: r.format } : { src: o.m, format: l.TL.IMAGE };
        },
        Uh: function (e, t, r, n) {
            let i = e.gifs[t];
            if (null == i || !e.categories.some((e) => e.id === r) || i.categoryIds.includes(r) === n) return !1;
            if (n) {
                if (i.categoryIds.length >= 100) return !1;
                i.categoryIds = [...i.categoryIds, r];
            } else i.categoryIds = i.categoryIds.filter((e) => e !== r);
            return !0;
        },
        Uo: function (e, t, r) {
            if (e.categories.length >= 100) return !1;
            let n =
                i().max(
                    e.categories.map((e) => {
                        let { order: t } = e;
                        return t;
                    }),
                ) ?? -1;
            return (e.categories.push({ id: t, name: r.slice(0, 100), order: n + 1 }), !0);
        },
        YY: function (e, t) {
            let r = new Map(t.map((e, t) => [e, t])),
                n = !1;
            for (let t of e.categories) {
                let e = r.get(t.id);
                null != e && e !== t.order && ((t.order = e), (n = !0));
            }
            return n;
        },
        aY: function (e, t, r) {
            let n = new Map(
                    r.map((e) => {
                        let { id: t } = e;
                        return [t, []];
                    }),
                ),
                i = [];
            for (let r of e) {
                let e = !1;
                for (let i of new Set(t[r.url]?.categoryIds)) {
                    let t = n.get(i);
                    null != t && (t.push(r), (e = !0));
                }
                e || i.push(r);
            }
            return {
                tiles: a(r).map((e) => {
                    let { id: t, name: r } = e;
                    return { categoryId: t, name: r, items: n.get(t) ?? [] };
                }),
                uncategorized: i,
            };
        },
        gx: function (e, t) {
            if (!e.categories.some((e) => e.id === t)) return !1;
            for (let r of ((e.categories = e.categories.filter((e) => e.id !== t)), Object.values(e.gifs)))
                r.categoryIds.includes(t) && (r.categoryIds = r.categoryIds.filter((e) => e !== t));
            return !0;
        },
        j6: function (e, t, r) {
            let n = e.categories.find((e) => e.id === t);
            return null != n && ((n.name = r.slice(0, 100)), !0);
        },
    },
);
