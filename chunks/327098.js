var i = n(855986),
    r = n(933958),
    a = n(429913),
    s = n(574520);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, i.bG)([s.A], () => s.A.getMatchingActivity(e)),
                [n, l] = (0, a.A)([t?.application_id, "application_id" in e.extra ? e.extra.application_id : void 0]);
            return {
                activity: t,
                embeddedActivity: (0, i.bG)([r.Ay], () => r.Ay.getEmbeddedActivityForUserId(e.author_id, n?.id)),
                anyMatchingApplication: n ?? l,
                activityApplication: n,
                fallbackApplication: l,
            };
        },
    },
);
