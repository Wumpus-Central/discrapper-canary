var i = n(598748),
    r = n(894279),
    a = n(500620),
    s = n(908804),
    l = n(398251);
let o = { [r.P.TEXT]: l.o.STRING, [r.P.NUMBER]: l.o.NUMBER, [r.P.DURATION]: l.o.NUMBER, [r.P.IMAGE]: l.o.MEDIA },
    d = ["label", "sublabel", "left_label", "right_label"],
    u = new Set(["title", "caption", "thumbnail", "label", "sublabel", "left_label", "right_label", "current"]);
function c(e) {
    return e === s.U.WIDGET_TOP_CONJURE_HERO;
}
function _(e) {
    return (
        e === s.U.WIDGET_BOTTOM_CONJURE_GRID ||
        e === s.U.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST ||
        e === s.U.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST
    );
}
function E(e) {
    let t = Number(e.slice(5));
    return Number.isFinite(t) ? t : Number.MAX_SAFE_INTEGER;
}
function f(e, t) {
    if (null == e) return null;
    let n = t(e, [l.o.STRING, l.o.NUMBER]);
    if (null == n) return null;
    if (n.type === l.o.STRING && "" === n.value.trim()) {
        if (null == e.fallback) return null;
        let n = t(e.fallback, [l.o.STRING, l.o.NUMBER]);
        return null == n || (n.type === l.o.STRING && "" === n.value.trim()) ? null : n;
    }
    return n;
}
function A(e, t, n) {
    return Object.keys(e)
        .filter((t) => t.startsWith("item_") && null != e[t])
        .sort((e, t) => E(e) - E(t))
        .map((t) => ({ key: t, fields: e[t].fields }))
        .filter((e) => {
            let { fields: i } = e;
            return (function (e, t, n) {
                if (n) return !0;
                let i = (n) => null != f(e[n], t),
                    r = null != t(e.thumbnail, [l.o.MEDIA]),
                    s = t(e.current, [l.o.NUMBER]),
                    o = null != s && Number.isFinite(s.value);
                if (!d.some(i) && !r && !o) return !1;
                let u = e.label;
                return (
                    (null == u ||
                        u.value_type !== a.o.DATA ||
                        !!i("label") ||
                        !!(
                            d.some((t) => "label" !== t && e[t]?.value_type === a.o.DATA && i(t)) ||
                            (e.thumbnail?.value_type === a.o.DATA && r) ||
                            (e.current?.value_type === a.o.DATA && o)
                        )) &&
                    !0
                );
            })(i, t, n);
        });
}
function h(e, t, n) {
    if (null == e) return !1;
    if (n) return !0;
    if (c(e.layout)) {
        let n = e.components.hero?.fields;
        return null != n && (null != f(n.title, t) || null != f(n.caption, t) || null != t(n.thumbnail, [l.o.MEDIA]));
    }
    return !_(e.layout) || A(e.components, t, !1).length > 0;
}
n.d(
    t,
    {},
    {
        CY: function (e) {
            return null != e && /^https:\/\//i.test(e) && !/[\s\p{Cc}\p{Cf}]/u.test(e);
        },
        L0: function (e) {
            return c(e[i.m.WIDGET_TOP]?.layout) || _(e[i.m.WIDGET_BOTTOM]?.layout);
        },
        RS: function (e, t, n) {
            if (n)
                return new Set(
                    e.flatMap((e) => {
                        let { fields: t } = e;
                        return Object.keys(t);
                    }),
                );
            let i = new Set();
            for (let { fields: n } of e) {
                for (let e of d) null != f(n[e], t) && i.add(e);
                null != t(n.thumbnail, [l.o.MEDIA]) && i.add("thumbnail");
                let e = t(n.current, [l.o.NUMBER]);
                null != e && Number.isFinite(e.value) && i.add("current");
            }
            return i;
        },
        S6: h,
        _x: f,
        iQ: function (e, t) {
            if (null == e) return !1;
            for (let n of Object.values(e.components))
                if (null != n)
                    for (let [e, i] of Object.entries(n.fields)) {
                        if (null == i || i.value_type !== a.o.DATA || !u.has(e)) continue;
                        let n = t.data[i.value],
                            r = o[i.presentation_type];
                        if (null != n && n.type === r && (n.type !== l.o.STRING || "" !== n.value.trim())) return !0;
                    }
            return !1;
        },
        lU: A,
        z: function (e, t, n) {
            return !n || (!h(e[i.m.WIDGET_TOP], t, !1) && !h(e[i.m.WIDGET_BOTTOM], t, !1));
        },
    },
);
