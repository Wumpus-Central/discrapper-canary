var r = u(963935);
function i(n, t, u) {
    return { ...u, key: n, type: t };
}
function o(n, t, u) {
    return { ...u, key: n, type: t };
}
u.d(
    t,
    {},
    {
        AK: function (n, t) {
            return o(n, r.Z6.NAVIGATOR, t);
        },
        D1: function (n, t) {
            return i(n, r.Z6.LIST, t);
        },
        E2: function (n, t) {
            return o(n, r.Z6.CUSTOM, t);
        },
        FW: function (n, t) {
            return i(n, r.Z6.FIELD_SET, t);
        },
        Hn: function (n, t) {
            let u = t.selectionMode ?? "single";
            return { ...t, selectionMode: u, key: n, type: r.Z6.SELECT };
        },
        Hr: function (n) {
            return i("$Root", r.Z6.ROOT, n);
        },
        Qx: function (n, t) {
            return o(n, r.Z6.RADIO, t);
        },
        Tf: function (n, t) {
            return o(n, r.Z6.BUTTON, t);
        },
        WI: function (n, t) {
            return i(n, r.Z6.SECTION, t);
        },
        bd: function (n, t) {
            return i(n, r.Z6.ACCORDION, t);
        },
        gN: function (n, t) {
            return i(n, r.Z6.RELATED, t);
        },
        hl: function (n) {
            return (function n(t) {
                if ("buildLayout" in t && "function" == typeof t.buildLayout) {
                    let u = t.buildLayout().map(n),
                        { buildLayout: r, ...i } = t,
                        o = { ...i, layout: u };
                    return (u.forEach((n) => (n.parent = o)), o);
                }
                return t;
            })(n);
        },
        i4: function (n, t) {
            return i(n, r.Z6.SIDEBAR_ITEM, t);
        },
        sN: function (n, t) {
            return o(n, r.Z6.SLIDER, t);
        },
        t0: function (n, t) {
            return i(n, r.Z6.NESTED_PANEL_NAVIGATOR, t);
        },
        t_: function (n, t) {
            return i(n, r.Z6.PANEL, t);
        },
        v_: function (n, t) {
            return o(n, r.Z6.STATIC, t);
        },
        zC: function (n, t) {
            return i(n, r.Z6.SPLIT, t);
        },
        zD: function (n, t) {
            return o(n, r.Z6.TOGGLE, t);
        },
        zY: function (n, t) {
            return i(n, r.Z6.CARD, t);
        },
        zZ: function (n, t) {
            return i(n, r.Z6.CATEGORY, t);
        },
    },
);
