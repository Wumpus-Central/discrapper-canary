(n(938796), n(321073), n(435558));
var i = n(567243),
    r = n(179771),
    a = n(620632),
    s = n(898467),
    l = n(138399),
    o = n(956518),
    d = n(587895),
    c = n(327891),
    u = n(95701),
    _ = n(71393),
    E = n(24898),
    A = n(596344),
    f = n(290863),
    h = n(287809),
    I = n(977997),
    p = n(927813),
    m = n(562153),
    g = n(257120),
    T = n(998218),
    S = n(636401),
    N = n(574165),
    C = n(448875),
    O = n(639621),
    R = n(613057),
    y = n(652215);
let L = T.A.toURLSafe(window.GLOBAL_ENV.API_ENDPOINT)?.host ?? "localhost",
    b = (function () {
        let e = L.split(":")[0];
        if (!e.includes(".")) return e;
        let t = e.split("."),
            n = t[t.length - 1];
        return /^\d+$/.test(n) ? e : t.slice(-2).join(".");
    })(),
    D = RegExp(`^${g.A.escape("https://")}(?:[a-z]+\\.)?(${g.A.escape(b)}|discordapp.com|discord.com)$`),
    v = +p.A.Millis.MINUTE,
    P = {};
function M(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
    return t.indexOf(e) > -1;
}
function U(e) {
    return "bigint" == typeof e ? e : e.toString();
}
function w(e, t, n) {
    let { mute: i, deaf: r, selfMute: a, selfDeaf: s, suppress: l, userId: o } = n,
        d = h.default.getUser(o);
    if (null == d) throw Error(`Invalid user id: ${o}`);
    return {
        nick: m.Ay.getName(e, t, d),
        mute: E.Ay.isLocalMute(d.id),
        volume: E.Ay.getLocalVolume(d.id),
        pan: E.Ay.getLocalPan(d.id),
        voice_state: { mute: i, deaf: r, self_mute: a, self_deaf: s, suppress: l },
        user: (0, O.A)(d),
    };
}
function G(e) {
    return a.Bo.get({ url: y.Rsh.APPLICATION_RPC(e), oldFormErrors: !0, retries: 3, rejectWithError: !0 }).then(
        (e) => {
            let { body: t } = e;
            return t;
        },
        () => {
            throw new S.A({ closeCode: y.YI$.INVALID_CLIENTID }, "Invalid Client ID");
        },
    );
}
n.d(
    t,
    {},
    {
        BB: function (e) {
            let t = E.Ay.getSettings();
            function n(e) {
                return Object.values(e)
                    .sort((e, t) => e.index - t.index)
                    .map((e) => ({ id: e.id, name: e.name }));
            }
            let i = e(t);
            return {
                input: {
                    available_devices: n(E.Ay.getInputDevices()),
                    device_id: t.inputDeviceId,
                    volume: t.inputVolume,
                },
                output: {
                    available_devices: n(E.Ay.getOutputDevices()),
                    device_id: t.outputDeviceId,
                    volume: t.outputVolume,
                },
                mode: {
                    type: t.mode,
                    auto_threshold: t.modeOptions.autoThreshold,
                    threshold: t.modeOptions.threshold,
                    shortcut: i,
                    delay: t.modeOptions.delay,
                },
                automatic_gain_control: t.automaticGainControl,
                echo_cancellation: t.echoCancellation,
                noise_suppression: t.noiseSuppression,
                qos: t.qos,
                silence_warning: t.silenceWarning,
                deaf: t.deaf,
                mute: t.mute,
            };
        },
        B_: function (e, t, n) {
            let i = _.A.getGuild(e.getGuildId());
            return (null != i ? i.application_id : e.getApplicationId()) === t || n.has(r.F.MESSAGES_READ);
        },
        D2: function (e) {
            if (null == e.id) throw new S.A({ errorCode: y.Lw6.INVALID_COMMAND }, "Invalid application");
            return e.id;
        },
        Gc: function (e, t) {
            return { type: e, user: (0, O.A)(t), presence: { status: f.A.getStatus(t.id, null), activity: null } };
        },
        IR: function (e) {
            let t;
            if (null == e) return !1;
            let n = window.location.origin;
            if (e === n) return !0;
            try {
                t = i.qg(e).hostname;
            } catch (e) {
                return !1;
            }
            return (
                (window.location.hostname === t && "localhost" === t) ||
                (null == e.match("staging") && !!(D.test(e) && D.test(n)))
            );
        },
        LP: function (e, t) {
            return null == t
                ? e
                : { ...e, presence: { ...e.presence, activity: f.A.getApplicationActivity(e.user.id, t) ?? null } };
        },
        Nr: function (e) {
            return {
                id: e.id,
                name: e.name,
                color: e.color,
                colors: e.colors ?? { primary_color: e.color, secondary_color: null, tertiary_color: null },
                hoist: e.hoist,
                position: e.position,
                permissions: U(e.permissions),
                managed: e.managed,
                mentionable: e.mentionable,
                icon: e.icon,
                unicode_emoji: e.unicodeEmoji,
                tags: e.tags,
                flags: e.flags,
            };
        },
        QX: function (e) {
            return {
                user_id: e.userId,
                guild_id: e.guildId,
                nick: e.nick ?? null,
                avatar: e.avatar ?? null,
                avatar_decoration_data: (0, N.A)(e.avatarDecoration),
                banner: e.banner ?? null,
                roles: e.roles,
                joined_at: e.joinedAt ?? null,
                premium_since: e.premiumSince ?? null,
                communication_disabled_until: e.communicationDisabledUntil ?? null,
                pending: e.isPending ?? !1,
                flags: e.flags ?? 0,
                color_string: e.colorString,
            };
        },
        SK: function (e) {
            switch (e) {
                case y.S7L.RTC_CONNECTED:
                case y.S7L.RTC_CONNECTING:
                case y.S7L.RTC_DISCONNECTED:
                    return e.replace(/^RTC_/, "VOICE_");
                default:
                    return e;
            }
        },
        SN: function (e, t) {
            let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                i = [],
                r = e.getGuildId();
            return (
                n &&
                    ![y.rbe.GUILD_CATEGORY, ...u.OU].includes(e.type) &&
                    i.push(
                        new Promise((t) => {
                            (A.A.whenReady(e.id, () => t()), l.A.fetchMessages({ channelId: e.id, limit: 30 }));
                        }),
                    ),
                Promise.all(i).then(() => {
                    let n =
                            (!e.isNSFW() || h.default.getCurrentUser()?.nsfwAllowed === !0) && t
                                ? A.A.getMessages(e.id).toArray().map(C.Z)
                                : [],
                        i = Object.values(I.A.getVoiceStatesForChannel(e.id)).map((t) => w(r, e.id, t));
                    return {
                        id: e.id,
                        name: e.name,
                        type: e.type,
                        topic: e.topic,
                        bitrate: e.bitrate,
                        user_limit: e.userLimit,
                        guild_id: r,
                        position: e.position,
                        messages: n,
                        voice_states: i,
                    };
                })
            );
        },
        Ub: function (e, t) {
            let n = E.Ay.getSettings(e),
                i = t(n);
            return {
                input_mode: { type: n.mode, shortcut: i },
                local_mutes: Object.keys(n.localMutes),
                local_volumes: n.localVolumes,
                self_mute: n.mute,
                self_deaf: n.deaf,
            };
        },
        e2: async function (e, t, n) {
            let i = P[e];
            null == i && ((i = new s.A(t ? 2 : 60, v)), (P[e] = i));
            try {
                await i.process(n);
            } catch (e) {
                throw new S.A({ closeCode: y.YI$.CLOSE_ABNORMAL }, "Socket closed during throttle");
            }
        },
        hG: U,
        lG: function (e) {
            if (e !== R.z4.POST_MESSAGE)
                throw new S.A({ errorCode: y.Lw6.INVALID_COMMAND }, `command not available from "${e} transport`);
        },
        px: function (e, t, n) {
            return e === y.xL.JOIN && null != t && null != t.id && null != n.join;
        },
        qG: w,
        sq: function (e, t) {
            null == t && (e.authorization.scopes = new Set([R.hj]));
        },
        uM: async function (e, t, n) {
            let i = d.A.getApplication(t);
            if ("string" == typeof n)
                if (e.transport === R.z4.POST_MESSAGE) {
                    let e = T.A.toOriginSafe((0, o.Ay)(t)),
                        i = T.A.toOriginSafe(n);
                    if (null == e || null == i || !M(i, [e]))
                        throw new S.A({ closeCode: y.YI$.INVALID_ORIGIN }, "Invalid Origin");
                } else {
                    let e = await G(t);
                    if (((i = c.Ay.createFromServer(e)), !M(n, e.rpc_origins)))
                        throw new S.A({ closeCode: y.YI$.INVALID_ORIGIN }, "Invalid Origin");
                }
            let r = e.transport === R.z4.POST_MESSAGE && !d.A.isHydrated(t);
            (null == i || r) && (i = c.Ay.createFromServer(await G(t)));
            let { id: a, name: s, icon: l, coverImage: u, flags: _, parentId: E, bot: A, embeddedSurfaces: f } = i;
            e.application = {
                id: a,
                parentId: E,
                name: s,
                icon: l,
                coverImage: u,
                flags: _,
                bot: A,
                embeddedSurfaces: f,
            };
        },
    },
);
