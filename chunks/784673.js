l.d(n, { A: () => ed });
var s = l(477900),
    t = l(582128),
    r = l(503698),
    a = l.n(r),
    i = l(602034),
    u = l(855986),
    c = l(834730),
    o = l(939249),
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
    b = l(503275),
    y = l(233470),
    I = l(845079),
    _ = l(313537),
    w = l(381849),
    C = l(617617),
    R = l(217366),
    S = l(513425),
    E = l(404373),
    L = l(260498),
    k = l(189714),
    M = l(722701),
    D = l(811587),
    G = l(258576);
function P() {
    return { ...(0, w._e)(), weeks: G.default["ArVv/D"] };
}
function z(e, n) {
    let l = null != e.updated_at ? Date.parse(e.updated_at) : 0 / 0;
    return Number.isNaN(l) ? null : (0, w.Ay)({ since: l, getFormatter: "full" === n ? P : w.i, includeWeeks: !0 });
}
let T = [L.Ay, S.A, R.Ay, C.A, M.A];
var Y = l(731084),
    q = l(115982),
    F = l(886540),
    U = l(927404),
    B = l(866665),
    H = l(146587),
    O = l(426010);
let Z = { in_progress: G.default["Y8pS+n"], unread: G.default["N+3Pzk"] },
    V = O.w5;
function W(e) {
    let { indicator: n, pointerTargetRef: l, className: t } = e,
        r =
            null == l
                ? void 0
                : (e) => {
                      let n = l.current;
                      null == n || n.dispatchEvent(new MouseEvent(e.type, e.nativeEvent)) || e.preventDefault();
                  };
    return (0, s.jsx)(B.m, {
        text: H.intl.string(Z[n]),
        position: "top",
        ariaHidden: !0,
        children: (0, s.jsx)("span", {
            className: a()(O.h5, t),
            "aria-hidden": !0,
            onMouseDown: r,
            onClick: r,
            onContextMenu: r,
            children:
                "in_progress" === n
                    ? (0, s.jsx)(f.y, { type: f.t.SPINNING_CIRCLE_SIMPLE, className: O.u1, itemClassName: O.pu })
                    : (0, s.jsx)("span", { className: O.Zm }),
        }),
    });
}
var K = l(162052),
    X = l(269392);
function J(e) {
    let { projectId: n } = e,
        l = (0, u.bG)(
            [S.A],
            () => {
                let e = (0, F.Ji)(S.A.getMessages(n));
                return null == e
                    ? null
                    : ((0, q.w)(e.steps) ??
                          (0, Y.Dy)({
                              activity: S.A.getThinkingActivity(n),
                              compacting: S.A.isCompacting(n),
                              saving: S.A.isSaving(n),
                          }));
            },
            [n],
        );
    return (0, s.jsx)(c.E, {
        variant: "body-xs/normal",
        color: "none",
        className: a()(X.pG, K.Hz),
        "aria-hidden": !0,
        children: l ?? H.intl.string(G.default["Y8pS+n"]),
    });
}
function Q(e) {
    let { project: n, owner: l } = e,
        r = (0, A.tx)(l) ?? l.username,
        i = t.useRef(null);
    return (0, s.jsx)(N.A, {
        targetElementRef: i,
        user: l,
        guildId: n.guild_id,
        children: (e) =>
            (0, s.jsxs)(o.D, {
                ...e,
                innerRef: i,
                tag: "span",
                className: X.qQ,
                "aria-label": H.intl.formatToPlainString(H.t["8yRya1"], { name: r }),
                children: [
                    (0, s.jsx)(d.eu, {
                        src: l.getAvatarURL(n.guild_id, (0, x.FT)(x._3.SIZE_16)),
                        size: x._3.SIZE_16,
                        className: X.Wy,
                        "aria-hidden": !0,
                    }),
                    (0, s.jsx)("span", { className: a()(X.p8, X.LC), children: r }),
                ],
            }),
    });
}
function $(e) {
    let { project: n, time: l } = e,
        t = (0, b.vm)(n.owner_user_id);
    if (null == l && null == t) return null;
    let r = (0, s.jsx)("span", { className: X.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(c.E, {
        variant: "body-xs/normal",
        color: "none",
        className: a()(X.pG, X.sL, X.kB),
        children: [
            l,
            null != t
                ? (0, s.jsxs)(s.Fragment, { children: [null != l ? r : null, (0, s.jsx)(Q, { project: n, owner: t })] })
                : null,
        ],
    });
}
function ee(e) {
    let { guildId: n } = e,
        l = (0, u.bG)([v.A], () => v.A.getGuild(n), [n]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != l
                ? (0, s.jsx)(g.Ay, { guild: l, size: g.Ay.Sizes.SMOL, active: !0, className: X.Wy, "aria-hidden": !0 })
                : null,
            (0, s.jsx)("span", { className: a()(X.p8, X.E8), children: l?.name ?? H.intl.string(G.default["6bhivN"]) }),
        ],
    });
}
function en(e) {
    let { project: n, time: l, showOwner: t, serverId: r } = e,
        i = (0, b.vm)(n.owner_user_id),
        u = null != l,
        o = t && null != i;
    if (!u && !o && null == r) return null;
    let d = (0, s.jsx)("span", { className: X.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(c.E, {
        variant: "body-xs/normal",
        color: "none",
        className: a()(X.pG, X.sL, X.kB),
        children: [
            u ? (0, s.jsx)("span", { className: X.wP, children: l }) : null,
            o ? (0, s.jsxs)(s.Fragment, { children: [u ? d : null, (0, s.jsx)(Q, { project: n, owner: i })] }) : null,
            null != r
                ? (0, s.jsxs)(s.Fragment, { children: [u || o ? d : null, (0, s.jsx)(ee, { guildId: r })] })
                : null,
        ],
    });
}
function el(e) {
    let { className: n } = e;
    return (0, s.jsxs)("span", {
        className: a()(X.qY, n),
        children: [
            (0, s.jsx)(j.PencilIcon, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, s.jsx)(c.E, {
                tag: "span",
                variant: "body-xs/medium",
                color: "none",
                children: H.intl.string(G.default.CSAaT0),
            }),
        ],
    });
}
function es(e) {
    let { project: n, indicator: l, buttonRef: t, className: r } = e;
    return (0, s.jsxs)("span", {
        className: a()(X.Kk, r),
        children: [
            (0, s.jsx)("span", {
                className: a()(X.Mn, null != l ? V : void 0),
                children: (0, s.jsx)(I.A, { project: n, size: "card", className: X.Dp }),
            }),
            null != l ? (0, s.jsx)(W, { indicator: l, pointerTargetRef: t, className: X.ox }) : null,
        ],
    });
}
function et(e) {
    let { name: n, inProgress: l, showDraft: t } = e;
    return (0, s.jsxs)("span", {
        className: X.DD,
        children: [
            (0, s.jsx)(c.E, {
                variant: "body-md/medium",
                color: "none",
                className: a()(X.UU, { [K.Hz]: l }),
                children: n,
            }),
            t ? (0, s.jsx)(el, {}) : null,
        ],
    });
}
function er(e) {
    let n,
        l,
        s,
        {
            status: t,
            unread: r,
            deleting: a,
            started: i,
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
                unread: (0, E.tz)(n) && !(0, k.j)(C.A.settings, n),
                deleting: L.Ay.isProjectDeleting(n),
                started: null != e ? "nothing_built" !== e : s,
            };
        }, [n, l, s])),
        c = !a && "in_progress" === t,
        o = !a && r,
        d = [c ? H.intl.string(Z.in_progress) : null, o ? H.intl.string(Z.unread) : null].filter(Boolean).join(", ");
    return {
        deleting: a,
        started: i,
        inProgress: c,
        showUnread: o,
        showDraft: !a && "draft" === t,
        indicator: c ? "in_progress" : o ? "unread" : null,
        hiddenLabel: d,
    };
}
function ea(e) {
    let {
        project: n,
        onSelect: l,
        deleting: t,
        selected: r = !1,
        listItemId: i,
        ringTargetRef: u,
        buttonRef: c,
        describedById: d,
        onContextMenu: x,
        children: j,
    } = e;
    return (0, s.jsx)(o.D, {
        innerRef: c,
        className: a()(X.k0, { [X.wR]: null != i }),
        "data-list-item-id": i,
        focusProps: null != i ? { enabled: !1 } : { ringTarget: u },
        "aria-current": r ? "page" : void 0,
        "aria-describedby": d,
        tabIndex: t ? -1 : void 0,
        onMouseDown: t
            ? void 0
            : (e) => {
                  0 === e.button && (0, y.tf)(n.id);
              },
        onClick: t ? void 0 : () => l(n),
        onContextMenu: x,
        children: j,
    });
}
function ei(e) {
    let {
            project: n,
            onSelect: l,
            selected: r = !1,
            renderActions: i,
            onContextMenu: u,
            hideOwner: o = !1,
            wide: d = !1,
            showServer: x = !1,
            listItemId: j,
        } = e,
        { deleting: g, inProgress: N, showUnread: v, showDraft: A, indicator: b, hiddenLabel: y } = er(n),
        I = (0, m.q)((0, p.wR)().theme),
        w = t.useRef(null),
        C = t.useRef(null),
        R = t.useId(),
        S = d && x ? (0, _.fL)(n) : null,
        E = z(n, d ? "full" : "abbreviated"),
        L = null == u || g ? void 0 : (e) => u(e, n),
        k = (0, s.jsx)(et, { name: n.name, inProgress: N, showDraft: A }),
        M = "" !== y ? (0, s.jsx)(h.A, { children: y }) : null,
        D = (0, s.jsx)("span", {
            id: R,
            className: X.nz,
            children: g
                ? (0, s.jsx)(c.E, {
                      variant: "body-xs/normal",
                      color: "none",
                      className: a()(X.pG, X.sL),
                      children: H.intl.string(G.default.Yh5pAc),
                  })
                : N
                  ? (0, s.jsx)(J, { projectId: n.id })
                  : d
                    ? (0, s.jsx)(en, { project: n, time: E, showOwner: !o, serverId: S })
                    : o
                      ? null != E
                          ? (0, s.jsx)(c.E, {
                                variant: "body-xs/normal",
                                color: "none",
                                className: a()(X.pG, X.sL),
                                children: E,
                            })
                          : null
                      : (0, s.jsx)($, { project: n, time: E }),
        });
    return null == l
        ? (0, s.jsx)("li", {
              className: a()(X.AS, { [X.Cp]: g }),
              "aria-busy": g,
              children: (0, s.jsxs)("div", {
                  className: a()(X.nM, X.bl, { [X.gy]: v }),
                  onContextMenu: L,
                  children: [
                      (0, s.jsx)(es, { project: n, indicator: b }),
                      (0, s.jsxs)("span", { className: X.rf, children: [k, D] }),
                      M,
                      null == i || g ? null : (0, s.jsx)("div", { className: X.a7, children: i(n) }),
                  ],
              }),
          })
        : (0, s.jsxs)("li", {
              className: a()(X.AS, { [X.Cp]: g, [X.vX]: null != i && !d, [X.f1]: d, [X.kk]: I }),
              "aria-busy": g,
              children: [
                  (0, s.jsxs)("div", {
                      ref: w,
                      className: a()(X.nM, { [X.SO]: d, [X.wH]: r, [X.gy]: v }),
                      children: [
                          (0, s.jsx)(es, { project: n, indicator: b, buttonRef: C }),
                          (0, s.jsxs)("span", {
                              className: X.rf,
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
                                      onContextMenu: L,
                                      children: [k, M],
                                  }),
                                  D,
                              ],
                          }),
                      ],
                  }),
                  null != i
                      ? (0, s.jsx)("div", {
                            className: a()(X.XI, { [X.Rn]: g }),
                            children: g ? (0, s.jsx)(f.y, { type: f.t.SPINNING_CIRCLE_SIMPLE }) : i(n),
                        })
                      : null,
              ],
          });
}
function eu(e) {
    let { project: n, onSelect: l, renderActions: r, onContextMenu: i, hideOwner: u = !1, listItemId: o } = e,
        { deleting: d, started: x, inProgress: j, showUnread: g, showDraft: N, indicator: v, hiddenLabel: A } = er(n),
        b = (0, m.q)((0, p.wR)().theme),
        y = t.useRef(null),
        I = t.useRef(null),
        _ = t.useId(),
        w = z(n, "full"),
        C = null == i || d ? void 0 : (e) => i(e, n),
        R = (0, s.jsx)(et, { name: n.name, inProgress: j, showDraft: !1 }),
        S = "" !== A ? (0, s.jsx)(h.A, { children: A }) : null;
    return (0, s.jsxs)("li", {
        className: a()(X.ux, { [X.Cp]: d, [X.kk]: b }),
        "aria-busy": d,
        children: [
            (0, s.jsxs)("div", {
                ref: y,
                className: a()(X.H0, { [X.Lz]: null == l, [X.gy]: g }),
                onContextMenu: null == l ? C : void 0,
                children: [
                    (0, s.jsxs)("span", {
                        className: X.cR,
                        children: [
                            (0, s.jsx)(U.A, { project: n, started: x, className: X.DT }),
                            N ? (0, s.jsx)(el, { className: X.UN }) : null,
                        ],
                    }),
                    (0, s.jsxs)("span", {
                        className: X.iV,
                        children: [
                            (0, s.jsx)(es, { project: n, indicator: v, buttonRef: null != l ? I : void 0 }),
                            (0, s.jsxs)("span", {
                                className: X.rf,
                                children: [
                                    null == l
                                        ? R
                                        : (0, s.jsxs)(ea, {
                                              project: n,
                                              onSelect: l,
                                              deleting: d,
                                              listItemId: o,
                                              ringTargetRef: y,
                                              buttonRef: I,
                                              describedById: _,
                                              onContextMenu: C,
                                              children: [R, S],
                                          }),
                                    (0, s.jsx)("span", {
                                        id: _,
                                        className: X.nz,
                                        children: d
                                            ? (0, s.jsx)(c.E, {
                                                  variant: "body-xs/normal",
                                                  color: "none",
                                                  className: a()(X.pG, X.sL),
                                                  children: H.intl.string(G.default.Yh5pAc),
                                              })
                                            : j
                                              ? (0, s.jsx)(J, { projectId: n.id })
                                              : u
                                                ? null != w
                                                    ? (0, s.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "none",
                                                          className: a()(X.pG, X.sL),
                                                          children: w,
                                                      })
                                                    : null
                                                : (0, s.jsx)($, { project: n, time: w }),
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
                      className: a()(X.Lw, { [X.Rn]: d }),
                      children: d ? (0, s.jsx)(f.y, { type: f.t.SPINNING_CIRCLE_SIMPLE }) : r(n),
                  })
                : null,
        ],
    });
}
let ec = t.memo(function (e) {
    let { view: n = "list", ...l } = e;
    return "grid" === n ? (0, s.jsx)(eu, { ...l }) : (0, s.jsx)(ei, { ...l });
});
var eo = l(831727);
function ed(e) {
    let {
        projects: n,
        onSelect: l,
        selectedProjectId: t = null,
        renderProjectActions: r,
        onProjectContextMenu: u,
        listRef: c,
        hideOwner: o = !1,
        wide: d,
        showServer: x = !1,
        listNavigatorId: j,
        view: m = "list",
        className: p,
    } = e;
    return (0, s.jsx)("ul", {
        ref: c,
        className: a()("list" === m ? eo.p : eo.V, p),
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
                    hideOwner: "function" == typeof o ? o(e) : o,
                    wide: d,
                    showServer: x,
                    listItemId: null != j ? (0, i.t$)(j, e.id) : void 0,
                },
                e.id,
            ),
        ),
    });
}
