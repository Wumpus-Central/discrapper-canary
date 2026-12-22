var i = n(477900),
    r = n(582128),
    a = n(536637),
    s = n.n(a),
    l = n(404938),
    o = n(192308),
    d = n(151282),
    u = n(859403),
    c = n(566908),
    _ = n(388096),
    E = n(146587);
let f = "SCHEDULED_MESSAGE_EDIT_MODAL_KEY";
n.d(
    t,
    {},
    {
        B: f,
        default: function (e) {
            let { scheduledMessage: t, transitionState: n, onClose: a } = e,
                A = s()(t.sendAtTimestamp.substring(0, 200)),
                [h, I] = r.useState(A),
                [p, m] = r.useState(!1),
                g = (0, c.Vf)(h, t.scheduledMessageId);
            return (0, i.jsx)(l.a, {
                transitionState: n,
                size: "md",
                title: E.intl.string(E.t.jbdHj3),
                onClose: a,
                actions: [
                    { variant: "secondary", text: E.intl.string(E.t["ETE/oC"]), onClick: a },
                    {
                        variant: "primary",
                        text: E.intl.string(E.t.VZANAD),
                        onClick: async function () {
                            m(!0);
                            try {
                                (await (0, d.Eg)({
                                    scheduledMessageId: t.scheduledMessageId,
                                    scheduledTimestamp: h.toISOString(),
                                }),
                                    (0, u.kb)(),
                                    (0, o.Oo)(f));
                            } catch (e) {
                                (0, u.xP)(e.message);
                            } finally {
                                m(!1);
                            }
                        },
                        loading: p,
                        disabled: null != g,
                    },
                ],
                children: (0, i.jsx)(_.A, { defaultValue: A, onChange: I, scheduledMessageId: t.scheduledMessageId }),
            });
        },
    },
);
