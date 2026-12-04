var i = n(882035),
    r = n(121894),
    a = n(52133);
n(661191);
let s = {},
    l = (0, i.h)((e) => ({
        pollsByChannelId: {},
        pollsByMessageId: {},
        updatePollState(t, n, i) {
            (0, r.r)(() => {
                e((e) => {
                    let r = i(e.pollsByChannelId[t]?.[n]);
                    return {
                        pollsByChannelId: { ...e.pollsByChannelId, [t]: { ...e.pollsByChannelId[t], [n]: r } },
                        pollsByMessageId: { ...e.pollsByMessageId, [n]: r },
                    };
                });
            });
        },
    }));
n.d(
    t,
    {},
    {
        A2: function (e, t, n) {
            l.getState().updatePollState(e, t, n);
        },
        Jm: function () {
            (0, r.r)(() => {
                l.setState({ pollsByChannelId: {}, pollsByMessageId: {} });
            });
        },
        d$: function (e) {
            return l((t) => t.pollsByChannelId[e] ?? s, a.A);
        },
        xt: function (e, t) {
            return l.getState().pollsByChannelId[e]?.[t];
        },
    },
);
