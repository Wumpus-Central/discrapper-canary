n.d(i, { default: () => eD });
var l = n(477900),
    t = n(582128),
    a = n(284009),
    o = n.n(a),
    c = n(650809),
    s = n(855986),
    d = n(873298),
    r = n(22231),
    u = n(192308),
    g = n(165862),
    I = n(477782),
    y = n(70688),
    A = n(625903),
    p = n(231483),
    b = n(104510),
    h = n(555704),
    x = n(245604),
    D = n(234020),
    f = n(782603),
    j = n(952270),
    m = n(686449),
    G = n(793574),
    E = n(293260),
    P = n(5180),
    v = n(425912),
    U = n(383860),
    S = n(988912),
    C = n(839516),
    L = n(826603),
    T = n(899360),
    _ = n(989683),
    w = n(673383),
    M = n(291848),
    N = n(792996),
    H = n(435558),
    O = n.n(H),
    k = n(534890),
    B = n(970278),
    F = n(406704),
    X = n(323384),
    W = n(837057),
    R = n(310419),
    J = n(488995),
    Y = n(346247),
    Q = n(810263),
    V = n(214947);
let K = (0, n(945810).mj)({
    name: "2026-01-friends-in-server",
    kind: "user",
    defaultConfig: { guildFriendsEnabled: !1 },
    variations: { 1: { guildFriendsEnabled: !0 } },
});
var z = n(664967),
    q = n(121210),
    Z = n(531335),
    $ = n(957316),
    ee = n(974103),
    ei = n(233824),
    en = n(359047),
    el = n(727419),
    et = n(595818),
    ea = n(685073),
    eo = n(534400),
    ec = n(857071),
    es = n(36942),
    ed = n(875317),
    er = n(594061),
    eu = n(617617),
    eg = n(260509),
    eI = n(696451),
    ey = n(576705),
    eA = n(543465),
    ep = n(287809),
    eb = n(129230),
    eh = n(652215),
    ex = n(484134);
let eD = t.memo(function (e) {
    var i;
    let a,
        H,
        { guild: eD, onClose: ef, onSelect: ej } = e,
        em = (0, s.bG)([ep.default], () => ep.default.getCurrentUser());
    (o()(null != em, "GuildHeaderPopout: user cannot be undefined"),
        t.useEffect(() => {
            eb.default.track(eh.HAw.GUILD_DROPDOWN_MENU_VIEWED, { guild_id: eD.id });
        }));
    let eG = (0, s.bG)([eA.Ay], () => eA.Ay.isGuildCollapsed(eD.id), [eD.id]),
        {
            canAccessSettings: eE,
            canManageChannels: eP,
            showGuildAnalytics: ev,
        } = (0, s.cf)(
            [ey.A],
            () => ({
                canAccessSettings: ey.A.canAccessGuildSettings(eD),
                canManageChannels: ey.A.can(eh.xBc.MANAGE_CHANNELS, eD),
                showGuildAnalytics:
                    ey.A.can(eh.xBc.VIEW_GUILD_ANALYTICS, eD) && eD.features.has(eh.GuildFeatures.COMMUNITY),
            }),
            [eD],
        ),
        eU = (0, ee.ic)(eD),
        eS = (0, eg.bM)(eD, em),
        eC = (0, s.bG)([ec.A], () => ec.A.isLurking(eD.id), [eD.id]),
        eL = (0, s.bG)([eI.Ay], () => eI.Ay.isCurrentUserGuest(eD.id)),
        eT = (0, en.A)(eD.id, !0),
        e_ = (0, E.Ay)(eD),
        ew = (0, Z.A)({ source: eh.PE1.GUILD_HEADER, guild: eD }),
        eM = (function (e) {
            let i = (0, _.Ay)(e, "guild_header_popout"),
                { data: t } = (0, L.c)(i ? e.id : null),
                a = (0, s.bG)([S.A], () => S.A.getDisplayNounByGuildId(e.id), [e.id]);
            if (!i) return null;
            let o = null != t && (0, C.A)(t);
            return (0, l.jsx)(I.Dr, {
                id: "invite-to-linked-game-organization",
                label: N.intl.formatToPlainString(M.default.EnTIIr, { displayNoun: a ?? "other" }),
                subtext: o ? (0, T.zA)(t, a) : void 0,
                disabled: o,
                icon: U.ExperimentalBannerPlusIcon,
                leadingAccessory: { type: "icon", icon: U.ExperimentalBannerPlusIcon },
                action: () => {
                    var i, t;
                    return (
                        (i = e.id),
                        (t = w.VK.GUILD_HEADER_POPOUT),
                        void (0, u.mM)(async () => {
                            let { default: e } = await Promise.all([
                                n.e(652393),
                                n.e(495786),
                                n.e(728136),
                                n.e(635864),
                                n.e(447864),
                                n.e(248988),
                                n.e(705308),
                            ]).then(n.bind(n, 418519));
                            return (n) => (0, l.jsx)(e, { guildId: i, source: t, ...n });
                        })
                    );
                },
            });
        })(eD),
        eN = (0, Y.A)({
            guildId: eD.id,
            userId: em.id,
            analyticsLocation: { page: eh.liQ.GUILD_CHANNEL, section: eh.JJy.GUILD_DROPDOWN_MENU },
            icon: r.PencilIcon,
        }),
        eH = eD.features.has(eh.GuildFeatures.HUB),
        eO = (0, P.ai)(eD.id),
        ek = eD.id === eh.gNP,
        eB = (0, es.A)(eD.id, !0),
        eF =
            ((a = (0, F.H_)(eD)),
            (H = (0, s.bG)([B.A], () => !O().isEmpty(B.A.getThreadsForGuild(eD.id)))),
            a && H
                ? (0, l.jsx)(I.Dr, {
                      id: "active-threads",
                      label: N.intl.string(N.t.TM6err),
                      icon: k.ChatIcon,
                      leadingAccessory: { type: "icon", icon: k.ChatIcon },
                      action: function () {
                          (0, u.mM)(async () => {
                              let { default: e } = await Promise.all([
                                  n.e(374962),
                                  n.e(225307),
                                  n.e(683426),
                                  n.e(524434),
                                  n.e(849162),
                                  n.e(927517),
                                  n.e(126437),
                                  n.e(481647),
                                  n.e(749248),
                                  n.e(704434),
                                  n.e(900361),
                                  n.e(139970),
                                  n.e(508371),
                                  n.e(179049),
                                  n.e(412743),
                                  n.e(294857),
                                  n.e(713567),
                                  n.e(444567),
                                  n.e(695170),
                                  n.e(25572),
                                  n.e(895851),
                                  n.e(470215),
                              ]).then(n.bind(n, 400954));
                              return (i) => (0, l.jsx)(e, { guildId: eD.id, ...i });
                          });
                      },
                  })
                : null),
        eX = (0, l.jsx)(I.Dr, {
            id: "application-directory",
            label: N.intl.string(N.t.AKcFUj),
            icon: X.AppsIcon,
            leadingAccessory: { type: "icon", icon: X.AppsIcon },
            action: function () {
                (0, W.transitionToGlobalDiscovery)({
                    tab: J.GlobalDiscoveryTab.APPS,
                    newSessionState: { entrypoint: { name: R.sW.GUILD_HEADER_POPOUT }, guildId: eD.id },
                });
            },
        }),
        eW = (0, z.A)(eD, !0),
        eR = (0, q.E)(eD, G.A.GUILD_HEADER, { isEligible: !eO && !ek, showIcon: !0 }),
        eJ = (function (e) {
            let { guildFriendsEnabled: i } = K.useConfig({ location: "useFriendsItem" });
            return i
                ? (0, l.jsx)(I.Dr, {
                      id: "friends",
                      label: N.intl.string(N.t.kYxEcH),
                      icon: V.FriendsIcon,
                      leadingAccessory: { type: "icon", icon: V.FriendsIcon },
                      action: function () {
                          (0, u.mM)(async () => {
                              let { default: i } = await Promise.all([n.e(673130), n.e(542048)]).then(
                                  n.bind(n, 151203),
                              );
                              return (n) => (0, l.jsx)(i, { guild: e, ...n });
                          });
                      },
                  })
                : null;
        })(eD),
        eY = (0, v.A)(),
        eQ = ((i = eD.id), null != (0, ed.Kb)(i, "GuildHeaderPopout")),
        eV = (0, s.bG)([eu.A], () => eu.A.resolveGuildThemeSourcePreference(eD.id), [eD.id]),
        eK = t.useCallback(() => {
            let e = eV === d.tI.GUILD ? d.tI.PERSONAL : d.tI.GUILD;
            (0, er.XW)(eD.id, e);
        }, [eD.id, eV]),
        ez = (0, Q.A)(eD, { showIcons: !0 }),
        eq = (0, ea.Rg)(eD) && (0, ea.q0)(eD),
        eZ = t.useCallback(() => {
            (0, u.mM)(async () => {
                let { default: e } = await n.e(553485).then(n.bind(n, 20508));
                return (i) => (0, l.jsx)(e, { ...i, guild: eD });
            });
        }, [eD]);
    return eC || eL
        ? (0, l.jsxs)(g.W, {
              "data-menu-migrated-auto": !0,
              onSelect: ej,
              navId: "guild-header-popout",
              variant: "fixed",
              onClose: ef,
              "aria-label": N.intl.string(N.t.HpQykc),
              children: [
                  eR,
                  (0, l.jsx)(I.Dr, {
                      id: "leave-guild",
                      label: N.intl.string(N.t.J2TBi3),
                      icon: y.DoorExitIcon,
                      leadingAccessory: { type: "icon", icon: y.DoorExitIcon },
                      action: () => {
                          el.A.leaveGuild(eD.id, !0);
                      },
                  }),
                  (0, l.jsx)(I.rX, { children: ez }),
              ],
          })
        : eO
          ? (0, l.jsx)(g.W, {
                "data-menu-migrated-auto": !0,
                onSelect: ej,
                navId: "favorites-header-popout",
                variant: "fixed",
                onClose: ef,
                "aria-label": N.intl.string(N.t.HpQykc),
                children: eY,
            })
          : eH
            ? (0, l.jsxs)(g.W, {
                  "data-menu-migrated": !0,
                  onSelect: ej,
                  navId: "guild-header-popout",
                  variant: "fixed",
                  onClose: ef,
                  "aria-label": N.intl.string(N.t.HpQykc),
                  children: [
                      (0, l.jsxs)(I.rX, {
                          children: [
                              eE
                                  ? (0, l.jsx)(I.Dr, {
                                        id: "settings",
                                        label: N.intl.string(N.t["154/bL"]),
                                        icon: A.SettingsIcon,
                                        leadingAccessory: { type: "icon", icon: A.SettingsIcon },
                                        action: () => {
                                            el.A.open(eD.id, (0, et.x)());
                                        },
                                    })
                                  : null,
                              ew,
                              (0, l.jsx)(I.Dr, {
                                  id: "privacy",
                                  label: N.intl.string(N.t.BayiAo),
                                  icon: p.ShieldIcon,
                                  leadingAccessory: { type: "icon", icon: p.ShieldIcon },
                                  action: () =>
                                      (0, u.mM)(async () => {
                                          let { default: e } = await Promise.all([
                                              n.e(833298),
                                              n.e(759174),
                                              n.e(705871),
                                              n.e(340346),
                                              n.e(523638),
                                              n.e(943534),
                                              n.e(767699),
                                              n.e(855979),
                                          ]).then(n.bind(n, 632038));
                                          return (i) => (0, l.jsx)(e, { ...i, guild: eD });
                                      }),
                              }),
                              eN,
                          ],
                      }),
                      eS
                          ? null
                          : (0, l.jsxs)(I.rX, {
                                children: [
                                    eR,
                                    (0, l.jsx)(I.Dr, {
                                        id: "leave",
                                        label: N.intl.string(N.t.Dv8gFT),
                                        icon: y.DoorExitIcon,
                                        leadingAccessory: { type: "icon", icon: y.DoorExitIcon },
                                        color: "danger",
                                        action: eZ,
                                    }),
                                ],
                            }),
                  ],
              })
            : ek
              ? null
              : (0, l.jsxs)(g.W, {
                    "data-menu-needs-review": !0,
                    onSelect: ej,
                    navId: "guild-header-popout",
                    variant: "fixed",
                    onClose: ef,
                    "aria-label": N.intl.string(N.t.HpQykc),
                    children: [
                        (0, l.jsxs)(I.rX, {
                            children: [
                                (0, l.jsx)(I.Dr, {
                                    id: "premium-subscribe",
                                    label: N.intl.string(N.t.VJEVbu),
                                    icon: b.BoostGemIcon,
                                    leadingAccessory: { type: "icon", icon: b.BoostGemIcon },
                                    action: () => {
                                        (0, ei.K4)({
                                            guildId: eD.id,
                                            location: { section: eh.JJy.GUILD_HEADER_POPOUT },
                                        });
                                    },
                                }),
                                eQ
                                    ? (0, l.jsx)(I.sL, {
                                          id: "use-server-theme",
                                          label: N.intl.string(N.t.CFzDOG),
                                          leadingAccessory: { type: "icon", icon: c.PaintPaletteIcon },
                                          checked: eV === d.tI.GUILD,
                                          action: eK,
                                      })
                                    : null,
                                eq &&
                                    (0, l.jsx)(I.Dr, {
                                        id: "guild-tag",
                                        label: N.intl.string(ex.default.mf2OwH),
                                        leadingAccessory: {
                                            type: "guildTag",
                                            element: (0, l.jsx)(eo.o9, {
                                                guildId: eD.id,
                                                guildTag: eD.profile.tag,
                                                guildBadge: eD.profile.badge ?? void 0,
                                                inline: !1,
                                            }),
                                        },
                                        icon: (0, l.jsx)(eo.o9, {
                                            guildId: eD.id,
                                            guildBadge: eD.profile.badge,
                                            guildTag: eD.profile.tag,
                                            inline: !1,
                                        }),
                                        action: () => {
                                            var e;
                                            return (
                                                (e = eD.id),
                                                void (0, u.mM)(async () => {
                                                    let { default: i } = await Promise.all([
                                                        n.e(212037),
                                                        n.e(107033),
                                                        n.e(115368),
                                                        n.e(495748),
                                                        n.e(444790),
                                                        n.e(881785),
                                                    ]).then(n.bind(n, 404128));
                                                    return (n) => (0, l.jsx)(i, { guildId: e, ...n });
                                                })
                                            );
                                        },
                                    }),
                            ],
                        }),
                        (0, l.jsxs)(I.rX, {
                            children: [
                                ew,
                                eM,
                                eE
                                    ? (0, l.jsx)(I.Dr, {
                                          id: "settings",
                                          label: N.intl.string(N.t["154/bL"]),
                                          icon: A.SettingsIcon,
                                          leadingAccessory: { type: "icon", icon: A.SettingsIcon },
                                          action: () => {
                                              el.A.open(eD.id, (0, et.x)());
                                          },
                                      })
                                    : null,
                                ev
                                    ? (0, l.jsx)(I.Dr, {
                                          id: "insights",
                                          label: N.intl.string(N.t["0wWfUG"]),
                                          icon: h.AnalyticsIcon,
                                          leadingAccessory: { type: "icon", icon: h.AnalyticsIcon },
                                          action: () => el.A.open(eD.id, eh.BEX.ANALYTICS),
                                      })
                                    : null,
                                eP
                                    ? (0, l.jsxs)(l.Fragment, {
                                          children: [
                                              (0, l.jsx)(I.Dr, {
                                                  id: "create-channel",
                                                  label: N.intl.string(N.t["fUYU+j"]),
                                                  icon: x.CirclePlusIcon,
                                                  leadingAccessory: { type: "icon", icon: x.CirclePlusIcon },
                                                  action: () =>
                                                      (0, u.mM)(async () => {
                                                          let { default: e } = await Promise.all([
                                                              n.e(377476),
                                                              n.e(597622),
                                                              n.e(746309),
                                                              n.e(474750),
                                                              n.e(844780),
                                                              n.e(470068),
                                                              n.e(203589),
                                                              n.e(692513),
                                                              n.e(460773),
                                                              n.e(208018),
                                                              n.e(589916),
                                                              n.e(298107),
                                                              n.e(28456),
                                                              n.e(819193),
                                                              n.e(507775),
                                                              n.e(637038),
                                                              n.e(524521),
                                                              n.e(358608),
                                                              n.e(640317),
                                                          ]).then(n.bind(n, 410380));
                                                          return (i) =>
                                                              (0, l.jsx)(e, {
                                                                  ...i,
                                                                  channelType: eh.rbe.GUILD_TEXT,
                                                                  guildId: eD.id,
                                                              });
                                                      }),
                                              }),
                                              (0, l.jsx)(I.Dr, {
                                                  id: "create-category",
                                                  label: N.intl.string(N.t["ISN+NM"]),
                                                  icon: D.FolderPlusIcon,
                                                  leadingAccessory: { type: "icon", icon: D.FolderPlusIcon },
                                                  action: () =>
                                                      (0, u.mM)(async () => {
                                                          let { default: e } = await Promise.all([
                                                              n.e(377476),
                                                              n.e(597622),
                                                              n.e(746309),
                                                              n.e(474750),
                                                              n.e(844780),
                                                              n.e(470068),
                                                              n.e(203589),
                                                              n.e(692513),
                                                              n.e(460773),
                                                              n.e(208018),
                                                              n.e(589916),
                                                              n.e(298107),
                                                              n.e(28456),
                                                              n.e(819193),
                                                              n.e(507775),
                                                              n.e(637038),
                                                              n.e(524521),
                                                              n.e(358608),
                                                              n.e(640317),
                                                          ]).then(n.bind(n, 410380));
                                                          return (i) =>
                                                              (0, l.jsx)(e, {
                                                                  ...i,
                                                                  channelType: eh.rbe.GUILD_CATEGORY,
                                                                  guildId: eD.id,
                                                              });
                                                      }),
                                              }),
                                          ],
                                      })
                                    : null,
                                eT,
                                eF,
                                eX,
                                e_,
                                eJ,
                            ],
                        }),
                        (0, l.jsxs)(I.rX, {
                            children: [
                                eB,
                                (0, l.jsx)(I.Dr, {
                                    id: "notifications",
                                    label: N.intl.string(N.t.h850Ss),
                                    icon: f.BellIcon,
                                    leadingAccessory: { type: "icon", icon: f.BellIcon },
                                    action: () =>
                                        (0, u.mM)(async () => {
                                            let { default: e } = await Promise.all([
                                                n.e(635958),
                                                n.e(207998),
                                                n.e(534266),
                                                n.e(308555),
                                                n.e(676156),
                                                n.e(848625),
                                                n.e(66580),
                                                n.e(694529),
                                                n.e(956814),
                                                n.e(652748),
                                            ]).then(n.bind(n, 131527));
                                            return (i) => (0, l.jsx)(e, { ...i, guildId: eD.id });
                                        }),
                                }),
                                (0, l.jsx)(I.Dr, {
                                    id: "privacy",
                                    label: N.intl.string(N.t.BayiAo),
                                    icon: p.ShieldIcon,
                                    leadingAccessory: { type: "icon", icon: p.ShieldIcon },
                                    action: () =>
                                        (0, u.mM)(async () => {
                                            let { default: e } = await Promise.all([
                                                n.e(833298),
                                                n.e(759174),
                                                n.e(705871),
                                                n.e(340346),
                                                n.e(523638),
                                                n.e(943534),
                                                n.e(767699),
                                                n.e(855979),
                                            ]).then(n.bind(n, 632038));
                                            return (i) => (0, l.jsx)(e, { ...i, guild: eD });
                                        }),
                                }),
                            ],
                        }),
                        (0, l.jsxs)(I.rX, {
                            children: [
                                eN,
                                (0, l.jsx)(I.sL, {
                                    id: "hide-muted-channels",
                                    label: N.intl.string(N.t.UwOLJO),
                                    leadingAccessory: { type: "icon", icon: j.EyeSlashIcon },
                                    checked: eG,
                                    action: () => m.A.toggleCollapseGuild(eD.id),
                                }),
                            ],
                        }),
                        (0, l.jsxs)(I.rX, {
                            children: [
                                eW,
                                eU && eD.features.has(eh.GuildFeatures.COMMUNITY)
                                    ? (0, l.jsx)(I.Dr, {
                                          id: "report-raid",
                                          label: N.intl.string(N.t.cswId3),
                                          icon: p.ShieldIcon,
                                          leadingAccessory: { type: "icon", icon: p.ShieldIcon },
                                          color: "danger",
                                          action: () => (0, $.M)(eD.id),
                                      })
                                    : null,
                                eR,
                                eS
                                    ? null
                                    : (0, l.jsx)(I.Dr, {
                                          id: "leave",
                                          label: N.intl.string(N.t.J2TBi3),
                                          icon: y.DoorExitIcon,
                                          leadingAccessory: { type: "icon", icon: y.DoorExitIcon },
                                          color: "danger",
                                          action: eZ,
                                      }),
                            ],
                        }),
                        (0, l.jsx)(I.rX, { children: ez }),
                    ],
                });
});
