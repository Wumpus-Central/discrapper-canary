i.d(s, { x: () => v, D: () => f });
var t = i(477900),
    n = i(582128),
    l = i(503698),
    r = i.n(l),
    a = i(939249),
    d = i(834730),
    c = i(43990),
    o = i(789645),
    u = i(5377),
    m = i(73153),
    x = i(215380),
    h = i(146587),
    j = i(319313),
    g = i(767059);
function v(e) {
    let { note: s } = e,
        [i, l] = n.useState(!1);
    return (0, t.jsxs)(a.D, {
        className: r()(j.Nr, { [j.yZ]: !i }),
        "aria-expanded": i,
        onClick: () => l((e) => !e),
        children: [
            (0, t.jsx)("img", { className: j.my, src: g, alt: "" }),
            (0, t.jsxs)("div", {
                className: j.iU,
                children: [
                    (0, t.jsxs)("div", {
                        className: j.f9,
                        children: [
                            (0, t.jsx)(d.E, {
                                tag: "span",
                                variant: "body-md/semibold",
                                color: "text-brand",
                                children: h.intl.string(x.default.uk6jhJ),
                            }),
                            (0, t.jsx)(d.E, {
                                tag: "span",
                                variant: "body-xs/medium",
                                color: "text-muted",
                                children: (0, t.jsx)("time", {
                                    dateTime: s.publishedAt.toISOString(),
                                    children: (0, u.mk)(s.publishedAt),
                                }),
                            }),
                        ],
                    }),
                    (0, t.jsx)(d.E, { variant: "body-md/normal", color: "text-default", children: s.body }),
                ],
            }),
        ],
    });
}
function f(e) {
    let { noteId: s } = e;
    return (0, t.jsx)("div", {
        className: j.X8,
        children: (0, t.jsx)(c.$, {
            variant: "icon-only",
            size: "sm",
            icon: o.XSmallIcon,
            text: h.intl.string(x.default.TQod19),
            onClick: () => {
                m.h.dispatch({ type: "CONJURE_PATCH_NOTE_DISMISS", noteId: s });
            },
        }),
    });
}
