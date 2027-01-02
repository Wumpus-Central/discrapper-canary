n.d(l, { A: () => ee });
var s = n(477900),
    r = n(582128),
    t = n(503698),
    i = n.n(t),
    a = n(855986),
    c = n(406810),
    o = n(950305),
    d = n(177953),
    u = n(404778),
    j = n(682163),
    h = n(71393),
    p = n(900797),
    x = n(847374),
    m = n(939249),
    f = n(834730),
    g = n(215380),
    v = n(146587),
    C = n(5127);
function y(e) {
    let { expanded: l, onClick: n } = e,
        r = l ? p.ChevronSmallUpIcon : x.ChevronSmallDownIcon;
    return (0, s.jsxs)(m.D, {
        className: i()(C.ap, C.jP),
        "aria-expanded": l,
        onClick: n,
        children: [
            (0, s.jsx)("span", { className: C.DW, children: (0, s.jsx)(r, { size: "sm", color: "currentColor" }) }),
            (0, s.jsx)(f.E, {
                variant: "body-md/medium",
                color: "none",
                children: v.intl.string(l ? g.default["ErYwU+"] : g.default.RnfkKs),
            }),
        ],
    });
}
var N = n(459501);
function w(e) {
    let { projects: l, pageSize: n, ...t } = e,
        { selectedProjectId: i } = t,
        {
            visibleItems: a,
            listRef: c,
            showAll: o,
        } = (function (e) {
            let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8,
                n = arguments.length > 2 ? arguments[2] : void 0,
                [s, t] = r.useState(!1),
                i = r.useRef(null),
                a = r.useRef(null);
            r.useLayoutEffect(() => {
                if (null == a.current) return;
                let e = i.current?.children[a.current]?.querySelector('[role="button"], button');
                if (((a.current = null), null == e)) return;
                e.focus();
                let l = requestAnimationFrame(() => {
                    e.isConnected && e.focus();
                });
                return () => cancelAnimationFrame(l);
            }, [s]);
            let c = null != n && e.slice(l).some(n);
            return s || c || e.length <= l
                ? { visibleItems: e, listRef: i, showAll: null }
                : {
                      visibleItems: e.slice(0, l),
                      listRef: i,
                      showAll: () => {
                          ((a.current = l), t(!0));
                      },
                  };
        })(
            l,
            n,
            r.useMemo(() => (null != i ? (e) => e.id === i : void 0), [i]),
        );
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(N.A, { listRef: c, projects: a, ...t }),
            null != o ? (0, s.jsx)(y, { expanded: !1, onClick: o }) : null,
        ],
    });
}
var S = n(602991),
    A = n(260498),
    I = n(313537);
let b = "collaborating";
var P = n(320448),
    k = n(738601),
    E = n(73153);
let O = { collapsedByKey: {} },
    R = O;
class G extends a.Ay.PersistedStore {
    static displayName = "ConjureProjectGroupsCollapseStore";
    static persistKey = "ConjureProjectGroupsCollapse";
    initialize(e) {
        R = e ?? O;
    }
    getState() {
        return R;
    }
    isCollapsed(e) {
        return R.collapsedByKey[e] ?? e === b;
    }
}
let _ = new G(E.h, {
    CONJURE_PROJECT_GROUP_COLLAPSE_SET: function (e) {
        let { key: l, collapsed: n } = e;
        return R.collapsedByKey[l] !== n && ((R = { collapsedByKey: { ...R.collapsedByKey, [l]: n } }), !0);
    },
});
var K = n(140735),
    z = n(289873),
    D = n(840091);
function L(e) {
    let { activity: l, className: n } = e;
    return "working" === l
        ? (0, s.jsx)("span", {
              className: i()(D.qS, n),
              "aria-hidden": !0,
              children: (0, s.jsx)(z.y, { type: z.t.SPINNING_CIRCLE_SIMPLE, className: D.u1, itemClassName: D.pu }),
          })
        : (0, s.jsx)("span", { className: i()(D.qS, D.Zm, n), "aria-hidden": !0 });
}
var M = n(402304);
let F = { working: g.default["Y8pS+n"], unread: g.default["N+3Pzk"] };
function J(e) {
    let { activity: l, className: n } = e;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)("span", { className: i()(M.a, n), children: (0, s.jsx)(L, { activity: l }) }),
            (0, s.jsx)(K.A, { children: v.intl.string(F[l]) }),
        ],
    });
}
var U = n(891594);
function q(e) {
    let { groupKey: l, title: n, icon: t, projects: i, forceExpanded: c, peek: o, className: d, children: u } = e,
        { collapsed: j, toggle: h } = (function (e, l) {
            let n = (0, a.bG)([_], () => _.isCollapsed(e)),
                [s, t] = r.useState(!1);
            s && !l && t(!1);
            let i = n && (!l || s),
                c = r.useCallback(() => {
                    (E.h.dispatch({ type: "CONJURE_PROJECT_GROUP_COLLAPSE_SET", key: e, collapsed: !i }), l && t(!0));
                }, [e, i, l]);
            return { collapsed: i, toggle: c };
        })(l, c),
        p = (0, a.bG)(
            k.Nl,
            () => {
                let e = null;
                for (let l of i) {
                    let n = (0, k.AK)(l.id);
                    if ("working" === n) return "working";
                    "unread" === n && (e = "unread");
                }
                return e;
            },
            [i],
        ),
        g = r.useId(),
        v = j ? P.ChevronSmallRightIcon : x.ChevronSmallDownIcon;
    return (0, s.jsxs)("section", {
        "aria-label": n,
        className: d,
        children: [
            (0, s.jsxs)("div", {
                className: U.wx,
                children: [
                    (0, s.jsx)("div", {
                        role: "heading",
                        "aria-level": 3,
                        className: U.R_,
                        children: (0, s.jsxs)(m.D, {
                            className: U.L$,
                            "aria-expanded": !j,
                            "aria-controls": g,
                            onClick: h,
                            children: [
                                t,
                                (0, s.jsx)(f.E, {
                                    variant: "body-sm/medium",
                                    color: "none",
                                    lineClamp: 1,
                                    className: U.DD,
                                    children: n,
                                }),
                                (0, s.jsx)(v, { size: "xs", color: "currentColor", className: U.Zu }),
                            ],
                        }),
                    }),
                    j && null != p ? (0, s.jsx)(J, { activity: p, className: U.Zu }) : null,
                ],
            }),
            (0, s.jsx)("div", { id: g, hidden: j && null == o, className: U.rf, children: j ? o : u }),
        ],
    });
}
function B(e) {
    let { title: l, icon: n, children: r } = e;
    return (0, s.jsxs)("section", {
        "aria-label": l,
        children: [
            (0, s.jsx)("div", {
                className: U.wx,
                children: (0, s.jsxs)("div", {
                    role: "heading",
                    "aria-level": 3,
                    className: i()(U.R_, U.Pf),
                    children: [
                        n,
                        (0, s.jsx)(f.E, {
                            variant: "body-sm/medium",
                            color: "none",
                            lineClamp: 1,
                            className: U.DD,
                            children: l,
                        }),
                    ],
                }),
            }),
            (0, s.jsx)("div", { className: U.rf, children: r }),
        ],
    });
}
var V = n(43990),
    T = n(233470),
    Z = n(730731);
function W(e) {
    let { hasProjects: l, searchEmptyClassName: n } = e,
        r = (0, a.bG)([A.Ay], () => A.Ay.getOwnedProjectsFetchState());
    return l
        ? (0, s.jsx)(f.E, {
              variant: "body-sm/normal",
              color: "text-subtle",
              className: n,
              children: v.intl.string(g.default.X37fkR),
          })
        : "error" === r
          ? (0, s.jsxs)("div", {
                className: Z.w,
                children: [
                    (0, s.jsx)(f.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: v.intl.string(g.default.DJAPMO),
                    }),
                    (0, s.jsx)(V.$, {
                        variant: "secondary",
                        size: "sm",
                        text: v.intl.string(g.default["WFJ/vb"]),
                        onClick: () => (0, T.listMyProjects)(),
                    }),
                ],
            })
          : "success" !== r
            ? (0, s.jsx)("div", { className: Z.w, children: (0, s.jsx)(z.y, {}) })
            : null;
}
var Y = n(971197),
    $ = n(146619);
function X(e, l) {
    return r.useMemo(() => {
        if (null == l) return null;
        let n = e.find((e) => e.id === l);
        return null != n ? [n] : null;
    }, [e, l]);
}
function H(e) {
    let {
            projects: l,
            groupGuildId: n,
            selectedProjectId: t,
            listNavigatorId: i,
            hideOwner: a,
            showServer: c,
            capped: o = !0,
            onSelectProject: d,
        } = e,
        u = r.useCallback((e) => d(e, n), [d, n]),
        j = r.useCallback((e) => (0, s.jsx)(S.S, { project: e, guildId: n ?? (0, I.fL)(e) }), [n]),
        h = r.useCallback((e, l) => (0, S.V)(e, l, n ?? (0, I.fL)(l)), [n]);
    return o
        ? (0, s.jsx)(w, {
              projects: l,
              selectedProjectId: t,
              onSelect: u,
              renderProjectActions: j,
              onProjectContextMenu: h,
              hideOwner: a,
              showServer: c,
              pageSize: 5,
              listNavigatorId: i,
              wide: !0,
          })
        : (0, s.jsx)(N.A, {
              projects: l,
              selectedProjectId: t,
              onSelect: u,
              renderProjectActions: j,
              onProjectContextMenu: h,
              hideOwner: a,
              showServer: c,
              listNavigatorId: i,
              wide: !0,
          });
}
function Q(e) {
    let { guildId: l, projects: n, forceExpanded: r, ...t } = e,
        i = (0, a.bG)([h.A], () => h.A.getGuild(l)),
        c = (0, Y.V)(),
        o = X(n, t.selectedProjectId);
    return (0, s.jsx)(q, {
        groupKey: l,
        title: i?.name ?? v.intl.string(g.default["6bhivN"]),
        icon:
            null != i
                ? (0, s.jsx)(j.Ay, { guild: i, size: j.Ay.Sizes.MINI, active: !0, className: $.Kk, "aria-hidden": !0 })
                : void 0,
        projects: n,
        forceExpanded: r,
        peek: null != o ? (0, s.jsx)(H, { ...t, projects: o, groupGuildId: l, hideOwner: c, capped: !1 }) : void 0,
        children: (0, s.jsx)(H, { ...t, projects: n, groupGuildId: l, hideOwner: c }),
    });
}
function ee(e) {
    let {
            groups: l,
            query: n,
            selectedProjectId: r,
            listNavigatorId: t,
            onSelectProject: j,
            showEmptySearchWhenNoProjects: h = !1,
            showServerDivider: p = !1,
            className: x,
            dividerClassName: m,
            searchEmptyClassName: f,
        } = e,
        C = (0, a.bG)([A.Ay], () => "success" === A.Ay.getOwnedProjectsFetchState()),
        y = (0, Y.V)(),
        N = "" !== n.trim(),
        { active: w, personal: S, collaborating: I, servers: P, hasProjects: k } = l,
        E = X(S, r),
        O = X(I, r);
    if (0 === w.length && 0 === S.length && 0 === I.length && 0 === P.length)
        return (0, s.jsx)(W, { hasProjects: k || (h && N && C), searchEmptyClassName: f });
    let R = { selectedProjectId: r, listNavigatorId: t, onSelectProject: j },
        G = S.length > 0 || I.length > 0;
    return (0, s.jsxs)("div", {
        className: i()($.V0, x),
        children: [
            w.length > 0
                ? (0, s.jsx)(B, {
                      title: v.intl.string(g.default.iKycVJ),
                      icon: (0, s.jsx)("span", {
                          className: $.iA,
                          children: (0, s.jsx)(c.ClockIcon, { size: "xs", color: "currentColor" }),
                      }),
                      children: (0, s.jsx)(H, { ...R, projects: w, hideOwner: y, showServer: !0 }),
                  })
                : null,
            S.length > 0
                ? (0, s.jsx)(q, {
                      groupKey: "personal",
                      title: v.intl.string(g.default.w9wAEy),
                      icon: (0, s.jsx)("span", {
                          className: $.iA,
                          children: (0, s.jsx)(o.UserIcon, { size: "xs", color: "currentColor" }),
                      }),
                      projects: S,
                      forceExpanded: N,
                      peek: null != E ? (0, s.jsx)(H, { ...R, projects: E, hideOwner: !0, capped: !1 }) : void 0,
                      children: (0, s.jsx)(H, { ...R, projects: S, hideOwner: !0 }),
                  })
                : null,
            I.length > 0
                ? (0, s.jsx)(q, {
                      groupKey: b,
                      title: v.intl.string(g.default.dOfCq0),
                      icon: (0, s.jsx)("span", {
                          className: $.iA,
                          children: (0, s.jsx)(d.GroupIcon, { size: "xs", color: "currentColor" }),
                      }),
                      projects: I,
                      forceExpanded: N,
                      peek: null != O ? (0, s.jsx)(H, { ...R, projects: O, hideOwner: !1, capped: !1 }) : void 0,
                      children: (0, s.jsx)(H, { ...R, projects: I, hideOwner: !1 }),
                  })
                : null,
            p && G && P.length > 0 ? (0, s.jsx)(u.c, { className: m }) : null,
            P.map((e) =>
                (0, s.jsx)(Q, { ...R, guildId: e.guildId, projects: e.projects, forceExpanded: N }, e.guildId),
            ),
        ],
    });
}
