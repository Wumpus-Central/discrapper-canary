n.d(t, { default: () => E });
var i = n(477900),
    l = n(582128),
    a = n(522579),
    d = n(855986),
    r = n(477782),
    s = n(192308),
    o = n(165862),
    u = n(157559),
    c = n(442433),
    b = n(847767),
    g = n(358367),
    f = n(793574),
    p = n(50268),
    h = n(576705),
    m = n(723702),
    A = n(253400),
    w = n(102597),
    x = n(688810),
    j = n(915089),
    y = n(287809),
    C = n(448645),
    D = n(458976);
n(980504);
var U = n(792996),
    k = n(652215);
let E = (0, g.A)(
    (0, b.A)(
        function (e) {
            let { soundGuild: t, sound: b, activeCallGuildId: g, onSelect: f } = e,
                k = (function (e, t) {
                    let { canManageGuildExpressions: a } = (0, d.cf)(
                            [h.A],
                            () => (null == t ? { canManageGuildExpressions: !1 } : h.A.getGuildPermissionProps(t)),
                            [t],
                        ),
                        o = l.useCallback(() => {
                            if (t?.id == null) return null;
                            (0, s.mM)(async () => {
                                let { default: l } = await Promise.all([
                                    n.e(860350),
                                    n.e(207998),
                                    n.e(720210),
                                    n.e(813057),
                                    n.e(991625),
                                    n.e(230029),
                                    n.e(891089),
                                    n.e(728925),
                                    n.e(569603),
                                    n.e(174554),
                                    n.e(196063),
                                    n.e(392028),
                                    n.e(124054),
                                    n.e(441674),
                                    n.e(152862),
                                    n.e(357900),
                                    n.e(148729),
                                    n.e(650195),
                                    n.e(401317),
                                    n.e(778082),
                                    n.e(311580),
                                    n.e(67702),
                                    n.e(662387),
                                    n.e(31544),
                                    n.e(307318),
                                    n.e(334168),
                                    n.e(688911),
                                    n.e(192985),
                                    n.e(271494),
                                    n.e(325619),
                                    n.e(423962),
                                    n.e(699733),
                                    n.e(570385),
                                    n.e(401295),
                                    n.e(775417),
                                    n.e(253255),
                                    n.e(424199),
                                    n.e(596104),
                                    n.e(342551),
                                    n.e(615643),
                                    n.e(454048),
                                    n.e(257709),
                                    n.e(300699),
                                    n.e(264236),
                                    n.e(976759),
                                    n.e(620506),
                                    n.e(221825),
                                    n.e(143613),
                                    n.e(930758),
                                    n.e(901555),
                                    n.e(593600),
                                    n.e(707826),
                                    n.e(588940),
                                    n.e(417286),
                                    n.e(116670),
                                    n.e(599141),
                                    n.e(776750),
                                    n.e(87306),
                                    n.e(35403),
                                    n.e(721690),
                                    n.e(374003),
                                    n.e(849616),
                                    n.e(832817),
                                    n.e(50015),
                                    n.e(893928),
                                    n.e(416143),
                                    n.e(390814),
                                    n.e(844695),
                                    n.e(631644),
                                    n.e(594692),
                                    n.e(988077),
                                    n.e(232551),
                                    n.e(308555),
                                    n.e(561216),
                                    n.e(692835),
                                    n.e(943657),
                                    n.e(829177),
                                    n.e(106943),
                                    n.e(348674),
                                    n.e(526595),
                                    n.e(786751),
                                    n.e(121435),
                                    n.e(332470),
                                    n.e(422891),
                                    n.e(790244),
                                    n.e(592731),
                                    n.e(723794),
                                    n.e(894747),
                                    n.e(170653),
                                    n.e(810034),
                                    n.e(240511),
                                    n.e(718573),
                                    n.e(346102),
                                    n.e(377766),
                                    n.e(545587),
                                    n.e(376883),
                                    n.e(647211),
                                    n.e(799657),
                                    n.e(817852),
                                    n.e(996218),
                                    n.e(509793),
                                    n.e(831145),
                                    n.e(187856),
                                    n.e(220507),
                                    n.e(960286),
                                    n.e(67510),
                                    n.e(472627),
                                    n.e(837811),
                                    n.e(488990),
                                    n.e(955187),
                                    n.e(73500),
                                    n.e(662355),
                                    n.e(565065),
                                    n.e(464242),
                                    n.e(88160),
                                    n.e(209518),
                                    n.e(952577),
                                    n.e(18832),
                                    n.e(848625),
                                    n.e(883952),
                                    n.e(220287),
                                    n.e(66580),
                                    n.e(808979),
                                    n.e(280559),
                                    n.e(420643),
                                    n.e(974049),
                                    n.e(4328),
                                    n.e(1795),
                                    n.e(68027),
                                ]).then(n.bind(n, 122998));
                                return (n) => (0, i.jsx)(l, { ...n, existingSound: e, guildId: t.id });
                            });
                        }, [t, e]);
                    return a
                        ? (0, i.jsx)(
                              r.Dr,
                              { id: "edit-soundboard-sound", label: U.intl.string(U.t.ponZcG), action: o },
                              "edit-soundboard-sound",
                          )
                        : null;
                })(b, t),
                E = (function (e) {
                    let { soundId: t } = e,
                        n = l.useCallback(async () => {
                            try {
                                let e = (0, w.A)(t),
                                    n = await fetch(e),
                                    i = await n.blob(),
                                    l = (function (e) {
                                        switch (e.type) {
                                            case "audio/mpeg":
                                            case "audio/mpeg3":
                                                return "mp3";
                                            case "audio/ogg":
                                                return "ogg";
                                            default:
                                                throw Error("unable to determine file type");
                                        }
                                    })(i),
                                    d = `${t}.${l}`;
                                m.isPlatformEmbedded ? await A.Ay.saveFile(e, d) : (0, a.saveAs)(i, d);
                            } catch (e) {
                                u.A.show({
                                    title: U.intl.string(U.t.mK3tDH),
                                    body: U.intl.string(U.t.jLlfDN),
                                    confirmText: U.intl.string(U.t.BddRzS),
                                });
                            }
                        }, [t]);
                    return "0" === e.guildId
                        ? null
                        : (0, i.jsx)(
                              r.Dr,
                              { id: "download-soundboard-sound", label: U.intl.string(U.t["/fzLLK"]), action: n },
                              "download-soundboard-sound",
                          );
                })(b),
                N = (function (e, t) {
                    let { analyticsLocations: n } = (0, x.Ay)(),
                        l = (0, d.bG)([y.default], () => y.default.getCurrentUser()),
                        a = (0, j.GV)(),
                        s = (0, j.GV)();
                    return null != t && C.Ay.canUseCustomCallSounds(l)
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(r.Dr, {
                                      id: a,
                                      label: U.intl.string(U.t.p2hUt7),
                                      action: () => (0, D.un)(t, e, n),
                                  }),
                                  (0, i.jsx)(r.Dr, {
                                      id: s,
                                      label: U.intl.string(U.t["/yA6Qd"]),
                                      action: () => (0, D.un)("0", e, n),
                                  }),
                              ],
                          })
                        : null;
                })(b, g),
                T = (0, p.A)({ id: b.soundId, label: U.intl.string(U.t.HJikXp) });
            return (0, i.jsx)(o.W, {
                "data-menu-migrated": !0,
                navId: "sound-button-context",
                onClose: c.Z_,
                "aria-label": U.intl.string(U.t.liqwPJ),
                onSelect: f,
                children: (0, i.jsxs)(r.rX, { children: [k, N, E, T] }),
            });
        },
        { object: k.ZSU.CONTEXT_MENU },
    ),
    [f.A.CONTEXT_MENU, f.A.SOUNDBOARD_BUTTON],
);
