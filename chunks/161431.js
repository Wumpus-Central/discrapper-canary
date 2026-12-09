var n = t(582128),
    a = t(855986),
    r = t(73153),
    i = t(183011),
    s = t(989145);
let u = 221552 == t.j ? [] : null,
    o = new Set();
function d(e) {
    o.has(e) ||
        (o.add(e),
        (0, s.Y7)(e)
            .then((l) => {
                r.h.dispatch({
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
            let t = (0, a.bG)([i.A], () => i.A.getAttachment(l), [l]),
                s = null == t;
            return (
                n.useEffect(() => {
                    !s ||
                        null == e ||
                        i.A.wasLookedUp(l) ||
                        (r.h.dispatch({ type: "CONJURE_STORED_ATTACHMENT_LOOKUP", attachmentId: l }), d(e));
                }, [s, e, l]),
                t
            );
        },
        rU: function (e) {
            return (0, a.bG)([i.A], () => i.A.getAttachments(e) ?? u, [e]);
        },
    },
);
