var l = n(855986),
    r = n(587895),
    i = n(734057),
    a = n(217366),
    s = n(260498),
    u = n(426035),
    o = n(827813);
n.d(
    t,
    {},
    {
        YM: function () {
            let e = new Set();
            for (let t of o.A.getPinnedProjectIds()) {
                let n = (function (e) {
                    if (null == e || "user" !== e.install_scope) return null;
                    let t = (0, u.Du)(e);
                    return i.A.getDMFromUserId(t) ?? null;
                })(s.Ay.getProject(t));
                null != n && e.add(n);
            }
            return e;
        },
        nC: function (e) {
            return (0, l.cf)(
                [i.A, a.Ay, r.A],
                () => {
                    if (null == e || "user" !== e.install_scope)
                        return { dmChannelId: null, hasUnread: !1, mentionCount: 0 };
                    let t = r.A.getApplication(e.application_id)?.bot?.id ?? e.application_id,
                        n = i.A.getDMFromUserId(t) ?? null;
                    if (null == n) return { dmChannelId: null, hasUnread: !1, mentionCount: 0 };
                    let l = a.Ay.getMentionCount(n),
                        s = l > 0 || a.Ay.hasUnread(n);
                    return { dmChannelId: n, hasUnread: s, mentionCount: l };
                },
                [e],
            );
        },
    },
);
