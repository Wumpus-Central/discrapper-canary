let n, l;
var s = a(151754),
    r = a.n(s),
    i = a(858899),
    d = a(287809),
    u = a(617608),
    o = a(396055),
    c = a(385703),
    p = a(649724);
let m = {
    threadPrompt: void 0,
    privateThreadPrompt: void 0,
    attachments: void 0,
    attachmentSessionId: void 0,
    text: "",
    richValue: void 0,
    channelId: null,
    projectId: null,
    messageContext: null,
};
function h() {
    return null != n && n.userId === d.default.getCurrentUser()?.id ? n.draft : (c.A.getHomeDraft() ?? m);
}
function g() {
    if ((clearTimeout(l), null != n)) {
        let e = n;
        ((n = void 0), e.userId === d.default.getCurrentUser()?.id && (0, o.Tn)(e.draft));
    }
    try {
        p.A.flush();
    } catch {
        (0, i.P0)({
            text: "Could not save your Cap draft locally. Keep this window open and copy your draft.",
            variant: "critical",
        });
    }
}
function f(e, t) {
    let a = e.messageContext,
        n = t.messageContext;
    return a?.messageId != null && n?.messageId != null && a.messageId === n.messageId && a.channelId === n.channelId;
}
a.d(
    t,
    {},
    {
        I: function (e, t) {
            return (
                !f(e, t) &&
                ((e.attachments?.length ?? 0) > 0 ||
                    "" !== e.text.trim() ||
                    null != e.messageContext ||
                    null != e.projectId) &&
                ((e.attachments?.length ?? 0) > 0 ||
                    !r()(
                        { text: e.text, projectId: e.projectId, messageContext: e.messageContext },
                        { text: t.text, projectId: t.projectId, messageContext: t.messageContext },
                    ))
            );
        },
        KH: function (e) {
            let t = d.default.getCurrentUser()?.id;
            if (null == t) return;
            let a = { ...h(), ...e };
            ((a.messageContext = (0, u.w)(a.messageContext)),
                r()(a, h()) || ((n = { userId: t, draft: a }), clearTimeout(l), (l = setTimeout(g, 300))));
        },
        LJ: h,
        NR: g,
        PX: m,
        RW: f,
    },
);
