var i = n(989324);
n(824446);
var r = n(146587);
function a(e) {
    let { messages: t } = e;
    return t.$$loader;
}
let s = !1,
    l = null;
n.d(
    t,
    {},
    {
        BU: function (e, t) {
            return { messages: e, keys: t, prefix: "COPY_REFRESH_2__" };
        },
        Xh: function (e) {
            l = e;
        },
        YJ: function (e) {
            if (!s)
                for (let t of ((s = !0), e)) {
                    let e = a(t);
                    if (null == e) continue;
                    let n = new Map();
                    for (let e of t.keys)
                        n.set((0, i.runtimeHashMessageKey)(e), {
                            key: e,
                            target: (0, i.runtimeHashMessageKey)(t.prefix + e),
                        });
                    let s = e.get;
                    e.get = function (e, t) {
                        if ("en-US" === t && "en-US" === r.intl.currentLocale) {
                            let i = n.get(e),
                                r = null != i ? this.getMessageValue(i.target, t) : void 0;
                            if (null != i && null != r) return null != l ? l(i.key, r) : r;
                        }
                        return s.call(this, e, t);
                    };
                }
        },
        kC: function (e, t) {
            return { messages: e, keys: t, prefix: "COPY_REFRESH_1__" };
        },
        uT: a,
    },
);
