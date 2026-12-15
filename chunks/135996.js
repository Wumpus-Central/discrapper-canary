var r = n(477900),
    i = n(582128);
n.d(
    t,
    {},
    {
        A: (e) => {
            let { src: t, className: n, width: l, height: s, onError: a } = e,
                u = i.useRef(null);
            return (
                i.useEffect(() => {
                    let e = new Image();
                    return (
                        (e.onload = () => {
                            let t = u.current,
                                n = t?.getContext("2d");
                            null != t &&
                                null != n &&
                                ((t.width = e.naturalWidth), (t.height = e.naturalHeight), n.drawImage(e, 0, 0));
                        }),
                        (e.onerror = a ?? null),
                        (e.src = t),
                        () => {
                            ((e.onload = null), (e.onerror = null));
                        }
                    );
                }, [t, a]),
                (0, r.jsx)("canvas", { ref: u, className: n, width: l, height: s, "aria-hidden": "true" })
            );
        },
    },
);
