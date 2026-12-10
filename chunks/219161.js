var a = t(477900),
    n = t(582128),
    e = t(855986),
    p = t(419490),
    c = t(111994),
    o = t(526452),
    u = t(311043),
    s = t(288366);
t.d(
    i,
    {},
    {
        default: function (l) {
            let { onPick: i, ...t } = l,
                d = (0, e.cf)([p.Ay, u.A], () => {
                    let l = {};
                    for (let i of Object.values(p.Ay.getClips()))
                        null != i.applicationId && (l[i.applicationId] = u.A.getGame(i.applicationId) ?? null);
                    return l;
                }),
                r = (0, e.bG)([p.Ay], () => p.Ay.getSettings().showPovClipsInGallery),
                A = n.useCallback(
                    (l) => (0, s.A)(l, null != l.applicationId ? (d[l.applicationId] ?? null) : null, r),
                    [d, r],
                );
            return (0, a.jsx)(o.default, {
                ...t,
                initialMainLink: c.oH.ALL_CLIPS,
                picker: {
                    onPick: (l) => {
                        (i(l), t.onClose());
                    },
                    action: c.qh.UPLOAD,
                    filterClip: A,
                    allowMultiSelect: !1,
                },
            });
        },
    },
);
