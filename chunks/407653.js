var n = t(477900);
t(582128);
var a = t(514042),
    i = t(666476),
    r = t(490707);
function s(e) {
    let { projectId: l, attachmentId: t, className: i } = e,
        { src: s, gone: u, handleError: o } = (0, r._)(l, t);
    return null == s || u
        ? (0, n.jsx)(a.FileIcon, { size: "xs", color: "currentColor", className: i })
        : (0, n.jsx)("img", { src: s, alt: "", className: i, onError: o });
}
t.d(
    l,
    {},
    {
        A: function (e) {
            let { projectId: l, file: t, className: r } = e;
            return null != l && null != t && i.XB.has(t.content_type)
                ? (0, n.jsx)(s, { projectId: l, attachmentId: t.id, className: r })
                : (0, n.jsx)(a.FileIcon, { size: "xs", color: "currentColor", className: r });
        },
    },
);
