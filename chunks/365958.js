(n.d(t, { A: () => m }), n(321073));
var i = n(90644),
    r = n(382483),
    a = n(385113),
    s = n(627363),
    l = n(587895),
    o = n(71393),
    d = n(287809),
    c = n(499466),
    u = n(201718),
    _ = n(253932),
    E = n(619019),
    A = n(46653),
    f = n(633075),
    h = n(851767),
    I = n(758873),
    p = n(917445);
async function m() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    let [m, g, T] = t[0] instanceof E.A ? [t[0].id, t[0].getAvatarURL(void 0, 80), t[1]] : t,
        S = (0, p.A)(m, g, { withMutualFriends: !0, withMutualGuilds: !0, waitForRefetch: !1, ...T });
    if (T?.type !== "popout" && T?.type !== "account_popout") return void (await S);
    !(function (e) {
        if (d.default.getUser(e)?.bot !== !0 || !(0, c.OC)(Object.values(o.A.getGuilds()), "preloadConjureBotProfile"))
            return;
        let t = l.A.getAppIdForBotUserId(e) ?? e;
        l.A.isHydrated(t) ||
            l.A.isFetchingApplication(t) ||
            l.A.didFetchingApplicationFail(t) ||
            (async function (e) {
                try {
                    await (0, s.TA)(e, !1);
                } catch {}
            })(t);
    })(m);
    let N = u.P.fetchMany([m]),
        C = (async function () {
            let e = _.Q_.getSetting(),
                t = [(0, r.Wq)()];
            (e && t.push((0, r.i$)()), await Promise.allSettled(t));
        })(),
        O = (async function (e, t) {
            let [n] = (0, I.G)({ userId: e, currentUserId: A.default.getId(), guildId: t }).cards;
            if (n?.type !== "live" || null == n.activity.application_id || (0, i.A)(n.activity)) return;
            let r = n.activity.application_id;
            l.A.isHydrated(r) || l.A.didFetchingApplicationFail(r) || (await s.Ay.fetchApplication(r, !1));
        })(m, T?.guildId),
        R = Promise.allSettled([S, C]).then((e) => {
            let [t] = e;
            if ("rejected" !== t.status)
                return (async function (e) {
                    let t = new Set(
                        (h.A.getWidgets(e) ?? [])
                            .filter((e) => e instanceof f.R)
                            .map((e) => e.applicationId)
                            .filter((e) => a.A.getFetchState(e) === a.e.NOT_FETCHED),
                    );
                    0 !== t.size && (await Promise.allSettled([...t].map((e) => (0, r.un)(e))));
                })(m);
        });
    await Promise.all([S, Promise.allSettled([N, C, O, R])]);
}
