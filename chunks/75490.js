var n = r(5188),
    i = r(500243),
    a = r(582128);
function o(e, t) {
    return e ? ("all" === e ? "all" : new (0, n.L)(e)) : t;
}
r.d(
    t,
    {},
    {
        R: function (e) {
            let {
                    selectionMode: t = "none",
                    disallowEmptySelection: r = !1,
                    allowDuplicateSelectionEvents: s,
                    selectionBehavior: l = "toggle",
                    disabledBehavior: u = "all",
                } = e,
                c = (0, a.useRef)(!1),
                [, d] = (0, a.useState)(!1),
                f = (0, a.useRef)(null),
                h = (0, a.useRef)(null),
                [, p] = (0, a.useState)(null),
                m = (0, a.useMemo)(() => o(e.selectedKeys), [e.selectedKeys]),
                g = (0, a.useMemo)(() => o(e.defaultSelectedKeys, new (0, n.L)()), [e.defaultSelectedKeys]),
                [y, v] = (0, i.P)(m, g, e.onSelectionChange),
                b = (0, a.useMemo)(() => (e.disabledKeys ? new Set(e.disabledKeys) : new Set()), [e.disabledKeys]),
                [_, w] = (0, a.useState)(l);
            "replace" === l && "toggle" === _ && "object" == typeof y && 0 === y.size && w("replace");
            let E = (0, a.useRef)(l);
            return (
                (0, a.useEffect)(() => {
                    l !== E.current && (w(l), (E.current = l));
                }, [l]),
                {
                    selectionMode: t,
                    disallowEmptySelection: r,
                    selectionBehavior: _,
                    setSelectionBehavior: w,
                    get isFocused() {
                        return c.current;
                    },
                    setFocused(e) {
                        ((c.current = e), d(e));
                    },
                    get focusedKey() {
                        return f.current;
                    },
                    get childFocusStrategy() {
                        return h.current;
                    },
                    setFocusedKey(e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "first";
                        ((f.current = e), (h.current = t), p(e));
                    },
                    selectedKeys: y,
                    setSelectedKeys(e) {
                        (s ||
                            !(function (e, t) {
                                if (e.size !== t.size) return !1;
                                for (let r of e) if (!t.has(r)) return !1;
                                return !0;
                            })(e, y)) &&
                            v(e);
                    },
                    disabledKeys: b,
                    disabledBehavior: u,
                }
            );
        },
    },
);
