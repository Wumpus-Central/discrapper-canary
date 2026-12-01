let n = r(532618);
e.exports = (e, t) => {
    let r = n(e, null, !0),
        i = n(t, null, !0),
        a = r.compare(i);
    if (0 === a) return null;
    let o = a > 0,
        s = o ? r : i,
        l = o ? i : r,
        u = !!s.prerelease.length;
    if (l.prerelease.length && !u)
        return l.patch || l.minor ? (s.patch ? "patch" : s.minor ? "minor" : "major") : "major";
    let c = u ? "pre" : "";
    return r.major !== i.major
        ? c + "major"
        : r.minor !== i.minor
          ? c + "minor"
          : r.patch !== i.patch
            ? c + "patch"
            : "prerelease";
};
