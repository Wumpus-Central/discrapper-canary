var n = r(477900),
    l = r(582128),
    a = r(115560),
    i = r(968616),
    c = r(509753);
r(790219);
var s = r(879923);
function u(e, t) {
    return e.children.map((e) =>
        (function e(t, r) {
            if ("string" == typeof t) return t;
            let l = "Any" === t.block && "string" == typeof t.tag ? `Any:${t.tag}` : t.block,
                { block: c, ...s } = t,
                u = r[l] ?? r[c];
            if (null == u) return null;
            let o = (() => {
                    if ("children" in t) {
                        if (!Array.isArray(t.children) && null != t.children) return e(t.children, r);
                        if (null != t.children && t.children.length > 0) return t.children.map((t) => e(t, r));
                    }
                    return null;
                })(),
                d = i.E6.has(c) ? { ...s, componentMap: r, renderLayout: m } : s;
            return (0, n.jsx)(u, { ...d, children: o }, (0, a.A)());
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
    let { layout: t, overrides: r, onError: a, onEmptyLayout: i } = e,
        s = (0, c.e)({ overrides: r });
    return (
        l.useEffect(() => {
            0 === t.children.length && i?.();
        }, [t, i]),
        (0, n.jsx)(o, { onError: a, children: (0, n.jsx)(d, { layout: t, Components: s }) })
    );
}
function m(e) {
    return (0, n.jsx)(h, { ...e });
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
                : (0, n.jsx)(h, { layout: o, overrides: a, onError: i, onEmptyLayout: c });
        },
    },
);
