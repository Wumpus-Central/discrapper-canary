var r = l(477900),
    t = l(582128),
    u = l(503698),
    s = l.n(u),
    c = l(900797),
    i = l(847374),
    o = l(939249),
    a = l(834730),
    d = l(258576),
    h = l(146587),
    m = l(5127);
l.d(
    n,
    {},
    {
        $: function (e) {
            let { expanded: n, onClick: l } = e,
                t = n ? c.ChevronSmallUpIcon : i.ChevronSmallDownIcon;
            return (0, r.jsxs)(o.D, {
                className: s()(m.ap, m.jP),
                "aria-expanded": n,
                onClick: l,
                children: [
                    (0, r.jsx)("span", {
                        className: m.DW,
                        children: (0, r.jsx)(t, { size: "sm", color: "currentColor" }),
                    }),
                    (0, r.jsx)(a.E, {
                        variant: "body-md/medium",
                        color: "none",
                        children: h.intl.string(n ? d.default["ErYwU+"] : d.default.RnfkKs),
                    }),
                ],
            });
        },
        h: function (e) {
            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8,
                [l, r] = t.useState(!1),
                u = t.useRef(null),
                s = t.useRef(null);
            return (t.useLayoutEffect(() => {
                if (null == s.current) return;
                let e = u.current?.children[s.current]?.querySelector('[role="button"], button');
                if (((s.current = null), null == e)) return;
                e.focus();
                let n = requestAnimationFrame(() => {
                    e.isConnected && e.focus();
                });
                return () => cancelAnimationFrame(n);
            }, [l]),
            l || e.length <= n)
                ? { visibleItems: e, listRef: u, showAll: null }
                : {
                      visibleItems: e.slice(0, n),
                      listRef: u,
                      showAll: () => {
                          ((s.current = n), r(!0));
                      },
                  };
        },
    },
);
