n(321073);
var a = n(477900),
    i = n(582128),
    l = n(855986),
    r = n(939249),
    s = n(834730),
    o = n(385703),
    d = n(881770),
    c = n(611496),
    u = n(269082),
    m = n(351852);
function h(e) {
    let {
        label: t,
        expanded: n,
        controls: i,
        onToggle: l,
        ariaLabel: o,
        kind: d = "secondary",
        children: u,
        earlierSection: h,
        count: f,
    } = e;
    return (0, a.jsxs)("div", {
        className: m.Os,
        "data-cap-details-disclosure-group": d,
        "data-expanded": n,
        "data-cap-earlier": h,
        "data-cap-tour-target": null == h ? void 0 : "earlier",
        children: [
            (0, a.jsxs)(r.D, {
                className: m.AD,
                "data-cap-disclosure-trigger": !0,
                "aria-label": o ?? (null == f ? t : `${t} (${f})`),
                "aria-expanded": n,
                "aria-controls": i,
                onClick: l,
                onKeyDown: (e) => {
                    ("Enter" === e.key || " " === e.key) && e.stopPropagation();
                },
                children: [
                    "section" !== d && "header" !== d && (0, a.jsx)(c.A, { expanded: n }),
                    (0, a.jsx)(s.E, {
                        tag: "span",
                        variant:
                            "section" === d ? "body-md/semibold" : "more" === d ? "body-sm/medium" : "body-xs/normal",
                        color: "none",
                        children: t,
                    }),
                    null != f &&
                        (0, a.jsx)(s.E, {
                            className: m.U9,
                            "data-cap-disclosure-count": !0,
                            variant: "body-xs/normal",
                            color: "text-muted",
                            "aria-hidden": !0,
                            children: f,
                        }),
                    ("section" === d || "header" === d) && (0, a.jsx)(c.A, { expanded: n, placement: "trailing" }),
                ],
            }),
            n && null != u && (0, a.jsx)("div", { id: i, className: m.ld, children: u }),
        ],
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { links: t, threadId: n, section: r, label: s, now: c, renderItems: m } = e,
                f = (0, l.bG)([o.A], () => o.A.getThreadDetails(n), [n]),
                g = [],
                p = [];
            for (let e of t) ((0, u.H1)(e, t, f, c) ? p : g).push(e);
            p.sort((e, t) => (0, u.wf)(t, f) - (0, u.wf)(e, f));
            let [v, x] = (0, d.nX)(n, r),
                y = i.useId();
            return (0, a.jsxs)(a.Fragment, {
                children: [
                    g.length > 0 && m(g, !1),
                    p.length > 0 &&
                        (0, a.jsx)(h, {
                            label: `Earlier (${p.length})`,
                            expanded: v,
                            controls: y,
                            earlierSection: r,
                            ariaLabel: `${s}: Earlier (${p.length})`,
                            onToggle: () => x(!v),
                            children: (0, a.jsx)("div", {
                                role: "region",
                                "aria-label": `Earlier ${s.toLowerCase()}`,
                                children: m(p, !0),
                            }),
                        }),
                ],
            });
        },
        Y: h,
    },
);
