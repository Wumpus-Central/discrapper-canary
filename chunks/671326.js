s.d(t, { A: () => X });
var r = s(477900),
    l = s(582128),
    i = s(503698),
    n = s.n(i),
    a = s(855986),
    d = s(866665),
    o = s(939249),
    u = s(481901),
    c = s(115723),
    g = s(683438),
    f = s(834730),
    m = s(71393),
    h = s(218866),
    x = s(631631),
    p = s(763175),
    v = s(51620),
    j = s(366010),
    b = s(38021),
    y = s(381991),
    A = s(602991),
    S = s(784673),
    N = s(655819),
    P = s(322303),
    w = s(258576),
    C = s(146587),
    k = s(443884);
function I(e) {
    (0, y.A)(e.id, "home");
}
function R(e) {
    return C.intl.string(e ? w.default.K9LBt7 : w.default.RnfkKs);
}
function E(e) {
    let { expanded: t, onClick: s, buttonRef: l } = e,
        i = t ? p.ArrowLargeUpIcon : v.ArrowLargeDownIcon;
    return (0, r.jsxs)(o.D, {
        innerRef: l,
        className: k.Ps,
        "aria-expanded": t,
        onClick: s,
        children: [
            (0, r.jsx)("span", {
                className: k.O3,
                children: (0, r.jsx)(i, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, r.jsx)(f.E, { variant: "body-sm/medium", color: "text-default", children: R(t) }),
        ],
    });
}
function D(e) {
    let { expanded: t, onClick: s, buttonRef: l } = e,
        i = t ? p.ArrowLargeUpIcon : v.ArrowLargeDownIcon,
        a = (0, j.q)((0, b.wR)().theme);
    return (0, r.jsxs)(o.D, {
        innerRef: l,
        className: n()(k.lX, { [k._k]: a }),
        "aria-expanded": t,
        onClick: s,
        children: [
            (0, r.jsx)("span", {
                className: k.Mu,
                children: (0, r.jsx)(i, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, r.jsx)(f.E, { variant: "body-sm/medium", color: "none", children: R(t) }),
        ],
    });
}
function _(e) {
    let {
            title: t,
            count: s,
            projects: i,
            guildId: a,
            view: d,
            columns: o,
            collapsible: u = !0,
            hideOwner: c = !1,
        } = e,
        [g, f] = l.useState(!1),
        m = l.useRef(null),
        h = l.useRef(null),
        x = l.useRef(null),
        p = l.useCallback((e) => (0, r.jsx)(A.S, { project: e, guildId: a }), [a]),
        v = l.useCallback((e, t) => (0, A.V)(e, t, a), [a]),
        j = "grid" === d ? 2 * o : 5,
        b = u && i.length > j,
        y = b && !g,
        w = y ? i.slice(0, j) : i;
    if (
        (l.useLayoutEffect(() => {
            let e = x.current;
            ((x.current = null),
                "toggle" === e
                    ? h.current?.focus()
                    : "firstRevealed" === e &&
                      m.current?.children[j]?.querySelector('[role="button"], button')?.focus());
        }, [g, j]),
        0 === i.length)
    )
        return null;
    let C = () => {
            ((x.current = g ? "toggle" : "firstRevealed"), f((e) => !e));
        },
        R = (0, P.o)(o);
    return (0, r.jsx)(N.A, {
        title: t,
        count: s,
        children: (0, r.jsxs)("div", {
            className: n()(k.rf, { [k.rd]: "list" === d }),
            children: [
                (0, r.jsx)(S.A, {
                    listRef: m,
                    view: d,
                    className: "grid" === d ? R : void 0,
                    projects: w,
                    onSelect: I,
                    renderProjectActions: p,
                    onProjectContextMenu: v,
                    hideOwner: c,
                    wide: !0,
                }),
                b
                    ? y && "grid" === d
                        ? (0, r.jsxs)("div", {
                              className: k.se,
                              children: [
                                  (0, r.jsx)("div", {
                                      className: k.Gj,
                                      "aria-hidden": !0,
                                      children: (0, r.jsx)(S.A, {
                                          view: "grid",
                                          className: R,
                                          projects: i.slice(j, j + o),
                                          hideOwner: c,
                                      }),
                                  }),
                                  (0, r.jsx)("div", {
                                      className: k.WA,
                                      children: (0, r.jsx)(E, { expanded: !1, onClick: C, buttonRef: h }),
                                  }),
                              ],
                          })
                        : "list" === d
                          ? (0, r.jsx)(D, { expanded: g, onClick: C, buttonRef: h })
                          : (0, r.jsx)("div", {
                                className: k.B2,
                                children: (0, r.jsx)(E, { expanded: g, onClick: C, buttonRef: h }),
                            })
                    : null,
            ],
        }),
    });
}
var O = s(506774),
    G = s(287809);
let M = "conjureHomeProjectViews",
    q = "grid";
function H(e, t) {
    if (null == e) return q;
    let s = O.w.get(M)?.[e]?.[t ?? "@me"];
    return "list" === s || "grid" === s ? s : q;
}
var L = s(879330);
function z(e) {
    let { icon: t, label: s, pressed: l, onClick: i } = e;
    return (0, r.jsx)(d.m, {
        text: s,
        ariaHidden: !0,
        children: (0, r.jsx)(o.D, {
            className: n()(L.CU, { [L.wQ]: l }),
            "aria-label": s,
            "aria-pressed": l,
            onClick: i,
            children: (0, r.jsx)(t, { size: "refresh_sm", color: "currentColor" }),
        }),
    });
}
function B(e) {
    let { view: t, onChange: s } = e;
    return (0, r.jsxs)("div", {
        className: L.MH,
        role: "group",
        "aria-label": C.intl.string(w.default.nKIWDQ),
        children: [
            (0, r.jsx)(z, {
                icon: u.GridSquareIcon,
                label: C.intl.string(w.default.jHWBqa),
                pressed: "grid" === t,
                onClick: () => s("grid"),
            }),
            (0, r.jsx)(z, {
                icon: c.ListViewIcon,
                label: C.intl.string(w.default.iGLR7p),
                pressed: "list" === t,
                onClick: () => s("list"),
            }),
        ],
    });
}
let U = [];
function X(e) {
    let { guildId: t, participating: s, shared: i = U, columns: d, hideOwner: o = !1, className: u } = e,
        [c, p] = l.useState(""),
        [v, j] = (function (e) {
            let t = (0, a.bG)([G.default], () => G.default.getCurrentUser()?.id),
                [s, r] = l.useState(() => H(t, e)),
                [i, n] = l.useState({ userId: t, guildId: e });
            return (
                (i.userId !== t || i.guildId !== e) && (n({ userId: t, guildId: e }), r(H(t, e))),
                [
                    s,
                    l.useCallback(
                        (s) => {
                            let l;
                            (r(s),
                                null != t &&
                                    ((l = O.w.get(M) ?? {}), O.w.set(M, { ...l, [t]: { ...l[t], [e ?? "@me"]: s } })));
                        },
                        [t, e],
                    ),
                ]
            );
        })(t),
        b = (0, a.bG)([m.A], () => (null != t ? m.A.getGuild(t)?.name : void 0), [t]),
        y = "" !== c.trim(),
        A = l.useMemo(() => (y ? (0, h.Z)([...s, ...i], c) : []), [y, s, i, c]);
    return (0, r.jsxs)("div", {
        className: n()(L.dt, u, { [L.Dq]: "list" === v }),
        children: [
            (0, r.jsxs)("div", {
                className: L.KE,
                children: [
                    (0, r.jsx)("div", {
                        className: L.$P,
                        children: (0, r.jsx)(g.I, {
                            query: c,
                            onChange: p,
                            onClear: () => p(""),
                            size: "md",
                            placeholder: C.intl.string(w.default["2y8sUh"]),
                            "aria-label": C.intl.string(w.default["3o+t2r"]),
                        }),
                    }),
                    (0, r.jsx)(B, { view: v, onChange: j }),
                ],
            }),
            (0, r.jsx)("div", {
                className: L.V0,
                children: y
                    ? A.length > 0
                        ? (0, r.jsx)(_, {
                              title: C.intl.string(w.default.wzcPrM),
                              count: A.length,
                              projects: A,
                              guildId: t,
                              view: v,
                              columns: d,
                              collapsible: !1,
                              hideOwner: o,
                          })
                        : (0, r.jsx)(f.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              className: L.kc,
                              children: C.intl.string(w.default.X37fkR),
                          })
                    : (0, r.jsxs)(r.Fragment, {
                          children: [
                              (0, r.jsx)(_, {
                                  title: (0, x.x)(t, b),
                                  count: s.length,
                                  projects: s,
                                  guildId: t,
                                  view: v,
                                  columns: d,
                                  hideOwner: o,
                              }),
                              s.length > 0 && i.length > 0
                                  ? (0, r.jsx)("div", {
                                        className: n()(L.yF, { [L.EC]: "list" === v }),
                                        "aria-hidden": !0,
                                    })
                                  : null,
                              (0, r.jsx)(_, {
                                  title: C.intl.string(w.default["0A2hXa"]),
                                  count: i.length,
                                  projects: i,
                                  guildId: t,
                                  view: v,
                                  columns: d,
                              }),
                          ],
                      }),
            }),
        ],
    });
}
