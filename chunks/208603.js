var r = n(582128),
    i = n(855986),
    l = n(652896),
    a = n(775456),
    o = n(130444),
    s = n(771011),
    u = n(677099),
    c = n(881780),
    d = n(565886);
(n(652215),
    n.d(
        t,
        {},
        {
            A: function (e) {
                let { enabled: t } = a.A.useConfig({
                        guildId: e?.guildId ?? "",
                        location: "usePassTheControllerHostAction",
                    }),
                    n = (0, i.bG)([s.A], () => null != e && s.A.isSelfPassingController((0, l._z)(e)), [e]),
                    h = (0, d.y)(e),
                    m = (0, c.A)(e),
                    f = null != m,
                    p = r.useCallback(() => {
                        null != e && (f ? (0, u.HQ)(e) : (0, u.Bw)(e));
                    }, [e, f]);
                if (null == e || !t || h) return null;
                let g = o.Q.PASS;
                return (
                    null != m ? (g = o.Q.TAKE_BACK_FROM(m)) : n && (g = o.Q.TAKE_BACK),
                    { isActive: n, label: g, toggle: p }
                );
            },
        },
    ));
