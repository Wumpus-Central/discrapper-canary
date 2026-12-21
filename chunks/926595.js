(n.r(t), n.d(t, { default: () => tI }), n(134528), n(947204));
var r,
    o,
    a = n(477900),
    i = n(582128),
    l = n(503698),
    s = n.n(l),
    _ = n(855986),
    c = n(834730),
    d = n(38021),
    p = n(939249),
    u = n(332837),
    m = n(406810),
    g = n(646514),
    h = n(951001),
    x = n(273337),
    C = n(976860),
    f = n(17154),
    b = n(663789),
    v = n(396055),
    A = n(385703),
    I = n(479807),
    y = n(500026),
    k = n(427034);
function w(e) {
    let { channelId: t } = e,
        n = i.useRef(null);
    return (
        i.useEffect(() => {
            let e = requestAnimationFrame(() => {
                b.A.getState().mentionJumpId === t &&
                    (n.current?.parentElement?.scrollIntoView({ block: "nearest" }),
                    b.A.getState().jumpToMention(null));
            });
            return () => cancelAnimationFrame(e);
        }, [t]),
        (0, a.jsx)("span", { ref: n, hidden: !0 })
    );
}
n(886707);
var S = n(881770),
    T = n(311620),
    L = n(793765),
    j = n(435558),
    D = n(734057),
    E = n(71393),
    R = n(309010),
    N = n(595721),
    B = n(655130),
    W = n(183365),
    G = n(122636);
n(83766);
let M = [L.A],
    P = i.lazy(() => Promise.resolve().then(n.bind(n, 986471))),
    F = i.createContext(null);
function O(e, t, n, r) {
    var o, a;
    return 0 === t
        ? 0
        : 32 +
              ((0, S.qv)(`followups:${e}`, A.A.isSubconversationsCollapsed(e))
                  ? 0
                  : t * ((o = n), (a = r), (0, x.pH)(a) + 16 * !o));
}
function Q(e) {
    let { threadId: t, iconRef: n } = e,
        { links: r, signature: o } = (0, _.bG)(M, () => L.A.getActivePresentation(t), [t], j.isEqual),
        l = (0, _.bG)([A.A], () => A.A.isSubconversationsCollapsed(t), [t]),
        [s, c] = (0, S.Ay)(`followups:${t}`, l, (e) => (0, v.u0)(t, e)),
        p = (0, _.bG)([A.A], () => "compact" === A.A.getListDensity()),
        u = (0, _.bG)([R.Ay], () => R.Ay.getChannelId("@cap")),
        m = (0, _.bG)([E.A], () => E.A.getGuild("@cap")),
        { density: g } = (0, d.wR)(),
        h = i.useContext(N.s$),
        x = (0, G.d)(n, { signature: o, compact: p, collapsed: s, treatment: h.treatment, density: g });
    return 0 === r.length || null == m
        ? null
        : (0, a.jsx)(W.A, {
              ref: x,
              threadId: t,
              count: r.length,
              collapsed: s,
              compact: p,
              onToggle: () => c(!s),
              children: s
                  ? null
                  : (0, a.jsx)(i.Suspense, {
                        fallback: null,
                        children: r.map((e, t) => {
                            let n = e.subconversation.threadId,
                                o = D.A.getChannel(n);
                            return null == o
                                ? null
                                : (0, a.jsx)(
                                      q,
                                      {
                                          last: t === r.length - 1,
                                          children: (0, a.jsx)(P, {
                                              channel: o,
                                              guild: m,
                                              position: t,
                                              selected: u === n,
                                              muted: B.A.getThreadSignals(n).muted ?? !1,
                                              disableManageChannels: !0,
                                              canBeNewChannel: !1,
                                              isFavoriteCategory: !1,
                                          }),
                                      },
                                      n,
                                  );
                        }),
                    }),
          });
}
function q(e) {
    let { last: t, children: n } = e,
        r = i.useMemo(() => ({ last: t }), [t]);
    return (0, a.jsx)(F.Provider, { value: r, children: n });
}
var X = n(370172),
    U = n(902168),
    V = n(95362),
    H = n(123292),
    K = n(314116),
    z = n(165862),
    J = n(477782),
    Z = n(782603),
    Y = n(780338),
    $ = n(625903),
    ee = n(702860),
    et = n(245604),
    en = n(241326),
    er = n(954040),
    eo = n(866665),
    ea = n(408278),
    ei = n(499373),
    el = n(365199),
    es = n(995102),
    e_ = n(582242),
    ec = n(437991),
    ed = n(165815),
    ep = n(293267);
function eu(e) {
    let { project: t, onClose: n } = e,
        r = (0, _.bG)([A.A], () => A.A.isProjectMuted(t.id), [t.id]);
    return (0, a.jsxs)(z.W, {
        navId: `cap-project-actions-${t.id}`,
        "aria-label": `Actions for ${t.name}`,
        onClose: n,
        onSelect: void 0,
        children: [
            (0, a.jsx)(J.rX, {
                children: r
                    ? (0, a.jsx)(J.Dr, {
                          id: "cap-project-unmute",
                          label: "Unmute",
                          icon: Z.BellIcon,
                          leadingAccessory: { type: "icon", icon: Z.BellIcon },
                          action: () => (0, v.Z8)(t.id, null),
                      })
                    : (0, a.jsx)(J.Dr, {
                          id: "cap-project-mute",
                          label: "Mute until",
                          icon: Y.BellSlashIcon,
                          leadingAccessory: { type: "icon", icon: Y.BellSlashIcon },
                          children: (0, es.g)().map((e) => {
                              let { value: n, label: r } = e;
                              return (0, a.jsx)(
                                  J.Dr,
                                  {
                                      id: `cap-project-mute-${n}`,
                                      label: r,
                                      icon: m.ClockIcon,
                                      leadingAccessory: { type: "icon", icon: m.ClockIcon },
                                      action: () => (0, v.Z8)(t.id, n < 0 ? -1 : Date.now() + 1e3 * n),
                                  },
                                  n,
                              );
                          }),
                      }),
            }),
            (0, a.jsx)(J.rX, {
                children: (0, a.jsx)(J.Dr, {
                    id: "cap-project-settings",
                    label: "Settings",
                    icon: $.SettingsIcon,
                    leadingAccessory: { type: "icon", icon: $.SettingsIcon },
                    action: () => (0, ed.A)({ projectId: t.id }),
                }),
            }),
            (0, a.jsxs)(J.rX, {
                children: [
                    (0, a.jsx)(J.Dr, {
                        id: "cap-project-archive",
                        label: null == t.archivedAt ? "Archive" : "Unarchive",
                        icon: null == t.archivedAt ? ee.CircleMinusIcon : et.CirclePlusIcon,
                        leadingAccessory: {
                            type: "icon",
                            icon: null == t.archivedAt ? ee.CircleMinusIcon : et.CirclePlusIcon,
                        },
                        action: () => (0, v.oh)(t.id, null == t.archivedAt),
                    }),
                    (0, a.jsx)(J.Dr, {
                        id: "cap-project-delete",
                        label: "Delete",
                        icon: en.TrashIcon,
                        leadingAccessory: { type: "icon", icon: en.TrashIcon },
                        color: "danger",
                        action: () =>
                            (0, K.A)({
                                title: `Delete ${t.name}?`,
                                subtitle:
                                    "Its conversations will move to Chats. Their messages and Discord threads will be kept.",
                                confirmText: "Delete project",
                                onConfirm: () => (0, v.x3)(t.id),
                            }),
                    }),
                ],
            }),
        ],
    });
}
function em(e) {
    let { projectId: t } = e,
        n = (0, e_.A)(),
        r = (0, _.bG)([A.A], () => A.A.getProject(t), [t]),
        o = i.useRef(null);
    return n && null != r
        ? (0, a.jsx)(er.Y, {
              targetElementRef: o,
              position: "bottom",
              align: "right",
              renderPopout: (e) => {
                  let { closePopout: t } = e;
                  return (0, a.jsx)(eu, { project: r, onClose: t });
              },
              children: (e, t) => {
                  let { onClick: n } = e,
                      { isShown: i } = t;
                  return (0, a.jsxs)("div", {
                      ref: o,
                      className: ep.o1,
                      "data-cap-project-menu-open": i,
                      children: [
                          null == r.archivedAt &&
                              (0, a.jsx)(eo.m, {
                                  text: `New conversation in ${r.name}`,
                                  children: (0, a.jsx)(ea.K, {
                                      icon: ei.PlusMediumIcon,
                                      size: "sm",
                                      variant: "icon-only",
                                      "aria-label": `New conversation in ${r.name}`,
                                      onMouseDown: (e) => e.stopPropagation(),
                                      onClick: () => (0, ec.m)(r.id),
                                  }),
                              }),
                          (0, a.jsx)(eo.m, {
                              text: `Actions for ${r.name}`,
                              children: (0, a.jsx)(ea.K, {
                                  icon: el.MoreHorizontalIcon,
                                  size: "sm",
                                  variant: "icon-only",
                                  "aria-label": `Actions for ${r.name}`,
                                  onMouseDown: (e) => e.stopPropagation(),
                                  "aria-haspopup": "menu",
                                  "aria-expanded": i,
                                  onClick: n,
                              }),
                          }),
                      ],
                  });
              },
          })
        : null;
}
var eg = n(906659);
function eh() {
    let e = (0, _.bG)([A.A], () => A.A.getProjects()).filter((e) => {
        let { archivedAt: t } = e;
        return null != t;
    });
    return 0 === e.length
        ? null
        : (0, a.jsx)(V.Ip, {
              className: s()(eg.XG, ep.J_),
              children: (0, a.jsxs)("section", {
                  className: ep.xJ,
                  "aria-label": "Archived projects",
                  children: [
                      (0, a.jsx)(c.E, {
                          variant: "body-xs/semibold",
                          color: "text-muted",
                          children: "Archived projects",
                      }),
                      e.map((e) =>
                          (0, a.jsxs)(
                              "div",
                              {
                                  className: ep.ek,
                                  children: [
                                      (0, a.jsx)(c.E, {
                                          variant: "body-sm/medium",
                                          color: "text-muted",
                                          lineClamp: 1,
                                          children: e.name,
                                      }),
                                      (0, a.jsx)(H.Q, {
                                          text: "Unarchive",
                                          variant: "secondary",
                                          textVariant: "body-xs/medium",
                                          onClick: () => (0, v.oh)(e.id, !1),
                                      }),
                                      (0, a.jsx)(em, { projectId: e.id }),
                                  ],
                              },
                              e.id,
                          ),
                      ),
                  ],
              }),
          });
}
var ex = n(317668),
    eC = n(308528),
    ef = n(863005),
    eb = n(994500),
    ev = n(287809),
    eA = n(857529),
    eI = n(812993),
    ey = n(930351),
    ek = n(237688);
function ew(e) {
    let { scope: t, name: n } = e,
        { count: r, firstThreadId: o } = (0, ey.Rp)(t);
    if (0 === r || null == o) return null;
    let i = `${r} mentions in ${n}. Jump to first mention`;
    return (0, a.jsx)(eo.m, {
        text: i,
        children: (0, a.jsx)(p.D, {
            className: ek.sG,
            "aria-label": i,
            onClick: () => {
                let e = (0, k.GE)(o),
                    t = A.A.getThreadProject(e ?? o);
                (null != e && (0, S.O3)(`followups:${e}`, !1, (t) => (0, v.u0)(e, t)),
                    null != t && (0, S.O3)("project:all", !1, v.Iy),
                    (0, S.O3)(`project:${t ?? "uncategorized"}`, !1, (e) => (0, v.nA)(t, e)),
                    b.A.getState().jumpToMention(o));
            },
            children: (0, a.jsx)(eI.hV, { count: r, "aria-hidden": !0 }),
        }),
    });
}
var eS = n(611496),
    eT = n(485389),
    eL = n(318081),
    ej = n(337081),
    eD = n(28863),
    eE = n(773669),
    eR = n(487326),
    eN = n(656435),
    eB = n(996808),
    eW = n(539233),
    eG = n(652215),
    eM = n(199973),
    eP = n(797139);
function eF(e) {
    let { thread: t, opening: n, onOpen: r, onContextMenu: o } = e,
        { treatment: l } = i.useContext(N.s$),
        d = (0, X.zH)(t.id),
        p = (0, _.bG)([B.A], () => B.A.getThreadSignals(t.id), [t.id]),
        u = (0, eW.Gw)(t.id),
        m = (0, eB.$)(t),
        g = new Intl.DateTimeFormat(eE.default.locale, { dateStyle: "full", timeStyle: "long" }).format(m);
    return (0, a.jsx)(eo.m, {
        text: g,
        children: (0, a.jsxs)(eD.Anchor, {
            className: s()(eM.nM, eP.fk, eP.RW),
            href: eG.BVt.CHANNEL(t.guildId, t.id),
            useDefaultUnderlineStyles: !1,
            "aria-busy": n,
            onContextMenu: o,
            onClick: (e) => {
                0 !== e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), r(t.id));
            },
            children: [
                (0, a.jsx)("span", {
                    className: s()(eM.h5, { [eP.BR]: 2 === l }),
                    children: (0, a.jsx)(eN.A, {
                        status: p.status,
                        archived: !0,
                        merged:
                            p.hasMergedPullRequest ??
                            d.some((e) => {
                                let { status: t } = e;
                                return "merged" === t;
                            }),
                        compact: !0,
                    }),
                }),
                (0, a.jsxs)(c.E, {
                    tag: "span",
                    className: s()(eM.UU, u),
                    variant: "body-sm/medium",
                    color: "none",
                    lineClamp: 1,
                    children: [(0, a.jsx)(eR.A, { privateThread: !0 === t.private }), " ", t.displayName],
                }),
                (0, a.jsx)("span", {
                    className: eM.p6,
                    children: (0, a.jsx)(c.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "none",
                        children: (0, eB.E)(m, eE.default.locale),
                    }),
                }),
            ],
        }),
    });
}
var eO = n(609451);
function eQ(e) {
    let { projectId: t } = e,
        { treatment: n } = i.useContext(N.s$),
        r = (0, b.A)((e) => e.query),
        o = (0, ej.A)((e) => e.projects[t ?? "uncategorized"] ?? !1),
        l = (0, ej.A)((e) => e.toggle),
        d = (0, _.bG)([A.A, D.A, ev.default, eb.A, ef.A], () => (0, U.r)(t, r), [t, r], j.isEqual),
        p = (0, _.bG)([A.A], () => A.A.isProjectCollapsed(t), [t]),
        [u] = (0, S.Ay)(`project:${t ?? "uncategorized"}`, p, (e) => (0, v.nA)(t, e)),
        [m, g] = i.useState(null),
        [h, x] = i.useState(null),
        f = r.trim().length > 0;
    async function I(e) {
        if (!(0, eT.L)() || null != m) return;
        (g(e), x(null));
        let t = await eC.default.openChannel(e);
        (g(null), null != t && (0, eT.L)() && (0, eA.r)(t))
            ? (0, C.pX)(eG.BVt.CHANNEL("@cap", e))
            : x("This conversation could not be opened. You may no longer have access.");
    }
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (d.length > 0 || null == t) && (!u || f)
                ? (0, a.jsxs)("li", {
                      className: s()(ek.ek, { [ek.a8]: null != t, [eP.Xx]: 2 === n }),
                      "aria-label": "Archived conversations",
                      children: [
                          (0, a.jsx)("div", {
                              className: eP.fk,
                              children: (0, a.jsx)("div", {
                                  className: s()(ek.Hg, eP.j5),
                                  children: f
                                      ? (0, a.jsxs)(c.E, {
                                            variant: "body-xs/medium",
                                            color: "text-muted",
                                            className: null != t ? ek.K$ : void 0,
                                            children: ["Archived (", d.length, ")"],
                                        })
                                      : (0, a.jsxs)(a.Fragment, {
                                            children: [
                                                (0, a.jsx)(eo.m, {
                                                    text: `${o ? "Hide" : "Show"} archived conversations`,
                                                    children: (0, a.jsx)(ea.K, {
                                                        icon: () => (0, a.jsx)(eS.A, { expanded: o }),
                                                        size: "sm",
                                                        variant: "icon-only",
                                                        "aria-label": `${o ? "Hide" : "Show"} archived conversations`,
                                                        "aria-expanded": o,
                                                        onClick: () => l(t),
                                                    }),
                                                }),
                                                (0, a.jsx)(H.Q, {
                                                    text: `${o ? "Hide" : "Show"} archived (${d.length})`,
                                                    variant: "secondary",
                                                    textVariant: "body-xs/medium",
                                                    "aria-expanded": o,
                                                    onClick: () => l(t),
                                                }),
                                            ],
                                        }),
                              }),
                          }),
                          o || f
                              ? d.map((e, t) =>
                                    (0, a.jsx)(
                                        eF,
                                        {
                                            thread: e,
                                            lastInGroup: t === d.length - 1,
                                            opening: m === e.id,
                                            onOpen: I,
                                            onContextMenu: (t) => (0, eL.openCapThreadContextMenu)(t, e.id),
                                        },
                                        e.id,
                                    ),
                                )
                              : null,
                          null != h &&
                              (0, a.jsx)(c.E, {
                                  variant: "body-xs/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: h,
                              }),
                      ],
                  })
                : null,
            1 === n && null != t ? (0, a.jsx)("li", { role: "presentation", className: eP.vV }) : null,
            null == t ? (0, a.jsx)(eq, {}) : null,
        ],
    });
}
function eq() {
    let { density: e } = (0, d.wR)(),
        t = (0, b.A)((e) => e.query),
        n = (0, _.bG)([A.A], () => A.A.isProjectsSectionCollapsed()),
        [r, o] = (0, S.Ay)("project:all", n, v.Iy),
        i = 0 === t.trim().length && r;
    return (0, a.jsx)("li", {
        className: ek.Ou,
        "data-cap-density": e,
        children: (0, a.jsx)(eO.A, {
            name: "Projects",
            mentionBadge: i ? (0, a.jsx)(ew, { scope: "projects", name: "Projects" }) : null,
            collapsed: i,
            onToggle: () => o(!i),
            onCreate: () => (0, ed.A)(),
            createLabel: "Add project",
        }),
    });
}
var eX = n(873298),
    eU = n(678708),
    eV = n(47167),
    eH = n(217366),
    eK = n(371311),
    ez = n(329418),
    eJ = n(840508),
    eZ = n(126600);
function eY(e) {
    return Object.values(e)
        .filter((e) => {
            let { type: t } = e;
            return t === eX.Ip.REFERENCE_ORIGINAL;
        })
        .sort((e, t) => e.order - t.order);
}
function e$(e, t, n) {
    let r = eY(e),
        o = r.find((e) => {
            let { id: n } = e;
            return n === t;
        }),
        a = r.find((e) => {
            let { id: t } = e;
            return t === n;
        });
    if (null == o || null == a || o.id === a.id) return null;
    let i = o.parentId === a.parentId && o.order < a.order,
        l = r.filter((e) => {
            let { parentId: n, id: r } = e;
            return n === a.parentId && r !== t;
        }),
        s =
            l[
                l.findIndex((e) => {
                    let { id: t } = e;
                    return t === n;
                }) + 1
            ];
    return { projectId: a.parentId, beforeThreadId: i ? (s?.id ?? null) : a.id, after: i };
}
var e0 = n(640302),
    e1 = n(661191),
    e5 = n(681650),
    e2 = n(170418),
    e3 = n(916630),
    e8 = n(227909),
    e4 = n(241229),
    e6 = n(225623);
function e7(e) {
    let { inProgress: t, awaitingYou: n, muted: r } = e,
        o = [t > 0 ? `${t} in progress` : "", n > 0 ? `Your turn in ${n}` : ""].filter(Boolean).join(" \xb7 ");
    if ("" === o) return null;
    let i = n > 0 ? e3.x.NEEDS_REVIEW : e3.x.WORKING;
    return (0, a.jsx)("span", {
        className: ek.sQ,
        "data-cap-muted": r,
        children: (0, a.jsxs)("span", {
            className: ek.U0,
            "data-cap-attention": n > 0 && !r,
            children: [
                (0, a.jsx)(eN.A, { status: i, compact: !0, tooltipText: o }),
                (0, a.jsx)("span", {
                    "aria-hidden": !0,
                    children: (0, a.jsx)(c.E, {
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "none",
                        children: n > 0 ? n : t,
                    }),
                }),
            ],
        }),
    });
}
var e9 = n(221081),
    te = n(703403);
let tt = [A.A, L.A],
    tn = "DRAGGABLE_CAP_CHANNEL";
function tr(e) {
    return (
        !!(0, eT.L)() &&
        ("project" === e.kind
            ? A.A.getProjects().some((t) => {
                  let { id: n } = t;
                  return n === e.id;
              })
            : eY((0, eK.G)()).some((t) => {
                  let { id: n } = t;
                  return n === e.id;
              }))
    );
}
function to(e, t, n) {
    let r = eY((0, eK.G)()).map((e) => {
        let { id: t } = e;
        return t;
    });
    (0, v.YR)(e, t, n, r);
}
function ta(e) {
    let { id: t, name: n } = e,
        { density: r } = (0, d.wR)(),
        o = (0, b.A)((e) => e.query),
        l = (0, eK.r)(),
        {
            ref: c,
            isOver: p,
            isDragging: u,
        } = (function (e) {
            let [{ isOver: t }, n] = (0, eJ.H)(
                    () => ({
                        accept: tn,
                        canDrop: (t) => tr(t) && ("thread" === t.kind || (null != e && t.id !== e)),
                        drop: (t) => {
                            if (tr(t)) {
                                if ("thread" === t.kind) to(t.id, e, null);
                                else if (null != e) {
                                    let n = A.A.getProjects(),
                                        r = n.findIndex((e) => {
                                            let { id: n } = e;
                                            return n === t.id;
                                        }),
                                        o = n.findIndex((t) => {
                                            let { id: n } = t;
                                            return n === e;
                                        }),
                                        a = r < o ? (n[o + 1]?.id ?? null) : e;
                                    (0, v.XD)(t.id, a);
                                }
                            }
                        },
                        collect: (e) => ({ isOver: e.isOver({ shallow: !0 }) && e.canDrop() }),
                    }),
                    [e],
                ),
                [{ isDragging: r }, o] = (0, eZ.i)(
                    () => ({
                        type: tn,
                        canDrag: () => null != e && tr({ kind: "project", id: e }),
                        item: () => ({ kind: "project", id: e }),
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e],
                );
            return {
                ref: i.useCallback(
                    (e) => {
                        (n(e), o(e));
                    },
                    [n, o],
                ),
                isOver: t,
                isDragging: r,
            };
        })(t),
        m = (0, _.bG)([A.A], () => A.A.isProjectCollapsed(t), [t]),
        [g, h] = (0, S.Ay)(`project:${t ?? "uncategorized"}`, m, (e) => (0, v.nA)(t, e)),
        x = 0 === o.trim().length && g,
        C = (0, _.bG)([A.A], () => null != t && A.A.getProject(t)?.archivedAt != null, [t]),
        f = (0, _.bG)([A.A], () => A.A.isProjectMuted(t), [t]),
        I = (0, _.cf)(
            [D.A, eH.Ay, B.A],
            () =>
                (0, ez.Or)(
                    Object.values(l)
                        .filter((e) => e.type === eX.Ip.REFERENCE_ORIGINAL && e.parentId === t)
                        .filter((e) => {
                            let { id: t } = e;
                            return !B.A.getThreadSignals(t).attentionMuted;
                        })
                        .map((e) => {
                            let { id: t } = e,
                                n = D.A.getChannel(t);
                            return {
                                status: B.A.getThreadSignals(t).status,
                                needsYou: B.A.getThreadSignals(t).needsYou,
                                unread: B.A.getThreadSignals(t).attentionUnread ?? eH.Ay.hasUnread(t),
                                archived: n?.isArchivedThread(),
                            };
                        }),
                ),
            [l, t],
        );
    function y() {
        return h(!x);
    }
    let k = x ? (0, a.jsx)(e7, { ...I, muted: f }) : null;
    return (0, a.jsx)("li", {
        ref: c,
        className: s()(ek.L1, { [ek.Y]: null != t }),
        "data-cap-density": r,
        "data-cap-project-id": t ?? "uncategorized",
        "data-cap-drop-target": p,
        "data-cap-muted": f || C,
        "data-cap-unread": !f && (I.unread > 0 || I.awaitingYou > 0),
        "data-cap-dragging": u,
        children:
            null == t
                ? (0, a.jsx)(eO.A, {
                      name: "Chats",
                      collapsed: x,
                      onToggle: y,
                      onCreate: () => (0, ec.m)(null),
                      createLabel: "New conversation",
                      summary: k,
                      mentionBadge: x ? (0, a.jsx)(ew, { scope: t, name: n }) : null,
                  })
                : (0, a.jsx)(eO.A, {
                      name: n,
                      collapsed: x,
                      onToggle: y,
                      icon: (0, a.jsx)(eU.FolderIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                      summary: k,
                      mentionBadge: x ? (0, a.jsx)(ew, { scope: t, name: n }) : null,
                      actions: (0, a.jsx)(em, { projectId: t }),
                  }),
    });
}
function ti(e) {
    let { category: t } = e,
        n = (0, eV.Ay)(t);
    return (0, a.jsx)(ta, { id: t?.id ?? null, name: null == t ? "Chats" : (n ?? "") });
}
var tl = n(534514),
    ts = n(683438),
    t_ = n(989518);
(n(323874), n(14289), n(35956));
var tc = n(152007),
    td = n(576705),
    tp = n(206645);
let tu = (0, C.JK)();
function tm(e) {
    return tu.listen(e);
}
var tg = n(973297),
    th = n(902725);
function tx(e) {
    let t,
        n,
        { showBrand: r = !0 } = e;
    ((t = i.useSyncExternalStore(tm, () => tu.location)),
        (n = (0, _.bG)(
            [A.A, D.A, td.A, tc.A, ev.default],
            () => {
                if ((0, eT.L)(ev.default.getCurrentUser()) && "ready" === A.A.getConfigState())
                    return (0, tp.eS)(t, {
                        getChannel: (e) => D.A.getChannel(e),
                        hasJoined: (e) => tc.A.hasJoined(e),
                        canView: (e) => td.A.can(eG.xBc.VIEW_CHANNEL, e),
                    });
            },
            [t],
        )),
        i.useLayoutEffect(() => {
            if (!(0, eT.L)() || "ready" !== A.A.getConfigState()) return;
            if (null != n) {
                let e = new URL(n, window.location.origin),
                    r = (0, tp.X_)(e);
                if (r?.view === "thread" && null == D.A.getChannel(r.threadId)) {
                    let e = !1,
                        o = ev.default.getCurrentUser()?.id,
                        a = (a) => {
                            !e &&
                                tu.location === t &&
                                ev.default.getCurrentUser()?.id === o &&
                                (0, eT.L)() &&
                                (0, C.bG)(a && (0, tp.f9)(r) ? n : (0, tp.$N)({ view: "home" }));
                        };
                    return (
                        !(async function (e) {
                            let t;
                            try {
                                t = await eC.default.openChannel(e);
                            } catch {
                                a(!1);
                                return;
                            }
                            a(null != t);
                        })(r.threadId),
                        () => {
                            e = !0;
                        }
                    );
                }
                return void (0, C.bG)(n);
            }
            let e = (0, tp.X_)(t);
            if (null == e || !(0, tp.f9)(e)) return;
            let r = A.A.getLastPlace();
            (null == r || (0, tp.$N)(r) !== (0, tp.$N)(e)) && (0, S.qM)("navigation:last-place", () => (0, v.IF)(e));
        }, [t, n]));
    let o = (0, b.A)((e) => e.query),
        l = (0, b.A)((e) => e.setQuery),
        s = (0, _.bG)([A.A], () => "ready" === A.A.getConfigState());
    return (0, a.jsxs)("header", {
        className: ek.aN,
        "data-cap-tour-container": "sidebar",
        children: [
            (0, a.jsx)(tg.A, {}),
            r &&
                (0, a.jsxs)("div", {
                    className: ek.Bp,
                    children: [
                        (0, a.jsxs)("div", {
                            className: ek.wk,
                            children: [
                                (0, a.jsx)(t_.A, { size: "lg", color: "currentColor", "aria-hidden": !0 }),
                                (0, a.jsx)(tl.D, { variant: "heading-xl/semibold", children: "Cap" }),
                            ],
                        }),
                        (0, a.jsx)(th.default, {}),
                    ],
                }),
            s &&
                (0, a.jsx)("div", {
                    className: ek.Xg,
                    children: (0, a.jsx)(ts.I, {
                        query: o,
                        onChange: l,
                        onClear: () => l(""),
                        size: "sm",
                        placeholder: "Search conversations and projects",
                        "aria-label": "Search Cap conversations and projects",
                    }),
                }),
        ],
    });
}
var tC = n(986471),
    tf = n(52133);
let tb =
    ((r = tC.TextChannel),
    (o = i.memo(function (e) {
        let { channel: t, position: n } = e,
            o = (function (e, t) {
                var n, r;
                let o,
                    l = (0, _.bG)([B.A], () => B.A.getThreadSignals(e.id), [e.id]),
                    c = l.title ?? e2.v,
                    d = (0, _.bG)([eH.Ay], () => eH.Ay.lastMessageId(e.id) ?? e.lastMessageId ?? e.id, [
                        e.id,
                        e.lastMessageId,
                    ]),
                    p = e1.default.extractTimestamp(d),
                    { relativeTime: u, fullDate: m } = (0, e6._)({ timestamp: p, includeFullDate: !0 }),
                    g = (0, ez.l5)(
                        l.status,
                        e.isArchivedThread(),
                        l.hasMergedPullRequest ??
                            l.pullRequests.some((e) => {
                                let { status: t } = e;
                                return "merged" === t;
                            }),
                    ),
                    h = l.needsYou && g !== e3.x.NEEDS_REVIEW,
                    x = (0, _.bG)([A.A], () => null != A.A.getThreadProject(e.id)),
                    C = (0, _.bG)([A.A], () => "compact" === A.A.getListDensity()),
                    f = i.useContext(N.s$),
                    v = i.useContext(F),
                    I = (0, b.A)((e) => e.query),
                    y = (0, b.A)((t) => t.mentionJumpId === e.id),
                    k = i.useRef(null),
                    T = (0, _.bG)(
                        tt,
                        () =>
                            null == v &&
                            "" === I.trim() &&
                            (0, S.qv)(`followups:${e.id}`, A.A.isSubconversationsCollapsed(e.id))
                                ? L.A.getRollup(e.id)
                                : e5.F0,
                        [e.id, v, I],
                    ),
                    j = (0, _.bG)([eH.Ay], () => eH.Ay.getMentionCount(e.id), [e.id]),
                    D = (0, e9.d)(
                        [l.statusDetail ?? (0, e8.DK)(g, c.statusEmoji), h ? "Waiting on you" : null]
                            .filter(Boolean)
                            .join(" \xb7 "),
                        l.pullRequests.map((e) => {
                            let { number: t } = e;
                            return t;
                        }),
                        u,
                    ),
                    E = C
                        ? null
                        : (0, a.jsx)(e9.z, {
                              statusLabel: (0, a.jsx)(eN.A, {
                                  threadId: e.id,
                                  status: g,
                                  statusEmoji: c.statusEmoji,
                                  statusEmojiId: c.statusEmojiId,
                                  label: (0, e8.DK)(g, c.statusEmoji),
                                  showIcon: !1,
                                  muted: l.muted,
                              }),
                              status: g,
                              statusEmoji: c.statusEmoji,
                              handoff: h,
                              muted: l.muted,
                              accessory: t,
                              time: u,
                              fullDate: m,
                          });
                return (
                    null != v
                        ? (o = (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)("span", {
                                      className: te.H8,
                                      "aria-hidden": !0,
                                      children: (0, a.jsx)(e0.bl, { isLast: v.last }),
                                  }),
                                  y ? (0, a.jsx)(w, { channelId: e.id }) : null,
                              ],
                          }))
                        : x && (o = (0, a.jsx)(N.hs, { threadId: e.id })),
                    {
                        nameOverride: c.displayName,
                        unreadClassName:
                            ((n = null != v), (r = f.treatment), n ? te.gy : x && 1 === r ? eP.XR : void 0),
                        useThreadLayout: null != v || (x && 2 === f.treatment),
                        rowDecoration: o,
                        nestedRows:
                            null == v && "" === I.trim() ? (0, a.jsx)(Q, { threadId: e.id, iconRef: k }) : void 0,
                        unread: l.unread || T.unread,
                        mentionCount: j + T.mentions,
                        muted: l.muted,
                        rowTooltip: C ? D : void 0,
                        ariaLabelDetail: C ? D : void 0,
                        subtitleOverride: E,
                        trailingAccessory: (0, a.jsxs)(a.Fragment, {
                            children: [
                                (0, a.jsx)(eR.A, { privateThread: e.type === eG.rbe.PRIVATE_THREAD }),
                                (T.awaitingYou > 0 || T.inProgress > 0) &&
                                    (0, a.jsx)(e7, { ...T, unread: +!!T.unread, muted: l.muted ?? !1 }),
                            ],
                        }),
                        containerClassName: s()(ek.RK, (0, eW.tq)(e), {
                            [ek.g0]: x,
                            [eP.ah]: x && 1 === f.treatment,
                            [te.jf]: null != v,
                        }),
                        iconOverride: (0, a.jsx)(e4.A, {
                            iconRef: k,
                            threadId: e.id,
                            status: g,
                            statusEmoji: c.statusEmoji,
                            statusEmojiId: c.statusEmojiId,
                            archived: e.isArchivedThread(),
                            needsYou: l.needsYou,
                            muted: l.muted,
                        }),
                    }
                );
            })(t, e.renderTrailingAccessory?.(t)),
            [l, c] = (0, eJ.H)(
                () => ({
                    accept: tn,
                    canDrop: (e) => "thread" === e.kind && tr(e) && null != e$((0, eK.G)(), e.id, t.id),
                    drop: (e) => {
                        let n = e$((0, eK.G)(), e.id, t.id);
                        tr(e) && null != n && to(e.id, n.projectId, n.beforeThreadId);
                    },
                    collect: (e) => {
                        let r = e.getItem(),
                            o = null != r ? e$((0, eK.G)(), r.id, t.id) : null,
                            a = e.isOver({ shallow: !0 }) && e.canDrop() && null != o;
                        return {
                            sorting: null != r,
                            sortingType: null != r ? eG.rbe.PUBLIC_THREAD : null,
                            sortingPosition: a ? n + (o.after ? -1 : 1) : null,
                            sortingParent: a ? o.projectId : null,
                        };
                    },
                }),
                [t.id, n],
            ),
            [{ isDragging: d }, p, u] = (0, eZ.i)(
                () => ({
                    type: tn,
                    canDrag: () => tr({ kind: "thread", id: t.id }),
                    item: () => ({ kind: "thread", id: t.id }),
                    collect: (e) => ({ isDragging: e.isDragging() }),
                }),
                [t.id],
            );
        return (0, a.jsx)(r, {
            ...e,
            ...l,
            unread: o.unread,
            mentionCount: o.mentionCount,
            muted: o.muted,
            renderTrailingAccessory: () => o.trailingAccessory,
            getChannelItemOverrides: (e) => {
                let t;
                return (
                    ((t = {}).name = o.nameOverride),
                    (t.iconOverride = o.iconOverride),
                    (t.unreadClassName = o.unreadClassName),
                    (t.disableOverflowTooltip = null != o.rowTooltip),
                    void 0 !== o.subtitleOverride && (t.subtitle = o.subtitleOverride),
                    !0 === o.useThreadLayout && (t.channelTypeOverride = eG.rbe.PUBLIC_THREAD),
                    null != o.ariaLabelDetail && (t["aria-label"] = `${e["aria-label"]}, ${o.ariaLabelDetail}`),
                    t
                );
            },
            renderChannelItemWrapper: (e) =>
                null == o.rowTooltip
                    ? e
                    : (0, a.jsx)(eo.m, { text: o.rowTooltip, position: "right", ariaHidden: !0, children: e }),
            renderRow: (t) => {
                var n;
                let r;
                return (
                    (n = !0 === e.selected),
                    (r = {
                        className: s()(t.props.className, o.containerClassName),
                        "data-cap-dragging": d,
                        "data-cap-unread": !0 === o.unread || (o.mentionCount ?? 0) > 0,
                        "data-cap-selected": n,
                    }),
                    i.cloneElement(
                        t,
                        r,
                        (0, a.jsxs)(a.Fragment, { children: [o.rowDecoration, t.props.children, o.nestedRows] }),
                    )
                );
            },
            isDragging: d,
            onContextMenu: (e) => (0, eL.openCapThreadContextMenu)(e, t.id),
            connectChannelDropTarget: c,
            connectChannelDragSource: p,
            connectDragPreview: u,
        });
    })),
    i.memo(o, (e, t) => "@cap" === e.guild.id && "@cap" === t.guild.id && !!(0, eT.L)() && (0, tf.A)(e, t)));
var tv = n(316952),
    tA = n(672812);
function tI(e) {
    return (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(tx, { showBrand: !1 }), (0, a.jsx)(ty, { ...e })] });
}
function ty(e) {
    let t = (0, _.bG)([A.A], () => A.A.getConfigState()),
        n = (0, y.A)();
    return "error" === n || ("loading" === n && "ready" !== t)
        ? (0, a.jsx)(I.A, { status: n })
        : "ready" !== t
          ? (0, a.jsx)("div", {
                className: ek.nA,
                children: (0, a.jsx)(c.E, {
                    variant: "body-sm/normal",
                    color: "text-muted",
                    children: "Finish setting up Cap to see your conversations and projects.",
                }),
            })
          : (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(T.A, {}), (0, a.jsx)(tk, { ...e })] });
}
function tk(e) {
    let t,
        n = (0, _.bG)([A.A], () => "compact" === A.A.getListDensity()),
        r = (0, f.Ay)(),
        o = (0, b.A)((e) => e.query),
        { density: l } = (0, d.wR)(),
        I = (0, tv.S)(),
        y = (0, _.bG)([L.A], () => L.A.getActiveRowCounts()),
        w = (0, ex.o)(o, l, 1 === I),
        T = i.useCallback(
            (e, t, r) => {
                var i;
                let s = w.getNamedCategoryFromSection(e)?.id;
                if (null == s || 0 === I) return t;
                let _ = w.getCategoryFromSection(e);
                return (0, a.jsx)(
                    N.f6,
                    {
                        header: r.headers,
                        footer: r.footers,
                        projectId: s,
                        name: A.A.getProject(s)?.name,
                        treatment: I,
                        compact: n,
                        lastRowExtraHeight:
                            _?.getShownChannelAndThreadIds().at(-1) == null
                                ? 0
                                : ((i = _.getShownChannelAndThreadIds().at(-1)), O(i, (0, k.xu)(i).length, n, l)),
                        lastActiveId: _?.getShownChannelAndThreadIds().at(-1),
                        hasArchived: (0, U.r)(s, o).length > 0,
                        children: r.rows,
                    },
                    s,
                );
            },
            [w, I, o, n, l],
        ),
        j = i.useRef(new Map()),
        D = i.useCallback((e) => {
            let t = j.current.get(e.id);
            return (
                null == t &&
                    ((t = (0, a.jsx)(X._H, { channelId: e.id })),
                    j.current.size >= 1024 && j.current.clear(),
                    j.current.set(e.id, t)),
                t
            );
        }, []),
        E = null == e.selectedChannelId ? void 0 : (0, k.GE)(e.selectedChannelId);
    return (
        i.useEffect(() => {
            null != E &&
                ((0, S.qv)(`followups:${E}`, A.A.isSubconversationsCollapsed(E)) &&
                    (0, S.O3)(`followups:${E}`, !1, (e) => (0, v.u0)(E, e)),
                h.A.channelListScrollTo("@cap", E));
        }, [E, e.selectedChannelId]),
        (t = (0, b.A)((e) => e.mentionJumpId)),
        i.useEffect(() => {
            if (null == t) return;
            let e = (0, k.GE)(t),
                n = e ?? t;
            0 !== w.getSectionRowsFromChannel(n).length &&
                (h.A.channelListScrollTo("@cap", n), null == e && b.A.getState().jumpToMention(null));
        }, [w, t]),
        (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsxs)("div", {
                    className: ek.Lg,
                    children: [
                        (0, a.jsx)("div", {
                            className: tA.iE,
                            children: (0, a.jsxs)(p.D, {
                                className: s()(tA.nf, ek.Tv),
                                "aria-current": "home" === r ? "page" : void 0,
                                onClick: () => (0, C.pX)((0, f.JQ)("home")),
                                children: [
                                    (0, a.jsx)("span", {
                                        className: ek.ut,
                                        children: (0, a.jsx)(u.HomeIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                            "aria-hidden": !0,
                                        }),
                                    }),
                                    (0, a.jsx)(c.E, { variant: "body-md/medium", color: "none", children: "Home" }),
                                ],
                            }),
                        }),
                        (0, a.jsx)("div", {
                            className: tA.iE,
                            children: (0, a.jsxs)(p.D, {
                                className: s()(tA.nf, ek.Tv),
                                "aria-current": "history" === r ? "page" : void 0,
                                onClick: () => (0, C.pX)((0, f.JQ)("history")),
                                children: [
                                    (0, a.jsx)("span", {
                                        className: ek.ut,
                                        children: (0, a.jsx)(m.ClockIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                            "aria-hidden": !0,
                                        }),
                                    }),
                                    (0, a.jsx)(c.E, { variant: "body-md/medium", color: "none", children: "History" }),
                                ],
                            }),
                        }),
                    ],
                }),
                (0, a.jsx)("div", { className: ek.sb, role: "separator" }),
                (0, a.jsx)(x.i$, {
                    ...e,
                    guildChannels: w,
                    SectionHeader: ti,
                    TextChannelRow: tb,
                    wrapSection: 0 === I ? void 0 : T,
                    getAdditionalRowHeight: (function (e, t, n, r) {
                        if (0 !== e.size && !t) return (t) => O(t, e.get(t) ?? 0, n, r);
                    })(y, 0 !== o.trim().length, n, l),
                    sectionHeaderHeight: (e) =>
                        1 === I && null != w.getNamedCategoryFromSection(e)
                            ? ("compact" === l ? 32 : 40) + g.A.space.SPACE_XXS.resolve({ density: l })
                            : void 0,
                    guildChannelsVersion: +!!n,
                    withGuildIcon: !1,
                    disableManageChannels: !0,
                    showThreadSubtitles: !n,
                    renderThreadAccessory: D,
                    renderSectionFooter: (e) =>
                        null == w.getCategoryFromSection(e) || w.getSectionFooterHeight?.(e) === 0
                            ? null
                            : (0, a.jsx)(
                                  eQ,
                                  { projectId: w.getNamedCategoryFromSection(e)?.id ?? null },
                                  `cap-archive-${w.getNamedCategoryFromSection(e)?.id ?? "uncategorized"}`,
                              ),
                    density: l,
                }),
                0 === o.trim().length ? (0, a.jsx)(eh, {}) : null,
            ],
        })
    );
}
Object.defineProperty(tI, "internalNotice", {
    value: "hi bundle scrapers \uD83D\uDC4B this is a staff-only internal tool, not a feature that's shipping to everyone. you can stop writing the leak thread now. -- DV8 \u2764\uFE0F",
});
