var t = e(582128),
    a = e(855986),
    c = e(587895),
    n = e(537129);
e.d(
    p,
    {},
    {
        A: function (i, p) {
            let e = i.preview_application_id ?? i.application_id,
                r = (0, a.bG)([c.A], () => c.A.getApplication(e)?.getCoverImageURL(p) ?? null, [e, p]);
            return (t.useEffect(() => (0, n.A)(e), [e]), r);
        },
    },
);
