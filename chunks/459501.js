l.d(e, { A: () => nl });
var s = l(477900),
    r = l(582128),
    t = l(503698),
    i = l.n(t),
    a = l(602034),
    c = l(855986),
    o = l(834730),
    u = l(939249),
    d = l(97808),
    x = l(778712),
    j = l(22231),
    m = l(366010),
    p = l(38021),
    h = l(140735),
    f = l(289873),
    N = l(682163),
    g = l(342296),
    v = l(71393),
    y = l(427262),
    b = l(503275),
    I = l(233470),
    w = l(845079),
    A = l(313537),
    C = l(219956),
    R = l(731084),
    _ = l(115982),
    S = l(966507),
    E = l(513425),
    L = l(886540),
    M = l(191348),
    k = l(866665),
    D = l(215380),
    G = l(146587),
    P = l(426010);
let z = { in_progress: D.default["Y8pS+n"], unread: D.default["N+3Pzk"] },
    T = P.w5;
function B(n) {
    let { indicator: e, pointerTargetRef: l, className: r } = n,
        t =
            null == l
                ? void 0
                : (n) => {
                      let e = l.current;
                      null == e || e.dispatchEvent(new MouseEvent(n.type, n.nativeEvent)) || n.preventDefault();
                  };
    return (0, s.jsx)(k.m, {
        text: G.intl.string(z[e]),
        position: "top",
        ariaHidden: !0,
        children: (0, s.jsx)("span", {
            className: i()(P.h5, r),
            "aria-hidden": !0,
            onMouseDown: t,
            onClick: t,
            onContextMenu: t,
            children:
                "in_progress" === e
                    ? (0, s.jsx)(f.y, { type: f.t.SPINNING_CIRCLE_SIMPLE, className: P.u1, itemClassName: P.pu })
                    : (0, s.jsx)("span", { className: P.Zm }),
        }),
    });
}
var F = l(162052),
    H = l(269392);
function Y(n) {
    let e,
        l,
        { projectId: r } = n,
        t =
            ((e = (0, c.bG)([E.A], () => E.A.getModelRetry(r), [r])),
            (l = (0, S.A)(e)),
            (0, c.bG)(
                [E.A],
                () => {
                    let n = (0, L.Ji)(E.A.getMessages(r));
                    return null == n
                        ? null
                        : ((0, _.w)(n.steps) ??
                              (0, R.Dy)(
                                  {
                                      activity: E.A.getThinkingActivity(r),
                                      compacting: E.A.isCompacting(r),
                                      retry: e,
                                      saving: E.A.isSaving(r),
                                  },
                                  l,
                              ));
                },
                [r, e, l],
            ));
    return (0, s.jsx)(o.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(H.pG, F.Hz),
        "aria-hidden": !0,
        children: t ?? G.intl.string(D.default["Y8pS+n"]),
    });
}
function Z(n) {
    let { project: e, owner: l } = n,
        t = (0, y.tx)(l) ?? l.username,
        a = r.useRef(null);
    return (0, s.jsx)(g.A, {
        targetElementRef: a,
        user: l,
        guildId: e.guild_id,
        children: (n) =>
            (0, s.jsxs)(u.D, {
                ...n,
                innerRef: a,
                tag: "span",
                className: H.qQ,
                "aria-label": G.intl.formatToPlainString(G.t["8yRya1"], { name: t }),
                children: [
                    (0, s.jsx)(d.eu, {
                        src: l.getAvatarURL(e.guild_id, (0, x.FT)(x._3.SIZE_16)),
                        size: x._3.SIZE_16,
                        className: H.Wy,
                        "aria-hidden": !0,
                    }),
                    (0, s.jsx)("span", { className: i()(H.p8, H.LC), children: t }),
                ],
            }),
    });
}
function q(n) {
    let { project: e, time: l } = n,
        r = (0, b.vm)(e.owner_user_id);
    if (null == l && null == r) return null;
    let t = (0, s.jsx)("span", { className: H.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(o.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(H.pG, H.sL, H.kB),
        children: [
            l,
            null != r
                ? (0, s.jsxs)(s.Fragment, { children: [null != l ? t : null, (0, s.jsx)(Z, { project: e, owner: r })] })
                : null,
        ],
    });
}
function O(n) {
    let { guildId: e } = n,
        l = (0, c.bG)([v.A], () => v.A.getGuild(e), [e]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != l
                ? (0, s.jsx)(N.Ay, { guild: l, size: N.Ay.Sizes.SMOL, active: !0, className: H.Wy, "aria-hidden": !0 })
                : null,
            (0, s.jsx)("span", { className: i()(H.p8, H.E8), children: l?.name ?? G.intl.string(D.default["6bhivN"]) }),
        ],
    });
}
function U(n) {
    let { project: e, time: l, showOwner: r, serverId: t } = n,
        a = (0, b.vm)(e.owner_user_id),
        c = null != l,
        u = r && null != a;
    if (!c && !u && null == t) return null;
    let d = (0, s.jsx)("span", { className: H.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(o.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(H.pG, H.sL, H.kB),
        children: [
            c ? (0, s.jsx)("span", { className: H.wP, children: l }) : null,
            u ? (0, s.jsxs)(s.Fragment, { children: [c ? d : null, (0, s.jsx)(Z, { project: e, owner: a })] }) : null,
            null != t
                ? (0, s.jsxs)(s.Fragment, { children: [c || u ? d : null, (0, s.jsx)(O, { guildId: t })] })
                : null,
        ],
    });
}
function V(n) {
    let { className: e } = n;
    return (0, s.jsxs)("span", {
        className: i()(H.qY, e),
        children: [
            (0, s.jsx)(j.PencilIcon, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, s.jsx)(o.E, {
                tag: "span",
                variant: "body-xs/medium",
                color: "none",
                children: G.intl.string(D.default.CSAaT0),
            }),
        ],
    });
}
function W(n) {
    let { project: e, indicator: l, buttonRef: r, className: t } = n;
    return (0, s.jsxs)("span", {
        className: i()(H.Kk, t),
        children: [
            (0, s.jsx)("span", {
                className: i()(H.Mn, null != l ? T : void 0),
                children: (0, s.jsx)(w.A, { project: e, size: "card", className: H.Dp }),
            }),
            null != l ? (0, s.jsx)(B, { indicator: l, pointerTargetRef: r, className: H.ox }) : null,
        ],
    });
}
function X(n) {
    let { name: e, inProgress: l, showDraft: r } = n;
    return (0, s.jsxs)("span", {
        className: H.DD,
        children: [
            (0, s.jsx)(o.E, {
                variant: "body-md/medium",
                color: "none",
                className: i()(H.UU, { [F.Hz]: l }),
                children: e,
            }),
            r ? (0, s.jsx)(V, {}) : null,
        ],
    });
}
function $(n) {
    let { status: e, unread: l, deleting: s, started: r } = (0, C.B$)(n),
        t = !s && "in_progress" === e,
        i = !s && l,
        a = [t ? G.intl.string(z.in_progress) : null, i ? G.intl.string(z.unread) : null].filter(Boolean).join(", ");
    return {
        deleting: s,
        started: r,
        inProgress: t,
        showUnread: i,
        showDraft: !s && "draft" === e,
        indicator: t ? "in_progress" : i ? "unread" : null,
        hiddenLabel: a,
    };
}
function J(n) {
    let {
        project: e,
        onSelect: l,
        deleting: r,
        selected: t = !1,
        listItemId: a,
        ringTargetRef: c,
        buttonRef: o,
        describedById: d,
        onContextMenu: x,
        children: j,
    } = n;
    return (0, s.jsx)(u.D, {
        innerRef: o,
        className: i()(H.k0, { [H.wR]: null != a }),
        "data-list-item-id": a,
        focusProps: null != a ? { enabled: !1 } : { ringTarget: c },
        "aria-current": t ? "page" : void 0,
        "aria-describedby": d,
        tabIndex: r ? -1 : void 0,
        onMouseDown: r
            ? void 0
            : (n) => {
                  0 === n.button && (0, I.tf)(e.id);
              },
        onClick: r ? void 0 : () => l(e),
        onContextMenu: x,
        children: j,
    });
}
function K(n) {
    let {
            project: e,
            onSelect: l,
            selected: t = !1,
            renderActions: a,
            onContextMenu: c,
            hideOwner: u = !1,
            wide: d = !1,
            showServer: x = !1,
            listItemId: j,
        } = n,
        { deleting: N, inProgress: g, showUnread: v, showDraft: y, indicator: b, hiddenLabel: I } = $(e),
        w = (0, m.q)((0, p.wR)().theme),
        R = r.useRef(null),
        _ = r.useRef(null),
        S = r.useId(),
        E = d && x ? (0, A.fL)(e) : null,
        L = (0, C.wc)(e, d ? "full" : "abbreviated"),
        M = null == c || N ? void 0 : (n) => c(n, e),
        k = (0, s.jsx)(X, { name: e.name, inProgress: g, showDraft: y }),
        P = "" !== I ? (0, s.jsx)(h.A, { children: I }) : null,
        z = (0, s.jsx)("span", {
            id: S,
            className: H.nz,
            children: N
                ? (0, s.jsx)(o.E, {
                      variant: "body-xs/normal",
                      color: "none",
                      className: i()(H.pG, H.sL),
                      children: G.intl.string(D.default.Yh5pAc),
                  })
                : g
                  ? (0, s.jsx)(Y, { projectId: e.id })
                  : d
                    ? (0, s.jsx)(U, { project: e, time: L, showOwner: !u, serverId: E })
                    : u
                      ? null != L
                          ? (0, s.jsx)(o.E, {
                                variant: "body-xs/normal",
                                color: "none",
                                className: i()(H.pG, H.sL),
                                children: L,
                            })
                          : null
                      : (0, s.jsx)(q, { project: e, time: L }),
        });
    return null == l
        ? (0, s.jsx)("li", {
              className: i()(H.AS, { [H.Cp]: N }),
              "aria-busy": N,
              children: (0, s.jsxs)("div", {
                  className: i()(H.nM, H.bl, { [H.gy]: v }),
                  onContextMenu: M,
                  children: [
                      (0, s.jsx)(W, { project: e, indicator: b }),
                      (0, s.jsxs)("span", { className: H.rf, children: [k, z] }),
                      P,
                      null == a || N ? null : (0, s.jsx)("div", { className: H.a7, children: a(e) }),
                  ],
              }),
          })
        : (0, s.jsxs)("li", {
              className: i()(H.AS, { [H.Cp]: N, [H.vX]: null != a && !d, [H.f1]: d, [H.kk]: w }),
              "aria-busy": N,
              children: [
                  (0, s.jsxs)("div", {
                      ref: R,
                      className: i()(H.nM, { [H.SO]: d, [H.wH]: t, [H.gy]: v }),
                      children: [
                          (0, s.jsx)(W, { project: e, indicator: b, buttonRef: _ }),
                          (0, s.jsxs)("span", {
                              className: H.rf,
                              children: [
                                  (0, s.jsxs)(J, {
                                      project: e,
                                      onSelect: l,
                                      deleting: N,
                                      selected: t,
                                      listItemId: j,
                                      ringTargetRef: R,
                                      buttonRef: _,
                                      describedById: S,
                                      onContextMenu: M,
                                      children: [k, P],
                                  }),
                                  z,
                              ],
                          }),
                      ],
                  }),
                  null != a
                      ? (0, s.jsx)("div", {
                            className: i()(H.XI, { [H.Rn]: N }),
                            children: N ? (0, s.jsx)(f.y, { type: f.t.SPINNING_CIRCLE_SIMPLE }) : a(e),
                        })
                      : null,
              ],
          });
}
function Q(n) {
    let { project: e, onSelect: l, renderActions: t, onContextMenu: a, hideOwner: c = !1, listItemId: u } = n,
        { deleting: d, started: x, inProgress: j, showUnread: N, showDraft: g, indicator: v, hiddenLabel: y } = $(e),
        b = (0, m.q)((0, p.wR)().theme),
        I = r.useRef(null),
        w = r.useRef(null),
        A = r.useId(),
        R = (0, C.wc)(e, "full"),
        _ = null == a || d ? void 0 : (n) => a(n, e),
        S = (0, s.jsx)(X, { name: e.name, inProgress: j, showDraft: !1 }),
        E = "" !== y ? (0, s.jsx)(h.A, { children: y }) : null;
    return (0, s.jsxs)("li", {
        className: i()(H.ux, { [H.Cp]: d, [H.kk]: b }),
        "aria-busy": d,
        children: [
            (0, s.jsxs)("div", {
                ref: I,
                className: i()(H.H0, { [H.Lz]: null == l, [H.gy]: N }),
                onContextMenu: null == l ? _ : void 0,
                children: [
                    (0, s.jsxs)("span", {
                        className: H.cR,
                        children: [
                            (0, s.jsx)(M.A, { project: e, started: x, className: H.DT }),
                            g ? (0, s.jsx)(V, { className: H.UN }) : null,
                        ],
                    }),
                    (0, s.jsxs)("span", {
                        className: H.iV,
                        children: [
                            (0, s.jsx)(W, { project: e, indicator: v, buttonRef: null != l ? w : void 0 }),
                            (0, s.jsxs)("span", {
                                className: H.rf,
                                children: [
                                    null == l
                                        ? S
                                        : (0, s.jsxs)(J, {
                                              project: e,
                                              onSelect: l,
                                              deleting: d,
                                              listItemId: u,
                                              ringTargetRef: I,
                                              buttonRef: w,
                                              describedById: A,
                                              onContextMenu: _,
                                              children: [S, E],
                                          }),
                                    (0, s.jsx)("span", {
                                        id: A,
                                        className: H.nz,
                                        children: d
                                            ? (0, s.jsx)(o.E, {
                                                  variant: "body-xs/normal",
                                                  color: "none",
                                                  className: i()(H.pG, H.sL),
                                                  children: G.intl.string(D.default.Yh5pAc),
                                              })
                                            : j
                                              ? (0, s.jsx)(Y, { projectId: e.id })
                                              : c
                                                ? null != R
                                                    ? (0, s.jsx)(o.E, {
                                                          variant: "body-xs/normal",
                                                          color: "none",
                                                          className: i()(H.pG, H.sL),
                                                          children: R,
                                                      })
                                                    : null
                                                : (0, s.jsx)(q, { project: e, time: R }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    null == l ? E : null,
                ],
            }),
            null != t
                ? (0, s.jsx)("div", {
                      className: i()(H.Lw, { [H.Rn]: d }),
                      children: d ? (0, s.jsx)(f.y, { type: f.t.SPINNING_CIRCLE_SIMPLE }) : t(e),
                  })
                : null,
        ],
    });
}
let nn = r.memo(function (n) {
    let { view: e = "list", ...l } = n;
    return "grid" === e ? (0, s.jsx)(Q, { ...l }) : (0, s.jsx)(K, { ...l });
});
var ne = l(831727);
function nl(n) {
    let {
        projects: e,
        onSelect: l,
        selectedProjectId: r = null,
        renderProjectActions: t,
        onProjectContextMenu: c,
        listRef: o,
        hideOwner: u = !1,
        wide: d,
        showServer: x = !1,
        listNavigatorId: j,
        view: m = "list",
        className: p,
    } = n;
    return (0, s.jsx)("ul", {
        ref: o,
        className: i()("list" === m ? ne.p : ne.V, p),
        children: e.map((n) =>
            (0, s.jsx)(
                nn,
                {
                    view: m,
                    project: n,
                    onSelect: l,
                    selected: n.id === r,
                    renderActions: t,
                    onContextMenu: c,
                    hideOwner: "function" == typeof u ? u(n) : u,
                    wide: d,
                    showServer: x,
                    listItemId: null != j ? (0, a.t$)(j, n.id) : void 0,
                },
                n.id,
            ),
        ),
    });
}
