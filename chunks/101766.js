var r = l(582128),
    n = l(398773),
    u = l(735769);
l.d(
    t,
    {},
    {
        A: function (e) {
            let t = r.useRef(null);
            return (
                r.useLayoutEffect(() => {
                    let l = t.current;
                    if (null == l) return;
                    let r = u.A.getScrollTop(e);
                    function o() {
                        r = l?.scrollTop ?? r;
                    }
                    return (
                        r > 0 && ((l.scrollTop = r), (r = l.scrollTop)),
                        l.addEventListener("scroll", o, { passive: !0 }),
                        () => {
                            (l.removeEventListener("scroll", o), (0, n.wd)(e, r));
                        }
                    );
                }, [e]),
                t
            );
        },
    },
);
