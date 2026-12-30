l.d(s, { m: () => R, A: () => w });
var a = l(477900),
    n = l(582128),
    r = l(503698),
    i = l.n(r),
    t = l(320448),
    c = l(847374),
    d = l(939249),
    o = l(834730),
    u = l(855986),
    m = l(738601),
    h = l(73153),
    x = l(539606);
let p = { collapsedByKey: {} },
    j = p;
class y extends u.Ay.PersistedStore {
    static displayName = "ConjureProjectGroupsCollapseStore";
    static persistKey = "ConjureProjectGroupsCollapse";
    initialize(e) {
        j = e ?? p;
    }
    getState() {
        return j;
    }
    isCollapsed(e) {
        return j.collapsedByKey[e] ?? e === x.H;
    }
}
let N = new y(h.h, {
    CONJURE_PROJECT_GROUP_COLLAPSE_SET: function (e) {
        let { key: s, collapsed: l } = e;
        return j.collapsedByKey[s] !== l && ((j = { collapsedByKey: { ...j.collapsedByKey, [s]: l } }), !0);
    },
});
var v = l(140735),
    C = l(289873),
    f = l(840091);
function P(e) {
    let { activity: s, className: l } = e;
    return "working" === s
        ? (0, a.jsx)("span", {
              className: i()(f.qS, l),
              "aria-hidden": !0,
              children: (0, a.jsx)(C.y, { type: C.t.SPINNING_CIRCLE_SIMPLE, className: f.u1, itemClassName: f.pu }),
          })
        : (0, a.jsx)("span", { className: i()(f.qS, f.Zm, l), "aria-hidden": !0 });
}
var S = l(215380),
    b = l(146587),
    g = l(402304);
let k = { working: S.default["Y8pS+n"], unread: S.default["N+3Pzk"] };
function E(e) {
    let { activity: s, className: l } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)("span", { className: i()(g.a, l), children: (0, a.jsx)(P, { activity: s }) }),
            (0, a.jsx)(v.A, { children: b.intl.string(k[s]) }),
        ],
    });
}
var _ = l(891594);
function w(e) {
    let { groupKey: s, title: l, icon: r, projects: i, forceExpanded: x, peek: p, className: j, children: y } = e,
        { collapsed: v, toggle: C } = (function (e, s) {
            let l = (0, u.bG)([N], () => N.isCollapsed(e)),
                [a, r] = n.useState(!1);
            a && !s && r(!1);
            let i = l && (!s || a),
                t = n.useCallback(() => {
                    (h.h.dispatch({ type: "CONJURE_PROJECT_GROUP_COLLAPSE_SET", key: e, collapsed: !i }), s && r(!0));
                }, [e, i, s]);
            return { collapsed: i, toggle: t };
        })(s, x),
        f = (0, u.bG)(
            m.Nl,
            () => {
                let e = null;
                for (let s of i) {
                    let l = (0, m.AK)(s.id);
                    if ("working" === l) return "working";
                    "unread" === l && (e = "unread");
                }
                return e;
            },
            [i],
        ),
        P = n.useId(),
        S = v ? t.ChevronSmallRightIcon : c.ChevronSmallDownIcon;
    return (0, a.jsxs)("section", {
        "aria-label": l,
        className: j,
        children: [
            (0, a.jsxs)("div", {
                className: _.wx,
                children: [
                    (0, a.jsx)("div", {
                        role: "heading",
                        "aria-level": 3,
                        className: _.R_,
                        children: (0, a.jsxs)(d.D, {
                            className: _.L$,
                            "aria-expanded": !v,
                            "aria-controls": P,
                            onClick: C,
                            children: [
                                r,
                                (0, a.jsx)(o.E, {
                                    variant: "body-sm/medium",
                                    color: "none",
                                    lineClamp: 1,
                                    className: _.DD,
                                    children: l,
                                }),
                                (0, a.jsx)(S, { size: "xs", color: "currentColor", className: _.Zu }),
                            ],
                        }),
                    }),
                    v && null != f ? (0, a.jsx)(E, { activity: f, className: _.Zu }) : null,
                ],
            }),
            (0, a.jsx)("div", { id: P, hidden: v && null == p, className: _.rf, children: v ? p : y }),
        ],
    });
}
function R(e) {
    let { title: s, icon: l, children: n } = e;
    return (0, a.jsxs)("section", {
        "aria-label": s,
        children: [
            (0, a.jsx)("div", {
                className: _.wx,
                children: (0, a.jsxs)("div", {
                    role: "heading",
                    "aria-level": 3,
                    className: i()(_.R_, _.Pf),
                    children: [
                        l,
                        (0, a.jsx)(o.E, {
                            variant: "body-sm/medium",
                            color: "none",
                            lineClamp: 1,
                            className: _.DD,
                            children: s,
                        }),
                    ],
                }),
            }),
            (0, a.jsx)("div", { className: _.rf, children: n }),
        ],
    });
}
