(t.d(i, { A: () => N }), t(321073));
var s = t(90644),
    n = t(382483),
    r = t(385113),
    l = t(627363),
    a = t(587895),
    c = t(71393),
    d = t(287809),
    o = t(499466),
    h = t(201718),
    u = t(253932),
    j = t(619019),
    x = t(46653),
    v = t(633075),
    m = t(851767),
    f = t(758873),
    g = t(917445);
async function N() {
    for (var e = arguments.length, i = Array(e), t = 0; t < e; t++) i[t] = arguments[t];
    let [N, A, p] = i[0] instanceof j.A ? [i[0].id, i[0].getAvatarURL(void 0, 80), i[1]] : i,
        w = (0, g.A)(N, A, { withMutualFriends: !0, withMutualGuilds: !0, waitForRefetch: !1, ...p });
    if (p?.type !== "popout" && p?.type !== "account_popout") return void (await w);
    !(function (e) {
        if (d.default.getUser(e)?.bot !== !0 || !(0, o.OC)(Object.values(c.A.getGuilds()), "preloadConjureBotProfile"))
            return;
        let i = a.A.getAppIdForBotUserId(e) ?? e;
        a.A.isHydrated(i) ||
            a.A.isFetchingApplication(i) ||
            a.A.didFetchingApplicationFail(i) ||
            (async function (e) {
                try {
                    await (0, l.TA)(e, !1);
                } catch {}
            })(i);
    })(N);
    let S = h.P.fetchMany([N]),
        y = (async function () {
            let e = u.Q_.getSetting(),
                i = [(0, n.Wq)()];
            (e && i.push((0, n.i$)()), await Promise.allSettled(i));
        })(),
        b = (async function (e, i) {
            let [t] = (0, f.G)({ userId: e, currentUserId: x.default.getId(), guildId: i }).cards;
            if (t?.type !== "live" || null == t.activity.application_id || (0, s.A)(t.activity)) return;
            let n = t.activity.application_id;
            a.A.isHydrated(n) || a.A.didFetchingApplicationFail(n) || (await l.Ay.fetchApplication(n, !1));
        })(N, p?.guildId),
        I = Promise.allSettled([w, y]).then((e) => {
            let [i] = e;
            if ("rejected" !== i.status)
                return (async function (e) {
                    let i = new Set(
                        (m.A.getWidgets(e) ?? [])
                            .filter((e) => e instanceof v.R)
                            .map((e) => e.applicationId)
                            .filter((e) => r.A.getFetchState(e) === r.e.NOT_FETCHED),
                    );
                    0 !== i.size && (await Promise.allSettled([...i].map((e) => (0, n.un)(e))));
                })(N);
        });
    await Promise.all([w, Promise.allSettled([S, y, b, I])]);
}
