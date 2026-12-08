var n = t(582128),
    a = t(855986),
    i = t(778858),
    r = t(696451),
    s = t(317525),
    u = t(287809),
    o = t(403362),
    d = t(695184),
    c = t(427262);
t.d(
    l,
    {},
    {
        B5: function (e) {
            return (0, a.yK)(
                [r.Ay, u.default],
                () =>
                    null != e
                        ? r.Ay.getMemberIds(e)
                              .map((e) => u.default.getUser(e))
                              .filter(o.Vq)
                        : [],
                [e],
            );
        },
        S6: function (e) {
            let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
            n.useEffect(() => {
                null != e && d.A.requestMembers(e, "", 25);
            }, [e]);
            let t = l.join(",");
            return (
                n.useEffect(() => {
                    if (null == e || "" === t) return;
                    let l = t.split(",").filter((l) => !r.Ay.isMember(e, l));
                    l.length > 0 && i.A.requestMembersById(e, l);
                }, [e, t]),
                n.useCallback(
                    (l) => {
                        let t = l.trim();
                        null != e && "" !== t && d.A.requestMembers(e, t, 25);
                    },
                    [e],
                )
            );
        },
        hY: function (e, l) {
            return (0, c.QV)(e, { identifiable: l ? "never" : "always" });
        },
        qm: function (e) {
            return (0, a.yK)([s.A], () => (null != e ? s.A.getSortedRoles(e) : []), [e]);
        },
    },
);
