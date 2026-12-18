n(938796);
var s = n(477900),
    i = n(582128),
    l = n(665260),
    o = n(855986),
    a = n(966608),
    r = n(155718),
    c = n(355622),
    u = n(152678),
    d = n(46653),
    h = n(580745),
    p = n(71393),
    g = n(576705),
    m = n(203982),
    A = n(710272),
    f = n(145530),
    E = n(74096),
    S = n(205120),
    C = n(652215),
    _ = n(294920),
    b = n(13673);
function y(e) {
    let { value: t, channel: n, message: s } = e;
    return (0, A.i)({
        type: c.oU.EDIT,
        content: t,
        channel: n,
        hasStickers: s.stickerItems.length > 0 || s.stickers.length > 0,
        hasAttachments: s.attachments.length > 0,
        hasComponents: s.components.length > 0,
        restrictMentions: !1,
        respectCooldown: !1,
    });
}
function M(e) {
    let { channel: t, message: n } = e,
        { id: c } = t,
        { id: u } = n,
        m = t.getGuildId(),
        A = (0, o.bG)([p.A], () => p.A.getGuild(m), [m]),
        E = t.type === C.rbe.GUILD_ANNOUNCEMENT,
        M = null != A && A.features.has(C.GuildFeatures.NEWS),
        T = E && M,
        {
            editingMessage: N,
            editingTextValue: D,
            editingRichValue: k,
        } = (0, o.cf)(
            [h.A],
            () => ({
                editingMessage: h.A.getEditingMessage(c),
                editingTextValue: h.A.getEditingTextValue(c),
                editingRichValue: h.A.getEditingRichValue(c),
            }),
            [c],
        ),
        I = (0, o.bG)([d.default], () => d.default.getId()),
        j = i.useCallback(
            (e, s, i) => {
                let { content: o } = i,
                    c = g.A.can(C.xBc.MANAGE_MESSAGES, t),
                    u = null != N && null != N.author ? N.author.id : null,
                    d = T && (u === I || c),
                    h = { content: o, components: void 0 };
                if (n.hasFlag(C.pr7.IS_COMPONENTS_V2)) {
                    let e = n.components[0]?.type === r.I5.MEDIA_GALLERY,
                        t = n.components.filter((e) => e.type !== r.I5.TEXT_DISPLAY);
                    (t.splice(+!!e, 0, { type: r.I5.TEXT_DISPLAY, content: o, id: _.sm }),
                        (h.content = ""),
                        (h.components = t));
                }
                return (
                    d && null != N && (0, l.Lt)(N.flags, C.pr7.CROSSPOSTED)
                        ? f.A.confirmEdit(e, s, h)
                        : a.A.editMessage(e, s, h),
                    Promise.resolve()
                );
            },
            [N, T, I, t, n],
        ),
        v = i.useCallback((e) => (0, i.createElement)(x, { ...e, className: b.gM, key: u }), [u]);
    return null != D && null != k
        ? (0, s.jsx)(S.A, {
              ref: void 0,
              channel: t,
              message: n,
              textValue: D,
              richValue: k,
              onCancel: a.A.endEditMessage,
              onChange: a.A.updateEditMessage,
              onConfirmDelete: f.A.confirmDelete,
              saveMessage: j,
              validateEdit: y,
              children: v,
          })
        : null;
}
function x(e) {
    let {
            textValue: t,
            richValue: n,
            message: l,
            channel: o,
            onChange: a,
            onSubmit: r,
            onKeyDown: d,
            renderLeftAccessories: h,
        } = e,
        [p, g] = i.useState(!0),
        A = i.useCallback(() => g(!0), []),
        f = i.useCallback(() => g(!1), []);
    return (
        i.useEffect(
            () => (
                m._.subscribe(C.jej.TEXTAREA_FOCUS, A),
                m._.subscribe(C.jej.TEXTAREA_BLUR, f),
                () => {
                    (m._.unsubscribe(C.jej.TEXTAREA_FOCUS, A), m._.unsubscribe(C.jej.TEXTAREA_BLUR, f));
                }
            ),
            [A, f],
        ),
        (0, s.jsx)(
            u.Ay,
            {
                className: b.gM,
                textValue: t,
                richValue: n,
                channel: o,
                type: c.oU.EDIT,
                onChange: a,
                onSubmit: (e) => {
                    let { value: t } = e;
                    return r(t);
                },
                onKeyDown: d,
                focused: p,
                onFocus: A,
                onBlur: f,
                renderLeftAccessories: h,
            },
            l.id,
        )
    );
}
n.d(
    t,
    {},
    {
        Ay: function (e, t, n) {
            let { message: i, channel: l, compact: o } = e;
            return n
                ? (0, s.jsx)(M, { channel: l, message: i })
                : (0, s.jsx)(E.Ay, { message: i, content: t, compact: o ?? !1 });
        },
        Nr: x,
        R3: y,
    },
);
