n(321073);
var i = n(435558),
    s = n.n(i),
    l = n(620632),
    r = n(406935),
    a = n(765178),
    o = n(73153),
    c = n(181658),
    u = n(724165),
    d = n(121681),
    m = n(7584),
    f = n(956396),
    g = n(635222),
    E = n(225123),
    h = n(594061),
    I = n(919638),
    p = n(403362),
    A = n(157559),
    x = n(652215),
    y = n(355097),
    _ = n(792996);
function j(e) {
    if (I.A.totalUnavailableGuilds > 0 || !E.A.isConnected()) return e;
    let t = e.map((e) => d.Ay.getCustomEmojiById(e) ?? f.A.getEmoji(e) ?? m.Ay.getByName(e)).filter(p.Vq);
    return [...(0, g.A)(t).keys()];
}
function N(e) {
    return null == e ? null : (e.id ?? m.Ay.convertSurrogateToBase(e.surrogates)?.name ?? e.name);
}
n.d(
    t,
    {},
    {
        Cp: async function (e) {
            let { guildId: t, emojiId: n, name: i, roles: s } = e;
            try {
                return await l.Bo.patch({
                    url: x.Rsh.GUILD_EMOJI(t, n),
                    body: { name: i, roles: s },
                    oldFormErrors: !0,
                    rejectWithError: !0,
                });
            } catch (e) {
                throw new c.A(e);
            }
        },
        Gf: function (e) {
            let { guildId: t, image: n, name: i, roles: s, analyticsLocation: r, originalMd5: a } = e;
            return (
                o.h.dispatch({ type: "EMOJI_UPLOAD_START", guildId: t }),
                l.Bo.post({
                    url: x.Rsh.GUILD_EMOJIS(t),
                    body: { image: n, name: i, roles: s },
                    headers: u.A.buildHeadersForMd5(a),
                    context: { client_event_source: r?.page },
                    oldFormErrors: !0,
                    rejectWithError: (0, l.fT)(),
                }).then(
                    (e) => (o.h.dispatch({ type: "EMOJI_UPLOAD_STOP", guildId: t }), e.body),
                    (e) => (o.h.dispatch({ type: "EMOJI_UPLOAD_STOP", guildId: t }), Promise.reject(e)),
                )
            );
        },
        Sw: function (e) {
            let t = N(e);
            null != t &&
                h.bW.updateAsync(
                    "favoriteEmojis",
                    (e) => {
                        if (((e.emojis = j(e.emojis)), !e.emojis.includes(t))) return !1;
                        e.emojis = e.emojis.filter((e) => t !== e);
                    },
                    y.Sb.INFREQUENT_USER_ACTION,
                );
        },
        Sx: function (e, t) {
            let n = N(e),
                i = N(t);
            null != n &&
                null != i &&
                n !== i &&
                h.bW.updateAsync(
                    "favoriteEmojis",
                    (e) => {
                        e.emojis = j(e.emojis);
                        let t = e.emojis.indexOf(n),
                            s = e.emojis.indexOf(i);
                        if (-1 === t || -1 === s || t === s) return !1;
                        (e.emojis.splice(t, 1), e.emojis.splice(s, 0, n));
                    },
                    y.Sb.INFREQUENT_USER_ACTION,
                );
        },
        V4: function (e) {
            let t = N(e);
            null != t &&
                h.bW.updateAsync(
                    "favoriteEmojis",
                    (e) =>
                        ((e.emojis = j(e.emojis)), s().size(e.emojis) >= 250)
                            ? (A.A.show({
                                  title: _.intl.string(_.t["+XYXtZ"]),
                                  body: _.intl.formatToPlainString(_.t.JaIyFi, { count: 250 }),
                              }),
                              !1)
                            : !e.emojis.includes(t) && void e.emojis.push(t),
                    y.Sb.INFREQUENT_USER_ACTION,
                );
        },
        ak: function (e, t, n) {
            return (
                o.h.dispatch({ type: "EMOJI_DELETE", guildId: e, emojiId: t }),
                l.Bo.del({
                    url: x.Rsh.GUILD_EMOJI(e, t),
                    body: null != n ? { replaced_by: n } : void 0,
                    oldFormErrors: !0,
                    rejectWithError: (0, l.fT)(),
                }).then(() => {
                    a.O.announce(_.intl.string(_.t.L3UUha));
                })
            );
        },
        dK: function (e) {
            h.wc.updateAsync(
                "textAndImages",
                (t) => {
                    ((t.diversitySurrogate = r.hU.create()), (t.diversitySurrogate.value = e));
                },
                y.Sb.FREQUENT_USER_ACTION,
            );
        },
        dZ: function (e) {
            (o.h.dispatch({ type: "EMOJI_FETCH", guildId: e }),
                l.Bo.get({ url: x.Rsh.GUILD_EMOJIS(e), oldFormErrors: !0, rejectWithError: !0 }).then(
                    (t) => o.h.dispatch({ type: "EMOJI_FETCH_SUCCESS", guildId: e, emojis: t.body }),
                    () => o.h.dispatch({ type: "EMOJI_FETCH_FAILURE", guildId: e }),
                ));
        },
        oF: N,
    },
);
