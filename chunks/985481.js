var i = n(582128),
    _ = n(855986),
    a = n(661191),
    E = n(308645),
    l = n(739010),
    r = n(207913),
    s = n(393033),
    A = n(239093);
function o() {
    return (0, _.yK)([r.A], () => r.A.getClassifications()).sort(
        (e, t) => a.default.extractTimestamp(t.id) - a.default.extractTimestamp(e.id),
    );
}
n.d(
    t,
    {},
    {
        CI: function () {
            let e = o(),
                t = new Date();
            return e.filter((e) => new Date(e.max_expiration_time) > t);
        },
        LJ: function (e) {
            let t,
                n = (0, _.bG)([r.A], () => (null != e ? r.A.getClassification(e) : null)),
                a = (0, _.bG)([r.A], () => (null != e ? r.A.getClassificationRequestState(e) : void 0)),
                o = (0, _.bG)([r.A], () => r.A.getIsDsaEligible()),
                c = (0, _.bG)([r.A], () => r.A.getIsAppealEligible());
            return (
                (t = (0, s._g)(n)
                    ? n?.guild_metadata?.member_type === l.Z9.OWNER
                        ? A.w$.GUILD_OWNER
                        : A.w$.GUILD_MEMBER
                    : A.w$.USER),
                i.useEffect(() => {
                    null != e && void 0 === n && null == a && E.hH(e);
                }, [e, n, a]),
                {
                    classification: n,
                    classificationRequestState: a,
                    isDsaEligible: o,
                    isAppealEligible: c && null != n && null == n.appeal_status,
                    violationType: t,
                }
            );
        },
        XK: function () {
            let e = o(),
                t = new Date();
            return e.filter((e) => new Date(e.max_expiration_time) <= t);
        },
        y5: function () {
            return (0, _.bG)([r.A], () => r.A.getAppealSignal());
        },
    },
);
