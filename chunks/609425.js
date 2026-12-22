var i = n(582128),
    r = n(855986),
    a = n(386467),
    s = n(696451),
    l = n(287809),
    o = n(824994);
n.d(
    t,
    {},
    {
        A: function () {
            let {
                    userId: e,
                    guildId: t,
                    pendingDisplayNameStyles: n,
                    ignoreDisabledStylesSetting: d = !1,
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                u = (0, o.W)({ location: "useDisplayNameStyles" }),
                c = (0, r.bG)([l.default], () => (null != e ? l.default.getUser(e) : l.default.getCurrentUser())),
                _ = (0, i.useContext)(a.A);
            null == t && (t = _);
            let E = (0, r.bG)([s.Ay], () => (null != t && null != c ? s.Ay.getMember(t, c.id) : null));
            return u || d
                ? void 0 !== n
                    ? null === n && null != t
                        ? c?.displayNameStyles
                        : n
                    : (E?.displayNameStyles ?? c?.displayNameStyles)
                : null;
        },
    },
);
