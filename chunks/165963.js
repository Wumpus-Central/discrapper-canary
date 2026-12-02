var r = n(582128),
    l = n(506774);
let i = "conjureTipDismissals",
    u = new Set(),
    a = new Set(),
    o = 0;
function s() {
    let e = l.w.get(i);
    return { forever: e?.forever ?? [], app: e?.app ?? {} };
}
function d(e, t) {
    switch (e.dismissal) {
        case void 0:
            return !1;
        case "session":
            var n;
            return u.has(((n = e.id), `${t}:${n}`));
        case "app":
            return s().app[t]?.includes(e.id) === !0;
        case "forever":
            return s().forever.includes(e.id);
    }
}
function c(e) {
    return (a.add(e), () => a.delete(e));
}
n.d(
    t,
    {},
    {
        $p: function () {
            return r.useSyncExternalStore(c, () => o);
        },
        VS: d,
        qv: function (e, t) {
            if (null == e.dismissal || d(e, t)) return;
            let n = s();
            switch (e.dismissal) {
                case "session":
                    var r;
                    u.add(((r = e.id), `${t}:${r}`));
                    break;
                case "app":
                    l.w.set(i, { ...n, app: { ...n.app, [t]: [...(n.app[t] ?? []), e.id] } });
                    break;
                case "forever":
                    l.w.set(i, { ...n, forever: [...n.forever, e.id] });
            }
            (o++, a.forEach((e) => e()));
        },
    },
);
