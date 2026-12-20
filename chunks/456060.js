var a = e(287809),
    i = e(562153),
    r = e(652215),
    l = e(146587),
    u = e(167421);
function o(t, n, e) {
    return t.author.id === e
        ? l.intl.string(u.default["8B3U5O"])
        : l.intl.formatToPlainString(u.default["d/qbC0"], { username: (0, i.mG)(n.guild_id, n.id, t.author) });
}
function s(t, n, e, i, r) {
    if (t.author.id === i) {
        if (e.isPrivate()) {
            let t = a.default.getUser(e.getRecipientId());
            if (null != t)
                return r
                    ? l.intl.formatToPlainString(l.t.JddpN2, { username: t.globalName, appName: n })
                    : l.intl.formatToPlainString(l.t.gYVkSW, { username: t.globalName, appName: n });
        }
        return r
            ? l.intl.formatToPlainString(l.t["2N1kNS"], { appName: n })
            : l.intl.formatToPlainString(l.t.IA6uDV, { appName: n });
    }
    return r
        ? l.intl.formatToPlainString(l.t.XE8axA, { username: t.author.globalName, appName: n })
        : l.intl.formatToPlainString(l.t.hgcjOn, { username: t.author.globalName, appName: n });
}
e.d(
    n,
    {},
    {
        BE: function (t, n, e, a, i) {
            switch (t.activity?.type) {
                case r.xL.LISTEN:
                case r.xL.WATCH:
                case r.xL.JOIN:
                    return l.intl.string(i ? l.t.x1UXGR : l.t["Ek+51n"]);
                case r.xL.STREAM_REQUEST:
                    return o(t, e, a);
                case r.xL.JOIN_REQUEST:
                default:
                    return s(t, n, e, a, !0);
            }
        },
        SJ: function (t) {
            let { activityActionType: n, maxPartySize: e, partySize: a } = t;
            return n === r.xL.STREAM_REQUEST
                ? ""
                : n === r.xL.LISTEN
                  ? e > 0
                      ? l.intl.formatToPlainString(l.t.Zogoou, { partySize: a, maxPartySize: e })
                      : l.intl.formatToPlainString(l.t.UGei0j, { partySize: a })
                  : e > 0
                    ? l.intl.formatToPlainString(l.t.gLu7NU, { partySize: a, maxPartySize: e })
                    : l.intl.formatToPlainString(l.t["65JnWC"], { partySize: a });
        },
        Wf: o,
        YC: s,
        n$: function (t, n, e) {
            switch (n) {
                case r.xL.LISTEN:
                    return l.intl.formatToPlainString(l.t["/8czH4"], { name: t });
                case r.xL.WATCH:
                    return l.intl.formatToPlainString(l.t.BBJXVk, { name: t });
                case r.xL.JOIN:
                    return e ? void 0 : l.intl.string(l.t.pkq6Vq);
                case r.xL.STREAM_REQUEST:
                    return l.intl.string(u.default.DKHhec);
                case r.xL.JOIN_REQUEST:
                default:
                    return l.intl.string(l.t.Ckxb6j);
            }
        },
        uk: function (t, n, e) {
            return t.author.id === e
                ? l.intl.string(u.default["8B3U5O"])
                : l.intl.format(u.default["d/qbC0"], { username: (0, i.mG)(n.guild_id, n.id, t.author) });
        },
    },
);
