var t = a(477900),
    n = a(582128),
    e = a(855986),
    p = a(419490),
    c = a(111994),
    u = a(526452),
    o = a(311043),
    d = a(288366);
a.d(
    i,
    {},
    {
        default: function (l) {
            let { onPick: i, ...a } = l,
                s = (0, e.cf)([p.Ay, o.A], () => {
                    let l = {};
                    for (let i of Object.values(p.Ay.getClips()))
                        null != i.applicationId && (l[i.applicationId] = o.A.getGame(i.applicationId) ?? null);
                    return l;
                }),
                r = n.useCallback(
                    (l) => (0, d.A)(l, null != l.applicationId ? (s[l.applicationId] ?? null) : null),
                    [s],
                );
            return (0, t.jsx)(u.default, {
                ...a,
                initialMainLink: c.oH.ALL_CLIPS,
                picker: {
                    onPick: (l) => {
                        (i(l), a.onClose());
                    },
                    action: c.qh.UPLOAD,
                    filterClip: r,
                    allowMultiSelect: !1,
                },
            });
        },
    },
);
