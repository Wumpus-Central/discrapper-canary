l.d(n, { A: () => eu });
var s = l(477900),
    t = l(582128),
    r = l(503698),
    i = l.n(r),
    a = l(602034),
    u = l(855986),
    d = l(834730),
    o = l(939249),
    c = l(97808),
    x = l(778712),
    j = l(950305),
    m = l(22231),
    p = l(366010),
    h = l(38021),
    f = l(140735),
    g = l(289873),
    N = l(682163),
    v = l(342296),
    y = l(71393),
    A = l(427262),
    b = l(503275),
    I = l(723678),
    w = l(649361),
    C = l(233470),
    R = l(845079),
    S = l(313537),
    _ = l(219956),
    E = l(731084),
    M = l(115982),
    L = l(966507),
    k = l(245179),
    G = l(886540),
    z = l(191348),
    F = l(866665),
    P = l(215380),
    D = l(146587),
    T = l(426010);
let U = { in_progress: P.default["Y8pS+n"], unread: P.default["N+3Pzk"] },
    K = T.w5;
function B(e) {
    let { indicator: n, pointerTargetRef: l, className: t } = e,
        r =
            null == l
                ? void 0
                : (e) => {
                      let n = l.current;
                      null == n || n.dispatchEvent(new MouseEvent(e.type, e.nativeEvent)) || e.preventDefault();
                  };
    return (0, s.jsx)(F.m, {
        text: D.intl.string(U[n]),
        position: "top",
        ariaHidden: !0,
        children: (0, s.jsx)("span", {
            className: i()(T.h5, t),
            "aria-hidden": !0,
            onMouseDown: r,
            onClick: r,
            onContextMenu: r,
            children:
                "in_progress" === n
                    ? (0, s.jsx)(g.y, { type: g.t.SPINNING_CIRCLE_SIMPLE, className: T.u1, itemClassName: T.pu })
                    : (0, s.jsx)("span", { className: T.Zm }),
        }),
    });
}
var H = l(162052),
    O = l(269392);
function V(e) {
    let n,
        l,
        { projectId: t } = e,
        r =
            ((n = (0, u.bG)([k.A], () => k.A.getModelRetry(t), [t])),
            (l = (0, L.A)(n)),
            (0, u.bG)(
                [k.A],
                () => {
                    let e = (0, G.Ji)(k.A.getMessages(t));
                    return null == e
                        ? null
                        : ((0, M.w)(e.steps) ??
                              (0, E.Dy)(
                                  {
                                      activity: k.A.getThinkingActivity(t),
                                      compacting: k.A.isCompacting(t),
                                      retry: n,
                                      saving: k.A.isSaving(t),
                                  },
                                  l,
                              ));
                },
                [t, n, l],
            ));
    return (0, s.jsx)(d.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(O.pG, H.Hz),
        "aria-hidden": !0,
        children: r ?? D.intl.string(P.default["Y8pS+n"]),
    });
}
function W(e) {
    let { project: n, owner: l } = e,
        r = (0, A.tx)(l) ?? l.username,
        a = t.useRef(null);
    return (0, s.jsx)(v.A, {
        targetElementRef: a,
        user: l,
        guildId: n.guild_id,
        children: (e) =>
            (0, s.jsxs)(o.D, {
                ...e,
                innerRef: a,
                tag: "span",
                className: O.qQ,
                "aria-label": D.intl.formatToPlainString(D.t["8yRya1"], { name: r }),
                children: [
                    (0, s.jsx)(c.eu, {
                        src: l.getAvatarURL(n.guild_id, (0, x.FT)(x._3.SIZE_16)),
                        size: x._3.SIZE_16,
                        className: O.Wy,
                        "aria-hidden": !0,
                    }),
                    (0, s.jsx)("span", { className: i()(O.p8, O.LC), children: r }),
                ],
            }),
    });
}
function Y(e) {
    let { project: n, time: l } = e,
        t = (0, b.vm)(n.owner_user_id);
    if (null == l && null == t) return null;
    let r = (0, s.jsx)("span", { className: O.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(d.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(O.pG, O.sL, O.kB),
        children: [
            l,
            null != t
                ? (0, s.jsxs)(s.Fragment, { children: [null != l ? r : null, (0, s.jsx)(W, { project: n, owner: t })] })
                : null,
        ],
    });
}
function Z(e) {
    let { guildId: n } = e,
        l = (0, u.bG)([y.A], () => y.A.getGuild(n), [n]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != l
                ? (0, s.jsx)(N.Ay, { guild: l, size: N.Ay.Sizes.SMOL, active: !0, className: O.Wy, "aria-hidden": !0 })
                : null,
            (0, s.jsx)("span", { className: i()(O.p8, O.E8), children: l?.name ?? D.intl.string(P.default["6bhivN"]) }),
        ],
    });
}
function q() {
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(j.UserIcon, { size: "xxs", color: "currentColor", className: O.Wy, "aria-hidden": !0 }),
            (0, s.jsx)("span", { className: i()(O.p8, O.E8), children: D.intl.string(P.default.KxFFKT) }),
        ],
    });
}
function J(e) {
    let { project: n, time: l, showOwner: t, showScope: r } = e,
        a = (0, b.vm)(n.owner_user_id),
        u = r ? (0, S.fL)(n) : null,
        o = null != l,
        c = t && null != a;
    if (!o && !c && !r) return null;
    let x = (0, s.jsx)("span", { className: O.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(d.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(O.pG, O.sL, O.kB),
        children: [
            o ? (0, s.jsx)("span", { className: O.wP, children: l }) : null,
            c ? (0, s.jsxs)(s.Fragment, { children: [o ? x : null, (0, s.jsx)(W, { project: n, owner: a })] }) : null,
            r
                ? (0, s.jsxs)(s.Fragment, {
                      children: [o || c ? x : null, null != u ? (0, s.jsx)(Z, { guildId: u }) : (0, s.jsx)(q, {})],
                  })
                : null,
        ],
    });
}
function X(e) {
    let { project: n, users: l } = e;
    return 0 === l.length
        ? null
        : (0, s.jsxs)("span", {
              className: O.ty,
              "aria-hidden": !0,
              children: [
                  (0, s.jsx)("span", { className: O.ap }),
                  (0, s.jsx)(d.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "none",
                      children: D.intl.string(P.default.vevJvV),
                  }),
                  (0, s.jsx)(w.n, {
                      users: l,
                      projectId: n.id,
                      guildId: n.guild_id ?? void 0,
                      size: "sm",
                      maxAvatars: 3,
                      interactive: !1,
                      className: O.hV,
                  }),
              ],
          });
}
function $(e) {
    let { project: n, hasDraft: l } = e,
        t = (0, S.fL)(n),
        r = (0, u.bG)([y.A], () => (null != t ? y.A.getGuild(t) : void 0), [t]);
    return (0, s.jsx)("span", {
        className: i()(O.Jk, { [O.Cw]: l }),
        "aria-hidden": !0,
        children:
            null != t
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          null != r
                              ? (0, s.jsx)(N.Ay, {
                                    guild: r,
                                    size: N.Ay.Sizes.SMOL,
                                    active: !0,
                                    className: O.Wy,
                                    "aria-hidden": !0,
                                })
                              : null,
                          (0, s.jsx)(d.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "none",
                              className: O.nC,
                              children: r?.name ?? D.intl.string(P.default["6bhivN"]),
                          }),
                      ],
                  })
                : (0, s.jsxs)(s.Fragment, {
                      children: [
                          (0, s.jsx)(j.UserIcon, {
                              size: "xxs",
                              color: "currentColor",
                              className: O.Wy,
                              "aria-hidden": !0,
                          }),
                          (0, s.jsx)(d.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "none",
                              className: O.nC,
                              children: D.intl.string(P.default.KxFFKT),
                          }),
                      ],
                  }),
    });
}
function Q(e) {
    let { className: n } = e;
    return (0, s.jsxs)("span", {
        className: i()(O.qY, n),
        children: [
            (0, s.jsx)(m.PencilIcon, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, s.jsx)(d.E, {
                tag: "span",
                variant: "body-xs/medium",
                color: "none",
                children: D.intl.string(P.default.CSAaT0),
            }),
        ],
    });
}
function ee(e) {
    let { project: n, indicator: l, buttonRef: t, className: r } = e;
    return (0, s.jsxs)("span", {
        className: i()(O.Kk, r),
        children: [
            (0, s.jsx)("span", {
                className: i()(O.Mn, null != l ? K : void 0),
                children: (0, s.jsx)(R.A, { project: n, size: "card", className: O.Dp }),
            }),
            null != l ? (0, s.jsx)(B, { indicator: l, pointerTargetRef: t, className: O.ox }) : null,
        ],
    });
}
function en(e) {
    let { name: n, inProgress: l, showDraft: t } = e;
    return (0, s.jsxs)("span", {
        className: O.DD,
        children: [
            (0, s.jsx)(d.E, {
                variant: "body-md/medium",
                color: "none",
                className: i()(O.UU, { [H.Hz]: l }),
                children: n,
            }),
            t ? (0, s.jsx)(Q, {}) : null,
        ],
    });
}
function el(e) {
    let { status: n, unread: l, deleting: s, started: t } = (0, _.B$)(e),
        r = !s && "in_progress" === n,
        i = !s && l,
        a = [r ? D.intl.string(U.in_progress) : null, i ? D.intl.string(U.unread) : null].filter(Boolean).join(", ");
    return {
        deleting: s,
        started: t,
        inProgress: r,
        showUnread: i,
        showDraft: !s && "draft" === n,
        indicator: r ? "in_progress" : i ? "unread" : null,
        hiddenLabel: a,
    };
}
function es(e) {
    let {
        project: n,
        onSelect: l,
        deleting: t,
        selected: r = !1,
        listItemId: a,
        ringTargetRef: u,
        buttonRef: d,
        describedById: c,
        onContextMenu: x,
        children: j,
    } = e;
    return (0, s.jsx)(o.D, {
        innerRef: d,
        className: i()(O.k0, { [O.wR]: null != a }),
        "data-list-item-id": a,
        focusProps: null != a ? { enabled: !1 } : { ringTarget: u },
        "aria-current": r ? "page" : void 0,
        "aria-describedby": c,
        tabIndex: t ? -1 : void 0,
        onMouseDown: t
            ? void 0
            : (e) => {
                  0 === e.button && (0, C.tf)(n.id);
              },
        onClick: t ? void 0 : () => l(n),
        onContextMenu: x,
        children: j,
    });
}
function et(e) {
    let {
            project: n,
            onSelect: l,
            selected: r = !1,
            renderActions: a,
            onContextMenu: u,
            hideOwner: o = !1,
            wide: c = !1,
            showServer: x = !1,
            listItemId: j,
        } = e,
        { deleting: m, inProgress: N, showUnread: v, showDraft: y, indicator: A, hiddenLabel: b } = el(n),
        I = (0, p.q)((0, h.wR)().theme),
        w = t.useRef(null),
        C = t.useRef(null),
        R = t.useId(),
        S = (0, _.wc)(n, c ? "full" : "abbreviated"),
        E = null == u || m ? void 0 : (e) => u(e, n),
        M = (0, s.jsx)(en, { name: n.name, inProgress: N, showDraft: y }),
        L = "" !== b ? (0, s.jsx)(f.A, { children: b }) : null,
        k = (0, s.jsx)("span", {
            id: R,
            className: O.nz,
            children: m
                ? (0, s.jsx)(d.E, {
                      variant: "body-xs/normal",
                      color: "none",
                      className: i()(O.pG, O.sL),
                      children: D.intl.string(P.default.Yh5pAc),
                  })
                : N
                  ? (0, s.jsx)(V, { projectId: n.id })
                  : c
                    ? (0, s.jsx)(J, { project: n, time: S, showOwner: !o, showScope: x })
                    : o
                      ? null != S
                          ? (0, s.jsx)(d.E, {
                                variant: "body-xs/normal",
                                color: "none",
                                className: i()(O.pG, O.sL),
                                children: S,
                            })
                          : null
                      : (0, s.jsx)(Y, { project: n, time: S }),
        });
    return null == l
        ? (0, s.jsx)("li", {
              className: i()(O.AS, { [O.Cp]: m }),
              "aria-busy": m,
              children: (0, s.jsxs)("div", {
                  className: i()(O.nM, O.bl, { [O.gy]: v }),
                  onContextMenu: E,
                  children: [
                      (0, s.jsx)(ee, { project: n, indicator: A }),
                      (0, s.jsxs)("span", { className: O.rf, children: [M, k] }),
                      L,
                      null == a || m ? null : (0, s.jsx)("div", { className: O.a7, children: a(n) }),
                  ],
              }),
          })
        : (0, s.jsxs)("li", {
              className: i()(O.AS, { [O.Cp]: m, [O.vX]: null != a && !c, [O.f1]: c, [O.kk]: I }),
              "aria-busy": m,
              children: [
                  (0, s.jsxs)("div", {
                      ref: w,
                      className: i()(O.nM, { [O.SO]: c, [O.wH]: r, [O.gy]: v }),
                      children: [
                          (0, s.jsx)(ee, { project: n, indicator: A, buttonRef: C }),
                          (0, s.jsxs)("span", {
                              className: O.rf,
                              children: [
                                  (0, s.jsxs)(es, {
                                      project: n,
                                      onSelect: l,
                                      deleting: m,
                                      selected: r,
                                      listItemId: j,
                                      ringTargetRef: w,
                                      buttonRef: C,
                                      describedById: R,
                                      onContextMenu: E,
                                      children: [M, L],
                                  }),
                                  k,
                              ],
                          }),
                      ],
                  }),
                  null != a
                      ? (0, s.jsx)("div", {
                            className: i()(O.XI, { [O.Rn]: m }),
                            children: m ? (0, s.jsx)(g.y, { type: g.t.SPINNING_CIRCLE_SIMPLE }) : a(n),
                        })
                      : null,
              ],
          });
}
function er(e) {
    let {
            project: n,
            onSelect: l,
            renderActions: r,
            onContextMenu: a,
            hideOwner: o = !1,
            showServer: c = !1,
            listItemId: x,
        } = e,
        { deleting: j, started: m, inProgress: N, showUnread: v, showDraft: A, indicator: b, hiddenLabel: w } = el(n),
        C = c ? (0, S.fL)(n) : null,
        R = (0, u.bG)([y.A], () => (null != C ? y.A.getGuild(C) : void 0), [C]),
        E = (0, I.Ay)(n.id, n.guild_id ?? void 0, { subscribePresence: !0 }),
        M = j ? [] : E,
        L = [
            c ? (null != C ? (R?.name ?? D.intl.string(P.default["6bhivN"])) : D.intl.string(P.default.KxFFKT)) : null,
            (0, I.xU)(M),
            "" !== w ? w : null,
        ]
            .filter(Boolean)
            .join(", "),
        k = (0, p.q)((0, h.wR)().theme),
        G = t.useRef(null),
        F = t.useRef(null),
        T = t.useId(),
        U = (0, _.wc)(n, "full"),
        K = null == a || j ? void 0 : (e) => a(e, n),
        B = (0, s.jsx)(en, { name: n.name, inProgress: N, showDraft: !1 }),
        H = "" !== L ? (0, s.jsx)(f.A, { children: L }) : null;
    return (0, s.jsxs)("li", {
        className: i()(O.ux, { [O.Cp]: j, [O.kk]: k }),
        "aria-busy": j,
        children: [
            (0, s.jsxs)("div", {
                ref: G,
                className: i()(O.H0, { [O.Lz]: null == l, [O.gy]: v }),
                onContextMenu: null == l ? K : void 0,
                children: [
                    (0, s.jsxs)("span", {
                        className: O.cR,
                        children: [
                            (0, s.jsx)(z.A, { project: n, started: m, className: O.DT }),
                            (0, s.jsx)(X, { project: n, users: M }),
                            c ? (0, s.jsx)($, { project: n, hasDraft: A }) : null,
                            A ? (0, s.jsx)(Q, { className: O.UN }) : null,
                        ],
                    }),
                    (0, s.jsxs)("span", {
                        className: O.iV,
                        children: [
                            (0, s.jsx)(ee, { project: n, indicator: b, buttonRef: null != l ? F : void 0 }),
                            (0, s.jsxs)("span", {
                                className: O.rf,
                                children: [
                                    null == l
                                        ? B
                                        : (0, s.jsxs)(es, {
                                              project: n,
                                              onSelect: l,
                                              deleting: j,
                                              listItemId: x,
                                              ringTargetRef: G,
                                              buttonRef: F,
                                              describedById: T,
                                              onContextMenu: K,
                                              children: [B, H],
                                          }),
                                    (0, s.jsx)("span", {
                                        id: T,
                                        className: O.nz,
                                        children: j
                                            ? (0, s.jsx)(d.E, {
                                                  variant: "body-xs/normal",
                                                  color: "none",
                                                  className: i()(O.pG, O.sL),
                                                  children: D.intl.string(P.default.Yh5pAc),
                                              })
                                            : N
                                              ? (0, s.jsx)(V, { projectId: n.id })
                                              : (0, s.jsx)(J, { project: n, time: U, showOwner: !o, showScope: !1 }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    null == l ? H : null,
                ],
            }),
            null != r
                ? (0, s.jsx)("div", {
                      className: i()(O.Lw, { [O.Rn]: j }),
                      children: j ? (0, s.jsx)(g.y, { type: g.t.SPINNING_CIRCLE_SIMPLE }) : r(n),
                  })
                : null,
        ],
    });
}
let ei = t.memo(function (e) {
    let { view: n = "list", ...l } = e;
    return "grid" === n ? (0, s.jsx)(er, { ...l }) : (0, s.jsx)(et, { ...l });
});
var ea = l(831727);
function eu(e) {
    let {
        projects: n,
        onSelect: l,
        selectedProjectId: t = null,
        renderProjectActions: r,
        onProjectContextMenu: u,
        listRef: d,
        hideOwner: o = !1,
        wide: c,
        showServer: x = !1,
        listNavigatorId: j,
        view: m = "list",
        className: p,
    } = e;
    return (0, s.jsx)("ul", {
        ref: d,
        className: i()("list" === m ? ea.p : ea.V, p),
        children: n.map((e) =>
            (0, s.jsx)(
                ei,
                {
                    view: m,
                    project: e,
                    onSelect: l,
                    selected: e.id === t,
                    renderActions: r,
                    onContextMenu: u,
                    hideOwner: "function" == typeof o ? o(e) : o,
                    wide: c,
                    showServer: x,
                    listItemId: null != j ? (0, a.t$)(j, e.id) : void 0,
                },
                e.id,
            ),
        ),
    });
}
