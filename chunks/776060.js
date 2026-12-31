var l = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    i = n(900797),
    d = n(847374),
    o = n(939249),
    c = n(834730),
    u = n(763175),
    m = n(51620),
    f = n(366010),
    h = n(38021),
    x = n(971197),
    g = n(313537),
    p = n(602991),
    j = n(459501),
    v = n(655819),
    A = n(322303),
    y = n(215380),
    N = n(146587),
    C = n(269392),
    b = n(443884);
function E(e) {
    let { expanded: t, remainingCount: n, onClick: r, buttonRef: s } = e,
        u = t ? i.ChevronSmallUpIcon : d.ChevronSmallDownIcon;
    return (0, l.jsxs)("div", {
        className: b.oU,
        children: [
            (0, l.jsx)("span", { className: a()(b.Du, b.lA), "aria-hidden": !0 }),
            (0, l.jsxs)(o.D, {
                innerRef: s,
                className: b.dO,
                "aria-expanded": t,
                onClick: r,
                children: [
                    (0, l.jsx)(c.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "none",
                        children: t
                            ? N.intl.string(y.default.K9LBt7)
                            : N.intl.formatToPlainString(y.default.H1CSdl, { count: n }),
                    }),
                    (0, l.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                ],
            }),
            (0, l.jsx)("span", { className: a()(b.Du, b.Mj), "aria-hidden": !0 }),
        ],
    });
}
function w(e) {
    let { expanded: t, count: n, onClick: r, buttonRef: s } = e,
        i = t ? u.ArrowLargeUpIcon : m.ArrowLargeDownIcon,
        d = (0, f.q)((0, h.wR)().theme);
    return (0, l.jsxs)(o.D, {
        innerRef: s,
        className: a()(b.lX, { [b._k]: d }),
        "aria-expanded": t,
        onClick: r,
        children: [
            (0, l.jsx)("span", {
                className: b.Mu,
                children: (0, l.jsx)(i, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, l.jsx)(c.E, {
                variant: "body-sm/medium",
                color: "none",
                children: t
                    ? N.intl.string(y.default.K9LBt7)
                    : N.intl.formatToPlainString(y.default["3JeZQH"], { count: n }),
            }),
        ],
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    title: t,
                    subtitle: n,
                    icon: s,
                    projects: i,
                    guildId: d,
                    view: o,
                    columns: c,
                    collapsible: u = !0,
                    hideOwner: m = !1,
                    showServer: f = !1,
                } = e,
                [h, y] = r.useState(!1),
                N = r.useRef(null),
                P = r.useRef(null),
                R = r.useRef(null),
                D = r.useCallback((e) => (0, x.D)(e, d ?? void 0, "home"), [d]),
                k = r.useCallback((e) => (0, l.jsx)(p.S, { project: e, guildId: d ?? (0, g.fL)(e) }), [d]),
                I = r.useCallback((e, t) => (0, p.V)(e, t, d ?? (0, g.fL)(t)), [d]),
                _ = "grid" === o ? 2 * c : 5,
                S = u && i.length > _,
                L = S && !h ? i.slice(0, _) : i;
            if (
                (r.useLayoutEffect(() => {
                    let e = R.current;
                    ((R.current = null),
                        "toggle" === e
                            ? P.current?.focus()
                            : "firstRevealed" === e &&
                              N.current?.children[_]?.querySelector('[role="button"], button')?.focus());
                }, [h, _]),
                0 === i.length)
            )
                return null;
            let G = () => {
                    ((R.current = h ? "toggle" : "firstRevealed"), y((e) => !e));
                },
                O = (0, A.o)(c);
            return (0, l.jsx)(v.A, {
                projectHeader: !0,
                title: t,
                subtitle: n,
                icon: s,
                count: i.length,
                children: (0, l.jsxs)("div", {
                    className: a()(b.rf, { [b.rd]: "list" === o }),
                    children: [
                        (0, l.jsx)(j.A, {
                            listRef: N,
                            view: o,
                            className: "grid" === o ? O : C.G9,
                            projects: L,
                            onSelect: D,
                            renderProjectActions: k,
                            onProjectContextMenu: I,
                            hideOwner: m,
                            showServer: f,
                            wide: !0,
                        }),
                        S
                            ? "list" === o
                                ? (0, l.jsx)(w, { expanded: h, count: i.length, onClick: G, buttonRef: P })
                                : (0, l.jsx)(E, { expanded: h, remainingCount: i.length - _, onClick: G, buttonRef: P })
                            : null,
                    ],
                }),
            });
        },
    },
);
