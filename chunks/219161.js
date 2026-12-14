var i = e(477900),
    a = e(582128),
    n = e(855986),
    p = e(419490),
    o = e(111994),
    c = e(526452),
    s = e(311043),
    u = e(288366);
e.d(
    t,
    {},
    {
        default: function (l) {
            let { onPick: t, ...e } = l,
                d = (0, n.cf)([p.Ay, s.A], () => {
                    let l = {};
                    for (let t of Object.values(p.Ay.getClips()))
                        null != t.applicationId && (l[t.applicationId] = s.A.getGame(t.applicationId) ?? null);
                    return l;
                }),
                r = (0, n.bG)([p.Ay], () => p.Ay.getSettings().showPovClipsInGallery),
                A = a.useCallback(
                    (l) => (0, u.A)(l, null != l.applicationId ? (d[l.applicationId] ?? null) : null, r),
                    [d, r],
                ),
                [k] = a.useState(() => (Object.values(p.Ay.getClips()).some(A) ? o.oH.ALL_CLIPS : o.oH.HOME));
            return (0, i.jsx)(c.default, {
                ...e,
                initialMainLink: k,
                picker: {
                    onPick: (l) => {
                        (t(l), e.onClose());
                    },
                    action: o.qh.UPLOAD,
                    filterClip: A,
                    allowMultiSelect: !1,
                },
            });
        },
    },
);
