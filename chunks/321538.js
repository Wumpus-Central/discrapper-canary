(n.d(t, {
    e0: () => ep,
    Oz: () => eE,
    Q_: () => eC,
    l9: () => ea,
    z6: () => er,
    mA: () => K.m,
    QA: () => el,
    zg: () => ed,
    q$: () => ec,
    Zc: () => es,
    Fy: () => ef,
    FS: () => ei,
    _x: () => X,
    hJ: () => ee,
    cf: () => Z,
    m6: () => en,
    gC: () => em,
    Df: () => J,
    Ky: () => et,
    rx: () => z,
    d5: () => eu,
    f7: () => W,
}),
    n(323874),
    n(14289),
    n(35956));
var i = n(477900);
n(582128);
var s = n(115560),
    r = n(323889),
    a = n(869733),
    o = n(80703);
n(876230);
var u = n(192308),
    l = n(892491),
    c = n(414499),
    d = n(687966),
    m = n(646270),
    f = n(847374),
    p = n(509434),
    E = n(157559),
    C = n(574332),
    y = n(438457),
    g = n(144779),
    h = n(494280),
    A = n(167189),
    S = n(780788),
    I = n(976860),
    _ = n(46653),
    v = n(299091),
    T = n(711014),
    b = n(129230),
    w = n(998218),
    x = n(877062),
    q = n(449010),
    N = n(122760),
    Q = n(506988),
    P = n(405670),
    L = n(914313),
    O = n(590202),
    j = n(851936),
    U = n(199510),
    M = n.n(U),
    k = n(792620),
    D = n(792996),
    R = n(977416),
    Y = n(574112),
    H = n(417404),
    V = n(814793),
    B = n(753386),
    G = n(798899),
    $ = n(577090),
    F = n(652215),
    K = n(216934);
async function W(e) {
    try {
        if (w.A.isDiscordUrl(e)) return !0;
        return await (async function (e) {
            try {
                let t = (0, S.br)(e);
                if (null == t || t.type !== A.I.INVITE) return !1;
                let n = v.A.getInvite(t.code);
                if (null == n) {
                    let { invite: e } = await C.Ay.resolveInvite(t.code, "Markdown Link");
                    n = e;
                }
                if (null == n) return !1;
                let i = T.Ay.getFlattenedGuildIds(),
                    s = n?.guild?.id;
                return null != s && i.includes(s);
            } catch (e) {
                return !1;
            }
        })(e);
    } catch (e) {
        return !1;
    }
}
function z(e) {
    let { quest: t, sourceQuestContent: s, questSeriesHero: r, location: a } = e;
    (0, u.mM)(async () => {
        let { default: e } = await Promise.all([
            n.e(730931),
            n.e(506933),
            n.e(86729),
            n.e(896691),
            n.e(447505),
            n.e(971156),
            n.e(260009),
            n.e(779367),
            n.e(552653),
            n.e(85427),
            n.e(66149),
            n.e(996969),
            n.e(281342),
            n.e(967850),
            n.e(545666),
            n.e(291329),
            n.e(64769),
            n.e(992956),
            n.e(880150),
            n.e(490743),
            n.e(44141),
            n.e(428643),
            n.e(398384),
            n.e(630290),
            n.e(107316),
            n.e(60002),
            n.e(189423),
            n.e(415695),
            n.e(188259),
            n.e(715867),
            n.e(249938),
            n.e(213922),
            n.e(476662),
            n.e(253044),
            n.e(311913),
            n.e(799075),
            n.e(501095),
            n.e(977306),
            n.e(589302),
            n.e(847980),
            n.e(957251),
            n.e(306637),
            n.e(678749),
            n.e(327545),
            n.e(163466),
            n.e(234017),
            n.e(933373),
            n.e(206303),
            n.e(201074),
            n.e(879641),
            n.e(390430),
            n.e(110425),
            n.e(990185),
            n.e(266201),
            n.e(752704),
            n.e(56606),
            n.e(520218),
            n.e(738015),
            n.e(629972),
            n.e(307318),
            n.e(40791),
            n.e(358404),
            n.e(315249),
            n.e(428197),
            n.e(546547),
            n.e(102075),
            n.e(828178),
            n.e(505928),
            n.e(752657),
            n.e(747973),
            n.e(395919),
            n.e(885251),
            n.e(206988),
            n.e(303932),
            n.e(759699),
            n.e(474172),
            n.e(363269),
            n.e(645499),
            n.e(282300),
            n.e(454048),
            n.e(257709),
            n.e(508702),
            n.e(188941),
            n.e(300699),
            n.e(543039),
            n.e(44561),
            n.e(253729),
            n.e(110116),
            n.e(234236),
            n.e(901555),
            n.e(976759),
            n.e(879315),
            n.e(776195),
            n.e(620506),
            n.e(827708),
            n.e(221825),
            n.e(143613),
            n.e(266900),
            n.e(948804),
            n.e(37085),
            n.e(930758),
            n.e(890027),
            n.e(638221),
            n.e(593600),
            n.e(463095),
            n.e(913823),
            n.e(707826),
            n.e(809915),
            n.e(190889),
            n.e(710911),
            n.e(851130),
            n.e(588940),
            n.e(672727),
            n.e(417286),
            n.e(511527),
            n.e(927211),
            n.e(82367),
            n.e(116670),
            n.e(757598),
            n.e(361626),
            n.e(646506),
            n.e(61129),
            n.e(445124),
            n.e(76428),
            n.e(27773),
            n.e(445421),
            n.e(783988),
            n.e(599141),
            n.e(133179),
            n.e(401827),
            n.e(832823),
            n.e(776750),
            n.e(302008),
            n.e(761935),
            n.e(763070),
            n.e(509177),
            n.e(811310),
            n.e(87306),
            n.e(502018),
            n.e(530943),
            n.e(441432),
            n.e(728633),
            n.e(173547),
            n.e(35403),
            n.e(628439),
            n.e(964320),
            n.e(913376),
            n.e(570506),
            n.e(539620),
            n.e(225990),
            n.e(466322),
            n.e(951811),
            n.e(151016),
            n.e(591591),
            n.e(910006),
            n.e(55348),
            n.e(401590),
            n.e(226475),
            n.e(243710),
            n.e(466354),
            n.e(76705),
            n.e(349460),
            n.e(489218),
            n.e(991991),
            n.e(123353),
            n.e(967288),
            n.e(593176),
            n.e(331549),
            n.e(165595),
            n.e(912875),
            n.e(494768),
            n.e(857467),
            n.e(885434),
            n.e(858514),
            n.e(344265),
            n.e(621624),
            n.e(489949),
            n.e(332470),
            n.e(170653),
            n.e(949954),
            n.e(177104),
            n.e(486309),
            n.e(695881),
            n.e(836863),
            n.e(637721),
            n.e(413875),
            n.e(456003),
            n.e(946165),
            n.e(288004),
            n.e(661008),
            n.e(231578),
            n.e(288705),
            n.e(454625),
            n.e(294067),
            n.e(159127),
            n.e(837687),
            n.e(26617),
            n.e(159957),
            n.e(324761),
            n.e(932606),
            n.e(39038),
            n.e(804786),
            n.e(271217),
            n.e(464967),
            n.e(212466),
            n.e(496341),
            n.e(536037),
            n.e(482205),
        ]).then(n.bind(n, 639852));
        return (n) => (0, i.jsx)(e, { ...n, initialQuest: t, sourceQuestContent: s, questSeriesHero: r, location: a });
    });
}
function X(e) {
    let { quest: t, sourceQuestContent: s } = e;
    (0, u.mM)(async () => {
        let { default: e } = await Promise.all([
            n.e(546547),
            n.e(102075),
            n.e(828178),
            n.e(505928),
            n.e(885251),
            n.e(206988),
            n.e(545666),
            n.e(121938),
            n.e(454048),
            n.e(257709),
            n.e(508702),
            n.e(44561),
            n.e(913823),
            n.e(811310),
            n.e(530943),
            n.e(466322),
            n.e(857467),
            n.e(885434),
            n.e(836863),
            n.e(689393),
            n.e(454625),
            n.e(294067),
            n.e(159127),
            n.e(363618),
            n.e(26617),
            n.e(324761),
            n.e(932606),
            n.e(39038),
            n.e(804786),
            n.e(672877),
            n.e(464967),
            n.e(394704),
            n.e(212466),
            n.e(631768),
        ]).then(n.bind(n, 968779));
        return (n) => (0, i.jsx)(e, { ...n, initialQuest: t, sourceQuestContent: s });
    });
}
function Z(e, t, s, r) {
    (0, u.mM)(async () => {
        let { default: a } = await Promise.all([
            n.e(505928),
            n.e(752657),
            n.e(747973),
            n.e(395919),
            n.e(885251),
            n.e(206988),
            n.e(454048),
            n.e(257709),
            n.e(811310),
            n.e(331549),
            n.e(836863),
            n.e(26617),
            n.e(324761),
            n.e(932606),
            n.e(39038),
            n.e(271217),
            n.e(464967),
            n.e(212466),
            n.e(496341),
            n.e(826747),
        ]).then(n.bind(n, 529398));
        return (n) => (0, i.jsx)(a, { ...n, initialQuest: e, location: t, sourceQuestContent: s, questSeriesHero: r });
    });
}
function J(e, t, s, r) {
    (0, u.mM)(async () => {
        let { default: a } = await Promise.all([
            n.e(450998),
            n.e(853564),
            n.e(145010),
            n.e(171206),
            n.e(395919),
            n.e(505928),
            n.e(885251),
            n.e(206988),
            n.e(454048),
            n.e(257709),
            n.e(811310),
            n.e(942724),
            n.e(836863),
            n.e(539319),
            n.e(26617),
            n.e(439480),
            n.e(324761),
            n.e(932606),
            n.e(39038),
            n.e(271217),
            n.e(941394),
            n.e(294653),
            n.e(464967),
            n.e(888205),
            n.e(254103),
            n.e(954180),
            n.e(212466),
            n.e(496341),
            n.e(280401),
        ]).then(n.bind(n, 459624));
        return (n) => (0, i.jsx)(a, { ...n, initialQuest: e, sourceQuestContent: s, questSeriesHero: r, location: t });
    });
}
function ee(e, t, s, r, a) {
    (0, u.mM)(async () => {
        let { default: o } = await Promise.all([
            n.e(629972),
            n.e(307318),
            n.e(395919),
            n.e(505928),
            n.e(885251),
            n.e(206988),
            n.e(454048),
            n.e(257709),
            n.e(332447),
            n.e(646284),
            n.e(300699),
            n.e(976759),
            n.e(776195),
            n.e(620506),
            n.e(221825),
            n.e(143613),
            n.e(930758),
            n.e(593600),
            n.e(707826),
            n.e(116670),
            n.e(811310),
            n.e(87306),
            n.e(836863),
            n.e(77473),
            n.e(26617),
            n.e(324761),
            n.e(932606),
            n.e(39038),
            n.e(271217),
            n.e(464967),
            n.e(212466),
            n.e(496341),
            n.e(190948),
        ]).then(n.bind(n, 651663));
        return (n) =>
            (0, i.jsx)(o, {
                ...n,
                initialQuest: e,
                sourceQuestContent: s,
                location: t,
                preview: r,
                questSeriesHero: a,
            });
    });
}
function et(e) {
    let { hero: t } = e,
        n = t.questSeries?.rewardQuest;
    if (null == n) return;
    let i = Q.uF.QUEST_HOME_HERO;
    (0, H.tU)(n.config)
        ? ee(n, i, i, !1, t)
        : (0, H.HG)(n.config)
          ? Z(n, i, i, t)
          : (0, H.ks)(n.config)
            ? J(n, i, i, t)
            : z({ quest: n, sourceQuestContent: i, questSeriesHero: t });
}
function en(e, t, s) {
    (0, u.mM)(async () => {
        let { default: r } = await Promise.all([n.e(26617), n.e(981169)]).then(n.bind(n, 124232));
        return (n) => (0, i.jsx)(r, { ...n, quest: e, location: t, sourceQuestContent: s });
    });
}
function ei() {
    (0, u.mM)(async () => {
        let { default: e } = await n.e(856086).then(n.bind(n, 700085));
        return (t) => (0, i.jsx)(e, { ...t });
    });
}
function es(e, t, s) {
    let { ctaContent: a } = t,
        o = (function (e) {
            switch (e.type) {
                case r.p.QUEST: {
                    let { gamePublisher: t, gameTitle: n } = e.quest.config.messages;
                    return {
                        adCreativeType: r.p.QUEST,
                        gamePublisher: t,
                        gameTitle: n,
                        cosponsorName: e.quest.config.cosponsorMetadata?.name,
                        isVideoQuest: (0, k.vv)(e.quest),
                    };
                }
                case r.p.BOUNTY:
                    return { adCreativeType: r.p.BOUNTY, gamePublisher: e.bounty.advertiserName };
                case r.p.PLAYABLE:
                    return { adCreativeType: r.p.PLAYABLE, gamePublisher: e.playable.advertiserName };
            }
        })(e);
    ((0, y.r)({
        type: g.F.CLICK_INTERNAL,
        ...(0, h.Yh)(e),
        questContentCTA: a,
        surfaceId: t.content,
        sourceQuestContent: t.sourceQuestContent,
        questContentPosition: t.position,
        impressionId: t.impressionId,
    }),
        (0, u.mM)(
            async () => {
                let { default: e } = await Promise.all([n.e(422750), n.e(24922), n.e(678050), n.e(100132)]).then(
                    n.bind(n, 348559),
                );
                return (n) => (0, i.jsx)(e, { ...n, ...o, questContent: t.content, returnRef: s });
            },
            {
                onCloseCallback: () => {
                    let e = s?.current;
                    if (null == e) return;
                    let t = 0;
                    requestAnimationFrame(function n() {
                        var i;
                        null == e ||
                            ((t += 1),
                            document.body.contains(e) &&
                                ((null != (i = document.activeElement) &&
                                    document.body.contains(i) &&
                                    null !=
                                        i.closest('[data-mana-component="modal"], [role="dialog"][tabindex="-1"]')) ||
                                    document.activeElement === e ||
                                    e.focus(),
                                (null != document.querySelector('[data-mana-component="modal"]') ||
                                    document.activeElement !== e) &&
                                    t < 90 &&
                                    requestAnimationFrame(n)));
                    });
                },
            },
        ));
}
function er(e) {
    let t,
        n = (0, j.L)({ quest: e });
    if (Math.random() > 0.01) return;
    let i =
        ((t = [
            {
                key: "NOT_INTERESTED",
                text: (0, k.vv)(e)
                    ? D.intl.string(D.t.wHRWkE)
                    : D.intl.formatToPlainString(D.t.AZRWVY, { entityName: e.config.messages.gameTitle }),
            },
            { key: "INVALUABLE", text: D.intl.string(D.t.ETU4Na) },
            { key: "TOO_LONG", text: D.intl.string(D.t.uRIIpD) },
            { key: "UNSURE_HOW", text: D.intl.string(D.t["5dxvxs"]) },
            { key: "OTHER", text: D.intl.string(D.t.RFasgu) },
        ]),
        {
            id: "1290718710658629658",
            title: D.intl.string(D.t.ugbhDS),
            subtitle: D.intl.string(D.t.FIYcpC),
            choices: M()(t.slice(0, 4)).concat(t[4]),
        });
    (n.log(`Showing survey ${i.id}`), (0, G.m)({ questId: e.id, survey: i }));
}
function ea() {
    return Promise.all([
        n.e(985768),
        n.e(476662),
        n.e(447505),
        n.e(188259),
        n.e(253044),
        n.e(311913),
        n.e(799075),
        n.e(734818),
        n.e(936090),
        n.e(651585),
        n.e(955628),
        n.e(505928),
        n.e(752657),
        n.e(747973),
        n.e(36334),
        n.e(65078),
        n.e(206988),
        n.e(974119),
        n.e(474172),
        n.e(363269),
        n.e(392868),
        n.e(454048),
        n.e(257709),
        n.e(110116),
        n.e(809915),
        n.e(710911),
        n.e(133179),
        n.e(811310),
        n.e(55348),
        n.e(489218),
        n.e(967288),
        n.e(331549),
        n.e(912875),
        n.e(170653),
        n.e(344502),
        n.e(146733),
        n.e(398793),
        n.e(592731),
        n.e(53374),
        n.e(56021),
        n.e(613867),
        n.e(791154),
        n.e(817852),
        n.e(614784),
        n.e(384498),
        n.e(271244),
        n.e(912773),
        n.e(138048),
        n.e(280371),
        n.e(26617),
        n.e(434691),
        n.e(324761),
        n.e(932606),
        n.e(39038),
        n.e(24914),
        n.e(285350),
        n.e(655602),
        n.e(260500),
        n.e(852701),
        n.e(263408),
        n.e(505453),
        n.e(182045),
        n.e(166631),
        n.e(708952),
    ]).then(n.bind(n, 491147));
}
function eo(e, t, n, i) {
    let s = P.Ay.getState().getVideoProgress(e);
    null != s &&
        s.timestampSec > 1 &&
        ((0, q.QG)(e),
        b.default.track(F.HAw.QUEST_VIDEO_ENROLLMENT_RETRY_ATTEMPTED, {
            quest_id: e,
            source_quest_content: (0, O.jO)(t),
            source_quest_content_cta: n,
            video_session_id: i,
        }));
}
function eu(e) {
    let {
        quest: t,
        questContent: n,
        sourceQuestContent: r,
        sourceQuestContentCTA: a,
        autoplay: o = !0,
        skipEnrollmentCheck: c = !1,
        videoSessionId: d = (0, s.A)(),
    } = e;
    if ((0, k.K$)(t)) return void ef(t);
    if (N.A.isQuestAccessSuspended && t.userStatus?.completedAt == null) return void ei();
    c ||
        t.userStatus?.enrolledAt != null ||
        (0, R.Ic)(t) ||
        (N.A.isEnrolling(t.id) ||
            (0, q.Oy)(t.id, { questContent: n, questContentCTA: O.Cy.ACCEPT_QUEST, sourceQuestContent: r }),
        eo(t.id, r, a, d));
    let { muted: m, volume: f } = P.Ay.getState(),
        { enabled: p, variant: E } = L.Ig.getConfig({ location: $.rE.VIDEO_MODAL });
    m && p && E === L.sy.AUTO_UNMUTE && (P.Ay.getState().setMuted(!1), 0 === f && P.Ay.getState().setVolume(0.3));
    let C = performance.now();
    (0, u.mM)(
        async () => {
            let { default: e } = await ea();
            return (n) =>
                (0, i.jsx)(e, {
                    ...n,
                    openStartClockTime: C,
                    questId: t.id,
                    autoplay: o,
                    videoSessionId: d,
                    sourceQuestContent: r,
                });
        },
        {
            modalKey: (0, B.cZ)(t.id),
            backdropStyle: l.F.IMMERSIVE,
            onCloseCallback: () => (0, B.vm)({ questId: t.id, sourceQuestContent: r, videoSessionId: d }),
        },
    );
}
function el(e) {
    let t = (function (e) {
            let t = platform.os?.family;
            if ("Android" === t || "iOS" === t) {
                let t = _.default.getFingerprint(),
                    n = (0, a.I_)(),
                    i = `${location.protocol}//${window.GLOBAL_ENV.WEBAPP_ENDPOINT}/quests/${e}`;
                return (0, a.Ay)(i, { utmSource: "quest", fingerprint: t, attemptId: n });
            }
            return "discord://";
        })(e),
        n = (0, a.X7)(t);
    (null != n &&
        b.default.track(F.HAw.DEEP_LINK_CLICKED, {
            fingerprint: (0, o.v)(n.fingerprint),
            attempt_id: n.attemptId,
            source: n.utmSource,
        }),
        x.A.launch(t, (t) => {
            t || (0, I.bG)({ pathname: F.BVt.QUEST_HOME, hash: e });
        }));
}
function ec(e) {
    let t = (function (e) {
            let t = platform.os?.family;
            if ("Android" === t || "iOS" === t) {
                let t = _.default.getFingerprint(),
                    n = (0, a.I_)(),
                    i = `${location.protocol}//${window.GLOBAL_ENV.WEBAPP_ENDPOINT}/quest-preview/${e}`;
                return (0, a.Ay)(i, { utmSource: "quest-preview", fingerprint: t, attemptId: n });
            }
            return "discord://";
        })(e),
        n = (0, a.X7)(t);
    (null != n &&
        b.default.track(F.HAw.DEEP_LINK_CLICKED, {
            fingerprint: (0, o.v)(n.fingerprint),
            attempt_id: n.attemptId,
            source: n.utmSource,
        }),
        x.A.launch(t, (t) => {
            t || (0, I.bG)({ pathname: F.BVt.QUEST_HOME, hash: e });
        }));
}
function ed(e) {
    let t = (function (e) {
            let t = platform.os?.family;
            if ("Android" !== t && "iOS" !== t) return "discord://";
            let n = new URLSearchParams();
            e.forEach((e) => n.append("ad_creative_ids", e));
            let i = _.default.getFingerprint(),
                s = (0, a.I_)(),
                r = `${location.protocol}//${window.GLOBAL_ENV.WEBAPP_ENDPOINT}/quest-home?${n.toString()}`;
            return (0, a.Ay)(r, { utmSource: "quest-home-preview", fingerprint: i, attemptId: s });
        })(e),
        n = (0, a.X7)(t);
    (null != n &&
        b.default.track(F.HAw.DEEP_LINK_CLICKED, {
            fingerprint: (0, o.v)(n.fingerprint),
            attempt_id: n.attemptId,
            source: n.utmSource,
        }),
        x.A.launch(t, (e) => {
            e || (0, I.bG)({ pathname: F.BVt.QUEST_HOME });
        }));
}
function em(e, t, s) {
    (0, u.mM)(async () => {
        let { default: r } = await Promise.all([
            n.e(572149),
            n.e(974969),
            n.e(454048),
            n.e(257709),
            n.e(540126),
            n.e(165595),
            n.e(545587),
            n.e(831145),
            n.e(662355),
            n.e(209518),
            n.e(59413),
            n.e(724637),
            n.e(671710),
            n.e(210034),
            n.e(862101),
        ]).then(n.bind(n, 50292));
        return (n) => (0, i.jsx)(r, { ...n, multiplier: e, orbMultiplierEligibility: t, ...s });
    });
}
function ef(e) {
    (0, u.mM)(async () => {
        let { default: t } = await Promise.all([
            n.e(72338),
            n.e(241797),
            n.e(595429),
            n.e(836233),
            n.e(525989),
            n.e(746485),
        ]).then(n.bind(n, 518420));
        return (n) => (0, i.jsx)(t, { ...n, questId: e.id });
    });
}
async function ep(e, t) {
    let n = await (0, q.Oy)(e.id, {
        questContent: t.questContent,
        questContentCTA: t.questContentCTA,
        sourceQuestContent: t.sourceQuestContent,
        questContentPosition: t.questContentPosition,
        questContentRowIndex: t.questContentRowIndex,
    });
    switch (n.type) {
        case q.WM.SUCCESS: {
            let i = (0, s.A)();
            (eo(e.id, t.sourceQuestContent, t.sourceQuestContentCTA, i),
                eu({
                    quest: { ...e, userStatus: n.userStatus },
                    videoSessionId: i,
                    questContent: t.questContent,
                    sourceQuestContent: t.sourceQuestContent,
                    sourceQuestContentCTA: t.sourceQuestContentCTA,
                }));
            break;
        }
        case q.WM.UNKNOWN_ERROR:
            E.A.show({ title: D.intl.string(D.t.R0RpRX), body: D.intl.string(D.t.OXD41D) });
        case q.WM.PREVIOUS_IN_FLIGHT_REQUEST:
    }
}
function eE(e) {
    if ((0, V.vA)(e))
        return e.config.features.includes($.Li.CLOUD_GAMING_ACTIVITY) ? c.CloudIcon : d.GameControllerIcon;
}
function eC(e) {
    let t = (0, Y.bg)(e);
    return (0, k.K$)(e)
        ? { icon: m.MobilePhoneIcon }
        : t.length > 0 && !(0, k.I6)(e)
          ? { icon: f.ChevronSmallDownIcon, iconPosition: "end" }
          : (0, k.no)(e)
            ? { icon: p.LinkExternalSmallIcon, iconPosition: "end" }
            : { icon: void 0, iconPosition: void 0 };
}
