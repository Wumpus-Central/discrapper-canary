var i = t(582128),
    l = t(70283),
    a = t(855986),
    r = t(554146),
    o = t(682618),
    s = t(982240),
    c = t(826673),
    u = t(287809);
(t(705440),
    t(792996),
    t.d(
        n,
        {},
        {
            GZ: function (e, n, t) {
                let i = (0, s.rL)(n),
                    l = (0, s.rL)(t);
                return Math.min(
                    Math.max(null != t ? (l > 0 ? (e / l) * 100 : 100) : i > 0 ? (Math.min(i, e) / i) * 100 : 100, 0),
                    100,
                );
            },
            Ls: function () {
                let { enabled: e = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    n = (0, a.bG)([u.default], () => u.default.getCurrentUser()?.hasHadPremium() ?? !1),
                    t = (0, c.HX)(r.M.NEW_GIFTING_BADGES_COACHMARK),
                    d = (0, a.bG)([s.Ay], () => s.Ay.getBadgeById(l.$.GIFTING)),
                    f = !t && e && n;
                return (
                    i.useEffect(() => {
                        f && (0, o.o0)(l.$.GIFTING);
                    }, [f]),
                    f && null != d
                );
            },
            Se: function (e) {
                return e?.complex_icon_static_url ?? e?.simple_icon_url;
            },
        },
    ));
