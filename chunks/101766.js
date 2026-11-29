var l = t(582128),
    s = t(398773),
    n = t(735769);
t.d(
    r,
    {},
    {
        A: function (e) {
            let r = l.useRef(null);
            return (
                l.useLayoutEffect(() => {
                    let t = r.current;
                    if (null == t) return;
                    let l = n.A.getScrollTop(e);
                    function o() {
                        l = t?.scrollTop ?? l;
                    }
                    return (
                        l > 0 && ((t.scrollTop = l), (l = t.scrollTop)),
                        t.addEventListener("scroll", o, { passive: !0 }),
                        () => {
                            (t.removeEventListener("scroll", o), (0, s.wd)(e, l));
                        }
                    );
                }, [e]),
                r
            );
        },
    },
);
