var n = s(582128),
    a = s(909504),
    l = s(478437),
    i = s(855986),
    r = s(155718),
    u = s(36149),
    o = s(323073),
    d = s(47167),
    c = s(960850),
    m = s(207560),
    b = s(223863),
    g = s(898578),
    A = s(378058),
    f = s(95701),
    p = s(734057),
    h = s(576705),
    E = s(994500),
    C = s(287809),
    L = s(659674),
    S = s(403362),
    x = s(427262),
    _ = s(484067),
    I = s(652215),
    D = s(146587);
function N(e) {
    return e.components.length > 0 && e.components[0].type === r.I5.CHECKPOINT_CARD;
}
function P(e, t) {
    return !!(null != e.rateLimitPerUser && e.rateLimitPerUser > 0) && !(0, c.js)(e, t);
}
s.d(
    t,
    {},
    {
        M6: function (e) {
            let t = (0, i.yK)(
                [p.A, h.A],
                () =>
                    e
                        .map((e) => {
                            let { type: t, id: s } = e;
                            return "channel" === t ? p.A.getChannel(s) : null;
                        })
                        .filter(S.Vq)
                        .filter((e) => P(e, h.A)),
                [e],
            );
            return (0, i.yK)([C.default, E.A], () => t.map((e) => (0, d.m1)(e, C.default, E.A, !0)), [t]);
        },
        QK: function (e) {
            let t = e.map(b._g).find(S.Vq),
                s = (0, i.bG)([p.A], () => p.A.getChannel(t), [t]);
            return n.useMemo(() => s ?? (0, f.createChannelRecord)({ id: "1", type: l.r.DM }), [s]);
        },
        l2: function (e) {
            return (0, i.yK)(
                [C.default, p.A, E.A],
                () =>
                    e
                        .map((e) => {
                            let { type: t, id: s } = e;
                            if ("user" === t) {
                                let e = C.default.getUser(s);
                                return null != e ? (E.A.getNickname(e.id) ?? x.Ay.getName(e)) : null;
                            }
                            let n = p.A.getChannel(s);
                            return null != n ? (0, d.m1)(n, C.default, E.A, !0) : null;
                        })
                        .filter(S.Vq),
                [e],
            );
        },
        lP: P,
        pE: function (e, t, s, n) {
            let l = s instanceof f.YB;
            if (null != n) {
                let e = n(s);
                if (null != e) return e;
            }
            if (null == e) return;
            let i = N(e),
                r = e.messageSnapshots.length > 0 && N(e.messageSnapshots[0].message);
            if (null != t || i) {
                if ((0, o.Gc)(t) && !(l && (0, o.Gc)(s))) return { label: D.intl.string(D.t.KgPx1D), lineClamp: 2 };
                if (
                    (function (e) {
                        if (!(e instanceof f.YB) || !(0, o.Gc)(e)) return !1;
                        let t = C.default.getCurrentUser()?.nsfwAllowed === !1,
                            s = (0, u.u5)() && (0, m.d6)(a.t.AGE_GATED_SPACES);
                        return (
                            (!!t || !!s) &&
                            _.A.getConfig({ location: "getDestinationIsUnavailable" }).disableAgeRestrictedDestinations
                        );
                    })(s)
                )
                    return { label: D.intl.string(D.t.QHrFo6), lineClamp: 2 };
                if (l && (0, f.zy)(s.type)) {
                    if (
                        (e.attachments.length > 0 ||
                            e.messageSnapshots.some((e) => e.message.attachments.length > 0)) &&
                        !h.A.can(I.xBc.ATTACH_FILES, s)
                    )
                        return { label: D.intl.string(D.t.P7yvbm) };
                    if (
                        ((e.embeds.length > 0 || e.messageSnapshots.some((e) => e.message.embeds.length > 0)) &&
                            !(0, L.fS)(s, h.A) &&
                            !(0, L.ax)(e)) ||
                        ((i || r) && !(0, L.fS)(s, h.A))
                    )
                        return { label: D.intl.string(D.t.Wr4RIX) };
                    let t = [
                        ...(0, A.o6)(e),
                        ...e.messageSnapshots.flatMap((e) => {
                            let { message: t } = e;
                            return (0, A.o6)(t);
                        }),
                    ];
                    if (
                        t.length > 0 &&
                        !h.A.can(I.xBc.USE_EXTERNAL_STICKERS, s) &&
                        t.some((e) => {
                            let t;
                            return (
                                null != (t = g.A.getStickerById(e.id)) &&
                                !!(0, A.Xw)(t) &&
                                (t.guild_id !== s.guild_id || void 0)
                            );
                        })
                    )
                        return { label: D.intl.string(D.t["0Yyrua"]) };
                    if (
                        (e.hasFlag(I.pr7.IS_VOICE_MESSAGE) ||
                            e.messageSnapshots.some((e) => e.message.hasFlag(I.pr7.IS_VOICE_MESSAGE))) &&
                        !h.A.can(I.xBc.SEND_VOICE_MESSAGES, s)
                    )
                        return { label: D.intl.string(D.t.quj4DY) };
                }
            }
        },
    },
);
