var n = s(477900),
    r = s(582128),
    l = s(503698),
    a = s.n(l),
    i = s(900797),
    d = s(847374),
    c = s(939249),
    o = s(834730),
    u = s(763175),
    f = s(51620),
    m = s(366010),
    x = s(38021),
    h = s(971197),
    g = s(313537),
    p = s(602991),
    j = s(459501),
    v = s(655819),
    A = s(322303),
    y = s(215380),
    b = s(146587),
    N = s(269392),
    C = s(443884);
function E(e) {
    let { expanded: t, remainingCount: s, onClick: r, buttonRef: l } = e,
        a = t ? i.ChevronSmallUpIcon : d.ChevronSmallDownIcon;
    return (0, n.jsxs)("div", {
        className: C.oU,
        children: [
            (0, n.jsx)("span", { className: C.Du, "aria-hidden": !0 }),
            (0, n.jsxs)(c.D, {
                innerRef: l,
                className: C.dO,
                "aria-expanded": t,
                onClick: r,
                children: [
                    (0, n.jsx)(o.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "none",
                        children: t
                            ? b.intl.string(y.default.K9LBt7)
                            : b.intl.formatToPlainString(y.default.H1CSdl, { count: s }),
                    }),
                    (0, n.jsx)(a, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                ],
            }),
            (0, n.jsx)("span", { className: C.Du, "aria-hidden": !0 }),
        ],
    });
}
function w(e) {
    let { expanded: t, count: s, onClick: r, buttonRef: l } = e,
        i = t ? u.ArrowLargeUpIcon : f.ArrowLargeDownIcon,
        d = (0, m.q)((0, x.wR)().theme);
    return (0, n.jsxs)(c.D, {
        innerRef: l,
        className: a()(C.lX, { [C._k]: d }),
        "aria-expanded": t,
        onClick: r,
        children: [
            (0, n.jsx)("span", {
                className: C.Mu,
                children: (0, n.jsx)(i, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, n.jsx)(o.E, {
                variant: "body-sm/medium",
                color: "none",
                children: t
                    ? b.intl.string(y.default.K9LBt7)
                    : b.intl.formatToPlainString(y.default["3JeZQH"], { count: s }),
            }),
        ],
    });
}
s.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    title: t,
                    icon: s,
                    projects: l,
                    guildId: i,
                    view: d,
                    columns: c,
                    collapsible: o = !0,
                    hideOwner: u = !1,
                    showServer: f = !1,
                } = e,
                [m, x] = r.useState(!1),
                y = r.useRef(null),
                b = r.useRef(null),
                P = r.useRef(null),
                R = r.useCallback((e) => (0, h.D)(e, i ?? void 0, "home"), [i]),
                D = r.useCallback((e) => (0, n.jsx)(p.S, { project: e, guildId: i ?? (0, g.fL)(e) }), [i]),
                k = r.useCallback((e, t) => (0, p.V)(e, t, i ?? (0, g.fL)(t)), [i]),
                _ = "grid" === d ? 2 * c : 5,
                I = o && l.length > _,
                S = I && !m ? l.slice(0, _) : l;
            if (
                (r.useLayoutEffect(() => {
                    let e = P.current;
                    ((P.current = null),
                        "toggle" === e
                            ? b.current?.focus()
                            : "firstRevealed" === e &&
                              y.current?.children[_]?.querySelector('[role="button"], button')?.focus());
                }, [m, _]),
                0 === l.length)
            )
                return null;
            let L = () => {
                    ((P.current = m ? "toggle" : "firstRevealed"), x((e) => !e));
                },
                G = (0, A.o)(c);
            return (0, n.jsx)(v.A, {
                projectHeader: !0,
                title: t,
                icon: s,
                count: l.length,
                children: (0, n.jsxs)("div", {
                    className: a()(C.rf, { [C.rd]: "list" === d }),
                    children: [
                        (0, n.jsx)(j.A, {
                            listRef: y,
                            view: d,
                            className: "grid" === d ? G : N.G9,
                            projects: S,
                            onSelect: R,
                            renderProjectActions: D,
                            onProjectContextMenu: k,
                            hideOwner: u,
                            showServer: f,
                            wide: !0,
                        }),
                        I
                            ? "list" === d
                                ? (0, n.jsx)(w, { expanded: m, count: l.length, onClick: L, buttonRef: b })
                                : (0, n.jsx)(E, { expanded: m, remainingCount: l.length - _, onClick: L, buttonRef: b })
                            : null,
                    ],
                }),
            });
        },
    },
);
