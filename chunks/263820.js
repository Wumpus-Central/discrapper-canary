(n.r(l), n.d(l, { default: () => ef }));
var t = n(477900),
    s = n(582128),
    a = n(806163),
    r = n(499466),
    i = n(16619),
    c = n(751841),
    d = n(381991),
    o = n(503698),
    u = n.n(o),
    j = n(855986),
    m = n(534514),
    p = n(866665),
    x = n(408278),
    h = n(366605),
    g = n(95362),
    f = n(683438),
    C = n(939249),
    y = n(152367),
    b = n(834730),
    N = n(525113),
    v = n(95635),
    A = n(258576),
    k = n(792996);
function P(e) {
    let { importing: l, disabled: n = !1, onClick: s } = e,
        a = k.intl.string(A.default.tx8Azx);
    return (0, t.jsx)(p.m, {
        text: a,
        position: "bottom",
        asContainer: !0,
        ariaHidden: !0,
        children: (0, t.jsx)(x.K, {
            icon: v.UploadIcon,
            variant: "icon-only",
            size: "sm",
            "aria-label": a,
            loading: l,
            disabled: n,
            onClick: s,
        }),
    });
}
var E = n(602991),
    I = n(328981);
function S() {
    return (0, t.jsxs)("div", {
        className: I.p,
        children: [
            (0, t.jsx)(y.MagicWandIcon, { size: "md", color: "var(--icon-muted)", "aria-hidden": !0 }),
            (0, t.jsx)(b.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: k.intl.string(A.default["j3/Aai"]),
            }),
        ],
    });
}
var w = n(711014),
    _ = n(287809),
    O = n(615890),
    G = n(260498),
    K = n(996485);
n(321073);
var z = n(313537);
function U() {
    return G.Ay.getRailProjects();
}
var D = n(434279),
    R = n(972013),
    J = n(927731),
    M = n(320448),
    W = n(847374),
    L = n(140735),
    F = n(821609),
    X = n(289873),
    q = n(682163),
    B = n(976860),
    T = n(71393),
    H = n(685105),
    Z = n(55135);
function V(e) {
    let { title: l, className: n, children: a } = e,
        r = s.useId();
    return (0, t.jsxs)("section", {
        "aria-labelledby": r,
        className: n,
        children: [
            (0, t.jsx)(b.E, {
                id: r,
                variant: "body-sm/normal",
                color: "text-muted",
                className: Z.D,
                role: "heading",
                "aria-level": 3,
                children: l,
            }),
            a,
        ],
    });
}
let $ = "collaborating";
var Y = n(738601),
    Q = n(73153);
let ee = { collapsedByKey: {} },
    el = ee;
class en extends j.Ay.PersistedStore {
    static displayName = "ConjureProjectGroupsCollapseStore";
    static persistKey = "ConjureProjectGroupsCollapse";
    initialize(e) {
        el = e ?? ee;
    }
    getState() {
        return el;
    }
    isCollapsed(e) {
        return el.collapsedByKey[e] ?? e === $;
    }
}
let et = new en(Q.h, {
    CONJURE_PROJECT_GROUP_COLLAPSE_SET: function (e) {
        let { key: l, collapsed: n } = e;
        return el.collapsedByKey[l] !== n && ((el = { collapsedByKey: { ...el.collapsedByKey, [l]: n } }), !0);
    },
});
var es = n(233470),
    ea = n(652215),
    er = n(746080),
    ei = n(840091);
function ec(e) {
    let { activity: l, className: n } = e;
    return "working" === l
        ? (0, t.jsx)("span", {
              className: u()(ei.qS, n),
              "aria-hidden": !0,
              children: (0, t.jsx)(X.y, { type: X.t.SPINNING_CIRCLE_SIMPLE, className: ei.u1, itemClassName: ei.pu }),
          })
        : (0, t.jsx)("span", { className: u()(ei.qS, ei.Zm, n), "aria-hidden": !0 });
}
var ed = n(5127);
let eo = { working: A.default["Y8pS+n"], unread: A.default["N+3Pzk"] };
function eu(e) {
    let { groupKey: l, title: n, guild: a, onOpen: r, projects: i, forceExpanded: c, className: d, children: o } = e,
        { collapsed: m, toggle: p } = (function (e, l) {
            let n = (0, j.bG)([et], () => et.isCollapsed(e)),
                [t, a] = s.useState(!1);
            t && !l && a(!1);
            let r = n && (!l || t),
                i = s.useCallback(() => {
                    (Q.h.dispatch({ type: "CONJURE_PROJECT_GROUP_COLLAPSE_SET", key: e, collapsed: !r }), l && a(!0));
                }, [e, r, l]);
            return { collapsed: r, toggle: i };
        })(l, c),
        x = (0, j.bG)(
            Y.Nl,
            () => {
                let e = null;
                for (let l of i) {
                    let n = (0, Y.AK)(l.id);
                    if ("working" === n) return "working";
                    "unread" === n && (e = "unread");
                }
                return e;
            },
            [i],
        ),
        h = s.useId(),
        g = (0, t.jsxs)(t.Fragment, {
            children: [
                null != a
                    ? (0, t.jsx)(q.Ay, {
                          guild: a,
                          size: q.Ay.Sizes.SMOL,
                          active: !0,
                          className: ed.$t,
                          "aria-hidden": !0,
                      })
                    : null,
                (0, t.jsx)(b.E, {
                    variant: "body-sm/medium",
                    color: "none",
                    lineClamp: 1,
                    className: ed.hv,
                    children: n,
                }),
            ],
        }),
        f = m && null != x,
        y = m ? M.ChevronSmallRightIcon : W.ChevronSmallDownIcon;
    return (0, t.jsxs)("section", {
        "aria-label": n,
        className: d,
        children: [
            (0, t.jsxs)("div", {
                role: "heading",
                "aria-level": 3,
                className: ed.x_,
                children: [
                    null != r
                        ? (0, t.jsx)(C.D, { className: u()(ed.SZ, ed.ab), onClick: r, children: g })
                        : (0, t.jsx)("span", { className: ed.SZ, children: g }),
                    f
                        ? (0, t.jsxs)(t.Fragment, {
                              children: [
                                  (0, t.jsx)(ec, { activity: x, className: ed.XJ }),
                                  (0, t.jsx)(L.A, { children: k.intl.string(eo[x]) }),
                              ],
                          })
                        : null,
                    (0, t.jsx)(C.D, {
                        className: ed.cH,
                        "aria-label": k.intl.formatToPlainString(m ? A.default.bEFqlW : A.default["+0dHt6"], {
                            name: n,
                        }),
                        "aria-expanded": !m,
                        "aria-controls": h,
                        onClick: p,
                        children: (0, t.jsx)(y, { size: "xs", color: "currentColor", className: ed.j7 }),
                    }),
                ],
            }),
            (0, t.jsx)("div", { id: h, hidden: m, children: m ? null : o }),
        ],
    });
}
function ej(e) {
    let { guildId: l, projects: n, forceExpanded: a, ...r } = e,
        i = (0, j.bG)([T.A], () => T.A.getGuild(l)),
        d = s.useCallback(() => {
            let e;
            return ((e = er.VV.CONJURE), void (0, B.pX)(ea.BVt.CHANNEL(l, e)));
        }, [l]),
        o = s.useCallback((e) => (0, B.pX)((0, c.Oj)(l, e.id), { state: { conjureEntryPoint: "project_list" } }), [l]),
        { renderProjectActions: u, onProjectContextMenu: m } = r,
        p = s.useCallback((e) => u(e, l), [u, l]),
        x = s.useCallback((e, n) => m(e, n, l), [m, l]);
    return (0, t.jsx)(eu, {
        groupKey: l,
        title: i?.name ?? k.intl.string(A.default["6bhivN"]),
        guild: i,
        onOpen: null != i ? d : void 0,
        projects: n,
        forceExpanded: a || n.some((e) => e.id === r.selectedProjectId),
        className: ed.uW,
        children: (0, t.jsx)(H.A, { projects: n, ...r, onSelect: o, renderProjectActions: p, onProjectContextMenu: x }),
    });
}
function em(e) {
    let { groups: l, query: n, ...s } = e,
        a = (0, j.bG)([G.Ay], () => G.Ay.getOwnedProjectsFetchState()),
        r = "" !== n.trim(),
        { personal: i, collaborating: c, servers: d, hasProjects: o } = l;
    return 0 === i.length && 0 === c.length && 0 === d.length
        ? o
            ? (0, t.jsx)(b.E, {
                  variant: "body-sm/normal",
                  color: "text-subtle",
                  className: ed.WD,
                  children: k.intl.string(A.default.X37fkR),
              })
            : "error" === a
              ? (0, t.jsxs)("div", {
                    className: ed.E8,
                    children: [
                        (0, t.jsx)(b.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: k.intl.string(A.default.DJAPMO),
                        }),
                        (0, t.jsx)(F.$, {
                            variant: "secondary",
                            size: "sm",
                            text: k.intl.string(A.default["WFJ/vb"]),
                            onClick: () => (0, es.listProjects)(),
                        }),
                    ],
                })
              : "success" !== a
                ? (0, t.jsx)("div", { className: ed.E8, children: (0, t.jsx)(X.y, {}) })
                : null
        : (0, t.jsxs)(t.Fragment, {
              children: [
                  i.length > 0 || c.length > 0
                      ? (0, t.jsxs)(V, {
                            title: k.intl.string(A.default.w9wAEy),
                            className: ed.uW,
                            children: [
                                (0, t.jsx)(H.A, { projects: i, ...s, hideOwner: !0 }),
                                c.length > 0
                                    ? (0, t.jsx)(eu, {
                                          groupKey: $,
                                          title: k.intl.string(A.default.dOfCq0),
                                          projects: c,
                                          forceExpanded: r || c.some((e) => e.id === s.selectedProjectId),
                                          className: ed.mK,
                                          children: (0, t.jsx)(H.A, { projects: c, ...s }),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  d.map((e) =>
                      (0, t.jsx)(ej, { guildId: e.guildId, projects: e.projects, forceExpanded: r, ...s }, e.guildId),
                  ),
              ],
          });
}
var ep = n(111582),
    ex = n(101766);
function eh(e) {
    let l,
        n,
        a,
        { selectedProjectId: r, workspaceGuildId: i, onNavigate: c } = e,
        [d, o] = s.useState(""),
        v = (0, ex.A)("sidebar"),
        I =
            ((l = (0, O.U)(U)),
            (n = (0, j.yK)([w.Ay], () => w.Ay.getFlattenedGuildIds())),
            (a = (0, j.bG)([_.default], () => _.default.getCurrentUser()?.id)),
            s.useMemo(
                () => ({
                    ...(function (e, l, n) {
                        let t = [],
                            s = [],
                            a = new Map(),
                            r = new Map(l.map((e, l) => [e, l]));
                        for (let l of e) {
                            let e = (0, z.fL)(l);
                            if (null == e) {
                                (l.owner_user_id === n ? t : s).push(l);
                                continue;
                            }
                            let r = a.get(e);
                            null != r ? r.push(l) : a.set(e, [l]);
                        }
                        function i(e) {
                            return r.get(e) ?? l.length;
                        }
                        let c = Array.from(a, (e) => {
                            let [l, n] = e;
                            return { guildId: l, projects: n };
                        });
                        return (
                            c.sort((e, l) => i(e.guildId) - i(l.guildId)), { personal: t, collaborating: s, servers: c }
                        );
                    })((0, K.Z)(l, d), n, a),
                    hasProjects: l.length > 0,
                }),
                [l, n, a, d],
            )),
        M = (0, j.bG)([G.Ay], () => "success" === G.Ay.getOwnedProjectsFetchState()) && !I.hasProjects,
        W = s.useCallback((e) => c(e.id, "project_list"), [c]),
        L = s.useCallback(
            (e, l) => {
                let n = l ?? (0, D.wu)(e) ?? i;
                return null != n ? (0, t.jsx)(E.S, { project: e, guildId: n }) : null;
            },
            [i],
        ),
        F = s.useCallback(
            (e, l, n) => {
                let t = n ?? (0, D.wu)(l) ?? i;
                null != t && (0, E.V)(e, l, t);
            },
            [i],
        ),
        X = s.useCallback((e) => c(e, "create"), [c]),
        q = (0, ep.A)(X),
        B = (0, j.bG)([R.A], () => R.A.isPinned()),
        T = k.intl.string(A.default["DE7U+m"]),
        H = null == r;
    return (0, t.jsxs)("nav", {
        className: ed.pz,
        "aria-label": k.intl.string(A.default.uk6jhJ),
        children: [
            (0, t.jsxs)("header", {
                className: ed.wx,
                children: [
                    (0, t.jsxs)("div", {
                        className: ed.DD,
                        children: [
                            (0, t.jsx)(m.D, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                className: ed.UU,
                                children: k.intl.string(A.default.uk6jhJ),
                            }),
                            (0, t.jsx)(N.A, { className: ed.vr }),
                        ],
                    }),
                    (0, t.jsxs)("div", {
                        className: ed.$s,
                        children: [
                            (0, t.jsx)(P, { importing: q.importing, disabled: null == i, onClick: q.open }),
                            B
                                ? null
                                : (0, t.jsx)(p.m, {
                                      text: T,
                                      position: "bottom",
                                      asContainer: !0,
                                      ariaHidden: !0,
                                      children: (0, t.jsx)(x.K, {
                                          icon: h.PinIcon,
                                          variant: "icon-only",
                                          size: "sm",
                                          "aria-label": T,
                                          onClick: J._,
                                      }),
                                  }),
                            q.input,
                        ],
                    }),
                ],
            }),
            (0, t.jsxs)(g.Ip, {
                ref: v,
                className: ed.XG,
                fade: !0,
                children: [
                    (0, t.jsx)("div", {
                        className: ed.$P,
                        children: (0, t.jsx)(f.I, {
                            query: d,
                            onChange: o,
                            onClear: () => o(""),
                            size: "sm",
                            placeholder: k.intl.string(A.default["2y8sUh"]),
                            "aria-label": k.intl.string(A.default.u0kEN9),
                        }),
                    }),
                    (0, t.jsxs)(C.D, {
                        className: u()(ed.ap, ed.QI, { [ed.Xw]: H }),
                        "aria-current": H ? "page" : void 0,
                        onClick: () => c(null),
                        children: [
                            (0, t.jsx)("span", {
                                className: ed.DW,
                                children: (0, t.jsx)(y.MagicWandIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, t.jsx)(b.E, {
                                variant: "body-md/medium",
                                color: "none",
                                children: k.intl.string(A.default.koUZKY),
                            }),
                        ],
                    }),
                    (0, t.jsx)(em, {
                        groups: I,
                        query: d,
                        selectedProjectId: r,
                        onSelect: W,
                        renderProjectActions: L,
                        onProjectContextMenu: F,
                    }),
                ],
            }),
            M ? (0, t.jsx)(S, {}) : null,
        ],
    });
}
function eg() {
    let e = (0, a.W5)({ path: c._g, exact: !0 }),
        l = (0, i.rX)("ConjureAppSidebar");
    return (0, t.jsx)(eh, { selectedProjectId: e?.params.projectId ?? null, workspaceGuildId: l, onNavigate: d.A });
}
function ef() {
    return (0, r.TW)("ConjureAppSidebar") ? (0, t.jsx)(eg, {}) : null;
}
