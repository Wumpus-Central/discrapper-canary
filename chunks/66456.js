var t = n(582128),
    i = n(251363);
n.d(
    l,
    {},
    {
        A: function (e, l) {
            let [n, a] = t.useState(null);
            return (
                t.useEffect(() => {
                    if (!l) return;
                    function n() {
                        let l = (function (e) {
                            if (null == e) return null;
                            let l = e.getBoundingClientRect();
                            return l.width < 1 || l.height < 1
                                ? null
                                : { left: l.left, top: l.top, width: l.width, height: l.height };
                        })((0, i.ow)(null, e));
                        a((e) =>
                            (
                                null == e || null == l
                                    ? e === l
                                    : e.left === l.left &&
                                      e.top === l.top &&
                                      e.width === l.width &&
                                      e.height === l.height
                            )
                                ? e
                                : l,
                        );
                    }
                    n();
                    let t = window.setInterval(n, 250);
                    return (
                        window.addEventListener("resize", n),
                        () => {
                            (window.clearInterval(t), window.removeEventListener("resize", n));
                        }
                    );
                }, [l, e]),
                l ? n : null
            );
        },
    },
);
