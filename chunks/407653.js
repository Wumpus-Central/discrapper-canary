var n = l(477900);
l(582128);
var r = l(514042),
    i = l(666476),
    a = l(490707);
function s(e) {
    let { projectId: t, attachmentId: l, className: i } = e,
        { src: s, gone: u, handleError: o } = (0, a._)(t, l);
    return null == s || u
        ? (0, n.jsx)(r.FileIcon, { size: "xs", color: "currentColor", className: i })
        : (0, n.jsx)("img", { src: s, alt: "", className: i, onError: o });
}
l.d(
    t,
    {},
    {
        A: function (e) {
            let { projectId: t, file: l, className: a } = e;
            return null != t && null != l && i.XB.has(l.content_type)
                ? (0, n.jsx)(s, { projectId: t, attachmentId: l.id, className: a })
                : (0, n.jsx)(r.FileIcon, { size: "xs", color: "currentColor", className: a });
        },
    },
);
