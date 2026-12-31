var l = n(477900);
n(582128);
var r = n(514042),
    i = n(666476),
    a = n(490707);
function s(e) {
    let { projectId: t, attachmentId: n, className: i } = e,
        { src: s, gone: u, handleError: o } = (0, a._)(t, n);
    return null == s || u
        ? (0, l.jsx)(r.FileIcon, { size: "xs", color: "currentColor", className: i })
        : (0, l.jsx)("img", { src: s, alt: "", className: i, onError: o });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { projectId: t, file: n, className: a } = e;
            return null != t && null != n && i.XB.has(n.content_type)
                ? (0, l.jsx)(s, { projectId: t, attachmentId: n.id, className: a })
                : (0, l.jsx)(r.FileIcon, { size: "xs", color: "currentColor", className: a });
        },
    },
);
