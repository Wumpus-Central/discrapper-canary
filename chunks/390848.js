var i = c(582128),
    n = c(393426);
c.d(
    a,
    {},
    {
        I: function (e) {
            let {
                    userId: a,
                    applicationId: c,
                    isGameRelationship: t,
                    location: p,
                    onConfirm: u,
                    onSuccess: l,
                    onCancel: s,
                    onFinally: d,
                } = e,
                r = i.useCallback(() => {
                    n.A.cancelFriendRequest({ userId: a, applicationId: t ? c : null, location: p });
                }, [c, t, p, a]);
            return {
                acceptFriendRequest: i.useCallback(() => {
                    n.A.maybeConfirmFriendRequestAccept({
                        userId: a,
                        applicationId: t ? c : null,
                        location: p,
                        onConfirm: u,
                        onSuccess: l,
                        onCancel: s,
                        onFinally: d,
                    });
                }, [c, t, p, s, u, d, l, a]),
                cancelFriendRequest: r,
            };
        },
    },
);
