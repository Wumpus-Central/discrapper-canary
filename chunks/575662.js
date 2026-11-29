var r = t(477900),
    l = t(582128),
    u = t(503698),
    s = t.n(u),
    o = t(900797),
    c = t(847374),
    i = t(939249),
    a = t(834730),
    h = t(258576),
    d = t(792996),
    m = t(5127);
t.d(
    n,
    {},
    {
        $: function (e) {
            let { expanded: n, onClick: t } = e,
                l = n ? o.ChevronSmallUpIcon : c.ChevronSmallDownIcon;
            return (0, r.jsxs)(i.D, {
                className: s()(m.ap, m.jP),
                "aria-expanded": n,
                onClick: t,
                children: [
                    (0, r.jsx)("span", {
                        className: m.DW,
                        children: (0, r.jsx)(l, { size: "sm", color: "currentColor" }),
                    }),
                    (0, r.jsx)(a.E, {
                        variant: "body-md/medium",
                        color: "none",
                        children: d.intl.string(n ? h.default["ErYwU+"] : h.default.Im1k9X),
                    }),
                ],
            });
        },
        h: function (e) {
            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
                t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8,
                [r, u] = l.useState(t),
                s = Math.max(r, Math.ceil((n + 1) / t) * t),
                o = l.useRef(null),
                c = l.useRef(null);
            return (l.useLayoutEffect(() => {
                if (null == c.current) return;
                let e = o.current?.children[c.current]?.querySelector('[role="button"], button');
                if (((c.current = null), null == e)) return;
                e.focus();
                let n = requestAnimationFrame(() => {
                    e.isConnected && e.focus();
                });
                return () => cancelAnimationFrame(n);
            }, [s]),
            s >= e.length)
                ? { visibleItems: e, listRef: o, showMore: null }
                : {
                      visibleItems: e.slice(0, s),
                      listRef: o,
                      showMore: () => {
                          let n = s + t;
                          (n >= e.length && (c.current = s), u(n));
                      },
                  };
        },
    },
);
