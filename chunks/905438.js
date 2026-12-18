var n = r(582128),
    a = r(855986),
    i = r(261986);
r.d(
    t,
    {},
    {
        A: function (e, t) {
            let r = (0, a.bG)([i.A], () => i.A.getAccountId());
            return (
                n.useLayoutEffect(() => i.A.requestPullRequest(e, t), [e, t, r]),
                (0, a.bG)([i.A], () => i.A.getPullRequestDetails(e, t), [e, t])
            );
        },
    },
);
