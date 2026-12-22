(n(938796), n(321073));
var i = n(477900),
    r = n(477782),
    a = n(192308),
    s = n(465532),
    l = n(966608),
    o = n(626584),
    d = n(151282),
    u = n(859403),
    c = n(551640),
    _ = n(566908),
    E = n(896455),
    f = n(23395),
    A = n(381941),
    h = n(146587);
function I(e) {
    let {
        channel: t,
        defaultValue: r = (0, _.US)(),
        message: s,
        onSubmit: o,
        onClear: d,
        entryPoint: u,
        isEditing: c = !1,
    } = e;
    (0, _.q8)({ entryPoint: u, isEditing: c, channelId: t.id });
    let f =
        o ??
        (null != s
            ? (e) => {
                  l.A.sendMessage(t.id, s, void 0, { scheduledTimestamp: e, location: A.Hx.APP_COMMAND });
              }
            : void 0);
    (0, a.mM)(
        async () => {
            let { default: e } = await Promise.resolve().then(n.bind(n, 896455));
            return (n) => (0, i.jsx)(e, { ...n, channel: t, defaultValue: r, onSubmit: f, onClear: d });
        },
        { modalKey: E.t },
    );
}
(new o.A("Scheduled Messages"),
    n.d(
        t,
        {},
        {
            CI: function (e) {
                let { scheduledMessage: t } = e;
                ((0, _.q8)({ entryPoint: c.t.INBOX, isEditing: !0, channelId: t.createArgs.channelId }),
                    (0, a.mM)(
                        async () => {
                            let { default: e } = await Promise.resolve().then(n.bind(n, 23395));
                            return (n) => (0, i.jsx)(e, { ...n, scheduledMessage: t });
                        },
                        { modalKey: f.B },
                    ));
            },
            XM: async function (e) {
                let { scheduledMessageId: t, content: n, flags: i } = e;
                try {
                    (await (0, d.Eg)({ scheduledMessageId: t, content: n, flags: i }), (0, u.kb)());
                } catch (e) {
                    (0, u.xP)(e.message);
                }
            },
            e0: I,
            fK: async function (e) {
                try {
                    (await (0, d.fK)(e), (0, u.Ki)());
                } catch (e) {
                    (0, u.Do)(e.message);
                }
            },
            s: function (e) {
                let { channel: t } = e,
                    n = (0, _.FF)().map((e) =>
                        (0, i.jsx)(
                            r.Dr,
                            {
                                id: e.label,
                                label: e.label,
                                action: () =>
                                    s.A.changeScheduledMessage(t.id, { scheduledTimestamp: e.value.toISOString() }),
                            },
                            e.label,
                        ),
                    );
                return (
                    n.push(
                        (0, i.jsxs)(i.Fragment, {
                            children: [
                                (0, i.jsx)(r.bX, {}),
                                (0, i.jsx)(
                                    r.Dr,
                                    {
                                        id: "custom-time",
                                        label: h.intl.string(h.t.stHooC),
                                        action: () => I({ channel: t, entryPoint: c.t.ATTACH_MENU }),
                                    },
                                    "custom-time",
                                ),
                            ],
                        }),
                    ),
                    n
                );
            },
            tu: async function (e) {
                try {
                    (await (0, d.mk)(e), (0, u.Re)());
                } catch (e) {
                    (0, u.kM)(e.message);
                }
            },
        },
    ));
