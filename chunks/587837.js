var l = t(477900),
    s = t(582128),
    u = t(761929),
    a = t(50031);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { resizableNode: n, onResize: t, onResizeEnd: i, minHeight: o, maxHeight: r } = e,
                [c, f] = s.useState(null);
            s.useEffect(() => {
                f(n.current?.offsetHeight ?? null);
            }, [n]);
            let d = (0, u.A)({
                initialElementDimension: c,
                minDimension: o,
                maxDimension: r,
                resizableDomNodeRef: n,
                onElementResize: t,
                onElementResizeEnd: i,
                orientation: u.R.VERTICAL_BOTTOM,
            });
            return (0, l.jsx)("div", { onMouseDown: d, className: a.D });
        },
    },
);
