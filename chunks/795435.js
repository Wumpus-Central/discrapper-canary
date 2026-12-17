var t = n(538355),
    l = n(256265);
n.d(
    s,
    {},
    {
        A: function (e) {
            let { firstMessage: s, formatInline: n = !0, noStyleAndInteraction: a = !0 } = e,
                i = s?.content != null && "" !== s.content,
                { hasSpoilerEmbeds: r, content: c } = (0, t.A)(i ? s : null, {
                    formatInline: n,
                    noStyleAndInteraction: a,
                    allowHeading: !0,
                    allowList: !0,
                }),
                d = (0, l.Ky)(s, r),
                o = (0, l.L_)(s, r);
            return { hasSpoilerEmbeds: r, content: c, firstMedia: d, firstMediaIsEmbed: o };
        },
    },
);
