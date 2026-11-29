var n = t(477900);
t(582128);
var a = t(514042),
    r = t(666476),
    i = t(490707);
function s(e) {
    let { projectId: l, attachmentId: t, className: r } = e,
        { src: s, gone: u, handleError: o } = (0, i._)(l, t);
    return null == s || u
        ? (0, n.jsx)(a.FileIcon, { size: "xs", color: "currentColor", className: r })
        : (0, n.jsx)("img", { src: s, alt: "", className: r, onError: o });
}
t.d(
    l,
    {},
    {
        A: function (e) {
            let { projectId: l, file: t, className: i } = e;
            return null != l && null != t && r.XB.has(t.content_type)
                ? (0, n.jsx)(s, { projectId: l, attachmentId: t.id, className: i })
                : (0, n.jsx)(a.FileIcon, { size: "xs", color: "currentColor", className: i });
        },
    },
);
