n.d(i, { default: () => $ });
var t = n(477900),
    l = n(192308),
    s = n(165862),
    r = n(477782),
    a = n(442433),
    d = n(793574),
    o = n(688810),
    c = n(359047),
    u = n(36942),
    g = n(648787),
    A = n(46653),
    E = n(813533),
    b = n(346247),
    h = n(810263),
    f = n(911612),
    _ = n(664967);
n(582128);
var S = n(855986),
    L = n(458294),
    x = n(567035),
    N = n(146587),
    p = n(711014),
    j = n(263715),
    m = n(36412),
    I = n(727479),
    M = n(507238),
    y = n(832712),
    D = n(568873),
    G = n(769591),
    O = n(393432),
    T = n(543465),
    v = n(477427),
    X = n(652215),
    R = n(790782),
    U = n(355097);
function P(e) {
    return [
        { setting: X.orn.ALL_MESSAGES, label: N.intl.string(N.t["n/bTaY"]) },
        ...(e ? [{ setting: X.orn.ONLY_MENTIONS, label: N.intl.string(N.t.JzbSEY), allUnreads: !0 }] : []),
        { setting: X.orn.ONLY_MENTIONS, label: N.intl.format(N.t.L2hmYy, {}) },
        { setting: X.orn.NO_MESSAGES, label: N.intl.string(N.t.CtVGyQ) },
    ];
}
var B = n(121210),
    C = n(811893),
    Y = n(837057),
    k = n(310419),
    w = n(727419),
    F = n(576705),
    H = n(602881),
    W = n(887501),
    J = n(684407),
    V = n(422268),
    z = n(267102),
    Q = n(488995),
    q = n(153594),
    K = n(531335);
function Z(e) {
    var i;
    let o,
        Z,
        { guild: $, onSelect: ee, hideSettings: ei } = e,
        en = $.id,
        et = (0, E.A)($, { requireUser: !0 }),
        el = (0, K.A)({ guild: $, source: X.PE1.GUILD_CONTEXT_MENU, channel: null }),
        es = (0, q.A)(en),
        er = (0, M.A)($),
        ea = (function (e) {
            let i = (function (e) {
                    let i = (0, G.os)("GuildNotificationItems"),
                        {
                            suppressEveryone: n,
                            suppressRoles: l,
                            mobilePush: s,
                            messageNotifications: a,
                            notifyHighlights: d,
                            unreadSetting: o,
                        } = (0, S.cf)(
                            [T.Ay],
                            () => ({
                                suppressEveryone: T.Ay.isSuppressEveryoneEnabled(e.id),
                                suppressRoles: T.Ay.isSuppressRolesEnabled(e.id),
                                mobilePush: T.Ay.isMobilePushEnabled(e.id),
                                messageNotifications: T.Ay.getMessageNotifications(e.id),
                                notifyHighlights: T.Ay.getNotifyHighlights(e.id),
                                unreadSetting: T.Ay.getGuildUnreadSetting(e.id),
                            }),
                            [e.id],
                        ),
                        c = d === X.guM.DISABLED,
                        u = (0, D.A)(e.id);
                    function g(i, n) {
                        y.A.updateGuildNotificationSettings(e.id, i, n);
                    }
                    return (0, t.jsxs)(t.Fragment, {
                        children: [
                            (0, t.jsx)(r.rX, {
                                children: P(i).map((n) => {
                                    let { setting: l, label: s, allUnreads: d } = n,
                                        c = `${l}-${!0 === d}`;
                                    return (0, t.jsx)(
                                        r.iD,
                                        {
                                            group: "guild-notifications",
                                            id: c,
                                            label: s,
                                            action: () =>
                                                (function (n, t) {
                                                    if (!i)
                                                        return void g(
                                                            { message_notifications: n },
                                                            v.G_.notifications(n),
                                                        );
                                                    let l =
                                                        t || n === X.orn.ALL_MESSAGES
                                                            ? U.n3.UNREADS_ALL_MESSAGES
                                                            : U.n3.UNREADS_ONLY_MENTIONS;
                                                    g(
                                                        {
                                                            message_notifications: n,
                                                            flags: (0, O.md)(T.Ay.getGuildFlags(e.id), l),
                                                        },
                                                        v.G_.notifications(n),
                                                    );
                                                })(l, !0 === d),
                                            checked:
                                                !0 === n.allUnreads
                                                    ? a === X.orn.ONLY_MENTIONS && o === R.e.ALL_MESSAGES
                                                    : i && n.setting === X.orn.ONLY_MENTIONS
                                                      ? a === X.orn.ONLY_MENTIONS && o !== R.e.ALL_MESSAGES
                                                      : n.setting === a,
                                        },
                                        c,
                                    );
                                }),
                            }),
                            (0, t.jsxs)(r.rX, {
                                children: [
                                    (0, t.jsx)(r.sL, {
                                        id: "suppress-everyone",
                                        label: N.intl.format(N.t.OWiWAp, {}),
                                        action: () => g({ suppress_everyone: !n }, v.G_.suppressEveryone(!n)),
                                        checked: n,
                                    }),
                                    (0, t.jsx)(r.sL, {
                                        id: "suppress-roles",
                                        label: N.intl.string(N.t["O/QdoD"]),
                                        action: () => g({ suppress_roles: !l }, v.G_.suppressRoles(!l)),
                                        checked: l,
                                    }),
                                    (0, t.jsx)(r.sL, {
                                        id: "suppress-highlights",
                                        label: N.intl.string(N.t.gPuteJ),
                                        action: () => {
                                            g(
                                                { notify_highlights: c ? X.guM.ENABLED : X.guM.DISABLED },
                                                v.G_.highlights(c),
                                            );
                                        },
                                        checked: c,
                                    }),
                                    u,
                                ],
                            }),
                            (0, t.jsx)(r.rX, {
                                children: (0, t.jsx)(r.sL, {
                                    id: "mobile-push",
                                    label: N.intl.string(N.t.h1DL66),
                                    action: () => g({ mobile_push: !s }, v.G_.mobilePush(!s)),
                                    checked: s,
                                }),
                            }),
                        ],
                    });
                })(e),
                s = (0, G.os)("GuildNotificationItems"),
                { messageNotifications: a, unreadSetting: d } = (0, S.cf)(
                    [T.Ay],
                    () => ({
                        messageNotifications: T.Ay.getMessageNotifications(e.id),
                        unreadSetting: T.Ay.getGuildUnreadSetting(e.id),
                    }),
                    [e.id],
                ),
                o =
                    s && a === X.orn.ONLY_MENTIONS && d === R.e.ALL_MESSAGES
                        ? N.intl.string(N.t.JzbSEY)
                        : P(!1).find((e) => {
                              let { setting: i } = e;
                              return i === a;
                          })?.label;
            return null != i
                ? (0, t.jsx)(r.Dr, {
                      id: "guild-notifications",
                      label: N.intl.string(N.t.h850Ss),
                      subtext: o,
                      action: () =>
                          (0, l.mM)(async () => {
                              let { default: i } = await Promise.all([n.e(534266), n.e(956814), n.e(652748)]).then(
                                  n.bind(n, 131527),
                              );
                              return (n) => (0, t.jsx)(i, { ...n, guildId: e.id });
                          }),
                      children: i,
                  })
                : null;
        })($),
        ed = (function (e) {
            let i,
                n,
                s = (0, z.aL)(),
                a = (function (e) {
                    let {
                        canManageGuild: i,
                        canManageRoles: n,
                        canBanMembers: t,
                        canManageNicknames: l,
                        canCreateEmojisAndStickers: s,
                        canManageEmojisAndStickers: r,
                        canManageWebhooks: a,
                        canViewAuditLog: d,
                    } = (0, S.cf)(
                        [F.A],
                        () => ({
                            canManageGuild: F.A.can(X.xBc.MANAGE_GUILD, e),
                            canManageRoles: F.A.can(X.xBc.MANAGE_ROLES, e),
                            canBanMembers: F.A.can(X.xBc.BAN_MEMBERS, e),
                            canManageNicknames: F.A.can(X.xBc.MANAGE_NICKNAMES, e),
                            canCreateEmojisAndStickers: F.A.can(X.xBc.CREATE_GUILD_EXPRESSIONS, e),
                            canManageEmojisAndStickers: F.A.can(X.xBc.MANAGE_GUILD_EXPRESSIONS, e),
                            canManageWebhooks: F.A.can(X.xBc.MANAGE_WEBHOOKS, e),
                            canViewAuditLog: F.A.can(X.xBc.VIEW_AUDIT_LOG, e),
                        }),
                        [e],
                    );
                    return i || n || t || l || s || r || a || d;
                })(e);
            if (__OVERLAY__ || !a) return null;
            function d(i) {
                (w.A.open(e.id, i), s.dispatch(X.jej.POPOUT_CLOSE), (0, l.s7)());
            }
            return (0, t.jsx)(r.Dr, {
                id: "guild-settings",
                label: N.intl.string(N.t["154/bL"]),
                action: () => d(),
                children: ((i = F.A.getGuildPermissionProps(e)),
                (n = (0, W.b)(e.id).length > 0),
                V.Ay.generateSections({
                    showDirtyGuildTemplateIndicator: !1,
                    ...i,
                    canUnlinkChannels: n,
                    welcomeScreenEmpty: J.A.isEmpty(e.id),
                    isLinkedGameOrganizationEnabled: (0, H.Dl)(e.id, "get-guild-settings-sections"),
                })
                    .filter((e) => {
                        let { section: i } = e;
                        return "HEADER" !== i && "DIVIDER" !== i;
                    })
                    .filter((e) => null == e.predicate || e.predicate())).map((i) => {
                    let { section: n, label: l, ariaLabel: s } = i;
                    switch (n) {
                        case X.BEX.DELETE:
                            return null;
                        case X.BEX.COMMUNITY:
                            return (0, t.jsx)(r.Dr, { id: n, action: () => d(n), label: N.intl.string(N.t.nRtNqn) }, n);
                        case X.BEX.APP_DIRECTORY:
                            return (0, t.jsx)(
                                r.Dr,
                                {
                                    id: n,
                                    action: () => {
                                        (0, Y.transitionToGlobalDiscovery)({
                                            tab: Q.GlobalDiscoveryTab.APPS,
                                            newSessionState: {
                                                guildId: e.id,
                                                entrypoint: { name: k.sW.GUILD_HEADER_POPOUT },
                                            },
                                        });
                                    },
                                    trailingIndicator: { type: "icon", icon: C.WindowLaunchIcon },
                                    icon: C.WindowLaunchIcon,
                                    label: N.intl.string(N.t.AKcFUj),
                                },
                                n,
                            );
                        default:
                            let a = "string" == typeof l ? l : s;
                            if (null == a) return null;
                            return (0, t.jsx)(r.Dr, { id: n, action: () => d(n), label: a }, n);
                    }
                }),
            });
        })($),
        eo = (0, b.A)({
            guildId: $.id,
            userId: A.default.getId(),
            analyticsLocation: {
                page: X.liQ.GUILD_CHANNEL,
                section: X.JJy.CHAT_USERNAME,
                object: X.ZSU.CONTEXT_MENU_ITEM,
            },
        }),
        ec = (0, f.A)($),
        eu = (0, c.A)($.id),
        eg = (0, h.A)($),
        eA =
            ((i = { section: X.JJy.GUILD_LIST }),
            (o = $.id),
            (Z = (0, S.bG)([L.default], () => L.default.getGuildHasUnreadIgnoreMuted(o), [o])),
            (0, t.jsx)(r.Dr, {
                id: "mark-guild-read",
                label: N.intl.string(N.t.e6RscS),
                icon: void 0,
                action: () => (0, x.A)([o], i.section),
                disabled: !Z,
            })),
        eE = (0, u.A)($.id),
        eb = (0, _.A)($),
        eh = (function (e) {
            let i = (function (e) {
                let [i] = (0, S.yK)([p.Ay], () => {
                        let e = p.Ay.getGuildsTree();
                        return [e, e.version];
                    }),
                    n = i.getNode(e),
                    t = n?.parentId,
                    l = null != t ? i.getNode(t) : void 0,
                    s = l?.children ?? i.getRoots(),
                    r = s.length > 1 ? { first: s[0], last: s[s.length - 1] } : null,
                    a = i.getRoots().filter((e) => e.type === j.PJ.FOLDER);
                return null == n || (0 === a.length && null == r)
                    ? null
                    : {
                          label: N.intl.string(N.t.A95Fzm),
                          destinationsLabel: N.intl.string(N.t.znwvG4),
                          destinations:
                              a.length > 0
                                  ? [
                                        { folderId: null, label: N.intl.string(N.t.IfgLzT), disabled: null == t },
                                        ...a.map((e) => ({ folderId: e.id, label: (0, m.M)(e), disabled: e.id === t })),
                                    ]
                                  : [],
                          placements:
                              null != r
                                  ? {
                                        firstLabel: N.intl.string(null != l ? N.t["9qpRrY"] : N.t.IMqgs9),
                                        lastLabel: N.intl.string(null != l ? N.t.ytlaCY : N.t["8fQe3x"]),
                                        isFirst: r.first === n,
                                        isLast: r.last === n,
                                        moveFirst: () => (0, I.A)(e, r.first.id, !1),
                                        moveLast: () => (0, I.A)(e, r.last.id, !0),
                                    }
                                  : null,
                          moveTo: function (i) {
                              if (null == i) {
                                  if (null == t) return;
                                  (0, I.A)(e, t, !0);
                                  return;
                              }
                              (0, I.A)(e, i, !0, !0);
                          },
                      };
            })(e);
            if (null == i) return null;
            let n = i.destinations.find((e) => null == e.folderId),
                l = i.destinations.filter((e) => null != e.folderId),
                { placements: s } = i;
            return (0, t.jsxs)(r.Dr, {
                id: "move-to",
                label: i.label,
                children: [
                    (0, t.jsx)(r.rX, {
                        children:
                            l.length > 0
                                ? (0, t.jsxs)(r.Dr, {
                                      id: "move-to-folder",
                                      label: i.destinationsLabel,
                                      children: [
                                          null != n
                                              ? (0, t.jsx)(r.rX, {
                                                    children: (0, t.jsx)(r.Dr, {
                                                        id: "no-folder",
                                                        label: n.label,
                                                        disabled: n.disabled,
                                                        action: () => i.moveTo(null),
                                                    }),
                                                })
                                              : null,
                                          (0, t.jsx)(r.rX, {
                                              children: l.map((e) =>
                                                  (0, t.jsx)(
                                                      r.Dr,
                                                      {
                                                          id: String(e.folderId),
                                                          label: e.label,
                                                          disabled: e.disabled,
                                                          action: () => i.moveTo(e.folderId),
                                                      },
                                                      e.folderId,
                                                  ),
                                              ),
                                          }),
                                      ],
                                  })
                                : null,
                    }),
                    (0, t.jsx)(r.rX, {
                        children:
                            null != s
                                ? (0, t.jsxs)(t.Fragment, {
                                      children: [
                                          (0, t.jsx)(r.Dr, {
                                              id: "move-to-first",
                                              label: s.firstLabel,
                                              disabled: s.isFirst,
                                              action: s.moveFirst,
                                          }),
                                          (0, t.jsx)(r.Dr, {
                                              id: "move-to-last",
                                              label: s.lastLabel,
                                              disabled: s.isLast,
                                              action: s.moveLast,
                                          }),
                                      ],
                                  })
                                : null,
                    }),
                ],
            });
        })(en),
        ef = $.features.has(X.GuildFeatures.HUB),
        e_ = (0, B.E)($, d.A.CONTEXT_MENU, { isEligible: !(0, g.s8)(en) && en !== X.gNP }),
        eS = (0, B.c)($);
    function eL() {
        (0, l.mM)(async () => {
            let { default: e } = await n.e(553485).then(n.bind(n, 20508));
            return (i) => (0, t.jsx)(e, { ...i, guild: $ });
        });
    }
    return ef
        ? (0, t.jsxs)(s.W, {
              "data-menu-migrated": !0,
              navId: "guild-context",
              onClose: a.Z_,
              "aria-label": N.intl.string(N.t.HpQykc),
              onSelect: ee,
              children: [
                  (0, t.jsxs)(r.rX, {
                      children: [
                          el,
                          (0, t.jsx)(r.Dr, {
                              id: "privacy",
                              label: N.intl.string(N.t.IlFwwR),
                              action: () =>
                                  (0, l.mM)(async () => {
                                      let { default: e } = await Promise.all([
                                          n.e(833298),
                                          n.e(759174),
                                          n.e(705871),
                                          n.e(340346),
                                          n.e(273084),
                                          n.e(523638),
                                          n.e(943534),
                                          n.e(990080),
                                          n.e(37599),
                                          n.e(855979),
                                      ]).then(n.bind(n, 632038));
                                      return (i) => (0, t.jsx)(e, { ...i, guild: $ });
                                  }),
                          }),
                          eo,
                      ],
                  }),
                  et
                      ? null
                      : (0, t.jsxs)(r.rX, {
                            children: [
                                e_,
                                (0, t.jsx)(r.Dr, {
                                    id: "leave-guild",
                                    label: N.intl.string(N.t.Dv8gFT),
                                    action: eL,
                                    color: "danger",
                                }),
                            ],
                        }),
                  (0, t.jsx)(r.rX, { children: eg }),
              ],
          })
        : (0, t.jsxs)(s.W, {
              "data-menu-migrated": !0,
              navId: "guild-context",
              onClose: a.Z_,
              "aria-label": N.intl.string(N.t.HpQykc),
              onSelect: ee,
              children: [
                  (0, t.jsx)(r.rX, { children: eA }),
                  (0, t.jsx)(r.rX, { children: el }),
                  (0, t.jsxs)(r.rX, { children: [er, __OVERLAY__ ? null : ea, es, eE] }),
                  (0, t.jsxs)(r.rX, {
                      children: [
                          ei ? null : ed,
                          __OVERLAY__
                              ? null
                              : (0, t.jsx)(r.Dr, {
                                    id: "privacy",
                                    label: N.intl.string(N.t.BayiAo),
                                    action: () =>
                                        (0, l.mM)(async () => {
                                            let { default: e } = await Promise.all([
                                                n.e(833298),
                                                n.e(759174),
                                                n.e(705871),
                                                n.e(340346),
                                                n.e(273084),
                                                n.e(523638),
                                                n.e(943534),
                                                n.e(990080),
                                                n.e(37599),
                                                n.e(855979),
                                            ]).then(n.bind(n, 632038));
                                            return (i) => (0, t.jsx)(e, { ...i, guild: $ });
                                        }),
                                }),
                          eo,
                      ],
                  }),
                  (0, t.jsxs)(r.rX, { children: [ec, eu] }),
                  (0, t.jsx)(r.rX, { children: eh }),
                  (0, t.jsxs)(r.rX, {
                      children: [
                          e_,
                          eb,
                          !et &&
                              (0, t.jsx)(r.Dr, {
                                  id: "leave-guild",
                                  label: N.intl.string(N.t.J2TBi3),
                                  action: eL,
                                  color: "danger",
                              }),
                      ],
                  }),
                  (0, t.jsx)(r.rX, { children: eS }),
                  (0, t.jsx)(r.rX, { children: eg }),
              ],
          });
}
function $(e) {
    let { analyticsLocations: i } = (0, o.Ay)(d.A.CONTEXT_MENU);
    return (0, t.jsx)(o.f5, { value: i, children: (0, t.jsx)(Z, { ...e }) });
}
