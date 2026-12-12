s.d(l, { m: () => O, A: () => A });
var a = s(477900),
    n = s(582128),
    r = s(503698),
    i = s.n(r),
    t = s(320448),
    c = s(847374),
    o = s(939249),
    d = s(834730),
    u = s(866665),
    m = s(663341),
    x = s(855986),
    h = s(738601),
    j = s(73153),
    p = s(539606);
let y = { collapsedByKey: {} },
    N = y;
class C extends x.Ay.PersistedStore {
    static displayName = "ConjureProjectGroupsCollapseStore";
    static persistKey = "ConjureProjectGroupsCollapse";
    initialize(e) {
        N = e ?? y;
    }
    getState() {
        return N;
    }
    isCollapsed(e) {
        return N.collapsedByKey[e] ?? e === p.H;
    }
}
let v = new C(j.h, {
    CONJURE_PROJECT_GROUP_COLLAPSE_SET: function (e) {
        let { key: l, collapsed: s } = e;
        return N.collapsedByKey[l] !== s && ((N = { collapsedByKey: { ...N.collapsedByKey, [l]: s } }), !0);
    },
});
var f = s(140735),
    P = s(289873),
    b = s(840091);
function g(e) {
    let { activity: l, className: s } = e;
    return "working" === l
        ? (0, a.jsx)("span", {
              className: i()(b.qS, s),
              "aria-hidden": !0,
              children: (0, a.jsx)(P.y, { type: P.t.SPINNING_CIRCLE_SIMPLE, className: b.u1, itemClassName: b.pu }),
          })
        : (0, a.jsx)("span", { className: i()(b.qS, b.Zm, s), "aria-hidden": !0 });
}
var S = s(258576),
    k = s(146587),
    E = s(402304);
let _ = { working: S.default["Y8pS+n"], unread: S.default["N+3Pzk"] };
function w(e) {
    let { activity: l, className: s } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)("span", { className: i()(E.a, s), children: (0, a.jsx)(g, { activity: l }) }),
            (0, a.jsx)(f.A, { children: k.intl.string(_[l]) }),
        ],
    });
}
var R = s(891594);
function A(e) {
    let {
            groupKey: l,
            title: s,
            icon: r,
            addLabel: p,
            onAdd: y,
            projects: N,
            forceExpanded: C,
            peek: f,
            className: P,
            children: b,
        } = e,
        { collapsed: g, toggle: S } = (function (e, l) {
            let s = (0, x.bG)([v], () => v.isCollapsed(e)),
                [a, r] = n.useState(!1);
            a && !l && r(!1);
            let i = s && (!l || a),
                t = n.useCallback(() => {
                    (j.h.dispatch({ type: "CONJURE_PROJECT_GROUP_COLLAPSE_SET", key: e, collapsed: !i }), l && r(!0));
                }, [e, i, l]);
            return { collapsed: i, toggle: t };
        })(l, C),
        k = (0, x.bG)(
            h.Nl,
            () => {
                let e = null;
                for (let l of N) {
                    let s = (0, h.AK)(l.id);
                    if ("working" === s) return "working";
                    "unread" === s && (e = "unread");
                }
                return e;
            },
            [N],
        ),
        E = n.useId(),
        _ = g ? t.ChevronSmallRightIcon : c.ChevronSmallDownIcon;
    return (0, a.jsxs)("section", {
        "aria-label": s,
        className: P,
        children: [
            (0, a.jsxs)("div", {
                className: R.wx,
                children: [
                    (0, a.jsx)("div", {
                        role: "heading",
                        "aria-level": 3,
                        className: R.R_,
                        children: (0, a.jsxs)(o.D, {
                            className: R.L$,
                            "aria-expanded": !g,
                            "aria-controls": E,
                            onClick: S,
                            children: [
                                r,
                                (0, a.jsx)(d.E, {
                                    variant: "body-sm/medium",
                                    color: "none",
                                    lineClamp: 1,
                                    className: R.DD,
                                    children: s,
                                }),
                                (0, a.jsx)(_, { size: "xs", color: "currentColor", className: R.Zu }),
                            ],
                        }),
                    }),
                    g && null != k ? (0, a.jsx)(w, { activity: k, className: R.Zu }) : null,
                    null != y && null != p
                        ? (0, a.jsx)(u.m, {
                              text: p,
                              position: "top",
                              ariaHidden: !0,
                              children: (0, a.jsx)(o.D, {
                                  className: i()(R.WQ, R.Zu),
                                  "aria-label": p,
                                  onClick: y,
                                  children: (0, a.jsx)(m.PlusLargeIcon, { size: "xs", color: "currentColor" }),
                              }),
                          })
                        : null,
                ],
            }),
            (0, a.jsx)("div", { id: E, hidden: g && null == f, className: R.rf, children: g ? f : b }),
        ],
    });
}
function O(e) {
    let { title: l, icon: s, children: n } = e;
    return (0, a.jsxs)("section", {
        "aria-label": l,
        children: [
            (0, a.jsx)("div", {
                className: R.wx,
                children: (0, a.jsxs)("div", {
                    role: "heading",
                    "aria-level": 3,
                    className: i()(R.R_, R.Pf),
                    children: [
                        s,
                        (0, a.jsx)(d.E, {
                            variant: "body-sm/medium",
                            color: "none",
                            lineClamp: 1,
                            className: R.DD,
                            children: l,
                        }),
                    ],
                }),
            }),
            (0, a.jsx)("div", { className: R.rf, children: n }),
        ],
    });
}
