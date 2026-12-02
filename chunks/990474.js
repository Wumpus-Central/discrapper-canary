var l = t(477900),
    a = t(582128),
    i = t(855986),
    r = t(314116),
    s = t(866665),
    o = t(821609),
    c = t(721768),
    u = t(842209),
    d = t(392054),
    m = t(332173),
    h = t(406704),
    p = t(253932),
    x = t(734057),
    g = t(31717),
    j = t(576705),
    f = t(309010),
    A = t(188567),
    y = t(652215),
    I = t(73510);
t(827669);
var k = t(792996);
function C(e, n, t, l, a) {
    null != e &&
        ("" !== g.A.getDraft(e, g.C.ChannelMessage)
            ? (0, r.A)({
                  title: k.intl.string(k.t.pe26Cj),
                  subtitle: k.intl.string(k.t["+awCIy"]),
                  confirmText: k.intl.string(k.t.VkKicb),
                  onConfirm: () => i(),
                  onCloseCallback: () => {
                      A._.dispatch(y.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: e });
                  },
              })
            : i());
    function i() {
        if (null == e) return;
        let i = x.A.getChannel(e);
        if (null == i) return;
        let { command: r, application: s } = u.EW({ channel: i, type: "channel" }, t, a);
        if (null != r && r.untranslatedName === n) {
            A._.dispatch(y.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: e });
            let n =
                null != s
                    ? {
                          type: d.Hf.APPLICATION,
                          id: s.id,
                          icon: s.icon,
                          name: s?.bot?.username ?? s.name,
                          application: s,
                      }
                    : null;
            (c.Gf({ channelId: e, command: null, section: null }),
                c.Gf({ channelId: e, command: r, section: n, location: l }));
        }
    }
}
function v(e) {
    let { node: n, stateKey: t, children: r } = e,
        s = (0, i.bG)([x.A, f.Ay], () => x.A.getChannel(n.channelId ?? f.Ay.getChannelId()), [n.channelId]),
        { hasSendMessagePerm: o, hasUseAppCommandsPerm: c } = (0, i.cf)([j.A], () => ({
            hasSendMessagePerm: j.A.can(y.xBc.SEND_MESSAGES, s),
            hasUseAppCommandsPerm: j.A.can(y.xBc.USE_APPLICATION_COMMANDS, s),
        })),
        g = void 0 !== s ? { type: "channel", channel: s } : { type: "contextless" },
        { command: A } = u.D3(g, n.commandKey ?? ""),
        k = p.D_.useSetting(),
        v = a.useMemo(() => {
            if (null == A || null == s || A.untranslatedName !== n.commandName || k) return !1;
            let e = s.isPrivate();
            if ((0, h.UJ)(s) || (!e && !o)) return !1;
            let t = A?.applicationId === I.Ik.BUILT_IN;
            return !!e || !!t || !!c;
        }, [s, A, o, c, n.commandName, k]),
        E = a.useCallback(
            (e) => {
                (e?.stopPropagation(),
                    null != s &&
                        null != n.commandName &&
                        null != n.commandKey &&
                        C(s.id, n.commandName, n.commandKey, d.Oh.MENTION));
            },
            [s, n.commandKey, n.commandName],
        );
    return v
        ? (0, l.jsxs)(m.A, { role: "link", onClick: E, children: ["/", r] }, t)
        : (0, l.jsxs)("span", { children: ["/", r] });
}
t.d(
    n,
    {},
    {
        Ay: function (e) {
            return { react: (e, n, t) => (0, l.jsx)(v, { node: e, stateKey: t.key, children: n(e.content, t) }) };
        },
        Ml: C,
        Oh: function (e) {
            let { command: n, onClick: t } = e,
                a = (0, i.bG)([f.Ay], () => f.Ay.getChannelId());
            return (0, l.jsx)(s.m, {
                text: n.displayDescription,
                position: "top",
                children: (0, l.jsx)(o.$, {
                    size: "sm",
                    variant: "secondary",
                    onClick: function (e) {
                        (e?.stopPropagation(),
                            C(a, n.untranslatedName, n.id, d.Oh.POPULAR_COMMANDS, n.applicationId),
                            t?.(n.id));
                    },
                    text: `/${n.displayName}`,
                }),
            });
        },
        gn: v,
    },
);
