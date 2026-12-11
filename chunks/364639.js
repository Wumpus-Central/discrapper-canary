l.d(e, { A: () => na });
var s = l(477900),
    a = l(582128),
    i = l(602034),
    t = l(503698),
    r = l.n(t),
    u = l(855986),
    d = l(834730),
    o = l(97808),
    c = l(778712),
    x = l(939249),
    p = l(140735),
    m = l(289873),
    j = l(682163),
    h = l(342296),
    g = l(71393),
    f = l(427262),
    N = l(503275),
    v = l(233470),
    A = l(845079),
    _ = l(313537),
    y = l(694185),
    b = l(967828),
    C = l(381849),
    S = l(617617),
    I = l(217366),
    E = l(513425),
    w = l(404373),
    L = l(260498),
    k = l(189714),
    M = l(722701),
    z = l(811587),
    P = l(258576);
function R() {
    return { ...(0, C._e)(), weeks: P.default["ArVv/D"] };
}
let G = [L.Ay, E.A, I.Ay, S.A, M.A];
var T = l(731084),
    D = l(115982),
    F = l(886540),
    O = l(866665),
    Z = l(22231),
    U = l(646514),
    B = l(146587),
    H = l(482062);
let W = H.w5,
    X = { in_progress: P.default["Y8pS+n"], draft: P.default.CSAaT0 };
function Y(n) {
    let { status: e } = n;
    return (0, s.jsx)(O.m, {
        text: B.intl.string(X[e]),
        position: "top",
        ariaHidden: !0,
        children: (0, s.jsx)("span", {
            className: H.qS,
            "aria-hidden": !0,
            children:
                "in_progress" === e
                    ? (0, s.jsx)(m.y, { type: m.t.SPINNING_CIRCLE_SIMPLE, className: H.u1, itemClassName: H.pu })
                    : (0, s.jsx)(Z.PencilIcon, { size: "xxs", color: U.A.colors.ICON_SUBTLE }),
        }),
    });
}
var V = l(162052),
    q = l(790624);
function J(n) {
    let { projectId: e } = n,
        l = (0, u.bG)(
            [E.A],
            () => {
                let n = (0, F.Ji)(E.A.getMessages(e));
                return null == n
                    ? null
                    : ((0, D.w)(n.steps) ??
                          (0, T.Dy)({
                              activity: E.A.getThinkingActivity(e),
                              compacting: E.A.isCompacting(e),
                              saving: E.A.isSaving(e),
                          }));
            },
            [e],
        );
    return (0, s.jsx)(d.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(q.pG, V.Hz),
        "aria-hidden": !0,
        children: l ?? B.intl.string(P.default["Y8pS+n"]),
    });
}
function K(n) {
    let { project: e, time: l } = n,
        a = (0, N.vm)(e.owner_user_id),
        i = (0, f.tx)(a),
        t = (0, s.jsx)("span", { className: q.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(d.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(q.pG, q.sL, q.kB),
        children: [
            l,
            null != a
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          null != l ? t : null,
                          (0, s.jsx)(o.eu, {
                              src: a.getAvatarURL(e.guild_id, (0, c.FT)(c._3.SIZE_16)),
                              size: c._3.SIZE_16,
                              className: q.Wy,
                              "aria-hidden": !0,
                          }),
                          (0, s.jsx)("span", { className: q.p8, children: i }),
                      ],
                  })
                : null,
        ],
    });
}
function Q(n) {
    let { guildId: e } = n,
        l = (0, u.bG)([g.A], () => g.A.getGuild(e), [e]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != l
                ? (0, s.jsx)(j.Ay, { guild: l, size: j.Ay.Sizes.SMOL, active: !0, className: q.Wy, "aria-hidden": !0 })
                : null,
            (0, s.jsx)("span", { className: r()(q.p8, q.E8), children: l?.name ?? B.intl.string(P.default["6bhivN"]) }),
        ],
    });
}
function $(n) {
    let { type: e, time: l } = n,
        a = b.d[e];
    return (0, s.jsxs)(d.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(q.pG, q.sL, q.XR),
        children: [
            l,
            (0, s.jsxs)("span", {
                className: q.Z_,
                children: [
                    null != l ? (0, s.jsx)("span", { className: q.uk, "aria-hidden": !0 }) : null,
                    (0, s.jsx)(a, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
                    (0, s.jsx)("span", { children: (0, y.T8)(e) }),
                ],
            }),
        ],
    });
}
function nn(n) {
    let { time: e, type: l, serverId: a } = n,
        i = null != l ? b.d[l] : null,
        t = (0, s.jsx)("span", { className: q.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(d.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(q.pG, q.sL, q.kB),
        children: [
            null != e ? (0, s.jsx)("span", { className: q.wP, children: e }) : null,
            null != l && null != i
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          null != e ? t : null,
                          (0, s.jsx)(i, { size: "xxs", color: "currentColor", className: q.Wy, "aria-hidden": !0 }),
                          (0, s.jsx)("span", { className: q.p8, children: (0, y.T8)(l) }),
                      ],
                  })
                : null,
            null != e || null != l ? t : null,
            (0, s.jsx)(Q, { guildId: a }),
        ],
    });
}
function ne(n) {
    let { project: e, avatarOnly: l, onContextMenu: i } = n,
        t = a.useRef(null),
        r = (0, N.vm)(e.owner_user_id),
        u = (0, f.tx)(r);
    return null == r
        ? null
        : (0, s.jsx)(h.A, {
              targetElementRef: t,
              user: r,
              guildId: e.guild_id,
              children: (n) =>
                  (0, s.jsxs)(x.D, {
                      ...n,
                      innerRef: t,
                      tag: "span",
                      className: q.O_,
                      "aria-label": B.intl.formatToPlainString(B.t["8yRya1"], { name: u }),
                      onContextMenu: i,
                      children: [
                          (0, s.jsx)(o.eu, {
                              src: r.getAvatarURL(e.guild_id, (0, c.FT)(c._3.SIZE_24)),
                              size: c._3.SIZE_24,
                              "aria-hidden": !0,
                          }),
                          l
                              ? null
                              : (0, s.jsx)(d.E, {
                                    tag: "span",
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    lineClamp: 1,
                                    className: q.jE,
                                    children: u,
                                }),
                      ],
                  }),
          });
}
let nl = a.memo(function (n) {
    var e;
    let l,
        a,
        i,
        {
            project: t,
            onSelect: o,
            selected: c = !1,
            renderActions: j,
            onContextMenu: h,
            hideOwner: g = !1,
            ownerPlacement: f = "caption",
            ownerAvatarOnly: N = !1,
            showServer: b = !1,
            listItemId: I,
        } = n,
        {
            status: T,
            unread: D,
            deleting: F,
        } = ((l = t.id),
        (a = (t.supported_surfaces?.length ?? 0) > 0),
        (0, u.cf)(
            G,
            () => ({
                status: (function (n) {
                    let { thinking: e, publishState: l, everPublished: s } = n;
                    return e
                        ? "in_progress"
                        : null != l && ("nothing_built" === l || "not_live" === l || "live_outdated" === l)
                          ? "draft"
                          : (null != l && (0, z.lE)(l)) || s
                            ? "published"
                            : "draft";
                })({
                    thinking: E.A.isThinking(l),
                    publishState: M.A.getPublishStatus(l)?.publishState ?? null,
                    everPublished: a,
                }),
                unread: (0, w.tz)(l) && !(0, k.j)(S.A.settings, l),
                deleting: L.Ay.isProjectDeleting(l),
            }),
            [l, a],
        )),
        O = !F && "in_progress" === T,
        Z = !F && D,
        U = "trailing" === f,
        H = U && !g,
        Q = U ? (0, y.bQ)([...(t.supported_surfaces ?? []), ...(t.preview_supported_surfaces ?? [])]) : null,
        nl = F || "published" === T ? null : T,
        ns = U && b ? (0, _.fL)(t) : null,
        na = [null != nl ? B.intl.string(X[nl]) : null, Z ? B.intl.string(P.default["N+3Pzk"]) : null]
            .filter(Boolean)
            .join(", "),
        ni =
            ((e = U ? "full" : "abbreviated"),
            Number.isNaN((i = null != t.updated_at ? Date.parse(t.updated_at) : 0 / 0))
                ? null
                : (0, C.Ay)({ since: i, getFormatter: "full" === e ? R : C.i, includeWeeks: !0 })),
        nt = null == h || F ? void 0 : (n) => h(n, t),
        nr = H ? (0, s.jsx)(ne, { project: t, avatarOnly: N, onContextMenu: nt }) : null,
        nu = (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsxs)("span", {
                    className: q.Kk,
                    children: [
                        (0, s.jsx)(A.A, { project: t, size: "sidebar", className: null != nl ? W : void 0 }),
                        null != nl ? (0, s.jsx)(Y, { status: nl }) : null,
                    ],
                }),
                (0, s.jsxs)("span", {
                    className: q.rf,
                    children: [
                        (0, s.jsx)(d.E, {
                            variant: "body-md/medium",
                            color: "none",
                            className: r()(q.UU, { [V.Hz]: O }),
                            children: t.name,
                        }),
                        F
                            ? (0, s.jsx)(d.E, {
                                  variant: "body-xs/normal",
                                  color: "none",
                                  className: r()(q.pG, q.sL),
                                  children: B.intl.string(P.default.Yh5pAc),
                              })
                            : O
                              ? (0, s.jsx)(J, { projectId: t.id })
                              : null != ns
                                ? (0, s.jsx)(nn, { time: ni, type: Q, serverId: ns })
                                : null != Q
                                  ? (0, s.jsx)($, { type: Q, time: ni })
                                  : g || U
                                    ? null != ni
                                        ? (0, s.jsx)(d.E, {
                                              variant: "body-xs/normal",
                                              color: "none",
                                              className: r()(q.pG, q.sL),
                                              children: ni,
                                          })
                                        : null
                                    : (0, s.jsx)(K, { project: t, time: ni }),
                    ],
                }),
                "" !== na ? (0, s.jsx)(p.A, { children: na }) : null,
            ],
        });
    return null == o
        ? (0, s.jsxs)("li", {
              className: r()(q.AS, { [q.Cp]: F }),
              "aria-busy": F,
              children: [
                  Z ? (0, s.jsx)("span", { className: q.dM, "aria-hidden": !0 }) : null,
                  (0, s.jsxs)("div", {
                      className: r()(q.nM, q.bl, { [q.gy]: Z }),
                      onContextMenu: nt,
                      children: [nu, null == j || F ? null : (0, s.jsx)("div", { className: q.a7, children: j(t) })],
                  }),
              ],
          })
        : (0, s.jsxs)("li", {
              className: r()(q.AS, { [q.Cp]: F, [q.vX]: null != j && !U, [q.f1]: U }),
              "aria-busy": F,
              children: [
                  Z ? (0, s.jsx)("span", { className: q.dM, "aria-hidden": !0 }) : null,
                  (0, s.jsx)(x.D, {
                      className: r()(q.nM, { [q.SO]: U, [q.wH]: c, [q.gy]: Z, [q.wR]: null != I }),
                      "data-list-item-id": I,
                      focusProps: null != I ? { enabled: !1 } : void 0,
                      "aria-current": c ? "page" : void 0,
                      tabIndex: F ? -1 : void 0,
                      onMouseDown: F
                          ? void 0
                          : (n) => {
                                0 === n.button && (0, v.tf)(t.id);
                            },
                      onClick: F ? void 0 : () => o(t),
                      onContextMenu: nt,
                      children: nu,
                  }),
                  null != j
                      ? (0, s.jsx)("div", {
                            className: r()(q.XI, { [q.Rn]: F }),
                            children: F ? (0, s.jsx)(m.y, { type: m.t.SPINNING_CIRCLE_SIMPLE }) : j(t),
                        })
                      : null,
                  nr,
              ],
          });
});
var ns = l(831727);
function na(n) {
    let {
        projects: e,
        onSelect: l,
        selectedProjectId: a = null,
        renderProjectActions: t,
        onProjectContextMenu: r,
        listRef: u,
        hideOwner: d = !1,
        ownerPlacement: o,
        ownerAvatarOnly: c,
        showServer: x = !1,
        listNavigatorId: p,
    } = n;
    return (0, s.jsx)("ul", {
        ref: u,
        className: ns.p,
        children: e.map((n) =>
            (0, s.jsx)(
                nl,
                {
                    project: n,
                    onSelect: l,
                    selected: n.id === a,
                    renderActions: t,
                    onContextMenu: r,
                    hideOwner: "function" == typeof d ? d(n) : d,
                    ownerPlacement: o,
                    ownerAvatarOnly: c,
                    showServer: x,
                    listItemId: null != p ? (0, i.t$)(p, n.id) : void 0,
                },
                n.id,
            ),
        ),
    });
}
