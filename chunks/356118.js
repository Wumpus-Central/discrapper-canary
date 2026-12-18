var n = r(477900),
    l = r(582128),
    a = r(115560),
    i = r(215171),
    c = r(502902);
r(790219);
var s = r(879923);
function u(e, t) {
    return e.children.map((e) =>
        (function e(t, r) {
            if ("string" == typeof t) return t;
            let l = "Any" === t.block && "string" == typeof t.tag ? `Any:${t.tag}` : t.block,
                { block: i, ...c } = t,
                s = r[l] ?? r[i];
            if (null == s) return null;
            let u = (() => {
                    if ("children" in t) {
                        if (!Array.isArray(t.children) && null != t.children) return e(t.children, r);
                        if (null != t.children && t.children.length > 0) return t.children.map((t) => e(t, r));
                    }
                    return null;
                })(),
                o = "SkuList" === i ? { ...c, componentMap: r } : c;
            return (0, n.jsx)(s, { ...o, children: u }, (0, a.A)());
        })(e, t),
    );
}
class o extends l.Component {
    state = { hasError: !1 };
    static getDerivedStateFromError() {
        return { hasError: !0 };
    }
    componentDidCatch() {
        this.props.onError?.();
    }
    render() {
        return this.state.hasError ? null : this.props.children;
    }
}
function d(e) {
    let { layout: t, Components: r } = e;
    return l.useMemo(() => u(t, r), [t, r]);
}
function h(e) {
    let { layout: t, tenantId: r, overrides: a, inheritedComponents: s, onError: u, onEmptyLayout: m } = e,
        f = (0, c.e)({ tenant: r, overrides: s ?? a }),
        p = l.useCallback(
            (e) => {
                let { layout: t, tenantId: l } = e;
                return (0, n.jsx)(h, {
                    layout: t,
                    tenantId: l,
                    overrides: a,
                    inheritedComponents: l === r ? f : void 0,
                });
            },
            [r, f, a],
        ),
        v = l.useMemo(() => ({ renderLayout: p }), [p]);
    return (
        l.useEffect(() => {
            0 === t.children.length && m?.();
        }, [t, m]),
        (0, n.jsx)(o, {
            onError: u,
            children: (0, n.jsx)(i.z.Provider, { value: v, children: (0, n.jsx)(d, { layout: t, Components: f }) }),
        })
    );
}
r.d(
    t,
    {},
    {
        Ay: h,
        F2: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : c.E;
            try {
                return (u(e, t), !0);
            } catch (e) {
                return !1;
            }
        },
        Z_: function (e) {
            let { templateId: t, tenantId: r, overrides: a, onError: i, onEmptyLayout: c, requestParams: u } = e,
                { layout: o, error: d } = (0, s.A)(r, t, u);
            return (l.useEffect(() => {
                null != d && i?.();
            }, [d, i]),
            null == o)
                ? null
                : (0, n.jsx)(h, { layout: o, tenantId: r, overrides: a, onError: i, onEmptyLayout: c });
        },
    },
);
