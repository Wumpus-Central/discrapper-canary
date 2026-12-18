var r = n(582128);
n.d(
    t,
    {},
    {
        A: function (e) {
            let [t, n] = r.useState(!0);
            return (
                r.useEffect(() => {
                    if (!e && t) return;
                    let r = 0,
                        a = !1;
                    if (e)
                        return (
                            queueMicrotask(() => {
                                a || n(!1);
                            }),
                            () => {
                                a = !0;
                            }
                        );
                    function o() {
                        (cancelAnimationFrame(r),
                            [...document.querySelectorAll('[data-mana-component="layer-modal"]')].some(
                                (e) => null == e.closest("[data-cap-settings-modal]"),
                            ) ||
                                (r = requestAnimationFrame(() => {
                                    r = requestAnimationFrame(() => {
                                        a || n(!0);
                                    });
                                })));
                    }
                    let s = new MutationObserver(o);
                    return (
                        s.observe(document.body, { childList: !0, subtree: !0 }),
                        o(),
                        () => {
                            ((a = !0), s.disconnect(), cancelAnimationFrame(r));
                        }
                    );
                }, [e, t]),
                t
            );
        },
    },
);
