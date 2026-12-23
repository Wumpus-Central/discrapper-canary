var l = n(582128),
    r = n(855986),
    i = n(778858),
    a = n(696451),
    u = n(317525),
    s = n(287809),
    o = n(403362),
    c = n(695184),
    d = n(427262);
n.d(
    t,
    {},
    {
        B5: function (e) {
            return (0, r.yK)(
                [a.Ay, s.default],
                () =>
                    null != e
                        ? a.Ay.getMemberIds(e)
                              .map((e) => s.default.getUser(e))
                              .filter(o.Vq)
                        : [],
                [e],
            );
        },
        S6: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
            l.useEffect(() => {
                null != e && c.A.requestMembers(e, "", 25);
            }, [e]);
            let n = t.join(",");
            return (
                l.useEffect(() => {
                    if (null == e || "" === n) return;
                    let t = n.split(",").filter((t) => !a.Ay.isMember(e, t));
                    t.length > 0 && i.A.requestMembersById(e, t);
                }, [e, n]),
                l.useCallback(
                    (t) => {
                        let n = t.trim();
                        null != e && "" !== n && c.A.requestMembers(e, n, 25);
                    },
                    [e],
                )
            );
        },
        hY: function (e, t) {
            return (0, d.QV)(e, { identifiable: t ? "never" : "always" });
        },
        qm: function (e) {
            return (0, r.yK)([u.A], () => (null != e ? u.A.getSortedRoles(e) : []), [e]);
        },
    },
);
