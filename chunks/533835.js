var t = n(855986),
    r = n(722701),
    o = n(811587);
function a(e, l) {
    if (null == e) return !1;
    let n = l ?? r.A.getPublishStatus(e.id)?.publishState ?? null;
    return null != n ? (0, o.lE)(n) : (e.supported_surfaces?.length ?? 0) > 0;
}
n.d(
    l,
    {},
    {
        A: function (e) {
            let l = e?.id;
            return a(
                e,
                (0, t.bG)([r.A], () => (null == l ? null : (r.A.getPublishStatus(l)?.publishState ?? null)), [l]),
            );
        },
        o: a,
    },
);
