s.d(t, { A: () => q });
var l = s(477900),
    n = s(582128),
    i = s(503698),
    r = s.n(i),
    a = s(855986),
    d = s(866665),
    c = s(939249),
    o = s(481901),
    u = s(115723),
    m = s(683438),
    h = s(834730),
    x = s(71393),
    j = s(287809),
    f = s(218866),
    g = s(763175),
    v = s(51620),
    p = s(366010),
    N = s(38021),
    b = s(381991),
    w = s(602991),
    C = s(459501),
    I = s(655819),
    k = s(322303),
    A = s(215380),
    S = s(146587),
    y = s(269392),
    P = s(443884);
function R(e) {
    (0, b.A)(e.id, "home");
}
function D(e, t) {
    return e ? S.intl.string(A.default.K9LBt7) : S.intl.formatToPlainString(A.default["3JeZQH"], { count: t });
}
function E(e) {
    let { expanded: t, count: s, onClick: n, buttonRef: i } = e,
        r = t ? g.ArrowLargeUpIcon : v.ArrowLargeDownIcon;
    return (0, l.jsxs)(c.D, {
        innerRef: i,
        className: P.Ps,
        "aria-expanded": t,
        onClick: n,
        children: [
            (0, l.jsx)("span", {
                className: P.O3,
                children: (0, l.jsx)(r, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, l.jsx)(h.E, { variant: "body-sm/medium", color: "text-default", children: D(t, s) }),
        ],
    });
}
function _(e) {
    let { expanded: t, count: s, onClick: n, buttonRef: i } = e,
        a = t ? g.ArrowLargeUpIcon : v.ArrowLargeDownIcon,
        d = (0, p.q)((0, N.wR)().theme);
    return (0, l.jsxs)(c.D, {
        innerRef: i,
        className: r()(P.lX, { [P._k]: d }),
        "aria-expanded": t,
        onClick: n,
        children: [
            (0, l.jsx)("span", {
                className: P.Mu,
                children: (0, l.jsx)(a, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, l.jsx)(h.E, { variant: "body-sm/medium", color: "none", children: D(t, s) }),
        ],
    });
}
function O(e) {
    let {
            title: t,
            guildName: s,
            projects: i,
            guildId: a,
            view: d,
            columns: c,
            collapsible: o = !0,
            hideOwner: u = !1,
        } = e,
        [m, h] = n.useState(!1),
        x = n.useRef(null),
        j = n.useRef(null),
        f = n.useRef(null),
        g = n.useCallback((e) => (0, l.jsx)(w.S, { project: e, guildId: a }), [a]),
        v = n.useCallback((e, t) => (0, w.V)(e, t, a), [a]),
        p = "grid" === d ? 2 * c : 5,
        N = o && i.length > p,
        b = N && !m,
        A = b ? i.slice(0, p) : i;
    if (
        (n.useLayoutEffect(() => {
            let e = f.current;
            ((f.current = null),
                "toggle" === e
                    ? j.current?.focus()
                    : "firstRevealed" === e &&
                      x.current?.children[p]?.querySelector('[role="button"], button')?.focus());
        }, [m, p]),
        0 === i.length)
    )
        return null;
    let S = () => {
            ((f.current = m ? "toggle" : "firstRevealed"), h((e) => !e));
        },
        D = (0, k.o)(c);
    return (0, l.jsx)(I.A, {
        projectHeader: !0,
        title: t,
        guildName: s,
        count: i.length,
        children: (0, l.jsxs)("div", {
            className: r()(P.rf, { [P.rd]: "list" === d }),
            children: [
                (0, l.jsx)(C.A, {
                    listRef: x,
                    view: d,
                    className: "grid" === d ? D : y.G9,
                    projects: A,
                    onSelect: R,
                    renderProjectActions: g,
                    onProjectContextMenu: v,
                    hideOwner: u,
                    showPrivate: null != a,
                    wide: !0,
                }),
                N
                    ? b && "grid" === d
                        ? (0, l.jsxs)("div", {
                              className: P.se,
                              children: [
                                  (0, l.jsx)("div", {
                                      className: P.Gj,
                                      "aria-hidden": !0,
                                      children: (0, l.jsx)(C.A, {
                                          view: "grid",
                                          className: D,
                                          projects: i.slice(p, p + c),
                                          hideOwner: u,
                                          showPrivate: null != a,
                                      }),
                                  }),
                                  (0, l.jsx)("div", {
                                      className: P.WA,
                                      children: (0, l.jsx)(E, {
                                          expanded: !1,
                                          count: i.length,
                                          onClick: S,
                                          buttonRef: j,
                                      }),
                                  }),
                              ],
                          })
                        : "list" === d
                          ? (0, l.jsx)(_, { expanded: m, count: i.length, onClick: S, buttonRef: j })
                          : (0, l.jsx)("div", {
                                className: P.B2,
                                children: (0, l.jsx)(E, { expanded: m, count: i.length, onClick: S, buttonRef: j }),
                            })
                    : null,
            ],
        }),
    });
}
var G = s(506774);
let H = "conjureHomeProjectViews",
    M = "grid";
function U(e, t) {
    if (null == e) return M;
    let s = G.w.get(H)?.[e]?.[t ?? "@me"];
    return "list" === s || "grid" === s ? s : M;
}
var z = s(879330);
function L(e) {
    let { icon: t, label: s, pressed: n, onClick: i } = e;
    return (0, l.jsx)(d.m, {
        text: s,
        ariaHidden: !0,
        children: (0, l.jsx)(c.D, {
            className: r()(z.CU, { [z.wQ]: n }),
            "aria-label": s,
            "aria-pressed": n,
            onClick: i,
            children: (0, l.jsx)(t, { size: "refresh_sm", color: "currentColor" }),
        }),
    });
}
function T(e) {
    let { view: t, onChange: s } = e;
    return (0, l.jsxs)("div", {
        className: z.MH,
        role: "group",
        "aria-label": S.intl.string(A.default.nKIWDQ),
        children: [
            (0, l.jsx)(L, {
                icon: o.GridSquareIcon,
                label: S.intl.string(A.default.jHWBqa),
                pressed: "grid" === t,
                onClick: () => s("grid"),
            }),
            (0, l.jsx)(L, {
                icon: u.ListViewIcon,
                label: S.intl.string(A.default.iGLR7p),
                pressed: "list" === t,
                onClick: () => s("list"),
            }),
        ],
    });
}
let J = [];
function q(e) {
    let { guildId: t, participating: s, shared: i = J, columns: r, hideOwner: d = !1 } = e,
        [c, o] = n.useState(""),
        [u, g] = (function (e) {
            let t = (0, a.bG)([j.default], () => j.default.getCurrentUser()?.id),
                [s, l] = n.useState(() => U(t, e)),
                [i, r] = n.useState({ userId: t, guildId: e });
            return (
                (i.userId !== t || i.guildId !== e) && (r({ userId: t, guildId: e }), l(U(t, e))),
                [
                    s,
                    n.useCallback(
                        (s) => {
                            let n;
                            (l(s),
                                null != t &&
                                    ((n = G.w.get(H) ?? {}), G.w.set(H, { ...n, [t]: { ...n[t], [e ?? "@me"]: s } })));
                        },
                        [t, e],
                    ),
                ]
            );
        })(t),
        v = (0, a.bG)([x.A], () => (null != t ? x.A.getGuild(t)?.name : void 0), [t]),
        p = (0, a.bG)([j.default], () => j.default.getCurrentUser()?.id),
        N = n.useCallback((e) => d || (null != p && e.owner_user_id === p), [d, p]),
        b = "" !== c.trim(),
        w = n.useMemo(() => (b ? (0, f.Z)([...s, ...i], c) : []), [b, s, i, c]);
    return (0, l.jsxs)("div", {
        className: z.dt,
        children: [
            (0, l.jsxs)("div", {
                className: z.KE,
                children: [
                    (0, l.jsx)("div", {
                        className: z.$P,
                        children: (0, l.jsx)(m.I, {
                            query: c,
                            onChange: o,
                            onClear: () => o(""),
                            size: "sm",
                            placeholder: S.intl.string(A.default["2y8sUh"]),
                            "aria-label": S.intl.string(A.default["3o+t2r"]),
                        }),
                    }),
                    (0, l.jsx)(T, { view: u, onChange: g }),
                ],
            }),
            b
                ? w.length > 0
                    ? (0, l.jsx)(O, {
                          title: S.intl.string(A.default.wzcPrM),
                          projects: w,
                          guildId: t,
                          view: u,
                          columns: r,
                          collapsible: !1,
                          hideOwner: N,
                      })
                    : (0, l.jsx)(h.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          className: z.kc,
                          children: S.intl.string(A.default.X37fkR),
                      })
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsx)(O, {
                              title: S.intl.string(null == t ? A.default.w9wAEy : A.default.H1PSOm),
                              guildName: v,
                              projects: s,
                              guildId: t,
                              view: u,
                              columns: r,
                              hideOwner: N,
                          }),
                          (0, l.jsx)(O, {
                              title: S.intl.string(A.default["0A2hXa"]),
                              guildName: v,
                              projects: i,
                              guildId: t,
                              view: u,
                              columns: r,
                              hideOwner: N,
                          }),
                      ],
                  }),
        ],
    });
}
