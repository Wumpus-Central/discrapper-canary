var i = n(435558),
    r = n.n(i),
    a = n(682901);
function s(e) {
    return e.subscription_plan_id ?? e.sku_id;
}
n.d(
    t,
    {},
    {
        L: function (e) {
            if (null == e) return;
            let t = new Map();
            for (let n of e) {
                let e = s(n);
                t.set(e, (t.get(e) ?? 0) + n.amount);
            }
            let n = (e) => t.get(s(e)) ?? 0,
                i = e.filter((e) => n(e) > 0);
            return i.find((e) => a.JM.has(e.subscription_plan_id)) ?? r().maxBy(i, n) ?? e[0];
        },
    },
);
