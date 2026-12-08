var n = t(582128),
    a = t(855986),
    i = t(73153),
    r = t(183011),
    s = t(989145);
let u = 221552 == t.j ? [] : null,
    o = new Set();
function d(e) {
    o.has(e) ||
        (o.add(e),
        (0, s.Y7)(e)
            .then((l) => {
                i.h.dispatch({
                    type: "CONJURE_STORED_ATTACHMENTS_FETCHED",
                    projectId: e,
                    attachments: [...l].reverse(),
                });
            })
            .catch((e) => {
                console.error("[conjure] stored attachment list failed", e);
            })
            .finally(() => o.delete(e)));
}
t.d(
    l,
    {},
    {
        IP: d,
        Od: function (e, l) {
            let t = (0, a.bG)([r.A], () => r.A.getAttachment(l), [l]),
                s = null == t;
            return (
                n.useEffect(() => {
                    !s ||
                        null == e ||
                        r.A.wasLookedUp(l) ||
                        (i.h.dispatch({ type: "CONJURE_STORED_ATTACHMENT_LOOKUP", attachmentId: l }), d(e));
                }, [s, e, l]),
                t
            );
        },
        rU: function (e) {
            return (0, a.bG)([r.A], () => r.A.getAttachments(e) ?? u, [e]);
        },
    },
);
