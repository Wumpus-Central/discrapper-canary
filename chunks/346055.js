var i = n(477900),
    r = n(582128);
let a = 0;
function s(e) {
    return e.tabIndex >= 0 && !0 !== e.disabled;
}
function l(e, t) {
    let [n] = r.useState(() => a++),
        i = `data-focus-blocked-${n}`,
        l = r.useCallback(
            (e) => {
                let t = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
                        acceptNode: (e) => (s(e) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP),
                    }),
                    n = t.currentNode;
                for (; null != n;) {
                    let e = n;
                    (e.setAttribute(i, String(e.tabIndex)), (e.tabIndex = -1), (n = t.nextNode()));
                }
            },
            [i],
        ),
        o = r.useCallback(
            (e) => {
                e.querySelectorAll(`[${i}]`).forEach((e) => {
                    let t = e.getAttribute(i);
                    null != t && ((e.tabIndex = parseInt(t, 10)), e.removeAttribute(i));
                });
            },
            [i],
        );
    r.useLayoutEffect(() => {
        if (!t) return;
        let n = e.current;
        if (null == n) return;
        l(n);
        let i = new MutationObserver((e) => {
            e.some((e) => ("childList" === e.type ? e.addedNodes.length > 0 : s(e.target))) && l(n);
        });
        return (
            i.observe(n, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["disabled", "tabindex"] }),
            () => {
                (i.disconnect(), o(n));
            }
        );
    }, [t, e, l, o]);
}
n.d(
    t,
    {},
    {
        M: function (e) {
            let { children: t, className: n, enabled: a = !0, "aria-hidden": s } = e,
                o = r.useRef(null);
            return (l(o, a), (0, i.jsx)("div", { ref: o, className: n, "aria-hidden": s, children: t }));
        },
        f: l,
    },
);
