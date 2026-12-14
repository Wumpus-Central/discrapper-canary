var n = l(582128),
    i = l(855986),
    a = l(73153),
    r = l(183011),
    s = l(989145);
let u = 221552 == l.j ? [] : null,
    o = new Set();
function d(e) {
    o.has(e) ||
        (o.add(e),
        (0, s.Y7)(e)
            .then((t) => {
                a.h.dispatch({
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
            let l = (0, i.bG)([r.A], () => r.A.getAttachment(t), [t]),
                s = null == l;
            return (
                n.useEffect(() => {
                    !s ||
                        null == e ||
                        r.A.wasLookedUp(t) ||
                        (a.h.dispatch({ type: "CONJURE_STORED_ATTACHMENT_LOOKUP", attachmentId: t }), d(e));
                }, [s, e, t]),
                l
            );
        },
        rU: function (e) {
            return (0, i.bG)([r.A], () => r.A.getAttachments(e) ?? u, [e]);
        },
    },
);
