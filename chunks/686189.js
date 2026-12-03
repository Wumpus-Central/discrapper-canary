var l,
    a = t(582128),
    r = t(253932),
    i = t(486020),
    s = (((l = {}).SHOULD_LOAD = "SHOULD_LOAD"), (l.LOADING = "LOADING"), (l.COMPLETE = "COMPLETE"), l);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { displayProfile: n, size: t, canAnimate: l, pendingBanner: s } = e,
                o = r.kt.getSetting(),
                d = n?.getPreviewBanner(s, l, t),
                [u, c] = (0, a.useState)(n?.banner == null ? "COMPLETE" : "SHOULD_LOAD");
            return (
                (0, a.useEffect)(() => {
                    if (null == d || "SHOULD_LOAD" !== u) return;
                    c("LOADING");
                    let e = new Image();
                    ((e.src = d), (e.onload = () => c("COMPLETE")));
                }, [d, u]),
                (0, a.useEffect)(() => {
                    if (o) return;
                    let e = n?.getPreviewBanner(s, !0, t);
                    null != e && (0, i.o4)(e) && (new Image().src = e);
                }, [o, n, t, s]),
                { bannerSrc: d, status: u }
            );
        },
        D: s,
    },
);
