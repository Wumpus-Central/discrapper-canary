var n = r(29474),
    i = r(227594),
    a = r(95638),
    o = r(111035),
    s = r(582128);
function l(e, t) {
    let r = new Set();
    if ("all" === e || "all" === t) return r;
    for (let n of e.keys()) t.has(n) || r.add(n);
    return r;
}
r.d(
    t,
    {},
    {
        H: function (e, t) {
            var r;
            let { getRowText: u = (e) => t.collection.getTextValue?.(e) ?? t.collection.getItem(e)?.textValue } = e,
                c = (0, a.o)((r = i.A) && r.__esModule ? r.default : r, "@react-aria/grid"),
                d = t.selectionManager.rawSelection,
                f = (0, s.useRef)(d),
                h = (0, s.useCallback)(() => {
                    if (!t.selectionManager.isFocused || d === f.current) {
                        f.current = d;
                        return;
                    }
                    let e = l(d, f.current),
                        r = l(f.current, d),
                        i = "replace" === t.selectionManager.selectionBehavior,
                        a = [];
                    if (1 === t.selectionManager.selectedKeys.size && i) {
                        let e = t.selectionManager.selectedKeys.keys().next().value;
                        if (null != e && t.collection.getItem(e)) {
                            let t = u(e);
                            t && a.push(c.format("selectedItem", { item: t }));
                        }
                    } else if (1 === e.size && 0 === r.size) {
                        let t = e.keys().next().value;
                        if (null != t) {
                            let e = u(t);
                            e && a.push(c.format("selectedItem", { item: e }));
                        }
                    } else if (1 === r.size && 0 === e.size) {
                        let e = r.keys().next().value;
                        if (null != e && t.collection.getItem(e)) {
                            let t = u(e);
                            t && a.push(c.format("deselectedItem", { item: t }));
                        }
                    }
                    ("multiple" === t.selectionManager.selectionMode &&
                        (0 === a.length || "all" === d || d.size > 1 || "all" === f.current || f.current?.size > 1) &&
                        a.push("all" === d ? c.format("selectedAll") : c.format("selectedCount", { count: d.size })),
                        a.length > 0 && (0, n.iP)(a.join(" ")),
                        (f.current = d));
                }, [
                    d,
                    t.selectionManager.selectedKeys,
                    t.selectionManager.isFocused,
                    t.selectionManager.selectionBehavior,
                    t.selectionManager.selectionMode,
                    t.collection,
                    u,
                    c,
                ]);
            (0, o.w)(() => {
                if (t.selectionManager.isFocused) h();
                else {
                    let e = requestAnimationFrame(h);
                    return () => cancelAnimationFrame(e);
                }
            }, [d, t.selectionManager.isFocused]);
        },
    },
);
