var l = n(582128),
    r = n(855986),
    i = n(73153),
    a = n(183011),
    u = n(989145);
let s = 221552 == n.j ? [] : null,
    o = new Set();
function c(e) {
    o.has(e) ||
        (o.add(e),
        (0, u.Y7)(e)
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
n.d(
    t,
    {},
    {
        IP: c,
        Od: function (e, t) {
            let n = (0, r.bG)([a.A], () => a.A.getAttachment(t), [t]),
                u = null == n;
            return (
                l.useEffect(() => {
                    !u ||
                        null == e ||
                        a.A.wasLookedUp(t) ||
                        (i.h.dispatch({ type: "CONJURE_STORED_ATTACHMENT_LOOKUP", attachmentId: t }), c(e));
                }, [u, e, t]),
                n
            );
        },
        rU: function (e) {
            return (0, r.bG)([a.A], () => a.A.getAttachments(e) ?? s, [e]);
        },
    },
);
