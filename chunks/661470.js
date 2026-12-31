l.d(e, { x: () => b, D: () => y });
var i = l(477900),
    s = l(582128),
    n = l(503698),
    r = l.n(n),
    a = l(939249),
    d = l(834730),
    o = l(43990),
    u = l(789645),
    c = l(5377),
    m = l(73153),
    g = l(215380),
    f = l(146587),
    p = l(319313),
    h = l(767059);
function b(t) {
    let { note: e } = t,
        [l, n] = s.useState(!1);
    return (0, i.jsxs)(a.D, {
        className: r()(p.Nr, { [p.yZ]: !l }),
        "aria-expanded": l,
        onClick: () => n((t) => !t),
        children: [
            (0, i.jsx)("img", { className: p.my, src: h, alt: "" }),
            (0, i.jsxs)("div", {
                className: p.iU,
                children: [
                    (0, i.jsxs)("div", {
                        className: p.f9,
                        children: [
                            (0, i.jsx)(d.E, {
                                tag: "span",
                                variant: "body-md/semibold",
                                color: "text-brand",
                                children: f.intl.string(g.default.uk6jhJ),
                            }),
                            (0, i.jsx)(d.E, {
                                tag: "span",
                                variant: "body-xs/medium",
                                color: "text-muted",
                                children: (0, i.jsx)("time", {
                                    dateTime: e.publishedAt.toISOString(),
                                    children: (0, c.mk)(e.publishedAt),
                                }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(d.E, { variant: "body-md/normal", color: "text-default", children: e.body }),
                ],
            }),
        ],
    });
}
function y(t) {
    let { noteId: e } = t;
    return (0, i.jsx)("div", {
        className: p.X8,
        children: (0, i.jsx)(o.$, {
            variant: "icon-only",
            size: "sm",
            icon: u.XSmallIcon,
            text: f.intl.string(g.default.TQod19),
            onClick: () => {
                m.h.dispatch({ type: "CONJURE_PATCH_NOTE_DISMISS", noteId: e });
            },
        }),
    });
}
