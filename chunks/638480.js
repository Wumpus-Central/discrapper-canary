var r = n(487329),
    i = n(562153),
    l = n(652215),
    a = n(146587);
n.d(
    t,
    {},
    {
        A: function (e, t, n, o) {
            if (e.state === l.XYD.RECONNECTING) {
                let e = (0, r.B1)(r.iy.STREAM_RECONNECTING)?.errorCode;
                return {
                    mainText: a.intl.string(a.t["pdFFK+"]),
                    supportingText: a.intl.string(a.t["+PuO2N"]),
                    errorCodeText: a.intl.formatToPlainString(a.t.ejOT95, { errorCode: e }),
                };
            }
            return e.state === l.XYD.PAUSED
                ? n
                    ? { mainText: a.intl.string(a.t["5q17w5"]), supportingText: a.intl.string(a.t.LV1NSN) }
                    : {
                          mainText: a.intl.string(a.t["5q17w5"]),
                          supportingText: a.intl.formatToPlainString(a.t.meVVlb, {
                              username: i.Ay.getName(e.guildId, e.channelId, t),
                          }),
                      }
                : o
                  ? { mainText: a.intl.string(a.t.JmaKtK), supportingText: a.intl.string(a.t["hC3+BD"]) }
                  : null;
        },
    },
);
