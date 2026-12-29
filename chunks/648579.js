var t = n(477900);
n(582128);
var i = n(827656),
    r = n(474047),
    o = n(362907);
function a(e) {
    let { application: l, guildId: n } = e,
        r = (0, o.A)(l, n);
    return r?.originalCreator == null ? null : (0, t.jsx)(i.h, { originalCreator: r.originalCreator, guildId: n });
}
n.d(
    l,
    {},
    {
        A: function (e) {
            let { user: l, guildId: n } = e,
                i = (0, r.A)(l, "ConjureBotProfileOriginalCreator");
            return null == i ? null : (0, t.jsx)(a, { application: i, guildId: n ?? null });
        },
    },
);
