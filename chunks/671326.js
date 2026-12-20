s.d(t, { A: () => J });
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
    m = s(834730),
    f = s(71393),
    h = s(218866),
    p = s(763175),
    x = s(51620),
    v = s(366010),
    j = s(38021),
    b = s(381991),
    y = s(602991),
    N = s(784673),
    S = s(655819),
    A = s(322303),
    w = s(334414),
    P = s(146587),
    C = s(269392),
    k = s(443884);
function I(e) {
    (0, b.A)(e.id, "home");
}
function E(e, t) {
    return e ? P.intl.string(w.default.K9LBt7) : P.intl.formatToPlainString(w.default["3JeZQH"], { count: t });
}
function R(e) {
    let { expanded: t, count: s, onClick: l, buttonRef: i } = e,
        n = t ? p.ArrowLargeUpIcon : x.ArrowLargeDownIcon;
    return (0, r.jsxs)(o.D, {
        innerRef: i,
        className: k.Ps,
        "aria-expanded": t,
        onClick: l,
        children: [
            (0, r.jsx)("span", {
                className: k.O3,
                children: (0, r.jsx)(n, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, r.jsx)(m.E, { variant: "body-sm/medium", color: "text-default", children: E(t, s) }),
        ],
    });
}
function _(e) {
    let { expanded: t, count: s, onClick: l, buttonRef: i } = e,
        a = t ? p.ArrowLargeUpIcon : x.ArrowLargeDownIcon,
        d = (0, v.q)((0, j.wR)().theme);
    return (0, r.jsxs)(o.D, {
        innerRef: i,
        className: n()(k.lX, { [k._k]: d }),
        "aria-expanded": t,
        onClick: l,
        children: [
            (0, r.jsx)("span", {
                className: k.Mu,
                children: (0, r.jsx)(a, { size: "refresh_sm", color: "currentColor" }),
            }),
            (0, r.jsx)(m.E, { variant: "body-sm/medium", color: "none", children: E(t, s) }),
        ],
    });
}
function D(e) {
    let {
            title: t,
            guildName: s,
            projects: i,
            guildId: a,
            view: d,
            columns: o,
            collapsible: u = !0,
            hideOwner: c = !1,
        } = e,
        [g, m] = l.useState(!1),
        f = l.useRef(null),
        h = l.useRef(null),
        p = l.useRef(null),
        x = l.useCallback((e) => (0, r.jsx)(y.S, { project: e, guildId: a }), [a]),
        v = l.useCallback((e, t) => (0, y.V)(e, t, a), [a]),
        j = "grid" === d ? 2 * o : 5,
        b = u && i.length > j,
        w = b && !g,
        P = w ? i.slice(0, j) : i;
    if (
        (l.useLayoutEffect(() => {
            let e = p.current;
            ((p.current = null),
                "toggle" === e
                    ? h.current?.focus()
                    : "firstRevealed" === e &&
                      f.current?.children[j]?.querySelector('[role="button"], button')?.focus());
        }, [g, j]),
        0 === i.length)
    )
        return null;
    let E = () => {
            ((p.current = g ? "toggle" : "firstRevealed"), m((e) => !e));
        },
        D = (0, A.o)(o);
    return (0, r.jsx)(S.A, {
        projectHeader: !0,
        title: t,
        guildName: s,
        count: i.length,
        children: (0, r.jsxs)("div", {
            className: n()(k.rf, { [k.rd]: "list" === d }),
            children: [
                (0, r.jsx)(N.A, {
                    listRef: f,
                    view: d,
                    className: "grid" === d ? D : C.G9,
                    projects: P,
                    onSelect: I,
                    renderProjectActions: x,
                    onProjectContextMenu: v,
                    hideOwner: c,
                    wide: !0,
                }),
                b
                    ? w && "grid" === d
                        ? (0, r.jsxs)("div", {
                              className: k.se,
                              children: [
                                  (0, r.jsx)("div", {
                                      className: k.Gj,
                                      "aria-hidden": !0,
                                      children: (0, r.jsx)(N.A, {
                                          view: "grid",
                                          className: D,
                                          projects: i.slice(j, j + o),
                                          hideOwner: c,
                                      }),
                                  }),
                                  (0, r.jsx)("div", {
                                      className: k.WA,
                                      children: (0, r.jsx)(R, {
                                          expanded: !1,
                                          count: i.length,
                                          onClick: E,
                                          buttonRef: h,
                                      }),
                                  }),
                              ],
                          })
                        : "list" === d
                          ? (0, r.jsx)(_, { expanded: g, count: i.length, onClick: E, buttonRef: h })
                          : (0, r.jsx)("div", {
                                className: k.B2,
                                children: (0, r.jsx)(R, { expanded: g, count: i.length, onClick: E, buttonRef: h }),
                            })
                    : null,
            ],
        }),
    });
}
var O = s(506774),
    H = s(287809);
let M = "conjureHomeProjectViews",
    L = "grid";
function q(e, t) {
    if (null == e) return L;
    let s = O.w.get(M)?.[e]?.[t ?? "@me"];
    return "list" === s || "grid" === s ? s : L;
}
var z = s(879330);
function G(e) {
    let { icon: t, label: s, pressed: l, onClick: i } = e;
    return (0, r.jsx)(d.m, {
        text: s,
        ariaHidden: !0,
        children: (0, r.jsx)(o.D, {
            className: n()(z.CU, { [z.wQ]: l }),
            "aria-label": s,
            "aria-pressed": l,
            onClick: i,
            children: (0, r.jsx)(t, { size: "refresh_sm", color: "currentColor" }),
        }),
    });
}
function X(e) {
    let { view: t, onChange: s } = e;
    return (0, r.jsxs)("div", {
        className: z.MH,
        role: "group",
        "aria-label": P.intl.string(w.default.nKIWDQ),
        children: [
            (0, r.jsx)(G, {
                icon: u.GridSquareIcon,
                label: P.intl.string(w.default.jHWBqa),
                pressed: "grid" === t,
                onClick: () => s("grid"),
            }),
            (0, r.jsx)(G, {
                icon: c.ListViewIcon,
                label: P.intl.string(w.default.iGLR7p),
                pressed: "list" === t,
                onClick: () => s("list"),
            }),
        ],
    });
}
let B = [];
function J(e) {
    let { guildId: t, participating: s, shared: i = B, columns: n, hideOwner: d = !1 } = e,
        [o, u] = l.useState(""),
        [c, p] = (function (e) {
            let t = (0, a.bG)([H.default], () => H.default.getCurrentUser()?.id),
                [s, r] = l.useState(() => q(t, e)),
                [i, n] = l.useState({ userId: t, guildId: e });
            return (
                (i.userId !== t || i.guildId !== e) && (n({ userId: t, guildId: e }), r(q(t, e))),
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
        x = (0, a.bG)([f.A], () => (null != t ? f.A.getGuild(t)?.name : void 0), [t]),
        v = "" !== o.trim(),
        j = l.useMemo(() => (v ? (0, h.Z)([...s, ...i], o) : []), [v, s, i, o]);
    return (0, r.jsxs)("div", {
        className: z.dt,
        children: [
            (0, r.jsxs)("div", {
                className: z.KE,
                children: [
                    (0, r.jsx)("div", {
                        className: z.$P,
                        children: (0, r.jsx)(g.I, {
                            query: o,
                            onChange: u,
                            onClear: () => u(""),
                            size: "sm",
                            placeholder: P.intl.string(w.default["2y8sUh"]),
                            "aria-label": P.intl.string(w.default["3o+t2r"]),
                        }),
                    }),
                    (0, r.jsx)(X, { view: c, onChange: p }),
                ],
            }),
            v
                ? j.length > 0
                    ? (0, r.jsx)(D, {
                          title: P.intl.string(w.default.wzcPrM),
                          projects: j,
                          guildId: t,
                          view: c,
                          columns: n,
                          collapsible: !1,
                          hideOwner: d,
                      })
                    : (0, r.jsx)(m.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          className: z.kc,
                          children: P.intl.string(w.default.X37fkR),
                      })
                : (0, r.jsxs)(r.Fragment, {
                      children: [
                          (0, r.jsx)(D, {
                              title: P.intl.string(null == t ? w.default.w9wAEy : w.default.H1PSOm),
                              guildName: x,
                              projects: s,
                              guildId: t,
                              view: c,
                              columns: n,
                              hideOwner: d,
                          }),
                          (0, r.jsx)(D, {
                              title: P.intl.string(w.default["0A2hXa"]),
                              guildName: x,
                              projects: i,
                              guildId: t,
                              view: c,
                              columns: n,
                          }),
                      ],
                  }),
        ],
    });
}
