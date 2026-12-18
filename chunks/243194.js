var n = r(732276),
    a = r(976860),
    i = r(31717),
    o = r(287809),
    l = r(17154),
    s = r(913834),
    c = r(560307),
    d = r(975565);
function u() {
    s.A.setState((e) => {
        let { requestId: t } = e;
        return { requestId: t + 1 };
    });
}
function p(e) {
    let t = (0, c.LJ)();
    (null != t.channelId && n.A.clearAll(t.channelId, i.C.ChannelMessage),
        (0, c.KH)({ ...c.PX, ...e }),
        (0, c.NR)(),
        s.A.setState({
            pendingPrefill: null,
            projectId: e.projectId,
            messageContext: e.messageContext,
            messageContextUserId: o.default.getCurrentUser()?.id,
        }),
        u());
}
r.d(
    t,
    {},
    {
        CN: function () {
            s.A.setState({ pendingPrefill: null });
        },
        ES: function () {
            let e = s.A.getState().pendingPrefill;
            null != e && e.userId === o.default.getCurrentUser()?.id && p(e.draft);
        },
        tr: function (e) {
            let t = o.default.getCurrentUser()?.id;
            if (null == t) return;
            let r = (0, c.LJ)(),
                n = 0 === (0, d.If)(r).length ? r : { ...r, attachments: (0, d.Sz)(r) };
            ((0, a.pX)((0, l.JQ)("home")),
                (0, c.RW)(n, e)
                    ? ((0, c.KH)({ messageContext: e.messageContext }),
                      (0, c.NR)(),
                      s.A.setState({ pendingPrefill: null, messageContext: e.messageContext, messageContextUserId: t }),
                      u())
                    : (0, c.I)(n, e)
                      ? s.A.setState({ pendingPrefill: { draft: e, userId: t } })
                      : p(e));
        },
    },
);
