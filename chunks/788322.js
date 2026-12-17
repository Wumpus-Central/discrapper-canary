var i = n(164636),
    r = n(596344),
    l = n(930125),
    a = n(282108),
    o = n(33358);
function d(e, t, n) {
    let d = (0, i.bG)([r.A], () => r.A.getMessage(e, t)),
        s = (0, o.P)(d);
    if (null == d) return [];
    let u = void 0 !== n ? (e) => e.url === n || e.id === n : (e) => (0, a.qo)({ type: l.D.Attachment, media: e }, s);
    return d?.attachments?.filter(u) ?? [];
}
function s(e, t, n) {
    let d = (0, i.bG)([r.A], () => r.A.getMessage(e, t)),
        s = (0, o.P)(d);
    if (null == d) return [];
    let u = void 0 !== n ? (e) => e.id === n : (e) => (0, a.qo)({ type: l.D.Embed, media: e }, s);
    return d?.embeds?.filter(u) ?? [];
}
function u(e, t, n) {
    let d = (0, i.bG)([r.A], () => r.A.getMessage(e, t)),
        s = (0, o.P)(d);
    if (null == d) return [];
    let u = void 0 !== n ? (e) => e.url === n : (e) => (0, a.qo)({ type: l.D.GenericMedia, media: e }, s);
    return (0, a.iu)(d).filter((e) => null != e.attachmentId && u(e));
}
n.d(
    t,
    {},
    {
        AG: u,
        Fx: s,
        Lt: d,
        ek: function (e, t) {
            let n = d(e, t),
                i = s(e, t),
                r = u(e, t);
            return n.length > 0 || i.length > 0 || r.length > 0;
        },
    },
);
