var r = n(582128);
n.d(
    t,
    {},
    {
        A: function (e, t, n) {
            let u = r.useRef(e);
            return (
                r.useEffect(() => {
                    function e(e) {
                        null == u.current ||
                            u.current.contains(e.target) ||
                            (n?.current != null && n.current.contains(e.target)) ||
                            t();
                    }
                    return (
                        document.addEventListener("mousedown", e),
                        () => {
                            document.removeEventListener("mousedown", e);
                        }
                    );
                }, [u, t, n]),
                u
            );
        },
    },
);
