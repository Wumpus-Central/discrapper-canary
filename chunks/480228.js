l.d(e, { A: () => np });
var s = l(477900),
    a = l(582128),
    t = l(602034),
    i = l(503698),
    r = l.n(i),
    o = l(855986),
    c = l(834730),
    u = l(97808),
    d = l(778712),
    x = l(22231),
    m = l(366010),
    j = l(38021),
    p = l(140735),
    h = l(939249),
    g = l(289873),
    f = l(682163),
    N = l(71393),
    v = l(427262),
    A = l(503275),
    _ = l(233470),
    y = l(845079),
    b = l(313537),
    w = l(381849),
    C = l(617617),
    I = l(217366),
    S = l(513425),
    L = l(404373),
    E = l(260498),
    k = l(189714),
    M = l(722701),
    R = l(811587),
    D = l(258576);
function G() {
    return { ...(0, w._e)(), weeks: D.default["ArVv/D"] };
}
function P(n, e) {
    let l = null != n.updated_at ? Date.parse(n.updated_at) : 0 / 0;
    return Number.isNaN(l) ? null : (0, w.Ay)({ since: l, getFormatter: "full" === e ? G : w.i, includeWeeks: !0 });
}
let z = [E.Ay, S.A, I.Ay, C.A, M.A];
var F = l(731084),
    Y = l(115982),
    T = l(886540),
    U = l(587895),
    Z = l(537129);
let q = ["dots", "grid", "waves", "diagonal"];
var H = l(474736);
let O = [H.Rt, H.K, H.RU, H.Yw, H.d5, H.YL, H.RO, H.Yq],
    B = { dots: H.bf, grid: H.F, waves: H.R, diagonal: H.GB };
function W(n) {
    let e,
        { project: l, started: a } = n,
        { gradient: t, pattern: i } = {
            gradient:
                (e = (function (n) {
                    let e = 0x811c9dc5;
                    for (let l = 0; l < n.length; l++) ((e ^= n.charCodeAt(l)), (e = Math.imul(e, 0x1000193)));
                    return e >>> 0;
                })(l.id)) % 8,
            pattern: q[Math.floor(e / 8) % q.length],
        };
    return (0, s.jsxs)("span", {
        className: H.qf,
        "aria-hidden": !0,
        children: [
            a ? (0, s.jsx)("span", { className: r()(H.uq, O[t]) }) : null,
            (0, s.jsx)("span", { className: r()(H.T1, B[i]) }),
        ],
    });
}
function V(n) {
    let e,
        l,
        { project: t, started: i, className: c } = n,
        u =
            ((e = t.preview_application_id ?? t.application_id),
            (l = (0, o.bG)([U.A], () => U.A.getApplication(e)?.getCoverImageURL(320) ?? null, [e, 320])),
            a.useEffect(() => (0, Z.A)(e), [e]),
            l),
        [d, x] = a.useState(null),
        m = null != u && "" !== u.trim() && u !== d ? u : null;
    return (0, s.jsx)("span", {
        className: r()(H.Iv, c),
        children:
            null != m
                ? (0, s.jsx)("img", { alt: "", src: m, className: r()(H.Sl, { [H.DY]: !i }), onError: () => x(m) })
                : (0, s.jsx)(W, { project: t, started: i }),
    });
}
var K = l(866665),
    X = l(146587),
    J = l(426010);
let $ = { in_progress: D.default["Y8pS+n"], unread: D.default["N+3Pzk"] },
    Q = J.w5;
function nn(n) {
    let { indicator: e } = n;
    return (0, s.jsx)(K.m, {
        text: X.intl.string($[e]),
        position: "top",
        ariaHidden: !0,
        children: (0, s.jsx)("span", {
            className: J.h5,
            "aria-hidden": !0,
            children:
                "in_progress" === e
                    ? (0, s.jsx)(g.y, { type: g.t.SPINNING_CIRCLE_SIMPLE, className: J.u1, itemClassName: J.pu })
                    : (0, s.jsx)("span", { className: J.Zm }),
        }),
    });
}
var ne = l(162052),
    nl = l(269392);
function ns(n) {
    let { projectId: e } = n,
        l = (0, o.bG)(
            [S.A],
            () => {
                let n = (0, T.Ji)(S.A.getMessages(e));
                return null == n
                    ? null
                    : ((0, Y.w)(n.steps) ??
                          (0, F.Dy)({
                              activity: S.A.getThinkingActivity(e),
                              compacting: S.A.isCompacting(e),
                              saving: S.A.isSaving(e),
                          }));
            },
            [e],
        );
    return (0, s.jsx)(c.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(nl.pG, ne.Hz),
        "aria-hidden": !0,
        children: l ?? X.intl.string(D.default["Y8pS+n"]),
    });
}
function na(n) {
    let { project: e, time: l } = n,
        a = (0, A.vm)(e.owner_user_id),
        t = (0, v.tx)(a),
        i = (0, s.jsx)("span", { className: nl.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(c.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(nl.pG, nl.sL, nl.kB),
        children: [
            l,
            null != a
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          null != l ? i : null,
                          (0, s.jsx)(u.eu, {
                              src: a.getAvatarURL(e.guild_id, (0, d.FT)(d._3.SIZE_16)),
                              size: d._3.SIZE_16,
                              className: nl.Wy,
                              "aria-hidden": !0,
                          }),
                          (0, s.jsx)("span", { className: nl.p8, children: t }),
                      ],
                  })
                : null,
        ],
    });
}
function nt(n) {
    let { guildId: e } = n,
        l = (0, o.bG)([N.A], () => N.A.getGuild(e), [e]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != l
                ? (0, s.jsx)(f.Ay, { guild: l, size: f.Ay.Sizes.SMOL, active: !0, className: nl.Wy, "aria-hidden": !0 })
                : null,
            (0, s.jsx)("span", {
                className: r()(nl.p8, nl.E8),
                children: l?.name ?? X.intl.string(D.default["6bhivN"]),
            }),
        ],
    });
}
function ni(n) {
    let { project: e, time: l, showOwner: a, serverId: t } = n,
        i = (0, A.vm)(e.owner_user_id),
        o = (0, v.tx)(i),
        x = null != l,
        m = a && null != i,
        j = (0, s.jsx)("span", { className: nl.uk, "aria-hidden": !0 });
    return (0, s.jsxs)(c.E, {
        variant: "body-xs/normal",
        color: "none",
        className: r()(nl.pG, nl.sL, nl.kB),
        children: [
            x ? (0, s.jsx)("span", { className: nl.wP, children: l }) : null,
            m
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          x ? j : null,
                          (0, s.jsx)(u.eu, {
                              src: i.getAvatarURL(e.guild_id, (0, d.FT)(d._3.SIZE_16)),
                              size: d._3.SIZE_16,
                              className: nl.Wy,
                              "aria-hidden": !0,
                          }),
                          (0, s.jsx)("span", { className: nl.p8, children: o }),
                      ],
                  })
                : null,
            null != t
                ? (0, s.jsxs)(s.Fragment, { children: [x || m ? j : null, (0, s.jsx)(nt, { guildId: t })] })
                : null,
        ],
    });
}
function nr(n) {
    let { className: e } = n;
    return (0, s.jsxs)("span", {
        className: r()(nl.qY, e),
        children: [
            (0, s.jsx)(x.PencilIcon, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, s.jsx)(c.E, {
                tag: "span",
                variant: "body-xs/medium",
                color: "none",
                children: X.intl.string(D.default.CSAaT0),
            }),
        ],
    });
}
function no(n) {
    let { project: e, indicator: l, className: a } = n;
    return (0, s.jsxs)("span", {
        className: r()(nl.Kk, a),
        children: [
            (0, s.jsx)("span", {
                className: r()(nl.Mn, null != l ? Q : void 0),
                children: (0, s.jsx)(y.A, { project: e, size: "card", className: nl.Dp }),
            }),
            null != l ? (0, s.jsx)(nn, { indicator: l }) : null,
        ],
    });
}
function nc(n) {
    let { name: e, inProgress: l, showDraft: a } = n;
    return (0, s.jsxs)("span", {
        className: nl.DD,
        children: [
            (0, s.jsx)(c.E, {
                variant: "body-md/medium",
                color: "none",
                className: r()(nl.UU, { [ne.Hz]: l }),
                children: e,
            }),
            a ? (0, s.jsx)(nr, {}) : null,
        ],
    });
}
function nu(n) {
    let e,
        l,
        s,
        {
            status: a,
            unread: t,
            deleting: i,
            started: r,
        } = ((e = n.id),
        (l = (n.supported_surfaces?.length ?? 0) > 0),
        (s = (0, R.uy)(n, null)),
        (0, o.cf)(z, () => {
            let n = M.A.getPublishStatus(e)?.publishState ?? null;
            return {
                status: (function (n) {
                    let { thinking: e, publishState: l, everPublished: s } = n;
                    return e
                        ? "in_progress"
                        : null != l && ("nothing_built" === l || "not_live" === l || "live_outdated" === l)
                          ? "draft"
                          : (null != l && (0, R.lE)(l)) || s
                            ? "published"
                            : "draft";
                })({ thinking: S.A.isThinking(e), publishState: n, everPublished: l }),
                unread: (0, L.tz)(e) && !(0, k.j)(C.A.settings, e),
                deleting: E.Ay.isProjectDeleting(e),
                started: null != n ? "nothing_built" !== n : s,
            };
        }, [e, l, s])),
        c = !i && "in_progress" === a,
        u = !i && t,
        d = [c ? X.intl.string($.in_progress) : null, u ? X.intl.string($.unread) : null].filter(Boolean).join(", ");
    return {
        deleting: i,
        started: r,
        inProgress: c,
        showUnread: u,
        showDraft: !i && "draft" === a,
        indicator: c ? "in_progress" : u ? "unread" : null,
        hiddenLabel: d,
    };
}
function nd(n) {
    let {
            project: e,
            onSelect: l,
            selected: a = !1,
            renderActions: t,
            onContextMenu: i,
            hideOwner: o = !1,
            wide: u = !1,
            showServer: d = !1,
            listItemId: x,
        } = n,
        { deleting: f, inProgress: N, showUnread: v, showDraft: A, indicator: y, hiddenLabel: w } = nu(e),
        C = (0, m.q)((0, j.wR)().theme),
        I = u && d ? (0, b.fL)(e) : null,
        S = P(e, u ? "full" : "abbreviated"),
        L = null == i || f ? void 0 : (n) => i(n, e),
        E = (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsx)(no, { project: e, indicator: y }),
                (0, s.jsxs)("span", {
                    className: nl.rf,
                    children: [
                        (0, s.jsx)(nc, { name: e.name, inProgress: N, showDraft: A }),
                        f
                            ? (0, s.jsx)(c.E, {
                                  variant: "body-xs/normal",
                                  color: "none",
                                  className: r()(nl.pG, nl.sL),
                                  children: X.intl.string(D.default.Yh5pAc),
                              })
                            : N
                              ? (0, s.jsx)(ns, { projectId: e.id })
                              : u
                                ? (0, s.jsx)(ni, { project: e, time: S, showOwner: !o, serverId: I })
                                : o
                                  ? null != S
                                      ? (0, s.jsx)(c.E, {
                                            variant: "body-xs/normal",
                                            color: "none",
                                            className: r()(nl.pG, nl.sL),
                                            children: S,
                                        })
                                      : null
                                  : (0, s.jsx)(na, { project: e, time: S }),
                    ],
                }),
                "" !== w ? (0, s.jsx)(p.A, { children: w }) : null,
            ],
        });
    return null == l
        ? (0, s.jsx)("li", {
              className: r()(nl.AS, { [nl.Cp]: f }),
              "aria-busy": f,
              children: (0, s.jsxs)("div", {
                  className: r()(nl.nM, nl.bl, { [nl.gy]: v }),
                  onContextMenu: L,
                  children: [E, null == t || f ? null : (0, s.jsx)("div", { className: nl.a7, children: t(e) })],
              }),
          })
        : (0, s.jsxs)("li", {
              className: r()(nl.AS, { [nl.Cp]: f, [nl.vX]: null != t && !u, [nl.f1]: u, [nl.kk]: C }),
              "aria-busy": f,
              children: [
                  (0, s.jsx)(h.D, {
                      className: r()(nl.nM, { [nl.SO]: u, [nl.wH]: a, [nl.gy]: v, [nl.wR]: null != x }),
                      "data-list-item-id": x,
                      focusProps: null != x ? { enabled: !1 } : void 0,
                      "aria-current": a ? "page" : void 0,
                      tabIndex: f ? -1 : void 0,
                      onMouseDown: f
                          ? void 0
                          : (n) => {
                                0 === n.button && (0, _.tf)(e.id);
                            },
                      onClick: f ? void 0 : () => l(e),
                      onContextMenu: L,
                      children: E,
                  }),
                  null != t
                      ? (0, s.jsx)("div", {
                            className: r()(nl.XI, { [nl.Rn]: f }),
                            children: f ? (0, s.jsx)(g.y, { type: g.t.SPINNING_CIRCLE_SIMPLE }) : t(e),
                        })
                      : null,
              ],
          });
}
function nx(n) {
    let {
            project: e,
            onSelect: l,
            selected: a = !1,
            renderActions: t,
            onContextMenu: i,
            hideOwner: o = !1,
            listItemId: u,
        } = n,
        { deleting: d, started: x, inProgress: f, showUnread: N, showDraft: v, indicator: A, hiddenLabel: y } = nu(e),
        b = (0, m.q)((0, j.wR)().theme),
        w = P(e, "full"),
        C = null == i || d ? void 0 : (n) => i(n, e),
        I = (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsxs)("span", {
                    className: nl.cR,
                    children: [
                        (0, s.jsx)(V, { project: e, started: x, className: nl.DT }),
                        v ? (0, s.jsx)(nr, { className: nl.UN }) : null,
                    ],
                }),
                (0, s.jsxs)("span", {
                    className: nl.iV,
                    children: [
                        (0, s.jsx)(no, { project: e, indicator: A }),
                        (0, s.jsxs)("span", {
                            className: nl.rf,
                            children: [
                                (0, s.jsx)(nc, { name: e.name, inProgress: f, showDraft: !1 }),
                                d
                                    ? (0, s.jsx)(c.E, {
                                          variant: "body-xs/normal",
                                          color: "none",
                                          className: r()(nl.pG, nl.sL),
                                          children: X.intl.string(D.default.Yh5pAc),
                                      })
                                    : f
                                      ? (0, s.jsx)(ns, { projectId: e.id })
                                      : o
                                        ? null != w
                                            ? (0, s.jsx)(c.E, {
                                                  variant: "body-xs/normal",
                                                  color: "none",
                                                  className: r()(nl.pG, nl.sL),
                                                  children: w,
                                              })
                                            : null
                                        : (0, s.jsx)(na, { project: e, time: w }),
                            ],
                        }),
                    ],
                }),
                "" !== y ? (0, s.jsx)(p.A, { children: y }) : null,
            ],
        }),
        S = r()(nl.H0, { [nl.gy]: N, [nl.wR]: null != u });
    return (0, s.jsxs)("li", {
        className: r()(nl.ux, { [nl.Cp]: d, [nl.kk]: b }),
        "aria-busy": d,
        children: [
            null == l
                ? (0, s.jsx)("div", { className: r()(S, nl.Lz), onContextMenu: C, children: I })
                : (0, s.jsx)(h.D, {
                      className: S,
                      "data-list-item-id": u,
                      focusProps: null != u ? { enabled: !1 } : void 0,
                      "aria-current": a ? "page" : void 0,
                      tabIndex: d ? -1 : void 0,
                      onMouseDown: d
                          ? void 0
                          : (n) => {
                                0 === n.button && (0, _.tf)(e.id);
                            },
                      onClick: d ? void 0 : () => l(e),
                      onContextMenu: C,
                      children: I,
                  }),
            null != t
                ? (0, s.jsx)("div", {
                      className: r()(nl.Lw, { [nl.Rn]: d }),
                      children: d ? (0, s.jsx)(g.y, { type: g.t.SPINNING_CIRCLE_SIMPLE }) : t(e),
                  })
                : null,
        ],
    });
}
let nm = a.memo(function (n) {
    let { view: e = "list", ...l } = n;
    return "grid" === e ? (0, s.jsx)(nx, { ...l }) : (0, s.jsx)(nd, { ...l });
});
var nj = l(831727);
function np(n) {
    let {
        projects: e,
        onSelect: l,
        selectedProjectId: a = null,
        renderProjectActions: i,
        onProjectContextMenu: r,
        listRef: o,
        hideOwner: c = !1,
        wide: u,
        showServer: d = !1,
        listNavigatorId: x,
    } = n;
    return (0, s.jsx)("ul", {
        ref: o,
        className: nj.p,
        children: e.map((n) =>
            (0, s.jsx)(
                nm,
                {
                    project: n,
                    onSelect: l,
                    selected: n.id === a,
                    renderActions: i,
                    onContextMenu: r,
                    hideOwner: "function" == typeof c ? c(n) : c,
                    wide: u,
                    showServer: d,
                    listItemId: null != x ? (0, t.t$)(x, n.id) : void 0,
                },
                n.id,
            ),
        ),
    });
}
