var i = n(435558),
    r = n.n(i),
    a = n(314116),
    s = n(308528),
    l = n(966608),
    o = n(155718),
    d = n(47167),
    u = n(143133),
    c = n(451909),
    _ = n(135621),
    E = n(551640),
    f = n(566908),
    A = n(970244),
    h = n(994500),
    I = n(287809),
    p = n(392054),
    m = n(73510),
    g = n(652215),
    T = n(146587),
    S = n(549462);
function N(e) {
    return e === g.Z86.GIF.title ? T.intl.string(T.t["0vrCgJ"]) : "";
}
let C = [
    ...r()(g.Z86)
        .values()
        .map((e) => ({
            id: e.commandId,
            untranslatedName: e.command,
            displayName: e.command,
            type: o.kc.CHAT,
            inputType: p.y$.BUILT_IN_INTEGRATION,
            applicationId: m.Ik.BUILT_IN,
            get untranslatedDescription() {
                return N(e.title);
            },
            get displayDescription() {
                return N(e.title);
            },
            options:
                e.type === g.p_j.GIF
                    ? [
                          {
                              name: "query",
                              displayName: "query",
                              type: o.n4.STRING,
                              get description() {
                                  return T.intl.string(T.t["+9g3Du"]);
                              },
                              get displayDescription() {
                                  return T.intl.string(T.t["+9g3Du"]);
                              },
                              required: !0,
                          },
                      ]
                    : [],
            integrationType: e.type,
            integrationTitle: e.title,
        }))
        .value(),
    {
        id: "-15",
        untranslatedName: "leave",
        displayName: "leave",
        type: o.kc.CHAT,
        inputType: p.y$.BUILT_IN,
        applicationId: m.Ik.BUILT_IN,
        get untranslatedDescription() {
            return T.intl.string((0, u.dU)(T.t["26C4oi"], S.default["8rory5"]));
        },
        get displayDescription() {
            return T.intl.string((0, u.dU)(T.t["26C4oi"], S.default["8rory5"]));
        },
        options: [
            {
                name: "silent",
                displayName: "silent",
                type: o.n4.BOOLEAN,
                get description() {
                    return T.intl.string(T.t.YH7PkD);
                },
                get displayDescription() {
                    return T.intl.string(T.t.bq3JXs);
                },
                required: !1,
            },
        ],
        predicate: (e) => {
            let { channel: t } = e;
            return null != t && t.isGroupDM();
        },
        execute: (e, t) => {
            let { channel: n } = t;
            if (null == n) return;
            let i = (0, d.m1)(n, I.default, h.A),
                r = T.intl.formatToPlainString(T.t.hJ5Ap4, { name: i }),
                o = T.intl.format(T.t.SSIVOu, { name: i }),
                u = e.find((e) => "silent" === e.name)?.value ?? !1;
            (n.isManaged() &&
                ((r = T.intl.formatToPlainString(T.t.hVGjEW, { name: i })),
                (o = T.intl.format(T.t.IK1Qvs, { name: i }))),
                (0, a.A)({
                    title: r,
                    subtitle: o,
                    confirmText: T.intl.string(T.t["26C4oi"]),
                    onConfirm: async function () {
                        if (null != n)
                            try {
                                await s.default.closePrivateChannel(n.id, void 0, u);
                            } catch (e) {
                                l.A.sendBotMessage(n.id, T.intl.string(T.t["YOsuT/"]));
                            }
                    },
                }));
        },
    },
    {
        id: "-19",
        untranslatedName: "schedule",
        displayName: "schedule",
        type: o.kc.CHAT,
        inputType: p.y$.BUILT_IN,
        applicationId: m.Ik.BUILT_IN,
        get untranslatedDescription() {
            return T.intl.string(T.t.Xw97sv);
        },
        get displayDescription() {
            return T.intl.string(T.t.Xw97sv);
        },
        options: [
            {
                name: "message",
                displayName: "message",
                type: o.n4.STRING,
                get description() {
                    return T.intl.string(T.t.WPXiIk);
                },
                get displayDescription() {
                    return T.intl.string(T.t.WPXiIk);
                },
                required: !0,
                get maxLength() {
                    return (0, _.a)();
                },
            },
        ],
        predicate: (e) => {
            let { channel: t } = e;
            return null != t && (0, f.kJ)(t);
        },
        execute: (e, t) => {
            let { channel: n } = t,
                i = e.find((e) => "message" === e.name)?.value;
            null != n &&
                "string" == typeof i &&
                "" !== i &&
                (0, A.e0)({ channel: n, message: c.Ay.parse(n, i), entryPoint: E.t.SLASH_COMMAND });
        },
    },
    {
        id: "-17",
        untranslatedName: "sticker",
        displayName: "sticker",
        type: o.kc.CHAT,
        inputType: p.y$.BUILT_IN_INTEGRATION,
        applicationId: m.Ik.BUILT_IN,
        get untranslatedDescription() {
            return T.intl.string(T.t.GUH9II);
        },
        get displayDescription() {
            return T.intl.string(T.t.GUH9II);
        },
        options: [
            {
                name: "query",
                displayName: "query",
                type: o.n4.STRING,
                get description() {
                    return T.intl.string(T.t.hIbHm1);
                },
                get displayDescription() {
                    return T.intl.string(T.t.hIbHm1);
                },
                required: !0,
            },
        ],
        integrationType: g.p_j.STICKER,
        integrationTitle: "sticker",
    },
];
n.d(t, {}, { A: C });
