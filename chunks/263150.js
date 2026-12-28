var r = n(582128),
    u = n(111534),
    a = n(11678),
    l = n(754027),
    c = n(333807);
let o = new Map(),
    i = new Set(),
    d = 0;
function f() {
    for (let e of ((d += 1), i)) e();
}
function A(e) {
    return (
        i.add(e),
        () => {
            i.delete(e);
        }
    );
}
n.d(
    t,
    {},
    {
        EQ: function (e, t) {
            let n = o.get(e);
            (n?.frameId !== t.frameId || n.projectId !== t.projectId) && (o.set(e, t), f());
        },
        lw: function (e) {
            o.delete(e) && f();
        },
        om: function () {
            return r.useSyncExternalStore(A, () => d);
        },
        pX: function (e) {
            if (!(0, l.Q5)(e.surface)) return null;
            let t = o.get(e.applicationId);
            return t?.frameId === e.id ? t.projectId : null;
        },
        tX: function (e) {
            if (
                !(0, l.Q5)(e.surface) ||
                !(0, c.A)(e.applicationId) ||
                u.A.getBuilderPreviewApplicationId() === e.applicationId
            )
                return !1;
            let t = o.get(e.applicationId);
            return null != t && t.frameId === e.id && !(0, a.h)(t.projectId);
        },
    },
);
