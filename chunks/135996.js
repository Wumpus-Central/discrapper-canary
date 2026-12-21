var r = n(477900),
    i = n(582128);
n.d(
    t,
    {},
    {
        A: (e) => {
            let { src: t, className: n, width: l, height: a, onError: s } = e,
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
                        (e.onerror = s ?? null),
                        (e.src = t),
                        () => {
                            ((e.onload = null), (e.onerror = null));
                        }
                    );
                }, [t, s]),
                (0, r.jsx)("canvas", { ref: u, className: n, width: l, height: a, "aria-hidden": "true" })
            );
        },
    },
);
