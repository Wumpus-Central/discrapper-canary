var n = l(582128),
    i = l(855986),
    a = l(73153),
    r = l(183011),
    u = l(989145);
let s = 221552 == l.j ? [] : null,
    o = new Set();
function d(e) {
    o.has(e) ||
        (o.add(e),
        (0, u.Y7)(e)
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
                u = null == l;
            return (
                n.useEffect(() => {
                    !u ||
                        null == e ||
                        r.A.wasLookedUp(t) ||
                        (a.h.dispatch({ type: "CONJURE_STORED_ATTACHMENT_LOOKUP", attachmentId: t }), d(e));
                }, [u, e, t]),
                l
            );
        },
        rU: function (e) {
            return (0, i.bG)([r.A], () => r.A.getAttachments(e) ?? s, [e]);
        },
    },
);
