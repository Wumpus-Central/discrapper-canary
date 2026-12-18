var t,
    r = i(284009),
    l = i.n(r),
    a = i(308528),
    d = i(966608),
    o = i(451909),
    s = i(734057),
    u = i(45938),
    h = i(381941),
    f = (((t = {}).ACTION = "action"), (t.LOOP = "loop"), (t.IDLE = "idle"), t);
i.d(
    n,
    {},
    {
        UN: async function (e, n) {
            if (null == n) throw Error("giftCode must be defined");
            if (null == e) throw Error("Recipient must be defined");
            let i = await a.default.openPrivateChannel({ recipientIds: e.id }).then((e) => {
                    let n = s.A.getChannel(e);
                    if ((l()(null != n, "PrivateChannel is null"), null == n)) throw Error("Channel must be defined");
                    return n;
                }),
                t = (0, u.Zq)(n);
            return d.A.sendMessage(i.id, o.Ay.parse(i, t), void 0, {
                isGiftLinkSentOnBehalfOfUser: !0,
                location: h.Hx.GIFTING,
            });
        },
        oA: f,
        yE: function (e) {},
    },
);
