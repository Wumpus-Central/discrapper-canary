l.d(e, { A: () => Q });
var s = l(477900),
    a = l(582128),
    t = l(503698),
    i = l.n(t),
    r = l(834730),
    u = l(97808),
    o = l(778712),
    d = l(939249),
    c = l(140735),
    p = l(289873),
    x = l(381849),
    m = l(342296),
    j = l(427262),
    h = l(503275),
    g = l(233470),
    N = l(845079),
    _ = l(694185),
    f = l(967828),
    v = l(855986),
    A = l(617617),
    b = l(218461),
    y = l(513425),
    C = l(404373),
    S = l(260498),
    I = l(189714),
    E = l(722701),
    k = l(811587);
let L = [S.Ay, y.A, b.Ay, A.A, E.A];
var w = l(866665),
    M = l(22231),
    R = l(646514),
    z = l(258576),
    P = l(792996),
    G = l(482062);
let T = G.w5,
    D = { in_progress: z.default["Y8pS+n"], draft: z.default.CSAaT0 };
function Z(n) {
    let { status: e } = n;
    return (0, s.jsx)(w.m, {
        text: P.intl.string(D[e]),
        position: "top",
        ariaHidden: !0,
        children: (0, s.jsx)("span", {
            className: G.qS,
            "aria-hidden": !0,
            children:
                "in_progress" === e
                    ? (0, s.jsx)(p.y, { type: p.t.SPINNING_CIRCLE_SIMPLE, className: G.u1, itemClassName: G.pu })
                    : (0, s.jsx)(M.PencilIcon, { size: "xxs", color: R.A.colors.ICON_SUBTLE }),
        }),
    });
}
var F = l(731084),
    U = l(104317),
    H = l(886540),
    O = l(162052),
    B = l(790624);
function X() {
    return { ...(0, x._e)(), weeks: z.default["ArVv/D"] };
}
function Y(n) {
    let { projectId: e } = n,
        l = (0, v.bG)(
            [y.A],
            () => {
                let n = (0, H.Ji)(y.A.getMessages(e));
                return null == n
                    ? null
                    : ((0, U.w)(n.steps) ??
                          (0, F.Dy)({
                              activity: y.A.getThinkingActivity(e),
                              compacting: y.A.isCompacting(e),
                              saving: y.A.isSaving(e),
                          }));
            },
            [e],
        );
    return (0, s.jsx)(r.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(B.pG, O.Hz),
        "aria-hidden": !0,
        children: l ?? P.intl.string(z.default["Y8pS+n"]),
    });
}
function V(n) {
    let { project: e, time: l } = n,
        a = (0, h.vm)(e.owner_user_id),
        t = (0, j.tx)(a),
        d = (0, s.jsx)("span", { className: B.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(r.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(B.pG, B.sL, B.kB),
        children: [
            l,
            null != a
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          null != l ? d : null,
                          (0, s.jsx)(u.eu, {
                              src: a.getAvatarURL(e.guild_id, (0, o.FT)(o._3.SIZE_16)),
                              size: o._3.SIZE_16,
                              className: B.Wy,
                              "aria-hidden": !0,
                          }),
                          (0, s.jsx)("span", { className: B.p8, children: t }),
                      ],
                  })
                : null,
        ],
    });
}
function W(n) {
    let { type: e, time: l } = n,
        a = f.d[e];
    return (0, s.jsxs)(r.E, {
        variant: "body-xs/normal",
        color: "none",
        className: i()(B.pG, B.sL, B.XR),
        children: [
            l,
            (0, s.jsxs)("span", {
                className: B.Z_,
                children: [
                    null != l ? (0, s.jsx)("span", { className: B.uk, "aria-hidden": !0 }) : null,
                    (0, s.jsx)(a, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
                    (0, s.jsx)("span", { children: (0, _.T8)(e) }),
                ],
            }),
        ],
    });
}
function q(n) {
    let { project: e, onContextMenu: l } = n,
        t = a.useRef(null),
        i = (0, h.vm)(e.owner_user_id),
        c = (0, j.tx)(i);
    return null == i
        ? null
        : (0, s.jsx)(m.A, {
              targetElementRef: t,
              user: i,
              guildId: e.guild_id,
              children: (n) =>
                  (0, s.jsxs)(d.D, {
                      ...n,
                      innerRef: t,
                      tag: "span",
                      className: B.O_,
                      "aria-label": P.intl.formatToPlainString(P.t["8yRya1"], { name: c }),
                      onContextMenu: l,
                      children: [
                          (0, s.jsx)(u.eu, {
                              src: i.getAvatarURL(e.guild_id, (0, o.FT)(o._3.SIZE_24)),
                              size: o._3.SIZE_24,
                              "aria-hidden": !0,
                          }),
                          (0, s.jsx)(r.E, {
                              tag: "span",
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              className: B.jE,
                              children: c,
                          }),
                      ],
                  }),
          });
}
let J = a.memo(function (n) {
    let e,
        l,
        {
            project: a,
            onSelect: t,
            selected: u = !1,
            renderActions: o,
            onContextMenu: m,
            hideOwner: j = !1,
            ownerPlacement: h = "caption",
        } = n,
        {
            status: f,
            unread: b,
            deleting: w,
        } = ((e = a.id),
        (l = (a.supported_surfaces?.length ?? 0) > 0),
        (0, v.cf)(
            L,
            () => ({
                status: (function (n) {
                    let { thinking: e, publishState: l, everPublished: s } = n;
                    return e
                        ? "in_progress"
                        : null != l && ("nothing_built" === l || "not_live" === l || "live_outdated" === l)
                          ? "draft"
                          : (null != l && (0, k.l)(l)) || s
                            ? "published"
                            : "draft";
                })({
                    thinking: y.A.isThinking(e),
                    publishState: E.A.getPublishStatus(e)?.publishState ?? null,
                    everPublished: l,
                }),
                unread: (0, C.tz)(e) && !(0, I.j)(A.A.settings, e),
                deleting: S.Ay.isProjectDeleting(e),
            }),
            [e, l],
        )),
        M = !w && "in_progress" === f,
        R = !w && b,
        G = "trailing" === h,
        F = G ? (0, _.bQ)([...(a.supported_surfaces ?? []), ...(a.preview_supported_surfaces ?? [])]) : null,
        U = w || "published" === f ? null : f,
        H = [null != U ? P.intl.string(D[U]) : null, R ? P.intl.string(z.default["N+3Pzk"]) : null]
            .filter(Boolean)
            .join(", "),
        J = (function (n) {
            if (null == n.updated_at) return null;
            let e = Date.parse(n.updated_at);
            return Number.isNaN(e) ? null : e;
        })(a),
        K = null != J ? (0, x.Ay)({ since: J, getFormatter: G ? X : x.i, includeWeeks: !0 }) : null,
        Q = null == m || w ? void 0 : (n) => m(n, a),
        $ = G ? (0, s.jsx)(q, { project: a, onContextMenu: Q }) : null,
        nn = (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsxs)("span", {
                    className: B.Kk,
                    children: [
                        (0, s.jsx)(N.A, { project: a, size: "sidebar", className: null != U ? T : void 0 }),
                        null != U ? (0, s.jsx)(Z, { status: U }) : null,
                    ],
                }),
                (0, s.jsxs)("span", {
                    className: B.rf,
                    children: [
                        (0, s.jsx)(r.E, {
                            variant: "body-md/medium",
                            color: "none",
                            className: i()(B.UU, { [O.Hz]: M }),
                            children: a.name,
                        }),
                        w
                            ? (0, s.jsx)(r.E, {
                                  variant: "body-xs/normal",
                                  color: "none",
                                  className: i()(B.pG, B.sL),
                                  children: P.intl.string(z.default.Yh5pAc),
                              })
                            : M
                              ? (0, s.jsx)(Y, { projectId: a.id })
                              : null != F
                                ? (0, s.jsx)(W, { type: F, time: K })
                                : j || G
                                  ? null != K
                                      ? (0, s.jsx)(r.E, {
                                            variant: "body-xs/normal",
                                            color: "none",
                                            className: i()(B.pG, B.sL),
                                            children: K,
                                        })
                                      : null
                                  : (0, s.jsx)(V, { project: a, time: K }),
                    ],
                }),
                "" !== H ? (0, s.jsx)(c.A, { children: H }) : null,
            ],
        });
    return null == t
        ? (0, s.jsxs)("li", {
              className: i()(B.AS, { [B.Cp]: w }),
              "aria-busy": w,
              children: [
                  R ? (0, s.jsx)("span", { className: B.dM, "aria-hidden": !0 }) : null,
                  (0, s.jsxs)("div", {
                      className: i()(B.nM, B.bl, { [B.gy]: R }),
                      onContextMenu: Q,
                      children: [nn, null == o || w ? null : (0, s.jsx)("div", { className: B.a7, children: o(a) })],
                  }),
              ],
          })
        : (0, s.jsxs)("li", {
              className: i()(B.AS, { [B.Cp]: w, [B.vX]: null != o && !G, [B.f1]: G }),
              "aria-busy": w,
              children: [
                  R ? (0, s.jsx)("span", { className: B.dM, "aria-hidden": !0 }) : null,
                  (0, s.jsx)(d.D, {
                      className: i()(B.nM, { [B.SO]: G, [B.wH]: u, [B.gy]: R }),
                      "aria-current": u ? "page" : void 0,
                      tabIndex: w ? -1 : void 0,
                      onMouseDown: w
                          ? void 0
                          : (n) => {
                                0 === n.button && (0, g.tf)(a.id);
                            },
                      onClick: w ? void 0 : () => t(a),
                      onContextMenu: Q,
                      children: nn,
                  }),
                  null != o
                      ? (0, s.jsx)("div", {
                            className: i()(B.XI, { [B.Rn]: w }),
                            children: w ? (0, s.jsx)(p.y, { type: p.t.SPINNING_CIRCLE_SIMPLE }) : o(a),
                        })
                      : null,
                  $,
              ],
          });
});
var K = l(831727);
function Q(n) {
    let {
        projects: e,
        onSelect: l,
        selectedProjectId: a = null,
        renderProjectActions: t,
        onProjectContextMenu: i,
        hideOwner: r = !1,
        ownerPlacement: u,
    } = n;
    return (0, s.jsx)("ul", {
        className: K.p,
        children: e.map((n) =>
            (0, s.jsx)(
                J,
                {
                    project: n,
                    onSelect: l,
                    selected: n.id === a,
                    renderActions: t,
                    onContextMenu: i,
                    hideOwner: r,
                    ownerPlacement: u,
                },
                n.id,
            ),
        ),
    });
}
