e.d(l, { A: () => na });
var s = e(477900),
    a = e(582128),
    t = e(602034),
    i = e(503698),
    r = e.n(i),
    u = e(855986),
    d = e(834730),
    o = e(97808),
    c = e(778712),
    x = e(939249),
    p = e(140735),
    m = e(289873),
    j = e(682163),
    h = e(381849),
    g = e(342296),
    f = e(71393),
    N = e(427262),
    v = e(503275),
    A = e(233470),
    _ = e(845079),
    y = e(313537),
    b = e(694185),
    C = e(967828),
    S = e(617617),
    I = e(217366),
    E = e(513425),
    w = e(404373),
    L = e(260498),
    k = e(189714),
    M = e(722701),
    z = e(811587);
let P = [L.Ay, E.A, I.Ay, S.A, M.A];
var R = e(866665),
    G = e(22231),
    T = e(646514),
    D = e(258576),
    F = e(146587),
    O = e(482062);
let Z = O.w5,
    U = { in_progress: D.default["Y8pS+n"], draft: D.default.CSAaT0 };
function B(n) {
    let { status: l } = n;
    return (0, s.jsx)(R.m, {
        text: F.intl.string(U[l]),
        position: "top",
        ariaHidden: !0,
        children: (0, s.jsx)("span", {
            className: O.qS,
            "aria-hidden": !0,
            children:
                "in_progress" === l
                    ? (0, s.jsx)(m.y, { type: m.t.SPINNING_CIRCLE_SIMPLE, className: O.u1, itemClassName: O.pu })
                    : (0, s.jsx)(G.PencilIcon, { size: "xxs", color: T.A.colors.ICON_SUBTLE }),
        }),
    });
}
var H = e(731084),
    W = e(104317),
    X = e(886540),
    Y = e(162052),
    V = e(790624);
function q() {
    return { ...(0, h._e)(), weeks: D.default["ArVv/D"] };
}
function J(n) {
    let { projectId: l } = n,
        e = (0, u.bG)(
            [E.A],
            () => {
                let n = (0, X.Ji)(E.A.getMessages(l));
                return null == n
                    ? null
                    : ((0, W.w)(n.steps) ??
                          (0, H.Dy)({
                              activity: E.A.getThinkingActivity(l),
                              compacting: E.A.isCompacting(l),
                              saving: E.A.isSaving(l),
                          }));
            },
            [l],
        );
    return (0, s.jsx)(d.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(V.pG, Y.Hz),
        "aria-hidden": !0,
        children: e ?? F.intl.string(D.default["Y8pS+n"]),
    });
}
function K(n) {
    let { project: l, time: e } = n,
        a = (0, v.vm)(l.owner_user_id),
        t = (0, N.tx)(a),
        i = (0, s.jsx)("span", { className: V.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(d.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(V.pG, V.sL, V.kB),
        children: [
            e,
            null != a
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          null != e ? i : null,
                          (0, s.jsx)(o.eu, {
                              src: a.getAvatarURL(l.guild_id, (0, c.FT)(c._3.SIZE_16)),
                              size: c._3.SIZE_16,
                              className: V.Wy,
                              "aria-hidden": !0,
                          }),
                          (0, s.jsx)("span", { className: V.p8, children: t }),
                      ],
                  })
                : null,
        ],
    });
}
function Q(n) {
    let { guildId: l } = n,
        e = (0, u.bG)([f.A], () => f.A.getGuild(l), [l]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != e
                ? (0, s.jsx)(j.Ay, { guild: e, size: j.Ay.Sizes.SMOL, active: !0, className: V.Wy, "aria-hidden": !0 })
                : null,
            (0, s.jsx)("span", { className: r()(V.p8, V.E8), children: e?.name ?? F.intl.string(D.default["6bhivN"]) }),
        ],
    });
}
function $(n) {
    let { type: l, time: e } = n,
        a = C.d[l];
    return (0, s.jsxs)(d.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(V.pG, V.sL, V.XR),
        children: [
            e,
            (0, s.jsxs)("span", {
                className: V.Z_,
                children: [
                    null != e ? (0, s.jsx)("span", { className: V.uk, "aria-hidden": !0 }) : null,
                    (0, s.jsx)(a, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
                    (0, s.jsx)("span", { children: (0, b.T8)(l) }),
                ],
            }),
        ],
    });
}
function nn(n) {
    let { time: l, type: e, serverId: a } = n,
        t = null != e ? C.d[e] : null,
        i = (0, s.jsx)("span", { className: V.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(d.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(V.pG, V.sL, V.kB),
        children: [
            null != l ? (0, s.jsx)("span", { className: V.wP, children: l }) : null,
            null != e && null != t
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          null != l ? i : null,
                          (0, s.jsx)(t, { size: "xxs", color: "currentColor", className: V.Wy, "aria-hidden": !0 }),
                          (0, s.jsx)("span", { className: V.p8, children: (0, b.T8)(e) }),
                      ],
                  })
                : null,
            null != l || null != e ? i : null,
            (0, s.jsx)(Q, { guildId: a }),
        ],
    });
}
function nl(n) {
    let { project: l, avatarOnly: e, onContextMenu: t } = n,
        i = a.useRef(null),
        r = (0, v.vm)(l.owner_user_id),
        u = (0, N.tx)(r);
    return null == r
        ? null
        : (0, s.jsx)(g.A, {
              targetElementRef: i,
              user: r,
              guildId: l.guild_id,
              children: (n) =>
                  (0, s.jsxs)(x.D, {
                      ...n,
                      innerRef: i,
                      tag: "span",
                      className: V.O_,
                      "aria-label": F.intl.formatToPlainString(F.t["8yRya1"], { name: u }),
                      onContextMenu: t,
                      children: [
                          (0, s.jsx)(o.eu, {
                              src: r.getAvatarURL(l.guild_id, (0, c.FT)(c._3.SIZE_24)),
                              size: c._3.SIZE_24,
                              "aria-hidden": !0,
                          }),
                          e
                              ? null
                              : (0, s.jsx)(d.E, {
                                    tag: "span",
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    lineClamp: 1,
                                    className: V.jE,
                                    children: u,
                                }),
                      ],
                  }),
          });
}
let ne = a.memo(function (n) {
    let l,
        e,
        {
            project: a,
            onSelect: t,
            selected: i = !1,
            renderActions: o,
            onContextMenu: c,
            hideOwner: j = !1,
            ownerPlacement: g = "caption",
            ownerAvatarOnly: f = !1,
            showServer: N = !1,
            listItemId: v,
        } = n,
        {
            status: C,
            unread: I,
            deleting: R,
        } = ((l = a.id),
        (e = (a.supported_surfaces?.length ?? 0) > 0),
        (0, u.cf)(
            P,
            () => ({
                status: (function (n) {
                    let { thinking: l, publishState: e, everPublished: s } = n;
                    return l
                        ? "in_progress"
                        : null != e && ("nothing_built" === e || "not_live" === e || "live_outdated" === e)
                          ? "draft"
                          : (null != e && (0, z.lE)(e)) || s
                            ? "published"
                            : "draft";
                })({
                    thinking: E.A.isThinking(l),
                    publishState: M.A.getPublishStatus(l)?.publishState ?? null,
                    everPublished: e,
                }),
                unread: (0, w.tz)(l) && !(0, k.j)(S.A.settings, l),
                deleting: L.Ay.isProjectDeleting(l),
            }),
            [l, e],
        )),
        G = !R && "in_progress" === C,
        T = !R && I,
        O = "trailing" === g,
        H = O && !j,
        W = O ? (0, b.bQ)([...(a.supported_surfaces ?? []), ...(a.preview_supported_surfaces ?? [])]) : null,
        X = R || "published" === C ? null : C,
        Q = O && N ? (0, y.fL)(a) : null,
        ne = [null != X ? F.intl.string(U[X]) : null, T ? F.intl.string(D.default["N+3Pzk"]) : null]
            .filter(Boolean)
            .join(", "),
        ns = (function (n) {
            if (null == n.updated_at) return null;
            let l = Date.parse(n.updated_at);
            return Number.isNaN(l) ? null : l;
        })(a),
        na = null != ns ? (0, h.Ay)({ since: ns, getFormatter: O ? q : h.i, includeWeeks: !0 }) : null,
        nt = null == c || R ? void 0 : (n) => c(n, a),
        ni = H ? (0, s.jsx)(nl, { project: a, avatarOnly: f, onContextMenu: nt }) : null,
        nr = (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsxs)("span", {
                    className: V.Kk,
                    children: [
                        (0, s.jsx)(_.A, { project: a, size: "sidebar", className: null != X ? Z : void 0 }),
                        null != X ? (0, s.jsx)(B, { status: X }) : null,
                    ],
                }),
                (0, s.jsxs)("span", {
                    className: V.rf,
                    children: [
                        (0, s.jsx)(d.E, {
                            variant: "body-md/medium",
                            color: "none",
                            className: r()(V.UU, { [Y.Hz]: G }),
                            children: a.name,
                        }),
                        R
                            ? (0, s.jsx)(d.E, {
                                  variant: "body-xs/normal",
                                  color: "none",
                                  className: r()(V.pG, V.sL),
                                  children: F.intl.string(D.default.Yh5pAc),
                              })
                            : G
                              ? (0, s.jsx)(J, { projectId: a.id })
                              : null != Q
                                ? (0, s.jsx)(nn, { time: na, type: W, serverId: Q })
                                : null != W
                                  ? (0, s.jsx)($, { type: W, time: na })
                                  : j || O
                                    ? null != na
                                        ? (0, s.jsx)(d.E, {
                                              variant: "body-xs/normal",
                                              color: "none",
                                              className: r()(V.pG, V.sL),
                                              children: na,
                                          })
                                        : null
                                    : (0, s.jsx)(K, { project: a, time: na }),
                    ],
                }),
                "" !== ne ? (0, s.jsx)(p.A, { children: ne }) : null,
            ],
        });
    return null == t
        ? (0, s.jsxs)("li", {
              className: r()(V.AS, { [V.Cp]: R }),
              "aria-busy": R,
              children: [
                  T ? (0, s.jsx)("span", { className: V.dM, "aria-hidden": !0 }) : null,
                  (0, s.jsxs)("div", {
                      className: r()(V.nM, V.bl, { [V.gy]: T }),
                      onContextMenu: nt,
                      children: [nr, null == o || R ? null : (0, s.jsx)("div", { className: V.a7, children: o(a) })],
                  }),
              ],
          })
        : (0, s.jsxs)("li", {
              className: r()(V.AS, { [V.Cp]: R, [V.vX]: null != o && !O, [V.f1]: O }),
              "aria-busy": R,
              children: [
                  T ? (0, s.jsx)("span", { className: V.dM, "aria-hidden": !0 }) : null,
                  (0, s.jsx)(x.D, {
                      className: r()(V.nM, { [V.SO]: O, [V.wH]: i, [V.gy]: T, [V.wR]: null != v }),
                      "data-list-item-id": v,
                      focusProps: null != v ? { enabled: !1 } : void 0,
                      "aria-current": i ? "page" : void 0,
                      tabIndex: R ? -1 : void 0,
                      onMouseDown: R
                          ? void 0
                          : (n) => {
                                0 === n.button && (0, A.tf)(a.id);
                            },
                      onClick: R ? void 0 : () => t(a),
                      onContextMenu: nt,
                      children: nr,
                  }),
                  null != o
                      ? (0, s.jsx)("div", {
                            className: r()(V.XI, { [V.Rn]: R }),
                            children: R ? (0, s.jsx)(m.y, { type: m.t.SPINNING_CIRCLE_SIMPLE }) : o(a),
                        })
                      : null,
                  ni,
              ],
          });
});
var ns = e(831727);
function na(n) {
    let {
        projects: l,
        onSelect: e,
        selectedProjectId: a = null,
        renderProjectActions: i,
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
        children: l.map((n) =>
            (0, s.jsx)(
                ne,
                {
                    project: n,
                    onSelect: e,
                    selected: n.id === a,
                    renderActions: i,
                    onContextMenu: r,
                    hideOwner: "function" == typeof d ? d(n) : d,
                    ownerPlacement: o,
                    ownerAvatarOnly: c,
                    showServer: x,
                    listItemId: null != p ? (0, t.t$)(p, n.id) : void 0,
                },
                n.id,
            ),
        ),
    });
}
