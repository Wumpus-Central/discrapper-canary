var l = n(308528),
    r = n(138399),
    i = n(355622),
    a = n(428249),
    o = n(451909),
    s = n(138298),
    u = n(940382),
    c = n(799704),
    d = n(734057),
    f = n(710272),
    h = n(381941);
n.d(
    t,
    {},
    {
        p: async function (e) {
            let { userId: t, content: n, location: A, openChannel: S = !0, whenReady: T = !1, entry: m, nonce: g } = e,
                { valid: x, failureReason: E } = await (0, f.i)({ type: i.oU.NORMAL, content: n, channel: null });
            if (!x) throw Error(E);
            let p = S
                    ? await l.A.openPrivateChannel({ recipientIds: t, location: A })
                    : await l.A.getOrEnsurePrivateChannel(t),
                R = d.A.getChannel(p);
            if (null == R) throw Error("Failed to open private channel");
            let C = c.Ay.getSidebarState(c.fe);
            if (
                (S && C?.type === u.PE.VIEW_MESSAGE_REQUEST && C.channelId === R.id && s.A.closeChannelSidebar(c.fe),
                null != m)
            )
                (0, a.d)({
                    channel: R,
                    content: n,
                    entry: m,
                    whenReady: T,
                    doNotNotifyOnError: !1,
                    location: h.Hx.USER_PROFILE,
                });
            else {
                let e = o.Ay.parse(R, n);
                return r.A.sendMessage(R.id, e, T, { location: h.Hx.USER_PROFILE, nonce: g });
            }
        },
    },
);
