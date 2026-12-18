l.d(n, { A: () => ex });
var s = l(477900),
    t = l(582128),
    r = l(503698),
    i = l.n(r),
    a = l(602034),
    u = l(855986),
    o = l(834730),
    c = l(939249),
    d = l(97808),
    x = l(778712),
    j = l(22231),
    m = l(366010),
    p = l(38021),
    h = l(140735),
    f = l(289873),
    g = l(682163),
    N = l(342296),
    v = l(71393),
    A = l(427262),
    y = l(503275),
    b = l(233470),
    I = l(845079),
    _ = l(313537),
    w = l(381849),
    C = l(617617),
    R = l(217366),
    S = l(513425),
    E = l(404373),
    k = l(260498),
    L = l(189714),
    M = l(722701),
    D = l(811587),
    P = l(817784);
function G() {
    return { ...(0, w._e)(), weeks: P.default["ArVv/D"] };
}
function z(e, n) {
    let l = null != e.updated_at ? Date.parse(e.updated_at) : 0 / 0;
    return Number.isNaN(l) ? null : (0, w.Ay)({ since: l, getFormatter: "full" === n ? G : w.i, includeWeeks: !0 });
}
let T = [k.Ay, S.A, R.Ay, C.A, M.A];
var F = l(731084),
    B = l(115982),
    H = l(966507),
    Y = l(886540),
    Z = l(191348),
    q = l(866665),
    O = l(146587),
    U = l(426010);
let V = { in_progress: P.default["Y8pS+n"], unread: P.default["N+3Pzk"] },
    W = U.w5;
function X(e) {
    let { indicator: n, pointerTargetRef: l, className: t } = e,
        r =
            null == l
                ? void 0
                : (e) => {
                      let n = l.current;
                      null == n || n.dispatchEvent(new MouseEvent(e.type, e.nativeEvent)) || e.preventDefault();
                  };
    return (0, s.jsx)(q.m, {
        text: O.intl.string(V[n]),
        position: "top",
        ariaHidden: !0,
        children: (0, s.jsx)("span", {
            className: i()(U.h5, t),
            "aria-hidden": !0,
            onMouseDown: r,
            onClick: r,
            onContextMenu: r,
            children:
                "in_progress" === n
                    ? (0, s.jsx)(f.y, { type: f.t.SPINNING_CIRCLE_SIMPLE, className: U.u1, itemClassName: U.pu })
                    : (0, s.jsx)("span", { className: U.Zm }),
        }),
    });
}
var J = l(162052),
    K = l(269392);
function Q(e) {
    let n,
        l,
        { projectId: t } = e,
        r =
            ((n = (0, u.bG)([S.A], () => S.A.getModelRetry(t), [t])),
            (l = (0, H.A)(n)),
            (0, u.bG)(
                [S.A],
                () => {
                    let e = (0, Y.Ji)(S.A.getMessages(t));
                    return null == e
                        ? null
                        : ((0, B.w)(e.steps) ??
                              (0, F.Dy)(
                                  {
                                      activity: S.A.getThinkingActivity(t),
                                      compacting: S.A.isCompacting(t),
                                      retry: n,
                                      saving: S.A.isSaving(t),
                                  },
                                  l,
                              ));
                },
                [t, n, l],
            ));
    return (0, s.jsx)(o.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(K.pG, J.Hz),
        "aria-hidden": !0,
        children: r ?? O.intl.string(P.default["Y8pS+n"]),
    });
}
function $(e) {
    let { project: n, owner: l } = e,
        r = (0, A.tx)(l) ?? l.username,
        a = t.useRef(null);
    return (0, s.jsx)(N.A, {
        targetElementRef: a,
        user: l,
        guildId: n.guild_id,
        children: (e) =>
            (0, s.jsxs)(c.D, {
                ...e,
                innerRef: a,
                tag: "span",
                className: K.qQ,
                "aria-label": O.intl.formatToPlainString(O.t["8yRya1"], { name: r }),
                children: [
                    (0, s.jsx)(d.eu, {
                        src: l.getAvatarURL(n.guild_id, (0, x.FT)(x._3.SIZE_16)),
                        size: x._3.SIZE_16,
                        className: K.Wy,
                        "aria-hidden": !0,
                    }),
                    (0, s.jsx)("span", { className: i()(K.p8, K.LC), children: r }),
                ],
            }),
    });
}
function ee(e) {
    let { project: n, time: l } = e,
        t = (0, y.vm)(n.owner_user_id);
    if (null == l && null == t) return null;
    let r = (0, s.jsx)("span", { className: K.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(o.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(K.pG, K.sL, K.kB),
        children: [
            l,
            null != t
                ? (0, s.jsxs)(s.Fragment, { children: [null != l ? r : null, (0, s.jsx)($, { project: n, owner: t })] })
                : null,
        ],
    });
}
function en(e) {
    let { guildId: n } = e,
        l = (0, u.bG)([v.A], () => v.A.getGuild(n), [n]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != l
                ? (0, s.jsx)(g.Ay, { guild: l, size: g.Ay.Sizes.SMOL, active: !0, className: K.Wy, "aria-hidden": !0 })
                : null,
            (0, s.jsx)("span", { className: i()(K.p8, K.E8), children: l?.name ?? O.intl.string(P.default["6bhivN"]) }),
        ],
    });
}
function el(e) {
    let { project: n, time: l, showOwner: t, serverId: r } = e,
        a = (0, y.vm)(n.owner_user_id),
        u = null != l,
        c = t && null != a;
    if (!u && !c && null == r) return null;
    let d = (0, s.jsx)("span", { className: K.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(o.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(K.pG, K.sL, K.kB),
        children: [
            u ? (0, s.jsx)("span", { className: K.wP, children: l }) : null,
            c ? (0, s.jsxs)(s.Fragment, { children: [u ? d : null, (0, s.jsx)($, { project: n, owner: a })] }) : null,
            null != r
                ? (0, s.jsxs)(s.Fragment, { children: [u || c ? d : null, (0, s.jsx)(en, { guildId: r })] })
                : null,
        ],
    });
}
function es(e) {
    let { className: n } = e;
    return (0, s.jsxs)("span", {
        className: i()(K.qY, n),
        children: [
            (0, s.jsx)(j.PencilIcon, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, s.jsx)(o.E, {
                tag: "span",
                variant: "body-xs/medium",
                color: "none",
                children: O.intl.string(P.default.CSAaT0),
            }),
        ],
    });
}
function et(e) {
    let { project: n, indicator: l, buttonRef: t, className: r } = e;
    return (0, s.jsxs)("span", {
        className: i()(K.Kk, r),
        children: [
            (0, s.jsx)("span", {
                className: i()(K.Mn, null != l ? W : void 0),
                children: (0, s.jsx)(I.A, { project: n, size: "card", className: K.Dp }),
            }),
            null != l ? (0, s.jsx)(X, { indicator: l, pointerTargetRef: t, className: K.ox }) : null,
        ],
    });
}
function er(e) {
    let { name: n, inProgress: l, showDraft: t } = e;
    return (0, s.jsxs)("span", {
        className: K.DD,
        children: [
            (0, s.jsx)(o.E, {
                variant: "body-md/medium",
                color: "none",
                className: i()(K.UU, { [J.Hz]: l }),
                children: n,
            }),
            t ? (0, s.jsx)(es, {}) : null,
        ],
    });
}
function ei(e) {
    let n,
        l,
        s,
        {
            status: t,
            unread: r,
            deleting: i,
            started: a,
        } = ((n = e.id),
        (l = (e.supported_surfaces?.length ?? 0) > 0),
        (s = (0, D.uy)(e, null)),
        (0, u.cf)(T, () => {
            let e = M.A.getPublishStatus(n)?.publishState ?? null;
            return {
                status: (function (e) {
                    let { thinking: n, publishState: l, everPublished: s } = e;
                    return n
                        ? "in_progress"
                        : null != l && ("nothing_built" === l || "not_live" === l || "live_outdated" === l)
                          ? "draft"
                          : (null != l && (0, D.lE)(l)) || s
                            ? "published"
                            : "draft";
                })({ thinking: S.A.isThinking(n), publishState: e, everPublished: l }),
                unread: (0, E.tz)(n) && !(0, L.j)(C.A.settings, n),
                deleting: k.Ay.isProjectDeleting(n),
                started: null != e ? "nothing_built" !== e : s,
            };
        }, [n, l, s])),
        o = !i && "in_progress" === t,
        c = !i && r,
        d = [o ? O.intl.string(V.in_progress) : null, c ? O.intl.string(V.unread) : null].filter(Boolean).join(", ");
    return {
        deleting: i,
        started: a,
        inProgress: o,
        showUnread: c,
        showDraft: !i && "draft" === t,
        indicator: o ? "in_progress" : c ? "unread" : null,
        hiddenLabel: d,
    };
}
function ea(e) {
    let {
        project: n,
        onSelect: l,
        deleting: t,
        selected: r = !1,
        listItemId: a,
        ringTargetRef: u,
        buttonRef: o,
        describedById: d,
        onContextMenu: x,
        children: j,
    } = e;
    return (0, s.jsx)(c.D, {
        innerRef: o,
        className: i()(K.k0, { [K.wR]: null != a }),
        "data-list-item-id": a,
        focusProps: null != a ? { enabled: !1 } : { ringTarget: u },
        "aria-current": r ? "page" : void 0,
        "aria-describedby": d,
        tabIndex: t ? -1 : void 0,
        onMouseDown: t
            ? void 0
            : (e) => {
                  0 === e.button && (0, b.tf)(n.id);
              },
        onClick: t ? void 0 : () => l(n),
        onContextMenu: x,
        children: j,
    });
}
function eu(e) {
    let {
            project: n,
            onSelect: l,
            selected: r = !1,
            renderActions: a,
            onContextMenu: u,
            hideOwner: c = !1,
            wide: d = !1,
            showServer: x = !1,
            listItemId: j,
        } = e,
        { deleting: g, inProgress: N, showUnread: v, showDraft: A, indicator: y, hiddenLabel: b } = ei(n),
        I = (0, m.q)((0, p.wR)().theme),
        w = t.useRef(null),
        C = t.useRef(null),
        R = t.useId(),
        S = d && x ? (0, _.fL)(n) : null,
        E = z(n, d ? "full" : "abbreviated"),
        k = null == u || g ? void 0 : (e) => u(e, n),
        L = (0, s.jsx)(er, { name: n.name, inProgress: N, showDraft: A }),
        M = "" !== b ? (0, s.jsx)(h.A, { children: b }) : null,
        D = (0, s.jsx)("span", {
            id: R,
            className: K.nz,
            children: g
                ? (0, s.jsx)(o.E, {
                      variant: "body-xs/normal",
                      color: "none",
                      className: i()(K.pG, K.sL),
                      children: O.intl.string(P.default.Yh5pAc),
                  })
                : N
                  ? (0, s.jsx)(Q, { projectId: n.id })
                  : d
                    ? (0, s.jsx)(el, { project: n, time: E, showOwner: !c, serverId: S })
                    : c
                      ? null != E
                          ? (0, s.jsx)(o.E, {
                                variant: "body-xs/normal",
                                color: "none",
                                className: i()(K.pG, K.sL),
                                children: E,
                            })
                          : null
                      : (0, s.jsx)(ee, { project: n, time: E }),
        });
    return null == l
        ? (0, s.jsx)("li", {
              className: i()(K.AS, { [K.Cp]: g }),
              "aria-busy": g,
              children: (0, s.jsxs)("div", {
                  className: i()(K.nM, K.bl, { [K.gy]: v }),
                  onContextMenu: k,
                  children: [
                      (0, s.jsx)(et, { project: n, indicator: y }),
                      (0, s.jsxs)("span", { className: K.rf, children: [L, D] }),
                      M,
                      null == a || g ? null : (0, s.jsx)("div", { className: K.a7, children: a(n) }),
                  ],
              }),
          })
        : (0, s.jsxs)("li", {
              className: i()(K.AS, { [K.Cp]: g, [K.vX]: null != a && !d, [K.f1]: d, [K.kk]: I }),
              "aria-busy": g,
              children: [
                  (0, s.jsxs)("div", {
                      ref: w,
                      className: i()(K.nM, { [K.SO]: d, [K.wH]: r, [K.gy]: v }),
                      children: [
                          (0, s.jsx)(et, { project: n, indicator: y, buttonRef: C }),
                          (0, s.jsxs)("span", {
                              className: K.rf,
                              children: [
                                  (0, s.jsxs)(ea, {
                                      project: n,
                                      onSelect: l,
                                      deleting: g,
                                      selected: r,
                                      listItemId: j,
                                      ringTargetRef: w,
                                      buttonRef: C,
                                      describedById: R,
                                      onContextMenu: k,
                                      children: [L, M],
                                  }),
                                  D,
                              ],
                          }),
                      ],
                  }),
                  null != a
                      ? (0, s.jsx)("div", {
                            className: i()(K.XI, { [K.Rn]: g }),
                            children: g ? (0, s.jsx)(f.y, { type: f.t.SPINNING_CIRCLE_SIMPLE }) : a(n),
                        })
                      : null,
              ],
          });
}
function eo(e) {
    let { project: n, onSelect: l, renderActions: r, onContextMenu: a, hideOwner: u = !1, listItemId: c } = e,
        { deleting: d, started: x, inProgress: j, showUnread: g, showDraft: N, indicator: v, hiddenLabel: A } = ei(n),
        y = (0, m.q)((0, p.wR)().theme),
        b = t.useRef(null),
        I = t.useRef(null),
        _ = t.useId(),
        w = z(n, "full"),
        C = null == a || d ? void 0 : (e) => a(e, n),
        R = (0, s.jsx)(er, { name: n.name, inProgress: j, showDraft: !1 }),
        S = "" !== A ? (0, s.jsx)(h.A, { children: A }) : null;
    return (0, s.jsxs)("li", {
        className: i()(K.ux, { [K.Cp]: d, [K.kk]: y }),
        "aria-busy": d,
        children: [
            (0, s.jsxs)("div", {
                ref: b,
                className: i()(K.H0, { [K.Lz]: null == l, [K.gy]: g }),
                onContextMenu: null == l ? C : void 0,
                children: [
                    (0, s.jsxs)("span", {
                        className: K.cR,
                        children: [
                            (0, s.jsx)(Z.A, { project: n, started: x, className: K.DT }),
                            N ? (0, s.jsx)(es, { className: K.UN }) : null,
                        ],
                    }),
                    (0, s.jsxs)("span", {
                        className: K.iV,
                        children: [
                            (0, s.jsx)(et, { project: n, indicator: v, buttonRef: null != l ? I : void 0 }),
                            (0, s.jsxs)("span", {
                                className: K.rf,
                                children: [
                                    null == l
                                        ? R
                                        : (0, s.jsxs)(ea, {
                                              project: n,
                                              onSelect: l,
                                              deleting: d,
                                              listItemId: c,
                                              ringTargetRef: b,
                                              buttonRef: I,
                                              describedById: _,
                                              onContextMenu: C,
                                              children: [R, S],
                                          }),
                                    (0, s.jsx)("span", {
                                        id: _,
                                        className: K.nz,
                                        children: d
                                            ? (0, s.jsx)(o.E, {
                                                  variant: "body-xs/normal",
                                                  color: "none",
                                                  className: i()(K.pG, K.sL),
                                                  children: O.intl.string(P.default.Yh5pAc),
                                              })
                                            : j
                                              ? (0, s.jsx)(Q, { projectId: n.id })
                                              : u
                                                ? null != w
                                                    ? (0, s.jsx)(o.E, {
                                                          variant: "body-xs/normal",
                                                          color: "none",
                                                          className: i()(K.pG, K.sL),
                                                          children: w,
                                                      })
                                                    : null
                                                : (0, s.jsx)(ee, { project: n, time: w }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    null == l ? S : null,
                ],
            }),
            null != r
                ? (0, s.jsx)("div", {
                      className: i()(K.Lw, { [K.Rn]: d }),
                      children: d ? (0, s.jsx)(f.y, { type: f.t.SPINNING_CIRCLE_SIMPLE }) : r(n),
                  })
                : null,
        ],
    });
}
let ec = t.memo(function (e) {
    let { view: n = "list", ...l } = e;
    return "grid" === n ? (0, s.jsx)(eo, { ...l }) : (0, s.jsx)(eu, { ...l });
});
var ed = l(831727);
function ex(e) {
    let {
        projects: n,
        onSelect: l,
        selectedProjectId: t = null,
        renderProjectActions: r,
        onProjectContextMenu: u,
        listRef: o,
        hideOwner: c = !1,
        wide: d,
        showServer: x = !1,
        listNavigatorId: j,
        view: m = "list",
        className: p,
    } = e;
    return (0, s.jsx)("ul", {
        ref: o,
        className: i()("list" === m ? ed.p : ed.V, p),
        children: n.map((e) =>
            (0, s.jsx)(
                ec,
                {
                    view: m,
                    project: e,
                    onSelect: l,
                    selected: e.id === t,
                    renderActions: r,
                    onContextMenu: u,
                    hideOwner: "function" == typeof c ? c(e) : c,
                    wide: d,
                    showServer: x,
                    listItemId: null != j ? (0, a.t$)(j, e.id) : void 0,
                },
                e.id,
            ),
        ),
    });
}
