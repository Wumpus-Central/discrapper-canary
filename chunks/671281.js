var n = r(855986),
    l = r(73153),
    a = r(403362),
    i = r(817934);
let c = (0, a.m6)() ? { [i.C8]: { "dummy-shop-home": i.uG, "dummy-orb-shelf": i.oP, "dummy-sku-list": i.Ej } } : {},
    s = (0, a.m6)() ? ["dummy-skeleton"] : [],
    u = (0, a.m6)() ? { [i.C8]: { "dummy-popular-picks": i.Ot } } : {},
    o = (0, a.m6)() ? ["dummy-skeleton-template"] : [];
function d(e, t) {
    return `${e}/${t}`;
}
let h = c,
    m = new Set(s),
    f = {},
    p = u,
    v = new Set(o),
    g = {};
function x(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        r = Object.entries(t)
            .sort((e, t) => {
                let [r] = e,
                    [n] = t;
                return r.localeCompare(n);
            })
            .map((e) => {
                let [t, r] = e;
                return `${t}:${r}`;
            })
            .join("-");
    return "" !== r ? `${e}-${r}` : e;
}
class b extends n.Ay.Store {
    static displayName = "LayoutSystemStore";
    getLayout(e, t) {
        return null == e || null == t ? null : (h[e]?.[t] ?? null);
    }
    isFetchingLayout(e, t) {
        return null != e && null != t && m.has(d(e, t));
    }
    getFetchError(e, t) {
        return null == e || null == t ? null : (f[d(e, t)] ?? null);
    }
    getTemplateLayout(e, t, r) {
        if (null == e || null == t) return null;
        let n = x(t, r);
        return p[e]?.[n] ?? null;
    }
    isFetchingTemplate(e, t, r) {
        let n = x(t ?? "", r);
        return null != e && null != t && v.has(d(e, n));
    }
    getTemplateFetchError(e, t, r) {
        return null == e || null == t ? null : (g[d(e, x(t ?? "", r))] ?? null);
    }
}
let E = new b(l.h, {
    LAYOUT_SYSTEM_FETCH: function (e) {
        let { tenantId: t, layoutId: r } = e;
        m.add(d(t, r));
    },
    LAYOUT_SYSTEM_FETCH_SUCCESS: function (e) {
        let { tenantId: t, layout: r } = e;
        (((h[t] ??= {})[r.id] = r), delete f[d(t, r.id)], m.delete(d(t, r.id)));
    },
    LAYOUT_SYSTEM_FETCH_FAILURE: function (e) {
        let { tenantId: t, layoutId: r, apiError: n } = e;
        ((f[d(t, r)] = n), 403 === n.status && delete h[t]?.[r], m.delete(d(t, r)));
    },
    LAYOUT_SYSTEM_TEMPLATE_FETCH: function (e) {
        let { tenantId: t, templateId: r, requestParams: n } = e;
        v.add(d(t, x(r, n)));
    },
    LAYOUT_SYSTEM_TEMPLATE_FETCH_SUCCESS: function (e) {
        let { tenantId: t, templateId: r, requestParams: n, layout: l } = e,
            a = x(r, n);
        (((p[t] ??= {})[a] = l), delete g[d(t, a)], v.delete(d(t, a)));
    },
    LAYOUT_SYSTEM_TEMPLATE_FETCH_FAILURE: function (e) {
        let { tenantId: t, templateId: r, requestParams: n, apiError: l } = e,
            a = x(r, n);
        ((g[d(t, a)] = l), 403 === l.status && delete p[t]?.[a], v.delete(d(t, a)));
    },
    LOGOUT: function () {
        ((h = {}), (m = new Set()), (f = {}), (p = {}), (v = new Set()), (g = {}));
    },
});
r.d(t, {}, { A: E, t: x });
