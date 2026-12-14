var n = l(477900);
l(582128);
var i = l(514042),
    a = l(666476),
    r = l(490707);
function u(e) {
    let { projectId: t, attachmentId: l, className: a } = e,
        { src: u, gone: s, handleError: o } = (0, r._)(t, l);
    return null == u || s
        ? (0, n.jsx)(i.FileIcon, { size: "xs", color: "currentColor", className: a })
        : (0, n.jsx)("img", { src: u, alt: "", className: a, onError: o });
}
l.d(
    t,
    {},
    {
        A: function (e) {
            let { projectId: t, file: l, className: r } = e;
            return null != t && null != l && a.XB.has(l.content_type)
                ? (0, n.jsx)(u, { projectId: t, attachmentId: l.id, className: r })
                : (0, n.jsx)(i.FileIcon, { size: "xs", color: "currentColor", className: r });
        },
    },
);
