r.d(t, { x: () => x, D: () => p });
var n = r(477900),
    l = r(582128),
    a = r(503698),
    s = r.n(a),
    i = r(939249),
    o = r(834730),
    d = r(43990),
    c = r(789645),
    u = r(5377),
    m = r(73153),
    h = r(258576),
    f = r(146587),
    g = r(319313),
    v = r(767059);
function x(e) {
    let { note: t } = e,
        [r, a] = l.useState(!1);
    return (0, n.jsxs)(i.D, {
        className: s()(g.Nr, { [g.yZ]: !r }),
        "aria-expanded": r,
        onClick: () => a((e) => !e),
        children: [
            (0, n.jsx)("img", { className: g.my, src: v, alt: "" }),
            (0, n.jsxs)("div", {
                className: g.iU,
                children: [
                    (0, n.jsxs)("div", {
                        className: g.f9,
                        children: [
                            (0, n.jsx)(o.E, {
                                tag: "span",
                                variant: "body-md/semibold",
                                color: "text-brand",
                                children: f.intl.string(h.default.uk6jhJ),
                            }),
                            (0, n.jsx)(o.E, {
                                tag: "span",
                                variant: "body-xs/medium",
                                color: "text-muted",
                                children: (0, n.jsx)("time", {
                                    dateTime: t.publishedAt.toISOString(),
                                    children: (0, u.mk)(t.publishedAt),
                                }),
                            }),
                        ],
                    }),
                    (0, n.jsx)(o.E, { variant: "body-md/normal", color: "text-default", children: t.body }),
                ],
            }),
        ],
    });
}
function p(e) {
    let { noteId: t } = e;
    return (0, n.jsx)("div", {
        className: g.X8,
        children: (0, n.jsx)(d.$, {
            variant: "icon-only",
            size: "sm",
            icon: c.XSmallIcon,
            text: f.intl.string(h.default.TQod19),
            onClick: () => {
                m.h.dispatch({ type: "CONJURE_PATCH_NOTE_DISMISS", noteId: t });
            },
        }),
    });
}
