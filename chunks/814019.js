s.d(l, { m: () => I, A: () => R });
var a = s(477900),
    n = s(582128),
    r = s(503698),
    t = s.n(r),
    i = s(320448),
    c = s(847374),
    o = s(939249),
    d = s(834730),
    u = s(866665),
    m = s(663341),
    h = s(855986),
    p = s(738601),
    x = s(73153),
    j = s(539606);
let y = { collapsedByKey: {} },
    N = y;
class v extends h.Ay.PersistedStore {
    static displayName = "ConjureProjectGroupsCollapseStore";
    static persistKey = "ConjureProjectGroupsCollapse";
    initialize(e) {
        N = e ?? y;
    }
    getState() {
        return N;
    }
    isCollapsed(e) {
        return N.collapsedByKey[e] ?? e === j.H;
    }
}
let f = new v(x.h, {
    CONJURE_PROJECT_GROUP_COLLAPSE_SET: function (e) {
        let { key: l, collapsed: s } = e;
        return N.collapsedByKey[l] !== s && ((N = { collapsedByKey: { ...N.collapsedByKey, [l]: s } }), !0);
    },
});
var C = s(140735),
    g = s(289873),
    P = s(840091);
function _(e) {
    let { activity: l, className: s } = e;
    return "working" === l
        ? (0, a.jsx)("span", {
              className: t()(P.qS, s),
              "aria-hidden": !0,
              children: (0, a.jsx)(g.y, { type: g.t.SPINNING_CIRCLE_SIMPLE, className: P.u1, itemClassName: P.pu }),
          })
        : (0, a.jsx)("span", { className: t()(P.qS, P.Zm, s), "aria-hidden": !0 });
}
var b = s(258576),
    w = s(146587),
    S = s(402304);
let k = { working: b.default["Y8pS+n"], unread: b.default["N+3Pzk"] };
function E(e) {
    let { activity: l, className: s } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)("span", { className: t()(S.a, s), children: (0, a.jsx)(_, { activity: l }) }),
            (0, a.jsx)(C.A, { children: w.intl.string(k[l]) }),
        ],
    });
}
var A = s(891594);
function R(e) {
    let {
            groupKey: l,
            title: s,
            icon: r,
            addLabel: j,
            onAdd: y,
            projects: N,
            forceExpanded: v,
            peek: C,
            className: g,
            children: P,
        } = e,
        { collapsed: _, toggle: b } = (function (e, l) {
            let s = (0, h.bG)([f], () => f.isCollapsed(e)),
                [a, r] = n.useState(!1);
            a && !l && r(!1);
            let t = s && (!l || a),
                i = n.useCallback(() => {
                    (x.h.dispatch({ type: "CONJURE_PROJECT_GROUP_COLLAPSE_SET", key: e, collapsed: !t }), l && r(!0));
                }, [e, t, l]);
            return { collapsed: t, toggle: i };
        })(l, v),
        w = (0, h.bG)(
            p.Nl,
            () => {
                let e = null;
                for (let l of N) {
                    let s = (0, p.AK)(l.id);
                    if ("working" === s) return "working";
                    "unread" === s && (e = "unread");
                }
                return e;
            },
            [N],
        ),
        S = n.useId(),
        k = _ ? i.ChevronSmallRightIcon : c.ChevronSmallDownIcon;
    return (0, a.jsxs)("section", {
        "aria-label": s,
        className: g,
        children: [
            (0, a.jsxs)("div", {
                className: A.wx,
                children: [
                    (0, a.jsx)("div", {
                        role: "heading",
                        "aria-level": 3,
                        className: A.R_,
                        children: (0, a.jsxs)(o.D, {
                            className: A.L$,
                            "aria-expanded": !_,
                            "aria-controls": S,
                            onClick: b,
                            children: [
                                r,
                                (0, a.jsx)(d.E, {
                                    variant: "body-sm/medium",
                                    color: "none",
                                    lineClamp: 1,
                                    className: A.DD,
                                    children: s,
                                }),
                                (0, a.jsx)(k, { size: "xs", color: "currentColor", className: A.Zu }),
                            ],
                        }),
                    }),
                    _ && null != w ? (0, a.jsx)(E, { activity: w, className: A.Zu }) : null,
                    null != y && null != j
                        ? (0, a.jsx)(u.m, {
                              text: j,
                              position: "top",
                              ariaHidden: !0,
                              children: (0, a.jsx)(o.D, {
                                  className: t()(A.WQ, A.Zu),
                                  "aria-label": j,
                                  onClick: y,
                                  children: (0, a.jsx)(m.PlusLargeIcon, { size: "xs", color: "currentColor" }),
                              }),
                          })
                        : null,
                ],
            }),
            (0, a.jsx)("div", { id: S, hidden: _ && null == C, className: A.rf, children: _ ? C : P }),
        ],
    });
}
function I(e) {
    let { title: l, icon: s, children: n } = e;
    return (0, a.jsxs)("section", {
        "aria-label": l,
        children: [
            (0, a.jsx)("div", {
                className: A.wx,
                children: (0, a.jsxs)("div", {
                    role: "heading",
                    "aria-level": 3,
                    className: t()(A.R_, A.Pf),
                    children: [
                        s,
                        (0, a.jsx)(d.E, {
                            variant: "body-sm/medium",
                            color: "none",
                            lineClamp: 1,
                            className: A.DD,
                            children: l,
                        }),
                    ],
                }),
            }),
            (0, a.jsx)("div", { className: A.rf, children: n }),
        ],
    });
}
