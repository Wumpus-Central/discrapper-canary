(n.d(t, {
    e0: () => eE,
    Oz: () => ey,
    Q_: () => eg,
    l9: () => eu,
    z6: () => eo,
    mA: () => W.m,
    QA: () => ed,
    zg: () => ef,
    q$: () => em,
    Zc: () => ea,
    Fy: () => eC,
    FS: () => er,
    _x: () => J,
    Ne: () => Z,
    hJ: () => en,
    cf: () => ee,
    m6: () => es,
    gC: () => ep,
    Df: () => et,
    Ky: () => ei,
    rx: () => X,
    d5: () => ec,
    f7: () => z,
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
    c = n(664121),
    d = n(414499),
    m = n(687966),
    f = n(646270),
    p = n(847374),
    C = n(509434),
    E = n(157559),
    y = n(574332),
    g = n(438457),
    h = n(144779),
    A = n(494280),
    S = n(167189),
    I = n(780788),
    v = n(976860),
    _ = n(46653),
    T = n(299091),
    b = n(711014),
    w = n(129230),
    x = n(998218),
    N = n(877062),
    q = n(449010),
    Q = n(122760),
    P = n(506988),
    L = n(405670),
    O = n(914313),
    j = n(590202),
    U = n(851936),
    M = n(199510),
    k = n.n(M),
    D = n(792620),
    R = n(792996),
    H = n(977416),
    Y = n(574112),
    V = n(417404),
    B = n(814793),
    G = n(753386),
    $ = n(798899),
    F = n(577090),
    K = n(652215),
    W = n(216934);
async function z(e) {
    try {
        if (x.A.isDiscordUrl(e)) return !0;
        return await (async function (e) {
            try {
                let t = (0, I.br)(e);
                if (null == t || t.type !== S.I.INVITE) return !1;
                let n = T.A.getInvite(t.code);
                if (null == n) {
                    let { invite: e } = await y.Ay.resolveInvite(t.code, "Markdown Link");
                    n = e;
                }
                if (null == n) return !1;
                let i = b.Ay.getFlattenedGuildIds(),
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
function X(e) {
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
            n.e(695683),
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
            n.e(901555),
            n.e(253729),
            n.e(110116),
            n.e(234236),
            n.e(620506),
            n.e(827708),
            n.e(266900),
            n.e(976759),
            n.e(879315),
            n.e(776195),
            n.e(221825),
            n.e(143613),
            n.e(948804),
            n.e(37085),
            n.e(930758),
            n.e(890027),
            n.e(638221),
            n.e(593600),
            n.e(463095),
            n.e(913823),
            n.e(588940),
            n.e(707826),
            n.e(417286),
            n.e(809915),
            n.e(511527),
            n.e(190889),
            n.e(851130),
            n.e(672727),
            n.e(599141),
            n.e(763070),
            n.e(927211),
            n.e(82367),
            n.e(116670),
            n.e(87306),
            n.e(757598),
            n.e(361626),
            n.e(646506),
            n.e(530943),
            n.e(61129),
            n.e(445124),
            n.e(76428),
            n.e(27773),
            n.e(445421),
            n.e(783988),
            n.e(133179),
            n.e(401827),
            n.e(832823),
            n.e(776750),
            n.e(302008),
            n.e(761935),
            n.e(466322),
            n.e(509177),
            n.e(811310),
            n.e(502018),
            n.e(441432),
            n.e(728633),
            n.e(173547),
            n.e(35403),
            n.e(628439),
            n.e(964320),
            n.e(226475),
            n.e(913376),
            n.e(570506),
            n.e(539620),
            n.e(225990),
            n.e(951811),
            n.e(151016),
            n.e(351588),
            n.e(910006),
            n.e(123353),
            n.e(401590),
            n.e(243710),
            n.e(466354),
            n.e(76705),
            n.e(349460),
            n.e(489218),
            n.e(991991),
            n.e(55348),
            n.e(165595),
            n.e(967288),
            n.e(593176),
            n.e(912875),
            n.e(494768),
            n.e(857467),
            n.e(331549),
            n.e(858514),
            n.e(885434),
            n.e(486309),
            n.e(344265),
            n.e(621624),
            n.e(489949),
            n.e(332470),
            n.e(949954),
            n.e(177104),
            n.e(695881),
            n.e(836863),
            n.e(637721),
            n.e(413875),
            n.e(170653),
            n.e(285593),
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
            n.e(324761),
            n.e(159957),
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
function Z(e) {
    let { quest: t, sourceQuestContent: s } = e;
    (0, u.mM)(async () => {
        let { default: e } = await Promise.all([
            n.e(506933),
            n.e(546547),
            n.e(102075),
            n.e(828178),
            n.e(505928),
            n.e(885251),
            n.e(695683),
            n.e(545666),
            n.e(289151),
            n.e(918347),
            n.e(102247),
            n.e(552653),
            n.e(689521),
            n.e(179301),
            n.e(196063),
            n.e(392028),
            n.e(124054),
            n.e(831854),
            n.e(234017),
            n.e(942305),
            n.e(305),
            n.e(424199),
            n.e(645499),
            n.e(454048),
            n.e(257709),
            n.e(508702),
            n.e(543039),
            n.e(44561),
            n.e(901555),
            n.e(620506),
            n.e(827708),
            n.e(266900),
            n.e(913823),
            n.e(588940),
            n.e(417286),
            n.e(511527),
            n.e(599141),
            n.e(763070),
            n.e(87306),
            n.e(530943),
            n.e(466322),
            n.e(811310),
            n.e(721690),
            n.e(226475),
            n.e(123353),
            n.e(832817),
            n.e(50015),
            n.e(893928),
            n.e(480156),
            n.e(165595),
            n.e(416143),
            n.e(844695),
            n.e(631644),
            n.e(123216),
            n.e(594692),
            n.e(161275),
            n.e(761253),
            n.e(988077),
            n.e(232551),
            n.e(857467),
            n.e(561216),
            n.e(692835),
            n.e(858514),
            n.e(829177),
            n.e(858164),
            n.e(106943),
            n.e(348674),
            n.e(885434),
            n.e(526595),
            n.e(486309),
            n.e(586127),
            n.e(977547),
            n.e(786751),
            n.e(422891),
            n.e(344502),
            n.e(836863),
            n.e(958428),
            n.e(470068),
            n.e(894747),
            n.e(203589),
            n.e(491793),
            n.e(454625),
            n.e(444376),
            n.e(214285),
            n.e(875842),
            n.e(294067),
            n.e(159127),
            n.e(26617),
            n.e(649520),
            n.e(324761),
            n.e(175938),
            n.e(932606),
            n.e(39038),
            n.e(804786),
            n.e(70008),
            n.e(464967),
            n.e(212466),
            n.e(563108),
            n.e(720282),
        ]).then(n.bind(n, 850593));
        return (n) => (0, i.jsx)(e, { ...n, initialQuest: t, sourceQuestContent: s });
    });
}
function J(e) {
    let { quest: t, sourceQuestContent: s } = e;
    (0, u.mM)(async () => {
        let { default: e } = await Promise.all([
            n.e(546547),
            n.e(102075),
            n.e(828178),
            n.e(505928),
            n.e(885251),
            n.e(695683),
            n.e(545666),
            n.e(289151),
            n.e(540620),
            n.e(782208),
            n.e(454048),
            n.e(257709),
            n.e(508702),
            n.e(44561),
            n.e(913823),
            n.e(530943),
            n.e(466322),
            n.e(811310),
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
            n.e(563108),
            n.e(391650),
        ]).then(n.bind(n, 161401));
        return (n) => (0, i.jsx)(e, { ...n, initialQuest: t, sourceQuestContent: s });
    });
}
function ee(e, t, s, r) {
    (0, u.mM)(async () => {
        let { default: a } = await Promise.all([
            n.e(505928),
            n.e(752657),
            n.e(747973),
            n.e(395919),
            n.e(885251),
            n.e(695683),
            n.e(441783),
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
function et(e, t, s, r) {
    (0, u.mM)(async () => {
        let { default: a } = await Promise.all([
            n.e(450998),
            n.e(853564),
            n.e(145010),
            n.e(171206),
            n.e(395919),
            n.e(505928),
            n.e(885251),
            n.e(695683),
            n.e(454048),
            n.e(257709),
            n.e(811310),
            n.e(942724),
            n.e(836863),
            n.e(539319),
            n.e(26617),
            n.e(324761),
            n.e(439480),
            n.e(932606),
            n.e(39038),
            n.e(271217),
            n.e(941394),
            n.e(294653),
            n.e(464967),
            n.e(888205),
            n.e(954180),
            n.e(212466),
            n.e(496341),
            n.e(280401),
        ]).then(n.bind(n, 459624));
        return (n) => (0, i.jsx)(a, { ...n, initialQuest: e, sourceQuestContent: s, questSeriesHero: r, location: t });
    });
}
function en(e, t, s, r, a) {
    (0, u.mM)(async () => {
        let { default: o } = await Promise.all([
            n.e(629972),
            n.e(307318),
            n.e(395919),
            n.e(505928),
            n.e(885251),
            n.e(695683),
            n.e(908790),
            n.e(454048),
            n.e(257709),
            n.e(332447),
            n.e(646284),
            n.e(300699),
            n.e(620506),
            n.e(976759),
            n.e(776195),
            n.e(221825),
            n.e(143613),
            n.e(930758),
            n.e(593600),
            n.e(707826),
            n.e(116670),
            n.e(87306),
            n.e(811310),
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
function ei(e) {
    let { hero: t } = e,
        n = t.questSeries?.rewardQuest;
    if (null == n) return;
    let i = P.uF.QUEST_HOME_HERO;
    (0, V.tU)(n.config)
        ? en(n, i, i, !1, t)
        : (0, V.HG)(n.config)
          ? ee(n, i, i, t)
          : (0, V.ks)(n.config)
            ? et(n, i, i, t)
            : X({ quest: n, sourceQuestContent: i, questSeriesHero: t });
}
function es(e, t, s) {
    (0, u.mM)(async () => {
        let { default: r } = await Promise.all([n.e(26617), n.e(981169)]).then(n.bind(n, 124232));
        return (n) => (0, i.jsx)(r, { ...n, quest: e, location: t, sourceQuestContent: s });
    });
}
function er() {
    (0, u.mM)(async () => {
        let { default: e } = await n.e(856086).then(n.bind(n, 700085));
        return (t) => (0, i.jsx)(e, { ...t });
    });
}
function ea(e, t, s) {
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
                        isVideoQuest: (0, D.vv)(e.quest),
                    };
                }
                case r.p.BOUNTY:
                    return { adCreativeType: r.p.BOUNTY, gamePublisher: e.bounty.advertiserName };
                case r.p.PLAYABLE:
                    return { adCreativeType: r.p.PLAYABLE, gamePublisher: e.playable.advertiserName };
            }
        })(e);
    ((0, g.r)({
        type: h.F.CLICK_INTERNAL,
        ...(0, A.Yh)(e),
        questContentCTA: a,
        surfaceId: t.content,
        sourceQuestContent: t.sourceQuestContent,
        questContentPosition: t.position,
        impressionId: t.impressionId,
    }),
        (0, u.mM)(
            async () => {
                let { default: e } = await Promise.all([n.e(422750), n.e(24922), n.e(100132)]).then(n.bind(n, 348559));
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
function eo(e) {
    let t,
        n = (0, U.L)({ quest: e });
    if (Math.random() > 0.01) return;
    let i =
        ((t = [
            {
                key: "NOT_INTERESTED",
                text: (0, D.vv)(e)
                    ? R.intl.string(R.t.wHRWkE)
                    : R.intl.formatToPlainString(R.t.AZRWVY, { entityName: e.config.messages.gameTitle }),
            },
            { key: "INVALUABLE", text: R.intl.string(R.t.ETU4Na) },
            { key: "TOO_LONG", text: R.intl.string(R.t.uRIIpD) },
            { key: "UNSURE_HOW", text: R.intl.string(R.t["5dxvxs"]) },
            { key: "OTHER", text: R.intl.string(R.t.RFasgu) },
        ]),
        {
            id: "1290718710658629658",
            title: R.intl.string(R.t.ugbhDS),
            subtitle: R.intl.string(R.t.FIYcpC),
            choices: k()(t.slice(0, 4)).concat(t[4]),
        });
    (n.log(`Showing survey ${i.id}`), (0, $.m)({ questId: e.id, survey: i }));
}
function eu() {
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
        n.e(695683),
        n.e(974119),
        n.e(474172),
        n.e(363269),
        n.e(392868),
        n.e(454048),
        n.e(257709),
        n.e(110116),
        n.e(809915),
        n.e(133179),
        n.e(811310),
        n.e(489218),
        n.e(55348),
        n.e(967288),
        n.e(912875),
        n.e(331549),
        n.e(344502),
        n.e(170653),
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
        n.e(324761),
        n.e(434691),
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
function el(e, t, n, i) {
    let s = L.Ay.getState().getVideoProgress(e);
    null != s &&
        s.timestampSec > 1 &&
        ((0, q.QG)(e),
        w.default.track(K.HAw.QUEST_VIDEO_ENROLLMENT_RETRY_ATTEMPTED, {
            quest_id: e,
            source_quest_content: (0, j.jO)(t),
            source_quest_content_cta: n,
            video_session_id: i,
        }));
}
function ec(e) {
    let {
        quest: t,
        questContent: n,
        sourceQuestContent: r,
        sourceQuestContentCTA: a,
        autoplay: o = !0,
        skipEnrollmentCheck: c = !1,
        videoSessionId: d = (0, s.A)(),
    } = e;
    if ((0, D.K$)(t)) return void eC(t);
    if (Q.A.isQuestAccessSuspended && t.userStatus?.completedAt == null) return void er();
    c ||
        t.userStatus?.enrolledAt != null ||
        (0, H.Ic)(t) ||
        (Q.A.isEnrolling(t.id) ||
            (0, q.Oy)(t.id, { questContent: n, questContentCTA: j.Cy.ACCEPT_QUEST, sourceQuestContent: r }),
        el(t.id, r, a, d));
    let { muted: m, volume: f } = L.Ay.getState(),
        { enabled: p, variant: C } = O.Ig.getConfig({ location: F.rE.VIDEO_MODAL });
    m && p && C === O.sy.AUTO_UNMUTE && (L.Ay.getState().setMuted(!1), 0 === f && L.Ay.getState().setVolume(0.3));
    let E = performance.now();
    (0, u.mM)(
        async () => {
            let { default: e } = await eu();
            return (n) =>
                (0, i.jsx)(e, {
                    ...n,
                    openStartClockTime: E,
                    questId: t.id,
                    autoplay: o,
                    videoSessionId: d,
                    sourceQuestContent: r,
                });
        },
        {
            modalKey: (0, G.cZ)(t.id),
            backdropStyle: l.F.IMMERSIVE,
            onCloseCallback: () => (0, G.vm)({ questId: t.id, sourceQuestContent: r, videoSessionId: d }),
        },
    );
}
function ed(e) {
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
        w.default.track(K.HAw.DEEP_LINK_CLICKED, {
            fingerprint: (0, o.v)(n.fingerprint),
            attempt_id: n.attemptId,
            source: n.utmSource,
        }),
        N.A.launch(t, (t) => {
            t || (0, v.bG)({ pathname: K.BVt.QUEST_HOME, hash: e });
        }));
}
function em(e) {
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
        w.default.track(K.HAw.DEEP_LINK_CLICKED, {
            fingerprint: (0, o.v)(n.fingerprint),
            attempt_id: n.attemptId,
            source: n.utmSource,
        }),
        N.A.launch(t, (t) => {
            t || (0, v.bG)({ pathname: K.BVt.QUEST_HOME, hash: e });
        }));
}
function ef(e) {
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
        w.default.track(K.HAw.DEEP_LINK_CLICKED, {
            fingerprint: (0, o.v)(n.fingerprint),
            attempt_id: n.attemptId,
            source: n.utmSource,
        }),
        N.A.launch(t, (e) => {
            e || (0, v.bG)({ pathname: K.BVt.QUEST_HOME });
        }));
}
function ep(e, t, s) {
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
function eC(e) {
    (0, u.mM)(async () => {
        let { default: t } = await Promise.all([
            n.e(72338),
            n.e(241797),
            n.e(595429),
            n.e(370432),
            n.e(525989),
            n.e(746485),
        ]).then(n.bind(n, 518420));
        return (n) => (0, i.jsx)(t, { ...n, questId: e.id });
    });
}
async function eE(e, t) {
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
            (el(e.id, t.sourceQuestContent, t.sourceQuestContentCTA, i),
                ec({
                    quest: { ...e, userStatus: n.userStatus },
                    videoSessionId: i,
                    questContent: t.questContent,
                    sourceQuestContent: t.sourceQuestContent,
                    sourceQuestContentCTA: t.sourceQuestContentCTA,
                }));
            break;
        }
        case q.WM.UNKNOWN_ERROR:
            E.A.show({ title: R.intl.string(R.t.R0RpRX), body: R.intl.string(R.t.OXD41D) });
        case q.WM.PREVIOUS_IN_FLIGHT_REQUEST:
    }
}
function ey(e) {
    return (0, D.Hi)(e)
        ? c.ServerIcon
        : (0, B.vA)(e)
          ? e.config.features.includes(F.Li.CLOUD_GAMING_ACTIVITY)
              ? d.CloudIcon
              : m.GameControllerIcon
          : void 0;
}
function eg(e) {
    let t = (0, Y.bg)(e);
    return (0, D.Hi)(e)
        ? { icon: c.ServerIcon }
        : (0, D.K$)(e)
          ? { icon: f.MobilePhoneIcon }
          : t.length > 0 && !(0, D.I6)(e)
            ? { icon: p.ChevronSmallDownIcon, iconPosition: "end" }
            : (0, D.no)(e)
              ? { icon: C.LinkExternalSmallIcon, iconPosition: "end" }
              : { icon: void 0, iconPosition: void 0 };
}
