n(321073);
var i = n(435558),
    l = n.n(i),
    s = n(620632),
    r = n(406935),
    o = n(393001),
    a = n(765178),
    c = n(73153),
    u = n(181658),
    d = n(724165),
    m = n(149468),
    f = n(121681),
    g = n(7584),
    h = n(956396),
    E = n(635222),
    p = n(448388),
    I = n(594061),
    A = n(919638),
    y = n(403362),
    x = n(157559),
    S = n(652215),
    j = n(355097),
    C = n(146587);
function _(e) {
    return "" === e ? "default" : o.A.convert.toCodePoint(e);
}
function N(e) {
    if (A.A.totalUnavailableGuilds > 0 || !p.A.isConnected()) return e;
    let t = e.map((e) => f.Ay.getCustomEmojiById(e) ?? h.A.getEmoji(e) ?? g.Ay.getByName(e)).filter(y.Vq);
    return [...(0, E.A)(t).keys()];
}
function v(e) {
    return null == e ? null : (e.id ?? g.Ay.convertSurrogateToBase(e.surrogates)?.name ?? e.name);
}
n.d(
    t,
    {},
    {
        Cp: async function (e) {
            let { guildId: t, emojiId: n, name: i, roles: l } = e;
            try {
                return await s.Bo.patch({
                    url: S.Rsh.GUILD_EMOJI(t, n),
                    body: { name: i, roles: l },
                    oldFormErrors: !0,
                    rejectWithError: !0,
                });
            } catch (e) {
                throw new u.A(e);
            }
        },
        Gf: function (e) {
            let { guildId: t, image: n, name: i, roles: l, analyticsLocation: r, originalMd5: o } = e;
            return (
                c.h.dispatch({ type: "EMOJI_UPLOAD_START", guildId: t }),
                s.Bo.post({
                    url: S.Rsh.GUILD_EMOJIS(t),
                    body: { image: n, name: i, roles: l },
                    headers: d.A.buildHeadersForMd5(o),
                    context: { client_event_source: r?.page },
                    oldFormErrors: !0,
                    rejectWithError: (0, s.fT)(),
                }).then(
                    (e) => (c.h.dispatch({ type: "EMOJI_UPLOAD_STOP", guildId: t }), e.body),
                    (e) => (c.h.dispatch({ type: "EMOJI_UPLOAD_STOP", guildId: t }), Promise.reject(e)),
                )
            );
        },
        Sw: function (e) {
            let t = v(e);
            null != t &&
                I.bW.updateAsync(
                    "favoriteEmojis",
                    (e) => {
                        if (((e.emojis = N(e.emojis)), !e.emojis.includes(t))) return !1;
                        e.emojis = e.emojis.filter((e) => t !== e);
                    },
                    j.Sb.INFREQUENT_USER_ACTION,
                );
        },
        Sx: function (e, t) {
            let n = v(e),
                i = v(t);
            null != n &&
                null != i &&
                n !== i &&
                I.bW.updateAsync(
                    "favoriteEmojis",
                    (e) => {
                        e.emojis = N(e.emojis);
                        let t = e.emojis.indexOf(n),
                            l = e.emojis.indexOf(i);
                        if (-1 === t || -1 === l || t === l) return !1;
                        (e.emojis.splice(t, 1), e.emojis.splice(l, 0, n));
                    },
                    j.Sb.INFREQUENT_USER_ACTION,
                );
        },
        V4: function (e) {
            let t = v(e);
            null != t &&
                I.bW.updateAsync(
                    "favoriteEmojis",
                    (e) =>
                        ((e.emojis = N(e.emojis)), l().size(e.emojis) >= 250)
                            ? (x.A.show({
                                  title: C.intl.string(C.t["+XYXtZ"]),
                                  body: C.intl.formatToPlainString(C.t.JaIyFi, { count: 250 }),
                              }),
                              !1)
                            : !e.emojis.includes(t) && void e.emojis.push(t),
                    j.Sb.INFREQUENT_USER_ACTION,
                );
        },
        ak: function (e, t, n) {
            return (
                c.h.dispatch({ type: "EMOJI_DELETE", guildId: e, emojiId: t }),
                s.Bo.del({
                    url: S.Rsh.GUILD_EMOJI(e, t),
                    body: null != n ? { replaced_by: n } : void 0,
                    oldFormErrors: !0,
                    rejectWithError: (0, s.fT)(),
                }).then(() => {
                    a.O.announce(C.intl.string(C.t.L3UUha));
                })
            );
        },
        dK: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "other",
                n = f.Ay.diversitySurrogate;
            (n !== e &&
                m.Ay.trackWithMetadata(S.HAw.EMOJI_SKIN_TONE_CHANGED, {
                    from_skin_tone: _(n),
                    to_skin_tone: _(e),
                    source: t,
                }),
                I.wc.updateAsync(
                    "textAndImages",
                    (t) => {
                        ((t.diversitySurrogate = r.hU.create()), (t.diversitySurrogate.value = e));
                    },
                    j.Sb.FREQUENT_USER_ACTION,
                ));
        },
        dZ: function (e) {
            (c.h.dispatch({ type: "EMOJI_FETCH", guildId: e }),
                s.Bo.get({ url: S.Rsh.GUILD_EMOJIS(e), oldFormErrors: !0, rejectWithError: !0 }).then(
                    (t) => c.h.dispatch({ type: "EMOJI_FETCH_SUCCESS", guildId: e, emojis: t.body }),
                    () => c.h.dispatch({ type: "EMOJI_FETCH_FAILURE", guildId: e }),
                ));
        },
        oF: v,
    },
);
