var l = t(308528),
    a = t(966608),
    r = t(355622),
    i = t(428249),
    s = t(451909),
    o = t(138298),
    u = t(940382),
    c = t(799704),
    d = t(734057),
    S = t(710272),
    f = t(381941);
t.d(
    n,
    {},
    {
        p: async function (e) {
            let { userId: n, content: t, location: A, openChannel: T = !0, whenReady: h = !1, entry: m, nonce: x } = e,
                { valid: p, failureReason: R } = await (0, S.i)({ type: r.oU.NORMAL, content: t, channel: null });
            if (!p) throw Error(R);
            let g = T
                    ? await l.default.openPrivateChannel({ recipientIds: n, location: A })
                    : await l.default.getOrEnsurePrivateChannel(n),
                E = d.A.getChannel(g);
            if (null == E) throw Error("Failed to open private channel");
            let C = c.Ay.getSidebarState(c.fe);
            if (
                (T && C?.type === u.PE.VIEW_MESSAGE_REQUEST && C.channelId === E.id && o.A.closeChannelSidebar(c.fe),
                null != m)
            )
                (0, i.d)({
                    channel: E,
                    content: t,
                    entry: m,
                    whenReady: h,
                    doNotNotifyOnError: !1,
                    location: f.Hx.USER_PROFILE,
                });
            else {
                let e = s.Ay.parse(E, t);
                return a.A.sendMessage(E.id, e, h, { location: f.Hx.USER_PROFILE, nonce: x });
            }
        },
    },
);
