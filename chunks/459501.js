s.d(e, { A: () => nc });
var l = s(477900),
    i = s(582128),
    a = s(503698),
    r = s.n(a),
    t = s(602034),
    c = s(855986),
    o = s(834730),
    d = s(939249),
    u = s(97808),
    x = s(778712),
    j = s(950305),
    m = s(22231),
    p = s(366010),
    h = s(38021),
    f = s(140735),
    g = s(289873),
    N = s(682163),
    v = s(342296),
    y = s(71393),
    b = s(427262),
    A = s(503275),
    I = s(723678),
    w = s(649361),
    C = s(233470),
    R = s(845079),
    S = s(313537),
    _ = s(219956),
    E = s(731084),
    M = s(115982),
    k = s(966507),
    L = s(179509),
    z = s(886540),
    G = s(191348),
    D = s(866665),
    F = s(215380),
    P = s(146587),
    T = s(426010);
let B = { in_progress: F.default["Y8pS+n"], unread: F.default["N+3Pzk"] },
    U = T.w5;
function K(n) {
    let { indicator: e, pointerTargetRef: s, className: i } = n,
        a =
            null == s
                ? void 0
                : (n) => {
                      let e = s.current;
                      null == e || e.dispatchEvent(new MouseEvent(n.type, n.nativeEvent)) || n.preventDefault();
                  };
    return (0, l.jsx)(D.m, {
        text: P.intl.string(B[e]),
        position: "top",
        ariaHidden: !0,
        children: (0, l.jsx)("span", {
            className: r()(T.h5, i),
            "aria-hidden": !0,
            onMouseDown: a,
            onClick: a,
            onContextMenu: a,
            children:
                "in_progress" === e
                    ? (0, l.jsx)(g.y, { type: g.t.SPINNING_CIRCLE_SIMPLE, className: T.u1, itemClassName: T.pu })
                    : (0, l.jsx)("span", { className: T.Zm }),
        }),
    });
}
var O = s(162052),
    q = s(269392);
function H(n) {
    let e,
        s,
        { projectId: i } = n,
        a =
            ((e = (0, c.bG)([L.A], () => L.A.getModelRetry(i), [i])),
            (s = (0, k.A)(e)),
            (0, c.bG)(
                [L.A],
                () => {
                    let n = (0, z.Ji)(L.A.getMessages(i));
                    return null == n
                        ? null
                        : ((0, M.w)(n.steps) ??
                              (0, E.Dy)(
                                  {
                                      activity: L.A.getThinkingActivity(i),
                                      compacting: L.A.isCompacting(i),
                                      retry: e,
                                      saving: L.A.isSaving(i),
                                  },
                                  s,
                              ));
                },
                [i, e, s],
            ));
    return (0, l.jsx)(o.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(q.pG, O.Hz),
        "aria-hidden": !0,
        children: a ?? P.intl.string(F.default["Y8pS+n"]),
    });
}
function V(n) {
    let { project: e, owner: s } = n,
        a = (0, b.tx)(s) ?? s.username,
        t = i.useRef(null);
    return (0, l.jsx)(v.A, {
        targetElementRef: t,
        user: s,
        guildId: e.guild_id,
        children: (n) =>
            (0, l.jsxs)(d.D, {
                ...n,
                innerRef: t,
                tag: "span",
                className: q.qQ,
                "aria-label": P.intl.formatToPlainString(P.t["8yRya1"], { name: a }),
                children: [
                    (0, l.jsx)(u.eu, {
                        src: s.getAvatarURL(e.guild_id, (0, x.FT)(x._3.SIZE_16)),
                        size: x._3.SIZE_16,
                        className: q.Wy,
                        "aria-hidden": !0,
                    }),
                    (0, l.jsx)("span", { className: r()(q.p8, q.LC), children: a }),
                ],
            }),
    });
}
function W(n) {
    let { project: e, time: s } = n,
        i = (0, A.vm)(e.owner_user_id);
    if (null == s && null == i) return null;
    let a = (0, l.jsx)("span", { className: q.uk, "aria-hidden": !0 });
    return (0, l.jsxs)(o.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(q.pG, q.sL, q.kB),
        children: [
            s,
            null != i
                ? (0, l.jsxs)(l.Fragment, { children: [null != s ? a : null, (0, l.jsx)(V, { project: e, owner: i })] })
                : null,
        ],
    });
}
function Y(n) {
    let { guildId: e } = n,
        s = (0, c.bG)([y.A], () => y.A.getGuild(e), [e]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null != s
                ? (0, l.jsx)(N.Ay, { guild: s, size: N.Ay.Sizes.SMOL, active: !0, className: q.Wy, "aria-hidden": !0 })
                : null,
            (0, l.jsx)("span", { className: r()(q.p8, q.E8), children: s?.name ?? P.intl.string(F.default["6bhivN"]) }),
        ],
    });
}
function Z() {
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(j.UserIcon, { size: "xxs", color: "currentColor", className: q.Wy, "aria-hidden": !0 }),
            (0, l.jsx)("span", { className: r()(q.p8, q.E8), children: P.intl.string(F.default.KxFFKT) }),
        ],
    });
}
function J(n) {
    let { project: e, time: s, showOwner: i, showScope: a } = n,
        t = (0, A.vm)(e.owner_user_id),
        c = a ? (0, S.fL)(e) : null,
        d = null != s,
        u = i && null != t;
    if (!d && !u && !a) return null;
    let x = (0, l.jsx)("span", { className: q.uk, "aria-hidden": !0 });
    return (0, l.jsxs)(o.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(q.pG, q.sL, q.kB),
        children: [
            d ? (0, l.jsx)("span", { className: q.wP, children: s }) : null,
            u ? (0, l.jsxs)(l.Fragment, { children: [d ? x : null, (0, l.jsx)(V, { project: e, owner: t })] }) : null,
            a
                ? (0, l.jsxs)(l.Fragment, {
                      children: [d || u ? x : null, null != c ? (0, l.jsx)(Y, { guildId: c }) : (0, l.jsx)(Z, {})],
                  })
                : null,
        ],
    });
}
function X(n) {
    let { project: e, users: s } = n;
    return 0 === s.length
        ? null
        : (0, l.jsxs)("span", {
              className: q.ty,
              "aria-hidden": !0,
              children: [
                  (0, l.jsx)("span", { className: q.ap }),
                  (0, l.jsx)(o.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "none",
                      children: P.intl.string(F.default.vevJvV),
                  }),
                  (0, l.jsx)(w.n, {
                      users: s,
                      projectId: e.id,
                      guildId: e.guild_id ?? void 0,
                      size: "sm",
                      maxAvatars: 3,
                      interactive: !1,
                      className: q.hV,
                  }),
              ],
          });
}
function $(n) {
    let { project: e, hasDraft: s } = n,
        i = (0, S.fL)(e),
        a = (0, c.bG)([y.A], () => (null != i ? y.A.getGuild(i) : void 0), [i]);
    return (0, l.jsx)("span", {
        className: r()(q.Jk, { [q.Cw]: s }),
        "aria-hidden": !0,
        children:
            null != i
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          null != a
                              ? (0, l.jsx)(N.Ay, {
                                    guild: a,
                                    size: N.Ay.Sizes.SMOL,
                                    active: !0,
                                    className: q.Wy,
                                    "aria-hidden": !0,
                                })
                              : null,
                          (0, l.jsx)(o.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "none",
                              className: q.nC,
                              children: a?.name ?? P.intl.string(F.default["6bhivN"]),
                          }),
                      ],
                  })
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsx)(j.UserIcon, {
                              size: "xxs",
                              color: "currentColor",
                              className: q.Wy,
                              "aria-hidden": !0,
                          }),
                          (0, l.jsx)(o.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "none",
                              className: q.nC,
                              children: P.intl.string(F.default.KxFFKT),
                          }),
                      ],
                  }),
    });
}
function Q(n) {
    let { className: e } = n;
    return (0, l.jsxs)("span", {
        className: r()(q.qY, e),
        children: [
            (0, l.jsx)(m.PencilIcon, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, l.jsx)(o.E, {
                tag: "span",
                variant: "body-xs/medium",
                color: "none",
                children: P.intl.string(F.default.CSAaT0),
            }),
        ],
    });
}
function nn(n) {
    let { project: e, indicator: s, buttonRef: i, className: a } = n;
    return (0, l.jsxs)("span", {
        className: r()(q.Kk, a),
        children: [
            (0, l.jsx)("span", {
                className: r()(q.Mn, null != s ? U : void 0),
                children: (0, l.jsx)(R.A, { project: e, size: "card", className: q.Dp }),
            }),
            null != s ? (0, l.jsx)(K, { indicator: s, pointerTargetRef: i, className: q.ox }) : null,
        ],
    });
}
function ne(n) {
    let { name: e, inProgress: s, showDraft: i } = n;
    return (0, l.jsxs)("span", {
        className: q.DD,
        children: [
            (0, l.jsx)(o.E, {
                variant: "body-md/medium",
                color: "none",
                className: r()(q.UU, { [O.Hz]: s }),
                children: e,
            }),
            i ? (0, l.jsx)(Q, {}) : null,
        ],
    });
}
function ns(n) {
    let { status: e, unread: s, deleting: l, started: i } = (0, _.B$)(n),
        a = !l && "in_progress" === e,
        r = !l && s,
        t = [a ? P.intl.string(B.in_progress) : null, r ? P.intl.string(B.unread) : null].filter(Boolean).join(", ");
    return {
        deleting: l,
        started: i,
        inProgress: a,
        showUnread: r,
        showDraft: !l && "draft" === e,
        indicator: a ? "in_progress" : r ? "unread" : null,
        hiddenLabel: t,
    };
}
function nl(n) {
    let {
        project: e,
        onSelect: s,
        deleting: i,
        selected: a = !1,
        listItemId: t,
        ringTargetRef: c,
        buttonRef: o,
        describedById: u,
        onContextMenu: x,
        children: j,
    } = n;
    return (0, l.jsx)(d.D, {
        innerRef: o,
        className: r()(q.k0, { [q.wR]: null != t }),
        "data-list-item-id": t,
        focusProps: null != t ? { enabled: !1 } : { ringTarget: c },
        "aria-current": a ? "page" : void 0,
        "aria-describedby": u,
        tabIndex: i ? -1 : void 0,
        onMouseDown: i
            ? void 0
            : (n) => {
                  0 === n.button && (0, C.tf)(e.id);
              },
        onClick: i ? void 0 : () => s(e),
        onContextMenu: x,
        children: j,
    });
}
function ni(n) {
    let {
            project: e,
            onSelect: s,
            selected: a = !1,
            renderActions: t,
            onContextMenu: c,
            hideOwner: d = !1,
            wide: u = !1,
            showServer: x = !1,
            listItemId: j,
        } = n,
        { deleting: m, inProgress: N, showUnread: v, showDraft: y, indicator: b, hiddenLabel: A } = ns(e),
        I = (0, p.q)((0, h.wR)().theme),
        w = i.useRef(null),
        C = i.useRef(null),
        R = i.useId(),
        S = (0, _.wc)(e, u ? "full" : "abbreviated"),
        E = null == c || m ? void 0 : (n) => c(n, e),
        M = (0, l.jsx)(ne, { name: e.name, inProgress: N, showDraft: y }),
        k = "" !== A ? (0, l.jsx)(f.A, { children: A }) : null,
        L = (0, l.jsx)("span", {
            id: R,
            className: q.nz,
            children: m
                ? (0, l.jsx)(o.E, {
                      variant: "body-xs/normal",
                      color: "none",
                      className: r()(q.pG, q.sL),
                      children: P.intl.string(F.default.Yh5pAc),
                  })
                : N
                  ? (0, l.jsx)(H, { projectId: e.id })
                  : u
                    ? (0, l.jsx)(J, { project: e, time: S, showOwner: !d, showScope: x })
                    : d
                      ? null != S
                          ? (0, l.jsx)(o.E, {
                                variant: "body-xs/normal",
                                color: "none",
                                className: r()(q.pG, q.sL),
                                children: S,
                            })
                          : null
                      : (0, l.jsx)(W, { project: e, time: S }),
        });
    return null == s
        ? (0, l.jsx)("li", {
              className: r()(q.AS, { [q.Cp]: m }),
              "aria-busy": m,
              children: (0, l.jsxs)("div", {
                  className: r()(q.nM, q.bl, { [q.gy]: v }),
                  onContextMenu: E,
                  children: [
                      (0, l.jsx)(nn, { project: e, indicator: b }),
                      (0, l.jsxs)("span", { className: q.rf, children: [M, L] }),
                      k,
                      null == t || m ? null : (0, l.jsx)("div", { className: q.a7, children: t(e) }),
                  ],
              }),
          })
        : (0, l.jsxs)("li", {
              className: r()(q.AS, { [q.Cp]: m, [q.vX]: null != t && !u, [q.f1]: u, [q.kk]: I }),
              "aria-busy": m,
              children: [
                  (0, l.jsxs)("div", {
                      ref: w,
                      className: r()(q.nM, { [q.SO]: u, [q.wH]: a, [q.gy]: v }),
                      children: [
                          (0, l.jsx)(nn, { project: e, indicator: b, buttonRef: C }),
                          (0, l.jsxs)("span", {
                              className: q.rf,
                              children: [
                                  (0, l.jsxs)(nl, {
                                      project: e,
                                      onSelect: s,
                                      deleting: m,
                                      selected: a,
                                      listItemId: j,
                                      ringTargetRef: w,
                                      buttonRef: C,
                                      describedById: R,
                                      onContextMenu: E,
                                      children: [M, k],
                                  }),
                                  L,
                              ],
                          }),
                      ],
                  }),
                  null != t
                      ? (0, l.jsx)("div", {
                            className: r()(q.XI, { [q.Rn]: m }),
                            children: m ? (0, l.jsx)(g.y, { type: g.t.SPINNING_CIRCLE_SIMPLE }) : t(e),
                        })
                      : null,
              ],
          });
}
function na(n) {
    let {
            project: e,
            onSelect: s,
            renderActions: a,
            onContextMenu: t,
            hideOwner: d = !1,
            showServer: u = !1,
            listItemId: x,
        } = n,
        { deleting: j, started: m, inProgress: N, showUnread: v, showDraft: b, indicator: A, hiddenLabel: w } = ns(e),
        C = u ? (0, S.fL)(e) : null,
        R = (0, c.bG)([y.A], () => (null != C ? y.A.getGuild(C) : void 0), [C]),
        E = (0, I.Ay)(e.id, e.guild_id ?? void 0, { subscribePresence: !0 }),
        M = j ? [] : E,
        k = [
            u ? (null != C ? (R?.name ?? P.intl.string(F.default["6bhivN"])) : P.intl.string(F.default.KxFFKT)) : null,
            (0, I.xU)(M),
            "" !== w ? w : null,
        ]
            .filter(Boolean)
            .join(", "),
        L = (0, p.q)((0, h.wR)().theme),
        z = i.useRef(null),
        D = i.useRef(null),
        T = i.useId(),
        B = (0, _.wc)(e, "full"),
        U = null == t || j ? void 0 : (n) => t(n, e),
        K = (0, l.jsx)(ne, { name: e.name, inProgress: N, showDraft: !1 }),
        O = "" !== k ? (0, l.jsx)(f.A, { children: k }) : null;
    return (0, l.jsxs)("li", {
        className: r()(q.ux, { [q.Cp]: j, [q.kk]: L }),
        "aria-busy": j,
        children: [
            (0, l.jsxs)("div", {
                ref: z,
                className: r()(q.H0, { [q.Lz]: null == s, [q.gy]: v }),
                onContextMenu: null == s ? U : void 0,
                children: [
                    (0, l.jsxs)("span", {
                        className: q.cR,
                        children: [
                            (0, l.jsx)(G.A, { project: e, started: m, className: q.DT }),
                            (0, l.jsx)(X, { project: e, users: M }),
                            u ? (0, l.jsx)($, { project: e, hasDraft: b }) : null,
                            b ? (0, l.jsx)(Q, { className: q.UN }) : null,
                        ],
                    }),
                    (0, l.jsxs)("span", {
                        className: q.iV,
                        children: [
                            (0, l.jsx)(nn, { project: e, indicator: A, buttonRef: null != s ? D : void 0 }),
                            (0, l.jsxs)("span", {
                                className: q.rf,
                                children: [
                                    null == s
                                        ? K
                                        : (0, l.jsxs)(nl, {
                                              project: e,
                                              onSelect: s,
                                              deleting: j,
                                              listItemId: x,
                                              ringTargetRef: z,
                                              buttonRef: D,
                                              describedById: T,
                                              onContextMenu: U,
                                              children: [K, O],
                                          }),
                                    (0, l.jsx)("span", {
                                        id: T,
                                        className: q.nz,
                                        children: j
                                            ? (0, l.jsx)(o.E, {
                                                  variant: "body-xs/normal",
                                                  color: "none",
                                                  className: r()(q.pG, q.sL),
                                                  children: P.intl.string(F.default.Yh5pAc),
                                              })
                                            : N
                                              ? (0, l.jsx)(H, { projectId: e.id })
                                              : (0, l.jsx)(J, { project: e, time: B, showOwner: !d, showScope: !1 }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    null == s ? O : null,
                ],
            }),
            null != a
                ? (0, l.jsx)("div", {
                      className: r()(q.Lw, { [q.Rn]: j }),
                      children: j ? (0, l.jsx)(g.y, { type: g.t.SPINNING_CIRCLE_SIMPLE }) : a(e),
                  })
                : null,
        ],
    });
}
let nr = i.memo(function (n) {
    let { view: e = "list", ...s } = n;
    return "grid" === e ? (0, l.jsx)(na, { ...s }) : (0, l.jsx)(ni, { ...s });
});
var nt = s(831727);
function nc(n) {
    let {
        projects: e,
        onSelect: s,
        selectedProjectId: i = null,
        renderProjectActions: a,
        onProjectContextMenu: c,
        listRef: o,
        hideOwner: d = !1,
        wide: u,
        showServer: x = !1,
        listNavigatorId: j,
        view: m = "list",
        className: p,
    } = n;
    return (0, l.jsx)("ul", {
        ref: o,
        className: r()("list" === m ? nt.p : nt.V, p),
        children: e.map((n) =>
            (0, l.jsx)(
                nr,
                {
                    view: m,
                    project: n,
                    onSelect: s,
                    selected: n.id === i,
                    renderActions: a,
                    onContextMenu: c,
                    hideOwner: "function" == typeof d ? d(n) : d,
                    wide: u,
                    showServer: x,
                    listItemId: null != j ? (0, t.t$)(j, n.id) : void 0,
                },
                n.id,
            ),
        ),
    });
}
