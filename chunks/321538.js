(n.d(t, {
    e0: () => eC,
    Oz: () => ey,
    Q_: () => eg,
    l9: () => eu,
    z6: () => eo,
    mA: () => W.m,
    QA: () => ed,
    zg: () => ef,
    q$: () => em,
    Zc: () => ea,
    Fy: () => eE,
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
    E = n(509434),
    C = n(157559),
    y = n(287912),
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
    M = n(695751),
    k = n.n(M),
    D = n(792620),
    R = n(146587),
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
            n.e(546547),
            n.e(102075),
            n.e(828178),
            n.e(505928),
            n.e(752657),
            n.e(747973),
            n.e(395919),
            n.e(885251),
            n.e(507763),
            n.e(913823),
            n.e(811310),
            n.e(857467),
            n.e(331549),
            n.e(430689),
            n.e(170653),
            n.e(885434),
            n.e(836863),
            n.e(454625),
            n.e(294067),
            n.e(159127),
            n.e(837687),
            n.e(26617),
            n.e(324761),
            n.e(159957),
            n.e(932606),
            n.e(927914),
            n.e(39038),
            n.e(271217),
            n.e(851135),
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
            n.e(546547),
            n.e(102075),
            n.e(828178),
            n.e(505928),
            n.e(885251),
            n.e(507763),
            n.e(196063),
            n.e(392028),
            n.e(124054),
            n.e(685611),
            n.e(918347),
            n.e(102247),
            n.e(689521),
            n.e(179301),
            n.e(237403),
            n.e(942305),
            n.e(305),
            n.e(424199),
            n.e(913823),
            n.e(721690),
            n.e(832817),
            n.e(149522),
            n.e(849616),
            n.e(811310),
            n.e(893928),
            n.e(416143),
            n.e(100611),
            n.e(720646),
            n.e(902055),
            n.e(844695),
            n.e(988077),
            n.e(232551),
            n.e(385078),
            n.e(561216),
            n.e(50015),
            n.e(692835),
            n.e(161275),
            n.e(287383),
            n.e(761253),
            n.e(829177),
            n.e(106943),
            n.e(631644),
            n.e(11237),
            n.e(123216),
            n.e(858164),
            n.e(422891),
            n.e(857467),
            n.e(977547),
            n.e(430689),
            n.e(885434),
            n.e(586127),
            n.e(894747),
            n.e(958428),
            n.e(470068),
            n.e(344502),
            n.e(836863),
            n.e(203589),
            n.e(444376),
            n.e(491793),
            n.e(214285),
            n.e(875842),
            n.e(454625),
            n.e(294067),
            n.e(159127),
            n.e(26617),
            n.e(86169),
            n.e(324761),
            n.e(175938),
            n.e(649520),
            n.e(932606),
            n.e(927914),
            n.e(39038),
            n.e(70008),
            n.e(851135),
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
            n.e(507763),
            n.e(540620),
            n.e(782208),
            n.e(913823),
            n.e(811310),
            n.e(857467),
            n.e(430689),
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
            n.e(927914),
            n.e(39038),
            n.e(672877),
            n.e(851135),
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
            n.e(507763),
            n.e(441783),
            n.e(811310),
            n.e(331549),
            n.e(836863),
            n.e(26617),
            n.e(324761),
            n.e(932606),
            n.e(39038),
            n.e(271217),
            n.e(851135),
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
            n.e(507763),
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
            n.e(851135),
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
            n.e(395919),
            n.e(505928),
            n.e(885251),
            n.e(507763),
            n.e(908790),
            n.e(332447),
            n.e(646284),
            n.e(811310),
            n.e(836863),
            n.e(77473),
            n.e(26617),
            n.e(324761),
            n.e(932606),
            n.e(39038),
            n.e(271217),
            n.e(851135),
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
        n.e(734818),
        n.e(936090),
        n.e(651585),
        n.e(955628),
        n.e(505928),
        n.e(752657),
        n.e(747973),
        n.e(36334),
        n.e(65078),
        n.e(507763),
        n.e(480889),
        n.e(171120),
        n.e(392868),
        n.e(811310),
        n.e(331549),
        n.e(592731),
        n.e(170653),
        n.e(398793),
        n.e(344502),
        n.e(53374),
        n.e(56021),
        n.e(599173),
        n.e(791154),
        n.e(613867),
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
    if ((0, D.K$)(t)) return void eE(t);
    if (Q.A.isQuestAccessSuspended && t.userStatus?.completedAt == null) return void er();
    c ||
        t.userStatus?.enrolledAt != null ||
        (0, H.Ic)(t) ||
        (Q.A.isEnrolling(t.id) ||
            (0, q.Oy)(t.id, { questContent: n, questContentCTA: j.Cy.ACCEPT_QUEST, sourceQuestContent: r }),
        el(t.id, r, a, d));
    let { muted: m, volume: f } = L.Ay.getState(),
        { enabled: p, variant: E } = O.Ig.getConfig({ location: F.rE.VIDEO_MODAL });
    m && p && E === O.sy.AUTO_UNMUTE && (L.Ay.getState().setMuted(!1), 0 === f && L.Ay.getState().setVolume(0.3));
    let C = performance.now();
    (0, u.mM)(
        async () => {
            let { default: e } = await eu();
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
            n.e(636527),
            n.e(974969),
            n.e(418646),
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
function eE(e) {
    (0, u.mM)(async () => {
        let { default: t } = await Promise.all([
            n.e(562255),
            n.e(241797),
            n.e(595429),
            n.e(370432),
            n.e(525989),
            n.e(746485),
        ]).then(n.bind(n, 518420));
        return (n) => (0, i.jsx)(t, { ...n, questId: e.id });
    });
}
async function eC(e, t) {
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
            C.A.show({ title: R.intl.string(R.t.R0RpRX), body: R.intl.string(R.t.OXD41D) });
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
              ? { icon: E.LinkExternalSmallIcon, iconPosition: "end" }
              : { icon: void 0, iconPosition: void 0 };
}
