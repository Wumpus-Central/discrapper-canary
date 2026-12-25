var a = n(136722),
    u = n(855986),
    l = n(76573),
    m = n(865116),
    I = n(121681),
    g = n(7584),
    i = n(956396);
n(836602);
var d = n(734057),
    r = n(711014);
n(287809);
var N = n(690521),
    f = n(488926);
n(870600);
var E = n(652215),
    o = n(307731),
    G = n(387933),
    A = n(146587);
let R = {
        [l.gm.UNSPECIFIED]: G.default["6Cdy4a"],
        [l.gm.YAPPING]: G.default.E5VRaj,
        [l.gm.VENTING]: G.default.xmxdPC,
        [l.gm.OVERSHARING]: G.default["qGaH/9"],
        [l.gm.BARKING]: G.default.M282uk,
        [l.gm.BABBLING]: G.default.myNZDT,
        [l.gm.DAYDREAMING]: G.default.F7RLTP,
        [l.gm.MEOWING]: G.default.EfxyQI,
        [l.gm.PURRING]: G.default.PXYYXj,
        [l.gm.CHIRPING]: G.default.mnCAqf,
        [l.gm.KEYSMASHING]: G.default["123+VB"],
        [l.gm.THINKING]: G.default["/wXIQV"],
        [l.gm.SQUEAKING]: G.default.khnYc8,
    },
    c = {
        [l.gm.UNSPECIFIED]: G.default.kh4K4F,
        [l.gm.YAPPING]: G.default.m9AeqG,
        [l.gm.VENTING]: G.default["SZ0/Qu"],
        [l.gm.OVERSHARING]: G.default.N8cWE8,
        [l.gm.BARKING]: G.default.L5aWEN,
        [l.gm.BABBLING]: G.default.AoBaEw,
        [l.gm.DAYDREAMING]: G.default["3hOLod"],
        [l.gm.MEOWING]: G.default["0Z9/o9"],
        [l.gm.PURRING]: G.default.oK1MLW,
        [l.gm.CHIRPING]: G.default.JPVvqj,
        [l.gm.KEYSMASHING]: G.default.JfieQ4,
        [l.gm.THINKING]: G.default.kz3mf0,
        [l.gm.SQUEAKING]: G.default.HyvucT,
    },
    s = [
        l.gm.UNSPECIFIED,
        l.gm.YAPPING,
        l.gm.VENTING,
        l.gm.OVERSHARING,
        l.gm.BARKING,
        l.gm.BABBLING,
        l.gm.DAYDREAMING,
        l.gm.MEOWING,
    ],
    P = [l.gm.PURRING, l.gm.CHIRPING, l.gm.KEYSMASHING, l.gm.THINKING, l.gm.SQUEAKING],
    S = [...s, ...P],
    h = [l.pR.PULSE, l.pR.RING, l.pR.WAVE];
function p(t) {
    return t ? S : s;
}
n.d(
    e,
    {},
    {
        B1: function (t) {
            let e = Math.min(3, t.length),
                n = new Set();
            for (; n.size < e;) n.add(Math.floor(Math.random() * t.length));
            return [...n].map((e) => t[e]);
        },
        Fv: function (t) {
            return R[t] ?? R[l.gm.UNSPECIFIED];
        },
        H5: function () {
            return h[Math.floor(Math.random() * h.length)];
        },
        SB: function () {
            return [
                ...g.Ay.getCategories().flatMap(
                    (t) => g.Ay.getByCategory(t)?.map((t) => ({ name: t.surrogates })) ?? [],
                ),
                ...r.Ay.getFlattenedGuildIds().flatMap((t) =>
                    I.Ay.getUsableGuildEmoji(t)
                        .filter(
                            (t) =>
                                null ==
                                N.Ay.getEmojiUnavailableReason({
                                    emoji: t,
                                    channel: null,
                                    guildId: void 0,
                                    intention: o.EmojiIntention.TYPING_INDICATOR,
                                    bypassPremiumEmojiEntitlement: !0,
                                }),
                        )
                        .map((t) => ({ id: t.id, name: t.name, animated: t.animated })),
                ),
            ];
        },
        Y7: p,
        _w: function () {
            return (0, u.bG)([m.Ay], () => m.Ay.get("preview_own_typing_indicator"));
        },
        bX: function (t) {
            let e = p(t);
            return e[Math.floor(Math.random() * e.length)];
        },
        uc: function (t) {
            switch (t) {
                case l.pR.PULSE:
                    return A.intl.string(G.default["gyL/ce"]);
                case l.pR.RING:
                    return A.intl.string(G.default.EgekTm);
                case l.pR.WAVE:
                    return A.intl.string(G.default["8t5EiI"]);
                case l.pR.UNSPECIFIED:
                    return A.intl.string(A.t.PoWNfe);
            }
        },
        wS: function (t) {
            return c[t] ?? c[l.gm.UNSPECIFIED];
        },
        z7: function (t, e, n, u) {
            if (
                null == e.getGuildId() ||
                0 === t.emojis.length ||
                !t.emojis.some((t) => null != t.id && u?.[t.id] == null && null == i.A.getPackForEmoji(t.id))
            )
                return t;
            let l = (e.isThread() && null != e.parent_id ? d.A.getChannel(e.parent_id) : null) ?? e;
            return a.zy(f.cc({ user: n, context: l }), E.xBc.USE_EXTERNAL_EMOJIS) ? t : { ...t, emojis: [] };
        },
    },
);
