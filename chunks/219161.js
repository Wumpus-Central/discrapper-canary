var i = a(477900),
    e = a(582128),
    n = a(855986),
    o = a(419490),
    c = a(111994),
    p = a(526452),
    s = a(311043),
    u = a(288366);
a.d(
    t,
    {},
    {
        default: function (l) {
            let { onPick: t, analyticsLocations: a, ...d } = l,
                r = (0, n.cf)([o.Ay, s.A], () => {
                    let l = {};
                    for (let t of Object.values(o.Ay.getClips()))
                        null != t.applicationId && (l[t.applicationId] = s.A.getGame(t.applicationId) ?? null);
                    return l;
                }),
                A = (0, n.bG)([o.Ay], () => o.Ay.getSettings().showPovClipsInGallery),
                k = e.useCallback(
                    (l) => (0, u.A)(l, null != l.applicationId ? (r[l.applicationId] ?? null) : null, A),
                    [r, A],
                ),
                [C] = e.useState(() => (Object.values(o.Ay.getClips()).some(k) ? c.oH.ALL_CLIPS : c.oH.HOME));
            return (0, i.jsx)(p.default, {
                ...d,
                analyticsLocations: a,
                initialMainLink: C,
                picker: {
                    onPick: (l) => {
                        (t(l), d.onClose());
                    },
                    action: c.qh.UPLOAD,
                    filterClip: k,
                    allowMultiSelect: !1,
                },
            });
        },
    },
);
