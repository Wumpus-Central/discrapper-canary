n.d(i, { PseudoGuildHeaderPopout: () => eD, default: () => ef });
var l = n(477900),
    t = n(582128),
    o = n(284009),
    c = n.n(o),
    a = n(650809),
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
    x = n(555704),
    h = n(245604),
    D = n(234020),
    f = n(782603),
    j = n(952270),
    m = n(686449),
    G = n(793574),
    E = n(293260),
    P = n(383860),
    v = n(839516),
    U = n(826603),
    C = n(551401),
    S = n(899360),
    L = n(149164),
    T = n(673383),
    _ = n(953891),
    w = n(146587),
    M = n(435558),
    H = n.n(M),
    O = n(534890),
    N = n(970278),
    k = n(406704),
    B = n(323384),
    F = n(837057),
    X = n(310419),
    R = n(488995),
    W = n(346247),
    J = n(810263),
    Y = n(214947);
let V = (0, n(945810).mj)({
    name: "2026-01-friends-in-server",
    kind: "user",
    defaultConfig: { guildFriendsEnabled: !1 },
    variations: { 1: { guildFriendsEnabled: !0 } },
});
var K = n(664967),
    Q = n(121210),
    z = n(531335),
    q = n(957316),
    $ = n(974103),
    Z = n(371347),
    ee = n(359047),
    ei = n(727419),
    en = n(595818),
    el = n(685073),
    et = n(534400),
    eo = n(857071),
    ec = n(36942),
    ea = n(875317),
    es = n(648787),
    ed = n(594061),
    er = n(617617),
    eu = n(260509),
    eg = n(696451),
    eI = n(576705),
    ey = n(543465),
    eA = n(287809),
    ep = n(129230),
    eb = n(652215),
    ex = n(359330);
function eh(e) {
    t.useEffect(() => {
        ep.default.track(eb.HAw.GUILD_DROPDOWN_MENU_VIEWED, { guild_id: e });
    });
}
function eD(e) {
    let { guild: i, PopoutMenu: n, onClose: t } = e;
    return (eh(i.id), (0, l.jsx)(n, { onClose: t }));
}
let ef = t.memo(function (e) {
    var i;
    let o,
        M,
        { guild: ep, onClose: eD, onSelect: ef } = e,
        ej = (0, s.bG)([eA.default], () => eA.default.getCurrentUser());
    (c()(null != ej, "GuildHeaderPopout: user cannot be undefined"), eh(ep.id));
    let em = (0, s.bG)([ey.Ay], () => ey.Ay.isGuildCollapsed(ep.id), [ep.id]),
        {
            canAccessSettings: eG,
            canManageChannels: eE,
            showGuildAnalytics: eP,
        } = (0, s.cf)(
            [eI.A],
            () => ({
                canAccessSettings: eI.A.canAccessGuildSettings(ep),
                canManageChannels: eI.A.can(eb.xBc.MANAGE_CHANNELS, ep),
                showGuildAnalytics:
                    eI.A.can(eb.xBc.VIEW_GUILD_ANALYTICS, ep) && ep.features.has(eb.GuildFeatures.COMMUNITY),
            }),
            [ep],
        ),
        ev = (0, $.ic)(ep),
        eU = (0, eu.bM)(ep, ej),
        eC = (0, s.bG)([eo.A], () => eo.A.isLurking(ep.id), [ep.id]),
        eS = (0, s.bG)([eg.Ay], () => eg.Ay.isCurrentUserGuest(ep.id)),
        eL = (0, ee.A)(ep.id, !0),
        eT = (0, E.Ay)(ep),
        e_ = (0, z.A)({ source: eb.PE1.GUILD_HEADER, guild: ep }),
        ew = (function (e) {
            let i = (0, L.e$)(e, "guild_header_popout"),
                { data: t } = (0, U.c)(i ? e.id : null),
                o = (0, C.A)(e.id);
            if (!i) return null;
            let c = null != t && (0, v.A)(t);
            return (0, l.jsx)(I.Dr, {
                id: "invite-to-linked-game-organization",
                label: w.intl.formatToPlainString(_.default.EnTIIr, { displayNoun: o }),
                subtext: c ? (0, S.zA)(t, o) : void 0,
                disabled: c,
                icon: P.ExperimentalBannerPlusIcon,
                leadingAccessory: { type: "icon", icon: P.ExperimentalBannerPlusIcon },
                action: () => {
                    var i, t;
                    return (
                        (i = e.id),
                        (t = T.VK.GUILD_HEADER_POPOUT),
                        void (0, u.mM)(async () => {
                            let { default: e } = await Promise.all([
                                n.e(652393),
                                n.e(728136),
                                n.e(635864),
                                n.e(447864),
                                n.e(585615),
                                n.e(641702),
                            ]).then(n.bind(n, 246533));
                            return (n) => (0, l.jsx)(e, { guildId: i, source: t, ...n });
                        })
                    );
                },
            });
        })(ep),
        eM = (0, W.A)({
            guildId: ep.id,
            userId: ej.id,
            analyticsLocation: { page: eb.liQ.GUILD_CHANNEL, section: eb.JJy.GUILD_DROPDOWN_MENU },
            icon: r.PencilIcon,
        }),
        eH = ep.features.has(eb.GuildFeatures.HUB),
        eO = ep.id === eb.gNP,
        eN = (0, ec.A)(ep.id, !0),
        ek =
            ((o = (0, k.H_)(ep)),
            (M = (0, s.bG)([N.A], () => !H().isEmpty(N.A.getThreadsForGuild(ep.id)))),
            o && M
                ? (0, l.jsx)(I.Dr, {
                      id: "active-threads",
                      label: w.intl.string(w.t.TM6err),
                      icon: O.ChatIcon,
                      leadingAccessory: { type: "icon", icon: O.ChatIcon },
                      action: function () {
                          (0, u.mM)(async () => {
                              let { default: e } = await Promise.all([
                                  n.e(619079),
                                  n.e(461815),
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
                              return (i) => (0, l.jsx)(e, { guildId: ep.id, ...i });
                          });
                      },
                  })
                : null),
        eB = (0, l.jsx)(I.Dr, {
            id: "application-directory",
            label: w.intl.string(w.t.AKcFUj),
            icon: B.AppsIcon,
            leadingAccessory: { type: "icon", icon: B.AppsIcon },
            action: function () {
                (0, F.transitionToGlobalDiscovery)({
                    tab: R.GlobalDiscoveryTab.APPS,
                    newSessionState: { entrypoint: { name: X.sW.GUILD_HEADER_POPOUT }, guildId: ep.id },
                });
            },
        }),
        eF = (0, K.A)(ep, !0),
        eX = (0, Q.E)(ep, G.A.GUILD_HEADER, { isEligible: !(0, es.s8)(ep.id) && !eO, showIcon: !0 }),
        eR = (function (e) {
            let { guildFriendsEnabled: i } = V.useConfig({ location: "useFriendsItem" });
            return i
                ? (0, l.jsx)(I.Dr, {
                      id: "friends",
                      label: w.intl.string(w.t.kYxEcH),
                      icon: Y.FriendsIcon,
                      leadingAccessory: { type: "icon", icon: Y.FriendsIcon },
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
        })(ep),
        eW = ((i = ep.id), null != (0, ea.Kb)(i, "GuildHeaderPopout")),
        eJ = (0, s.bG)([er.A], () => er.A.resolveGuildThemeSourcePreference(ep.id), [ep.id]),
        eY = t.useCallback(() => {
            let e = eJ === d.tI.GUILD ? d.tI.PERSONAL : d.tI.GUILD;
            (0, ed.XW)(ep.id, e);
        }, [ep.id, eJ]),
        eV = (0, J.A)(ep, { showIcons: !0 }),
        eK = (0, el.Rg)(ep) && (0, el.q0)(ep),
        eQ = t.useCallback(() => {
            (0, u.mM)(async () => {
                let { default: e } = await n.e(553485).then(n.bind(n, 20508));
                return (i) => (0, l.jsx)(e, { ...i, guild: ep });
            });
        }, [ep]);
    return eC || eS
        ? (0, l.jsxs)(g.W, {
              "data-menu-migrated-auto": !0,
              onSelect: ef,
              navId: "guild-header-popout",
              variant: "fixed",
              onClose: eD,
              "aria-label": w.intl.string(w.t.HpQykc),
              children: [
                  eX,
                  (0, l.jsx)(I.Dr, {
                      id: "leave-guild",
                      label: w.intl.string(w.t.J2TBi3),
                      icon: y.DoorExitIcon,
                      leadingAccessory: { type: "icon", icon: y.DoorExitIcon },
                      action: () => {
                          ei.A.leaveGuild(ep.id, !0);
                      },
                  }),
                  (0, l.jsx)(I.rX, { children: eV }),
              ],
          })
        : eH
          ? (0, l.jsxs)(g.W, {
                "data-menu-migrated": !0,
                onSelect: ef,
                navId: "guild-header-popout",
                variant: "fixed",
                onClose: eD,
                "aria-label": w.intl.string(w.t.HpQykc),
                children: [
                    (0, l.jsxs)(I.rX, {
                        children: [
                            eG
                                ? (0, l.jsx)(I.Dr, {
                                      id: "settings",
                                      label: w.intl.string(w.t["154/bL"]),
                                      icon: A.SettingsIcon,
                                      leadingAccessory: { type: "icon", icon: A.SettingsIcon },
                                      action: () => {
                                          ei.A.open(ep.id, (0, en.x)());
                                      },
                                  })
                                : null,
                            e_,
                            (0, l.jsx)(I.Dr, {
                                id: "privacy",
                                label: w.intl.string(w.t.BayiAo),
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
                                        return (i) => (0, l.jsx)(e, { ...i, guild: ep });
                                    }),
                            }),
                            eM,
                        ],
                    }),
                    eU
                        ? null
                        : (0, l.jsxs)(I.rX, {
                              children: [
                                  eX,
                                  (0, l.jsx)(I.Dr, {
                                      id: "leave",
                                      label: w.intl.string(w.t.Dv8gFT),
                                      icon: y.DoorExitIcon,
                                      leadingAccessory: { type: "icon", icon: y.DoorExitIcon },
                                      color: "danger",
                                      action: eQ,
                                  }),
                              ],
                          }),
                ],
            })
          : eO
            ? null
            : (0, l.jsxs)(g.W, {
                  "data-menu-needs-review": !0,
                  onSelect: ef,
                  navId: "guild-header-popout",
                  variant: "fixed",
                  onClose: eD,
                  "aria-label": w.intl.string(w.t.HpQykc),
                  children: [
                      (0, l.jsxs)(I.rX, {
                          children: [
                              (0, l.jsx)(I.Dr, {
                                  id: "premium-subscribe",
                                  label: w.intl.string(w.t.VJEVbu),
                                  icon: b.BoostGemIcon,
                                  leadingAccessory: { type: "icon", icon: b.BoostGemIcon },
                                  action: () => {
                                      (0, Z.K4)({ guildId: ep.id, location: { section: eb.JJy.GUILD_HEADER_POPOUT } });
                                  },
                              }),
                              eW
                                  ? (0, l.jsx)(I.sL, {
                                        id: "use-server-theme",
                                        label: w.intl.string(w.t.CFzDOG),
                                        leadingAccessory: { type: "icon", icon: a.PaintPaletteIcon },
                                        checked: eJ === d.tI.GUILD,
                                        action: eY,
                                    })
                                  : null,
                              eK &&
                                  (0, l.jsx)(I.Dr, {
                                      id: "guild-tag",
                                      label: w.intl.string(ex.default.mf2OwH),
                                      leadingAccessory: {
                                          type: "guildTag",
                                          element: (0, l.jsx)(et.o9, {
                                              guildId: ep.id,
                                              guildTag: ep.profile.tag,
                                              guildBadge: ep.profile.badge ?? void 0,
                                              inline: !1,
                                          }),
                                      },
                                      icon: (0, l.jsx)(et.o9, {
                                          guildId: ep.id,
                                          guildBadge: ep.profile.badge,
                                          guildTag: ep.profile.tag,
                                          inline: !1,
                                      }),
                                      action: () => {
                                          var e;
                                          return (
                                              (e = ep.id),
                                              void (0, u.mM)(async () => {
                                                  let { default: i } = await Promise.all([
                                                      n.e(892912),
                                                      n.e(553489),
                                                      n.e(107033),
                                                      n.e(790516),
                                                      n.e(85053),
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
                              e_,
                              ew,
                              eG
                                  ? (0, l.jsx)(I.Dr, {
                                        id: "settings",
                                        label: w.intl.string(w.t["154/bL"]),
                                        icon: A.SettingsIcon,
                                        leadingAccessory: { type: "icon", icon: A.SettingsIcon },
                                        action: () => {
                                            ei.A.open(ep.id, (0, en.x)());
                                        },
                                    })
                                  : null,
                              eP
                                  ? (0, l.jsx)(I.Dr, {
                                        id: "insights",
                                        label: w.intl.string(w.t["0wWfUG"]),
                                        icon: x.AnalyticsIcon,
                                        leadingAccessory: { type: "icon", icon: x.AnalyticsIcon },
                                        action: () => ei.A.open(ep.id, eb.BEX.ANALYTICS),
                                    })
                                  : null,
                              eE
                                  ? (0, l.jsxs)(l.Fragment, {
                                        children: [
                                            (0, l.jsx)(I.Dr, {
                                                id: "create-channel",
                                                label: w.intl.string(w.t["fUYU+j"]),
                                                icon: h.CirclePlusIcon,
                                                leadingAccessory: { type: "icon", icon: h.CirclePlusIcon },
                                                action: () =>
                                                    (0, u.mM)(async () => {
                                                        let { default: e } = await Promise.all([
                                                            n.e(377476),
                                                            n.e(874899),
                                                            n.e(746309),
                                                            n.e(977581),
                                                            n.e(778799),
                                                            n.e(844780),
                                                            n.e(470068),
                                                            n.e(203589),
                                                            n.e(692513),
                                                            n.e(460773),
                                                            n.e(208018),
                                                            n.e(589916),
                                                            n.e(90085),
                                                            n.e(387530),
                                                            n.e(581292),
                                                            n.e(229292),
                                                            n.e(298107),
                                                            n.e(819193),
                                                            n.e(507775),
                                                            n.e(637038),
                                                            n.e(622962),
                                                            n.e(524521),
                                                            n.e(358608),
                                                            n.e(227418),
                                                        ]).then(n.bind(n, 98593));
                                                        return (i) =>
                                                            (0, l.jsx)(e, {
                                                                ...i,
                                                                channelType: eb.rbe.GUILD_TEXT,
                                                                guildId: ep.id,
                                                            });
                                                    }),
                                            }),
                                            (0, l.jsx)(I.Dr, {
                                                id: "create-category",
                                                label: w.intl.string(w.t["ISN+NM"]),
                                                icon: D.FolderPlusIcon,
                                                leadingAccessory: { type: "icon", icon: D.FolderPlusIcon },
                                                action: () =>
                                                    (0, u.mM)(async () => {
                                                        let { default: e } = await Promise.all([
                                                            n.e(377476),
                                                            n.e(874899),
                                                            n.e(746309),
                                                            n.e(977581),
                                                            n.e(778799),
                                                            n.e(844780),
                                                            n.e(470068),
                                                            n.e(203589),
                                                            n.e(692513),
                                                            n.e(460773),
                                                            n.e(208018),
                                                            n.e(589916),
                                                            n.e(90085),
                                                            n.e(387530),
                                                            n.e(581292),
                                                            n.e(229292),
                                                            n.e(298107),
                                                            n.e(819193),
                                                            n.e(507775),
                                                            n.e(637038),
                                                            n.e(622962),
                                                            n.e(524521),
                                                            n.e(358608),
                                                            n.e(227418),
                                                        ]).then(n.bind(n, 98593));
                                                        return (i) =>
                                                            (0, l.jsx)(e, {
                                                                ...i,
                                                                channelType: eb.rbe.GUILD_CATEGORY,
                                                                guildId: ep.id,
                                                            });
                                                    }),
                                            }),
                                        ],
                                    })
                                  : null,
                              eL,
                              ek,
                              eB,
                              eT,
                              eR,
                          ],
                      }),
                      (0, l.jsxs)(I.rX, {
                          children: [
                              eN,
                              (0, l.jsx)(I.Dr, {
                                  id: "notifications",
                                  label: w.intl.string(w.t.h850Ss),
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
                                              n.e(956814),
                                              n.e(694529),
                                              n.e(652748),
                                          ]).then(n.bind(n, 131527));
                                          return (i) => (0, l.jsx)(e, { ...i, guildId: ep.id });
                                      }),
                              }),
                              (0, l.jsx)(I.Dr, {
                                  id: "privacy",
                                  label: w.intl.string(w.t.BayiAo),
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
                                          return (i) => (0, l.jsx)(e, { ...i, guild: ep });
                                      }),
                              }),
                          ],
                      }),
                      (0, l.jsxs)(I.rX, {
                          children: [
                              eM,
                              (0, l.jsx)(I.sL, {
                                  id: "hide-muted-channels",
                                  label: w.intl.string(w.t.UwOLJO),
                                  leadingAccessory: { type: "icon", icon: j.EyeSlashIcon },
                                  checked: em,
                                  action: () => m.A.toggleCollapseGuild(ep.id),
                              }),
                          ],
                      }),
                      (0, l.jsxs)(I.rX, {
                          children: [
                              eF,
                              ev && ep.features.has(eb.GuildFeatures.COMMUNITY)
                                  ? (0, l.jsx)(I.Dr, {
                                        id: "report-raid",
                                        label: w.intl.string(w.t.cswId3),
                                        icon: p.ShieldIcon,
                                        leadingAccessory: { type: "icon", icon: p.ShieldIcon },
                                        color: "danger",
                                        action: () => (0, q.M)(ep.id),
                                    })
                                  : null,
                              eX,
                              eU
                                  ? null
                                  : (0, l.jsx)(I.Dr, {
                                        id: "leave",
                                        label: w.intl.string(w.t.J2TBi3),
                                        icon: y.DoorExitIcon,
                                        leadingAccessory: { type: "icon", icon: y.DoorExitIcon },
                                        color: "danger",
                                        action: eQ,
                                    }),
                          ],
                      }),
                      (0, l.jsx)(I.rX, { children: eV }),
                  ],
              });
});
