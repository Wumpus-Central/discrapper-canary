var i = n(477900),
    r = n(582128),
    a = n(855986),
    s = n(314116),
    l = n(866665),
    o = n(43990),
    d = n(721768),
    c = n(842209),
    u = n(392054),
    _ = n(332173),
    E = n(406704),
    A = n(253932),
    f = n(734057),
    h = n(31717),
    I = n(576705),
    p = n(309010),
    m = n(203982),
    g = n(652215),
    T = n(73510);
n(827669);
var S = n(146587);
function N(e, t, n, i, r) {
    null != e &&
        ("" !== h.A.getDraft(e, h.C.ChannelMessage)
            ? (0, s.A)({
                  title: S.intl.string(S.t.pe26Cj),
                  subtitle: S.intl.string(S.t["+awCIy"]),
                  confirmText: S.intl.string(S.t.VkKicb),
                  onConfirm: () => a(),
                  onCloseCallback: () => {
                      m._.dispatch(g.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: e });
                  },
              })
            : a());
    function a() {
        if (null == e) return;
        let a = f.A.getChannel(e);
        if (null == a) return;
        let { command: s, application: l } = c.EW({ channel: a, type: "channel" }, n, r);
        if (null != s && s.untranslatedName === t) {
            m._.dispatch(g.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: e });
            let t =
                null != l
                    ? {
                          type: u.Hf.APPLICATION,
                          id: l.id,
                          icon: l.icon,
                          name: l?.bot?.username ?? l.name,
                          application: l,
                      }
                    : null;
            (d.Gf({ channelId: e, command: null, section: null }),
                d.Gf({ channelId: e, command: s, section: t, location: i }));
        }
    }
}
function C(e) {
    let { node: t, stateKey: n, children: s } = e,
        l = (0, a.bG)([f.A, p.Ay], () => f.A.getChannel(t.channelId ?? p.Ay.getChannelId()), [t.channelId]),
        { hasSendMessagePerm: o, hasUseAppCommandsPerm: d } = (0, a.cf)([I.A], () => ({
            hasSendMessagePerm: I.A.can(g.xBc.SEND_MESSAGES, l),
            hasUseAppCommandsPerm: I.A.can(g.xBc.USE_APPLICATION_COMMANDS, l),
        })),
        h = void 0 !== l ? { type: "channel", channel: l } : { type: "contextless" },
        { command: m } = c.D3(h, t.commandKey ?? ""),
        S = A.D_.useSetting(),
        C = r.useMemo(() => {
            if (null == m || null == l || m.untranslatedName !== t.commandName || S) return !1;
            let e = l.isPrivate();
            if ((0, E.UJ)(l) || (!e && !o)) return !1;
            let n = m?.applicationId === T.Ik.BUILT_IN;
            return !!e || !!n || !!d;
        }, [l, m, o, d, t.commandName, S]),
        O = r.useCallback(
            (e) => {
                (e?.stopPropagation(),
                    null != l &&
                        null != t.commandName &&
                        null != t.commandKey &&
                        N(l.id, t.commandName, t.commandKey, u.Oh.MENTION));
            },
            [l, t.commandKey, t.commandName],
        );
    return C
        ? (0, i.jsxs)(_.A, { role: "link", onClick: O, children: ["/", s] }, n)
        : (0, i.jsxs)("span", { children: ["/", s] });
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            return { react: (e, t, n) => (0, i.jsx)(C, { node: e, stateKey: n.key, children: t(e.content, n) }) };
        },
        Ml: N,
        Oh: function (e) {
            let { command: t, onClick: n } = e,
                r = (0, a.bG)([p.Ay], () => p.Ay.getChannelId());
            return (0, i.jsx)(l.m, {
                text: t.displayDescription,
                position: "top",
                children: (0, i.jsx)(o.$, {
                    size: "sm",
                    variant: "secondary",
                    onClick: function (e) {
                        (e?.stopPropagation(),
                            N(r, t.untranslatedName, t.id, u.Oh.POPULAR_COMMANDS, t.applicationId),
                            n?.(t.id));
                    },
                    text: `/${t.displayName}`,
                }),
            });
        },
        gn: C,
    },
);
