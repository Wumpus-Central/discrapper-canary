(n(134528), n(947204));
var i = n(240810),
    r = n.n(i),
    a = n(196765),
    s = n(121894),
    l = n(267102),
    o = n(231723),
    d = n(652215);
let u = n(450507).A,
    c = [o.SY, "popout"];
function _() {
    let e = (0, l.zd)();
    return null != e ? E(e) : o.SY;
}
function E(e) {
    switch (e) {
        case d.BRT.POPOUT:
            return "popout";
        case d.BRT.OVERLAY:
            if (__OVERLAY__) return o.SY;
            return "popout";
        default:
            return o.SY;
    }
}
let f = (0, a.v)((e) => ({ [o.SY]: [], popout: [] }));
function A(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.freeze({}),
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : _(),
        {
            modalKey: i,
            dismissable: a,
            instant: l,
            Layer: o,
            onCloseRequest: d,
            onCloseCallback: u,
            backdropStyle: c,
            stackingBehavior: E,
            stackNextByDefault: A,
            allowsNavigation: I,
        } = t,
        p = null != i ? i : r()();
    return (
        (0, s.r)(() => {
            f.setState((t) => {
                let i = t[n];
                if (
                    void 0 !== i &&
                    i.some((e) => {
                        let { key: t } = e;
                        return t === p;
                    })
                )
                    return t;
                let r = E;
                return (
                    null == r && (r = i.at(-1)?.stackNextByDefault === !0 ? "stack" : "replace"),
                    {
                        ...t,
                        [n]: [
                            ...i,
                            {
                                key: p,
                                dismissable: a,
                                Layer: o,
                                render: e,
                                onCloseRequest: d ?? (() => h(p, n)),
                                onCloseCallback: u,
                                instant: l,
                                backdropStyle: c,
                                stackingBehavior: r,
                                stackNextByDefault: A,
                                allowsNavigation: I,
                            },
                        ],
                    }
                );
            });
        }),
        p
    );
}
function h(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : _(),
        n = f.getState()[t],
        i =
            null != n
                ? n.find((t) => {
                      let { key: n } = t;
                      return n === e;
                  })
                : null;
    return (
        (0, s.r)(() => {
            f.setState((n) =>
                void 0 === n[t]
                    ? n
                    : {
                          ...n,
                          [t]: n[t].filter((t) => {
                              let { key: n } = t;
                              return n !== e;
                          }),
                      },
            );
        }),
        null != i && null != i.onCloseCallback && i.onCloseCallback(),
        null != i
    );
}
function I(e, t, n, i) {
    let r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : _();
    (0, s.r)(() => {
        f.setState((a) =>
            void 0 === a[r]
                ? a
                : {
                      ...a,
                      [r]: a[r].map((a) =>
                          a.key === e
                              ? { ...a, render: t, onCloseRequest: null == n ? () => h(e, r) : n, onCloseCallback: i }
                              : a,
                      ),
                  },
        );
    });
}
function p(e) {
    for (let t of c) {
        let n = e[t];
        if (null != n && n.length > 0) return !0;
    }
    return !1;
}
function m(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : o.SY,
        i = e[n];
    return null != i && i.some((e) => e.key === t);
}
function g(e, t) {
    return m(f.getState(), e, t);
}
n.d(
    t,
    {},
    {
        CT: function (e) {
            let t = f.getState(),
                n = c
                    .map((e) => t[e] ?? [])
                    .map(
                        (t) =>
                            t.find((t) => {
                                let { key: n } = t;
                                return n === e;
                            }) ?? null,
                    );
            n.some((e) => null != e) &&
                ((0, s.r)(() => {
                    f.setState((t) => {
                        let n = { ...t };
                        return (
                            c.forEach((t) => {
                                n[t] = n[t]?.filter((t) => {
                                    let { key: n } = t;
                                    return n !== e;
                                });
                            }),
                            n
                        );
                    });
                }),
                n.forEach((e) => {
                    e?.onCloseCallback?.();
                }));
        },
        DX: p,
        K3: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : _(),
                t = f.getState()[e];
            if (null != t) for (let n of t) h(n.key, e);
        },
        Kg: function () {
            let e = f.getState(),
                t = new Set();
            for (let n of c) for (let i of e[n] ?? []) t.add(i.key);
            return t;
        },
        LA: function (e, t) {
            let n = f();
            if (null != t) return n[t]?.at(-1)?.key === e;
            let { default: i, popout: r } = n;
            return r.length > 0 ? r.at(-1)?.key === e : i.at(-1)?.key === e;
        },
        Oo: h,
        PD: function (e) {
            let t = f.getState();
            for (let n of c) for (let i of t[n] ?? []) if (!e.has(i.key)) return !0;
            return !1;
        },
        Rv: function () {
            return p(f());
        },
        Ry: function (e, t) {
            return m(f(), e, t);
        },
        TI: E,
        doesTopModalAllowNavigation: function () {
            let e = f.getState(),
                t = _();
            if (t !== o.SY && null != e[t] && e[t].length > 0) return !1;
            let n = e[o.SY];
            return null == n || !(n.length > 0) || (n.at(-1)?.allowsNavigation ?? !1);
        },
        fD: m,
        kB: g,
        lx: _,
        mM: async function (e) {
            let t,
                n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                { contextKey: i = _(), ...a } = n,
                s = null != n.modalKey ? n.modalKey : r()(),
                l = !1,
                o = setTimeout(() => {
                    ((l = !0), A(u, { ...a, modalKey: s }, i));
                }, 300);
            try {
                t = await e();
            } finally {
                clearTimeout(o);
            }
            return (l ? g(s, i) && I(s, t, a.onCloseRequest, a.onCloseCallback, i) : A(t, { ...a, modalKey: s }, i), s);
        },
        mc: function (e) {
            return f.subscribe(e);
        },
        qf: A,
        re: f,
        s7: function () {
            let e = f.getState();
            for (let t in e) for (let n of e[t]) h(n.key, t);
        },
        ue: function () {
            return p(f.getState());
        },
        zb: I,
    },
);
