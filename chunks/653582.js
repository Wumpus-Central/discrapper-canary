n.r(t);
var r = n(477900),
    o = n(582128),
    a = n(66149),
    i = n(183150),
    l = n(989518);
n.d(
    t,
    {},
    {
        default: function (e) {
            (0, i.MR)(e.messages);
            let t = o.useCallback((t) => (0, i.AK)(e.messages, t), [e.messages]);
            return (0, r.jsx)(a.A, {
                ...e,
                collapsedText: (0, i.LZ)(e.messages),
                icon: (0, r.jsx)(l.A, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                highlightExpanded: !1,
                expanded: (0, i.sl)(e.messages),
                onExpandedChange: t,
            });
        },
    },
);
