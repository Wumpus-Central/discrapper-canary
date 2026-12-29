(t.r(n), t.d(n, { default: () => k }));
var a = t(477900),
    l = t(582128),
    r = t(855986),
    u = t(214947),
    i = t(73153),
    s = t(189252),
    c = t(994500),
    d = t(954040),
    o = t(119173),
    I = t(308368),
    E = t(308528),
    h = t(442433),
    N = t(273626),
    _ = t(492366),
    C = t(597798),
    f = t(428249),
    T = t(67103),
    p = t(100663),
    A = t(734057),
    R = t(652215),
    y = t(381941),
    g = t(146587),
    b = t(636437);
function O(e) {
    let { onOpen: n, onClose: r, children: u, popoutPosition: i, popoutAlign: s } = e,
        [c, O] = l.useState(!1),
        k = l.useRef(null),
        P = l.useCallback(() => {
            (O(!1), r?.());
        }, [r]),
        { handlePrimaryAction: S, handleContextMenu: v } = {
            handlePrimaryAction: l.useCallback(
                (e) => {
                    switch (e.type) {
                        case T.c.OPEN_DIRECT_MESSAGE:
                            if (null == e.userId) return;
                            (async () => {
                                try {
                                    let n = await E.default.getOrEnsurePrivateChannel(e.userId);
                                    C.default.selectPrivateChannel(n);
                                } catch {}
                            })();
                            break;
                        case T.c.OPEN_TEXT_CHAT_CHANNEL:
                            if (null == e.channelId) return;
                            null != e.guildId
                                ? C.default.selectChannel({ guildId: e.guildId, channelId: e.channelId })
                                : C.default.selectPrivateChannel(e.channelId);
                            break;
                        case T.c.CONNECT_VOICE_CHANNEL:
                            if (null == e.channelId) return;
                            C.default.selectVoiceChannel(e.channelId);
                            break;
                        case T.c.DISCONNECT_VOICE_CHANNEL:
                            C.default.disconnect();
                            break;
                        case T.c.ACCEPT_FRIEND_REQUEST:
                            if (null == e.userId) return;
                            _.A.addRelationship({ userId: e.userId, context: { location: "friends-popout" } });
                            break;
                        case T.c.DECLINE_FRIEND_REQUEST:
                            if (null == e.userId) return;
                            _.A.removeRelationship(e.userId, { location: "friends-popout" });
                            break;
                        case T.c.CANCEL_FRIEND_REQUEST:
                            if (null == e.userId) return;
                            _.A.cancelFriendRequest(e.userId, { location: "friends-popout" });
                            break;
                        case T.c.SEND_FRIEND_REQUEST:
                            if (null == e.userId) return;
                            _.A.addRelationship({ userId: e.userId, context: { location: "friends-popout" } });
                            break;
                        case T.c.OPEN_FRIEND_MODAL:
                            if (null == e.userId) return;
                            ((0, p.openUserProfileModal)({
                                userId: e.userId,
                                guildId: e.guildId ?? void 0,
                                channelId: e.channelId,
                                appContext: R.BRT.APP,
                            }),
                                P());
                            break;
                        case T.c.SEND_ACTIVITY_INVITE:
                            if (null == e.userId || null == e.activity) return;
                            I.A.sendActivityInviteUser({
                                type: R.xL.JOIN,
                                userId: e.userId,
                                activity: e.activity,
                                location: R.ThZ.USER_ACTIVITY_ACTIONS,
                            });
                            break;
                        case T.c.JOIN:
                            if (null == e.userId || null == e.activity) return;
                            N.A.join({
                                userId: e.userId,
                                sessionId: e.activity.session_id,
                                applicationId: e.activity.application_id,
                                channelId: null,
                                messageId: null,
                                source: R.ThZ.USER_ACTIVITY_ACTIONS,
                            });
                            break;
                        case T.c.ASK_TO_JOIN:
                            if (null == e.userId || null == e.activity) return;
                            I.A.sendActivityInviteUser({
                                type: R.xL.JOIN_REQUEST,
                                userId: e.userId,
                                activity: e.activity,
                                location: R.ThZ.USER_ACTIVITY_ACTIONS,
                            });
                            break;
                        case T.c.SEND_GAME_INVITE_MESSAGE: {
                            if (null == e.userId || null == e.gameEntry) return;
                            let n = e.gameEntry,
                                t = e.userId;
                            (async () => {
                                try {
                                    let e = await E.default.getOrEnsurePrivateChannel(t);
                                    C.default.selectPrivateChannel(e);
                                    let a = A.A.getChannel(e);
                                    if (null == a) return;
                                    !0 === n.extra.fake_inventory_item
                                        ? await (0, f.J)({
                                              channel: a,
                                              content: g.intl.formatToPlainString(g.t.UVBA9g, {
                                                  gameName: n.extra.game_name,
                                              }),
                                              whenReady: !0,
                                              doNotNotifyOnError: !1,
                                              location: y.Hx.CONTENT_INVENTORY_MEMBERLIST,
                                          })
                                        : await (0, f.d)({
                                              channel: a,
                                              content: g.intl.string(g.t.DwAcMz),
                                              entry: n,
                                              whenReady: !0,
                                              doNotNotifyOnError: !1,
                                              location: y.Hx.CONTENT_INVENTORY_MEMBERLIST,
                                          });
                                } catch {}
                            })();
                            break;
                        }
                        case T.c.SEARCH_FRIENDS:
                        case T.c.USER_CONTEXT_MENU:
                        case T.c.OPEN_SETTINGS_MODAL:
                        case T.c.TAB_CHANGE:
                            break;
                        default:
                            e.type;
                    }
                },
                [P],
            ),
            handleContextMenu: l.useCallback((e) => {
                switch (e.type) {
                    case T.K.FRIEND_ROW:
                        if (null == e.user) return;
                        (0, h.L3)(
                            e.event,
                            async () => {
                                let { default: n } = await Promise.all([
                                    t.e(790484),
                                    t.e(463317),
                                    t.e(399082),
                                    t.e(869316),
                                    t.e(723625),
                                    t.e(893190),
                                    t.e(776273),
                                    t.e(189673),
                                    t.e(797558),
                                    t.e(576432),
                                    t.e(229787),
                                    t.e(451162),
                                    t.e(576665),
                                    t.e(624198),
                                    t.e(417048),
                                    t.e(532418),
                                ]).then(t.bind(t, 668569));
                                return (t) => (0, a.jsx)(n, { ...t, user: e.user, appContext: R.BRT.APP });
                            },
                            { context: R.BRT.APP },
                        );
                        break;
                    case T.K.FRIEND_GROUP:
                        if (null == e.groupId || null == e.groupName) return;
                        (0, h.L3)(e.event, async () => {
                            let { default: n } = await t.e(297717).then(t.bind(t, 607956));
                            return (t) => (0, a.jsx)(n, { ...t, groupId: e.groupId, groupName: e.groupName });
                        });
                        break;
                    case T.K.DM_CHANNEL:
                        if (null == e.channel || null == e.user) return;
                        (0, h.L3)(e.event, async () => {
                            let { default: n } = await Promise.all([
                                t.e(790484),
                                t.e(24312),
                                t.e(622936),
                                t.e(216947),
                                t.e(463317),
                                t.e(926132),
                                t.e(393336),
                                t.e(399082),
                                t.e(869316),
                                t.e(723625),
                                t.e(713708),
                                t.e(893190),
                                t.e(776273),
                                t.e(146652),
                                t.e(391763),
                                t.e(571210),
                                t.e(491001),
                                t.e(88342),
                                t.e(189673),
                                t.e(375441),
                                t.e(311802),
                                t.e(698965),
                                t.e(797558),
                                t.e(576432),
                                t.e(229787),
                                t.e(451162),
                                t.e(235313),
                                t.e(576665),
                                t.e(579245),
                                t.e(947502),
                                t.e(417048),
                                t.e(245996),
                                t.e(965789),
                                t.e(700792),
                                t.e(935483),
                                t.e(552172),
                                t.e(529422),
                                t.e(823427),
                                t.e(838056),
                                t.e(150773),
                                t.e(309291),
                                t.e(508829),
                                t.e(307059),
                                t.e(97009),
                                t.e(17244),
                                t.e(298199),
                                t.e(516054),
                                t.e(861649),
                                t.e(439778),
                            ]).then(t.bind(t, 385913));
                            return (t) => (0, a.jsx)(n, { ...t, user: e.user, channel: e.channel, showModalItems: !1 });
                        });
                        break;
                    case T.K.GROUP_DM_CHANNEL:
                        if (null == e.channel) return;
                        (0, h.L3)(e.event, async () => {
                            let { default: n } = await Promise.all([
                                t.e(926132),
                                t.e(393336),
                                t.e(893190),
                                t.e(146652),
                                t.e(391763),
                                t.e(491001),
                                t.e(375441),
                                t.e(947502),
                                t.e(965789),
                                t.e(935483),
                                t.e(150773),
                                t.e(97009),
                                t.e(368530),
                                t.e(566378),
                                t.e(17244),
                                t.e(153416),
                                t.e(760200),
                            ]).then(t.bind(t, 4027));
                            return (t) => (0, a.jsx)(n, { ...t, channel: e.channel, selected: !1 });
                        });
                        break;
                    case T.K.GUILD_TEXT_CHANNEL:
                        if (null == e.channel || null == e.guild) return;
                        (0, h.L3)(e.event, async () => {
                            let { default: n } = await Promise.all([
                                t.e(926132),
                                t.e(393336),
                                t.e(399082),
                                t.e(893190),
                                t.e(146652),
                                t.e(391763),
                                t.e(763096),
                                t.e(491001),
                                t.e(375441),
                                t.e(288738),
                                t.e(676156),
                                t.e(603998),
                                t.e(916758),
                                t.e(356664),
                                t.e(947502),
                                t.e(343266),
                                t.e(550033),
                                t.e(417048),
                                t.e(295175),
                                t.e(965789),
                                t.e(356675),
                                t.e(412255),
                                t.e(935483),
                                t.e(63340),
                                t.e(309004),
                                t.e(363430),
                                t.e(443643),
                                t.e(741111),
                                t.e(150773),
                                t.e(241232),
                                t.e(626198),
                                t.e(414712),
                                t.e(430997),
                                t.e(151820),
                                t.e(97009),
                                t.e(127671),
                                t.e(379995),
                                t.e(381821),
                                t.e(697367),
                                t.e(544058),
                                t.e(591377),
                                t.e(35723),
                                t.e(566378),
                                t.e(536478),
                                t.e(332009),
                                t.e(231140),
                                t.e(256372),
                                t.e(29542),
                                t.e(676821),
                                t.e(771150),
                                t.e(418545),
                                t.e(588251),
                                t.e(350695),
                                t.e(248804),
                                t.e(638114),
                                t.e(122574),
                                t.e(611036),
                            ]).then(t.bind(t, 823255));
                            return (t) => (0, a.jsx)(n, { ...t, channel: e.channel, guild: e.guild });
                        });
                        break;
                    case T.K.VOICE_CHANNEL:
                        if (null == e.channel || null == e.guild) return;
                        (0, h.L3)(e.event, async () => {
                            let { default: n } = await Promise.all([
                                t.e(926132),
                                t.e(393336),
                                t.e(399082),
                                t.e(869316),
                                t.e(893190),
                                t.e(146652),
                                t.e(391763),
                                t.e(491001),
                                t.e(375441),
                                t.e(676156),
                                t.e(603998),
                                t.e(947502),
                                t.e(343266),
                                t.e(550033),
                                t.e(417048),
                                t.e(965789),
                                t.e(412255),
                                t.e(935483),
                                t.e(63340),
                                t.e(309004),
                                t.e(150773),
                                t.e(430997),
                                t.e(97009),
                                t.e(379995),
                                t.e(544058),
                                t.e(591377),
                                t.e(35723),
                                t.e(566378),
                                t.e(256372),
                                t.e(29542),
                                t.e(316494),
                                t.e(419690),
                                t.e(300619),
                                t.e(465694),
                                t.e(13107),
                                t.e(248804),
                                t.e(808540),
                                t.e(318663),
                                t.e(599990),
                                t.e(293340),
                            ]).then(t.bind(t, 428631));
                            return (t) => (0, a.jsx)(n, { ...t, channel: e.channel, guild: e.guild });
                        });
                        break;
                    case T.K.VOICE_USER: {
                        if (null == e.user || null == e.channelId) return;
                        let n = e.guild?.id ?? null;
                        (0, h.L3)(e.event, async () => {
                            let { default: l } = await Promise.all([
                                t.e(790484),
                                t.e(463317),
                                t.e(399082),
                                t.e(869316),
                                t.e(723625),
                                t.e(893190),
                                t.e(776273),
                                t.e(189673),
                                t.e(797558),
                                t.e(576432),
                                t.e(229787),
                                t.e(451162),
                                t.e(576665),
                                t.e(624198),
                                t.e(417048),
                                t.e(532418),
                            ]).then(t.bind(t, 668569));
                            return (t) =>
                                (0, a.jsx)(l, {
                                    ...t,
                                    user: e.user,
                                    guildId: n ?? void 0,
                                    channelId: e.channelId,
                                    appContext: R.BRT.APP,
                                });
                        });
                        break;
                    }
                    default:
                        e.type;
                }
            }, []),
        },
        m = l.useCallback(() => {
            O((e) => {
                let t = !e;
                return (t ? n?.() : r?.(), t);
            });
        }, [r, n]),
        x = l.useCallback(
            () =>
                (0, a.jsx)("div", {
                    className: b.k,
                    children: (0, a.jsx)(o.$, { onPrimaryAction: S, onContextMenu: v }),
                }),
            [v, S],
        );
    return (0, a.jsx)(d.Y, {
        targetElementRef: k,
        animation: d.Y.Animation.NONE,
        position: i,
        align: s,
        autoInvert: !1,
        shouldShow: c,
        onRequestClose: P,
        renderPopout: x,
        ignoreModalClicks: !0,
        clickTrap: !0,
        children: (e, n) => {
            let { isShown: t } = n;
            return u(m, t, e, k);
        },
    });
}
function k() {
    let e = (0, r.bG)([c.A], () => c.A.getPendingCount() > 0);
    return (
        l.useEffect(() => {
            i.h.dispatch({ type: "FRIENDS_LIST_POPOUT_MOUNTED" });
        }, []),
        (0, a.jsx)(O, {
            popoutPosition: "bottom",
            popoutAlign: "left",
            children: (n, t, l, r) =>
                (0, a.jsx)(s.A, {
                    ...l,
                    ref: r,
                    onClick: n,
                    icon: u.FriendsIcon,
                    tooltip: g.intl.string(g.t.TdEu5X),
                    showBadge: e,
                    selected: t,
                }),
        })
    );
}
