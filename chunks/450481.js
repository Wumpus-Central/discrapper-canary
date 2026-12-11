var a = s(582128),
    n = s(575593),
    r = s(631670),
    l = s(435911),
    i = s(207803),
    p = s(442759),
    c = s(758836),
    d = s(146587);
s.d(
    t,
    {},
    {
        p: function (e) {
            let { product: t, onSuccess: u, onError: o } = e,
                [f, g] = a.useState(!1),
                {
                    firstAvatarDecoration: b,
                    firstProfileEffect: x,
                    firstNameplate: y,
                    firstProfileFrame: h,
                } = (0, p.f5)(t),
                m = (function (e) {
                    switch (e.type) {
                        case n.R.AVATAR_DECORATION:
                            return d.intl.string(d.t.zOA4ax);
                        case n.R.NAMEPLATE:
                            return d.intl.string(d.t.gOzMvx);
                        case n.R.PROFILE_FRAME:
                            return d.intl.string(d.t.lOF4zR);
                        case n.R.PROFILE_EFFECT:
                            return d.intl.string(d.t.SWm2ai);
                        case n.R.BUNDLE:
                        default:
                            return d.intl.string(d.t.tf1ZZ4);
                    }
                })(t),
                R = a.useMemo(
                    () =>
                        (function (e) {
                            if ((0, c.pQ)(e.skuId)) return !1;
                            if (e.type !== n.R.BUNDLE) return !0;
                            let t = new Set();
                            for (let s of e.items) {
                                if (t.has(s.type)) return !1;
                                t.add(s.type);
                            }
                            return !0;
                        })(t),
                    [t],
                );
            return {
                handleUseNow: a.useCallback(async () => {
                    if (!R) return;
                    g(!0);
                    let e = {};
                    try {
                        if ((null != b && (e.avatarDecoration = b), null != x || null != h)) {
                            let e = (0, l.yX)({ pendingProfileEffect: x ?? void 0, pendingProfileFrame: h ?? void 0 });
                            await (0, i.gi)(e);
                        }
                        (null != y && (e.nameplate = y), Object.keys(e).length > 0 && (await (0, r._L)(e)));
                        {
                            let { popToast: e, showToast: t } = await Promise.all([
                                s.e(288688),
                                s.e(304823),
                                s.e(223976),
                                s.e(977260),
                            ]).then(s.bind(s, 397927));
                            (e(), t({ text: m, duration: 6e3, position: "top" }));
                        }
                        u?.();
                    } catch (e) {
                        o?.(e);
                    } finally {
                        g(!1);
                    }
                }, [R, b, x, y, h, u, m, o]),
                isApplying: f,
                canUseNow: R,
            };
        },
    },
);
