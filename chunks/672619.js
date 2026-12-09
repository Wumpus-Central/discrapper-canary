r.d(t, { W0: () => n.W, rQ: () => s, Qr: () => u.Q });
var n = r(309954),
    i = r(582128),
    a = r(855986),
    o = r(786953),
    l = r(505274);
function s(e) {
    let {
        totalRedeemed: t,
        isFetching: r,
        error: n,
    } = (0, a.cf)([l.A], () => ({
        totalRedeemed: l.A.totalRedeemed,
        isFetching: l.A.isFetchingTotalRedeemed,
        error: l.A.fetchTotalRedeemedError,
    }));
    return (
        (0, i.useEffect)(() => {
            e?.disableFetch === !0 || r || null != t || null != n || (0, o.Ce)();
        }, [t, r, n, e?.disableFetch]),
        { totalRedeemed: t, isFetching: r, error: n }
    );
}
var u = r(715054);
