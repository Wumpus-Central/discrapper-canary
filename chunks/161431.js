var n = l(582128),
    r = l(855986),
    i = l(73153),
    a = l(183011),
    s = l(989145);
let u = 221552 == l.j ? [] : null,
    o = new Set();
function d(e) {
    o.has(e) ||
        (o.add(e),
        (0, s.Y7)(e)
            .then((t) => {
                i.h.dispatch({
                    type: "CONJURE_STORED_ATTACHMENTS_FETCHED",
                    projectId: e,
                    attachments: [...t].reverse(),
                });
            })
            .catch((e) => {
                console.error("[conjure] stored attachment list failed", e);
            })
            .finally(() => o.delete(e)));
}
l.d(
    t,
    {},
    {
        IP: d,
        Od: function (e, t) {
            let l = (0, r.bG)([a.A], () => a.A.getAttachment(t), [t]),
                s = null == l;
            return (
                n.useEffect(() => {
                    !s ||
                        null == e ||
                        a.A.wasLookedUp(t) ||
                        (i.h.dispatch({ type: "CONJURE_STORED_ATTACHMENT_LOOKUP", attachmentId: t }), d(e));
                }, [s, e, t]),
                l
            );
        },
        rU: function (e) {
            return (0, r.bG)([a.A], () => a.A.getAttachments(e) ?? u, [e]);
        },
    },
);
