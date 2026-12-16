let i = Object.freeze({ list: Object.freeze([]), byId: new Map() }),
    r = null,
    a = null;
function s() {
    return null != a
        ? a
        : null == r
          ? i
          : (a = (function (e) {
                let t = e(),
                    n = new Map();
                for (let e of t)
                    for (let t of [e.identity.id, ...e.identity.aliases]) {
                        if (n.has(t)) throw Error(`Pseudo-guild ID ${t} is registered by more than one view.`);
                        n.set(t, e);
                    }
                return { list: Object.freeze([...t]), byId: n };
            })(r));
}
function l(e) {
    if (null != e) return s().byId.get(e);
}
function o(e) {
    let t = l(e);
    if (null != t && t.availability.isAvailable()) return t;
}
function d() {
    return s().list;
}
n.d(
    t,
    {},
    {
        IY: function () {
            return Array.from(new Set(d().flatMap((e) => [...e.channels.stores, ...e.availability.stores])));
        },
        NV: function (e) {
            ((r = e), (a = null));
        },
        Qp: o,
        VK: d,
        Xl: function () {
            return Array.from(new Set(d().flatMap((e) => e.availability.stores)));
        },
        Zj: function (e) {
            if (null != e) return o(e.id)?.identity.getDisplayName() ?? e.name;
        },
        s8: function (e) {
            return null != l(e);
        },
        yU: l,
    },
);
