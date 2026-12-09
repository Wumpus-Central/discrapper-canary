var a = r(477900),
    d = r(582128);
let l = 0;
function n(e) {
    return e.tabIndex >= 0 && !0 !== e.disabled;
}
function i(e, t) {
    let [r] = d.useState(() => l++),
        a = `data-focus-blocked-${r}`,
        i = d.useCallback(
            (e) => {
                let t = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
                        acceptNode: (e) => (n(e) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP),
                    }),
                    r = t.currentNode;
                for (; null != r;) {
                    let e = r;
                    (e.setAttribute(a, String(e.tabIndex)), (e.tabIndex = -1), (r = t.nextNode()));
                }
            },
            [a],
        ),
        u = d.useCallback(
            (e) => {
                e.querySelectorAll(`[${a}]`).forEach((e) => {
                    let t = e.getAttribute(a);
                    null != t && ((e.tabIndex = parseInt(t, 10)), e.removeAttribute(a));
                });
            },
            [a],
        );
    d.useLayoutEffect(() => {
        if (!t) return;
        let r = e.current;
        if (null == r) return;
        i(r);
        let a = new MutationObserver((e) => {
            e.some((e) => ("childList" === e.type ? e.addedNodes.length > 0 : n(e.target))) && i(r);
        });
        return (
            a.observe(r, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["disabled", "tabindex"] }),
            () => {
                (a.disconnect(), u(r));
            }
        );
    }, [t, e, i, u]);
}
r.d(
    t,
    {},
    {
        M: function (e) {
            let { children: t, className: r, enabled: l = !0, "aria-hidden": n } = e,
                u = d.useRef(null);
            return (i(u, l), (0, a.jsx)("div", { ref: u, className: r, "aria-hidden": n, children: t }));
        },
        f: i,
    },
);
