var i = n(136722),
    l = n(855986),
    a = n(76573),
    s = n(865116),
    r = n(121681),
    u = n(7584);
n(836602);
var o = n(734057),
    d = n(711014);
n(287809);
var c = n(690521),
    m = n(488926);
n(870600);
var g = n(652215),
    I = n(307731),
    f = n(887017),
    A = n(146587);
let p = {
        [a.gm.UNSPECIFIED]: f.default["6Cdy4a"],
        [a.gm.YAPPING]: f.default.E5VRaj,
        [a.gm.VENTING]: f.default.xmxdPC,
        [a.gm.OVERSHARING]: f.default["qGaH/9"],
        [a.gm.BARKING]: f.default.M282uk,
        [a.gm.BABBLING]: f.default.myNZDT,
        [a.gm.DAYDREAMING]: f.default.F7RLTP,
        [a.gm.MEOWING]: f.default.EfxyQI,
        [a.gm.PURRING]: f.default.PXYYXj,
        [a.gm.CHIRPING]: f.default.mnCAqf,
        [a.gm.KEYSMASHING]: f.default["123+VB"],
        [a.gm.THINKING]: f.default["/wXIQV"],
        [a.gm.SQUEAKING]: f.default.khnYc8,
    },
    h = {
        [a.gm.UNSPECIFIED]: f.default.kh4K4F,
        [a.gm.YAPPING]: f.default.m9AeqG,
        [a.gm.VENTING]: f.default["SZ0/Qu"],
        [a.gm.OVERSHARING]: f.default.N8cWE8,
        [a.gm.BARKING]: f.default.L5aWEN,
        [a.gm.BABBLING]: f.default.AoBaEw,
        [a.gm.DAYDREAMING]: f.default["3hOLod"],
        [a.gm.MEOWING]: f.default["0Z9/o9"],
        [a.gm.PURRING]: f.default.oK1MLW,
        [a.gm.CHIRPING]: f.default.JPVvqj,
        [a.gm.KEYSMASHING]: f.default.JfieQ4,
        [a.gm.THINKING]: f.default.kz3mf0,
        [a.gm.SQUEAKING]: f.default.HyvucT,
    },
    N = [
        a.gm.UNSPECIFIED,
        a.gm.YAPPING,
        a.gm.VENTING,
        a.gm.OVERSHARING,
        a.gm.BARKING,
        a.gm.BABBLING,
        a.gm.DAYDREAMING,
        a.gm.MEOWING,
    ],
    E = [a.gm.PURRING, a.gm.CHIRPING, a.gm.KEYSMASHING, a.gm.THINKING, a.gm.SQUEAKING],
    y = [...N, ...E],
    S = [a.pR.PULSE, a.pR.RING, a.pR.WAVE];
function C(e) {
    return e ? y : N;
}
n.d(
    t,
    {},
    {
        B1: function (e) {
            let t = Math.min(3, e.length),
                n = new Set();
            for (; n.size < t;) n.add(Math.floor(Math.random() * e.length));
            return [...n].map((t) => e[t]);
        },
        Fv: function (e) {
            return p[e] ?? p[a.gm.UNSPECIFIED];
        },
        H5: function () {
            return S[Math.floor(Math.random() * S.length)];
        },
        SB: function () {
            return [
                ...u.Ay.getCategories().flatMap(
                    (e) => u.Ay.getByCategory(e)?.map((e) => ({ name: e.surrogates })) ?? [],
                ),
                ...d.Ay.getFlattenedGuildIds().flatMap((e) =>
                    r.Ay.getUsableGuildEmoji(e)
                        .filter(
                            (e) =>
                                null ==
                                c.Ay.getEmojiUnavailableReason({
                                    emoji: e,
                                    channel: null,
                                    guildId: void 0,
                                    intention: I.EmojiIntention.TYPING_INDICATOR,
                                    bypassPremiumEmojiEntitlement: !0,
                                }),
                        )
                        .map((e) => ({ id: e.id, name: e.name, animated: e.animated })),
                ),
            ];
        },
        Y7: C,
        _w: function () {
            return (0, l.bG)([s.Ay], () => s.Ay.get("preview_own_typing_indicator"));
        },
        bX: function (e) {
            let t = C(e);
            return t[Math.floor(Math.random() * t.length)];
        },
        uc: function (e) {
            switch (e) {
                case a.pR.PULSE:
                    return A.intl.string(f.default["gyL/ce"]);
                case a.pR.RING:
                    return A.intl.string(f.default.EgekTm);
                case a.pR.WAVE:
                    return A.intl.string(f.default["8t5EiI"]);
                case a.pR.UNSPECIFIED:
                    return A.intl.string(A.t.PoWNfe);
            }
        },
        wS: function (e) {
            return h[e] ?? h[a.gm.UNSPECIFIED];
        },
        z7: function (e, t, n, l) {
            if (
                null == t.getGuildId() ||
                0 === e.emojis.length ||
                !e.emojis.some((e) => null != e.id && l?.[e.id] == null)
            )
                return e;
            let a = (t.isThread() && null != t.parent_id ? o.A.getChannel(t.parent_id) : null) ?? t;
            return i.zy(m.cc({ user: n, context: a }), g.xBc.USE_EXTERNAL_EMOJIS) ? e : { ...e, emojis: [] };
        },
    },
);
