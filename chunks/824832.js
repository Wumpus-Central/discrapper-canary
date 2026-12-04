n(321073);
var i = n(477900),
    l = n(582128),
    s = n(192308),
    r = n(307955),
    a = n(946274),
    o = n(534606),
    c = n(693591);
async function u(e, t) {
    var l;
    let r = [];
    for (let n = 0; n < e.length; n++) {
        let i = e[n];
        try {
            let { image: e, dataURI: n } = await (async function (e) {
                    try {
                        let t = await new Promise((t, n) => {
                                if (null != e) {
                                    let i = new FileReader();
                                    ((i.onload = (e) => {
                                        "string" == typeof e.target?.result
                                            ? t(e.target.result)
                                            : n(Error("Failed to read file"));
                                    }),
                                        i.readAsDataURL(e));
                                }
                            }),
                            n = new Image();
                        return ((n.src = t), await n.decode(), { image: n, dataURI: t });
                    } catch {
                        throw o.o.WRONG_TYPE;
                    }
                })(i),
                l = i.type === c.a.MP4 ? await t(n, i) : await t(n, i, e);
            null != l && r.push({ type: l, filename: i.name });
        } catch (e) {
            r.push({ type: e, filename: i.name });
        }
    }
    r.length > 0 &&
        ((l = r),
        (0, s.mM)(async () => {
            let { default: e } = await Promise.all([n.e(223685), n.e(484981)]).then(n.bind(n, 940372));
            return (t) => (0, i.jsx)(e, { errors: l, ...t });
        }));
}
function d(e) {
    let {
            onChange: t,
            multiple: o = !0,
            disabled: c,
            className: d,
            tabIndex: m = -1,
            "aria-label": f,
            filters: h,
            setLoading: g,
            title: E,
            ref: I,
        } = e,
        p = l.useRef(null),
        [A, x] = l.useState(!1);
    return (
        l.useEffect(() => {
            A && null !== p.current && ((0, s.Oo)(p.current), (p.current = null));
        }, [A]),
        (0, i.jsx)(r.A, {
            ref: I,
            onChange: async function (e) {
                if (
                    (e.stopPropagation(),
                    e.preventDefault(),
                    e.currentTarget?.files == null || e.currentTarget?.files?.length === 0)
                )
                    return;
                let l = e.currentTarget.files;
                p.current = await (0, s.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(886895), n.e(817259)]).then(n.bind(n, 897126));
                    return (n) =>
                        (0, i.jsx)(e, {
                            processFiles: () =>
                                (async function (e) {
                                    (g?.(!0), await u(e, t), x(!0), g?.(!1));
                                })(l),
                            ...n,
                        });
                });
            },
            filters: h ?? (0, a.gA)(),
            multiple: o,
            disabled: c,
            className: d,
            tabIndex: m,
            "aria-label": f,
            title: E,
        })
    );
}
((d.displayName = "ImageInputWithModals"), n.d(t, {}, { Ay: d, UD: u }));
