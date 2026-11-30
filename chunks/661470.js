a.d(e, { x: () => p, D: () => x });
var r = a(477900),
    n = a(582128),
    l = a(503698),
    s = a.n(l),
    i = a(939249),
    o = a(834730),
    c = a(821609),
    d = a(789645),
    u = a(5377),
    m = a(73153),
    h = a(258576),
    f = a(792996),
    g = a(319313),
    v = a(767059);
function p(t) {
    let { note: e } = t,
        [a, l] = n.useState(!1);
    return (0, r.jsxs)(i.D, {
        className: s()(g.Nr, { [g.yZ]: !a }),
        "aria-expanded": a,
        onClick: () => l((t) => !t),
        children: [
            (0, r.jsx)("img", { className: g.my, src: v, alt: "" }),
            (0, r.jsxs)("div", {
                className: g.iU,
                children: [
                    (0, r.jsxs)("div", {
                        className: g.f9,
                        children: [
                            (0, r.jsx)(o.E, {
                                tag: "span",
                                variant: "body-md/semibold",
                                color: "text-brand",
                                children: f.intl.string(h.default.uk6jhJ),
                            }),
                            (0, r.jsx)(o.E, {
                                tag: "span",
                                variant: "body-xs/medium",
                                color: "text-muted",
                                children: (0, r.jsx)("time", {
                                    dateTime: e.publishedAt.toISOString(),
                                    children: (0, u.mk)(e.publishedAt),
                                }),
                            }),
                        ],
                    }),
                    (0, r.jsx)(o.E, { variant: "body-md/normal", color: "text-default", children: e.body }),
                ],
            }),
        ],
    });
}
function x(t) {
    let { noteId: e } = t;
    return (0, r.jsx)("div", {
        className: g.X8,
        children: (0, r.jsx)(c.$, {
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
