s.d(t, { x: () => x, D: () => v });
var r = s(477900),
    l = s(582128),
    i = s(503698),
    n = s.n(i),
    a = s(939249),
    d = s(834730),
    o = s(43990),
    u = s(789645),
    c = s(5377),
    g = s(73153),
    m = s(215380),
    f = s(146587),
    h = s(319313),
    p = s(767059);
function x(e) {
    let { note: t } = e,
        [s, i] = l.useState(!1);
    return (0, r.jsxs)(a.D, {
        className: n()(h.Nr, { [h.yZ]: !s }),
        "aria-expanded": s,
        onClick: () => i((e) => !e),
        children: [
            (0, r.jsx)("img", { className: h.my, src: p, alt: "" }),
            (0, r.jsxs)("div", {
                className: h.iU,
                children: [
                    (0, r.jsxs)("div", {
                        className: h.f9,
                        children: [
                            (0, r.jsx)(d.E, {
                                tag: "span",
                                variant: "body-md/semibold",
                                color: "text-brand",
                                children: f.intl.string(m.default.uk6jhJ),
                            }),
                            (0, r.jsx)(d.E, {
                                tag: "span",
                                variant: "body-xs/medium",
                                color: "text-muted",
                                children: (0, r.jsx)("time", {
                                    dateTime: t.publishedAt.toISOString(),
                                    children: (0, c.mk)(t.publishedAt),
                                }),
                            }),
                        ],
                    }),
                    (0, r.jsx)(d.E, { variant: "body-md/normal", color: "text-default", children: t.body }),
                ],
            }),
        ],
    });
}
function v(e) {
    let { noteId: t } = e;
    return (0, r.jsx)("div", {
        className: h.X8,
        children: (0, r.jsx)(o.$, {
            variant: "icon-only",
            size: "sm",
            icon: u.XSmallIcon,
            text: f.intl.string(m.default.TQod19),
            onClick: () => {
                g.h.dispatch({ type: "CONJURE_PATCH_NOTE_DISMISS", noteId: t });
            },
        }),
    });
}
