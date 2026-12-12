r.d(t, { A: () => q });
var n = r(477900),
    l = r(582128),
    a = r(503698),
    s = r.n(a),
    i = r(855986),
    o = r(866665),
    d = r(939249),
    c = r(481901),
    u = r(115723),
    m = r(683438),
    f = r(834730),
    h = r(71393),
    g = r(218866),
    v = r(631631),
    x = r(763175),
    p = r(51620),
    j = r(366010),
    b = r(38021),
    y = r(381991),
    A = r(602991),
    w = r(784673),
    N = r(655819),
    S = r(322303),
    C = r(258576),
    I = r(146587),
    P = r(443884);
function k(e) {
    (0, y.A)(e.id, "home");
}
function R(e) {
    return I.intl.string(e ? C.default.K9LBt7 : C.default.RnfkKs);
}
function E(e) {
    let { expanded: t, onClick: r, buttonRef: l } = e,
        a = t ? x.ArrowLargeUpIcon : p.ArrowLargeDownIcon;
    return (0, n.jsxs)(d.D, {
        innerRef: l,
        className: P.Ps,
        "aria-expanded": t,
        onClick: r,
        children: [
            (0, n.jsx)("span", {
                className: P.O3,
                children: (0, n.jsx)(a, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, n.jsx)(f.E, { variant: "body-sm/medium", color: "text-default", children: R(t) }),
        ],
    });
}
function O(e) {
    let { expanded: t, onClick: r, buttonRef: l } = e,
        a = t ? x.ArrowLargeUpIcon : p.ArrowLargeDownIcon,
        i = (0, j.q)((0, b.wR)().theme);
    return (0, n.jsxs)(d.D, {
        innerRef: l,
        className: s()(P.lX, { [P._k]: i }),
        "aria-expanded": t,
        onClick: r,
        children: [
            (0, n.jsx)("span", {
                className: P.Mu,
                children: (0, n.jsx)(a, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, n.jsx)(f.E, { variant: "body-sm/medium", color: "none", children: R(t) }),
        ],
    });
}
function L(e) {
    let {
            title: t,
            count: r,
            projects: a,
            guildId: i,
            view: o,
            columns: d,
            collapsible: c = !0,
            hideOwner: u = !1,
        } = e,
        [m, f] = l.useState(!1),
        h = l.useRef(null),
        g = l.useRef(null),
        v = l.useRef(null),
        x = l.useCallback((e) => (0, n.jsx)(A.S, { project: e, guildId: i }), [i]),
        p = l.useCallback((e, t) => (0, A.V)(e, t, i), [i]),
        j = "grid" === o ? 2 * d : 5,
        b = c && a.length > j,
        y = b && !m,
        C = y ? a.slice(0, j) : a;
    if (
        (l.useLayoutEffect(() => {
            let e = v.current;
            ((v.current = null),
                "toggle" === e
                    ? g.current?.focus()
                    : "firstRevealed" === e &&
                      h.current?.children[j]?.querySelector('[role="button"], button')?.focus());
        }, [m, j]),
        0 === a.length)
    )
        return null;
    let I = () => {
            ((v.current = m ? "toggle" : "firstRevealed"), f((e) => !e));
        },
        R = (0, S.o)(d);
    return (0, n.jsx)(N.A, {
        title: t,
        count: r,
        children: (0, n.jsxs)("div", {
            className: s()(P.rf, { [P.rd]: "list" === o }),
            children: [
                (0, n.jsx)(w.A, {
                    listRef: h,
                    view: o,
                    className: "grid" === o ? R : void 0,
                    projects: C,
                    onSelect: k,
                    renderProjectActions: x,
                    onProjectContextMenu: p,
                    hideOwner: u,
                    wide: !0,
                }),
                b
                    ? y && "grid" === o
                        ? (0, n.jsxs)("div", {
                              className: P.se,
                              children: [
                                  (0, n.jsx)("div", {
                                      className: P.Gj,
                                      "aria-hidden": !0,
                                      children: (0, n.jsx)(w.A, {
                                          view: "grid",
                                          className: R,
                                          projects: a.slice(j, j + d),
                                          hideOwner: u,
                                      }),
                                  }),
                                  (0, n.jsx)("div", {
                                      className: P.WA,
                                      children: (0, n.jsx)(E, { expanded: !1, onClick: I, buttonRef: g }),
                                  }),
                              ],
                          })
                        : "list" === o
                          ? (0, n.jsx)(O, { expanded: m, onClick: I, buttonRef: g })
                          : (0, n.jsx)("div", {
                                className: P.B2,
                                children: (0, n.jsx)(E, { expanded: m, onClick: I, buttonRef: g }),
                            })
                    : null,
            ],
        }),
    });
}
var _ = r(506774),
    G = r(287809);
let T = "conjureHomeProjectViews",
    D = "grid";
function M(e, t) {
    if (null == e) return D;
    let r = _.w.get(T)?.[e]?.[t ?? "@me"];
    return "list" === r || "grid" === r ? r : D;
}
var U = r(879330);
function H(e) {
    let { icon: t, label: r, pressed: l, onClick: a } = e;
    return (0, n.jsx)(o.m, {
        text: r,
        ariaHidden: !0,
        children: (0, n.jsx)(d.D, {
            className: s()(U.CU, { [U.wQ]: l }),
            "aria-label": r,
            "aria-pressed": l,
            onClick: a,
            children: (0, n.jsx)(t, { size: "refresh_sm", color: "currentColor" }),
        }),
    });
}
function F(e) {
    let { view: t, onChange: r } = e;
    return (0, n.jsxs)("div", {
        className: U.MH,
        role: "group",
        "aria-label": I.intl.string(C.default.nKIWDQ),
        children: [
            (0, n.jsx)(H, {
                icon: c.GridSquareIcon,
                label: I.intl.string(C.default.jHWBqa),
                pressed: "grid" === t,
                onClick: () => r("grid"),
            }),
            (0, n.jsx)(H, {
                icon: u.ListViewIcon,
                label: I.intl.string(C.default.iGLR7p),
                pressed: "list" === t,
                onClick: () => r("list"),
            }),
        ],
    });
}
let z = [];
function q(e) {
    let { guildId: t, participating: r, shared: a = z, columns: o, hideOwner: d = !1, className: c } = e,
        [u, x] = l.useState(""),
        [p, j] = (function (e) {
            let t = (0, i.bG)([G.default], () => G.default.getCurrentUser()?.id),
                [r, n] = l.useState(() => M(t, e)),
                [a, s] = l.useState({ userId: t, guildId: e });
            return (
                (a.userId !== t || a.guildId !== e) && (s({ userId: t, guildId: e }), n(M(t, e))),
                [
                    r,
                    l.useCallback(
                        (r) => {
                            let l;
                            (n(r),
                                null != t &&
                                    ((l = _.w.get(T) ?? {}), _.w.set(T, { ...l, [t]: { ...l[t], [e ?? "@me"]: r } })));
                        },
                        [t, e],
                    ),
                ]
            );
        })(t),
        b = (0, i.bG)([h.A], () => (null != t ? h.A.getGuild(t)?.name : void 0), [t]),
        y = "" !== u.trim(),
        A = l.useMemo(() => (y ? (0, g.Z)([...r, ...a], u) : []), [y, r, a, u]);
    return (0, n.jsxs)("div", {
        className: s()(U.dt, c, { [U.Dq]: "list" === p }),
        children: [
            (0, n.jsxs)("div", {
                className: U.KE,
                children: [
                    (0, n.jsx)("div", {
                        className: U.$P,
                        children: (0, n.jsx)(m.I, {
                            query: u,
                            onChange: x,
                            onClear: () => x(""),
                            size: "md",
                            placeholder: I.intl.string(C.default["2y8sUh"]),
                            "aria-label": I.intl.string(C.default["3o+t2r"]),
                        }),
                    }),
                    (0, n.jsx)(F, { view: p, onChange: j }),
                ],
            }),
            (0, n.jsx)("div", {
                className: U.V0,
                children: y
                    ? A.length > 0
                        ? (0, n.jsx)(L, {
                              title: I.intl.string(C.default.wzcPrM),
                              count: A.length,
                              projects: A,
                              guildId: t,
                              view: p,
                              columns: o,
                              collapsible: !1,
                              hideOwner: d,
                          })
                        : (0, n.jsx)(f.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              className: U.kc,
                              children: I.intl.string(C.default.X37fkR),
                          })
                    : (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)(L, {
                                  title: (0, v.x)(t, b),
                                  count: r.length,
                                  projects: r,
                                  guildId: t,
                                  view: p,
                                  columns: o,
                                  hideOwner: d,
                              }),
                              r.length > 0 && a.length > 0
                                  ? (0, n.jsx)("div", {
                                        className: s()(U.yF, { [U.EC]: "list" === p }),
                                        "aria-hidden": !0,
                                    })
                                  : null,
                              (0, n.jsx)(L, {
                                  title: I.intl.string(C.default["0A2hXa"]),
                                  count: a.length,
                                  projects: a,
                                  guildId: t,
                                  view: p,
                                  columns: o,
                              }),
                          ],
                      }),
            }),
        ],
    });
}
