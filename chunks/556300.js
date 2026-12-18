var i = n(477900);
n(582128);
var r = n(192308),
    a = n(332173),
    s = n(37632),
    l = n(665303),
    o = n(753502),
    d = n(734057),
    c = n(987877),
    u = n(143145);
function _(e) {
    let { node: t, output: n, state: _, options: E } = e,
        f = d.A.getChannel(t.channelId),
        A = _.noStyleAndInteraction
            ? void 0
            : (e) => {
                  (E.shouldStopPropagation && e?.stopPropagation(),
                      (0, c.o)(t.guildId, t.channelId, t.messageId, t.conversationId),
                      E.shouldCloseDefaultModals && (0, r.s7)());
              },
        h = (0, l.A)({ channelId: t.channelId, originalLink: t.originalLink, messageId: t.messageId }),
        I = !_.noStyleAndInteraction && null != t.channelId && (null != f || null != t.originalLink),
        p = I && null != f && null == t.messageId;
    return (0, i.jsxs)(
        a.A,
        {
            role: "link",
            onClick: A,
            onContextMenu: I ? h : void 0,
            onMouseDown: p ? o.qQ : void 0,
            onClickCapture: p ? (e) => (0, o.Ay)(e, f) : void 0,
            onAuxClick: p ? (e) => (0, o.Ay)(e, f) : void 0,
            className: "channelMention",
            children: [
                null != t.inContent ? n(t.inContent, _) : null,
                null != t.inContent ? (0, i.jsx)(s.A, {}) : null,
                (0, u.tj)(t, n, _),
            ],
        },
        _.key,
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            return { react: (t, n, r) => (0, i.jsx)(_, { node: t, output: n, state: r, options: e }) };
        },
    },
);
