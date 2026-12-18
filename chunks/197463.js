n.d(t, { default: () => p, Jg: () => I, Ih: () => m });
var i = n(284009),
    r = n.n(i),
    a = n(192308),
    s = n(778858),
    l = n(976860),
    o = n(669953),
    d = n(817818),
    u = n(713125);
n(938796);
var c = n(665260),
    _ = n(696451),
    E = n(340837),
    f = n(652215),
    A = n(746080);
let h = {};
function I(e) {
    h[e] = null;
}
async function p(e) {
    let { guildId: t, returnChannelId: n, isPreview: i = !1 } = e;
    ((0, a.s7)(), r()(null == h[t], "should not double-join guilds"));
    let I = await (0, s.k)(t);
    if (I.features.has(f.GuildFeatures.COMMUNITY)) {
        var p;
        if (i) (0, d.sy)(t);
        else {
            if (!I.features.has(f.GuildFeatures.GUILD_ONBOARDING)) return;
            await (0, d.h9)(t);
        }
        u.Ay.shouldShowOnboarding(t) &&
            (await ((p = t),
            new Promise((e) => {
                ((h[p] = e),
                    new Promise((e) => {
                        _.Ay.addConditionalChangeListener(() => {
                            let t = _.Ay.getSelfMember(p);
                            return (
                                !(0, c.Lt)(t?.flags ?? 0, E.D.COMPLETED_ONBOARDING) ||
                                (o.A.finishOnboarding(p), e(), !1)
                            );
                        });
                    }).then(() => {
                        (h[p]?.(), (h[p] = null), o.A.finishOnboarding(p));
                    }),
                    (0, l.pX)(f.BVt.CHANNEL(p, A.VV.GUILD_ONBOARDING)));
            })),
            null != n && (0, l.pX)(f.BVt.CHANNEL(t, n)));
    }
}
function m(e) {
    return null != h[e];
}
