var l = n(582128),
    r = n(855986),
    i = n(73153),
    a = n(183011),
    s = n(989145);
let u = [],
    o = new Set();
function c(e) {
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
n.d(
    t,
    {},
    {
        IP: c,
        Od: function (e, t) {
            let n = (0, r.bG)([a.A], () => a.A.getAttachment(t), [t]),
                s = null == n;
            return (
                l.useEffect(() => {
                    !s ||
                        null == e ||
                        a.A.wasLookedUp(t) ||
                        (i.h.dispatch({ type: "CONJURE_STORED_ATTACHMENT_LOOKUP", attachmentId: t }), c(e));
                }, [s, e, t]),
                n
            );
        },
        rU: function (e) {
            return (0, r.bG)([a.A], () => a.A.getAttachments(e) ?? u, [e]);
        },
    },
);
