a.d(t, { z: () => V, A: () => Q });
var n = a(477900),
    r = a(582128),
    s = a(834730),
    l = a(95477),
    i = a(939249),
    c = a(396055),
    o = a(219087),
    d = a(611496),
    u = a(855986),
    h = a(663417),
    m = a(289873),
    p = a(866665),
    x = a(408278),
    g = a(775602),
    k = a(385703),
    b = a(989518),
    f = a(517166);
function j() {
    return (0, n.jsx)(b.A, { size: "xs", color: "var(--text-link)", "aria-hidden": !0 });
}
function v(e) {
    return (0, u.cf)(
        [k.A],
        () => {
            let t = k.A.getStackNames()?.[e];
            return {
                source: t?.source ?? "user",
                pending: t?.requestId != null && k.A.getCapRequests()[t.requestId]?.status === "pending",
            };
        },
        [e],
    );
}
function y(e) {
    let { stackKey: t, name: a } = e,
        { pending: r } = v(t),
        l = (0, u.bG)([g.Ay], () => g.Ay.useReducedMotion);
    return (0, n.jsx)("div", {
        className: f.UU,
        children:
            null == a
                ? (0, n.jsxs)(n.Fragment, {
                      children: [
                          (0, n.jsx)("em", {
                              className: f.p1,
                              children: (0, n.jsx)(s.E, {
                                  tag: "span",
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: r ? "Naming\u2026" : "Unnamed stack",
                              }),
                          }),
                          r &&
                              (l
                                  ? (0, n.jsx)(h.RefreshIcon, {
                                        size: "xs",
                                        color: "var(--text-muted)",
                                        "aria-hidden": !0,
                                    })
                                  : (0, n.jsx)(m.y, {
                                        type: m.t.SPINNING_CIRCLE_SIMPLE,
                                        className: f.u1,
                                        itemClassName: f.pu,
                                        animated: !1,
                                        "aria-hidden": !0,
                                    })),
                      ],
                  })
                : (0, n.jsx)(s.E, {
                      tag: "span",
                      variant: "body-sm/semibold",
                      color: "none",
                      lineClamp: 1,
                      children: a,
                  }),
    });
}
function C(e) {
    let { stackKey: t, onRename: a } = e,
        { source: r, pending: s } = v(t),
        l = (0, u.bG)([g.Ay], () => g.Ay.useReducedMotion);
    return "cap" !== r
        ? null
        : (0, n.jsx)("span", {
              className: `${f.aK} ${s && !l ? f.Ub : ""}`,
              children: (0, n.jsx)(p.m, {
                  text: "Named by Cap \xb7 Rename",
                  children: (0, n.jsx)(x.K, {
                      icon: j,
                      "aria-label": "Named by Cap \xb7 Rename",
                      variant: "icon-only",
                      size: "sm",
                      onClick: a,
                  }),
              }),
          });
}
var I = a(103373),
    A = a(311283),
    R = a(858899),
    N = a(245604),
    S = a(702860),
    w = a(165862),
    q = a(477782),
    P = a(22231),
    M = a(241326),
    E = a(173936),
    L = a(473935),
    T = a(365199),
    $ = a(442433),
    B = a(194085),
    D = a(957565),
    _ = a(73082),
    z = a(979823),
    G = a(98012);
function F(e) {
    (0, D.C)(
        e,
        () => (0, R.P0)({ text: "Copied", variant: "success" }),
        () => (0, R.P0)({ text: "Could not copy. Try again.", variant: "critical" }),
    );
}
function J(e) {
    let { stack: t, rename: a, placement: r, place: s } = e,
        { links: l, branches: i } = (0, _.A)(t),
        c = (function (e) {
            let { nameKey: t } = (0, _.A)(e),
                a = (0, u.bG)([k.A], () => k.A.getAutomations().enabled);
            return (0, n.jsx)(q.Dr, {
                id: "cap-suggest-stack-name",
                label: "Suggest a name",
                disabled: !a,
                icon: b.A,
                leadingAccessory: { type: "icon", icon: b.A },
                action: async () => {
                    (0, $.Z_)();
                    try {
                        await (0, z.Wp)(t);
                    } catch {
                        (0, R.P0)({ text: "Could not request a stack name. Try again.", variant: "critical" });
                    }
                },
            });
        })(t),
        o = "removed" === r,
        d = o || "earlier" === r,
        h = d ? N.CirclePlusIcon : S.CircleMinusIcon;
    return (0, n.jsxs)(w.W, {
        navId: "cap-stack-actions",
        "aria-label": "Stack actions",
        onClose: $.Z_,
        onSelect: void 0,
        children: [
            (0, n.jsxs)(q.rX, {
                children: [
                    (0, n.jsx)(q.Dr, {
                        id: "rename",
                        label: "Rename",
                        icon: P.PencilIcon,
                        leadingAccessory: { type: "icon", icon: P.PencilIcon },
                        action: () => (0, $.Z_)(a),
                    }),
                    c,
                ],
            }),
            (0, n.jsxs)(q.rX, {
                children: [
                    (0, n.jsx)(q.Dr, {
                        id: "placement",
                        label: o ? "Restore" : d ? "Move back" : "Move to Earlier",
                        icon: h,
                        leadingAccessory: { type: "icon", icon: h },
                        action: () => s?.(d ? "active" : "earlier"),
                    }),
                    !o &&
                        (0, n.jsx)(q.Dr, {
                            id: "remove",
                            label: "Remove",
                            color: "danger",
                            icon: M.TrashIcon,
                            leadingAccessory: { type: "icon", icon: M.TrashIcon },
                            action: () => s?.("removed"),
                        }),
                ],
            }),
            (0, n.jsxs)(q.rX, {
                children: [
                    (0, n.jsx)(q.Dr, {
                        id: "copy-links",
                        label: "Copy PR links",
                        icon: E.LinkIcon,
                        leadingAccessory: { type: "icon", icon: E.LinkIcon },
                        action: () => F(l),
                    }),
                    (0, n.jsx)(q.Dr, {
                        id: "copy-branches",
                        label: "Copy branch names",
                        icon: L.IdIcon,
                        leadingAccessory: { type: "icon", icon: L.IdIcon },
                        action: () => F(i),
                    }),
                ],
            }),
        ],
    });
}
function K(e, t) {
    (e.stopPropagation(), (0, $.L3)(e, () => Promise.resolve(() => (0, n.jsx)(J, { ...t }))));
}
function W(e) {
    let t = (0, A.A)(),
        a = r.useRef(null),
        s = r.useRef(!1);
    r.useLayoutEffect(() => {
        !t && s.current && ((s.current = !1), a.current?.focus());
    }, [t]);
    let { links: l, branches: i } = (0, _.A)(e.stack),
        c = "removed" === e.placement,
        o = c || "earlier" === e.placement;
    return (0, n.jsx)("div", {
        className: G.o1,
        onFocusCapture: (e) => {
            s.current = null != e.target.closest("[data-cap-stack-shift-action]");
        },
        onBlurCapture: (e) => {
            e.currentTarget.contains(e.relatedTarget) || (s.current = !1);
        },
        children: (0, n.jsxs)(B.Ay, {
            children: [
                t &&
                    !c &&
                    (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)("span", {
                                "data-cap-stack-shift-action": !0,
                                children: (0, n.jsx)(B.qv, {
                                    label: "Copy branch names",
                                    icon: L.IdIcon,
                                    onClick: (e) => {
                                        (e.stopPropagation(), F(i));
                                    },
                                }),
                            }),
                            (0, n.jsx)("span", {
                                "data-cap-stack-shift-action": !0,
                                children: (0, n.jsx)(B.qv, {
                                    label: "Copy PR links",
                                    icon: E.LinkIcon,
                                    onClick: (e) => {
                                        (e.stopPropagation(), F(l));
                                    },
                                }),
                            }),
                        ],
                    }),
                !c &&
                    (0, n.jsx)(B.qv, {
                        label: "Rename stack",
                        icon: P.PencilIcon,
                        onClick: (t) => {
                            (t.stopPropagation(), e.rename());
                        },
                    }),
                (!t || o) &&
                    (0, n.jsx)(B.qv, {
                        ref: a,
                        label: "Stack actions",
                        tooltipText: "",
                        icon: T.MoreHorizontalIcon,
                        onClick: (t) => K(t, e),
                    }),
                (t || o) &&
                    (0, n.jsx)(B.qv, {
                        label: c ? "Restore" : o ? "Move back" : "Move to Earlier",
                        dangerous: !o,
                        icon: o ? N.CirclePlusIcon : S.CircleMinusIcon,
                        onClick: (t) => {
                            (t.stopPropagation(), e.place?.(o ? "active" : "earlier"));
                        },
                    }),
            ],
        }),
    });
}
var O = a(675607),
    U = a(174380),
    H = a(785967);
function V() {
    return (0, n.jsxs)("svg", {
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinejoin: "round",
        "aria-hidden": !0,
        children: [
            (0, n.jsx)("path", { d: "m8 1.5 6.5 3.25L8 8 1.5 4.75 8 1.5Z" }),
            (0, n.jsx)("path", { d: "m1.5 8 6.5 3.25L14.5 8M1.5 11.25 8 14.5l6.5-3.25" }),
        ],
    });
}
function Z(e) {
    let { stack: t, childStacks: a, renaming: r, expanded: l } = e;
    return (0, n.jsxs)("div", {
        className: G.tQ,
        hidden: r || l,
        children: [
            a > 0 &&
                (0, n.jsxs)("span", {
                    children: [
                        (0, n.jsx)("span", { className: G.J_, children: (0, n.jsx)(V, {}) }),
                        (0, n.jsx)(s.E, {
                            tag: "span",
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: `${a} ${I.iu}${1 === a ? "" : "s"}`,
                        }),
                    ],
                }),
            ["merged", "open", "draft", "closed", "unknown"].map((e) => {
                let a = t.members.filter((t) => (0, O._)(t.link.pullRequest) === e).length;
                return 0 === a
                    ? null
                    : (0, n.jsxs)(
                          "span",
                          {
                              children: [
                                  (0, n.jsx)(O.A, { state: e }),
                                  (0, n.jsx)(s.E, {
                                      tag: "span",
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      children: `${a} ${e}`,
                                  }),
                              ],
                          },
                          e,
                      );
            }),
        ],
    });
}
function X(e) {
    let { stack: t, presentation: a, editor: r, expanded: s, controls: c, toggle: o } = e,
        { nameKey: d, name: u, naming: h, childStacks: m } = a,
        { renaming: p, draft: x, titleButton: g, setDraft: k, rename: b, finishRename: f } = r;
    return (0, n.jsxs)("div", {
        className: G.R_,
        children: [
            p
                ? (0, n.jsx)(l.k, {
                      "aria-label": "Stack name",
                      value: x,
                      maxLength: 100,
                      autoFocus: !0,
                      fullWidth: !0,
                      onFocus: (e) => e.currentTarget.select(),
                      onChange: k,
                      onBlur: () => f(!0),
                      onKeyDown: (e) => {
                          ("Enter" === e.key || "Escape" === e.key) &&
                              (e.preventDefault(), e.stopPropagation(), f("Enter" === e.key, !0));
                      },
                  })
                : (0, n.jsxs)("div", {
                      className: G.S7,
                      children: [
                          (0, n.jsx)(i.D, {
                              innerRef: g,
                              className: G.DD,
                              "aria-label": `${u ?? (h ? "Naming\u2026" : "Unnamed stack")} \xb7 ${t.members.length} PRs`,
                              "aria-expanded": s,
                              "aria-controls": c,
                              onClick: o,
                              onDoubleClick: b,
                              children: (0, n.jsx)(y, { stackKey: d, name: u }),
                          }),
                          null != u && (0, n.jsx)(C, { stackKey: d, onRename: b }),
                      ],
                  }),
            (0, n.jsx)(Z, { stack: t, childStacks: m, renaming: p, expanded: s }),
        ],
    });
}
function Q(e) {
    let { stack: t, presentation: a, expanded: s, controls: l, toggle: i } = e,
        u = (0, o.A)(),
        { nameKey: h, placement: m, mergeState: p } = a,
        x = (function (e) {
            let { name: t, nameKey: a, memberKeys: n } = e,
                [s, l] = r.useState(!1),
                [i, o] = r.useState(""),
                [d, u] = r.useState(!1),
                h = r.useRef(!1),
                m = r.useRef(null),
                p = r.useRef(!1);
            return (
                r.useLayoutEffect(() => {
                    !s && p.current && ((p.current = !1), m.current?.focus());
                }, [s]),
                {
                    renaming: s,
                    draft: i,
                    renameEnded: d,
                    titleButton: m,
                    setRenameEnded: u,
                    setDraft: o,
                    rename: function () {
                        (o(t ?? ""), (h.current = !0), u(!1), l(!0));
                    },
                    finishRename: function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                        h.current && ((h.current = !1), e && (0, c.MR)(a, i, n), l(!1), u(!0), (p.current = t));
                    },
                }
            );
        })(a),
        { rename: g, renaming: k, renameEnded: b, setRenameEnded: f } = x,
        j = { stack: t, expanded: s, rename: g, placement: m, place: (e) => (0, c.k_)(h, e, p), toggle: i },
        v =
            t.members.length > 0 &&
            t.members.every((e) => {
                let { link: t } = e;
                return "merged" === (0, O._)(t.pullRequest);
            });
    return (0, n.jsxs)("div", {
        ref: u,
        className: G.wx,
        "data-stack-header": !0,
        "data-rename-ended": b || void 0,
        onKeyDownCapture: (e) => {
            "Tab" === e.key && f(!1);
        },
        onContextMenu: (e) => K(e, j),
        children: [
            (0, n.jsx)("span", {
                className: `${G.Vq} ${H.Kk}`,
                "data-stack-glyph": !0,
                role: "img",
                "aria-label": v ? `${(0, U.a)("merged").label} pull request stack` : "Pull request stack",
                "data-cap-status-color": v ? (0, U.a)("merged").color : "text-muted",
                children: (0, n.jsx)(V, {}),
            }),
            (0, n.jsx)(X, { stack: t, presentation: a, editor: x, expanded: s, controls: l, toggle: i }),
            (0, n.jsx)(d.A, { expanded: s, placement: "trailing", className: G.ai }),
            !k && (0, n.jsx)(W, { ...j }),
        ],
    });
}
