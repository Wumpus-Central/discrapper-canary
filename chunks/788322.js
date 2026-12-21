var i = n(164636),
    r = n(596344),
    l = n(930125),
    a = n(282108),
    o = n(33358);
function s(e, t, n) {
    let s = (0, i.bG)([r.A], () => r.A.getMessage(e, t)),
        d = (0, o.P)(s);
    if (null == s) return [];
    let g = void 0 !== n ? (e) => e.url === n || e.id === n : (e) => (0, a.qo)({ type: l.D.Attachment, media: e }, d);
    return s.getContentMessage().attachments.filter(g);
}
function d(e, t, n) {
    let s = (0, i.bG)([r.A], () => r.A.getMessage(e, t)),
        d = (0, o.P)(s);
    if (null == s) return [];
    let g = void 0 !== n ? (e) => e.id === n : (e) => (0, a.qo)({ type: l.D.Embed, media: e }, d);
    return s?.embeds?.filter(g) ?? [];
}
function g(e, t, n) {
    let s = (0, i.bG)([r.A], () => r.A.getMessage(e, t)),
        d = (0, o.P)(s);
    if (null == s) return [];
    let g = void 0 !== n ? (e) => e.url === n : (e) => (0, a.qo)({ type: l.D.GenericMedia, media: e }, d);
    return (0, a.iu)(s.getContentMessage()).filter((e) => null != e.attachmentId && g(e));
}
n.d(
    t,
    {},
    {
        AG: g,
        Fx: d,
        Lt: s,
        ek: function (e, t) {
            let n = s(e, t),
                i = d(e, t),
                r = g(e, t);
            return n.length > 0 || i.length > 0 || r.length > 0;
        },
    },
);
