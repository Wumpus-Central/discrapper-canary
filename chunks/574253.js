((t.findMostLikelyADYear = function (e) {
    return (e < 100 && (e > 50 ? (e += 1900) : (e += 2e3)), e);
}),
    (t.findYearClosestToRef = function (e, t, r) {
        let i = new Date(e);
        (i.setMonth(r - 1), i.setDate(t));
        let a = (0, n.addDuration)(i, { year: 1 }),
            o = (0, n.addDuration)(i, { year: -1 });
        return (
            Math.abs(a.getTime() - e.getTime()) < Math.abs(i.getTime() - e.getTime())
                ? (i = a)
                : Math.abs(o.getTime() - e.getTime()) < Math.abs(i.getTime() - e.getTime()) && (i = o),
            i.getFullYear()
        );
    }));
let n = r(628403);
