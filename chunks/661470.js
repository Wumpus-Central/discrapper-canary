r.d(e, { x: () => v, D: () => x });
var a = r(477900),
    n = r(582128),
    s = r(503698),
    l = r.n(s),
    i = r(939249),
    o = r(834730),
    c = r(43990),
    d = r(789645),
    u = r(5377),
    m = r(73153),
    h = r(258576),
    f = r(792996),
    g = r(319313),
    p = r(767059);
function v(t) {
    let { note: e } = t,
        [r, s] = n.useState(!1);
    return (0, a.jsxs)(i.D, {
        className: l()(g.Nr, { [g.yZ]: !r }),
        "aria-expanded": r,
        onClick: () => s((t) => !t),
        children: [
            (0, a.jsx)("img", { className: g.my, src: p, alt: "" }),
            (0, a.jsxs)("div", {
                className: g.iU,
                children: [
                    (0, a.jsxs)("div", {
                        className: g.f9,
                        children: [
                            (0, a.jsx)(o.E, {
                                tag: "span",
                                variant: "body-md/semibold",
                                color: "text-brand",
                                children: f.intl.string(h.default.uk6jhJ),
                            }),
                            (0, a.jsx)(o.E, {
                                tag: "span",
                                variant: "body-xs/medium",
                                color: "text-muted",
                                children: (0, a.jsx)("time", {
                                    dateTime: e.publishedAt.toISOString(),
                                    children: (0, u.mk)(e.publishedAt),
                                }),
                            }),
                        ],
                    }),
                    (0, a.jsx)(o.E, { variant: "body-md/normal", color: "text-default", children: e.body }),
                ],
            }),
        ],
    });
}
function x(t) {
    let { noteId: e } = t;
    return (0, a.jsx)("div", {
        className: g.X8,
        children: (0, a.jsx)(c.$, {
            variant: "icon-only",
            size: "sm",
            icon: d.XSmallIcon,
            text: f.intl.string(h.default.TQod19),
            onClick: () => {
                m.h.dispatch({ type: "CONJURE_PATCH_NOTE_DISMISS", noteId: e });
            },
        }),
    });
}
