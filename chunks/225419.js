E(321073);
var n = E(143133),
    S = E(403362),
    r = E(818348),
    A = E(146587),
    e = E(290782);
function _(t) {
    let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return (
        i ||
            (t.permissions = t.permissions.filter((t) => {
                let { isExperimental: i } = t;
                return !i;
            })),
        t
    );
}
function s(t, i) {
    return t.map((t) => i[t.toString()]);
}
function B(t) {
    return {
        [r.xB.VIEW_CHANNEL.toString()]: {
            title: A.intl.string(A.t.uV83yi),
            description: A.t.ybTHLk,
            flag: r.xB.VIEW_CHANNEL,
        },
        [r.xB.MANAGE_CHANNELS.toString()]: {
            title: A.intl.string(A.t["9qLtWs"]),
            description: A.t.qfJnug,
            flag: r.xB.MANAGE_CHANNELS,
        },
        [r.xB.MANAGE_ROLES.toString()]: {
            title: A.intl.string(A.t["C8d+oG"]),
            description: A.t.buo9uw,
            flag: r.xB.MANAGE_ROLES,
        },
        [r.xB.MANAGE_GUILD_EXPRESSIONS.toString()]: {
            title: A.intl.string(A.t.bbuXIn),
            description: A.t["4vb3/6"],
            flag: r.xB.MANAGE_GUILD_EXPRESSIONS,
        },
        [r.xB.CREATE_GUILD_EXPRESSIONS.toString()]: {
            title: A.intl.string(A.t.HarVuP),
            description: A.t.gkdHvH,
            flag: r.xB.CREATE_GUILD_EXPRESSIONS,
        },
        [r.xB.VIEW_AUDIT_LOG.toString()]: {
            title: A.intl.string(A.t.fZgLpA),
            description: A.t["0hx75i"],
            flag: r.xB.VIEW_AUDIT_LOG,
        },
        [r.xB.VIEW_GUILD_ANALYTICS.toString()]: {
            title: A.intl.string(A.t["rQJBE/"]),
            description: A.t.whVKhX,
            flag: r.xB.VIEW_GUILD_ANALYTICS,
        },
        [r.xB.VIEW_CREATOR_MONETIZATION_ANALYTICS.toString()]: {
            title: A.intl.string(A.t["0lTLTv"]),
            description: A.t.mut6NV,
            flag: r.xB.VIEW_CREATOR_MONETIZATION_ANALYTICS,
        },
        [r.xB.MANAGE_WEBHOOKS.toString()]: {
            title: A.intl.string(A.t["/ADKmM"]),
            description: A.t.LczYqC,
            flag: r.xB.MANAGE_WEBHOOKS,
        },
        [r.xB.MANAGE_GUILD.toString()]: {
            title: A.intl.string(A.t.QZRcfO),
            description: A.t["KoQe/G"],
            flag: r.xB.MANAGE_GUILD,
        },
        [r.xB.CREATE_INSTANT_INVITE.toString()]: {
            title: A.intl.string(A.t.zJrgTG),
            description: A.t.PCFOZa,
            flag: r.xB.CREATE_INSTANT_INVITE,
        },
        [r.xB.CHANGE_NICKNAME.toString()]: {
            title: A.intl.string((0, n.dU)(A.t.dilOF6, e.default.XAa37W)),
            description: A.t["b8B++j"],
            flag: r.xB.CHANGE_NICKNAME,
        },
        [r.xB.MANAGE_NICKNAMES.toString()]: {
            title: A.intl.string(A.t["t+Ct5x"]),
            description: A.t.hTnlMb,
            flag: r.xB.MANAGE_NICKNAMES,
        },
        [r.xB.KICK_MEMBERS.toString()]: {
            title: t.showMembershipManualApprovalPermissions ? A.intl.string(A.t["9TxXwb"]) : A.intl.string(A.t.pBNv6i),
            description: t.showMembershipManualApprovalPermissions ? A.t.hGBAnw : A.t.rwdPaE,
            flag: r.xB.KICK_MEMBERS,
        },
        [r.xB.BAN_MEMBERS.toString()]: {
            title: A.intl.string(A.t.oTBA7N),
            description: A.t["OqNY0/"],
            flag: r.xB.BAN_MEMBERS,
        },
        [r.xB.MODERATE_MEMBERS.toString()]: {
            title: A.intl.string(A.t["+RL6pz"]),
            description: A.t.T6bZsX,
            flag: r.xB.MODERATE_MEMBERS,
        },
        [r.xB.SEND_MESSAGES.toString()]: {
            title: A.intl.string(A.t.S1VOwd),
            description: A.t.prvWKm,
            flag: r.xB.SEND_MESSAGES,
        },
        [r.xB.EMBED_LINKS.toString()]: {
            title: A.intl.string(A.t["969dEL"]),
            description: A.t.ChoIiy,
            flag: r.xB.EMBED_LINKS,
        },
        [r.xB.ATTACH_FILES.toString()]: {
            title: A.intl.string(A.t["3AS4UM"]),
            description: A.t["/87mYH"],
            flag: r.xB.ATTACH_FILES,
        },
        [r.xB.ADD_REACTIONS.toString()]: {
            title: A.intl.string(A.t.yEoJAr),
            description: A.t.FEYwX7,
            flag: r.xB.ADD_REACTIONS,
        },
        [r.xB.USE_EXTERNAL_EMOJIS.toString()]: {
            title: A.intl.string(A.t["+bxf3H"]),
            description: A.t.POeVIu,
            flag: r.xB.USE_EXTERNAL_EMOJIS,
        },
        [r.xB.USE_EXTERNAL_STICKERS.toString()]: {
            title: A.intl.string(A.t.ERNhYf),
            description: A.t.AdXVhI,
            flag: r.xB.USE_EXTERNAL_STICKERS,
        },
        [r.xB.MENTION_EVERYONE.toString()]: {
            title: A.intl.string(A.t.Y78KGC),
            description: A.intl.string(A.t.ryj6N5),
            flag: r.xB.MENTION_EVERYONE,
        },
        [r.xB.MANAGE_MESSAGES.toString()]: {
            title: A.intl.string(A.t["6lU9xM"]),
            description: A.t["RXMG/+"],
            flag: r.xB.MANAGE_MESSAGES,
        },
        [r.xB.PIN_MESSAGES.toString()]: {
            title: A.intl.string(A.t.Y5BI39),
            description: A.t["LN/K3x"],
            flag: r.xB.PIN_MESSAGES,
        },
        [r.xB.BYPASS_SLOWMODE.toString()]: {
            title: A.intl.string(A.t.kqcjeV),
            description: A.t.S2ZE5c,
            flag: r.xB.BYPASS_SLOWMODE,
        },
        [r.xB.MANAGE_OFFICIAL_MESSAGES.toString()]: {
            title: A.intl.string(A.t.Aj9ruN),
            description: A.t.pfEgBm,
            flag: r.xB.MANAGE_OFFICIAL_MESSAGES,
        },
        [r.xB.READ_MESSAGE_HISTORY.toString()]: {
            title: A.intl.string(A.t.l9ufaR),
            description: A.t.rmHPFR,
            flag: r.xB.READ_MESSAGE_HISTORY,
        },
        [r.xB.SEND_TTS_MESSAGES.toString()]: {
            title: A.intl.string(A.t.mMbwh7),
            description: A.t.D6x8Nr,
            flag: r.xB.SEND_TTS_MESSAGES,
        },
        [r.xB.USE_APPLICATION_COMMANDS.toString()]: {
            title: A.intl.string(A.t.nkoPOt),
            description: A.t.pJrJ35,
            flag: r.xB.USE_APPLICATION_COMMANDS,
        },
        [r.xB.USE_EXTERNAL_APPS.toString()]: {
            title: A.intl.string(A.t.TtA5rK),
            description: A.t.mzLoDY,
            flag: r.xB.USE_EXTERNAL_APPS,
        },
        [r.xB.SEND_VOICE_MESSAGES.toString()]: {
            title: A.intl.string(A.t.WlWSBT),
            description: A.t.pDuyi0,
            flag: r.xB.SEND_VOICE_MESSAGES,
        },
        [r.xB.SEND_POLLS.toString()]: {
            title: A.intl.string(A.t.UMQ7Ww),
            description: A.t["Xl6W+F"],
            flag: r.xB.SEND_POLLS,
        },
        [r.xB.CONNECT.toString()]: { title: A.intl.string(A.t.S0W8Z5), description: A.t["3GCm/f"], flag: r.xB.CONNECT },
        [r.xB.SPEAK.toString()]: { title: A.intl.string(A.t["8w1tIR"]), description: A.t.y4MncF, flag: r.xB.SPEAK },
        [r.xB.STREAM.toString()]: { title: A.intl.string(A.t.FlNoSV), description: A.t["6Z0j9v"], flag: r.xB.STREAM },
        [r.xB.USE_EMBEDDED_ACTIVITIES.toString()]: {
            title: A.intl.string(A.t.rLSGeh),
            description: A.t.BEqU5H,
            flag: r.xB.USE_EMBEDDED_ACTIVITIES,
        },
        [r.xB.USE_SOUNDBOARD.toString()]: {
            title: A.intl.string(A.t.Bco7NG),
            description: t?.SOUNDBOARD_DESCRIPTION ?? A.t["+8p+fc"],
            flag: r.xB.USE_SOUNDBOARD,
        },
        [r.xB.USE_EXTERNAL_SOUNDS.toString()]: {
            title: A.intl.string(A.t.pwaVJ6),
            description: A.t.qDpPtX,
            flag: r.xB.USE_EXTERNAL_SOUNDS,
        },
        [r.xB.USE_VAD.toString()]: {
            title: A.intl.string(A.t["08zAV7"]),
            description: A.t["7CHjmc"],
            flag: r.xB.USE_VAD,
        },
        [r.xB.PRIORITY_SPEAKER.toString()]: {
            title: A.intl.string(A.t.BVK71i),
            description: t?.PRIORITY_SPEAKER_DESCRIPTION ?? A.t.OJkrro,
            flag: r.xB.PRIORITY_SPEAKER,
        },
        [r.xB.MUTE_MEMBERS.toString()]: {
            title: A.intl.string(A.t["8EI30/"]),
            description: A.t.PIhGA1,
            flag: r.xB.MUTE_MEMBERS,
        },
        [r.xB.DEAFEN_MEMBERS.toString()]: {
            title: A.intl.string(A.t["9L47Fr"]),
            description: A.t["FQr3+t"],
            flag: r.xB.DEAFEN_MEMBERS,
        },
        [r.xB.MOVE_MEMBERS.toString()]: {
            title: A.intl.string(A.t.YtjJPQ),
            description: A.t.SEe0Gp,
            flag: r.xB.MOVE_MEMBERS,
        },
        [r.xB.REQUEST_TO_SPEAK.toString()]: {
            title: A.intl.string(A.t["5kicT2"]),
            description: A.t["yNE+Q5"],
            flag: r.xB.REQUEST_TO_SPEAK,
            isExperimental: !0,
        },
        [r.xB.ADMINISTRATOR.toString()]: {
            title: A.intl.string(A.t.PGvZqX),
            description: "string" == typeof A.t.UJxMrK ? A.t.UJxMrK : A.intl.format(A.t.UJxMrK, {}),
            flag: r.xB.ADMINISTRATOR,
        },
        [r.xB.MANAGE_EVENTS.toString()]: {
            title: A.intl.string(A.t.HIgA5a),
            description: A.t["SL+qgG"],
            flag: r.xB.MANAGE_EVENTS,
        },
        [r.xB.CREATE_EVENTS.toString()]: {
            title: A.intl.string(A.t.qyjZua),
            description: A.t.bQEFJZ,
            flag: r.xB.CREATE_EVENTS,
        },
        [r.xB.MANAGE_THREADS.toString()]: {
            title: A.intl.string(A.t.QKe7Q3),
            description: A.t.QAxIIt,
            flag: r.xB.MANAGE_THREADS,
        },
        [r.xB.CREATE_PUBLIC_THREADS.toString()]: {
            title: A.intl.string(A.t["25rKnX"]),
            description: A.t.ODCYj8,
            flag: r.xB.CREATE_PUBLIC_THREADS,
        },
        [r.xB.CREATE_PRIVATE_THREADS.toString()]: {
            title: A.intl.string(A.t.QwbTSa),
            description: A.t["G/cc3l"],
            flag: r.xB.CREATE_PRIVATE_THREADS,
        },
        [r.xB.SEND_MESSAGES_IN_THREADS.toString()]: {
            title: A.intl.string(A.t["5QlVGy"]),
            description: A.t.C2ZPE3,
            flag: r.xB.SEND_MESSAGES_IN_THREADS,
        },
        [r.xB.SET_VOICE_CHANNEL_STATUS.toString()]: {
            title: A.intl.string(A.t.VBwkUf),
            description: t.enableHangoutWindow ? A.t.CYcJ6H : A.t.C6BzXx,
            flag: r.xB.SET_VOICE_CHANNEL_STATUS,
        },
    };
}
E.d(
    i,
    {},
    {
        BK: function (t, i, E) {
            let n = [
                r.xB.SEND_MESSAGES,
                r.xB.SEND_MESSAGES_IN_THREADS,
                r.xB.CREATE_PUBLIC_THREADS,
                r.xB.CREATE_PRIVATE_THREADS,
                r.xB.EMBED_LINKS,
                r.xB.ATTACH_FILES,
                r.xB.ADD_REACTIONS,
                r.xB.USE_EXTERNAL_EMOJIS,
                r.xB.USE_EXTERNAL_STICKERS,
                r.xB.USE_EXTERNAL_SOUNDS,
                r.xB.MENTION_EVERYONE,
                r.xB.MANAGE_MESSAGES,
                r.xB.PIN_MESSAGES,
                r.xB.MANAGE_OFFICIAL_MESSAGES,
                r.xB.BYPASS_SLOWMODE,
                r.xB.MANAGE_THREADS,
                r.xB.READ_MESSAGE_HISTORY,
                r.xB.SEND_TTS_MESSAGES,
                r.xB.SEND_VOICE_MESSAGES,
                r.xB.SEND_POLLS,
            ];
            return (
                E.inSoundmojiExperiment || (n = n.filter((t) => t !== r.xB.USE_EXTERNAL_SOUNDS)),
                (E.showPrivateThreads && E.showCreateThreads) ||
                    (n = n.filter((t) => t !== r.xB.CREATE_PRIVATE_THREADS)),
                E.showCreateThreads || (n = n.filter((t) => t !== r.xB.CREATE_PUBLIC_THREADS)),
                { title: i, description: E.sectionDescription, permissions: s(n, t) }
            );
        },
        LZ: function (t) {
            let i,
                E,
                n,
                S,
                e,
                l = B(t),
                o = [
                    ((i = [
                        r.xB.VIEW_CHANNEL,
                        r.xB.MANAGE_CHANNELS,
                        r.xB.MANAGE_ROLES,
                        r.xB.CREATE_GUILD_EXPRESSIONS,
                        r.xB.MANAGE_GUILD_EXPRESSIONS,
                        r.xB.VIEW_AUDIT_LOG,
                        r.xB.VIEW_GUILD_ANALYTICS,
                    ]),
                    t.showCreatorMonetizationAnalyticsPermission && i.push(r.xB.VIEW_CREATOR_MONETIZATION_ANALYTICS),
                    i.push(r.xB.MANAGE_WEBHOOKS),
                    i.push(r.xB.MANAGE_GUILD),
                    _({ title: A.intl.string(A.t["mYck+B"]), permissions: s(i, l) })),
                    ((E = [
                        r.xB.CREATE_INSTANT_INVITE,
                        r.xB.CHANGE_NICKNAME,
                        r.xB.MANAGE_NICKNAMES,
                        r.xB.KICK_MEMBERS,
                        r.xB.BAN_MEMBERS,
                        r.xB.MODERATE_MEMBERS,
                    ]),
                    _({ title: A.intl.string(A.t.Ny49TN), permissions: s(E, l) })),
                    ((n = [
                        r.xB.SEND_MESSAGES,
                        r.xB.SEND_MESSAGES_IN_THREADS,
                        r.xB.CREATE_PUBLIC_THREADS,
                        r.xB.CREATE_PRIVATE_THREADS,
                        r.xB.EMBED_LINKS,
                        r.xB.ATTACH_FILES,
                        r.xB.ADD_REACTIONS,
                        r.xB.USE_EXTERNAL_EMOJIS,
                        r.xB.USE_EXTERNAL_STICKERS,
                        r.xB.USE_EXTERNAL_SOUNDS,
                        r.xB.MENTION_EVERYONE,
                        r.xB.MANAGE_MESSAGES,
                        r.xB.PIN_MESSAGES,
                        r.xB.MANAGE_OFFICIAL_MESSAGES,
                        r.xB.BYPASS_SLOWMODE,
                        r.xB.MANAGE_THREADS,
                        r.xB.READ_MESSAGE_HISTORY,
                        r.xB.SEND_TTS_MESSAGES,
                        r.xB.SEND_VOICE_MESSAGES,
                        r.xB.SEND_POLLS,
                    ]),
                    t.inSoundmojiExperiment || (n = n.filter((t) => t !== r.xB.USE_EXTERNAL_SOUNDS)),
                    _({ title: A.intl.string(A.t.cKobO5), permissions: s(n, l) })),
                    ((S = [
                        r.xB.CONNECT,
                        r.xB.SPEAK,
                        r.xB.STREAM,
                        r.xB.USE_SOUNDBOARD,
                        r.xB.USE_EXTERNAL_SOUNDS,
                        r.xB.USE_VAD,
                        r.xB.PRIORITY_SPEAKER,
                        r.xB.MUTE_MEMBERS,
                        r.xB.DEAFEN_MEMBERS,
                        r.xB.MOVE_MEMBERS,
                        r.xB.SET_VOICE_CHANNEL_STATUS,
                    ]),
                    _({ title: A.intl.string(A.t["46Ra1b"]), permissions: s(S, l) })),
                    ((e = [r.xB.USE_APPLICATION_COMMANDS, r.xB.USE_EMBEDDED_ACTIVITIES, r.xB.USE_EXTERNAL_APPS]),
                    _({ title: A.intl.string(A.t["rrh/W6"]), permissions: s(e, l) })),
                ];
            return (
                t.showStageChannelPermissions &&
                    o.push(
                        _(
                            { title: A.intl.string(A.t.yniauk), permissions: s([r.xB.REQUEST_TO_SPEAK], l) },
                            t.showExperimental,
                        ),
                    ),
                o.push(
                    _(
                        {
                            title: A.intl.string(A.t.b8lplT),
                            permissions: s([r.xB.CREATE_EVENTS, r.xB.MANAGE_EVENTS], l),
                        },
                        t.showExperimental,
                    ),
                ),
                o.push(_({ title: A.intl.string(A.t["3uI5CX"]), permissions: s([r.xB.ADMINISTRATOR], l) })),
                o
            );
        },
        Nk: function (t) {
            return null == t ? t : "string" == typeof t ? t.trim() : "function" == typeof t ? A.intl.format(t, {}) : t;
        },
        Si: function (t, i) {
            let E = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : { showActivities: !0 };
            return {
                title: i,
                permissions: s(
                    [
                        r.xB.USE_APPLICATION_COMMANDS,
                        E.showActivities ? r.xB.USE_EMBEDDED_ACTIVITIES : null,
                        r.xB.USE_EXTERNAL_APPS,
                    ].filter(S.Vq),
                    t,
                ),
            };
        },
        eD: B,
        iG: function (t, i) {
            return {
                title: i,
                permissions: s(
                    [
                        r.xB.CONNECT,
                        r.xB.SPEAK,
                        r.xB.STREAM,
                        r.xB.USE_SOUNDBOARD,
                        r.xB.USE_EXTERNAL_SOUNDS,
                        r.xB.USE_VAD,
                        r.xB.PRIORITY_SPEAKER,
                        r.xB.MUTE_MEMBERS,
                        r.xB.DEAFEN_MEMBERS,
                        r.xB.MOVE_MEMBERS,
                        r.xB.SET_VOICE_CHANNEL_STATUS,
                    ],
                    t,
                ),
            };
        },
        k6: function (t, i, E) {
            let n = [
                r.xB.SEND_MESSAGES,
                r.xB.EMBED_LINKS,
                r.xB.ATTACH_FILES,
                r.xB.ADD_REACTIONS,
                r.xB.USE_EXTERNAL_EMOJIS,
                r.xB.USE_EXTERNAL_STICKERS,
                r.xB.USE_EXTERNAL_SOUNDS,
                r.xB.MENTION_EVERYONE,
                r.xB.MANAGE_MESSAGES,
                r.xB.BYPASS_SLOWMODE,
                r.xB.READ_MESSAGE_HISTORY,
                r.xB.SEND_TTS_MESSAGES,
                r.xB.SEND_VOICE_MESSAGES,
                r.xB.SEND_POLLS,
            ];
            return (
                E.inSoundmojiExperiment || (n = n.filter((t) => t !== r.xB.USE_EXTERNAL_SOUNDS)),
                { title: i, description: E.sectionDescription, permissions: s(n, t) }
            );
        },
        m6: function (t, i) {
            return { title: i, permissions: s([r.xB.CREATE_INSTANT_INVITE], t) };
        },
        mL: function (t, i) {
            let E = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : { showManageWebhooks: !0 };
            return {
                title: i,
                permissions: s(
                    E?.showManageWebhooks
                        ? [r.xB.VIEW_CHANNEL, r.xB.MANAGE_CHANNELS, r.xB.MANAGE_ROLES, r.xB.MANAGE_WEBHOOKS]
                        : [r.xB.VIEW_CHANNEL, r.xB.MANAGE_CHANNELS, r.xB.MANAGE_ROLES],
                    t,
                ),
            };
        },
        od: function (t, i, E) {
            return {
                title: i,
                permissions: s(
                    E
                        ? [r.xB.CONNECT, r.xB.STREAM, r.xB.MUTE_MEMBERS, r.xB.MOVE_MEMBERS]
                        : [r.xB.CONNECT, r.xB.MUTE_MEMBERS, r.xB.MOVE_MEMBERS],
                    t,
                ),
            };
        },
        qI: function (t, i) {
            return { title: i, permissions: s([r.xB.REQUEST_TO_SPEAK, r.xB.MENTION_EVERYONE], t) };
        },
        xd: function (t, i) {
            return { title: i, permissions: s([r.xB.CREATE_EVENTS, r.xB.MANAGE_EVENTS], t) };
        },
    },
);
