var n = r(652664),
    i = r(161596),
    a = r(582128),
    o = r(811390),
    s = r(808529);
let l = Symbol("default");
function u(e, t) {
    let r = (0, a.useContext)(e);
    if (null === t) return null;
    if (r && "object" == typeof r && "slots" in r && r.slots) {
        let e = t || l;
        if (!r.slots[e]) {
            let e = new Intl.ListFormat().format(Object.keys(r.slots).map((e) => `"${e}"`)),
                n = t ? `Invalid slot "${t}".` : "A slot prop is required.";
            throw Error(`${n} Valid slot names are ${e}.`);
        }
        return r.slots[e];
    }
    return r;
}
function c(e, t, r) {
    let { render: n, ...s } = t,
        l = (0, a.useRef)(null),
        u = (0, a.useMemo)(() => (0, i.P)(r, l), [r, l]);
    (0, o.N)(() => {}, [e, n]);
    let c = { ...s, ref: u };
    return n ? n(c, void 0) : a.createElement(e, c);
}
let d = {},
    f = new Proxy(
        {},
        {
            get(e, t) {
                if ("string" != typeof t) return;
                let r = d[t];
                return (r || ((r = (0, a.forwardRef)(c.bind(null, t))), (d[t] = r)), r);
            },
        },
    );
r.d(
    t,
    {},
    {
        CC: u,
        JT: function (e, t, r) {
            let { ref: o, ...l } = u(r, e.slot) || {},
                c = (0, s.U)((0, a.useMemo)(() => (0, i.P)(t, o), [t, o])),
                d = (0, n.v)(l, e);
            return (
                "style" in l &&
                    l.style &&
                    "style" in e &&
                    e.style &&
                    ("function" == typeof l.style || "function" == typeof e.style
                        ? (d.style = (t) => {
                              let r = "function" == typeof l.style ? l.style(t) : l.style,
                                  n = { ...t.defaultStyle, ...r },
                                  i = "function" == typeof e.style ? e.style({ ...t, defaultStyle: n }) : e.style;
                              return { ...n, ...i };
                          })
                        : (d.style = { ...l.style, ...e.style })),
                [d, c]
            );
        },
        Kq: function (e) {
            let { values: t, children: r } = e;
            for (let [e, n] of t) r = a.createElement(e.Provider, { value: n }, r);
            return r;
        },
        P_: l,
        SK: function (e) {
            let t = /^(data-.*)$/,
                r = {};
            for (let n in e) t.test(n) || (r[n] = e[n]);
            return r;
        },
        Sl: function (e) {
            let {
                className: t,
                style: r,
                children: n,
                defaultClassName: i,
                defaultChildren: o,
                defaultStyle: s,
                values: l,
                render: u,
            } = e;
            return (0, a.useMemo)(() => {
                let e, a, c;
                return (
                    (e = "function" == typeof t ? t({ ...l, defaultClassName: i }) : t),
                    (a = "function" == typeof r ? r({ ...l, defaultStyle: s || {} }) : r),
                    (c = "function" == typeof n ? n({ ...l, defaultChildren: o }) : null == n ? o : n),
                    {
                        className: e ?? i,
                        style: a || s ? { ...s, ...a } : void 0,
                        children: c ?? o,
                        "data-rac": "",
                        render: u ? (e) => u(e, l) : void 0,
                    }
                );
            }, [t, r, n, i, o, s, l, u]);
        },
        _E: function () {
            let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                [t, r] = (0, a.useState)(e),
                n = (0, a.useRef)(!1),
                i = (0, a.useCallback)((e) => {
                    ((n.current = !0), r(!!e));
                }, []);
            return (
                (0, o.N)(() => {
                    n.current || r(!1);
                }, []),
                [i, t]
            );
        },
        tT: f,
    },
);
