var t = l(477900);
l(582128);
var i = l(995377),
    r = l(474047),
    o = l(362907);
function a(e) {
    let { application: n, guildId: l } = e,
        r = (0, o.A)(n, l);
    return r?.originalCreator == null ? null : (0, t.jsx)(i.hx, { originalCreator: r.originalCreator, guildId: l });
}
l.d(
    n,
    {},
    {
        A: function (e) {
            let { user: n, guildId: l } = e,
                i = (0, r.A)(n, "ConjureBotProfileOriginalCreator");
            return null == i ? null : (0, t.jsx)(a, { application: i, guildId: l ?? null });
        },
    },
);
