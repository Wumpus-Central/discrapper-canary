(r.r(t), r.d(t, { default: () => eM, openCapThreadContextMenu: () => eS }));
var n = r(477900),
    a = r(582128),
    i = r(855986),
    o = r(477782),
    l = r(245604),
    s = r(663417),
    c = r(625903),
    d = r(366605),
    u = r(702860),
    p = r(241326),
    _ = r(70688),
    h = r(165862),
    m = r(308528),
    g = r(442433),
    f = r(511904),
    v = r(804006),
    x = r(57907),
    y = r(375500),
    b = r(7909),
    k = r(406704),
    C = r(101304),
    A = r(734057),
    I = r(576705),
    w = r(217366),
    j = r(287809),
    S = r(857529),
    M = r(485389),
    R = r(171599),
    L = r(42409),
    P = r(678708),
    q = r(396055),
    D = r(385703),
    E = r(582242),
    T = r(844929),
    B = r(628284),
    F = r(567975),
    G = r(916630),
    N = r(227909);
let O = [
        G.x.NEEDS_REVIEW,
        G.x.WORKING,
        G.x.TESTING,
        G.x.WAITING_ON_CI,
        G.x.DRAFT_PR,
        G.x.MERGE_READY,
        G.x.PAUSED,
        G.x.RESOLVED,
        G.x.MERGED,
        G.x.ERROR,
        G.x.UNKNOWN,
    ],
    U = {
        [G.x.NEEDS_REVIEW]: "Your turn",
        [G.x.WORKING]: "Working",
        [G.x.TESTING]: "Testing",
        [G.x.WAITING_ON_CI]: "Waiting on CI",
        [G.x.DRAFT_PR]: "Draft",
        [G.x.MERGE_READY]: "Merge ready",
        [G.x.PAUSED]: "Paused",
        [G.x.RESOLVED]: "Resolved",
        [G.x.MERGED]: "Merged",
        [G.x.ERROR]: "Error",
        [G.x.UNKNOWN]: "No status",
    };
var z = r(808666),
    W = r(534890),
    K = r(872351),
    J = r(328162),
    H = r(194261),
    V = r(514042),
    X = r(22231),
    Q = r(278416),
    Z = r(177953),
    Y = r(782603),
    $ = r(780338),
    ee = r(27232),
    et = r(473935),
    er = r(811893);
let en = {
    "unarchive-thread": l.CirclePlusIcon,
    "archive-thread": u.CircleMinusIcon,
    "delete-channel": p.TrashIcon,
    "join-thread": z.DoorEnterIcon,
    "join-thread-voice": W.ChatIcon,
    "open-chat": W.ChatIcon,
    "jump-to-top": K.ArrowSmallUpIcon,
    "unlock-thread": J.LockUnlockedIcon,
    "lock-thread": H.LockIcon,
    "pin-thread": d.PinIcon,
    "unpin-thread": d.PinIcon,
    "summarize-thread": V.FileIcon,
    "edit-thread": X.PencilIcon,
    "edit-tags": Q.TagIcon,
    "toggle-thread-invitable": Z.GroupIcon,
    "mark-channel-read": B.CircleCheckIcon,
    "mark-channel-unread": W.ChatIcon,
    "thread-notifications": Y.BellIcon,
    "notifications-disabled": Y.BellIcon,
    "mute-channel": $.BellSlashIcon,
    "unmute-channel": Y.BellIcon,
    "mute-disabled": $.BellSlashIcon,
    "favorite-channel": ee.StarIcon,
    "copy-id": et.IdIcon,
    open: er.WindowLaunchIcon,
};
function ea(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : c.SettingsIcon;
    return a.Children.map(e, (e) => {
        if (!a.isValidElement(e)) return e;
        let r = e.props.icon ?? e.props.iconLeft ?? en[e.props.id] ?? t,
            n = null == e.props.children ? void 0 : ea(e.props.children, r);
        return a.cloneElement(e, {
            ...(e.type === o.Dr
                ? { icon: e.props.icon ?? r, leadingAccessory: e.props.leadingAccessory ?? { type: "icon", icon: r } }
                : {}),
            ...(null == n ? {} : { children: n }),
        });
    });
}
var ei = r(858899),
    eo = r(155718),
    el = r(264322),
    es = r(210978),
    ec = r(392054),
    ed = r(545152),
    eu = r(71393),
    ep = r(952604);
function e_(e) {
    let { commands: t } = el.Ay.query(
        { type: "channel", channel: e },
        { commandTypes: [eo.kc.CHAT], text: "close", builtIns: es.n.DENY },
        { allowFetch: !1, scoreMethod: es.M.COMMAND_ONLY },
    );
    return t.find(
        (e) =>
            "close" === e.untranslatedName &&
            e.type === eo.kc.CHAT &&
            e.inputType === ec.y$.BOT &&
            (e.section.botId === ep.CH || e.section.application?.bot?.id === ep.CH),
    );
}
async function eh(e) {
    if (!(0, M.L)() || null == (0, ep.l3)()) return !1;
    try {
        let t,
            r = e_(e);
        if (
            (null == r &&
                (await Promise.all([
                    (0, el.Zn)(
                        null != e.guild_id
                            ? { type: "guild", guildId: e.guild_id }
                            : { type: "channel", channelId: e.parent_id ?? e.id },
                    ),
                    (0, el.Zn)({ type: "user" }),
                ]),
                (r = e_(e))),
            null == r)
        )
            return ((0, ei.P0)({ text: "Cap's /close command isn't available here", variant: "critical" }), !1);
        if (!(0, M.L)() || null == (0, ep.l3)()) return !1;
        let n = new Promise((e) => {
                t = e;
            }),
            a = { started: !1 };
        if (
            (await (0, ed.A)({
                command: r,
                optionValues: {},
                context: { channel: e, guild: eu.A.getGuild(e.guild_id) },
                commandOrigin: ec.iw.CONTEXT_MENU,
                interactionLifecycleOptionsFactory: () => (
                    (a.started = !0),
                    { onSuccess: () => t(!0), onFailure: () => t(!1) }
                ),
            }),
            !a.started || !(await n))
        )
            throw Error("The close command failed.");
        return ((0, ei.P0)({ text: "Conversation archived", variant: "success" }), !0);
    } catch {
        return ((0, ei.P0)({ text: "Could not archive conversation. Try again.", variant: "critical" }), !1);
    }
}
var em = r(435183),
    eg = r(976860),
    ef = r(17154);
r(886707);
var ev = r(652215);
function ex(e) {
    return (0, M.L)() && e.isThread() && I.A.can(e.accessPermissions, e) && I.A.can(ev.xBc.MANAGE_THREADS, e);
}
var ey = r(404938),
    eb = r(192308);
function ek(e) {
    let { channel: t, ...r } = e,
        [i, o] = a.useState(null),
        l = a.useRef(!1);
    async function s(e) {
        if (!l.current) {
            ((l.current = !0), o(e));
            try {
                (await ("archive" === e
                    ? eh(t)
                    : (async function (e) {
                          if (!ex(e)) return !1;
                          try {
                              await em.Ay.deleteChannel(e.id);
                          } catch {
                              return (
                                  (0, ei.P0)({
                                      text: "Couldn't delete this conversation. Please try again.",
                                      variant: "critical",
                                  }),
                                  !1
                              );
                          }
                          (0, q.J9)(e.id);
                          let t = (0, eg.JK)().location.pathname;
                          return (
                              (t === ev.BVt.CHANNEL("@cap", e.id) ||
                                  t.startsWith(`${ev.BVt.CHANNEL("@cap", e.id)}/`) ||
                                  t === ev.BVt.CHANNEL(e.guild_id, e.id) ||
                                  t.startsWith(`${ev.BVt.CHANNEL(e.guild_id, e.id)}/`)) &&
                                  (0, eg.pX)((0, ef.JQ)("home")),
                              !0
                          );
                      })(t))) && r.onClose();
            } finally {
                ((l.current = !1), o(null));
            }
        }
    }
    return (0, n.jsx)(ey.a, {
        ...r,
        role: "alertdialog",
        title: "Delete conversation?",
        subtitle:
            "Are you sure? This will delete the whole conversation and all associated data. You may prefer archiving instead.",
        dismissable: null == i,
        actions: [
            {
                text: "Archive instead",
                variant: "secondary",
                disabled: null != i,
                loading: "archive" === i,
                onClick: () => s("archive"),
            },
            { text: "Cancel", variant: "secondary", disabled: null != i, onClick: r.onClose, autoFocus: !0 },
            {
                text: "Delete",
                variant: "critical-primary",
                disabled: null != i,
                loading: "delete" === i,
                onClick: () => s("delete"),
                autoFocus: !1,
            },
        ],
    });
}
var eC = r(732787),
    eA = r.n(eC),
    eI = r(163126),
    ew = r(309010),
    ej = r(203982);
function eS(e, t) {
    (0, M.L)() &&
        (0, g.L3)(e, async () => {
            let e = A.A.getChannel(t) ?? (await m.default.openChannel(t));
            return (0, M.L)() && null != e && (0, S.r)(e) ? (t) => (0, n.jsx)(eM, { ...t, channel: e }) : () => null;
        });
}
function eM(e) {
    var t, m, M, G;
    let z,
        W,
        K,
        J,
        H,
        V,
        Q,
        Z,
        Y,
        $,
        { channel: ee, onSelect: et, onClose: er = g.Z_ } = e,
        en =
            ((t = ee.id),
            (z = (0, i.bG)([D.A], () => D.A.getManualStatus(t), [t])),
            (0, n.jsxs)(o.Dr, {
                id: "cap-set-status",
                label: "Set status",
                icon: B.CircleCheckIcon,
                leadingAccessory: { type: "icon", icon: B.CircleCheckIcon },
                children: [
                    (0, n.jsx)(o.rX, {
                        children: O.map((e) => {
                            function r() {
                                return (0, n.jsx)(N.am, { status: e });
                            }
                            return (0, n.jsx)(
                                o.Dr,
                                {
                                    id: `cap-status-${e}`,
                                    label: U[e],
                                    icon: r,
                                    leadingAccessory: { type: "icon", icon: r },
                                    action: () => (0, F.l)(t, e),
                                },
                                e,
                            );
                        }),
                    }),
                    null != z &&
                        (0, n.jsx)(o.rX, {
                            children: (0, n.jsx)(o.Dr, {
                                id: "cap-clear-manual-status",
                                label: "Clear manual status",
                                icon: s.RefreshIcon,
                                leadingAccessory: { type: "icon", icon: s.RefreshIcon },
                                action: () => (0, F.l)(t, null),
                            }),
                        }),
                ],
            })),
        ei =
            ((W = (0, E.A)()),
            (K = (0, i.bG)([D.A], () => D.A.getThreadProject(ee.id), [ee.id])),
            (J = (0, i.bG)([A.A], () => A.A.getChannel(ee.id), [ee.id])),
            (H = (0, T.A)({ threadId: ee.id, value: K, onChange: (e) => (0, q.c4)(ee.id, e) })),
            W && null != J && (0, S.r)(J)
                ? (0, n.jsx)(o.Dr, {
                      id: "cap-project",
                      label: "Move to project",
                      icon: P.FolderIcon,
                      leadingAccessory: { type: "icon", icon: P.FolderIcon },
                      children: H,
                  })
                : null),
        eo =
            ((V = (0, E.A)()),
            (Q = (0, i.bG)([A.A], () => A.A.getChannel(ee.id), [ee.id])),
            (Z = (0, k.NI)(Q)),
            V && null != Q && (0, S.r)(Q) && Z
                ? (0, n.jsx)(o.Dr, {
                      id: "cap-rename-thread",
                      label: "Rename",
                      icon: X.PencilIcon,
                      leadingAccessory: { type: "icon", icon: X.PencilIcon },
                      action: () => {
                          (0, eb.mM)(async () => {
                              let { default: e } = await r.e(809145).then(r.bind(r, 314208));
                              return (t) => (0, n.jsx)(e, { ...t, channel: Q });
                          });
                      },
                  })
                : null),
        el = (0, R.A)(ee),
        es = (0, f.A)(ee),
        ec = (0, i.bG)([w.Ay], () => w.Ay.hasUnreadOrMentions(ee.id), [ee.id]),
        ed = (0, x.A)(ee),
        eu = (0, y.A)(ee),
        { options: ep, copyId: e_ } =
            ((m = (0, C.t)(ee, { includeCopyLink: !1, includeLeave: !1 })),
            (M = ee.id),
            (Y = null),
            {
                options: (function e(t) {
                    return a.Children.map(t, (t) => {
                        if (!a.isValidElement(t)) return t;
                        if (t.props.id === `devmode-copy-id-${M}`) return ((Y = t), null);
                        if (t.type !== o.rX) return t;
                        let r = e(t.props.children);
                        return 0 === a.Children.count(r) ? null : a.cloneElement(t, {}, r);
                    });
                })(m),
                copyId: Y,
            }),
        em = (0, i.bG)([A.A], () => A.A.getChannel(ee.id) ?? ee, [ee]),
        ef = (0, v.A)(em, "Context Menu"),
        ey =
            null == ef
                ? null
                : a.cloneElement(ef, {
                      icon: _.DoorExitIcon,
                      leadingAccessory: { type: "icon", icon: _.DoorExitIcon },
                  }),
        eC = em.isArchivedThread(),
        eS = (0, k.lK)(em),
        eM = (0, i.bG)([I.A, j.default], () => ex(ee), [ee]),
        eR =
            ((G = ee.id),
            ($ = (0, eI.$)(1e3)),
            function () {
                if (ew.Ay.getCurrentlySelectedChannelId() === G) return void ej._.dispatch(ev.jej.TOGGLE_CHANNEL_PINS);
                let e = eA()(() => {
                    (ej._.unsubscribe(ev.jej.CHANNEL_TEXT_AREA_FOCUSED, t), ej._.dispatch(ev.jej.TOGGLE_CHANNEL_PINS));
                }, 250);
                function t(t) {
                    let { channelId: r } = t;
                    r === G && e();
                }
                (ej._.subscribe(ev.jej.CHANNEL_TEXT_AREA_FOCUSED, t),
                    $.addEventListener("abort", () => {
                        (ej._.unsubscribe(ev.jej.CHANNEL_TEXT_AREA_FOCUSED, t), e.cancel());
                    }),
                    (0, eg.pX)(ev.BVt.CHANNEL("@cap", G)));
            });
    return (0, n.jsxs)(h.W, {
        "data-menu-migrated": !0,
        navId: "cap-thread-context",
        onClose: er,
        "aria-label": "Thread Actions",
        onSelect: et,
        children: [
            (function (e) {
                let {
                    channel: t,
                    archiveChannel: r,
                    projectItem: a,
                    statusItem: i,
                    serverNavigationItem: c,
                    archived: d,
                    canUnarchive: u,
                } = e;
                return (0, n.jsxs)(o.rX, {
                    children: [
                        a,
                        i,
                        c,
                        d && u
                            ? (0, n.jsx)(o.Dr, {
                                  id: "cap-unarchive-conversation",
                                  label: "Unarchive",
                                  icon: l.CirclePlusIcon,
                                  leadingAccessory: { type: "icon", icon: l.CirclePlusIcon },
                                  action: () => b.A.unarchiveThread(r, !1),
                              })
                            : null,
                        (0, n.jsx)(o.Dr, {
                            id: "cap-rescan-conversation",
                            label: "Re-scan conversation",
                            icon: s.RefreshIcon,
                            leadingAccessory: { type: "icon", icon: s.RefreshIcon },
                            action: () => (0, L.wB)(t.id),
                        }),
                    ],
                });
            })({
                channel: ee,
                archiveChannel: em,
                projectItem: ei,
                statusItem: en,
                serverNavigationItem: el?.[1],
                archived: eC,
                canUnarchive: eS,
            }),
            (function (e) {
                let {
                    renameItem: t,
                    unread: r,
                    markReadItem: a,
                    notificationsItem: i,
                    muteItems: l,
                    threadOptions: s,
                    openPins: u,
                } = e;
                return (0, n.jsx)(o.rX, {
                    children: (0, n.jsxs)(o.Dr, {
                        id: "cap-thread-options",
                        label: "Thread options",
                        icon: c.SettingsIcon,
                        leadingAccessory: { type: "icon", icon: c.SettingsIcon },
                        children: [
                            (0, n.jsxs)(o.rX, {
                                children: [
                                    ea(t),
                                    r && ea(a),
                                    ea(i),
                                    ea(l),
                                    (0, n.jsx)(o.Dr, {
                                        id: "cap-thread-pins",
                                        label: "Pinned Messages",
                                        action: u,
                                        icon: d.PinIcon,
                                        leadingAccessory: { type: "icon", icon: d.PinIcon },
                                    }),
                                ],
                            }),
                            ea(s),
                        ],
                    }),
                });
            })({
                renameItem: eo,
                unread: ec,
                markReadItem: es,
                notificationsItem: eu,
                muteItems: ed,
                threadOptions: ep,
                openPins: eR,
            }),
            (function (e) {
                let { channel: t, archiveChannel: r, archived: a, canDelete: i, leaveItem: l } = e;
                return a && !i && null == l
                    ? null
                    : (0, n.jsxs)(o.rX, {
                          children: [
                              l,
                              !a &&
                                  (0, n.jsx)(o.Dr, {
                                      id: "cap-archive-conversation",
                                      label: "Archive",
                                      icon: u.CircleMinusIcon,
                                      leadingAccessory: { type: "icon", icon: u.CircleMinusIcon },
                                      color: "danger",
                                      action: () => eh(r),
                                  }),
                              i &&
                                  (0, n.jsx)(o.Dr, {
                                      id: "cap-delete-conversation",
                                      label: "Delete conversation",
                                      icon: p.TrashIcon,
                                      leadingAccessory: { type: "icon", icon: p.TrashIcon },
                                      color: "danger",
                                      action: () => {
                                          ex(t) && (0, eb.qf)((e) => (0, n.jsx)(ek, { ...e, channel: t }));
                                      },
                                  }),
                          ],
                      });
            })({ channel: ee, archiveChannel: em, archived: eC, canDelete: eM, leaveItem: ey }),
            (0, n.jsxs)(o.rX, { children: [e_, el?.[0]] }),
        ],
    });
}
