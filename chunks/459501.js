l.d(e, { A: () => ns });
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
    m = l(194261),
    p = l(366010),
    h = l(38021),
    f = l(140735),
    N = l(289873),
    g = l(682163),
    v = l(342296),
    y = l(71393),
    b = l(427262),
    I = l(503275),
    w = l(233470),
    A = l(845079),
    C = l(313537),
    R = l(219956),
    S = l(731084),
    _ = l(115982),
    L = l(966507),
    E = l(245179),
    M = l(886540),
    k = l(191348),
    P = l(866665),
    D = l(215380),
    G = l(146587),
    z = l(426010);
let T = { in_progress: D.default["Y8pS+n"], unread: D.default["N+3Pzk"] },
    B = z.w5;
function F(n) {
    let { indicator: e, pointerTargetRef: l, className: r } = n,
        t =
            null == l
                ? void 0
                : (n) => {
                      let e = l.current;
                      null == e || e.dispatchEvent(new MouseEvent(n.type, n.nativeEvent)) || n.preventDefault();
                  };
    return (0, s.jsx)(P.m, {
        text: G.intl.string(T[e]),
        position: "top",
        ariaHidden: !0,
        children: (0, s.jsx)("span", {
            className: i()(z.h5, r),
            "aria-hidden": !0,
            onMouseDown: t,
            onClick: t,
            onContextMenu: t,
            children:
                "in_progress" === e
                    ? (0, s.jsx)(N.y, { type: N.t.SPINNING_CIRCLE_SIMPLE, className: z.u1, itemClassName: z.pu })
                    : (0, s.jsx)("span", { className: z.Zm }),
        }),
    });
}
var H = l(162052),
    Y = l(269392);
function Z(n) {
    let e,
        l,
        { projectId: r } = n,
        t =
            ((e = (0, c.bG)([E.A], () => E.A.getModelRetry(r), [r])),
            (l = (0, L.A)(e)),
            (0, c.bG)(
                [E.A],
                () => {
                    let n = (0, M.Ji)(E.A.getMessages(r));
                    return null == n
                        ? null
                        : ((0, _.w)(n.steps) ??
                              (0, S.Dy)(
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
        className: i()(Y.pG, H.Hz),
        "aria-hidden": !0,
        children: t ?? G.intl.string(D.default["Y8pS+n"]),
    });
}
function q(n) {
    let { project: e, owner: l } = n,
        t = (0, b.tx)(l) ?? l.username,
        a = r.useRef(null);
    return (0, s.jsx)(v.A, {
        targetElementRef: a,
        user: l,
        guildId: e.guild_id,
        children: (n) =>
            (0, s.jsxs)(u.D, {
                ...n,
                innerRef: a,
                tag: "span",
                className: Y.qQ,
                "aria-label": G.intl.formatToPlainString(G.t["8yRya1"], { name: t }),
                children: [
                    (0, s.jsx)(d.eu, {
                        src: l.getAvatarURL(e.guild_id, (0, x.FT)(x._3.SIZE_16)),
                        size: x._3.SIZE_16,
                        className: Y.Wy,
                        "aria-hidden": !0,
                    }),
                    (0, s.jsx)("span", { className: i()(Y.p8, Y.LC), children: t }),
                ],
            }),
    });
}
function O(n) {
    let { project: e, time: l } = n,
        r = (0, I.vm)(e.owner_user_id);
    if (null == l && null == r) return null;
    let t = (0, s.jsx)("span", { className: Y.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(o.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(Y.pG, Y.sL, Y.kB),
        children: [
            l,
            null != r
                ? (0, s.jsxs)(s.Fragment, { children: [null != l ? t : null, (0, s.jsx)(q, { project: e, owner: r })] })
                : null,
        ],
    });
}
function U(n) {
    let { guildId: e } = n,
        l = (0, c.bG)([y.A], () => y.A.getGuild(e), [e]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != l
                ? (0, s.jsx)(g.Ay, { guild: l, size: g.Ay.Sizes.SMOL, active: !0, className: Y.Wy, "aria-hidden": !0 })
                : null,
            (0, s.jsx)("span", { className: i()(Y.p8, Y.E8), children: l?.name ?? G.intl.string(D.default["6bhivN"]) }),
        ],
    });
}
function V(n) {
    let { project: e, time: l, showOwner: r, serverId: t } = n,
        a = (0, I.vm)(e.owner_user_id),
        c = null != l,
        u = r && null != a;
    if (!c && !u && null == t) return null;
    let d = (0, s.jsx)("span", { className: Y.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(o.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(Y.pG, Y.sL, Y.kB),
        children: [
            c ? (0, s.jsx)("span", { className: Y.wP, children: l }) : null,
            u ? (0, s.jsxs)(s.Fragment, { children: [c ? d : null, (0, s.jsx)(q, { project: e, owner: a })] }) : null,
            null != t
                ? (0, s.jsxs)(s.Fragment, { children: [c || u ? d : null, (0, s.jsx)(U, { guildId: t })] })
                : null,
        ],
    });
}
function W(n) {
    let { className: e } = n;
    return (0, s.jsxs)("span", {
        className: i()(Y.qY, e),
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
function X(n) {
    let { project: e, indicator: l, buttonRef: r, className: t } = n;
    return (0, s.jsxs)("span", {
        className: i()(Y.Kk, t),
        children: [
            (0, s.jsx)("span", {
                className: i()(Y.Mn, null != l ? B : void 0),
                children: (0, s.jsx)(A.A, { project: e, size: "card", className: Y.Dp }),
            }),
            null != l ? (0, s.jsx)(F, { indicator: l, pointerTargetRef: r, className: Y.ox }) : null,
        ],
    });
}
function $(n) {
    let { name: e, inProgress: l, showDraft: r, showPrivate: t } = n;
    return (0, s.jsxs)("span", {
        className: Y.DD,
        children: [
            (0, s.jsx)(o.E, {
                variant: "body-md/medium",
                color: "none",
                className: i()(Y.UU, { [H.Hz]: l }),
                children: e,
            }),
            t
                ? (0, s.jsx)(m.LockIcon, { size: "xxs", color: "currentColor", className: Y.bb, "aria-hidden": !0 })
                : null,
            r ? (0, s.jsx)(W, {}) : null,
        ],
    });
}
function J(n, e) {
    let { status: l, unread: s, deleting: r, started: t } = (0, R.B$)(n),
        i = !r && "in_progress" === l,
        a = !r && s,
        c = e && !r && (0, R.ie)(n),
        o = [
            c ? G.intl.string(D.default.RSyIc9) : null,
            i ? G.intl.string(T.in_progress) : null,
            a ? G.intl.string(T.unread) : null,
        ]
            .filter(Boolean)
            .join(", ");
    return {
        deleting: r,
        started: t,
        inProgress: i,
        showUnread: a,
        showDraft: !r && "draft" === l,
        isPrivate: c,
        indicator: i ? "in_progress" : a ? "unread" : null,
        hiddenLabel: o,
    };
}
function K(n) {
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
        className: i()(Y.k0, { [Y.wR]: null != a }),
        "data-list-item-id": a,
        focusProps: null != a ? { enabled: !1 } : { ringTarget: c },
        "aria-current": t ? "page" : void 0,
        "aria-describedby": d,
        tabIndex: r ? -1 : void 0,
        onMouseDown: r
            ? void 0
            : (n) => {
                  0 === n.button && (0, w.tf)(e.id);
              },
        onClick: r ? void 0 : () => l(e),
        onContextMenu: x,
        children: j,
    });
}
function Q(n) {
    let {
            project: e,
            onSelect: l,
            selected: t = !1,
            renderActions: a,
            onContextMenu: c,
            hideOwner: u = !1,
            wide: d = !1,
            showServer: x = !1,
            showPrivate: j = !1,
            listItemId: m,
        } = n,
        {
            deleting: g,
            inProgress: v,
            showUnread: y,
            showDraft: b,
            isPrivate: I,
            indicator: w,
            hiddenLabel: A,
        } = J(e, j),
        S = (0, p.q)((0, h.wR)().theme),
        _ = r.useRef(null),
        L = r.useRef(null),
        E = r.useId(),
        M = d && x ? (0, C.fL)(e) : null,
        k = (0, R.wc)(e, d ? "full" : "abbreviated"),
        P = null == c || g ? void 0 : (n) => c(n, e),
        z = (0, s.jsx)($, { name: e.name, inProgress: v, showDraft: b, showPrivate: I }),
        T = "" !== A ? (0, s.jsx)(f.A, { children: A }) : null,
        B = (0, s.jsx)("span", {
            id: E,
            className: Y.nz,
            children: g
                ? (0, s.jsx)(o.E, {
                      variant: "body-xs/normal",
                      color: "none",
                      className: i()(Y.pG, Y.sL),
                      children: G.intl.string(D.default.Yh5pAc),
                  })
                : v
                  ? (0, s.jsx)(Z, { projectId: e.id })
                  : d
                    ? (0, s.jsx)(V, { project: e, time: k, showOwner: !u, serverId: M })
                    : u
                      ? null != k
                          ? (0, s.jsx)(o.E, {
                                variant: "body-xs/normal",
                                color: "none",
                                className: i()(Y.pG, Y.sL),
                                children: k,
                            })
                          : null
                      : (0, s.jsx)(O, { project: e, time: k }),
        });
    return null == l
        ? (0, s.jsx)("li", {
              className: i()(Y.AS, { [Y.Cp]: g }),
              "aria-busy": g,
              children: (0, s.jsxs)("div", {
                  className: i()(Y.nM, Y.bl, { [Y.gy]: y }),
                  onContextMenu: P,
                  children: [
                      (0, s.jsx)(X, { project: e, indicator: w }),
                      (0, s.jsxs)("span", { className: Y.rf, children: [z, B] }),
                      T,
                      null == a || g ? null : (0, s.jsx)("div", { className: Y.a7, children: a(e) }),
                  ],
              }),
          })
        : (0, s.jsxs)("li", {
              className: i()(Y.AS, { [Y.Cp]: g, [Y.vX]: null != a && !d, [Y.f1]: d, [Y.kk]: S }),
              "aria-busy": g,
              children: [
                  (0, s.jsxs)("div", {
                      ref: _,
                      className: i()(Y.nM, { [Y.SO]: d, [Y.wH]: t, [Y.gy]: y }),
                      children: [
                          (0, s.jsx)(X, { project: e, indicator: w, buttonRef: L }),
                          (0, s.jsxs)("span", {
                              className: Y.rf,
                              children: [
                                  (0, s.jsxs)(K, {
                                      project: e,
                                      onSelect: l,
                                      deleting: g,
                                      selected: t,
                                      listItemId: m,
                                      ringTargetRef: _,
                                      buttonRef: L,
                                      describedById: E,
                                      onContextMenu: P,
                                      children: [z, T],
                                  }),
                                  B,
                              ],
                          }),
                      ],
                  }),
                  null != a
                      ? (0, s.jsx)("div", {
                            className: i()(Y.XI, { [Y.Rn]: g }),
                            children: g ? (0, s.jsx)(N.y, { type: N.t.SPINNING_CIRCLE_SIMPLE }) : a(e),
                        })
                      : null,
              ],
          });
}
function nn(n) {
    let {
            project: e,
            onSelect: l,
            renderActions: t,
            onContextMenu: a,
            hideOwner: c = !1,
            showPrivate: u = !1,
            listItemId: d,
        } = n,
        {
            deleting: x,
            started: j,
            inProgress: m,
            showUnread: g,
            showDraft: v,
            isPrivate: y,
            indicator: b,
            hiddenLabel: I,
        } = J(e, u),
        w = (0, p.q)((0, h.wR)().theme),
        A = r.useRef(null),
        C = r.useRef(null),
        S = r.useId(),
        _ = (0, R.wc)(e, "full"),
        L = null == a || x ? void 0 : (n) => a(n, e),
        E = (0, s.jsx)($, { name: e.name, inProgress: m, showDraft: !1, showPrivate: y }),
        M = "" !== I ? (0, s.jsx)(f.A, { children: I }) : null;
    return (0, s.jsxs)("li", {
        className: i()(Y.ux, { [Y.Cp]: x, [Y.kk]: w }),
        "aria-busy": x,
        children: [
            (0, s.jsxs)("div", {
                ref: A,
                className: i()(Y.H0, { [Y.Lz]: null == l, [Y.gy]: g }),
                onContextMenu: null == l ? L : void 0,
                children: [
                    (0, s.jsxs)("span", {
                        className: Y.cR,
                        children: [
                            (0, s.jsx)(k.A, { project: e, started: j, className: Y.DT }),
                            v ? (0, s.jsx)(W, { className: Y.UN }) : null,
                        ],
                    }),
                    (0, s.jsxs)("span", {
                        className: Y.iV,
                        children: [
                            (0, s.jsx)(X, { project: e, indicator: b, buttonRef: null != l ? C : void 0 }),
                            (0, s.jsxs)("span", {
                                className: Y.rf,
                                children: [
                                    null == l
                                        ? E
                                        : (0, s.jsxs)(K, {
                                              project: e,
                                              onSelect: l,
                                              deleting: x,
                                              listItemId: d,
                                              ringTargetRef: A,
                                              buttonRef: C,
                                              describedById: S,
                                              onContextMenu: L,
                                              children: [E, M],
                                          }),
                                    (0, s.jsx)("span", {
                                        id: S,
                                        className: Y.nz,
                                        children: x
                                            ? (0, s.jsx)(o.E, {
                                                  variant: "body-xs/normal",
                                                  color: "none",
                                                  className: i()(Y.pG, Y.sL),
                                                  children: G.intl.string(D.default.Yh5pAc),
                                              })
                                            : m
                                              ? (0, s.jsx)(Z, { projectId: e.id })
                                              : c
                                                ? null != _
                                                    ? (0, s.jsx)(o.E, {
                                                          variant: "body-xs/normal",
                                                          color: "none",
                                                          className: i()(Y.pG, Y.sL),
                                                          children: _,
                                                      })
                                                    : null
                                                : (0, s.jsx)(O, { project: e, time: _ }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    null == l ? M : null,
                ],
            }),
            null != t
                ? (0, s.jsx)("div", {
                      className: i()(Y.Lw, { [Y.Rn]: x }),
                      children: x ? (0, s.jsx)(N.y, { type: N.t.SPINNING_CIRCLE_SIMPLE }) : t(e),
                  })
                : null,
        ],
    });
}
let ne = r.memo(function (n) {
    let { view: e = "list", ...l } = n;
    return "grid" === e ? (0, s.jsx)(nn, { ...l }) : (0, s.jsx)(Q, { ...l });
});
var nl = l(831727);
function ns(n) {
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
        showPrivate: j = !1,
        listNavigatorId: m,
        view: p = "list",
        className: h,
    } = n;
    return (0, s.jsx)("ul", {
        ref: o,
        className: i()("list" === p ? nl.p : nl.V, h),
        children: e.map((n) =>
            (0, s.jsx)(
                ne,
                {
                    view: p,
                    project: n,
                    onSelect: l,
                    selected: n.id === r,
                    renderActions: t,
                    onContextMenu: c,
                    hideOwner: "function" == typeof u ? u(n) : u,
                    wide: d,
                    showServer: x,
                    showPrivate: j,
                    listItemId: null != m ? (0, a.t$)(m, n.id) : void 0,
                },
                n.id,
            ),
        ),
    });
}
