var n = u(582128),
    c = u(51906),
    i = u(855986),
    r = u(73153),
    a = u(382483),
    s = u(46653),
    d = u(260498),
    f = u(951178),
    l = u(894443);
function p(t) {
    return t?.supported_surfaces?.includes(f.q7.PROFILE_WIDGET) ?? !1;
}
function o(t, e) {
    r.h.dispatch({ type: "CONJURE_COPY_WIDGET_OFFER_SET", applicationId: t, offered: e });
}
u.d(
    e,
    {},
    {
        Ay: function (t, e, u, r) {
            let f = (0, i.bG)([l.A], () => null != l.A.getFailure(t), [t]),
                _ = (0, i.bG)(
                    [d.Ay],
                    () => {
                        let e = d.Ay.getProject(t);
                        return p(e) ? e?.application_id : void 0;
                    },
                    [t],
                );
            (n.useEffect(() => {
                e && f && u();
            }, [e, f, u]),
                n.useEffect(() => {
                    if (!e || null == _) return;
                    let t = !1;
                    return (
                        (0, c.yO)(
                            (async function (e) {
                                let n = s.default.getId();
                                (await (0, c.yO)((0, a.un)(e, { force: !0 })),
                                    t || s.default.getId() !== n || (o(e, !0), u(), r()));
                            })(_),
                        ),
                        () => {
                            t = !0;
                        }
                    );
                }, [e, _, u, r]));
        },
        DO: o,
        kr: p,
    },
);
