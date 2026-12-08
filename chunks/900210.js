var i,
    l = n(855986),
    s = n(73153),
    r = (((i = {}).HOVER = "HOVER"), (i.EXTERNAL = "EXTERNAL"), (i.RANDOM = "RANDOM"), i);
let o = {},
    a = {},
    c = {};
function u(e, t) {
    let n = null != t.id ? t.id : t.name;
    return `${e}:${n}`;
}
class d extends l.Ay.Store {
    static displayName = "BurstReactionEffectsStore";
    getReactionPickerAnimation(e, t, n) {
        return o[`${e}:${t}:${n ?? ""}`];
    }
    getEffectForEmojiId(e, t, n) {
        let i = u(t, n);
        return a[e]?.[i];
    }
}
let m = new d(s.h, {
    BURST_REACTION_EFFECT_CLEAR: function (e) {
        let { channelId: t, messageId: n, emoji: i } = e,
            l = u(n, i);
        delete a[t]?.[l];
    },
    BURST_REACTION_EFFECT_PLAY: function (e) {
        let { channelId: t, messageId: n, emoji: i, key: l } = e,
            s = u(n, i);
        if (
            (function (e, t) {
                let n;
                switch (e) {
                    case "HOVER":
                        n = "HOVER";
                        break;
                    case "RANDOM":
                        n = "RANDOM";
                        break;
                    default:
                        n = "EXTERNAL";
                }
                let i = Object.fromEntries(
                    Object.entries(a[t] ?? {}).filter((e) => {
                        let [, t] = e;
                        return t === n;
                    }),
                );
                if (Object.keys(i).length >= 5 && "EXTERNAL" === e) {
                    for (let e in i)
                        if (null == c[t] || null == c[t][e]) {
                            (delete a[t][e], delete i[e]);
                            break;
                        }
                }
                return Object.keys(i).length;
            })(l, t) >= 5
        )
            return;
        let r = a[t] ?? {},
            o = (c[t] ?? {})[s],
            d = r[s];
        ("HOVER" !== l || null == d) &&
            ("HOVER" === d &&
                "EXTERNAL" === l &&
                null != o &&
                ("function" == typeof o.destroy && o.destroy(), delete c[t]?.[s], (d = void 0)),
            null == d && (null != a[t] ? (a[t][s] = l) : (a[t] = { [s]: l })));
    },
    BURST_REACTION_ANIMATION_ADD: function (e) {
        let { channelId: t, messageId: n, emoji: i, animation: l } = e,
            s = u(n, i);
        (null == c[t] && (c[t] = {}), (c[t][s] = l));
    },
    BURST_REACTION_PICKER_ANIMATION_ADD: function (e) {
        let { messageId: t, emojiName: n, emojiId: i, startPosition: l } = e;
        o[`${t}:${n}:${i ?? ""}`] = l;
    },
    BURST_REACTION_PICKER_ANIMATION_CLEAR: function (e) {
        let { messageId: t, emojiName: n, emojiId: i } = e;
        delete o[`${t}:${n}:${i ?? ""}`];
    },
});
n.d(t, {}, { A: m, W: r });
