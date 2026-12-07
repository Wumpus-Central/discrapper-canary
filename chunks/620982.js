var i = t(855986),
    l = t(46653),
    s = t(470710);
t.d(
    n,
    {},
    {
        A: function (e) {
            return (0, i.cf)([s.A, l.default], () => {
                let n = s.A.getCall(e),
                    t = l.default.getId(),
                    i = null != n && null != t && n.ringing.includes(t);
                return { isIncomingCall: i, isOngoingCall: s.A.isCallActive(e) && !i };
            });
        },
    },
);
