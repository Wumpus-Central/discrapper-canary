var i = n(287809),
    s = n(562153),
    l = n(652215),
    a = n(146587),
    r = n(902435);
function o(t, e, n) {
    return t.author.id === n
        ? a.intl.string(r.default["8B3U5O"])
        : a.intl.formatToPlainString(r.default["d/qbC0"], { username: (0, s.mG)(e.guild_id, e.id, t.author) });
}
function u(t, e, n, s, l) {
    if (t.author.id === s) {
        if (n.isPrivate()) {
            let t = i.default.getUser(n.getRecipientId());
            if (null != t)
                return l
                    ? a.intl.formatToPlainString(a.t.JddpN2, { username: t.globalName, appName: e })
                    : a.intl.formatToPlainString(a.t.gYVkSW, { username: t.globalName, appName: e });
        }
        return l
            ? a.intl.formatToPlainString(a.t["2N1kNS"], { appName: e })
            : a.intl.formatToPlainString(a.t.IA6uDV, { appName: e });
    }
    return l
        ? a.intl.formatToPlainString(a.t.XE8axA, { username: t.author.globalName, appName: e })
        : a.intl.formatToPlainString(a.t.hgcjOn, { username: t.author.globalName, appName: e });
}
n.d(
    e,
    {},
    {
        BE: function (t, e, n, i, s) {
            switch (t.activity?.type) {
                case l.xL.LISTEN:
                case l.xL.WATCH:
                case l.xL.JOIN:
                    return a.intl.string(s ? a.t.x1UXGR : a.t["Ek+51n"]);
                case l.xL.STREAM_REQUEST:
                    return o(t, n, i);
                case l.xL.JOIN_REQUEST:
                default:
                    return u(t, e, n, i, !0);
            }
        },
        SJ: function (t) {
            let { activityActionType: e, maxPartySize: n, partySize: i } = t;
            return e === l.xL.STREAM_REQUEST
                ? ""
                : e === l.xL.LISTEN
                  ? n > 0
                      ? a.intl.formatToPlainString(a.t.Zogoou, { partySize: i, maxPartySize: n })
                      : a.intl.formatToPlainString(a.t.UGei0j, { partySize: i })
                  : n > 0
                    ? a.intl.formatToPlainString(a.t.gLu7NU, { partySize: i, maxPartySize: n })
                    : a.intl.formatToPlainString(a.t["65JnWC"], { partySize: i });
        },
        Wf: o,
        YC: u,
        n$: function (t, e, n) {
            switch (e) {
                case l.xL.LISTEN:
                    return a.intl.formatToPlainString(a.t["/8czH4"], { name: t });
                case l.xL.WATCH:
                    return a.intl.formatToPlainString(a.t.BBJXVk, { name: t });
                case l.xL.JOIN:
                    return n ? void 0 : a.intl.string(a.t.pkq6Vq);
                case l.xL.STREAM_REQUEST:
                    return a.intl.string(r.default.DKHhec);
                case l.xL.JOIN_REQUEST:
                default:
                    return a.intl.string(a.t.Ckxb6j);
            }
        },
        uk: function (t, e, n) {
            return t.author.id === n
                ? a.intl.string(r.default["8B3U5O"])
                : a.intl.format(r.default["d/qbC0"], { username: (0, s.mG)(e.guild_id, e.id, t.author) });
        },
    },
);
