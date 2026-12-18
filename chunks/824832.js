n(321073);
var l = n(477900),
    i = n(582128),
    s = n(192308),
    r = n(307955),
    o = n(946274),
    a = n(534606),
    c = n(693591);
async function u(e, t) {
    var i;
    let r = [];
    for (let n = 0; n < e.length; n++) {
        let l = e[n];
        try {
            let { image: e, dataURI: n } = await (async function (e) {
                    try {
                        let t = await new Promise((t, n) => {
                                if (null != e) {
                                    let l = new FileReader();
                                    ((l.onload = (e) => {
                                        "string" == typeof e.target?.result
                                            ? t(e.target.result)
                                            : n(Error("Failed to read file"));
                                    }),
                                        l.readAsDataURL(e));
                                }
                            }),
                            n = new Image();
                        return ((n.src = t), await n.decode(), { image: n, dataURI: t });
                    } catch {
                        throw a.o.WRONG_TYPE;
                    }
                })(l),
                i = l.type === c.a.MP4 ? await t(n, l) : await t(n, l, e);
            null != i && r.push({ type: i, filename: l.name });
        } catch (e) {
            r.push({ type: e, filename: l.name });
        }
    }
    r.length > 0 &&
        ((i = r),
        (0, s.mM)(async () => {
            let { default: e } = await Promise.all([n.e(223685), n.e(484981)]).then(n.bind(n, 940372));
            return (t) => (0, l.jsx)(e, { errors: i, ...t });
        }));
}
function d(e) {
    let {
            onChange: t,
            multiple: a = !0,
            disabled: c,
            className: d,
            tabIndex: m = -1,
            "aria-label": f,
            filters: g,
            setLoading: h,
            title: E,
            ref: p,
        } = e,
        I = i.useRef(null),
        [A, y] = i.useState(!1);
    return (
        i.useEffect(() => {
            A && null !== I.current && ((0, s.Oo)(I.current), (I.current = null));
        }, [A]),
        (0, l.jsx)(r.A, {
            ref: p,
            onChange: async function (e) {
                if (
                    (e.stopPropagation(),
                    e.preventDefault(),
                    e.currentTarget?.files == null || e.currentTarget?.files?.length === 0)
                )
                    return;
                let i = e.currentTarget.files;
                I.current = await (0, s.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(886895), n.e(817259)]).then(n.bind(n, 897126));
                    return (n) =>
                        (0, l.jsx)(e, {
                            processFiles: () =>
                                (async function (e) {
                                    (h?.(!0), await u(e, t), y(!0), h?.(!1));
                                })(i),
                            ...n,
                        });
                });
            },
            filters: g ?? (0, o.gA)(),
            multiple: a,
            disabled: c,
            className: d,
            tabIndex: m,
            "aria-label": f,
            title: E,
        })
    );
}
((d.displayName = "ImageInputWithModals"), n.d(t, {}, { Ay: d, UD: u }));
