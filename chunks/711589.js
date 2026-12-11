var n = i(855986),
    l = i(616356),
    s = i(46653),
    a = i(734057),
    r = i(279250),
    c = i(652215),
    d = i(146587);
i.d(
    t,
    {},
    {
        K: function (e) {
            let t = e?.channelId,
                i = (0, n.bG)([a.A], () => a.A.getChannel(t), [t]),
                [o, u] = (0, r.zP)(i),
                { activeStream: h, isOwnStream: m } = (0, n.cf)(
                    [l.A, s.default],
                    () => ({
                        activeStream: l.A.getActiveStreamForApplicationStream(e),
                        isOwnStream: null != e && e.ownerId === s.default.getId(),
                    }),
                    [e],
                ),
                A = null != h && h.state !== c.XYD.ENDED;
            return {
                ...(function (e, t, i) {
                    let n =
                        null != i
                            ? (function (e) {
                                  switch (e) {
                                      case r.OT.REMOTE_MODE:
                                          return d.intl.string(d.t["1i3tSY"]);
                                      case r.OT.CHANNEL_FULL:
                                          return d.intl.string(d.t.elyVbv);
                                      case r.OT.NO_PERMISSION:
                                          return d.intl.string(d.t.pgUTZC);
                                      case r.OT.AGE_RESTRICTED:
                                          return d.intl.string(d.t.b5FqhF);
                                  }
                              })(i)
                            : null;
                    if (e || t) {
                        let t = e ? d.intl.string(d.t.XvBdeT) : d.intl.string(d.t["JH1SJ+"]);
                        return { actionString: t, actionAriaLabel: null != n ? `${t}: ${n}` : `${t}` };
                    }
                    let l = d.intl.string(d.t["7Xq/nV"]);
                    return { actionString: n ?? l, actionAriaLabel: `${l}: ${n ?? d.intl.string(d.t["9C444m"])}` };
                })(m, A, u),
                canWatch: o,
                isWatching: A,
                channel: i,
            };
        },
    },
);
