r.d(t, { A: () => q });
var n = r(477900),
    l = r(582128),
    a = r(503698),
    s = r.n(a),
    i = r(866665),
    o = r(939249),
    d = r(481901),
    c = r(115723),
    u = r(683438),
    m = r(834730),
    h = r(218866),
    f = r(763175),
    g = r(51620),
    v = r(366010),
    x = r(38021),
    p = r(381991),
    j = r(602991),
    b = r(784673),
    y = r(655819),
    N = r(322303),
    w = r(258576),
    A = r(146587),
    S = r(443884);
function C(e) {
    (0, p.A)(e.id, "home");
}
function I(e) {
    return A.intl.string(e ? w.default.K9LBt7 : w.default.RnfkKs);
}
function k(e) {
    let { expanded: t, onClick: r, buttonRef: l } = e,
        a = t ? f.ArrowLargeUpIcon : g.ArrowLargeDownIcon;
    return (0, n.jsxs)(o.D, {
        innerRef: l,
        className: S.Ps,
        "aria-expanded": t,
        onClick: r,
        children: [
            (0, n.jsx)("span", {
                className: S.O3,
                children: (0, n.jsx)(a, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, n.jsx)(m.E, { variant: "body-sm/medium", color: "text-default", children: I(t) }),
        ],
    });
}
function P(e) {
    let { expanded: t, onClick: r, buttonRef: l } = e,
        a = t ? f.ArrowLargeUpIcon : g.ArrowLargeDownIcon,
        i = (0, v.q)((0, x.wR)().theme);
    return (0, n.jsxs)(o.D, {
        innerRef: l,
        className: s()(S.lX, { [S._k]: i }),
        "aria-expanded": t,
        onClick: r,
        children: [
            (0, n.jsx)("span", {
                className: S.Mu,
                children: (0, n.jsx)(a, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, n.jsx)(m.E, { variant: "body-sm/medium", color: "none", children: I(t) }),
        ],
    });
}
function R(e) {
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
        [m, h] = l.useState(!1),
        f = l.useRef(null),
        g = l.useRef(null),
        v = l.useRef(null),
        x = l.useCallback((e) => (0, n.jsx)(j.S, { project: e, guildId: i }), [i]),
        p = l.useCallback((e, t) => (0, j.V)(e, t, i), [i]),
        w = "grid" === o ? 2 * d : 5,
        A = c && a.length > w,
        I = A && !m,
        R = I ? a.slice(0, w) : a;
    if (
        (l.useLayoutEffect(() => {
            let e = v.current;
            ((v.current = null),
                "toggle" === e
                    ? g.current?.focus()
                    : "firstRevealed" === e &&
                      f.current?.children[w]?.querySelector('[role="button"], button')?.focus());
        }, [m, w]),
        0 === a.length)
    )
        return null;
    let E = () => {
            ((v.current = m ? "toggle" : "firstRevealed"), h((e) => !e));
        },
        O = (0, N.o)(d);
    return (0, n.jsx)(y.A, {
        title: t,
        count: r,
        children: (0, n.jsxs)("div", {
            className: s()(S.rf, { [S.rd]: "list" === o }),
            children: [
                (0, n.jsx)(b.A, {
                    listRef: f,
                    view: o,
                    className: "grid" === o ? O : void 0,
                    projects: R,
                    onSelect: C,
                    renderProjectActions: x,
                    onProjectContextMenu: p,
                    hideOwner: u,
                    wide: !0,
                }),
                A
                    ? I && "grid" === o
                        ? (0, n.jsxs)("div", {
                              className: S.se,
                              children: [
                                  (0, n.jsx)("div", {
                                      className: S.Gj,
                                      "aria-hidden": !0,
                                      children: (0, n.jsx)(b.A, {
                                          view: "grid",
                                          className: O,
                                          projects: a.slice(w, w + d),
                                          hideOwner: u,
                                      }),
                                  }),
                                  (0, n.jsx)("div", {
                                      className: S.WA,
                                      children: (0, n.jsx)(k, { expanded: !1, onClick: E, buttonRef: g }),
                                  }),
                              ],
                          })
                        : "list" === o
                          ? (0, n.jsx)(P, { expanded: m, onClick: E, buttonRef: g })
                          : (0, n.jsx)("div", {
                                className: S.B2,
                                children: (0, n.jsx)(k, { expanded: m, onClick: E, buttonRef: g }),
                            })
                    : null,
            ],
        }),
    });
}
var E = r(855986),
    O = r(506774),
    D = r(287809);
let H = "conjureHomeProjectViews",
    L = "grid";
function _(e, t) {
    if (null == e) return L;
    let r = O.w.get(H)?.[e]?.[t ?? "@me"];
    return "list" === r || "grid" === r ? r : L;
}
var M = r(879330);
function T(e) {
    let { icon: t, label: r, pressed: l, onClick: a } = e;
    return (0, n.jsx)(i.m, {
        text: r,
        ariaHidden: !0,
        children: (0, n.jsx)(o.D, {
            className: s()(M.CU, { [M.wQ]: l }),
            "aria-label": r,
            "aria-pressed": l,
            onClick: a,
            children: (0, n.jsx)(t, { size: "refresh_sm", color: "currentColor" }),
        }),
    });
}
function z(e) {
    let { view: t, onChange: r } = e;
    return (0, n.jsxs)("div", {
        className: M.MH,
        role: "group",
        "aria-label": A.intl.string(w.default.nKIWDQ),
        children: [
            (0, n.jsx)(T, {
                icon: d.GridSquareIcon,
                label: A.intl.string(w.default.jHWBqa),
                pressed: "grid" === t,
                onClick: () => r("grid"),
            }),
            (0, n.jsx)(T, {
                icon: c.ListViewIcon,
                label: A.intl.string(w.default.iGLR7p),
                pressed: "list" === t,
                onClick: () => r("list"),
            }),
        ],
    });
}
let F = [];
function q(e) {
    let { guildId: t, participating: r, shared: a = F, columns: i, hideOwner: o = !1, className: d } = e,
        [c, f] = l.useState(""),
        [g, v] = (function (e) {
            let t = (0, E.bG)([D.default], () => D.default.getCurrentUser()?.id),
                [r, n] = l.useState(() => _(t, e)),
                [a, s] = l.useState({ userId: t, guildId: e });
            return (
                (a.userId !== t || a.guildId !== e) && (s({ userId: t, guildId: e }), n(_(t, e))),
                [
                    r,
                    l.useCallback(
                        (r) => {
                            let l;
                            (n(r),
                                null != t &&
                                    ((l = O.w.get(H) ?? {}), O.w.set(H, { ...l, [t]: { ...l[t], [e ?? "@me"]: r } })));
                        },
                        [t, e],
                    ),
                ]
            );
        })(t),
        x = "" !== c.trim(),
        p = l.useMemo(() => (x ? (0, h.Z)([...r, ...a], c) : []), [x, r, a, c]);
    return (0, n.jsxs)("div", {
        className: s()(M.dt, d, { [M.Dq]: "list" === g }),
        children: [
            (0, n.jsxs)("div", {
                className: M.KE,
                children: [
                    (0, n.jsx)("div", {
                        className: M.$P,
                        children: (0, n.jsx)(u.I, {
                            query: c,
                            onChange: f,
                            onClear: () => f(""),
                            size: "md",
                            placeholder: A.intl.string(w.default["2y8sUh"]),
                            "aria-label": A.intl.string(w.default["3o+t2r"]),
                        }),
                    }),
                    (0, n.jsx)(z, { view: g, onChange: v }),
                ],
            }),
            (0, n.jsx)("div", {
                className: M.V0,
                children: x
                    ? p.length > 0
                        ? (0, n.jsx)(R, {
                              title: A.intl.string(w.default.wzcPrM),
                              count: p.length,
                              projects: p,
                              guildId: t,
                              view: g,
                              columns: i,
                              collapsible: !1,
                              hideOwner: o,
                          })
                        : (0, n.jsx)(m.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              className: M.kc,
                              children: A.intl.string(w.default.X37fkR),
                          })
                    : (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)(R, {
                                  title: A.intl.string(w.default.edgGBJ),
                                  count: r.length,
                                  projects: r,
                                  guildId: t,
                                  view: g,
                                  columns: i,
                                  hideOwner: o,
                              }),
                              r.length > 0 && a.length > 0
                                  ? (0, n.jsx)("div", {
                                        className: s()(M.yF, { [M.EC]: "list" === g }),
                                        "aria-hidden": !0,
                                    })
                                  : null,
                              (0, n.jsx)(R, {
                                  title: A.intl.string(w.default["0A2hXa"]),
                                  count: a.length,
                                  projects: a,
                                  guildId: t,
                                  view: g,
                                  columns: i,
                              }),
                          ],
                      }),
            }),
        ],
    });
}
